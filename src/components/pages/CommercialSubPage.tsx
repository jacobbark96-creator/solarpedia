import React from 'react';
import { ArrowRight, Check, Building2 } from 'lucide-react';
import { Link } from '../Link';
import type { CommercialPage } from '../../data/commercialPages';

interface CommercialSubPageProps {
  page: CommercialPage;
}

const CommercialSubPage: React.FC<CommercialSubPageProps> = ({ page }) => {
  return (
    <div className="bg-brand-white min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-brand-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-sm text-brand-muted">
          <a href="/" className="hover:text-brand-navy">Home</a>
          <span className="mx-2">/</span>
          <a href="/commercial-solar/" className="hover:text-brand-navy">Commercial Solar</a>
          <span className="mx-2">/</span>
          <span className="text-brand-navy font-semibold">{page.eyebrow}</span>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-brand-navy text-white pt-20 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-brand-yellow text-sm font-semibold mb-6">
                <Building2 className="h-4 w-4" />
                <span>{page.eyebrow}</span>
              </div>
              <h1 className="text-4xl lg:text-5xl font-serif font-bold leading-tight mb-6">
                {page.h1}
              </h1>
              <p className="text-lg text-brand-accent leading-relaxed mb-10 max-w-xl">
                {page.intro}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/commercial-solar/quotes"
                  className="bg-brand-yellow text-brand-navy px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  Get Commercial Quotes
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/commercial-solar/calculator"
                  className="bg-white/5 border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center"
                >
                  Run the Calculator
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src={page.heroImage}
                alt={page.h1}
                width="1200"
                height="800"
                loading="lazy"
                className="rounded-[2.5rem] shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-white border-b border-brand-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {page.highlights.map((item) => (
              <div key={item.label} className="text-center sm:text-left">
                <p className="text-xs font-bold text-brand-muted uppercase tracking-wide mb-1">{item.label}</p>
                <p className="text-2xl font-serif font-bold text-brand-navy">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {page.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-3xl font-serif font-bold text-brand-navy mb-4">{section.heading}</h2>
              <p className="text-lg text-brand-muted leading-relaxed mb-6">{section.body}</p>
              {section.points && (
                <ul className="space-y-3">
                  {section.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-1 h-5 w-5 rounded-full bg-brand-green/10 flex items-center justify-center flex-shrink-0">
                        <Check className="h-3 w-3 text-brand-green" />
                      </span>
                      <span className="text-brand-navy leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Assumptions table */}
      {page.assumptions && (
        <section className="pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border border-brand-accent rounded-[2.5rem] p-8 md:p-10">
              <h2 className="text-2xl font-serif font-bold text-brand-navy mb-2">{page.assumptions.heading}</h2>
              <p className="text-sm text-brand-muted mb-6">Transparent planning figures so you can sense-check any quote.</p>
              <div className="divide-y divide-brand-accent border-y border-brand-accent">
                {page.assumptions.rows.map((row) => (
                  <div key={row.label} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-4">
                    <span className="text-brand-muted font-medium">{row.label}</span>
                    <span className="text-brand-navy font-bold">{row.value}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-brand-muted mt-6 leading-relaxed">{page.assumptions.note}</p>
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-brand-navy mb-8">Frequently asked questions</h2>
          <div className="space-y-4">
            {page.faqs.map((faq) => (
              <div key={faq.question} className="bg-white border border-brand-accent rounded-[2rem] p-6">
                <h3 className="text-lg font-serif font-bold text-brand-navy mb-2">{faq.question}</h3>
                <p className="text-brand-muted leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion CTA */}
      <section className="pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-navy rounded-[3rem] p-10 md:p-14 text-white text-center">
            <h2 className="text-3xl font-serif font-bold mb-4">Request a commercial solar quote</h2>
            <p className="text-brand-accent mb-8 max-w-2xl mx-auto">
              Tell us about your site and we will route your enquiry to installers who cover commercial projects in your area. Free, no obligation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/commercial-solar/quotes"
                className="bg-brand-yellow text-brand-navy px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all"
              >
                Get 3 Free Quotes
              </Link>
              <Link
                to="/installers"
                className="bg-white/5 border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all"
              >
                Browse Installers
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related links */}
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-serif font-bold text-brand-navy mb-6">Explore the commercial solar section</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {page.related.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center justify-between bg-white border border-brand-accent rounded-2xl px-6 py-4 hover:border-brand-navy transition-colors"
              >
                <span className="font-bold text-brand-navy">{item.label}</span>
                <ArrowRight className="h-4 w-4 text-brand-muted" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CommercialSubPage;
