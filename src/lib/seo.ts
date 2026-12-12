export const SITE_NAME = 'Solarpedia UK';
export const SITE_URL = 'https://solarpedia.co.uk';
export const DEFAULT_OG_IMAGE =
  'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1200&q=80';

export const OG_IMAGES = {
  home: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1200&q=80',
  commercial: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
  education: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
  city: 'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=1200&q=80',
};

export type JsonLd = Record<string, unknown>;

type BreadcrumbItem = {
  name: string;
  path: string;
};

type ArticleSchemaInput = {
  headline: string;
  description: string;
  path: string;
  image?: string;
  authorName?: string;
  datePublished?: string;
  dateModified?: string;
};

type ServiceSchemaInput = {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  areaServed?: string | string[];
};

type CollectionSchemaInput = {
  name: string;
  description: string;
  path: string;
  about?: string;
};

type SoftwareApplicationSchemaInput = {
  name: string;
  description: string;
  path: string;
};

type FAQSchemaInput = {
  question: string;
  answer: string;
}[];

type City = {
  name: string;
  slug: string;
};

function normalizePath(path: string) {
  if (!path || path === '/') {
    return '/';
  }

  const trimmed = path.startsWith('/') ? path : `/${path}`;

  // Preserve query strings and anchors untouched.
  const [base, suffix = ''] = trimmed.match(/^([^?#]*)([?#].*)?$/)?.slice(1) ?? [trimmed, ''];
  const withoutTrailing = base.replace(/\/+$/, '') || '/';

  // Static assets (with a file extension) keep their exact form; page paths use a
  // trailing slash to match the URLs the site is actually served at (avoids redirects).
  const isAsset = /\.[a-z0-9]+$/i.test(withoutTrailing);

  return `${isAsset ? withoutTrailing : `${withoutTrailing}/`}${suffix}`.replace(/^\/\//, '/');
}

export function buildAbsoluteUrl(pathOrUrl: string = '/') {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    // Enforce non-www even for absolute URLs
    return pathOrUrl.replace('https://www.solarpedia.co.uk', SITE_URL);
  }

  return `${SITE_URL}${normalizePath(pathOrUrl)}`;
}

function safeIsoDate(dateValue?: string) {
  if (!dateValue) {
    return undefined;
  }

  const parsed = new Date(dateValue);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
}

export function createOrganizationSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: buildAbsoluteUrl('/vite.svg'),
  };
}

export function createWebsiteSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    publisher: createOrganizationSchema(),
  };
}

export function createBreadcrumbSchema(items: BreadcrumbItem[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.path),
    })),
  };
}

export function createArticleSchema({
  headline,
  description,
  path,
  image,
  authorName = 'Solarpedia Analysis Team',
  datePublished,
  dateModified,
}: ArticleSchemaInput): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    image: buildAbsoluteUrl(image || DEFAULT_OG_IMAGE),
    mainEntityOfPage: buildAbsoluteUrl(path),
    author: {
      '@type': 'Person',
      name: authorName,
    },
    publisher: createOrganizationSchema(),
    datePublished: safeIsoDate(datePublished) || new Date().toISOString(),
    dateModified: safeIsoDate(dateModified || datePublished) || new Date().toISOString(),
  };
}

export function createServiceSchema({
  name,
  description,
  path,
  serviceType,
  areaServed = 'United Kingdom',
}: ServiceSchemaInput): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType,
    provider: createOrganizationSchema(),
    areaServed: Array.isArray(areaServed)
      ? areaServed.map((item) => ({ '@type': 'AdministrativeArea', name: item }))
      : { '@type': 'AdministrativeArea', name: areaServed },
    url: buildAbsoluteUrl(path),
  };
}

export function createCollectionPageSchema({
  name,
  description,
  path,
  about,
}: CollectionSchemaInput): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: buildAbsoluteUrl(path),
    about,
    isPartOf: buildAbsoluteUrl('/'),
  };
}

export function createSoftwareApplicationSchema({
  name,
  description,
  path,
}: SoftwareApplicationSchemaInput): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    description,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web',
    url: buildAbsoluteUrl(path),
    publisher: createOrganizationSchema(),
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'GBP',
    },
  };
}

export function createFAQSchema(faqs: FAQSchemaInput): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function getSolarQuotesHubSeo() {
  return {
    title: 'Solar Panel Quotes by City',
    description:
      'Compare solar panel quotes by UK city, review installer availability, and request up to 3 free quotes tailored to your postcode.',
    path: '/solar-panel-quotes',
    h1: 'Solar panel quotes by UK city',
    intro:
      'Choose your city to compare solar panel quotes, check local installer coverage, and start a postcode-matched enquiry.',
    keywords:
      'solar panel quotes UK, solar panel quotes by city, compare solar quotes, free solar quotes',
    image: OG_IMAGES.city,
  };
}

export function getSolarQuotesCitySeo(city: City) {
  return {
    title: `Solar Panel Quotes ${city.name} | Compare 3 Free Quotes`,
    description: `Compare solar panel quotes in ${city.name}. Get up to 3 free quotes, review local installer availability, and estimate likely installation costs for your postcode.`,
    path: `/solar-panel-quotes/${city.slug}`,
    h1: `Solar panel quotes in ${city.name}`,
    intro: `Request up to 3 solar panel quotes from vetted installers covering ${city.name}. See how local coverage affects pricing and get a postcode-matched response today.`,
    keywords: `solar panel quotes ${city.name}, compare solar panel quotes ${city.name}, solar panel prices ${city.name}, solar installation cost ${city.name}`,
    image: OG_IMAGES.city,
  };
}

export function getBestInstallersHubSeo() {
  return {
    title: 'Local Solar Installers by City',
    description:
      'Find local solar installers by UK city, compare MCS-certified providers, and request quotes from companies covering your area.',
    path: '/best-solar-installers',
    h1: 'Local solar installers by UK city',
    intro:
      'Browse UK city pages to compare local solar installers, shortlist MCS-certified companies, and move into quote collection faster.',
    keywords:
      'local solar installers UK, local solar installers by city, compare solar installers, solar companies near me',
    image: OG_IMAGES.city,
  };
}

export function getBestInstallersCitySeo(city: City) {
  return {
    title: `Local Solar Installers ${city.name} | Compare Local Companies`,
    description: `Find local solar installers in ${city.name}. Compare local companies, review MCS-certified options, and request quotes matched to your postcode.`,
    path: `/best-solar-installers/${city.slug}`,
    h1: `Local solar installers in ${city.name}`,
    intro: `Use this ${city.name} solar installer guide to compare local companies, check credentials, and move into quote requests with stronger shortlist criteria.`,
    keywords: `local solar installers ${city.name}, solar installers ${city.name}, mcs certified solar installers ${city.name}, solar companies ${city.name}`,
    image: OG_IMAGES.city,
  };
}

export function getCommercialQuotesSeo() {
  return {
    title: 'Commercial Solar Quotes UK | Compare 3 Free Quotes',
    description:
      'Compare commercial solar quotes across the UK for warehouses, offices, schools, farms, and retail sites. Request 3 free postcode-routed quotes.',
    path: '/commercial-solar-quotes-uk',
    h1: 'Commercial solar quotes UK',
    intro:
      'Request commercial solar quotes for UK business premises, compare installer responses, and speed up supplier selection with postcode-led routing.',
    keywords:
      'commercial solar quotes UK, business solar quotes UK, commercial solar installers UK, commercial solar panel quotes',
    image: OG_IMAGES.commercial,
  };
}
