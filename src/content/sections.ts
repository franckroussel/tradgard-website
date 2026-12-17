import type { ImageMetadata } from 'astro';
import type { Background, Link } from './types';

/** A list item with an optional bold lead-in ("**Lead: **text" in the V5 copy). */
export interface Rich { lead?: string; text: string }
export interface Img { src: ImageMetadata; alt: string }

/**
 * The one visual a section carries (CLAUDE.md: one headline, one line, one visual).
 * Each kind is a small component in src/components/visuals/ with its own motion.
 */
export type Visual =
  /** A screenshot, in a phone or tablet frame or bare. `bleed` lets a tablet run off the right edge. */
  | { kind: 'device'; img: Img; device: 'phone' | 'tablet' | 'none'; bleed?: boolean; tilt?: boolean | 'right'; overlay?: Img }
  /** A tablet screenshot with phone screens fanned out in front of it (H5c). */
  | { kind: 'devices'; main: Img; side: Img[] }
  /** Questions typed out one after another in large type (M1). */
  | { kind: 'typing'; label: string; lines: string[] }
  /** A mentor quote card updated by clicking hang-tags (M1). */
  | { kind: 'quote'; label: string; text: string }
  /** Family portrait of the garden team with clickable member pills and bridging quote card (M1). */
  | { kind: 'family'; img: Img; members: { label: string; detail: string; active?: boolean }[] }
  /** A card of lines that write themselves in as you scroll (M3). */
  | { kind: 'lines'; label: string; lines: string[] }
  /** Floating question bubbles (M2). */
  | { kind: 'bubbles'; items: string[] }
  /** Your garden → arrow → your mentor (M4). */
  | { kind: 'flow'; source: Img; mentor: Img; title: string; line: string }
  /** Polaroids on a line. */
  | { kind: 'polaroids'; items: { img: Img; caption?: string }[]; note?: string; layout?: 'line' | 'ropes' | 'scatter' }
  /** One tilted photo. */
  | { kind: 'photo'; img: Img }
  /** A bouquet photo with the plants in it on a card (B1 Buketter). */
  | { kind: 'bouquet'; photo: Img; title: string; items: { img: Img; label: string }[] }
  /** Year 1, 3, 5 frames (B1 År for år), optionally filled with real photos. */
  | { kind: 'years'; labels: string[]; imgs?: Img[] }
  /** A screenshot with the month names drifting behind it (M7). */
  | { kind: 'monthnames'; img: Img; names: string[] }
  /** Real photos and paintings scattered around a centred text card (B1 hero). */
  | { kind: 'collage'; imgs?: Img[]; img?: Img }
  /** A tilted wall of painted plant cards (H3). */
  | { kind: 'wall'; rows: { img: Img; label: string }[][] }
  /** Round persona cards, optionally with a name, place and tier badge. */
  | { kind: 'people'; items: { img: Img; name?: string; place?: string; badge?: string }[]; style?: 'round' | 'tilted' | 'cards' }
  /** Three big numbered points beside the headline (M3). */
  | { kind: 'points'; items: Rich[] }
  /** A spec table: rows grouped under headings, one column per tier (P2). `true` = included. */
  | { kind: 'table'; columns: string[]; groups: { heading: string; rows: { label: string; cells: (string | boolean)[] }[] }[]; note?: string }
  /** A fan of painted plant cards (M10). */
  | { kind: 'fan'; imgs: Img[] }
  /** Grouped Q&A accordion (P3). */
  | { kind: 'faq'; groups: { heading: string; items: { q: string; a: (string | { lead?: string; text: string })[]; link?: Link }[] }[] };

/** A card laid over an S3 painting. */
export type PaintingCard =
  /** One plant card per painting, crossfading with it (H4). */
  | { kind: 'plant'; cards: { name: string; latin: string; facts: [string, string][] }[] }
  /** A phone whose screenshot changes with each painting (H4, review round 2). */
  | { kind: 'screens'; imgs: Img[] }
  /** A season competition and its standings (Havelegene). */
  | { kind: 'game'; img: Img; title: string; name: string; meta: string; standingsLabel: string; standings: [string, string][]; note: string };

