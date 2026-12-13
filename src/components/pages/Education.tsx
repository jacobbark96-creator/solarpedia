import React from 'react';
import { motion } from 'framer-motion';
import { Link } from '../Link';
import { Search, BookOpen, MessageCircle, FileText, ChevronRight, Newspaper, Battery, Sun, Zap, Building2, Home } from 'lucide-react';
import { useLiveNews } from '../../hooks/useLiveNews';
import { listCategories, listArticles } from '../../data/education';

// One icon per category slug. Categories themselves come from the education
// data layer so the hub can never drift from the pages it links to.
const CATEGORY_ICONS: Record<string, React.FC<{ className?: string }>> = {
  'solar-panels': Sun,
  'solar-batteries': Battery,
  'export-tariffs': Zap,
  'costs-and-financing': FileText,
  analysis: Search,
  'myths-and-facts': MessageCircle,
  'technical-guides': BookOpen,
  commercial: Building2,
  applications: Home,
};

const Education: React.FC = () => {
  const { news: liveNews, loading: newsLoading } = useLiveNews();
  const categories = listCategories().filter((category) => category.count > 0);
  const articles = listArticles();
  const [featured, ...rest] = articles;

  return (
    <div className="bg-brand-white min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif font-bold text-brand-navy mb-4">Solar Education Hub</h1>
          <p className="text-brand-muted max-w-2xl mx-auto">Expert guidance, data-driven analysis, and unbiased advice to help you navigate the UK solar market.</p>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {categories.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.slug] || BookOpen;
            return (
              <Link
                key={cat.slug}
                to={`/education/category/${cat.slug}`}
                className="bg-white p-6 rounded-3xl border border-brand-accent hover:border-brand-navy transition-all text-left group"
              >
                <Icon className="h-8 w-8 text-brand-navy mb-4 group-hover:text-brand-green transition-colors" />
                <h2 className="font-bold text-brand-navy text-lg">{cat.name}</h2>
                <p className="text-xs text-brand-muted uppercase font-bold tracking-wider">
                  {cat.count} {cat.count === 1 ? 'Article' : 'Articles'}
                </p>
              </Link>
            );
          })}
          <Link
            to="/glossary"
            className="bg-white p-6 rounded-3xl border border-brand-accent hover:border-brand-navy transition-all text-left group"
          >
            <BookOpen className="h-8 w-8 text-brand-navy mb-4 group-hover:text-brand-green transition-colors" />
            <h2 className="font-bold text-brand-navy text-lg">Glossary</h2>
            <p className="text-xs text-brand-muted uppercase font-bold tracking-wider">114 Terms</p>
          </Link>
        </div>

        {/* Featured Article */}
        <div className="mb-16">
          <div className="bg-brand-navy rounded-[2rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl">
            <div className="lg:w-1/2">
              <img 
                src={featured.image} 
                alt="Featured"
                width="800"
                height="600"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="lg:w-1/2 p-12 flex flex-col justify-center">
              <span className="text-brand-yellow font-bold uppercase tracking-widest text-xs mb-4">Featured {featured.category}</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6 leading-tight">
                {featured.title}
              </h2>
              <p className="text-brand-accent text-lg mb-8 leading-relaxed">
                {featured.excerpt}
              </p>
              <Link to={`/education/article/${featured.slug}`} className="inline-flex items-center gap-2 text-white font-bold border-b-2 border-brand-yellow pb-1 hover:text-brand-yellow transition-colors w-fit">
                Read Full Analysis
                <ChevronRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rest.map((article) => (
            <motion.div 
              key={article.title}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl overflow-hidden border border-brand-accent shadow-sm flex flex-col"
            >
              <img src={article.image} alt={article.title} width="800" height="600" className="h-48 w-full object-cover" />
              <div className="p-8 flex-grow">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-green bg-brand-green/10 px-2 py-1 rounded">
                    {article.category}
                  </span>
                  <span className="text-xs text-brand-muted">{article.readTime}</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-brand-navy mb-4 leading-snug">
                  {article.title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed mb-6">
                  {article.excerpt}
                </p>
                <Link to={`/education/article/${article.slug}`} className="text-brand-navy font-bold flex items-center gap-1 hover:gap-2 transition-all w-fit">
                  Read More <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Cost & pricing guides */}
        <div className="mt-16">
          <h2 className="text-3xl font-serif font-bold text-brand-navy mb-6">Cost &amp; pricing guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              to="/solar-panels-cost"
              className="bg-white rounded-3xl border border-brand-accent p-8 hover:border-brand-navy transition-colors group flex flex-col"
            >
              <Sun className="h-8 w-8 text-brand-navy mb-4 group-hover:text-brand-green transition-colors" />
              <h3 className="text-xl font-serif font-bold text-brand-navy mb-3">How much do solar panels cost?</h3>
              <p className="text-brand-muted text-sm leading-relaxed mb-6">
                Average UK prices for 3kWp to 6kWp+ systems, what drives installation cost, and the current VAT rules.
              </p>
              <span className="text-brand-navy font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all w-fit mt-auto">
                Read the cost guide <ChevronRight className="h-4 w-4" />
              </span>
            </Link>
            <Link
              to="/solar-battery-cost"
              className="bg-white rounded-3xl border border-brand-accent p-8 hover:border-brand-navy transition-colors group flex flex-col"
            >
              <Battery className="h-8 w-8 text-brand-navy mb-4 group-hover:text-brand-green transition-colors" />
              <h3 className="text-xl font-serif font-bold text-brand-navy mb-3">How much does a solar battery cost?</h3>
              <p className="text-brand-muted text-sm leading-relaxed mb-6">
                Battery prices by capacity, when storage is worth it, and how it works with time-of-use tariffs.
              </p>
              <span className="text-brand-navy font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all w-fit mt-auto">
                Read the cost guide <ChevronRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* Latest Updates & News Section */}
        <div className="mt-24 pt-24 border-t border-brand-accent">
          <div className="flex items-center gap-3 mb-12">
            <div className="h-12 w-12 rounded-2xl bg-brand-navy flex items-center justify-center">
              <Newspaper className="h-6 w-6 text-brand-yellow" />
            </div>
            <div>
              <h2 className="text-3xl font-serif font-bold text-brand-navy">Latest Market Updates</h2>
              <p className="text-brand-muted">Real-time solar news, grant changes, and policy updates.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {newsLoading ? (
              // Skeleton Loaders
              [1, 2].map(i => (
                <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-brand-accent shadow-sm animate-pulse">
                  <div className="flex justify-between items-start mb-6">
                    <div className="h-6 w-24 bg-gray-200 rounded-full"></div>
                    <div className="h-4 w-16 bg-gray-200 rounded"></div>
                  </div>
                  <div className="h-8 w-3/4 bg-gray-200 rounded mb-4"></div>
                  <div className="h-6 w-full bg-gray-200 rounded mb-8"></div>
                  <div className="h-20 w-full bg-gray-100 rounded"></div>
                </div>
              ))
            ) : (
              liveNews.map((news) => (
                <a key={news.id} href={news.link} target="_blank" rel="noopener noreferrer">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white p-10 rounded-[2.5rem] border border-brand-accent shadow-sm hover:shadow-xl transition-all h-full flex flex-col"
                  >
                    <div className="flex justify-between items-start mb-6">
                      <span className="px-4 py-1.5 rounded-full bg-brand-navy text-white text-[10px] font-bold uppercase tracking-widest">
                        {news.category}
                      </span>
                      <span className="text-xs font-bold text-brand-muted">{news.date}</span>
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-brand-navy mb-4">{news.title}</h3>
                    <p className="text-brand-muted leading-relaxed mb-8 text-lg flex-grow">
                      {news.summary}
                    </p>
                    <div className="prose prose-sm text-brand-muted">
                      <p>
                        This update reflects the latest developments in the UK renewable sector as of {news.date}. 
                        Read more on the source article to ensure your solar journey is guided by the most accurate intelligence available.
                      </p>
                    </div>
                  </motion.div>
                </a>
              ))
            )}
          </div>
        </div>

        {/* Impartiality Section */}
        <div id="impartiality" className="mt-24 bg-brand-navy rounded-[3rem] p-12 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-green/10 blur-[100px]" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <ShieldCheckIcon className="h-16 w-16 text-brand-yellow mx-auto mb-6" />
            <h2 className="text-3xl font-serif font-bold mb-4">Our Impartiality Promise</h2>
            <p className="text-brand-accent text-lg mb-8 opacity-80">
              We never accept payments for editorial rankings or content placement. 
              Our advice is based solely on data, consumer interests, and technical feasibility.
            </p>
            <Link to="/legal/privacy" className="inline-block bg-white text-brand-navy px-8 py-3 rounded-full font-bold hover:bg-brand-yellow transition-colors">
              Read Our Transparency Policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const ShieldCheckIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export default Education;
