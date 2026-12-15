import { ARTICLES_DB } from './articles';
import { NEW_ARTICLES, NEW_ARTICLE_META } from './newArticles';

// Single source of truth for the education section. Every article lives in
// ARTICLES_DB or NEW_ARTICLES; this module merges them, attaches the per-article
// SEO metadata (keyword target, FAQs, card excerpt/image), groups articles into
// categories, and exposes the derived helpers the hub, category pages and the
// article template all read from. Nothing here should be hand-maintained in
// more than one place.

export const ALL_ARTICLES = { ...ARTICLES_DB, ...NEW_ARTICLES };

export type ArticleMeta = {
  primaryKeyword: string;
  keywords: string;
  excerpt: string;
  image: string;
  faqs: { question: string; answer: string }[];
};

// Curated display order. The first entry is the featured article on the hub.
export const ARTICLE_ORDER: string[] = [
  'is-solar-worth-it-uk',
  'solar-panel-savings-uk',
  'solar-panel-grants-uk',
  'solar-panel-installation-cost-uk',
  'solar-panel-cost-uk',
  'best-solar-panels-uk',
  'how-many-solar-panels-uk',
  'solar-panels-flat-roof-uk',
  'solar-panels-ev-charging-uk',
  'best-export-tariffs-uk',
  'seg-explained',
  'battery-storage-worth-it-uk',
  'solar-battery-sizing-guide',
  'lfp-vs-nmc-solar-batteries',
  'planning-permission-for-solar-uk',
  'solar-panel-bird-proofing',
  'solar-panel-cleaning-maintenance',
  'solar-myths-explained',
  'commercial-solar-for-business-uk',
];

