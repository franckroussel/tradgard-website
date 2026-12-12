import type { ImageMetadata } from 'astro';
import type { Background, Link } from './types';

/** A list item with an optional bold lead-in ("**Lead: **text" in the V5 copy). */
export interface Rich { lead?: string; text: string }
export interface Img { src: ImageMetadata; alt: string }

export interface S1Hero {
  eyebrow?: string; h1: string; lead?: string; cta: Link; secondary?: Link;
  crest?: Img; visual: Img; theme: 'mint' | 'forest';
}
export interface S2Split {
  eyebrow?: string; h2: string; lead?: string; items?: Rich[]; link?: Link;
  visual: Img; device: 'phone' | 'tablet' | 'none'; flip?: boolean;
  /** One scroll idea: zoom into the screen, or rise into place. */
  motion: 'zoom' | 'rise'; background?: Background;
}
export interface S3Watercolour {
  eyebrow?: string; h2: string; lead?: string; items?: Rich[];
  /** One painting, or a set that crossfades with scroll. */
  paintings: Img[]; bleedTo?: Background;
}
export interface S4Strip {
  eyebrow?: string; h2: string; lead?: string; footnote?: string;
  months: { label: string; img: Img }[]; points?: Rich[]; background?: Background;
}
export interface HangTag { label: string; line?: string; img: Img; href?: string }
export interface S5HangTags {
  heading?: string; sub?: string; line?: string; link?: Link; tags: HangTag[];
  /** index: rope + scroll row on mobile. grid: benefit string, 2-column grid on mobile. */
  variant: 'index' | 'grid'; background?: Background;
}
export interface S6Chat {
  eyebrow?: string; h2: string; lead?: string;
  questionLabel: string; question: string;
  answerLabel: string; answer: string; mentor: Img;
  flip?: boolean; background?: Background;
}
export interface S7Cards {
  eyebrow?: string; h2: string; lead?: string;
  cards: { number?: string; h3: string; text: string }[];
  cta?: Link; background?: Background;
}
export interface Persona { name: string; line: string; img: Img; alt: Img; href: string }
export interface S8aChooser { h2: string; lead?: string; more: string; personas: Persona[] }
export interface S8bPersona {
  id: string; quote: string; name: string; subline: string; intro: string;
  challengesHeading: string; challenges: string[]; portrait: Img;
}
export interface S9Statement {
  eyebrow?: string; statement: string; line?: string; kicker?: string;
  theme: 'forest' | 'paper' | 'sand'; circles?: boolean;
}
export interface S10Cta { h2: string; line: string; cta: Link; fine?: string; links?: Link[] }

export type PatternSection =
  | { type: 'S1'; code: string; slots: S1Hero }
  | { type: 'S2'; code: string; slots: S2Split }
  | { type: 'S3'; code: string; slots: S3Watercolour }
  | { type: 'S4'; code: string; slots: S4Strip }
  | { type: 'S5'; code: string; slots: S5HangTags }
  | { type: 'S6'; code: string; slots: S6Chat }
  | { type: 'S7'; code: string; slots: S7Cards }
  | { type: 'S8a'; code: string; slots: S8aChooser }
  | { type: 'S8b'; code: string; slots: S8bPersona }
  | { type: 'S9'; code: string; slots: S9Statement }
  | { type: 'S10'; code: string; slots: S10Cta };
