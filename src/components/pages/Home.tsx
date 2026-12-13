import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Shield, Zap, ShieldCheck, Scale,
  Database, Newspaper, ChevronRight, Info, Calendar,
  Home as HomeIcon, Building2
} from 'lucide-react';
import { Link } from '../Link';
import { useWizardStore } from '../../hooks/useWizardStore';
import { NATIONAL_AVERAGES, UK_REGIONS_DATA } from '../../data/mockData';
import UKMap from '../UKMap';
import { useLiveNews } from '../../hooks/useLiveNews';
import cities from '../../data/ukCities.json';
import { createBreadcrumbSchema, createWebsiteSchema, createFAQSchema, OG_IMAGES } from '../../lib/seo';

const homeFaqs = [
  {
    question: 'How do I get solar panel quotes in the UK?',
    answer:
      'Enter your postcode, property type and energy usage, then compare up to 3 free, no-obligation quotes from MCS-certified installers covering your area. Every quote is matched to your roof and electricity demand.',
  },
  {
    question: 'How much do solar panels cost in the UK?',
    answer:
      'Costs vary by system size, roof complexity, battery storage, scaffolding, and electrical upgrades. That is why city quote pages and the savings wizard are useful starting points before you request quotes.',
  },
  {
    question: 'How do I compare solar installers properly?',
    answer:
      'Check MCS certification, survey quality, workmanship warranties, projected generation, battery specification, monitoring, and aftercare support rather than comparing only the headline price.',
  },
  {
    question: 'Is solar worth it in the UK?',
    answer:
      'For many homes and businesses, yes. The answer depends on roof area, direction, daytime electricity use, battery plans, and local installation costs.',
  },
];

// The city photo that stands in for each region on the hero card. Regions with
// no entry (East of England) keep the generic solar image.
const REGION_IMAGE: Record<string, { slug: string; name: string }> = {
  SCO: { slug: 'edinburgh', name: 'Edinburgh' },
  NE: { slug: 'newcastle', name: 'Newcastle' },
  NW: { slug: 'manchester', name: 'Manchester' },
  YOR: { slug: 'leeds', name: 'Leeds' },
  WAL: { slug: 'cardiff', name: 'Cardiff' },
  WM: { slug: 'birmingham', name: 'Birmingham' },
  EM: { slug: 'nottingham', name: 'Nottingham' },
  SW: { slug: 'bristol', name: 'Bristol' },
  SE: { slug: 'southampton', name: 'Southampton' },
  LON: { slug: 'london', name: 'London' },
  NI: { slug: 'belfast', name: 'Belfast' },
};

const DEFAULT_HERO_IMAGE =
  'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80';

// Inline-SVG flags for the card's location border. Flag emoji render as bare
// letters on Windows/Linux Chrome, so the flags are drawn by hand instead. Each
// is stretched to cover and cropped, then masked so only its outer edges show.
const SaltireFlag: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 60 40" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="60" height="40" fill="#0065BD" />
    <path d="M0 0 L60 40 M60 0 L0 40" stroke="#FFFFFF" strokeWidth="9" />
  </svg>
);

// Y Ddraig Goch sits in the centre of the flag, which the border never shows, so
// only the white-over-green field is drawn — that is all the frame needs.
const WelshFlag: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 60 40" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="60" height="20" fill="#FFFFFF" />
    <rect y="20" width="60" height="20" fill="#007A33" />
  </svg>
);

// At the border only the edges of the flag are seen, so St George's cross reads
// as red bands crossing a white frame.
const StGeorgeFlag: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 60 40" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="60" height="40" fill="#FFFFFF" />
    <rect x="25" width="10" height="40" fill="#CE1126" />
    <rect y="15" width="60" height="10" fill="#CE1126" />
  </svg>
);

// Northern Ireland has no official flag in common use, so a neutral frame is
// used rather than any emblem.
const NeutralFlag: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 60 40" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="60" height="20" fill="#F3F4F6" />
    <rect y="20" width="60" height="20" fill="#D1D5DB" />
  </svg>
);