export interface S1Hero {
  eyebrow?: string; h1: string; h1Cycle?: string[]; lead?: string; cta?: Link; secondary?: Link;
  crest?: Img; visual?: Visual;
  /** Optional hang-tag string integrated at the bottom of the hero (M1). */
  tags?: HangTag[];
  /** Large paintings behind the text, crossfading to the next one with each typed line (H1). Replaces `visual`. */
  backdrops?: Img[];
  /** mint/forest: text left, visual right. paper: centred text card over a collage. */
  theme: 'mint' | 'forest' | 'paper';
}
export interface S2Split {
  eyebrow?: string; h2: string; lead?: string | string[]; items?: Rich[]; check?: boolean;
  line?: string; link?: Link;
  visual: Visual; flip?: boolean;
  /** One scroll idea for device visuals: zoom into the screen, or rise into place. */
  motion?: 'zoom' | 'rise'; background?: Background;
  /** A painting behind the section: `panel` sits in a rounded inset card (H5b), `full` fills the section (H6). */
  backdrop?: { img: Img; style: 'panel' | 'full'; mirror?: boolean };
}
export interface S3Watercolour {
  eyebrow?: string; h2: string; lead?: string; items?: Rich[];
  /** One painting, or a set that crossfades with scroll. */
  paintings: Img[]; bleedTo?: Background; card?: PaintingCard;
  /** A lead line only (H6a): big text, no list. */
  lineOnly?: boolean;
}
export interface S4Strip {
  /** First section of the page: the heading is the page's h1, set at h2 size. */
  first?: boolean;
  eyebrow?: string; h2: string; lead?: string; footnote?: string; link?: Link;
  months?: { label: string; img: Img }[]; visual?: Visual;
  points?: Rich[]; background?: Background;
  /** Render `points` as a simple numbered 1-2-3-4 list. */
  numbered?: boolean;
  /** Points in three or four columns on desktop (D2, B1 share). */
  columns?: 3 | 4;
}
export interface HangTag { label: string; line?: string; detail?: string; img: Img; href?: string }
export interface S5HangTags {
  heading?: string; sub?: string; line?: string; link?: Link; tags: HangTag[];
  /** Centre the heading block above the string. */
  center?: boolean;
  /** index: rope + scroll row on mobile. grid: benefit string, 2-column grid on mobile. */
  variant: 'index' | 'grid'; background?: Background;
  /** Mobile: drop the rope and show a calm list, portrait beside its line (H8, M1b). */
  mobileList?: boolean;
}
export interface S6Chat {
  eyebrow?: string; h2: string; lead?: string;
  /** No question for a briefing the mentor sends unasked (M5b). */
  questionLabel?: string; question?: string; questionPhoto?: Img;
  answerLabel: string; answer: string; mentor: Img;
  /** A phone screen beside the chat (M7b). */
  phone?: Img;
  /** A painting behind the chat on a rounded panel (M7b). */
  backdrop?: Img;
  flip?: boolean; background?: Background;
}
export interface Card { number?: string; h3?: string; text: string; img?: Img; dark?: boolean }
/** One membership tier card (P1): name, price, a short line. `look` sets the card's colour. */
export interface Tier { name: string; price: string; per?: string; text?: string; bullets?: string[]; featured?: boolean; look: 'paper' | 'mint' | 'forest'; badge?: string; cta?: Link; ctaNote?: string; crest?: boolean; draft?: boolean }
export interface S7Cards {
  /** First section of the page: the heading is the page's h1, set at h2 size. */
  first?: boolean;
  eyebrow?: string; h2: string; lead?: string;
  cards: Card[];
  /** tiers: Aspirant light + Gartner dark with the crest (H10). */
  variant?: 'text' | 'tiers' | 'pictures';
  /** P1: three membership cards that tilt under the finger or pointer (replaces `cards`). */
  membership?: Tier[];
  crest?: Img; cta?: Link; link?: Link; fine?: string; background?: Background;
}
export interface Persona { name: string; line: string; img: Img; alts?: Img[]; href: string }
export interface S8aChooser {
  h2: string; lead?: string; more: string; personas: Persona[];
  /** First section of the page: the heading is the page's h1, set at h2 size. */
  first?: boolean;
}
export interface S8bPersona {
  id: string; quote: string; name: string; subline: string; intro: string;
  challengesHeading: string; challenges: string[]; portrait: Img;
}
export interface S9Statement {
  eyebrow?: string; statement: string; line?: string; kicker?: string;
  theme: 'forest' | 'paper' | 'sand'; circles?: boolean;
  /** Four round paintings cut into the corners (H7): top-left, top-right, bottom-left, bottom-right. */
  roundels?: Img[];
  /** Full-bleed painting behind the statement, text bottom-left (H9). */
  photo?: Img;
  /** Several paintings that fade into each other as you scroll (H9). */
  photos?: Img[];
  /** Italic green second line (M2b). */
  lineStyle?: 'accent';
}
export interface S10Cta {
  eyebrow?: string; h2: string; line: string; cta: Link; fine?: string; links?: Link[];
  /** Painted plant cards fanned out above the text (M10). */
  fan?: Img[];
}

export type PageSection =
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


export interface Page { title: string; sections: PageSection[] }
