export const locales = ['ru', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'ru';
export const xDefaultLocale: Locale = 'en';

export const localeMeta: Record<Locale, { name: string; short: string; hreflang: string; og: string; date: string }> = {
  ru: { name: 'Русский', short: 'RU', hreflang: 'ru', og: 'ru_RU', date: 'ru-RU' },
  en: { name: 'English', short: 'EN', hreflang: 'en', og: 'en_US', date: 'en-GB' },
};

export const staticSlugs = {
  home: { ru: '', en: '' },
  services: { ru: 'uslugi', en: 'services' },
  guides: { ru: 'gidy', en: 'guides' },
  prices: { ru: 'ceny', en: 'prices' },
  quiz: { ru: 'test-na-vnzh', en: 'eligibility-check' },
  about: { ru: 'o-nas', en: 'about' },
  contacts: { ru: 'kontakty', en: 'contact' },
  privacy: { ru: 'politika-konfidencialnosti', en: 'privacy-policy' },
} satisfies Record<string, Record<Locale, string>>;

export type StaticKey = keyof typeof staticSlugs;

export function localePath(locale: Locale, ...segments: string[]): string {
  const parts = [locale, ...segments.filter(Boolean)];
  return `/${parts.join('/')}/`;
}

export function staticPath(locale: Locale, key: StaticKey): string {
  return localePath(locale, staticSlugs[key][locale]);
}

export function servicePath(locale: Locale, slug: string): string {
  return localePath(locale, staticSlugs.services[locale], slug);
}

export function guidePath(locale: Locale, slug: string, standalone: boolean): string {
  return standalone ? localePath(locale, slug) : localePath(locale, staticSlugs.guides[locale], slug);
}

export function formatDate(locale: Locale, date: Date): string {
  return new Intl.DateTimeFormat(localeMeta[locale].date, { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}