const Home: React.FC = () => {
  const { news: liveNews, loading: newsLoading } = useLiveNews();
  const topCityPages = (cities as { name: string; slug: string }[]).slice(0, 6);

  const [region, setRegion] = useState<string | null>(null);
  const [nation, setNation] = useState<string | null>(null);
  const [city, setCity] = useState<string | null>(null);

  // The two answers the hero quick-start collects, handed to the full wizard.
  const [heroType, setHeroType] = useState<'residential' | 'commercial'>('residential');
  const [heroPostcode, setHeroPostcode] = useState('');

  // Ask the edge where the visitor is, so the hero — its location badge and its
  // photo — reflect their own area rather than a fixed one. A slow or failed
  // call simply leaves the badge hidden and the generic image in place.
  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);

    fetch('/api/resolve-partner', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : {}))
      .then((data: { region?: string | null; nation?: string | null; city?: string | null }) => {
        if (cancelled) return;
        if (data.region && UK_REGIONS_DATA[data.region]) setRegion(data.region);
        if (data.nation) setNation(data.nation);
        if (data.city) setCity(data.city);
      })
      .catch(() => {})
      .finally(() => clearTimeout(timer));

    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(timer);
    };
  }, []);

  const localImage = region ? REGION_IMAGE[region] : undefined;

  // Where we think the visitor is. The nation's flag is drawn across the card's
  // border, fading inwards, with the place captioned at the top. Nothing renders
  // when the location is unknown, so nobody sees a region that is not theirs —
  // Northern Ireland gets a neutral frame, since it has no flag in common use.
  const locationFlag = (() => {
    if (nation === 'Scotland') return { Flag: SaltireFlag, label: 'Scotland' };
    if (nation === 'Wales') return { Flag: WelshFlag, label: 'Wales' };
    if (nation === 'Northern Ireland') return { Flag: NeutralFlag, label: 'Northern Ireland' };
    if (nation === 'England') {
      const place = city || (region ? UK_REGIONS_DATA[region]?.region : '') || 'England';
      return { Flag: StGeorgeFlag, label: place };
    }
    return null;
  })();

  const startWizard = () => {
    const postcode = heroPostcode.trim().toUpperCase();
    if (!postcode) return;
    // Seed the wizard with the two answers the hero collected and open it on the
    // postcode step, so the visitor is not asked the same questions twice.
    const store = useWizardStore.getState();
    store.updateData({ propertyType: heroType, postcode });
    store.setStep(2);
    window.location.href = '/wizard';
  };

  return (
    <div className="bg-brand-white">
      {/* Live Ticker */}
      <div className="bg-brand-navy border-b border-brand-accent py-2.5 overflow-hidden whitespace-nowrap">
        <motion.div 
          animate={{ x: ['0%', '-25%'] }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="inline-flex text-[11px] font-bold uppercase tracking-[0.2em] text-white/80"
        >
          {/* Four identical copies. Shifting the strip by exactly 25% of its own
              width lands on the next copy, so the loop restarts seamlessly and
              stays in step with the content width. Each copy carries its own
              trailing gap so the copies are evenly spaced and equal in width. */}
          {[0,1,2,3].map(i => (
            <span key={i} className="flex gap-16 pr-16">
              <span className="flex items-center gap-2">
                <Zap className="h-3 w-3 text-brand-yellow" />
                OFGEM PRICE CAP (Q4 2026): <span className="text-white">{(NATIONAL_AVERAGES.energyPrice * 100).toFixed(2)}p/kWh</span>
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="h-3 w-3 text-brand-accent" />
                NEXT REVIEW (1 JAN 2027): <span className="text-brand-yellow">{(NATIONAL_AVERAGES.nextEnergyPrice * 100).toFixed(2)}p/kWh (+24%)</span>
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-3 w-3 text-brand-green" />
                AVG. ANNUAL SAVINGS: <span className="text-white">£{NATIONAL_AVERAGES.annualSavings}</span>
              </span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-12 pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl lg:text-6xl font-serif font-bold text-brand-navy leading-[1.1] mb-8">
                Compare solar panel <span className="text-brand-green italic">quotes</span> from trusted UK installers.
              </h1>
              <p className="text-xl text-brand-muted leading-relaxed mb-10 max-w-xl">
                Get up to 3 free, no-obligation solar panel quotes from MCS-certified installers covering your postcode. Independent guidance and real UK cost data for your home or business.
              </p>
              <div className="flex flex-col sm:flex-row gap-5">
                <Link to="/wizard" className="bg-brand-navy text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group">
                  Get Your Free Solar Quotes
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/installers" className="bg-white border border-brand-accent text-brand-navy px-8 py-4 rounded-full font-bold text-lg hover:border-brand-navy transition-all flex items-center justify-center">
                  Compare Local Installers
                </Link>
              </div>
              
              <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4">
                {[
                  { label: 'Independent advice', icon: ShieldCheck },
                  { label: 'UK data driven', icon: Database },
                  { label: 'Vetted network', icon: Scale }
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2.5 text-xs text-brand-muted font-bold uppercase tracking-widest">
                    <item.icon className="h-4 w-4 text-brand-yellow" />
                    {item.label}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className={`relative z-10 overflow-hidden rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] p-8 sm:p-10 border border-brand-accent ${locationFlag ? '' : 'bg-white'}`}>
                {locationFlag && (
                  <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
                    {/* The flag is stretched to cover the card; the inset panel
                        then washes it out from the middle, leaving a thick flag
                        edge that fades inwards. */}
                    <locationFlag.Flag className="h-full w-full" />
                    <div
                      className="absolute inset-[16px] rounded-[1.5rem] bg-white"
                      style={{
                        boxShadow:
                          '0 0 6px 0 rgba(253, 252, 251, 0.9), 0 0 14px 0 rgba(253, 252, 251, 0.8), 0 0 24px 0 rgba(253, 252, 251, 0.6)',
                      }}
                    />
                  </div>
                )}

                {locationFlag && (
                  <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted">
                    Your area &middot; {locationFlag.label}
                  </p>
                )}

                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-brand-navy mb-2">
                  Get your free solar estimate
                </h2>
                <p className="text-sm text-brand-muted leading-relaxed mb-6">
                  Two quick questions, then a personalised estimate of your solar potential, savings and payback period.
                </p>

                <p className="text-[10px] font-bold text-brand-muted uppercase tracking-[0.2em] mb-2">
                  I'm looking for
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {[
                    { id: 'residential', label: 'Home', icon: HomeIcon },
                    { id: 'commercial', label: 'Business', icon: Building2 },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setHeroType(opt.id as 'residential' | 'commercial')}
                      className={`flex items-center justify-center gap-2 rounded-2xl border-2 p-4 font-bold transition-all ${
                        heroType === opt.id
                          ? 'border-brand-navy bg-brand-navy/5 text-brand-navy'
                          : 'border-brand-accent text-brand-muted hover:border-brand-navy/30'
                      }`}
                    >
                      <opt.icon className="h-5 w-5" />
                      {opt.label}
                    </button>
                  ))}
                </div>

                <label className="block text-[10px] font-bold text-brand-navy uppercase tracking-[0.15em] mb-1.5">
                  Postcode
                </label>
                <input
                  type="text"
                  value={heroPostcode}
                  onChange={(e) => setHeroPostcode(e.target.value.toUpperCase())}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') startWizard();
                  }}
                  placeholder="e.g. SW1A 1AA"
                  className="w-full rounded-2xl border-2 border-brand-accent p-4 text-lg font-bold outline-none transition-all focus:border-brand-navy"
                />

                <button
                  type="button"
                  onClick={startWizard}
                  disabled={!heroPostcode.trim()}
                  className="mt-4 w-full flex items-center justify-center gap-2 rounded-2xl bg-brand-navy px-6 py-4 text-base font-bold text-white transition-all hover:bg-brand-navy/90 disabled:opacity-50"
                >
                  Get my free estimate
                  <ArrowRight className="h-5 w-5" />
                </button>

                <p className="mt-4 text-center text-[10px] font-bold uppercase tracking-wider text-brand-muted">
                  Free &amp; independent &middot; No obligation
                </p>
              </div>

              {/* Decorative images — the top square carries the visitor's area
                  once their region is known, and a generic solar roof until. */}
              <div className="absolute -top-12 -right-12 w-64 h-64 rounded-[2rem] overflow-hidden shadow-2xl -z-0 rotate-6 border-4 border-white">
                <img 
                  src={localImage ? `/images/locations/${localImage.slug}.jpg` : DEFAULT_HERO_IMAGE} 
                  alt={localImage ? `A view of ${localImage.name}` : 'Solar panels on a UK roof'}
                  width="600"
                  height="600"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 w-48 h-48 rounded-[2rem] overflow-hidden shadow-2xl -z-0 -rotate-6 border-4 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=400&q=80" 
                  alt="Solar Installation"
                  width="400"
                  height="400"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Industry News & Grants Carousel */}
      <section className="py-20 bg-white border-y border-brand-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 text-brand-green font-bold text-xs uppercase tracking-widest mb-3">
                <Newspaper className="h-4 w-4" />
                Latest Grant Updates & News
              </div>
              <h2 className="text-3xl font-serif font-bold text-brand-navy">Renewable Energy Intelligence</h2>
            </div>
            <Link to="/education" className="text-brand-navy font-bold flex items-center gap-2 hover:gap-3 transition-all">
              View All Insights <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {newsLoading ? (
              // Skeleton Loaders
              [1, 2, 3, 4].map(i => (
                <div key={i} className="bg-brand-white p-6 rounded-[2rem] border border-brand-accent h-full flex flex-col animate-pulse">
                  <div className="flex justify-between items-start mb-6">
                    <div className="h-6 w-20 bg-gray-200 rounded-full"></div>
                    <div className="h-4 w-16 bg-gray-200 rounded"></div>
                  </div>
                  <div className="h-6 w-full bg-gray-200 rounded mb-3"></div>
                  <div className="h-6 w-3/4 bg-gray-200 rounded mb-6"></div>
                  <div className="h-16 w-full bg-gray-100 rounded mb-6 flex-grow"></div>
                </div>
              ))
            ) : (
              liveNews.map((news) => (
                <a key={news.id} href={news.link} target="_blank" rel="noopener noreferrer">
                  <motion.div 
                    whileHover={{ y: -5 }}
                    className="bg-brand-white p-6 rounded-[2rem] border border-brand-accent h-full flex flex-col group cursor-pointer"
                  >
                    <div className="flex justify-between items-start mb-6">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-white px-2.5 py-1 rounded-full text-brand-muted border border-brand-accent">
                        {news.category}
                      </span>
                      <span className="text-[10px] font-bold text-brand-muted uppercase">{news.date}</span>
                    </div>
                    <h3 className="text-lg font-serif font-bold text-brand-navy mb-3 leading-tight group-hover:text-brand-green transition-colors line-clamp-3">
                      {news.title}
                    </h3>
                    <p className="text-sm text-brand-muted leading-relaxed mb-6 flex-grow line-clamp-3">
                      {news.summary}
                    </p>
                    <div className="flex items-center gap-2 text-xs font-bold text-brand-navy group-hover:gap-3 transition-all">
                      Read Source Article <ChevronRight className="h-4 w-4" />
                    </div>
                  </motion.div>
                </a>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="py-24 bg-brand-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <h2 className="text-4xl font-serif font-bold text-brand-navy mb-4">Interactive UK Solar Map</h2>
            <p className="text-lg text-brand-muted">Click a region to see actual installation benchmarks, ROI estimates, and local energy price variations based on Q4 2026 data.</p>
          </div>
          <UKMap />
        </div>
      </section>

      {/* SEO Hub Section */}
      <section className="py-24 bg-white border-y border-brand-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-3">
              Popular solar searches
            </p>
            <h2 className="text-4xl font-serif font-bold text-brand-navy mb-5">
              Explore solar quotes, costs, batteries and business solar
            </h2>
            <p className="text-lg text-brand-muted leading-relaxed">
              Solarpedia is built to answer both research-stage and buyer-stage searches. Whether you want to understand solar costs, compare installers, or request commercial solar quotes, start from the hub that matches your intent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {[
              {
                title: 'Solar panel quotes by city',
                desc: 'Compare local quote pages, postcode-led routing, and installer availability in the UK cities we cover.',
                link: '/solar-panel-quotes',
                cta: 'Browse quote pages',
              },
              {
                title: 'Local solar installers',
                desc: 'Search the MCS-certified installer directory and compare providers by area, technology and accreditation.',
                link: '/installers',
                cta: 'Search installers',
              },
              {
                title: 'Solar panel costs',
                desc: 'See typical UK installation prices by system size and understand what drives the final quote you receive.',
                link: '/solar-panels-cost',
                cta: 'View cost guide',
              },
              {
                title: 'Solar battery storage',
                desc: 'Understand battery costs, payback periods and how adding storage changes the savings from your panels.',
                link: '/solar-battery-cost',
                cta: 'Explore batteries',
              },
              {
                title: 'Commercial solar UK',
                desc: 'Find commercial solar guidance for warehouses, offices, schools, farms, retail sites, and industrial premises.',
                link: '/commercial-solar',
                cta: 'Explore commercial solar',
              },
              {
                title: 'Savings calculator',
                desc: 'Estimate your roof suitability, annual generation, savings and payback period in a couple of minutes.',
                link: '/wizard',
                cta: 'Run the calculator',
              },
            ].map((item) => (
              <div key={item.title} className="bg-brand-white rounded-[2rem] border border-brand-accent p-8">
                <h3 className="text-2xl font-serif font-bold text-brand-navy mb-4">{item.title}</h3>
                <p className="text-brand-muted leading-relaxed mb-6">{item.desc}</p>
                <Link to={item.link} className="inline-flex items-center gap-2 text-brand-navy font-bold hover:text-brand-green transition-colors">
                  {item.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

          <div className="bg-brand-accent/20 rounded-[2rem] p-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <h3 className="text-2xl font-serif font-bold text-brand-navy mb-3">Top city quote searches</h3>
                <p className="text-brand-muted">These city pages help users looking for local solar panel quotes and installer comparisons.</p>
              </div>
              <Link to="/solar-panel-quotes" className="text-brand-navy font-bold hover:text-brand-green transition-colors">
                View all city quote pages
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {topCityPages.map((city) => (
                <Link
                  key={city.slug}
                  to={`/solar-panel-quotes/${city.slug}`}
                  className="rounded-full border border-brand-accent bg-white px-4 py-2 text-sm font-semibold text-brand-navy hover:border-brand-navy transition-colors"
                >
                  Solar panel quotes {city.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-brand-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-serif font-bold text-brand-navy mb-4">Frequently asked solar questions</h2>
            <p className="text-lg text-brand-muted">
              These are some of the most common questions people ask before comparing quotes or speaking to installers.
            </p>
          </div>
          <div className="space-y-5">
            {homeFaqs.map((item) => (
              <div key={item.question} className="rounded-[2rem] border border-brand-accent bg-white p-8">
                <h3 className="text-2xl font-serif font-bold text-brand-navy mb-3">{item.question}</h3>
                <p className="text-brand-muted leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Transparency Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-navy rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-brand-yellow text-[10px] font-bold uppercase tracking-wider mb-8">
                  <ShieldCheck className="h-4 w-4" />
                  Our Neutrality Commitment
                </div>
                <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
                  Impartial advice. <br/>
                  <span className="text-brand-yellow">Zero sales pressure.</span>
                </h2>
                <p className="text-brand-accent text-lg mb-12 leading-relaxed opacity-90">
                  Solarpedia exists to help you make an intelligent financial decision. We are funded by the industry to provide data, not to sell you panels.
                </p>
                <div className="space-y-8">
                  {[
                    { icon: ShieldCheck, title: 'No Commission Bias', desc: 'We do not take cuts from installer sales. Our data remains untainted by financial incentives.' },
                    { icon: Scale, title: 'Suitability Focused', desc: 'If solar isn\'t right for your roof, we will tell you. We care about accuracy over conversions.' },
                    { icon: Database, title: 'Verified Methodology', desc: 'Every calculation uses official Ofgem price caps and Met Office regional irradiance data.' },
                  ].map((item, i) => (
                    <motion.div 
                      key={item.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-6"
                    >
                      <div className="h-12 w-12 rounded-2xl bg-white/5 flex items-center justify-center flex-shrink-0 border border-white/10">
                        <item.icon className="h-6 w-6 text-brand-yellow" />
                      </div>
                      <div>
                        <h3 className="font-bold text-xl mb-1">{item.title}</h3>
                        <p className="text-brand-accent text-sm leading-relaxed opacity-70">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Independent', desc: 'No rankings for sale' },
                    { label: 'Transparent', desc: 'Open data policy' },
                    { label: 'Vetted', desc: 'Strict MCS audit' },
                    { label: 'Consumer-First', desc: 'Which? inspired UX' },
                  ].map((stat) => (
                    <motion.div 
                      key={stat.label} 
                      whileHover={{ scale: 1.05 }}
                      className="bg-white/5 p-8 rounded-[2rem] border border-white/10 text-center"
                    >
                      <Info className="h-6 w-6 text-brand-yellow mx-auto mb-4" />
                      <h3 className="font-bold text-lg mb-2">{stat.label}</h3>
                      <p className="text-xs text-brand-accent leading-relaxed opacity-60">{stat.desc}</p>
                    </motion.div>
                  ))}
                </div>
                {/* Decorative blob */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-yellow/10 rounded-full blur-[120px] -z-0" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="data" className="py-24 bg-white border-t border-brand-accent">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[3rem] border border-brand-accent bg-brand-accent/20 p-10 md:p-14">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-3">Data methodology</p>
            <h2 className="text-4xl font-serif font-bold text-brand-navy mb-6">How Solarpedia builds its solar estimates</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Energy assumptions',
                  desc: 'We model savings using current UK electricity pricing benchmarks, tariff assumptions, and estimated self-consumption behaviour.',
                },
                {
                  title: 'Property inputs',
                  desc: 'Postcode, roof area, orientation, usage pattern, and battery preference all shape the estimate you see on the results page.',
                },
                {
                  title: 'Commercial intent routing',
                  desc: 'Quote and installer pages are organised to help users move from research into city-level and commercial quote journeys quickly.',
                },
              ].map((item) => (
                <div key={item.title} className="rounded-[2rem] border border-brand-accent bg-white p-6">
                  <h3 className="text-xl font-serif font-bold text-brand-navy mb-3">{item.title}</h3>
                  <p className="text-brand-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link to="/education" className="bg-brand-navy text-white px-8 py-4 rounded-full font-bold text-base hover:shadow-xl transition-all text-center">
                Explore solar guides
              </Link>
              <Link to="/wizard" className="bg-white border border-brand-accent text-brand-navy px-8 py-4 rounded-full font-bold text-base hover:border-brand-navy transition-all text-center">
                Run the savings wizard
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-28 bg-brand-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-navy mb-6">Ready for a data-driven forecast?</h2>
          <p className="text-brand-muted text-xl mb-12 max-w-2xl mx-auto">Join thousands of UK homeowners using Solarpedia to bypass the sales pitch and see real numbers.</p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Link to="/wizard" className="inline-flex items-center gap-2 bg-brand-navy text-white px-10 py-5 rounded-full font-bold text-xl hover:shadow-2xl hover:-translate-y-1 transition-all group">
              Start Your Free Estimate
              <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="mt-10 flex items-center justify-center gap-8 text-xs font-bold text-brand-muted uppercase tracking-widest">
            <span className="flex items-center gap-2"><Database className="h-4 w-4 text-brand-yellow" /> Verified Data</span>
            <span className="flex items-center gap-2"><Shield className="h-4 w-4 text-brand-navy" /> GDPR Compliant</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
