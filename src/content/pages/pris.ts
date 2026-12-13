/**
 * /pris · Specifikationer & pris. Copy word for word from docs/copy.md § 6.
 * P1's visual is missing in the spec and P2+ (spec table, FAQ) is not designed.
 */
import type { Page } from '../sections';
import { site } from '../site';
import { crest } from '../media';

export const page: Page = {
  title: 'Specifikationer & pris',
  sections: [
    {
      type: 'S7', code: 'P1',
      slots: {
        variant: 'tiers',
        first: true,
        eyebrow: 'Bliv en del af selskabet',
        h2: 'Trädgård er gratis. The Society of Great Gardens koster 69 kr./år.',
        lead: 'Din have holder længere end din telefon. Dine havenoter bør gøre det samme.',
        crest,
        cards: [
          { h3: 'Aspirant, gratis for altid', text: 'Appen, din planteliste, plantekortene, havekalenderen, månedens gøremål, dine bede og muligheden for at forbinde din egen AI — helt gratis. Du behøver ikke være medlem. Brug Trädgård gratis — og vær glad for det.' },
          { h3: 'The Society of Great Gardens · Gartner, 69 kr./år inkl. moms', text: 'Tilslut dig bevægelsen og støt formålet bag Trädgård. Som medlem får du også ekstra funktioner med — personlige noter, op til 10.000 billeder, arkiverede bedplaner, AI-tilbageskrivning og dit digitale medlemsvåbenskjold.', dark: true },
        ],
        cta: site.cta,
        fine: 'Dine data forbliver dine: Eksportér og download alt når som helst, helt gratis.',
      },
    },
  ],
};
