import { config } from '../config';

export const SITE_URL = config.site.url.replace(/\/$/, '');

export function absoluteUrl(path: string): string {
  return new URL(path, config.site.url).toString();
}

const EVENT_IMAGE = absoluteUrl('/og/manchester-derby-og.jpg');
const TICKETS_URL = absoluteUrl('/manchester-derby-tickets/');

const LEAGUE_URLS: Array<[RegExp, string]> = [
  [/premier league/i, 'https://www.premierleague.com/'],
  [/champions league/i, 'https://www.uefa.com/uefachampionsleague/'],
  [/europa league/i, 'https://www.uefa.com/uefaeuropaleague/'],
  [/fa cup|community shield/i, 'https://www.thefa.com/'],
  [/efl cup|league cup|carabao/i, 'https://www.efl.com/']
];

export function eventImage(): string {
  return EVENT_IMAGE;
}

export function eventEndDate(startDate: string, durationHours = 2): string {
  return new Date(new Date(startDate).getTime() + durationHours * 60 * 60 * 1000).toISOString();
}

export function eventOffers(soldOut = false) {
  return {
    '@type': 'AggregateOffer',
    url: TICKETS_URL,
    priceCurrency: 'GBP',
    lowPrice: '30',
    highPrice: '70',
    offerCount: 2,
    availability: soldOut ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock',
    validFrom: new Date().toISOString()
  };
}

export function eventOrganizer(league: string) {
  const leagueUrl = LEAGUE_URLS.find(([pattern]) => pattern.test(league))?.[1] || absoluteUrl('/');
  return {
    '@type': 'SportsOrganization',
    name: league,
    url: leagueUrl
  };
}

export function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: config.site.name,
    url: `${SITE_URL}/`,
    description: config.site.description,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/favicon.svg')
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: config.contactEmail,
      contactType: 'customer support',
      availableLanguage: 'English'
    }
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: config.site.name,
    description: config.site.description,
    inLanguage: 'en',
    publisher: { '@id': `${SITE_URL}/#organization` }
  };
}

export function breadcrumbSchema(items: Array<{ href?: string; label: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {})
    }))
  };
}

export function faqSchema(faqs: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a }
    }))
  };
}

export function itemListSchema(
  name: string,
  items: Array<{ name: string; url: string }>,
  description?: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    ...(description ? { description } : {}),
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: item.url
    }))
  };
}

export function webPageSchema(args: {
  type?: string;
  name: string;
  description: string;
  path: string;
  primaryImageOfPage?: string;
}) {
  const url = absoluteUrl(args.path);
  return {
    '@context': 'https://schema.org',
    '@type': args.type || 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: args.name,
    description: args.description,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    ...(args.primaryImageOfPage
      ? { primaryImageOfPage: { '@type': 'ImageObject', url: absoluteUrl(args.primaryImageOfPage) } }
      : {})
  };
}

export function datasetSchema(args: {
  name: string;
  description: string;
  path: string;
  temporalCoverage?: string;
  variableMeasured?: string[];
}) {
  const url = absoluteUrl(args.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    '@id': `${url}#dataset`,
    name: args.name,
    description: args.description,
    url,
    creator: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    isAccessibleForFree: true,
    license: absoluteUrl('/terms/'),
    temporalCoverage: args.temporalCoverage || '1881/2026',
    spatialCoverage: {
      '@type': 'Place',
      name: 'Manchester, England'
    },
    ...(args.variableMeasured ? { variableMeasured: args.variableMeasured } : {})
  };
}
