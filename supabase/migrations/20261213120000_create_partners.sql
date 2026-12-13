-- Migration: partner roster for the Sunny widget (postcode-area lead routing)
--
-- Creates the partner tables, the postcode-area coverage mapping, and the
-- public storage bucket used for partner logos.
--
-- Writes are intentionally NOT granted to the anon role. The admin UI on
-- /stats writes through a Cloudflare Function that uses the service role key,
-- so only reads are exposed to the browser here.

-- ─────────────────────────────────────────────────────────────
-- 1. Partners
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.partners (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    logo_url TEXT,
    accent_colour TEXT DEFAULT '#1E3A5F',
    greeting TEXT,
    active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ─────────────────────────────────────────────────────────────
-- 2. Postcode-area coverage (e.g. 'M', 'SK', 'SW')
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.partner_postcode_areas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    partner_id UUID NOT NULL REFERENCES public.partners(id) ON DELETE CASCADE,
    postcode_area TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (partner_id, postcode_area)
);

CREATE INDEX IF NOT EXISTS partner_postcode_areas_area_idx
    ON public.partner_postcode_areas (postcode_area);

-- ─────────────────────────────────────────────────────────────
-- 3. Keep partners.updated_at fresh on edit
-- ─────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS partners_set_updated_at ON public.partners;
CREATE TRIGGER partners_set_updated_at
    BEFORE UPDATE ON public.partners
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ─────────────────────────────────────────────────────────────
-- 4. Row level security — public read only, writes via service role
-- ─────────────────────────────────────────────────────────────
ALTER TABLE public.partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_postcode_areas ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read partners" ON public.partners;
CREATE POLICY "Public read partners" ON public.partners
    FOR SELECT USING (active);

DROP POLICY IF EXISTS "Public read partner postcode areas" ON public.partner_postcode_areas;
CREATE POLICY "Public read partner postcode areas" ON public.partner_postcode_areas
    FOR SELECT USING (true);

-- ─────────────────────────────────────────────────────────────
-- 5. Storage bucket for partner logos
-- ─────────────────────────────────────────────────────────────
INSERT INTO storage.buckets (id, name, public)
VALUES ('partner-logos', 'partner-logos', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read partner logos" ON storage.objects;
CREATE POLICY "Public read partner logos" ON storage.objects
    FOR SELECT USING (bucket_id = 'partner-logos');
