import { site, prices } from '../config/site';
import type { Locale } from '../i18n/locales';

export type Channel = { kind: 'telegram' | 'whatsapp' | 'viber' | 'email' | 'phone' | 'booking'; href: string };

export function channels(message = '', subject = ''): Channel[] {
  const list: Channel[] = [];
  if (site.email) {
    const params = new URLSearchParams();
    if (subject) params.set('subject', subject);
    if (message) params.set('body', message);
    const query = params.toString().replace(/\+/g, '%20').replace(/%0A/g, '%0D%0A');
    list.push({ kind: 'email', href: `mailto:${site.email}${query ? `?${query}` : ''}` });
  }
  if (site.telegram) list.push({ kind: 'telegram', href: `https://t.me/${site.telegram}` });
  if (site.whatsapp) {
    const text = message ? `?text=${encodeURIComponent(message)}` : '';
    list.push({ kind: 'whatsapp', href: `https://wa.me/${site.whatsapp.replace(/\D/g, '')}${text}` });
  }
  if (site.viber) list.push({ kind: 'viber', href: `viber://chat?number=${encodeURIComponent(site.viber)}` });
  if (site.bookingUrl) list.push({ kind: 'booking', href: site.bookingUrl });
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