const EXISTING_ARTICLE_META: Record<string, ArticleMeta> = {
  'is-solar-worth-it-uk': {
    primaryKeyword: 'is solar worth it UK',
    keywords:
      'is solar worth it UK, solar ROI UK, solar payback period, are solar panels worth it',
    excerpt:
      'An impartial look at the current energy landscape, installation costs, and smart export guarantees.',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'Is solar worth it in the UK given the weather?',
        answer:
          'For most unshaded south, east or west-facing roofs, yes. High import prices make self-consumed solar valuable, and the Smart Export Guarantee pays for surplus. Your own return depends on roof, usage and tariff.',
      },
      {
        question: 'What payback period should I expect in the UK?',
        answer:
          'For a typical 4kWp system, payback commonly falls in the 7 to 9 year range, after which the electricity is effectively free for the life of the panels. Treat any single figure as indicative and check your own numbers.',
      },
      {
        question: 'Does a battery make solar more worthwhile?',
        answer:
          'It can. A battery moves daytime generation into the evening and can lift self-consumption from around 40% to about 75%, but the added cost has to be weighed against that extra value.',
      },
    ],
  },
  'solar-myths-explained': {
    primaryKeyword: 'solar panel myths UK',
    keywords:
      'solar panel myths, do solar panels work on cloudy days, solar panel planning permission, solar panel facts UK',
    excerpt:
      'We debunk the most common misconceptions about solar panels in the UK climate.',
    image:
      'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'Do solar panels work on cloudy days in the UK?',
        answer:
          'Yes. Panels convert light rather than heat, and modern panels generate useful power even under diffuse cloud, with output falling rather than stopping. Sunny days still produce the most.',
      },
      {
        question: 'Do most UK homes need planning permission for solar panels?',
        answer:
          'For the vast majority of homes, rooftop solar falls under permitted development and needs no formal planning permission. Listed buildings, conservation areas and some flat roofs are the main exceptions to check.',
      },
      {
        question: 'Do solar panels really pay for themselves?',
        answer:
          'For most suitable roofs they do. With the Ofgem price cap high by historic standards, self-consumed solar can pay back in around 7 to 9 years for a typical system, with free electricity afterwards.',
      },
    ],
  },
  'seg-explained': {
    primaryKeyword: 'Smart Export Guarantee explained',
    keywords:
      'SEG explained, Smart Export Guarantee, SEG tariff, what is SEG, EDF SEG',
    excerpt:
      'What the Smart Export Guarantee means, how SEG tariffs compare, and how to qualify.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'What does SEG stand for?',
        answer:
          'SEG stands for the Smart Export Guarantee, the scheme that requires large energy suppliers to pay you for the renewable electricity you export to the grid.',
      },
      {
        question: 'How much can I earn from a SEG tariff?',
        answer:
          'Rates are set by suppliers and vary widely, from roughly 1p to about 15p per kWh. Because there is no fixed minimum, comparing tariffs is where most of the value is won.',
      },
      {
        question: 'How do I qualify for a SEG tariff?',
        answer:
          'You need an MCS-certified installation and a smart meter capable of half-hourly readings. You do not have to buy your electricity from the same supplier that pays your SEG.',
      },
    ],
  },
  'solar-panel-installation-cost-uk': {
    primaryKeyword: 'solar panel installation cost UK',
    keywords:
      'solar panel installation cost UK, solar panel prices UK, 4kWp system cost, solar installation quote',
    excerpt:
      'A practical breakdown of what actually drives install cost, from system size to batteries and roof complexity.',
    image:
      'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'How much does a typical UK solar installation cost?',
        answer:
          'As an indicative guide, a standard 4kWp system commonly falls in the range of about £5,500 to £7,000, with battery storage and roof complexity pushing the total higher. Always compare the full scope, not just the headline price.',
      },
      {
        question: 'Why do installer quotes differ so much?',
        answer:
          'Quotes often differ because one includes extras that another leaves out, such as bird protection, monitoring upgrades or better warranty terms. Compare the full scope on the same basis.',
      },
      {
        question: 'What is the best way to judge value?',
        answer:
          'Look at expected annual generation, panel and inverter specification, warranty and workmanship terms, and installation timeline alongside the total, not the price alone.',
      },
    ],
  },
  'battery-storage-worth-it-uk': {
    primaryKeyword: 'is battery storage worth it UK',
    keywords:
      'is battery storage worth it, home battery UK, solar battery ROI, self-consumption battery',
    excerpt:
      'When a home battery pays off, and how it works with time-of-use tariffs and EVs.',
    image:
      'https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'When is a home battery worth it?',
        answer:
          'It tends to perform best for homes with strong evening demand, or when pairing solar with time-of-use tariffs, an EV or shiftable heating loads. If you use most power during the day, the case is weaker.',
      },
      {
        question: 'Do I need a battery if I already self-consume a lot?',
        answer:
          'Not necessarily. If you are home during the day and already use most of your generation, a battery adds less value and its cost may not be recovered as quickly.',
      },
      {
        question: 'What should I compare before buying a battery?',
        answer:
          'Check usable capacity, warranty cycles, round-trip efficiency, backup capability, and how well it integrates with your inverter and tariff strategy, rather than headline capacity alone.',
      },
    ],
  },
  'commercial-solar-for-business-uk': {
    primaryKeyword: 'commercial solar UK',
    keywords:
      'commercial solar UK, business solar panels, commercial solar ROI, commercial solar proposal',
    excerpt:
      'A buyer-focused guide to commercial solar economics, procurement, and what to compare in an installer proposal.',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'Why can commercial solar stack up well?',
        answer:
          'Many businesses use the most electricity during the day, so they self-consume a high share of solar generation. That improves the value of every unit produced and can shorten payback.',
      },
      {
        question: 'What extra factors affect a commercial project?',
        answer:
          'Structural surveys, landlord permissions, export constraints, metering arrangements and procurement approvals can all affect the timeline and final design compared with a domestic install.',
      },
      {
        question: 'What should a good commercial proposal include?',
        answer:
          'A clear generation forecast, export assumptions, maintenance expectations, and a breakdown of any switchgear or grid-connection work, plus downtime and phasing plans.',
      },
    ],
  },
  'planning-permission-for-solar-uk': {
    primaryKeyword: 'solar panel planning permission UK',
    keywords:
      'solar panel planning permission, permitted development solar, planning permission solar panels UK',
    excerpt:
      'What usually falls under permitted development, what can trigger extra checks, and why it pays to confirm early.',
    image:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'Do I need planning permission for solar panels?',
        answer:
          'For many UK properties rooftop solar falls under permitted development and needs no formal planning permission, but listed buildings, conservation areas and some flat-roof or ground-mount projects may need more review.',
      },
      {
        question: 'When should I check planning rules?',
        answer:
          'Early. Planning uncertainty can delay a project late in the process, and it is far easier to adjust a proposal at quote stage than after equipment is ordered or scaffolding booked.',
      },
      {
        question: 'Does planning permission affect commercial sites?',
        answer:
          'Commercial buildings can face additional landlord, planning or structural constraints depending on the site, so they need their own checks in addition to permitted development rules.',
      },
    ],
  },
  'solar-battery-sizing-guide': {
    primaryKeyword: 'solar battery size UK',
    keywords:
      'solar battery size, how to size a solar battery, 5kWh battery UK, battery sizing guide',
    excerpt:
      'The ideal solar battery size depends on your evening electricity usage and solar array size.',
    image:
      'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'What size battery do I need for a 4kWp system?',
        answer:
          'For a typical UK home, a 5kWh battery is a common match, sized to cover evening and overnight use rather than to power the home for days. Your ideal size depends on your usage pattern.',
      },
      {
        question: 'What is the golden rule of battery sizing?',
        answer:
          'Size the battery to cover your evening and overnight consumption, so you store excess daytime solar and discharge it between sunset and sunrise. Oversizing usually lengthens payback.',
      },
      {
        question: 'Does a time-of-use tariff change the ideal size?',
        answer:
          'It can. If you charge cheaply overnight from the grid, a larger battery may make sense, because you can fill it on low-rate power as well as solar.',
      },
    ],
  },
  'lfp-vs-nmc-solar-batteries': {
    primaryKeyword: 'LFP vs NMC battery',
    keywords:
      'LFP vs NMC, lithium iron phosphate battery, solar battery chemistry, home battery safety',
    excerpt:
      'LFP is the dominant and recommended home battery chemistry. It offers 6,000+ cycles and 15-20 years of life.',
    image:
      'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'Is LFP or NMC better for a home battery?',
        answer:
          'For most homes LFP is the better choice. It offers longer cycle life, roughly 15 to 20 years, and a very low thermal-runaway risk, which together lower the total cost of ownership.',
      },
      {
        question: 'Why does LFP last longer than NMC?',
        answer:
          'LFP cells tolerate deeper discharge and more cycles with less degradation, typically 6,000 to 10,000 cycles, against roughly 2,500 to 4,000 for NMC.',
      },
      {
        question: 'When would NMC still make sense?',
        answer:
          'Mainly where space or weight is a hard constraint, since NMC is denser. For a stationary home battery those advantages rarely outweigh the shorter lifespan and tighter safety margin.',
      },
    ],
  },
  'best-export-tariffs-uk': {
    primaryKeyword: 'best export tariffs UK',
    keywords:
      'best export tariffs UK, Octopus Flux, SEG rates, solar export tariff comparison',
    excerpt:
      'How UK export tariffs compare, from flat SEG rates to time-of-use options like Octopus Flux.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'Which export tariff is best in the UK?',
        answer:
          'It depends on your setup. A flat rate like Outgoing Octopus suits homes without a battery, while time-of-use tariffs such as Octopus Flux can pay more if you can shift exports to peak hours with storage.',
      },
      {
        question: 'What do I need to earn from export tariffs?',
        answer:
          'You need an MCS-certified (or Flexi-Orb) installation, a smart meter capable of half-hourly readings, and DNO notification of your installation by your installer.',
      },
      {
        question: 'Are export rates fixed?',
        answer:
          'No. Suppliers set their own SEG rates and can change them, so a competitive rate today may be beaten later. Check the current published rate before committing.',
      },
    ],
  },
  'solar-panel-bird-proofing': {
    primaryKeyword: 'solar panel bird proofing',
    keywords:
      'solar panel bird proofing, pigeon proofing solar panels, solar panel mesh, bird proofing cost',
    excerpt:
      'Bird proofing prevents pigeons from nesting under solar panels, which can cause cable damage and noise.',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'Is bird proofing worth it for solar panels?',
        answer:
          'In most UK areas, yes. The gap under panels is ideal for pigeons, and an infestation can damage cables, block gutters and cause noise. Mesh fitted during the initial install is the cheapest way to prevent it.',
      },
      {
        question: 'How much does solar panel bird proofing cost?',
        answer:
          'Fitted at the same time as the panels, mesh typically costs a few hundred pounds, since scaffolding is already up. Retrofitting later is far more expensive because scaffolding has to return.',
      },
      {
        question: 'When should bird proofing be installed?',
        answer:
          'Always at the same time as the panels. Once the install team and scaffolding are on site, adding a mesh barrier is quick and inexpensive compared with a later retrofit.',
      },
    ],
  },
  'solar-panel-cleaning-maintenance': {
    primaryKeyword: 'solar panel cleaning',
    keywords:
      'solar panel cleaning, solar panel maintenance UK, do solar panels need cleaning, inverter maintenance',
    excerpt:
      'In the UK, natural rainfall cleans most residential solar panels effectively. Learn when manual cleaning is needed.',
    image:
      'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&w=800&q=80',
    faqs: [
      {
        question: 'Do solar panels need cleaning in the UK?',
        answer:
          'Usually not often. Regular rainfall on a pitched roof washes away most dust and pollen, so professional cleaning is typically only needed every 2 to 3 years, or where panels are flat-mounted or near heavy pollution.',
      },
      {
        question: 'How much output do dirty solar panels lose?',
        answer:
          'For a standard pitched roof in a UK suburb, soiling losses are usually around 1% to 3% a year, so paying for frequent cleaning rarely recovers more than it costs.',
      },
      {
        question: 'How should solar panels be cleaned?',
        answer:
          'Use soft brushes and purified or deionised water, never abrasives or a pressure washer, and never cold water on hot panels. For a two-storey roof, use a professional with a water-fed pole.',
      },
    ],
  },
};

