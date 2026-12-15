/**
 * /pris · Specifikationer & pris.
 * Synced from Google Doc "Trädgård — Website Storyline" → V5 (DA): 4. Specifikationer & pris.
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
        h2: 'Trädgård er gratis. Resten er op til dig.',
        lead: 'Din have holder længere end din telefon. Dine havenoter bør gøre det samme.',
        crest,
        cards: [],
        membership: [
          {
            name: 'Aspirant',
            price: 'Gratis',
            per: 'for altid',
            look: 'paper',
            text: 'Nok for de fleste. Fuld planteliste, alle plantekort og danske guides tilpasset din klimazone, frostforankret havekalender, månedens gøremål, dine bede og private havecirkler — helt gratis.',
          },
          {
            name: 'Gartner',
            price: '149 kr.',
            per: 'pr. år inkl. moms',
            look: 'mint',
            crest: true,
            text: 'Til entusiasten, der vil have mere. Få Haveholdet — dit eget hold af havementorer, der kender din have, mødes i sæsonens Haveråd og tegner bedlayouts — plus hele din haves hukommelse: noter, 10.000 billeder, historik år for år og medlemsvåbenskjold.',
          },
          {
            name: 'Trädgårdsmester',
            price: '399 kr.',
            per: 'pr. år inkl. moms · Kommer i 2027',
            look: 'forest',
            crest: true,
            text: 'Alt i Gartner — plus det visuelle værksted til din have: billedskabelse, 3D-renderinger af dine bede, illustrerede portrætter, din personlige årsopsamling (Dit haveår) og senere levende video fra haven.',
          },
        ],
        cta: site.cta,
        fine: 'Ingen binding: Fuld eksport og download af alle dine havedata når som helst, helt gratis — på alle niveauer.',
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
            {
              heading: 'Din have',
              rows: [
                { label: 'Personlig planteliste, sorter, vurderinger & ønskeliste', cells: [Y, Y, Y] },
                { label: 'Stort nordisk plantekatalog (mangler en? Skriv den ind, så tilføjer vi den)', cells: [Y, Y, Y] },
                { label: 'Klimatilpassede plantekort & guides på dansk', cells: [Y, Y, Y] },
                { label: 'Klima- og frostforankret havekalender & månedens gøremål', cells: [Y, Y, Y] },
                { label: 'Områder, bede, jord, lys & aktivt bedlayout', cells: [Y, Y, Y] },
              ],
            },
            {
              heading: 'Deling & havecirkler',
              rows: [
                { label: 'Trygge havecirkler & plantedeling med familie, naboer & venner', cells: [Y, Y, Y] },
                { label: 'Venskabelige sæsonkonkurrencer (Havelegene)', cells: [Y, Y, Y] },
              ],
            },
            {
              heading: 'Billeder',
              rows: [
                { label: 'Plante-, bed-, buket- & høstbilleder', cells: ['ca. 10', 'Op til 10.000', 'Op til 10.000'] },
                { label: 'År-for-år billedsammenligninger af dine bede', cells: [Y, Y, Y] },
                { label: 'Buketter gemt med præcis planteliste', cells: [Y, Y, Y] },
              ],
            },
            {
              heading: 'Noter & historik',
              rows: [
                { label: 'Personlige noter & havejournal koblet til plante, bed & dato', cells: [N, Y, Y] },
                { label: 'Dine egne datoer i kalenderen & flerårig opgavehistorik', cells: [N, Y, Y] },
                { label: 'Arkiverede bedplaner & bednoter år for år', cells: [N, Y, Y] },
              ],
            },
            {
              heading: 'Haveholdet (dit eget hold af havementorer)',
              rows: [
                { label: 'Hele Haveholdet direkte i appen — alle kender din have', cells: [N, Y, Y] },
                { label: 'Proaktiv hjælp, fredagsbriefinger & sparring ud fra dit klima', cells: [N, Y, Y] },
                { label: 'Sæsonens Haveråd: holdet mødes, drøfter din have & deler deres råd', cells: [N, Y, Y] },
                { label: 'Bedlayouts foreslået og tegnet af dit havehold', cells: [N, Y, Y] },
                { label: 'Chat med enhver på haveholdet om alt, der handler om din have', cells: [N, Y, Y] },
                { label: 'Gem gode svar, guides & sæsonhukommelse direkte på planten', cells: [N, Y, Y] },
                { label: 'Forbind din egen AI (åben MCP-adgang)', cells: [Y, Y, Y] },
              ],
            },
            {
              heading: 'Det visuelle værksted (kommer i 2027)',
              rows: [
                { label: 'Billedskabelse & 3D-renderinger af dine bede', cells: [N, N, Y] },
                { label: 'Illustrerede have- og husstandsportrætter', cells: [N, N, Y] },
                { label: 'Din personlige årsopsamling (Dit haveår)', cells: [N, N, Y] },
                { label: 'Video-visualiseringer fra haven (på vej)', cells: [N, N, Y] },
              ],
            },
            {
              heading: 'Medlemskab & dine data',
              rows: [
                { label: 'Medlem af The Society of Great Gardens', cells: [Y, Y, Y] },
                { label: 'Digitalt medlemsvåbenskjold & månedsbelønninger', cells: [N, Y, '✓ (Mester)'] },
                { label: 'Fuld eksport & download af alle dine data når som helst', cells: [Y, Y, Y] },
              ],
            },
          ],
          note: 'Trädgårdsmester kommer i 2027.',
        },
      },
    },
  ],
};
