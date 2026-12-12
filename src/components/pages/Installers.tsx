import React from 'react';
import { motion } from 'framer-motion';
import { Link } from '../Link';
import installerDataset from '../../data/certifiedInstallers.json';

type InstallerRecord = {
  slug: string;
  name: string;
  sourceCity: string;
  sourceCitySlug: string;
  distanceMiles: number | null;
  address: string;
  certificationNumber: string;
  certificationBody: string;
  tags: string[];
  phone: string;
  website: string;
  rating: number | null;
  reviews: number | null;
  cities: string[];
  citySlugs: string[];
};

const dataset = installerDataset as {
  generatedAt: string;
  disclaimer: string;
  installers: InstallerRecord[];
};

// The installer list repeats the same handful of icons on every card. Rendering
// each icon once as an SVG <symbol> and referencing it with <use> keeps the
// duplicated inline <svg> markup out of the (largely prerendered) page HTML.
type IconShape = { tag: 'path' | 'circle'; attrs: Record<string, string | number> };

const ICONS: Record<string, IconShape[]> = {
  'badge-check': [
    { tag: 'path', attrs: { d: 'M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z' } },
    { tag: 'path', attrs: { d: 'm9 12 2 2 4-4' } },
  ],
  'map-pin': [
    { tag: 'path', attrs: { d: 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0' } },
    { tag: 'circle', attrs: { cx: 12, cy: 10, r: 3 } },
  ],
  star: [
    { tag: 'path', attrs: { d: 'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z' } },
  ],
  'shield-check': [
    { tag: 'path', attrs: { d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z' } },
    { tag: 'path', attrs: { d: 'm9 12 2 2 4-4' } },
  ],
  phone: [
    { tag: 'path', attrs: { d: 'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384' } },
  ],
  'external-link': [
    { tag: 'path', attrs: { d: 'M15 3h6v6' } },
    { tag: 'path', attrs: { d: 'M10 14 21 3' } },
    { tag: 'path', attrs: { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' } },
  ],
  search: [
    { tag: 'path', attrs: { d: 'm21 21-4.34-4.34' } },
    { tag: 'circle', attrs: { cx: 11, cy: 11, r: 8 } },
  ],
};

const Icon: React.FC<{ name: string; className?: string }> = ({ name, className }) => (
  <svg className={`ico ${className ?? ''}`} viewBox="0 0 24 24" aria-hidden="true">
    <use href={`#ic-${name}`} />
  </svg>
);

const IconSprite: React.FC = () => (
  <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
    <defs>
      {Object.entries(ICONS).map(([name, shapes]) => (
        <symbol key={name} id={`ic-${name}`} viewBox="0 0 24 24">
          {shapes.map((shape, i) => React.createElement(shape.tag, { key: i, ...shape.attrs }))}
        </symbol>
      ))}
    </defs>
  </svg>
);

const Installers: React.FC = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [locationTerm, setLocationTerm] = React.useState('');

  const installersWithRatings = dataset.installers.filter(i => i.rating !== null).length;
  const batteryQualified = dataset.installers.filter(i => i.tags.some(t => t.toLowerCase().includes('battery'))).length;

  const filteredInstallers = React.useMemo(() => {
    return dataset.installers.filter((installer) => {
      const matchesSearch = 
        installer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        installer.certificationBody.toLowerCase().includes(searchTerm.toLowerCase()) ||
        installer.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesLocation = 
        installer.address.toLowerCase().includes(locationTerm.toLowerCase()) ||
        installer.cities.some(city => city.toLowerCase().includes(locationTerm.toLowerCase()));

      return matchesSearch && matchesLocation;
    });
  }, [searchTerm, locationTerm]);

  // Prerender a short first page of listings; the search filters the full
  // dataset client-side, so the rest stay reachable without bloating the HTML.
  const visibleInstallers = filteredInstallers.slice(0, 12);

  return (
    <div className="bg-brand-white min-h-screen pt-12 pb-24">
      <IconSprite />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-serif font-bold text-brand-navy mb-4">MCS-Certified Solar Installers</h1>
            <p className="text-brand-muted text-lg">
              Search our imported directory of publicly listed MCS-certified solar installers. These records are sourced from a public directory and are not automatically Solarpedia-vetted partners.
            </p>
          </div>
          <div className="bg-brand-green/10 px-6 py-3 rounded-2xl flex items-center gap-3 text-brand-green font-bold border border-brand-green/20">
            <Icon name="shield-check" className="h-6 w-6" />
            <span>{dataset.installers.length.toLocaleString()} MCS-Certified Installers</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="bg-white p-5 rounded-2xl border border-brand-accent">
            <p className="text-[10px] font-bold text-brand-muted uppercase tracking-wider mb-1">Imported Listings</p>
            <p className="text-2xl font-serif font-bold text-brand-navy">{dataset.installers.length.toLocaleString()}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-brand-accent">
            <p className="text-[10px] font-bold text-brand-muted uppercase tracking-wider mb-1">With Public Ratings</p>
            <p className="text-2xl font-serif font-bold text-brand-navy">{installersWithRatings.toLocaleString()}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-brand-accent">
            <p className="text-[10px] font-bold text-brand-muted uppercase tracking-wider mb-1">Battery Qualified</p>
            <p className="text-2xl font-serif font-bold text-brand-navy">{batteryQualified.toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-[2rem] shadow-xl border border-brand-accent flex flex-col md:flex-row gap-4 mb-10">
          <div className="flex-grow relative">
            <Icon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-brand-muted" />
            <input
              type="text"
              placeholder="Search by installer, certification body, or technology..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-brand-white border border-brand-accent outline-none focus:border-brand-navy transition-all"
            />
          </div>
          <div className="flex-grow relative">
            <Icon name="map-pin" className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-brand-muted" />
            <input
              type="text"
              placeholder="City or address keyword"
              value={locationTerm}
              onChange={(e) => setLocationTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-brand-white border border-brand-accent outline-none focus:border-brand-navy transition-all"
            />
          </div>
          <div className="bg-brand-navy text-white px-6 py-4 rounded-2xl font-bold flex items-center justify-center min-w-44">
            {filteredInstallers.length.toLocaleString()} Matches
          </div>
        </div>

        <div className="bg-white p-5 rounded-[2rem] border border-brand-accent mb-16">
          <p className="text-sm text-brand-muted leading-relaxed">
            Data refreshed on{' '}
            {new Date(dataset.generatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}. {dataset.disclaimer}
          </p>
        </div>

        <div className="space-y-6">
          {visibleInstallers.map((installer) => (
            <motion.div
              key={installer.slug}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-6 md:p-8 rounded-[2.5rem] border border-brand-accent shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row gap-8 items-start"
            >
              <div className="h-24 w-24 rounded-3xl bg-brand-navy text-white flex items-center justify-center text-2xl font-serif font-bold shadow-inner flex-shrink-0">
                {installer.name.slice(0, 1)}
              </div>

              <div className="flex-grow text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                  <h3 className="text-2xl font-serif font-bold text-brand-navy">{installer.name}</h3>
                  <Icon name="badge-check" className="h-6 w-6 text-brand-green" />
                </div>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-4 text-sm font-medium text-brand-muted">
                  <span className="flex items-center gap-1">
                    <Icon name="map-pin" className="h-4 w-4" /> {installer.cities.join(', ')}
                  </span>
                  {installer.rating !== null && installer.reviews !== null && (
                    <span className="flex items-center gap-1">
                      <Icon name="star" className="ico-fill h-4 w-4 text-brand-yellow" /> {installer.rating} ({installer.reviews} reviews)
                    </span>
                  )}
                  {installer.distanceMiles !== null && <span>{installer.distanceMiles.toFixed(1)} mi from source city</span>}
                </div>
                <p className="text-sm text-brand-muted mb-4">{installer.address}</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-4">
                  <span className="bg-brand-green/10 text-brand-green text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    MCS Certified
                  </span>
                  <span className="bg-brand-accent/30 text-brand-navy text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    {installer.certificationNumber} · {installer.certificationBody}
                  </span>
                </div>
                <div className="flex flex-wrap justify-center md:justify-start gap-2">
                  {installer.tags.map((tag) => (
                    <span key={tag} className="bg-brand-accent/30 text-brand-navy text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 w-full md:w-auto">
                <Link to="/wizard" className="bg-brand-navy text-white px-8 py-3 rounded-full font-bold flex items-center justify-center gap-2 hover:shadow-lg transition-all">
                  Request Quote
                  <Icon name="external-link" className="h-4 w-4" />
                </Link>
                <div className="flex gap-2">
                  {installer.phone ? (
                    <a href={`tel:${installer.phone}`} className="flex-1 p-3 rounded-full border border-brand-accent hover:border-brand-navy transition-all flex justify-center">
                      <Icon name="phone" className="h-5 w-5 text-brand-navy" />
                    </a>
                  ) : (
                    <div className="flex-1 p-3 rounded-full border border-brand-accent/50 flex justify-center opacity-40">
                      <Icon name="phone" className="h-5 w-5 text-brand-navy" />
                    </div>
                  )}
                  {installer.website ? (
                    <a href={installer.website} target="_blank" rel="noopener noreferrer" className="flex-1 p-3 rounded-full border border-brand-accent hover:border-brand-navy transition-all flex justify-center">
                      <Icon name="badge-check" className="h-5 w-5 text-brand-navy" />
                    </a>
                  ) : (
                    <div className="flex-1 p-3 rounded-full border border-brand-accent/50 flex justify-center opacity-40">
                      <Icon name="badge-check" className="h-5 w-5 text-brand-navy" />
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {!visibleInstallers.length && (
            <div className="bg-white p-10 rounded-[2.5rem] border border-brand-accent text-center">
              <h3 className="text-2xl font-serif font-bold text-brand-navy mb-3">No installers found</h3>
              <p className="text-brand-muted">Try a broader city or remove some search terms.</p>
            </div>
          )}
        </div>

        {filteredInstallers.length > visibleInstallers.length && (
          <div className="mt-8 text-center text-sm text-brand-muted">
            Showing the first {visibleInstallers.length} installers of {filteredInstallers.length.toLocaleString()} matches.
          </div>
        )}

        <div className="mt-24 bg-brand-navy rounded-[3rem] p-12 text-white overflow-hidden relative">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold mb-8">How Solarpedia Uses This Directory</h2>
              <div className="space-y-6">
                {[
                  { title: 'Verified MCS Status', desc: 'Every listing shown here comes from a public MCS-certified installer directory focused on Solar PV.' },
                  { title: 'Not Automatically Vetted', desc: 'A listing here does not mean Solarpedia has completed its own financial, workmanship, or customer-service review.' },
                  { title: 'Best Used As A Starting Point', desc: 'Use the directory to shortlist local certified installers, then request quotes and carry out your own due diligence.' },
                ].map((item) => (
                  <div key={item.title}>
                    <h4 className="font-bold text-brand-yellow mb-1">{item.title}</h4>
                    <p className="text-brand-accent text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 flex flex-col items-center justify-center p-8 text-center">
                  <Icon name="shield-check" className="h-12 w-12 text-brand-yellow mb-4" />
                  <p className="font-bold">Public MCS Data</p>
                </div>
                <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 flex flex-col items-center justify-center p-8 text-center">
                  <Icon name="star" className="h-12 w-12 text-brand-yellow mb-4" />
                  <p className="font-bold">Use With Care</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Installers;
