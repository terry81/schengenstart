import { ru } from './ru';
import { en } from './en';
import type { Locale } from './locales';

const dicts = { ru, en };

export function t(locale: Locale) {
  return dicts[locale];
}
