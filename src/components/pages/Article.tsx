import React from 'react';
import { Link } from '../Link';
import { ChevronLeft, ChevronRight, Calendar, User, Clock, ShieldCheck, BookOpen, Link as LinkIcon } from 'lucide-react';
import { createArticleSchema, createBreadcrumbSchema, createFAQSchema, OG_IMAGES } from '../../lib/seo';
import { ARTICLES_DB, nextStepsBySlug, AUTHORS } from '../../data/articles';

// Import Widgets
import BatteryROIWidget from '../widgets/BatteryROIWidget';
import SystemSizeWidget from '../widgets/SystemSizeWidget';
import RoofSuitabilityWidget from '../widgets/RoofSuitabilityWidget';
import EVChargingWidget from '../widgets/EVChargingWidget';
import ExportTariffWidget from '../widgets/ExportTariffWidget';

const WidgetMap: Record<string, React.FC> = {
  BatteryROI: BatteryROIWidget,
  SystemSize: SystemSizeWidget,
  RoofSuitability: RoofSuitabilityWidget,
  EVCharging: EVChargingWidget,
  ExportTariff: ExportTariffWidget,
};

// Contextual links from each guide to the most relevant cost pages and tools.
const relatedGuidesByCategory: Record<string, { title: string; link: string }[]> = {
  'Solar Panels': [
    { title: 'Solar panel costs in the UK', link: '/solar-panels-cost' },
    { title: 'System size estimator', link: '/tools/system-size' },
  ],
  'Solar Batteries': [
    { title: 'Solar battery costs in the UK', link: '/solar-battery-cost' },
    { title: 'Battery ROI calculator', link: '/tools/battery-roi' },
  ],
  'Costs & Financing': [
    { title: 'Solar panel costs in the UK', link: '/solar-panels-cost' },
    { title: 'Solar battery costs in the UK', link: '/solar-battery-cost' },
  ],
  'Export Tariffs': [
    { title: 'Export tariff comparison tool', link: '/tools/export-tariffs' },
    { title: 'The Smart Export Guarantee explained', link: '/education/article/seg-explained' },
  ],
  Finance: [
    { title: 'Export tariff comparison tool', link: '/tools/export-tariffs' },
    { title: 'The Smart Export Guarantee explained', link: '/education/article/seg-explained' },
  ],
  Analysis: [
    { title: 'Solar panel costs in the UK', link: '/solar-panels-cost' },
    { title: 'Solar battery costs in the UK', link: '/solar-battery-cost' },
  ],
  'Technical Guides': [
    { title: 'Roof suitability checker', link: '/tools/roof-suitability' },
    { title: 'Solar panel costs in the UK', link: '/solar-panels-cost' },
  ],
  'Myths & Facts': [
    { title: 'Solar panel costs in the UK', link: '/solar-panels-cost' },
    { title: 'Solar battery costs in the UK', link: '/solar-battery-cost' },
  ],
  Commercial: [
    { title: 'Commercial solar overview', link: '/commercial-solar' },
    { title: 'Solar panel costs in the UK', link: '/solar-panels-cost' },
  ],
};

