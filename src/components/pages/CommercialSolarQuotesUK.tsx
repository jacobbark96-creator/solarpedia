import React from 'react';
import { Link } from '../Link';
import { getCommercialQuotesSeo } from '../../lib/seo';
import { COMMERCIAL_PAGE_LINKS } from '../../data/commercialPages';

export const commercialFaqs = [
  {
    question: 'How many commercial solar quotes should I get?',
    answer:
      'Three is usually enough to compare price, equipment, design approach and aftercare without slowing the process down. Compare them on a like-for-like basis rather than on headline cost alone.',
  },
  {
    question: 'What information speeds up a commercial solar quote?',
    answer:
      'Your site address and postcode, approximate annual electricity usage or bills, roof or land details, and any known constraints. The more accurate the inputs, the more realistic the proposals you will receive.',
  },
  {
    question: 'Is there a difference between residential and commercial solar quotes?',
    answer:
      'Yes. Commercial projects are quoted per kilowatt-peak at a larger scale and include considerations such as export limits, switchgear, three-phase supply and phasing that do not apply to a typical home.',
  },
];

const CommercialSolarQuotesUK: React.FC = () => {
  const seo = getCommercialQuotesSeo();

  return (
    <div className="bg-brand-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-3">
            {seo.h1}
          </p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-navy mb-5">
            Get 3 free commercial solar quotes
          </h1>
          <p className="text-lg text-brand-muted leading-relaxed">
            {seo.intro}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              to="/commercial-solar/calculator"
              className="bg-brand-navy text-white px-8 py-4 rounded-full font-bold text-base hover:shadow-2xl hover:-translate-y-0.5 transition-all text-center"
            >
              Model your ROI first
            </Link>
            <Link
              to="/installers"
              className="bg-white border border-brand-accent text-brand-navy px-8 py-4 rounded-full font-bold text-base hover:border-brand-navy transition-all text-center"
            >
              Browse commercial installers
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-brand-accent rounded-[2.5rem] p-8 md:p-10">
              <h2 className="text-2xl font-serif font-bold text-brand-navy mb-4">What affects commercial pricing</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { title: 'Site size & roof condition', text: 'Usable area, structural condition, access and safety.' },
                  { title: 'Export limits', text: 'DNO rules, metering, and whether export is required.' },
                  { title: 'Load profile', text: 'Daytime usage drives savings and ROI.' },
                  { title: 'Battery & EV charging', text: 'Storage and EV load shifting can improve self-consumption.' },
                  { title: 'Procurement & finance', text: 'CAPEX vs lease/PPA options and project approvals.' },
                  { title: 'Grid & electrical works', text: 'Switchgear upgrades and connection complexity.' },
                ].map((item) => (
                  <div key={item.title} className="bg-brand-white border border-brand-accent rounded-[2rem] p-6">
                    <div className="text-lg font-serif font-bold text-brand-navy mb-2">{item.title}</div>
                    <p className="text-sm text-brand-muted leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-brand-muted leading-relaxed mt-6">
                For a deeper breakdown of how these factors translate into price, see our{' '}
                <a href="/commercial-solar/costs/" className="text-brand-green font-bold hover:underline">
                  commercial solar costs
                </a>{' '}
                guide.
              </p>
            </div>

            <div className="bg-white border border-brand-accent rounded-[2.5rem] p-8 md:p-10">
              <h2 className="text-2xl font-serif font-bold text-brand-navy mb-4">Get ready for a faster quote</h2>
              <ul className="space-y-4 text-brand-muted text-base leading-relaxed">
                <li>Site address + postcode (for routing)</li>
                <li>Rooftop vs ground-mount preference</li>
                <li>Approx. annual electricity usage (kWh) or bills</li>
                <li>Available roof area and any known restrictions</li>
                <li>Target start date and decision timeline</li>
              </ul>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/commercial-solar"
                  className="bg-white border border-brand-accent text-brand-navy px-8 py-4 rounded-full font-bold text-base hover:border-brand-navy transition-all text-center"
                >
                  Explore business solar
                </Link>
                <Link
                  to="/wizard"
                  className="bg-brand-navy text-white px-8 py-4 rounded-full font-bold text-base hover:shadow-2xl hover:-translate-y-0.5 transition-all text-center"
                >
                  Run savings estimates
                </Link>
              </div>
            </div>

            <div className="bg-white border border-brand-accent rounded-[2.5rem] p-8 md:p-10">
              <h2 className="text-2xl font-serif font-bold text-brand-navy mb-4">Commercial solar: frequently asked</h2>
              <div className="space-y-4">
                {commercialFaqs.map((faq) => (
                  <div key={faq.question} className="border-b border-brand-accent pb-4 last:border-0 last:pb-0">
                    <h3 className="text-lg font-serif font-bold text-brand-navy mb-2">{faq.question}</h3>
                    <p className="text-brand-muted leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="bg-white border border-brand-accent rounded-[2.5rem] p-8">
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-3">
                Commercial solar section
              </div>
              <div className="space-y-3">
                {COMMERCIAL_PAGE_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block bg-brand-white border border-brand-accent rounded-2xl px-4 py-3 hover:border-brand-navy transition-colors"
                  >
                    <div className="text-sm font-bold text-brand-navy">{item.label}</div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-white border border-brand-accent rounded-[2.5rem] p-8">
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-3">
                Also explore
              </div>
              <div className="space-y-3">
                <Link
                  to="/solar-panel-quotes"
                  className="block bg-brand-white border border-brand-accent rounded-2xl px-4 py-3 hover:border-brand-navy transition-colors"
                >
                  <div className="text-sm font-bold text-brand-navy">Solar panel quotes by city</div>
                </Link>
                <Link
                  to="/installers"
                  className="block bg-brand-white border border-brand-accent rounded-2xl px-4 py-3 hover:border-brand-navy transition-colors"
                >
                  <div className="text-sm font-bold text-brand-navy">MCS-certified installers</div>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default CommercialSolarQuotesUK;
