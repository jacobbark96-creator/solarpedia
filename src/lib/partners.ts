import type { Partner } from '../types';

// Build-time partner lookups for the static partner and city pages.
//
// Those pages are static, so everything is resolved once during `astro build`
// and baked into the HTML. Only the public anon key is used here — nothing on
// this path can write. The admin UI writes through a separate Function using
// the service role key.
//
// A failed lookup is not fatal: callers degrade to a page without partner
// content rather than failing the build.

const SUPABASE_URL = 'https://zzkbhamiclvktzrrkwxd.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp6a2JoYW1pY2x2a3R6cnJrd3hkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA1MDg0NDUsImV4cCI6MjA5NjA4NDQ0NX0.ZhWCxCDuzBGkrhEzQGSRdKKbvOTofYba1Mc0ZS8_MFQ';

const headers = { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` };

const PARTNER_FIELDS =
  'id,name,slug,logo_url,accent_colour,greeting,website_url,description,features';

export interface PartnerProfile extends Partner {
  /** The postcode areas (e.g. 'NE', 'EH') this partner covers. */
  areas: string[];
}

interface CoverageRow {
  partner_id: string;
  postcode_area: string;
}

// Loaded once per build, then reused for every page.
let profilesPromise: Promise<PartnerProfile[]> | null = null;

/** Every active partner, with the postcode areas they cover. */
export const getActivePartners = (): Promise<PartnerProfile[]> => {
  if (!profilesPromise) {
    profilesPromise = (async () => {
      const [partnersRes, coverageRes] = await Promise.all([
        fetch(
          `${SUPABASE_URL}/rest/v1/partners?active=eq.true&select=${PARTNER_FIELDS}&order=name.asc`,
          { headers }
        ),
        fetch(`${SUPABASE_URL}/rest/v1/partner_postcode_areas?select=partner_id,postcode_area`, {
          headers,
        }),
      ]);
      if (!partnersRes.ok) {
        throw new Error(`partner lookup failed (${partnersRes.status})`);
      }

      const partners = (await partnersRes.json()) as Partner[];
      const coverage = coverageRes.ok ? ((await coverageRes.json()) as CoverageRow[]) : [];

      const areasByPartner = new Map<string, string[]>();
      for (const row of coverage) {
        areasByPartner.set(row.partner_id, [
          ...(areasByPartner.get(row.partner_id) ?? []),
          row.postcode_area,
        ]);
      }

      return partners.map((partner) => ({
        ...partner,
        areas: (areasByPartner.get(partner.id) ?? []).sort(),
      }));
    })().catch((error) => {
      profilesPromise = null; // let a later page retry rather than cache the failure
      throw error;
    });
  }
  return profilesPromise;
};

/** The partner covering the first of `areas` (in priority order), or null. */
export const getPartnerForAreas = async (areas: string[]): Promise<Partner | null> => {
  if (!areas.length) return null;
  try {
    const wanted = areas.map((area) => area.toUpperCase());
    const partners = await getActivePartners();
    for (const area of wanted) {
      const partner = partners.find((p) => p.areas.includes(area));
      if (partner) return partner;
    }
    return null;
  } catch {
    return null;
  }
};
