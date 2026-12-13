// Cloudflare Pages Function — /api/admin/partners
//
// Admin CRUD for the partner roster that the Sunny widget uses to route leads
// by postcode area. The browser never sees the service role key: this function
// holds it and is the only thing allowed to write to the partner tables.
//
// Required Pages environment variables:
//   ADMIN_TOKEN               shared secret, sent by the admin UI as x-admin-token
//   SUPABASE_SERVICE_ROLE_KEY service role key for the project below

const SUPABASE_URL = 'https://zzkbhamiclvktzrrkwxd.supabase.co';

interface Env {
  ADMIN_TOKEN?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
}

interface Ctx {
  request: Request;
  env: Env;
}

interface PartnerPayload {
  id?: string;
  name?: string;
  slug?: string;
  logo_url?: string | null;
  accent_colour?: string;
  greeting?: string | null;
  website_url?: string | null;
  description?: string | null;
  features?: string[];
  active?: boolean;
  areas?: string[];
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

/** Rejects the request unless the admin token matches the configured secret. */
const guard = (request: Request, env: Env): Response | null => {
  if (!env.ADMIN_TOKEN || !env.SUPABASE_SERVICE_ROLE_KEY) {
    return json({ error: 'Missing ADMIN_TOKEN or SUPABASE_SERVICE_ROLE_KEY on the server.' }, 500);
  }
  if (request.headers.get('x-admin-token') !== env.ADMIN_TOKEN) {
    return json({ error: 'Unauthorised.' }, 401);
  }
  return null;
};

const rest = (env: Env, path: string, init: RequestInit = {}) =>
  fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: env.SUPABASE_SERVICE_ROLE_KEY as string,
      Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
  });

/** Turns a PostgREST error body into a readable message for the admin UI. */
const upstreamError = async (res: Response) => {
  const text = await res.text();
  let message = text;
  try {
    const parsed = JSON.parse(text);
    message = parsed.message || parsed.hint || text;
  } catch {
    // Not JSON — keep the raw body.
  }
  return json({ error: message }, 502);
};

export const onRequestGet = async ({ request, env }: Ctx) => {
  const denied = guard(request, env);
  if (denied) return denied;

  const [partnersRes, areasRes] = await Promise.all([
    rest(env, 'partners?select=*&order=name.asc'),
    rest(env, 'partner_postcode_areas?select=partner_id,postcode_area'),
  ]);

  if (!partnersRes.ok) return upstreamError(partnersRes);
  const partners = (await partnersRes.json()) as Array<Record<string, unknown>>;
  const areas = areasRes.ok
    ? ((await areasRes.json()) as Array<{ partner_id: string; postcode_area: string }>)
    : [];

  const byPartner: Record<string, string[]> = {};
  for (const row of areas) {
    (byPartner[row.partner_id] ||= []).push(row.postcode_area);
  }

  return json({
    partners: partners.map((p) => ({
      ...p,
      areas: (byPartner[p.id as string] || []).sort(),
    })),
  });
};

export const onRequestPost = async ({ request, env }: Ctx) => {
  const denied = guard(request, env);
  if (denied) return denied;

  let body: PartnerPayload;
  try {
    body = (await request.json()) as PartnerPayload;
  } catch {
    return json({ error: 'Expected a JSON body.' }, 400);
  }

  const name = String(body.name ?? '').trim();
  const slug = String(body.slug ?? '').trim().toLowerCase();

  if (!name) return json({ error: 'A partner name is required.' }, 400);
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return json({ error: 'Slug may only contain lowercase letters, numbers and hyphens.' }, 400);
  }

  const areas = [
    ...new Set(
      (body.areas || [])
        .map((a) => String(a).trim().toUpperCase())
        .filter((a) => /^[A-Z]{1,2}$/.test(a))
    ),
  ].sort();

  const record = {
    name,
    slug,
    accent_colour: body.accent_colour || '#1E3A5F',
    greeting: body.greeting?.trim() || null,
    logo_url: body.logo_url || null,
    website_url: body.website_url?.trim() || null,
    description: body.description?.trim() || null,
    features: (body.features || [])
      .map((feature) => String(feature).trim())
      .filter(Boolean),
    active: body.active !== false,
  };

  const savedRes = body.id
    ? await rest(env, `partners?id=eq.${encodeURIComponent(body.id)}`, {
        method: 'PATCH',
        headers: { Prefer: 'return=representation' },
        body: JSON.stringify(record),
      })
    : await rest(env, 'partners', {
        method: 'POST',
        headers: { Prefer: 'return=representation' },
        body: JSON.stringify(record),
      });

  if (!savedRes.ok) {
    if (savedRes.status === 409) {
      return json({ error: `The slug "${slug}" is already used by another partner.` }, 409);
    }
    return upstreamError(savedRes);
  }

  const [saved] = (await savedRes.json()) as Array<Record<string, unknown>>;

  // Coverage is replaced wholesale so the map's selection is the source of truth.
  const cleared = await rest(env, `partner_postcode_areas?partner_id=eq.${saved.id}`, {
    method: 'DELETE',
  });
  if (!cleared.ok) return upstreamError(cleared);

  if (areas.length) {
    const inserted = await rest(env, 'partner_postcode_areas', {
      method: 'POST',
      body: JSON.stringify(areas.map((a) => ({ partner_id: saved.id, postcode_area: a }))),
    });
    if (!inserted.ok) return upstreamError(inserted);
  }

  return json({ partner: { ...saved, areas } });
};

export const onRequestDelete = async ({ request, env }: Ctx) => {
  const denied = guard(request, env);
  if (denied) return denied;

  const id = new URL(request.url).searchParams.get('id');
  if (!id) return json({ error: 'An id is required.' }, 400);

  // partner_postcode_areas cascades on delete.
  const res = await rest(env, `partners?id=eq.${encodeURIComponent(id)}`, { method: 'DELETE' });
  if (!res.ok) return upstreamError(res);

  return json({ ok: true });
};
