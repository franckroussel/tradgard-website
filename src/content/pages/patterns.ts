/**
 * /patterns — every section type and visual, taken from the real pages so the
 * library never drifts from them. Copy is word for word from docs/copy.md.
 */
import type { Page, PageSection } from '../sections';
import { page as h, h1Saved } from './hojdepunkter';
import { page as m } from './mentor';
import { page as b } from './billeder';
import { page as d } from './deling';
import { page as w } from './hvem';
import { page as p } from './pris';

const pick = (from: Page, code: string): PageSection => {
  const s = from.sections.find((x) => x.code === code);
  if (!s) throw new Error(`patterns: no section ${code}`);
  return s;
};

export const patterns: Page = {
  title: 'Mønstre',
  sections: [
    pick(h, 'H1'), h1Saved, pick(h, 'H1b'), pick(h, 'H2'), pick(h, 'H3'), pick(h, 'H4'), pick(h, 'H5a'), pick(h, 'H5c'),
    pick(h, 'H7'), pick(m, 'M1'), pick(m, 'M2'), pick(m, 'M3'), pick(m, 'M5a'), pick(m, 'M5b'), pick(m, 'M4'),
    pick(m, 'M7b'), pick(m, 'M9'), pick(b, 'B1-billeder'), pick(b, 'B1-aar'), pick(d, 'Havelegene'), pick(d, 'Dyst'),
    pick(w, 'W1'), pick(w, 'W2a'), pick(w, 'W2b'), pick(h, 'H9'), pick(p, 'P1'), pick(m, 'M10'),
  ],
};
