import type { Link } from './types';
import { APP_LOGIN_URL, APP_SIGNUP_URL } from './site';
import { normalisePath } from './path';

export type Locale = 'da' | 'sv' | 'en';
export const LOCALES: readonly Locale[] = ['da', 'sv', 'en'] as const;

export type PageKey = 'home' | 'mentor' | 'photos' | 'sharing' | 'who' | 'pricing';

export const ROUTES: Record<Locale, Record<PageKey, string>> = {
  da: {
    home: '/',
    mentor: '/mentor',
    photos: '/billeder',
    sharing: '/deling',
    who: '/hvem',
    pricing: '/pris',
  },
  sv: {
    home: '/sv',
    mentor: '/sv/mentor',
    photos: '/sv/bilder',
    sharing: '/sv/delning',
    who: '/sv/for-vem',
    pricing: '/sv/pris',
  },
  en: {
    home: '/en',
    mentor: '/en/team',
    photos: '/en/photos',
    sharing: '/en/sharing',
    who: '/en/who-its-for',
    pricing: '/en/pricing',
  },
};

export const LOCALE_META: Record<Locale, { code: string; flag: string; name: string; native: string }> = {
  da: { code: 'DA', flag: '🇩🇰', name: 'Dansk', native: 'Dansk' },
  sv: { code: 'SV', flag: '🇸🇪', name: 'Svenska', native: 'Svenska' },
  en: { code: 'EN', flag: '🇬🇧', name: 'English', native: 'English' },
};

export function getLocale(pathname: string): Locale {
  const p = normalisePath(pathname);
  if (p === '/sv' || p.startsWith('/sv/')) return 'sv';
  if (p === '/en' || p.startsWith('/en/')) return 'en';
  return 'da';
}

export function getPageKey(pathname: string): PageKey | null {
  const p = normalisePath(pathname);
  for (const loc of LOCALES) {
    for (const [key, href] of Object.entries(ROUTES[loc]) as [PageKey, string][]) {
      if (href === p) return key;
    }
  }
  return null;
}

export function getAlternateHref(pathname: string, target: Locale): string {
  const key = getPageKey(pathname);
  return key ? ROUTES[target][key] : ROUTES[target].home;
}

export interface SiteConfig {
  lang: Locale;
  homeHref: string;
  name: string;
  logo: readonly [string, string];
  nav: Link[];
  cta: Link;
  login: Link;
  navLabel: string;
  skipLink: string;
  langSwitcherLabel: string;
  ogTitle: string;
  ogDescription: string;
  footer: {
    copyright: string;
    groups: { heading: string; links: Link[] }[];
  };
}

