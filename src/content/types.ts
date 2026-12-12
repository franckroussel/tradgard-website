/** Section types from the spec's section-type library. */
export type SectionType = 'S1' | 'S2' | 'S3' | 'S4' | 'S5' | 'S6' | 'S7' | 'S8a' | 'S8b' | 'S8c' | 'S9' | 'S10';

export type Background = 'paper' | 'sand' | 'mint' | 'forest';

export interface Section {
  type: SectionType;
  /** Canvas code (H1, M5a …). Rendered only as data-section. */
  code: string;
  background?: Background;
  slots: Record<string, unknown>;
}

export interface PageContent {
  /** Browser tab title. */
  title: string;
  sections: Section[];
}

export interface Link {
  label: string;
  href: string;
}