// Merge in the meta supplied alongside the new articles.
const ARTICLE_META: Record<string, ArticleMeta> = {
  ...EXISTING_ARTICLE_META,
  ...NEW_ARTICLE_META,
};

export type EducationArticle = {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  image: string;
  primaryKeyword: string;
};

export type EducationCategory = {
  name: string;
  slug: string;
  description: string;
  count: number;
};

// Category copy lives here so the hub tiles and the category pages share it.
const CATEGORY_DEFINITIONS: { name: string; slug: string; description: string }[] = [
  {
    name: 'Solar Panels',
    slug: 'solar-panels',
    description:
      'Choosing, protecting and maintaining the panels themselves, from efficiency and warranties to bird proofing and cleaning.',
  },
  {
    name: 'Solar Batteries',
    slug: 'solar-batteries',
    description:
      'Battery storage guides covering sizing, the LFP versus NMC chemistry question, and how storage changes self-consumption.',
  },
  {
    name: 'Export Tariffs',
    slug: 'export-tariffs',
    description:
      'How the Smart Export Guarantee works and how to compare UK export tariffs, from flat rates to time-of-use options.',
  },
  {
    name: 'Costs & Financing',
    slug: 'costs-and-financing',
    description:
      'What UK solar and battery installations cost, what drives the price, and the funding routes that genuinely exist.',
  },
  {
    name: 'Analysis',
    slug: 'analysis',
    description:
      'Data-led looks at whether solar and storage pay off, including savings, payback periods and return on investment.',
  },
  {
    name: 'Myths & Facts',
    slug: 'myths-and-facts',
    description:
      'Straight answers to the questions and misconceptions that come up most often about solar in the UK.',
  },
  {
    name: 'Technical Guides',
    slug: 'technical-guides',
    description:
      'Practical, technical guidance on sizing a system, planning permission and the details that shape a good design.',
  },
  {
    name: 'Commercial',
    slug: 'commercial',
    description:
      'Guidance for businesses on commercial solar economics, procurement and what to look for in an installer proposal.',
  },
  {
    name: 'Applications',
    slug: 'applications',
    description:
      'Applying solar to specific situations, such as flat roofs and pairing panels with electric vehicle charging.',
  },
];

/** Every article, in curated display order (featured article first). */
export function listArticles(): EducationArticle[] {
  return ARTICLE_ORDER.filter((slug) => ALL_ARTICLES[slug]).map((slug) => {
    const article = ALL_ARTICLES[slug];
    const meta = ARTICLE_META[slug];
    return {
      slug,
      title: article.title,
      category: article.category,
      readTime: article.readTime,
      date: article.date,
      excerpt: meta?.excerpt ?? article.description ?? '',
      image: meta?.image ?? '',
      primaryKeyword: meta?.primaryKeyword ?? '',
    };
  });
}

/** Categories with a live article count, in definition order. */
export function listCategories(): EducationCategory[] {
  const articles = listArticles();
  return CATEGORY_DEFINITIONS.map((category) => ({
    ...category,
    count: articles.filter((article) => article.category === category.name).length,
  }));
}

export function getCategoryBySlug(slug: string): EducationCategory | undefined {
  return listCategories().find((category) => category.slug === slug);
}

export function getArticlesByCategory(name: string): EducationArticle[] {
  return listArticles().filter((article) => article.category === name);
}

export function getArticleMeta(slug: string): ArticleMeta | undefined {
  return ARTICLE_META[slug];
}
