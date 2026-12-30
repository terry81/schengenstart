import type { Locale } from '../i18n/locales';

export const site = {
  url: 'https://schengenstart.com',
  name: 'SchengenStart',
  foundingYear: 2027,
  email: 'contact@schengenstart.com',
  phone: '+359 88 525 9731',
  telegram: '',
  telegramChannel: '',
  whatsapp: '',
  viber: '',
  bookingUrl: '',
  address: {
    street: '',
    postalCode: '',
    city: 'Sofia',
    country: 'BG',
  },
  geo: {
    latitude: null as number | null,
    longitude: null as number | null,
  },
  openingHours: 'Mo-Fr 09:00-18:00',
  lawyer: {
    name: { ru: 'Ангел Димитров', en: 'Angel Dimitrov' } as Record<Locale, string>,
    latinName: 'Angel Dimitrov',
    nativeName: 'Ангел Димитров',
    barNumber: '',
    photo: '',
    practisingSince: null as number | null,
  },
  bar: {
    name: 'Sofia Bar Association',
    nativeName: 'Софийска адвокатска колегия',
    url: 'https://www.sak.bg/',
  },
  lawEntity: '',
  serviceEntity: '',
  sameAs: [] as string[],
};

export const prices: Record<string, number | null> = {
  consultation: null,
  'single-permit': null,
  'blue-card': null,
  company: null,
  'bulgarian-origin': null,
  family: null,
  retirees: null,
  'permanent-residence': null,
  appeal: null,
};

export const updated = '2026-12-30';
