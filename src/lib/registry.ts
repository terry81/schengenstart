import { getCollection, type CollectionEntry } from 'astro:content';
import { locales, staticSlugs, staticPath, servicePath, guidePath, type Locale, type StaticKey } from '../i18n/locales';

export type Alternate = { locale: Locale; path: string };

export type PageEntry =
  | { kind: 'static'; key: StaticKey; locale: Locale; path: string }
  | { kind: 'service'; key: string; locale: Locale; path: string; entry: CollectionEntry<'services'> }
  | { kind: 'guide'; key: string; locale: Locale; path: string; entry: CollectionEntry<'guides'> };

export function entryLocale(id: string): Locale {
  const prefix = id.split('/')[0];
  const locale = locales.find((l) => l === prefix);
  if (!locale) throw new Error(`Content entry "${id}" must live in a locale folder (${locales.join(', ')})`);
  return locale;
}

export async function getServices(locale: Locale) {
  const all = await getCollection('services', (e) => entryLocale(e.id) === locale);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getGuides(locale: Locale) {
  const all = await getCollection('guides', (e) => entryLocale(e.id) === locale);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function findGuide(locale: Locale, key: string) {
  const guides = await getGuides(locale);
  return guides.find((g) => g.data.key === key);
}

export async function allPages(): Promise<PageEntry[]> {
  const pages: PageEntry[] = [];
  for (const locale of locales) {
    for (const key of Object.keys(staticSlugs) as StaticKey[]) {
      pages.push({ kind: 'static', key, locale, path: staticPath(locale, key) });
    }
    for (const entry of await getServices(locale)) {
      pages.push({ kind: 'service', key: entry.data.key, locale, path: servicePath(locale, entry.data.url), entry });
    }
    for (const entry of await getGuides(locale)) {
      pages.push({
        kind: 'guide',
        key: entry.data.key,
        locale,
        path: guidePath(locale, entry.data.url, entry.data.standalone),
        entry,
      });
    }
  }
  const seen = new Set<string>();
  for (const p of pages) {
    if (seen.has(p.path)) throw new Error(`Duplicate page path ${p.path}`);
    seen.add(p.path);
  }
  return pages;
}

export function alternatesFor(pages: PageEntry[], page: PageEntry): Alternate[] {
  return pages
    .filter((p) => p.kind === page.kind && p.key === page.key)
    .map((p) => ({ locale: p.locale, path: p.path }));
}
