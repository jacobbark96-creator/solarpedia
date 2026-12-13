// Cloudflare Pages Function — /api/resolve-partner
//
// Reports where the caller is, and which partner the Sunny widget should show:
//
//   1. Cloudflare's own geo data (request.cf) gives a latitude/longitude for
//      the caller, so no third-party geolocation call is needed in production.
//   2. A ray-cast point-in-polygon test against public/uk-regions.json resolves
//      the region (e.g. SW, LON) behind the home-page benchmark, and against
//      public/postcode-areas.geojson the postcode area (e.g. M, SK, AB).
//   3. The publicly readable partner tables map that area to a partner.
//
// Every step falls through to null: an unknown caller gets
// { area: null, region: null, partner: null }, which renders the generic Sunny
// skin and the UK-wide benchmark. Northern Ireland has no partner coverage,
// since the postcode-area shapes are GB only. Only the anon key is used here —
// nothing on this path can write.

import { feature } from 'topojson-client';

const SUPABASE_URL = 'https://zzkbhamiclvktzrrkwxd.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp6a2JoYW1pY2x2a3R6cnJrd3hkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA1MDg0NDUsImV4cCI6MjA5NjA4NDQ0NX0.ZhWCxCDuzBGkrhEzQGSRdKKbvOTofYba1Mc0ZS8_MFQ';

interface Env {
  ASSETS?: { fetch: (input: RequestInfo | URL) => Promise<Response> };
}

interface Ctx {
  request: Request;
  env: Env;
}

interface AreaShape {
  area: string;
  /** [minLon, minLat, maxLon, maxLat] — cheap reject before the ray cast. */
  bbox: [number, number, number, number];
  polygons: number[][][][];
}

interface Location {
  lat: number;
  lon: number;
  country: string | null;
  city: string | null;
}

// How a resolved region code rolls up to a nation, for the home-page location
// badge. Everything that is not Scotland, Wales or Northern Ireland is England.
const NATION_OF_REGION: Record<string, string> = {
  SCO: 'Scotland',
  WAL: 'Wales',
  NI: 'Northern Ireland',
};

const nationOf = (region: string | null): string | null =>
  region ? NATION_OF_REGION[region] ?? 'England' : null;

// The 12 regions the map is drawn from, as named in public/uk-regions.json.
const NAME_TO_CODE: Record<string, string> = {
  Scotland: 'SCO',
  'North East': 'NE',
  'North West': 'NW',
  'Yorkshire and The Humber': 'YOR',
  Wales: 'WAL',
  'West Midlands': 'WM',
  'East Midlands': 'EM',
  'East of England': 'EE',
  'South West': 'SW',
  'South East': 'SE',
  London: 'LON',
  'Northern Ireland': 'NI',
};

// Parsed once per isolate, then reused for every request it serves.
let shapes: AreaShape[] | null = null;
let regions: AreaShape[] | null = null;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      // The answer is derived from the caller's IP, so it is safe to cache
      // briefly per browser but never in a shared cache.
      'Cache-Control': 'private, max-age=600',
    },
  });

/** Bounds plus polygons for one named shape, so lookups can reject fast. */
const toShape = (name: string, polygons: number[][][][]): AreaShape => {
  let minLon = Infinity;
  let minLat = Infinity;
  let maxLon = -Infinity;
  let maxLat = -Infinity;

  for (const polygon of polygons) {
    for (const ring of polygon) {
      for (const [lon, lat] of ring) {
        if (lon < minLon) minLon = lon;
        if (lon > maxLon) maxLon = lon;
        if (lat < minLat) minLat = lat;
        if (lat > maxLat) maxLat = lat;
      }
    }
  }

  return { area: name, bbox: [minLon, minLat, maxLon, maxLat], polygons };
};

/** Loads and indexes the postcode-area boundaries from the site's own assets. */
const loadShapes = async (request: Request, env: Env): Promise<AreaShape[]> => {
  if (shapes) return shapes;

  const url = new URL('/postcode-areas.geojson', request.url);
  const res = env.ASSETS ? await env.ASSETS.fetch(url) : await fetch(url);
  if (!res.ok) throw new Error(`postcode-areas.geojson unavailable (${res.status})`);

  const geo = (await res.json()) as {
    features: Array<{ properties: { area: string }; geometry: { coordinates: number[][][][] } }>;
  };

  shapes = geo.features.map((shape) => toShape(shape.properties.area, shape.geometry.coordinates));
  return shapes;
};

/**
 * Loads the region boundaries. They ship as TopoJSON (that is what the map
 * renders), so they are decoded to plain polygons first and then indexed with
 * the same ray-cast the postcode areas use. Each region is stored under the
 * code the site's benchmark data is keyed by.
 */
