/**
 * /pris · Specifikationer & pris. Copy from docs/copy.md § 6.
 * Round 3 (Franck): three tiers, Aspirant (free), Gartner (149 kr.), Trädgårdsmester (299 kr.),
 * as cards that tilt, then a detailed spec table underneath.
 * DRAFT, for Franck to replace: the short tier lines are cut down from the P1 copy, the
 * Trädgårdsmester line is missing, and the table rows come from the storyline's v3
 * Aspirant/Gartner split. The Trädgårdsmester column assumes everything in Gartner.
 */
import type { Page } from '../sections';
import { site } from '../site';
import { crest } from '../media';

const Y = true;
const N = false;

export const page: Page = {
  title: 'Specifikationer & pris',
  sections: [
    {
      type: 'S7', code: 'P1',
      slots: {
        first: true,
        eyebrow: 'Bliv en del af selskabet',
        h2: 'Trädgård er gratis.',
        lead: 'Din have holder længere end din telefon. Dine havenoter bør gøre det samme.',
        crest,
        cards: [],
        membership: [
          { name: 'Aspirant', price: 'Gratis', per: 'for altid', look: 'paper',
            text: 'Appen, din planteliste, plantekortene, havekalenderen, månedens gøremål, dine bede og din egen AI. Brug Trädgård gratis — og vær glad for det.' },
          { name: 'Gartner', price: '149 kr.', per: 'pr. år inkl. moms', look: 'mint', crest: true,
            text: 'Støt formålet bag Trädgård. Personlige noter, op til 10.000 billeder, arkiverede bedplaner, AI-tilbageskrivning og dit medlemsvåbenskjold.' },
          { name: 'Trädgårdsmester', price: '299 kr.', per: 'pr. år inkl. moms', look: 'forest', crest: true, draft: true,
            text: 'Kort forklaring mangler.' },
        ],
        cta: site.cta,
        fine: 'Dine data forbliver dine: Eksportér og download alt når som helst, helt gratis.',
      },
    },
    {
      type: 'S4', code: 'P2',
      slots: {
        eyebrow: 'Specifikationer',
        h2: 'Alt, der er med.',
        visual: {
          kind: 'table',
          columns: ['Aspirant', 'Gartner', 'Trädgårdsmester'],
          groups: [
            { heading: 'Din have', rows: [
              { label: 'Planteliste og plantekort', cells: [Y, Y, Y] },
              { label: 'Havekalender og månedens gøremål', cells: [Y, Y, Y] },
              { label: 'Bede og levende layout', cells: [Y, Y, Y] },
              { label: 'Havecirkler og konkurrencer', cells: [Y, Y, Y] },
              { label: 'Billeder', cells: ['ca. 10', '10.000', '10.000'] },
            ] },
            { heading: 'Din havementor', rows: [
              { label: 'Forbind din egen AI', cells: [Y, Y, Y] },
              { label: 'AI-tilbageskrivning og hukommelse', cells: [N, Y, Y] },
              { label: 'Hele mentorholdet', cells: [N, Y, Y] },
            ] },
            { heading: 'Noter og historik', rows: [
              { label: 'Personlige noter og egne datoer', cells: [N, Y, Y] },
              { label: 'Havens historik og arkiverede bedplaner', cells: [N, Y, Y] },
            ] },
            { heading: 'Medlemskab', rows: [
              { label: 'Digitalt medlemsvåbenskjold', cells: [N, Y, Y] },
              { label: 'Eksportér alle dine data', cells: [Y, Y, Y] },
            ] },
          ],
        },
      },
    },
  ],
};
