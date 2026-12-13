// Cloudflare Pages Function — /api/admin/partner-logo
//
// Accepts a multipart form with `file` and `slug`, and stores the logo in the
// public `partner-logos` bucket. Uploads go through the service role key, so the
// bucket itself stays read-only to the browser.

const SUPABASE_URL = 'https://zzkbhamiclvktzrrkwxd.supabase.co';
const BUCKET = 'partner-logos';
const MAX_BYTES = 2 * 1024 * 1024;

const EXTENSIONS: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/svg+xml': 'svg',
};

interface Env {
  ADMIN_TOKEN?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
}

interface Ctx {
  request: Request;
  env: Env;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export const onRequestPost = async ({ request, env }: Ctx) => {
  if (!env.ADMIN_TOKEN || !env.SUPABASE_SERVICE_ROLE_KEY) {
    return json({ error: 'Missing ADMIN_TOKEN or SUPABASE_SERVICE_ROLE_KEY on the server.' }, 500);
  }
  if (request.headers.get('x-admin-token') !== env.ADMIN_TOKEN) {
    return json({ error: 'Unauthorised.' }, 401);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: 'Expected a multipart form upload.' }, 400);
  }

  const file = form.get('file');
  const slug = String(form.get('slug') || '').trim().toLowerCase();

  if (!(file instanceof File)) return json({ error: 'No file was uploaded.' }, 400);
  if (!/^[a-z0-9-]+$/.test(slug)) return json({ error: 'A valid slug is required.' }, 400);

  const extension = EXTENSIONS[file.type];
  if (!extension) {
    return json({ error: 'Logos must be a PNG, JPG, WebP or SVG.' }, 400);
  }
  if (file.size > MAX_BYTES) {
    return json({ error: 'Logos must be 2 MB or smaller.' }, 400);
  }

  const path = `${slug}.${extension}`;
  const upload = await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`, {
    method: 'POST',
    headers: {
      apikey: env.SUPABASE_SERVICE_ROLE_KEY,
      Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
      'Content-Type': file.type,
      'Cache-Control': '3600',
      'x-upsert': 'true',
    },
    body: await file.arrayBuffer(),
  });

  if (!upload.ok) {
    return json({ error: `Logo upload failed: ${await upload.text()}` }, 502);
  }

  return json({ url: `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}` });
};