const loadRegions = async (request: Request, env: Env): Promise<AreaShape[]> => {
  if (regions) return regions;

  const url = new URL('/uk-regions.json', request.url);
  const res = env.ASSETS ? await env.ASSETS.fetch(url) : await fetch(url);
  if (!res.ok) throw new Error(`uk-regions.json unavailable (${res.status})`);

  const topology = (await res.json()) as { objects: { rgn: unknown } };
  const decoded = feature(topology as never, topology.objects.rgn as never) as unknown as {
    features: Array<{
      properties: { areanm?: string };
      geometry: { type: string; coordinates: number[][][][] };
    }>;
  };

  regions = decoded.features.flatMap((shape) => {
    const code = shape.properties.areanm ? NAME_TO_CODE[shape.properties.areanm] : undefined;
    if (!code) return [];
    const polygons =
      shape.geometry.type === 'Polygon'
        ? [shape.geometry.coordinates as unknown as number[][][]]
        : shape.geometry.coordinates;
    return [toShape(code, polygons as number[][][][])];
  });

  return regions;
};

/** Standard crossing-number test for a single ring. */
const inRing = (lon: number, lat: number, ring: number[][]): boolean => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
};

/** Inside the outer ring, and outside every hole. */
const inPolygon = (lon: number, lat: number, polygon: number[][]): boolean => {
  if (!inRing(lon, lat, polygon[0])) return false;
  for (let i = 1; i < polygon.length; i++) {
    if (inRing(lon, lat, polygon[i])) return false;
  }
  return true;
};

/** First area whose boundary contains the point, or null. */
const areaAt = (all: AreaShape[], lon: number, lat: number): string | null => {
  for (const shape of all) {
    const [minLon, minLat, maxLon, maxLat] = shape.bbox;
    if (lon < minLon || lon > maxLon || lat < minLat || lat > maxLat) continue;
    for (const polygon of shape.polygons) {
      if (inPolygon(lon, lat, polygon)) return shape.area;
    }
  }
  return null;
};

/** Cloudflare's edge geo first; ipapi.co only as a fallback (local dev). */
const locate = async (request: Request): Promise<Location | null> => {
  const cf = (
    request as unknown as { cf?: { latitude?: string; longitude?: string; country?: string; city?: string } }
  ).cf;
  const cfLat = Number(cf?.latitude);
  const cfLon = Number(cf?.longitude);
  if (Number.isFinite(cfLat) && Number.isFinite(cfLon)) {
    return { lat: cfLat, lon: cfLon, country: cf?.country ?? null, city: cf?.city ?? null };
  }

  const ip = request.headers.get('CF-Connecting-IP');
  if (!ip) return null;

  try {
    const res = await fetch(`https://ipapi.co/${encodeURIComponent(ip)}/json/`, {
      headers: { 'User-Agent': 'solarpedia-partner-resolver' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      latitude?: number;
      longitude?: number;
      country_code?: string;
      city?: string;
    };
    if (!Number.isFinite(data.latitude) || !Number.isFinite(data.longitude)) return null;
    return {
      lat: data.latitude as number,
      lon: data.longitude as number,
      country: data.country_code ?? null,
      city: data.city ?? null,
    };
  } catch {
    return null;
  }
};

const rest = (path: string) =>
  fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
  });

/** Coverage row for the area, then the active partner it belongs to. */
const findPartner = async (area: string): Promise<Record<string, unknown> | null> => {
  const coverage = await rest(
    `partner_postcode_areas?select=partner_id&postcode_area=eq.${encodeURIComponent(area)}&limit=1`
  );
  if (!coverage.ok) return null;

  const rows = (await coverage.json()) as Array<{ partner_id: string }>;
  if (!rows.length) return null;

  const partnerRes = await rest(
    `partners?id=eq.${encodeURIComponent(rows[0].partner_id)}&active=eq.true` +
      '&select=id,name,slug,logo_url,accent_colour,greeting&limit=1'
  );
  if (!partnerRes.ok) return null;

  const [partner] = (await partnerRes.json()) as Array<Record<string, unknown>>;
  return partner ?? null;
};

export const onRequestGet = async ({ request, env }: Ctx) => {
  const location = await locate(request);
  if (!location || (location.country && location.country !== 'GB')) {
    return json({ area: null, region: null, partner: null, city: null, nation: null });
  }

  // The region drives the benchmark and location badge on the home page; if it
  // cannot be resolved the visitor keeps the UK-wide figures and no badge.
  let region: string | null = null;
  try {
    region = areaAt(await loadRegions(request, env), location.lon, location.lat);
  } catch {
    region = null;
  }

  const city = location.city;
  const nation = nationOf(region);

  let area: string | null = null;
  try {
    area = areaAt(await loadShapes(request, env), location.lon, location.lat);
  } catch {
    return json({ area: null, region, partner: null, city, nation });
  }
  if (!area) return json({ area: null, region, partner: null, city, nation });

  return json({ area, region, partner: await findPartner(area), city, nation });
};
