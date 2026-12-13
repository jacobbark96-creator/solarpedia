import cities from './ukCities.json';
import { CITY_POSTCODE_AREAS } from './cityPostcodeAreas';
import { UK_REGIONS_DATA } from './mockData';
import type { PostcodeData } from '../types';

export type City = {
  name: string;
  slug: string;
  regionCode: string;
};

const CITY_LIST = cities as City[];

// Genuine geographic neighbours, roughly ordered by proximity. Used for the
// "nearby areas" internal links so they reflect real geography rather than an
// arbitrary position in the city list.
export const CITY_NEARBY: Record<string, string[]> = {
  london: ['southampton', 'leicester', 'birmingham', 'bristol'],
  birmingham: ['leicester', 'nottingham', 'sheffield', 'manchester'],
  manchester: ['liverpool', 'sheffield', 'leeds', 'birmingham'],
  leeds: ['sheffield', 'manchester', 'liverpool', 'nottingham'],
  liverpool: ['manchester', 'leeds', 'sheffield', 'birmingham'],
  bristol: ['cardiff', 'southampton', 'birmingham', 'london'],
  sheffield: ['leeds', 'manchester', 'nottingham', 'liverpool'],
  newcastle: ['leeds', 'edinburgh', 'glasgow', 'sheffield'],
  nottingham: ['leicester', 'birmingham', 'sheffield', 'leeds'],
  leicester: ['nottingham', 'birmingham', 'sheffield', 'manchester'],
  glasgow: ['edinburgh', 'belfast', 'newcastle', 'leeds'],
  edinburgh: ['glasgow', 'newcastle', 'belfast', 'leeds'],
  cardiff: ['bristol', 'birmingham', 'southampton', 'london'],
  belfast: ['glasgow', 'edinburgh', 'liverpool', 'manchester'],
  southampton: ['bristol', 'london', 'cardiff', 'birmingham'],
};

// Short, general installation context per city. Framed as guidance on what to
// check rather than as a factual statistic about the local housing stock.
export const CITY_CONTEXT: Record<string, string> = {
  london:
    'In a dense city like London, roof access, scaffolding permissions and conservation-area or listed-building rules often shape what is feasible, so an early survey matters.',
  birmingham:
    'Birmingham spans Victorian terraces, interwar semis and newer estates, so roof orientation, age and shading vary widely from street to street.',
  manchester:
    'Manchester ranges from terraced streets to newer apartment blocks, so roof type and access differ considerably between neighbourhoods.',
  leeds:
    'Leeds combines Victorian terraces with modern suburban housing, so a survey to confirm roof structure and shading is worthwhile.',
  liverpool:
    'Liverpool spans terraces and waterfront apartments, so roof access and building-regulations requirements can vary by property.',
  bristol:
    'Bristol mixes older city-centre terraces with newer suburban homes, so roof orientation and available space differ noticeably by area.',
  sheffield:
    'Sheffield\u2019s hilly terrain and mix of terraced and suburban housing make roof orientation and shading important things to check.',
  newcastle:
    'Newcastle combines terraces, flats and suburban homes, so roof type and access are worth confirming early.',
  nottingham:
    'Nottingham blends terraced, semi-detached and newer-build homes, so the best system design depends on your specific roof.',
  leicester:
    'Leicester is largely urban, with terraced and semi-detached housing, so roof orientation and available roof area are key early checks.',
  glasgow:
    'Glasgow\u2019s tenement flats often involve shared roofs and factored buildings, so access, agreement and maintenance arrangements matter early.',
  edinburgh:
    'Edinburgh\u2019s historic centre and many conservation areas mean planning and roof-access checks are especially important before committing.',
  cardiff:
    'Cardiff mixes Victorian terraces with modern suburban housing, so roof type and shading vary by neighbourhood.',
  belfast:
    'Belfast combines terraced and suburban housing, so roof orientation and access are worth confirming with a survey.',
  southampton:
    'Southampton combines older urban terraces with suburban homes, so roof orientation and available space vary by area.',
};

export function getCityBySlug(slug: string): City | undefined {
  return CITY_LIST.find((city) => city.slug === slug);
}

export function getRegion(regionCode: string): PostcodeData | null {
  return UK_REGIONS_DATA[regionCode] ?? null;
}

export function getPostcodeAreas(slug: string): string[] {
  return CITY_POSTCODE_AREAS[slug] ?? [];
}

export function getNearbyCities(slug: string): City[] {
  const neighbours = CITY_NEARBY[slug] ?? [];
  return neighbours
    .map((neighbour) => getCityBySlug(neighbour))
    .filter((city): city is City => Boolean(city));
}

export function getCityContext(slug: string): string {
  return CITY_CONTEXT[slug] ?? '';
}

/**
 * City FAQs built from verified data only — the regional benchmark (sourced to
 * MCS / Met Office / Ofgem) and the MCS-sourced installer coverage count. The
 * same array is used for the visible FAQ text and the FAQPage schema so the two
 * always match.
 */
export function getCityFaqs(
  city: City,
  region: PostcodeData | null,
  installerCount: number
): { question: string; answer: string }[] {
  const areas = getPostcodeAreas(city.slug);
  const faqs: { question: string; answer: string }[] = [];

  if (installerCount > 0) {
    faqs.push({
      question: `How many MCS-certified solar installers cover ${city.name}?`,
      answer: `${installerCount} installers in Solarpedia\u2019s MCS-sourced directory list ${city.name} within their coverage area. You can search and verify their MCS certification numbers in our installer directory before requesting quotes.`,
    });
  }

  if (areas.length) {
    faqs.push({
      question: `Which postcode areas does this ${city.name} page cover?`,
      answer: `This page is mapped to the ${areas.join(', ')} postcode areas. Your exact postcode determines which installers can realistically reach and survey your property, so include it when you request quotes.`,
    });
  }

  if (region) {
    faqs.push({
      question: `How much can solar save in ${city.name}?`,
      answer: `Our ${region.region} benchmark uses regional sunlight and current energy-price data: roughly \u00a3${region.avgBillSavings} in average annual bill savings and about ${region.paybackPeriodYears} years payback for a typical 4kWp system. Your own result depends on roof, usage and tariff.`,
    });
  }

  faqs.push({
    question: `What should I prepare before asking for solar quotes in ${city.name}?`,
    answer:
      'Have your postcode, roof details, approximate bill size, and any battery or EV plans ready so installers can scope the project more accurately.',
  });

  return faqs;
}
