-- Migration: partner profile content for the public /partners/<slug> pages
--
-- Adds the editorial fields those pages render — a website link, a short
-- intro, and an ordered list of what the partner offers — then seeds the two
-- partners already on the roster. All three columns are covered by the
-- existing "Public read partners" policy, so no RLS change is needed.

-- ─────────────────────────────────────────────────────────────
-- 1. Profile columns
-- ─────────────────────────────────────────────────────────────
ALTER TABLE public.partners
    ADD COLUMN IF NOT EXISTS website_url TEXT,
    ADD COLUMN IF NOT EXISTS description TEXT,
    ADD COLUMN IF NOT EXISTS features TEXT[] NOT NULL DEFAULT '{}';

-- ─────────────────────────────────────────────────────────────
-- 2. Seed the two live partners
-- ─────────────────────────────────────────────────────────────
UPDATE public.partners SET
    website_url = 'https://closecooperrenewables.co.uk/',
    description = 'CloseCooper Renewables is a Darlington-based renewable energy installer serving the North East of England, including Darlington, Northallerton, Stokesley, Barnard Castle, York, Ripon and Harrogate. The team designs and fits solar PV, battery storage, heat pumps and EV charging as an integrated system, and supports customers after handover with servicing and system health checks. CloseCooper works to the Renewable Energy Consumer Code and quotes on the merits of each property.',
    features = ARRAY[
        'Solar PV panels',
        'Battery storage',
        'Air source heat pumps',
        'EV charging',
        'Solar immersion heating',
        'Commercial & industrial storage',
        'Servicing & maintenance',
        'Renewable Energy Consumer Code'
    ]
WHERE slug = 'closecooper';

UPDATE public.partners SET
    website_url = 'https://www.optama.co.uk/',
    description = 'Optama is a Glasgow-based, MCS-certified renewable energy installer covering Glasgow, Edinburgh, Lanarkshire and the rest of Scotland. They specialise in solar PV with battery storage, air source heat pumps, electric heating and insulation, and also deliver whole-house retrofit and commercial solar projects. Optama is an approved installer for government-backed funding such as the ECO4 scheme in Scotland and offers a free energy assessment to work out the right mix of measures for a property.',
    features = ARRAY[
        'Solar PV & battery storage',
        'Air source heat pumps',
        'EV chargers',
        'Insulation',
        'Electric heating',
        'Whole-house retrofit',
        'Commercial solar',
        'ECO4 & grant support',
        'MCS certified'
    ]
WHERE slug = 'optama-renewables';