const Article: React.FC<{ slug?: string }> = ({ slug }) => {
  const article = slug ? ARTICLES_DB[slug] : null;
  const author = article ? AUTHORS[article.authorId] : null;
  const articlePath = slug ? `/education/article/${slug}` : '/education';
  const articleDescription = article
    ? (article.description || `Read Solarpedia's guide to ${article.title.toLowerCase()} with UK-focused analysis, practical context, and buying guidance.`)
    : 'Read the full analysis and expert breakdown on Solarpedia.';
  const relatedArticles = Object.entries(ARTICLES_DB)
    .filter(([entrySlug, entry]) => entrySlug !== slug && entry.category === article?.category)
    .slice(0, 3)
    .map(([entrySlug, entry]) => ({
      slug: entrySlug,
      title: entry.title,
      category: entry.category,
    }));

  const nextSteps = nextStepsBySlug[slug || ''] || [
    { title: 'Check your solar savings', description: 'Use the wizard to move from research into a tailored property estimate.', link: '/wizard', cta: 'Run the wizard' },
    { title: 'Compare solar quotes', description: 'Browse city quote pages and move closer to live installer proposals.', link: '/solar-panel-quotes', cta: 'Compare quotes' },
    { title: 'Browse installers', description: 'Review MCS-certified installers and shortlist providers to contact.', link: '/installers', cta: 'Browse installers' },
  ];

  const relatedGuides = (relatedGuidesByCategory[article?.category || ''] || [
    { title: 'Solar panel costs in the UK', link: '/solar-panels-cost' },
    { title: 'Solar battery costs in the UK', link: '/solar-battery-cost' },
  ]).filter((guide) => guide.link !== articlePath);

  const articleFaqs = article ? [
    {
      question: `How should I use this ${article.category.toLowerCase()} guide?`,
      answer: 'Use it as a decision-support page, then move into the savings wizard, quote pages, or installer directory depending on how close you are to buying.',
    },
    {
      question: 'Should I compare quotes before speaking to installers?',
      answer: 'Yes. Shortlisting installers, understanding likely costs, and knowing your roof and usage assumptions will usually lead to stronger and more comparable proposals.',
    },
    {
      question: 'What is the next best step after reading this article?',
      answer: 'If you are still researching, continue through the education hub. If you are moving toward purchase, use the wizard or city quote pages so you can compare real options.',
    },
  ] : [];

  if (!article) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-brand-white">
        <h1 className="text-3xl font-serif font-bold text-brand-navy mb-4">Article Not Found</h1>
        <Link to="/education" className="text-brand-green font-bold hover:underline">Return to Education Hub</Link>
      </div>
    );
  }

  // Handle widget injection
  const WidgetComponent = article.widget ? WidgetMap[article.widget] : null;
  const contentParts = article.content.split(/(<h2.*?>)/i);
  
  // If there's an h2, contentParts will be [beforeH2, h2Tag, afterH2, ...]
  // We inject the widget right before the first h2.
  const contentBeforeWidget = contentParts[0];
  const contentAfterWidget = contentParts.length > 1 ? contentParts.slice(1).join('') : '';

  // Fallbacks for trust signals if not explicitly defined in the article data
  const articleSources = article.sources || [
    { name: 'Energy Saving Trust', link: 'https://energysavingtrust.org.uk/' },
    { name: 'Ofgem', link: 'https://www.ofgem.gov.uk/' },
    { name: 'Microgeneration Certification Scheme (MCS)', link: 'https://mcscertified.com/' }
  ];

  const genericGlossaryTerms = [
    'Kilowatt Peak (kWp)',
    'Inverter',
    'Smart Export Guarantee (SEG)',
    'Microgeneration Certification Scheme (MCS)',
    'Return on Investment (ROI)'
  ];
  const displayGlossaryTerms = article.relatedGlossaryTerms || genericGlossaryTerms;

  return (
    <div className="bg-brand-white min-h-screen pt-12 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm text-brand-muted mb-8 overflow-x-auto whitespace-nowrap pb-2">
          <Link to="/" className="hover:text-brand-navy transition-colors">Home</Link>
          <ChevronRight className="h-4 w-4 flex-shrink-0" />
          <Link to="/education" className="hover:text-brand-navy transition-colors">Education Hub</Link>
          <ChevronRight className="h-4 w-4 flex-shrink-0" />
          <span className="text-brand-navy font-medium truncate">{article.category}</span>
        </div>

        <Link 
          to="/education" 
          className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy hover:text-brand-green transition-colors mb-6 bg-white border border-brand-accent px-4 py-2 rounded-full shadow-sm"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to {article.category} guides
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Article Content */}
          <div className="lg:col-span-8">
            <article className="bg-white rounded-[2rem] p-8 md:p-12 border border-brand-accent shadow-sm">
          <div className="mb-10">
            <span className="px-3 py-1 bg-brand-green/10 text-brand-green font-bold text-[10px] uppercase tracking-widest rounded-full mb-6 inline-block">
              {article.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-navy mb-6 leading-tight">
              {article.title}
            </h1>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-sm text-brand-muted font-medium border-y border-brand-accent py-5">
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-3">
                  {author?.image ? (
                    <img 
                      src={author.image} 
                      alt={author.name} 
                      className="h-12 w-12 rounded-full object-cover border-2 border-brand-accent"
                    />
                  ) : (
                    <div className="h-12 w-12 bg-brand-navy rounded-full flex items-center justify-center text-white font-bold">
                      <User className="h-6 w-6" />
                    </div>
                  )}
                  <div>
                    <div className="text-brand-navy font-bold">{author?.name || article.authorId}</div>
                    <div className="text-[10px] uppercase tracking-wider">{author?.role || 'Energy Analyst'}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>Last reviewed: <strong className="text-brand-navy">{article.date}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {article.readTime}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-brand-green" />
                <Link to="/education#impartiality" className="text-brand-navy hover:text-brand-green font-bold transition-colors">
                  Editorial Policy
                </Link>
              </div>
            </div>
          </div>

          <div 
            className="prose prose-brand max-w-none text-brand-muted prose-headings:text-brand-navy prose-headings:font-serif prose-h2:text-2xl prose-h2:font-bold prose-h2:mt-12 prose-h2:mb-5 prose-p:leading-8 prose-p:my-7 prose-ul:my-7 prose-li:my-2"
          >
            {article.aiSummary && (
              <div className="bg-brand-green/10 border-l-4 border-brand-green p-6 rounded-r-2xl mb-8 not-prose">
                <h2 className="text-xl font-bold text-brand-navy mb-2">Key Takeaways</h2>
                <p className="text-brand-muted leading-relaxed m-0">{article.aiSummary}</p>
              </div>
            )}
            <div dangerouslySetInnerHTML={{ __html: contentBeforeWidget }} />
            
            {WidgetComponent && (
              <div className="my-12 not-prose">
                <WidgetComponent />
              </div>
            )}

            {contentAfterWidget && (
              <div dangerouslySetInnerHTML={{ __html: contentAfterWidget }} />
            )}

            {author && (
              <div className="mt-16 p-8 bg-brand-white border border-brand-accent rounded-3xl not-prose flex flex-col md:flex-row gap-8 items-start">
                {author.image && (
                  <img 
                    src={author.image} 
                    alt={author.name} 
                    className="h-24 w-24 rounded-2xl object-cover border-4 border-white shadow-sm flex-shrink-0"
                  />
                )}
                <div>
                  <div className="flex flex-col md:flex-row md:items-center gap-2 mb-3">
                    <h3 className="text-xl font-serif font-bold text-brand-navy">{author.name}</h3>
                    <span className="hidden md:block text-brand-accent">•</span>
                    <span className="text-sm font-bold text-brand-green">{author.credentials}</span>
                  </div>
                  <p className="text-brand-muted text-sm leading-relaxed mb-4">
                    {author.bio}
                  </p>
                  <Link to="/about" className="text-xs font-bold text-brand-navy hover:text-brand-green transition-colors flex items-center gap-1">
                    Meet the team <ChevronRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            )}

            <div className="mt-12 p-8 bg-brand-white border border-brand-accent rounded-2xl not-prose">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-serif font-bold text-brand-navy mb-4 flex items-center gap-2">
                    <LinkIcon className="h-5 w-5" /> Sources & Citations
                  </h3>
                  <ul className="space-y-3">
                    {articleSources.map((source, index) => (
                      <li key={index} className="text-sm text-brand-muted">
                        {source.link ? (
                          <a href={source.link} target="_blank" rel="noopener noreferrer" className="hover:text-brand-green transition-colors">
                            {source.name}
                          </a>
                        ) : (
                          source.name
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-serif font-bold text-brand-navy mb-4 flex items-center gap-2">
                    <BookOpen className="h-5 w-5" /> Related Glossary Terms
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {displayGlossaryTerms.map((term, index) => (
                      <Link 
                        key={index} 
                        to="/glossary" 
                        className="text-xs font-bold text-brand-navy bg-white border border-brand-accent px-3 py-1.5 rounded-full hover:border-brand-navy transition-colors"
                      >
                        {term}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 rounded-[2rem] border border-brand-accent bg-brand-accent/20 p-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-3">Next steps</p>
            <h2 className="text-3xl font-serif font-bold text-brand-navy mb-6">Move from research to action</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {nextSteps.map((item) => (
                <div key={item.title} className="rounded-[1.5rem] border border-brand-accent bg-white p-5">
                  <h3 className="text-xl font-serif font-bold text-brand-navy mb-3">{item.title}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed mb-4">{item.description}</p>
                  <Link to={item.link} className="text-sm font-bold text-brand-navy hover:text-brand-green transition-colors">
                    {item.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {relatedArticles.length > 0 && (
            <div className="mt-10">
              <h2 className="text-3xl font-serif font-bold text-brand-navy mb-6">Related reading</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relatedArticles.map((related) => (
                  <Link
                    key={related.slug}
                    to={`/education/article/${related.slug}`}
                    className="rounded-[1.5rem] border border-brand-accent bg-white p-5 hover:border-brand-navy transition-colors"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-2">{related.category}</p>
                    <h3 className="text-lg font-serif font-bold text-brand-navy">{related.title}</h3>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10">
            <h2 className="text-3xl font-serif font-bold text-brand-navy mb-6">Related tools & resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link to="/wizard" className="rounded-[1.5rem] border border-brand-accent bg-brand-white p-6 hover:border-brand-navy transition-colors flex items-center justify-between group">
                <div>
                  <h3 className="text-lg font-serif font-bold text-brand-navy mb-1">Solar Savings Wizard</h3>
                  <p className="text-sm text-brand-muted">Calculate your property's payback period and ROI.</p>
                </div>
                <ChevronRight className="h-5 w-5 text-brand-muted group-hover:text-brand-navy transition-colors" />
              </Link>
              <Link to="/solar-panel-quotes" className="rounded-[1.5rem] border border-brand-accent bg-brand-white p-6 hover:border-brand-navy transition-colors flex items-center justify-between group">
                <div>
                  <h3 className="text-lg font-serif font-bold text-brand-navy mb-1">Quote Comparison</h3>
                  <p className="text-sm text-brand-muted">Find local installers and compare live installation costs.</p>
                </div>
                <ChevronRight className="h-5 w-5 text-brand-muted group-hover:text-brand-navy transition-colors" />
              </Link>
            </div>
          </div>

          {relatedGuides.length > 0 && (
            <div className="mt-10 rounded-[2rem] border border-brand-accent bg-white p-8">
              <h2 className="text-3xl font-serif font-bold text-brand-navy mb-6">Related guides</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {relatedGuides.map((guide) => (
                  <Link
                    key={guide.link}
                    to={guide.link}
                    className="rounded-[1.25rem] border border-brand-accent bg-brand-white p-5 hover:border-brand-navy transition-colors flex items-center justify-between gap-4 group"
                  >
                    <span className="font-serif font-bold text-brand-navy">{guide.title}</span>
                    <ChevronRight className="h-5 w-5 text-brand-muted group-hover:text-brand-navy transition-colors flex-shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 rounded-[2rem] border border-brand-accent bg-white p-8">
            <h2 className="text-3xl font-serif font-bold text-brand-navy mb-6">Common questions</h2>
            <div className="space-y-5">
              {articleFaqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="text-xl font-serif font-bold text-brand-navy mb-2">{faq.question}</h3>
                  <p className="text-brand-muted leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </article>
          </div>

          {/* Sticky Sidebar CTA */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="bg-brand-navy rounded-[2rem] p-8 text-white shadow-xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="relative z-10">
                  <span className="inline-flex items-center gap-1.5 bg-brand-green/20 text-brand-green px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-4 border border-brand-green/20">
                    <ShieldCheck className="w-3 h-3" /> Impartial Tool
                  </span>
                  <h3 className="text-2xl font-serif font-bold mb-3">See how much your specific roof can generate.</h3>
                  <p className="text-brand-accent text-sm leading-relaxed mb-6 opacity-90">
                    Use our calculator to get an exact ROI and payback period based on your postcode.
                  </p>
                  
                  <form action="/wizard" method="GET" className="space-y-3">
                    <div className="bg-white/10 p-1.5 rounded-xl border border-white/20 focus-within:border-brand-green focus-within:bg-white/15 transition-all flex">
                      <input 
                        type="text" 
                        name="postcode"
                        placeholder="Enter postcode" 
                        className="bg-transparent text-white placeholder:text-brand-accent/70 px-3 w-full outline-none font-bold text-sm"
                        required
                      />
                      <button type="submit" className="bg-brand-green text-brand-navy p-2.5 rounded-lg hover:shadow-lg transition-all flex-shrink-0">
                        <ChevronRight className="w-4 h-4 font-bold" />
                      </button>
                    </div>
                    <p className="text-[10px] text-brand-accent/60 text-center uppercase tracking-wider font-bold">100% Free • No Obligation</p>
                  </form>
                </div>
              </div>
              
              <div className="bg-white border border-brand-accent rounded-[2rem] p-6 shadow-sm">
                 <h4 className="font-bold text-brand-navy text-sm mb-4 uppercase tracking-wider">Related Guides</h4>
                 <div className="space-y-3">
                    {relatedArticles.map((related) => (
                      <Link
                        key={related.slug}
                        to={`/education/article/${related.slug}`}
                        className="block text-sm font-semibold text-brand-navy hover:text-brand-green transition-colors leading-snug"
                      >
                        {related.title}
                      </Link>
                    ))}
                 </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Article;
