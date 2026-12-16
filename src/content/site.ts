import type { Link } from './types';

/**
 * Where "Opret din have" and "Log ind" point.
 * TODO: open question in the spec ("Sign-up: the app URL"). Placeholder until decided.
 */
export const APP_SIGNUP_URL = '#opret';
export const APP_LOGIN_URL = '#log-ind';

export const site = {
  lang: 'da',
  name: 'Trädgård',
  /** Header logo text, large Trädgård with softer "by the Society of Great Gardens" subline. */
  logo: ['Trädgård', 'by the Society of Great Gardens'] as const,
  /** Nav labels, spec: Global components → Nav labels. */
  nav: [
    { label: 'Højdepunkter', href: '/' },
    { label: 'Dit havehold', href: '/mentor' },
    { label: 'Billeder', href: '/billeder' },
    { label: 'Deling', href: '/deling' },
    { label: 'Hvem er det til', href: '/hvem' },
    { label: 'Specifikationer & pris', href: '/pris' },
  ] satisfies Link[],
  cta: { label: 'Opret din have', href: APP_SIGNUP_URL } satisfies Link,
  login: { label: 'Log ind', href: APP_LOGIN_URL } satisfies Link,
  navLabel: 'Hovedmenu',
  skipLink: 'Gå til indhold',
  footer: {
    /** TODO: copyright line is not in the V5 copy; this is the brand name only. */
    copyright: '© 2026 The Society of Great Gardens',
    /**
     * Footer groups (spec: "Sider", "Gå i dybden", "Om").
     * TODO: link text for "Gå i dybden" and "Om" is not in the V5 copy, and the
     * Go Deeper pages are not built. Empty groups are not rendered.
     */
    groups: [
      { heading: 'Sider', links: [] as Link[] }, // filled from nav below
      { heading: 'Gå i dybden', links: [] as Link[] },
      { heading: 'Om', links: [] as Link[] },
    ],
  },
};

site.footer.groups[0]!.links = site.nav;
