import React from 'react';
import { Link } from '../Link';
import type { PartnerProfile } from '../../lib/partners';
import { MapPin, ShieldCheck, Globe, Check } from 'lucide-react';

// Public profile for one vetted partner, at /partners/<slug>. The content is
// baked in at build time from Supabase, so this is a plain presentational view
// with no data fetching of its own.

type Props = {
  partner: PartnerProfile;
};

const prettyUrl = (url: string) => url.replace(/^https?:\/\//i, '').replace(/\/$/, '');

const PartnerProfile: React.FC<Props> = ({ partner }) => {
  const accent = partner.accent_colour || '#1E3A5F';
  const features = partner.features ?? [];
  const areas = partner.areas ?? [];

  return (
    <div className="bg-brand-white">
      <section className="relative overflow-hidden" style={{ backgroundColor: accent }}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-14 md:pt-20 md:pb-20">
          <div className="flex flex-col md:flex-row md:items-center gap-8">
            <div className="h-28 w-28 rounded-3xl bg-white p-4 flex items-center justify-center shadow-lg shrink-0">
              {partner.logo_url ? (
                <img
                  src={partner.logo_url}
                  alt={partner.name}
                  className="max-h-full max-w-full object-contain"
                />
              ) : (
                <span className="text-4xl font-serif font-bold" style={{ color: accent }}>
                  {partner.name.charAt(0)}
                </span>
              )}
            </div>
            <div className="text-white">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/80 mb-3">
                <ShieldCheck className="h-3.5 w-3.5" />
                Solarpedia verified partner
              </p>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
                {partner.name}
              </h1>
              {areas.length > 0 && (
                <p className="flex items-center gap-2 text-white/85">
                  <MapPin className="h-4 w-4" />
                  Covering {areas.join(', ')}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {partner.description && (
              <div className="bg-white border border-brand-accent rounded-[2.5rem] p-8 md:p-10">
                <h2 className="text-2xl font-serif font-bold text-brand-navy mb-4">
                  About {partner.name}
                </h2>
                <p className="text-brand-muted leading-relaxed">{partner.description}</p>
              </div>
            )}

            {features.length > 0 && (
              <div className="bg-white border border-brand-accent rounded-[2.5rem] p-8 md:p-10">
                <h2 className="text-2xl font-serif font-bold text-brand-navy mb-6">
                  What {partner.name} offers
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-3 bg-brand-white border border-brand-accent rounded-2xl p-4"
                    >
                      <span
                        className="h-6 w-6 rounded-full flex items-center justify-center shrink-0 text-white"
                        style={{ backgroundColor: accent }}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-sm font-medium text-brand-navy">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white border border-brand-accent rounded-[2.5rem] p-8 md:p-10">
              <h2 className="text-2xl font-serif font-bold text-brand-navy mb-4">
                Get a quote from {partner.name}
              </h2>
              <p className="text-brand-muted leading-relaxed mb-6">
                Compare pricing from vetted partners covering your postcode.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/solar-panel-quotes"
                  className="inline-block text-white px-8 py-4 rounded-full font-bold text-base hover:shadow-2xl hover:-translate-y-0.5 transition-all text-center"
                  style={{ backgroundColor: accent }}
                >
                  Request a solar quote
                </Link>
                {partner.website_url && (
                  <a
                    href={partner.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-white border border-brand-accent text-brand-navy px-8 py-4 rounded-full font-bold text-base hover:border-brand-navy transition-all"
                  >
                    <Globe className="h-4 w-4" />
                    Visit website
                  </a>
                )}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            {partner.website_url && (
              <div className="bg-white border border-brand-accent rounded-[2.5rem] p-8">
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-3">
                  Website
                </div>
                <a
                  href={partner.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 text-sm font-bold text-brand-navy hover:text-brand-green transition-colors break-all"
                >
                  <Globe className="h-4 w-4 shrink-0 mt-0.5" />
                  {prettyUrl(partner.website_url)}
                </a>
              </div>
            )}

            {areas.length > 0 && (
              <div className="bg-white border border-brand-accent rounded-[2.5rem] p-8">
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-3">
                  Postcode areas covered
                </div>
                <div className="flex flex-wrap gap-2">
                  {areas.map((area) => (
                    <span
                      key={area}
                      className="text-xs font-mono font-bold text-brand-navy bg-brand-white border border-brand-accent px-2.5 py-1 rounded-full"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white border border-brand-accent rounded-[2.5rem] p-8">
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-3">
                Why Solarpedia lists them
              </div>
              <p className="text-sm text-brand-muted leading-relaxed">
                Every partner is vetted for accreditation, workmanship and aftercare before we
                route enquiries to them.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default PartnerProfile;
