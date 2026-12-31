import { site, prices } from '../config/site';
import type { Locale } from '../i18n/locales';

export type Channel = { kind: 'email' | 'phone'; href: string };

export function channels(message = '', subject = ''): Channel[] {
  const list: Channel[] = [];
  if (site.email) {
    const params = new URLSearchParams();
    if (subject) params.set('subject', subject);
    if (message) params.set('body', message);
    const query = params.toString().replace(/\+/g, '%20').replace(/%0A/g, '%0D%0A');
    list.push({ kind: 'email', href: `mailto:${site.email}${query ? `?${query}` : ''}` });
  }
  if (site.phone) list.push({ kind: 'phone', href: `tel:${site.phone.replace(/[^\d+]/g, '')}` });
  return list;
}

export function formatPrice(locale: Locale, key: string, fromLabel: string, onRequest: string): string {
  const value = prices[key] ?? null;
  if (value === null) return onRequest;
  const amount = new Intl.NumberFormat(locale === 'ru' ? 'ru-RU' : 'en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value);
  return `${fromLabel} ${amount}`;
}
