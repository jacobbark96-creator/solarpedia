import React from 'react';
import { Building2, TrendingUp, ShieldCheck, Factory, Warehouse, Building, ArrowRight } from 'lucide-react';
import { Link } from '../Link';
import { COMMERCIAL_PAGE_LINKS } from '../../data/commercialPages';

const Business: React.FC = () => {
  return (
    <div className="bg-brand-white min-h-screen">
      {/* Hero */}
      <section className="bg-brand-navy text-white pt-24 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-brand-yellow text-sm font-semibold mb-6">
                <Building2 className="h-4 w-4" />
                <span>Commercial Solar Solutions</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
                Decarbonise your business with <span className="text-brand-yellow">data-driven</span> solar insights.
              </h1>
              <p className="text-xl text-brand-accent leading-relaxed mb-10 max-w-xl">
                Independent ROI analysis for warehouses, factories, and office blocks. Lock in energy costs and meet ESG targets without the sales pitch.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/wizard" className="bg-brand-yellow text-brand-navy px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
                  Get Commercial Estimate
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link to="/commercial-solar/quotes" className="bg-white/5 border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center">
                  Get Commercial Quotes
                </Link>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80" 
                alt="Commercial Solar"
                width="1200"
                height="800"
                className="rounded-[2.5rem] shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-xl border border-brand-accent text-brand-navy">
                <div className="flex items-center gap-4 mb-2">
                  <div className="h-10 w-10 rounded-full bg-brand-green/10 flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-brand-green" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-brand-muted uppercase">Indicative payback</p>
                    <p className="text-xl font-serif font-bold">4 - 8 years</p>
                  </div>
                </div>
                <p className="text-[10px] text-brand-muted max-w-[190px]">Illustrative range for daytime-heavy UK sites. Your result depends on load profile and tariff. <a href="/commercial-solar/roi/" className="underline">See assumptions</a>.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-brand-accent bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: 'Commercial Solar Calculator',
                desc: 'Model system size, generation, and ROI for business premises before you request proposals.',
                link: '/commercial-solar/calculator',
                cta: 'Open calculator',
              },
              {
                title: 'Commercial Solar Article',
                desc: 'Read what matters most for UK business solar procurement, forecasting, and operational fit.',
                link: '/education/article/commercial-solar-for-business-uk',
                cta: 'Read the guide',
              },
              {
                title: 'Installer Discovery',
                desc: 'Search the installer directory and shortlist MCS-certified providers before requesting proposals.',
                link: '/installers',
                cta: 'Browse installers',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-[2rem] border border-brand-accent bg-brand-white p-6">
                <h2 className="text-2xl font-serif font-bold text-brand-navy mb-3">{item.title}</h2>
                <p className="text-brand-muted leading-relaxed mb-5">{item.desc}</p>
                <Link to={item.link} className="inline-flex items-center gap-2 text-brand-navy font-bold hover:text-brand-green transition-colors">
                  {item.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial Types */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-brand-navy mb-4">Tailored for your industry</h2>
          <p className="text-brand-muted max-w-2xl mx-auto">We use specific usage patterns for different business types to ensure estimate accuracy.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Warehouse, name: 'Warehousing', roi: 'Typical 4 - 7 Years', feature: 'Large roof area optimization', to: '/commercial-solar/warehouse-solar' },
            { icon: Factory, name: 'Manufacturing', roi: 'Typical 4 - 8 Years', feature: 'High daytime usage matching', to: '/commercial-solar/industrial-solar' },
            { icon: Building, name: 'Office Blocks', roi: 'Typical 5 - 9 Years', feature: 'ESG compliance reporting', to: '/commercial-solar/office-solar' },
          ].map((type) => (
            <Link key={type.name} to={type.to} className="group block bg-white p-8 rounded-[2rem] border border-brand-accent shadow-sm hover:shadow-md transition-all">
              <type.icon className="h-10 w-10 text-brand-navy mb-6" />
              <h3 className="text-xl font-serif font-bold text-brand-navy mb-2">{type.name}</h3>
              <div className="flex justify-between items-center mb-4 pb-4 border-b border-brand-accent">
                <span className="text-sm text-brand-muted">Est. Payback</span>
                <span className="font-bold text-brand-green">{type.roi}</span>
              </div>
              <p className="text-sm text-brand-muted leading-relaxed mb-4">{type.feature}</p>
              <span className="inline-flex items-center gap-2 text-brand-navy font-bold group-hover:text-brand-green transition-colors">
                Read the {type.name.toLowerCase()} guide
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
        <p className="text-xs text-brand-muted text-center mt-8 max-w-2xl mx-auto">
          Payback ranges are illustrative planning assumptions for daytime-heavy UK sites, not quotes. Your result depends on load profile, tariff and site conditions.
        </p>
      </section>

      {/* Explore the commercial solar section */}
      <section className="py-24 bg-brand-white border-t border-brand-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-4xl font-serif font-bold text-brand-navy mb-4">Explore the commercial solar section</h2>
            <p className="text-brand-muted text-lg leading-relaxed">
              Go deeper on the part of commercial solar that matters most to your project - installation, costs, returns, storage, or your specific premises type.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COMMERCIAL_PAGE_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center justify-between bg-white border border-brand-accent rounded-2xl px-6 py-4 hover:border-brand-navy transition-colors"
              >
                <span className="font-bold text-brand-navy">{item.label}</span>
                <ArrowRight className="h-4 w-4 text-brand-muted" />
              </Link>
            ))}
            <Link
              to="/commercial-solar/quotes"
              className="flex items-center justify-between bg-brand-navy text-white rounded-2xl px-6 py-4 hover:shadow-lg transition-all"
            >
              <span className="font-bold">Get Commercial Quotes</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-brand-white border-t border-brand-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-4xl font-serif font-bold text-brand-navy mb-4">What commercial buyers need to evaluate</h2>
            <p className="text-brand-muted text-lg leading-relaxed">
              Business buyers usually care about more than generation alone. Procurement readiness, export constraints, site access, and installation phasing all influence whether a commercial solar project gets approved quickly.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Load profile',
                desc: 'Daytime demand is one of the biggest drivers of value because it determines how much solar power you can use on site.',
              },
              {
                title: 'Roof condition',
                desc: 'Age, structure, waterproofing, and access can change project design, cost, and programme risk.',
              },
              {
                title: 'Export limits',
                desc: 'DNO constraints and metering arrangements can materially affect final system size and commercial returns.',
              },
              {
                title: 'Procurement route',
                desc: 'CAPEX, finance, or PPA structures each create different approval pathways and risk considerations.',
              },
              {
                title: 'Operational disruption',
                desc: 'Installers should explain crane access, working hours, electrical shutdown windows, and health-and-safety sequencing.',
              },
              {
                title: 'Aftercare and monitoring',
                desc: 'Commercial systems need reporting, fault visibility, and maintenance expectations agreed up front.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-[2rem] border border-brand-accent bg-white p-6">
                <h3 className="text-xl font-serif font-bold text-brand-navy mb-3">{item.title}</h3>
                <p className="text-brand-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tax & Benefits */}
      <section className="bg-brand-white py-24 border-t border-brand-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] p-12 border border-brand-accent flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-serif font-bold text-brand-navy mb-8">Financial & Tax Efficiency</h2>
              <div className="space-y-6">
                {[
                  { title: 'Capital allowances', desc: 'Many UK businesses can claim capital allowances (for example, Full Expensing) on qualifying solar plant and machinery. Confirm eligibility with your accountant.' },
                  { title: 'VAT for businesses', desc: 'VAT-registered businesses can usually recover VAT charged on installation and maintenance costs.' },
                  { title: 'Export income', desc: 'Smaller commercial generators may earn income from qualifying exports under the Smart Export Guarantee; larger sites often use a Power Purchase Agreement.' },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="mt-1 h-5 w-5 rounded-full bg-brand-green flex items-center justify-center flex-shrink-0">
                      <ShieldCheck className="h-3 w-3 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-navy">{item.title}</h4>
                      <p className="text-sm text-brand-muted">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-brand-muted mt-6 max-w-md">
                Tax and incentive treatment varies by business and changes over time. This is general information, not tax advice.
              </p>
            </div>
            <div className="lg:w-1/2 bg-brand-navy rounded-3xl p-8 text-white">
              <h3 className="text-xl font-serif font-bold mb-2">Commercial savings model</h3>
              <p className="text-sm text-brand-accent mb-6">Illustrative planning assumptions - model your own figures with the calculator.</p>
              <div className="space-y-4 mb-8">
                {[
                  { label: 'Daytime self-consumption', value: '60% - 90%' },
                  { label: 'Modelled payback', value: '4 - 8 years' },
                  { label: 'System design life', value: '25+ years' },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between text-sm border-b border-white/10 pb-3">
                    <span>{row.label}</span>
                    <span className="font-bold text-brand-yellow">{row.value}</span>
                  </div>
                ))}
              </div>
              <Link to="/wizard" className="w-full bg-white text-brand-navy py-4 rounded-full font-bold hover:bg-brand-accent transition-all flex items-center justify-center">
                Run Detailed ROI Simulation
              </Link>
              <p className="text-[10px] text-brand-accent mt-4">Not a quotation. Actual results depend on your site survey, load profile and tariff.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Business;
