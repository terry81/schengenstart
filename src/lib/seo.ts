import { site } from '../config/site';
import { locales, localeMeta, type Locale } from '../i18n/locales';

type Json = Record<string, unknown>;

export const orgId = `${site.url}/#organization`;
export const lawyerId = `${site.url}/#lawyer`;

export function abs(path: string): string {
  return new URL(path, site.url).toString();
}

export function organization(locale: Locale, description: string): Json {
  const org: Json = {
    '@type': 'LegalService',
    '@id': orgId,
    name: site.name,
    url: site.url,
    logo: abs('/logo.png'),
    image: abs('/og.png'),
    description,
    areaServed: [
      { '@type': 'Country', name: 'Bulgaria' },
      { '@type': 'AdministrativeArea', name: 'European Union' },
    ],
    availableLanguage: locales.map((l) => localeMeta[l].name),
    knowsLanguage: locales.map((l) => localeMeta[l].hreflang),
    inLanguage: localeMeta[locale].hreflang,
    priceRange: '€€',
  };
  if (site.address.street) {
    org.address = {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressCountry: site.address.country,
    };
  }
  if (site.geo.latitude !== null && site.geo.longitude !== null) {
    org.geo = { '@type': 'GeoCoordinates', latitude: site.geo.latitude, longitude: site.geo.longitude };
  }
  if (site.phone) org.telephone = site.phone;
  if (site.email) org.email = site.email;
  if (site.openingHours) org.openingHours = site.openingHours;
  const sameAs = [...site.sameAs];
  if (site.telegramChannel) sameAs.push(`https://t.me/${site.telegramChannel}`);
  if (sameAs.length) org.sameAs = sameAs;
  org.founder = { '@id': lawyerId };
  org.employee = { '@id': lawyerId };
  return org;
}

export function lawyer(jobTitle: string, aboutPath: string, knowsAbout: string[]): Json {
  const person: Json = {
    '@type': 'Person',
    '@id': lawyerId,
    name: site.lawyer.latinName,
    alternateName: site.lawyer.nativeName,
    jobTitle,
    hasOccupation: { '@type': 'Occupation', name: 'Attorney-at-law' },
    memberOf: {
      '@type': 'Organization',
      name: site.bar.name,
      alternateName: site.bar.nativeName,
      url: site.bar.url,
    },
    knowsAbout,
    worksFor: { '@id': orgId },
    url: abs(aboutPath),
  };
  if (site.lawyer.photo) person.image = abs(site.lawyer.photo);
  return person;
}

export function webPage(path: string, title: string, description: string, locale: Locale, type = 'WebPage'): Json {
  return {
    '@type': type,
    '@id': `${abs(path)}#webpage`,
    url: abs(path),
    name: title,
    description,
    inLanguage: localeMeta[locale].hreflang,
    isPartOf: { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name },
    publisher: { '@id': orgId },
  };
}

export function breadcrumbs(items: { name: string; path: string }[]): Json {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function faqPage(faq: { q: string; a: string }[]): Json | null {
  if (!faq.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function service(path: string, name: string, description: string, price: number | null): Json {
  const s: Json = {
    '@type': 'Service',
    '@id': `${abs(path)}#service`,
    name,
    description,
    url: abs(path),
    provider: { '@id': orgId },
    areaServed: { '@type': 'Country', name: 'Bulgaria' },
    serviceType: 'Immigration law',
  };
  if (price !== null) {
    s.offers = {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      priceSpecification: { '@type': 'PriceSpecification', minPrice: price, priceCurrency: 'EUR' },
    };
  }
  return s;
}

export function article(path: string, headline: string, description: string, locale: Locale, updated: Date): Json {
  return {
    '@type': 'Article',
    '@id': `${abs(path)}#article`,
    headline,
    description,
    inLanguage: localeMeta[locale].hreflang,
    dateModified: updated.toISOString().slice(0, 10),
    mainEntityOfPage: abs(path),
    author: { '@id': lawyerId },
    publisher: { '@id': orgId },
    image: abs('/og.png'),
  };
}

export function graph(nodes: (Json | null)[]): string {
  const data = { '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) };
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