const SITE_BY_LOCALE: Record<Locale, SiteConfig> = {
  da: {
    lang: 'da',
    homeHref: '/',
    name: 'Trädgård',
    logo: ['Trädgård', 'by the Society of Great Gardens'],
    nav: [
      { label: 'Højdepunkter', href: ROUTES.da.home },
      { label: 'Dit havehold', href: ROUTES.da.mentor },
      { label: 'Billeder', href: ROUTES.da.photos },
      { label: 'Deling', href: ROUTES.da.sharing },
      { label: 'Hvem er det til', href: ROUTES.da.who },
      { label: 'Specifikationer & pris', href: ROUTES.da.pricing },
    ],
    cta: { label: 'Opret din have', href: APP_SIGNUP_URL },
    login: { label: 'Log ind', href: APP_LOGIN_URL },
    navLabel: 'Hovedmenu',
    skipLink: 'Gå til indhold',
    langSwitcherLabel: 'Vælg sprog',
    ogTitle: 'Trädgård — Skab noget smukt i 2027',
    ogDescription: 'Trädgård by The Society of Great Gardens.',
    footer: {
      copyright: '© 2026 The Society of Great Gardens',
      groups: [
        {
          heading: 'Sider',
          links: [
            { label: 'Højdepunkter', href: ROUTES.da.home },
            { label: 'Dit havehold', href: ROUTES.da.mentor },
            { label: 'Billeder', href: ROUTES.da.photos },
            { label: 'Deling', href: ROUTES.da.sharing },
            { label: 'Hvem er det til', href: ROUTES.da.who },
            { label: 'Specifikationer & pris', href: ROUTES.da.pricing },
          ],
        },
      ],
    },
  },
  sv: {
    lang: 'sv',
    homeHref: '/sv',
    name: 'Trädgård',
    logo: ['Trädgård', 'by the Society of Great Gardens'],
    nav: [
      { label: 'Höjdpunkter', href: ROUTES.sv.home },
      { label: 'Ditt trädgårdsteam', href: ROUTES.sv.mentor },
      { label: 'Bilder', href: ROUTES.sv.photos },
      { label: 'Delning', href: ROUTES.sv.sharing },
      { label: 'För vem', href: ROUTES.sv.who },
      { label: 'Specifikationer & pris', href: ROUTES.sv.pricing },
    ],
    cta: { label: 'Skapa din trädgård', href: APP_SIGNUP_URL },
    login: { label: 'Logga in', href: APP_LOGIN_URL },
    navLabel: 'Huvudmeny',
    skipLink: 'Hoppa till innehållet',
    langSwitcherLabel: 'Välj språk',
    ogTitle: 'Trädgård — Skapa något vackert 2027',
    ogDescription: 'Trädgård by The Society of Great Gardens.',
    footer: {
      copyright: '© 2026 The Society of Great Gardens',
      groups: [
        {
          heading: 'Sidor',
          links: [
            { label: 'Höjdpunkter', href: ROUTES.sv.home },
            { label: 'Ditt trädgårdsteam', href: ROUTES.sv.mentor },
            { label: 'Bilder', href: ROUTES.sv.photos },
            { label: 'Delning', href: ROUTES.sv.sharing },
            { label: 'För vem', href: ROUTES.sv.who },
            { label: 'Specifikationer & pris', href: ROUTES.sv.pricing },
          ],
        },
      ],
    },
  },
  en: {
    lang: 'en',
    homeHref: '/en',
    name: 'Trädgård',
    logo: ['Trädgård', 'by the Society of Great Gardens'],
    nav: [
      { label: 'Highlights', href: ROUTES.en.home },
      { label: 'Your garden team', href: ROUTES.en.mentor },
      { label: 'Photos', href: ROUTES.en.photos },
      { label: 'Sharing', href: ROUTES.en.sharing },
      { label: 'Who it’s for', href: ROUTES.en.who },
      { label: 'Specs & pricing', href: ROUTES.en.pricing },
    ],
    cta: { label: 'Create your garden', href: APP_SIGNUP_URL },
    login: { label: 'Log in', href: APP_LOGIN_URL },
    navLabel: 'Main navigation',
    skipLink: 'Skip to content',
    langSwitcherLabel: 'Choose language',
    ogTitle: 'Trädgård — Grow something beautiful in 2027',
    ogDescription: 'Trädgård by The Society of Great Gardens.',
    footer: {
      copyright: '© 2026 The Society of Great Gardens',
      groups: [
        {
          heading: 'Pages',
          links: [
            { label: 'Highlights', href: ROUTES.en.home },
            { label: 'Your garden team', href: ROUTES.en.mentor },
            { label: 'Photos', href: ROUTES.en.photos },
            { label: 'Sharing', href: ROUTES.en.sharing },
            { label: 'Who it’s for', href: ROUTES.en.who },
            { label: 'Specs & pricing', href: ROUTES.en.pricing },
          ],
        },
      ],
    },
  },
};

export function getSite(locale: Locale): SiteConfig {
  return SITE_BY_LOCALE[locale];
}

export interface UiStrings {
  readFullAnswer: string;
  readMore: string;
  says: string;
  featureCol: string;
  included: string;
  notIncluded: string;
  photosLabel: string;
  languageHeading: string;
}

const UI_BY_LOCALE: Record<Locale, UiStrings> = {
  da: {
    readFullAnswer: 'Læs hele svaret',
    readMore: 'Læs mere ↓',
    says: 'siger …',
    featureCol: 'Funktion',
    included: 'Med',
    notIncluded: 'Ikke med',
    photosLabel: 'Billeder',
    languageHeading: 'Sprog',
  },
  sv: {
    readFullAnswer: 'Läs hela svaret',
    readMore: 'Läs mer ↓',
    says: 'säger …',
    featureCol: 'Funktion',
    included: 'Ingår',
    notIncluded: 'Ingår inte',
    photosLabel: 'Bilder',
    languageHeading: 'Språk',
  },
  en: {
    readFullAnswer: 'Read full answer',
    readMore: 'Read more ↓',
    says: 'says …',
    featureCol: 'Feature',
    included: 'Included',
    notIncluded: 'Not included',
    photosLabel: 'Photos',
    languageHeading: 'Language',
  },
};

export function getUi(locale: Locale): UiStrings {
  return UI_BY_LOCALE[locale];
}
