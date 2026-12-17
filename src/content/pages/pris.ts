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
        h2: 'Trädgård er gratis. Helt uden binding.',
        lead: 'Aspirant giver dig alt det, de fleste haveejere har brug for. Vil du også bruge Trädgård som din haves hukommelse med et helt havehold til rådighed, koster det et lille årligt beløb.',
        crest,
        cards: [],
        membership: [
          {
            name: 'Aspirant',
            badge: 'Klar i dag · Gratis for alle',
            featured: true,
            price: 'Gratis',
            per: 'Nok for de fleste',
            look: 'paper',
            bullets: [
              'Fuld planteliste, sorter & ønskeliste',
              'Plantekort & danske guides til din klimazone',
              'Frostforankret havekalender & månedens gøremål',
              'Dine bede, jord, lys & aktivt bedlayout',
              'Private havecirkler & Havelegene',
            ],
            cta: site.cta,
          },
          {
            name: 'Gartner',
            badge: 'Beta · Kun ved invitation',
            price: '149 kr./år',
            per: 'Entusiasten',
            look: 'mint',
            crest: true,
            text: 'Til entusiasten, der vil have mere. Få Haveholdet — dit eget team, der kender din have, mødes i sæsonens Haveråd og tegner bedlayouts — plus hele din haves hukommelse: noter, 10.000 billeder, historik år for år og medlemsvåbenskjold.',
            ctaNote: 'Gratis brugere kan ansøge direkte i appen.',
          },
          {
            name: 'Trädgårdsmester',
            badge: 'Kommer i 2027',
            price: '399 kr./år',
            per: 'Mesteren',
            look: 'forest',
            crest: true,
            text: 'Alt i Gartner — plus det visuelle værksted til din have: billedskabelse, 3D-renderinger af dine bede, illustrerede portrætter, din personlige årsopsamling (Dit haveår) og senere levende video fra haven.',
          },
        ],
        fine: 'Alle priser er pr. år inkl. moms. Intet betalingskort ved oprettelse. Fuld eksport og download af alle dine havedata når som helst, helt gratis — på alle niveauer.',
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
              heading: 'Haveholdet',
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
    {
      type: 'S4', code: 'P3',
      slots: {
        eyebrow: 'Spørgsmål & svar',
        h2: 'Det, de fleste spørger om.',
        background: 'sand',
        visual: {
          kind: 'faq',
          groups: [
            {
              heading: 'Pris, forretning & data',
              items: [
                {
                  q: 'Skal jeg betale for at bruge Trädgård?',
                  a: [
                    'Nej. Vores gratisniveau (Aspirant) rummer en komplet haveapp med planteliste, klimatilpassede plantekort og guides, frostforankret kalender, månedens gøremål, bede og private havecirkler — stærkere end de fleste betalingsapps i sig selv.',
                    'Det er først, når du ønsker mere personlige funktioner som Haveholdet, flerårige noter og plads til tusindvis af billeder, at et medlemskab kommer i spil.',
                  ],
                },
                {
                  q: 'Hvordan tjener I penge?',
                  a: [
                    'Vi håber, at mange har lyst til at støtte Trädgård ved at blive betalende medlemmer (Gartner eller senere Trädgårdsmester).',
                    'Samtidig er Trädgård bygget af et meget lille hold med lave omkostninger i en ny tid med stærke værktøjer. Det gør, at vi kan bygge rigtig god software uden at skulle rejse store investeringer over mange år — og uden at skulle sælge reklamer eller brugerdata.',
                  ],
                },
                {
                  q: 'Kan jeg tage alle mine data med mig?',
                  a: [
                    'Ja. Du kan til enhver tid eksportere og downloade alle dine havedata — planter, sorter, bede, noter, datoer og billeder — helt gratis og uden bøvl.',
                    'Opsiger du en dag dit medlemskab, bliver intet slettet eller låst inde. Vi vil vinde ved at levere den bedste haveoplevelse, ikke ved at låse dine data fast.',
                  ],
                },
              ],
            },
            {
              heading: 'Haveholdet & AI',
              items: [
                {
                  q: 'Kan jeg ikke bare spørge ChatGPT eller Claude?',
                  a: [
                    'Det kan du sagtens — og til et hurtigt enkeltspørgsmål er de fremragende. Problemet er, at en almindelig AI-chat ikke kender din have:',
                    { lead: '1. Det er udmattende at gentage kontekst:', text: 'Din præcise sort, jordtype, middagsskygge og sidste års skimmel er allerede tungt for én plante. Gang det op over 20, 50 eller 200 planter, og ingen gider.' },
                    { lead: '2. Du kan ikke stille de bedste spørgsmål:', text: '“Hvad skal jeg lave i weekenden?” eller “Har jeg glemt noget?” er svære for en AI, der ikke ved, hvad du dyrker, hvilken klimazone du bor i, eller hvad du allerede har gjort.' },
                    { lead: '3. Gode svar drukner i uendelige chatforløb:', text: 'En chat glemmer din have mellem to samtaler, og guldkornene forsvinder i lange tråde. Trädgård samler planter, guides, frostkalender og dit eget havehold ét roligt sted, der husker fra sæson til sæson.' },
                    { lead: 'Endnu bedre sammen:', text: 'Vil du gerne bruge din egen foretrukne AI (fx ChatGPT eller Claude), kan du altid koble den direkte på din have i Trädgård via MCP — helt gratis.' },
                  ],
                },
                {
                  q: 'Skal jeg selv sætte noget teknisk op for at få Haveholdet?',
                  a: [
                    'Nej. Enhver haveejer fortjener et hold, der kender haven — uden teknisk bøvl.',
                    'Som Gartner sidder hele Haveholdet klar direkte i Trädgård fra første dag, helt uden opsætning. Vil du derudover koble din egen eksterne AI (fx ChatGPT eller Claude) på dine havedata via MCP, er døren åben for det.',
                  ],
                },
              ],
            },
            {
              heading: 'Kom godt i gang & billeder',
              items: [
                {
                  q: 'Kan jeg bruge kameraet til at tage billeder af planter og importere dem?',
                  a: [
                    'Planteopslag er i dag allerede indbygget i de fleste telefoner — på iPhone kan du fx bare trykke på info-knappen i Fotos-appen på et billede af en plante og straks få navnet.',
                    { lead: 'Upload billeder som Gartner:', text: 'Med et Gartner-medlemskab kan du også uploade billeder direkte til dit havehold i Trädgård og få hjælp til at identificere planter, opdage sygdomme og få dem lagt ind i din have.' },
                    { lead: 'Tag billeder direkte fra telefonen:', text: 'Brug kameraet til at knytte billeder til dine planter, sorter, bede, buketter og høst. De ca. 10 billeder, der følger med i Aspirant, kan bruges til alle billedfunktionerne — så du kan prøve det hele af i ro og mag.' },
                    { lead: 'Tilføj fra et foto via din egen AI eller importér en liste:', text: 'Du kan også koble din egen AI (fx ChatGPT eller Claude) på via MCP og smide billeder, frøposer eller kvitteringer ind — eller importere en planteliste fra Noter eller Excel på få sekunder.' },
                  ],
                },
                {
                  q: 'Skal jeg taste hele min have ind på dag ét?',
                  a: [
                    'Nej. Start med fem planter — eller importér en liste, du allerede har — så får du med det samme klimatilpassede plantekort, kalender og månedens gøremål.',
                    'Bede, layouts, personlige noter, billeder og deling er helt frivillige og klar, når du har lyst.',
                  ],
                },
              ],
            },
            {
              heading: 'Fællesskab & baggrund',
              items: [
                {
                  q: 'Hvad er The Society of Great Gardens?',
                  a: [
                    'The Society of Great Gardens er selskabet bag Trädgård — skabt ud fra et enkelt ønske om en verden med flere og bedre haver.',
                    'Her deler vi vores manifest, tankerne bag projektet og historien om menneskene bag.',
                  ],
                  link: { label: 'Læs om The Society of Great Gardens →', href: '/society' },
                },
                {
                  q: 'Er det her endnu et socialt netværk eller Instagram for haver?',
                  a: [
                    'Nej. Trädgård har intet offentligt feed og ingen algoritme.',
                    'Tænk på det som en privat chatgruppe for din have — bare meget bedre. Du deler billeder, kommentarer, buketter og tips i en lille cirkel af rigtige havevenner og familie, hvor hver plante, sort og beddetalje automatisk følger med.',
                  ],
                },
                {
                  q: 'Hvorfor hedder det Trädgård?',
                  a: [
                    'Holdet bag er halvt dansk og halvt svensk. Vi synes, at Trädgård lyder godt på begge sprog, har en varm nordisk klang — og rejser godt ud i verden.',
                  ],
                },
                {
                  q: 'Kommer der flere lande og klimazoner?',
                  a: [
                    'Ja. Vi starter i Danmark og Sverige, men udvider løbende til mange flere lande, regioner og klimazoner.',
                  ],
                },
                {
                  q: 'Hvor mange planter findes der i kataloget?',
                  a: [
                    'I princippet uendeligt mange. Vi har allerede skrevet udførlige kalendere og guides til langt de fleste almindelige planter i Danmark og Sverige — og mangler der én, skriver du den bare ind, så tilføjer vi den hurtigst muligt.',
                  ],
                },
              ],
            },
          ],
        },
      },
    },
  ],
};
