/** /sv/pris · Specifikationer & pris (Swedish). */
import type { Page } from '../../sections';
import { getSite } from '../../i18n';
import { crestSv } from '../../media';

const siteSv = getSite('sv');
const Y = true;
const N = false;

export const page: Page = {
  title: 'Specifikationer & pris',
  sections: [
    {
      type: 'S7', code: 'P1',
      slots: {
        first: true,
        h2: 'Trädgård är gratis. Helt utan bindningstid.',
        lead: 'Aspirant ger dig allt som de flesta trädgårdsägare behöver. Vill du också använda Trädgård som din trädgårds minne med ett helt trädgårdsteam till hands kostar det en liten årsavgift.',
        crest: crestSv,
        cards: [],
        membership: [
          {
            name: 'Aspirant',
            badge: 'Redo i dag · Gratis för alla',
            featured: true,
            price: 'Gratis',
            per: 'Räcker för de flesta',
            look: 'paper',
            bullets: [
              'Full växtlista, sorter & önskelista',
              'Växtkort & svenska guider för din odlingszon',
              'Frostförankrad odlingskalender & månadens uppgifter',
              'Dina rabatter, jord, ljus & aktiv rabattlayout',
              'Privata trädgårdscirklar & Trädgårdsleken',
            ],
            cta: siteSv.cta,
          },
          {
            name: 'Odlare',
            badge: 'Beta · Endast inbjudan',
            price: '199 kr/år',
            per: 'Entusiasten',
            look: 'mint',
            crest: true,
            text: 'För entusiasten som vill ha mer. Få Trädgårdsteamet — ditt eget team som känner din trädgård, möts i säsongens Trädgårdsråd och ritar rabattlayouter — plus hela din trädgårds minne: anteckningar, 10 000 bilder, historik år för år och medlemsvapen.',
            ctaNote: 'Gratis användare kan ansöka direkt i appen.',
          },
          {
            name: 'Trädgårdsmästare',
            badge: 'Kommer 2027',
            price: '499 kr/år',
            per: 'Mästaren',
            look: 'forest',
            crest: true,
            text: 'Allt i Odlare — plus den visuella verkstaden för din trädgård: bildskapande, 3D-skisser av dina rabatter, illustrerade porträtt, din personliga årssammanfattning (Ditt trädgårdsår) och senare levande video från trädgården.',
          },
        ],
        fine: 'Alla priser är per år inkl. moms. Inget betalkort krävs vid registrering. Full export och nedladdning av all din trädgårdsdata när som helst, helt gratis — på alla nivåer.',
      },
    },
    {
      type: 'S4', code: 'P2',
      slots: {
        eyebrow: 'Specifikationer',
        h2: 'Allt som ingår.',
        visual: {
          kind: 'table',
          columns: ['Aspirant', 'Odlare', 'Trädgårdsmästare'],
          groups: [
            {
              heading: 'Din trädgård',
              rows: [
                { label: 'Personlig växtlista, sorter, betyg & önskelista', cells: [Y, Y, Y] },
                { label: 'Stor nordisk växtkatalog (saknas en? Skriv in den så lägger vi till den)', cells: [Y, Y, Y] },
                { label: 'Klimatanpassade växtkort & guider på svenska', cells: [Y, Y, Y] },
                { label: 'Klimat- och frostförankrad odlingskalender & månadens uppgifter', cells: [Y, Y, Y] },
                { label: 'Zoner, rabatter, jord, ljus & aktiv rabattlayout', cells: [Y, Y, Y] },
              ],
            },
            {
              heading: 'Delning & trädgårdscirklar',
              rows: [
                { label: 'Trygga trädgårdscirklar & växtdelning med familj, grannar & vänner', cells: [Y, Y, Y] },
                { label: 'Vänliga säsongstävlingar (Trädgårdsleken)', cells: [Y, Y, Y] },
              ],
            },
            {
              heading: 'Bilder',
              rows: [
                { label: 'Växt-, rabatt-, bukett- & skördebilder', cells: ['ca 10', 'Upp till 10 000', 'Upp till 10 000'] },
                { label: 'År-för-år bildjämförelser av dina rabatter', cells: [Y, Y, Y] },
                { label: 'Buketter sparade med exakt växtlista', cells: [Y, Y, Y] },
              ],
            },
            {
              heading: 'Anteckningar & historik',
              rows: [
                { label: 'Personliga anteckningar & trädgårdsdagbok kopplad till växt, rabatt & datum', cells: [N, Y, Y] },
                { label: 'Dina egna datum i kalendern & flerårig uppgiftshistorik', cells: [N, Y, Y] },
                { label: 'Arkiverade rabattplaner & rabattanteckningar år för år', cells: [N, Y, Y] },
              ],
            },
            {
              heading: 'Trädgårdsteamet',
              rows: [
                { label: 'Hela Trädgårdsteamet direkt i appen — alla känner din trädgård', cells: [N, Y, Y] },
                { label: 'Proaktiv hjälp, fredagsbriefingar & rådgivning utifrån ditt klimat', cells: [N, Y, Y] },
                { label: 'Säsongens Trädgårdsråd: teamet möts, diskuterar din trädgård & delar sina råd', cells: [N, Y, Y] },
                { label: 'Rabattlayouter föreslagna och ritade av ditt trädgårdsteam', cells: [N, Y, Y] },
                { label: 'Chatta med vem som helst i teamet om allt som rör din trädgård', cells: [N, Y, Y] },
                { label: 'Spara bra svar, guider & säsongsminne direkt på växten', cells: [N, Y, Y] },
                { label: 'Koppla din egen AI (öppen MCP-åtkomst)', cells: [Y, Y, Y] },
              ],
            },
            {
              heading: 'Den visuella verkstaden (kommer 2027)',
              rows: [
                { label: 'Bildskapande & 3D-skisser av dina rabatter', cells: [N, N, Y] },
                { label: 'Illustrerade trädgårds- och hushållsporträtt', cells: [N, N, Y] },
                { label: 'Din personliga årssammanfattning (Ditt trädgårdsår)', cells: [N, N, Y] },
                { label: 'Videovisualiseringar från trädgården (på väg)', cells: [N, N, Y] },
              ],
            },
            {
              heading: 'Medlemskap & dina data',
              rows: [
                { label: 'Medlem i The Society of Great Gardens', cells: [Y, Y, Y] },
                { label: 'Digitalt medlemsvapen & månadsbelöningar', cells: [N, Y, '✓ (Mästare)'] },
                { label: 'Full export & nedladdning av all din data när som helst', cells: [Y, Y, Y] },
              ],
            },
          ],
          note: 'Trädgårdsmästare kommer 2027.',
        },
      },
    },
    {
      type: 'S4', code: 'P3',
      slots: {
        eyebrow: 'Frågor & svar',
        h2: 'Det som de flesta frågar om.',
        background: 'sand',
        visual: {
          kind: 'faq',
          groups: [
            {
              heading: 'Pris, affärsmodell & data',
              items: [
                {
                  q: 'Behöver jag betala för att använda Trädgård?',
                  a: [
                    'Nej. Vår gratisnivå (Aspirant) rymmer en komplett trädgårdsapp med växtlista, klimatanpassade växtkort och guider, frostförankrad kalender, månadens uppgifter, rabatter och privata trädgårdscirklar — starkare än de flesta betalappar i sig själv.',
                    'Det är först när du vill ha mer personliga funktioner som Trädgårdsteamet, fleråriga anteckningar och plats för tusentals bilder som ett medlemskap kommer in i bilden.',
                  ],
                },
                {
                  q: 'Hur tjänar ni pengar?',
                  a: [
                    'Vi hoppas att många vill stötta Trädgård genom att bli betalande medlemmar (Odlare eller senare Trädgårdsmästare).',
                    'Samtidigt är Trädgård byggt av ett mycket litet team med låga omkostnader i en ny tid med starka verktyg. Det gör att vi kan bygga riktigt bra mjukvara utan att behöva ta in stora investeringar över många år — och utan att sälja annonser eller användardata.',
                  ],
                },
                {
                  q: 'Kan jag ta med mig all min data?',
                  a: [
                    'Ja. Du kan när som helst exportera och ladda ner all din trädgårdsdata — växter, sorter, rabatter, anteckningar, datum och bilder — helt gratis och utan krångel.',
                    'Säger du en dag upp ditt medlemskap raderas eller låses ingenting in. Vi vill vinna genom att leverera den bästa trädgårdsupplevelsen, inte genom att låsa in dina data.',
                  ],
                },
              ],
            },
            {
              heading: 'Trädgårdsteamet & AI',
              items: [
                {
                  q: 'Kan jag inte bara fråga ChatGPT eller Claude?',
                  a: [
                    'Det kan du absolut — och för en snabb enstaka fråga är de utmärkta. Problemet är att en vanlig AI-chatt inte känner din trädgård:',
                    { lead: '1. Det är utmattande att upprepa kontext:', text: 'Din exakta sort, jordtyp, eftermiddagsskugga och förra årets mjöldagg är redan tungt för en växt. Multiplicera med 20, 50 eller 200 växter och ingen orkar.' },
                    { lead: '2. Du kan inte ställa de bästa frågorna:', text: '“Vad ska jag göra i helgen?” eller “Har jag glömt något?” är svårt för en AI som inte vet vad du odlar, vilken odlingszon du bor i eller vad du redan har gjort.' },
                    { lead: '3. Bra svar försvinner i ändlösa chattar:', text: 'En chatt glömmer din trädgård mellan samtalen och guldkornen drunknar i långa trådar. Trädgård samlar växter, guider, frostkalender och ditt eget trädgårdsteam på en lugn plats som minns från säsong till säsong.' },
                    { lead: 'Ännu bättre tillsammans:', text: 'Vill du gärna använda din egen favorit-AI (t.ex. ChatGPT eller Claude) kan du alltid koppla den direkt till din trädgård i Trädgård via MCP — helt gratis.' },
                  ],
                },
                {
                  q: 'Behöver jag ställa in något tekniskt själv för att få Trädgårdsteamet?',
                  a: [
                    'Nej. Varje trädgårdsägare förtjänar ett team som känner trädgården — utan tekniskt krångel.',
                    'Som Odlare sitter hela Trädgårdsteamet redo direkt i Trädgård från dag ett, helt utan inställningar. Vill du dessutom koppla din egen externa AI (t.ex. ChatGPT eller Claude) till din trädgårdsdata via MCP är dörren öppen för det.',
                  ],
                },
              ],
            },
            {
              heading: 'Kom igång & bilder',
              items: [
                {
                  q: 'Kan jag använda kameran för att fota växter och importera dem?',
                  a: [
                    'Växtigenkänning finns i dag redan inbyggt i de flesta mobiler — på iPhone kan du t.ex. bara trycka på info-knappen i Bilder-appen på en växtbild och få namnet direkt.',
                    { lead: 'Ladda upp bilder som Odlare:', text: 'Med ett Odlare-medlemskap kan du även ladda upp bilder direkt till ditt trädgårdsteam i Trädgård och få hjälp att identifiera växter, upptäcka sjukdomar och lägga in dem i din trädgård.' },
                    { lead: 'Ta bilder direkt med mobilen:', text: 'Använd kameran för att koppla bilder till dina växter, sorter, rabatter, buketter och skörd. De ca 10 bilderna som ingår i Aspirant fungerar med alla bildfunktioner så att du kan testa allt i lugn och ro.' },
                    { lead: 'Lägg till från foto via din egen AI eller importera en lista:', text: 'Du kan också koppla din egen AI (t.ex. ChatGPT eller Claude) via MCP och slänga in bilder, fröpåsar eller kvitton — eller importera en växtlista från Anteckningar eller Excel på några sekunder.' },
                  ],
                },
                {
                  q: 'Behöver jag skriva in hela min trädgård dag ett?',
                  a: [
                    'Nej. Börja med fem växter — eller importera en lista du redan har — så får du genast klimatanpassade växtkort, kalender och månadens uppgifter.',
                    'Rabatter, layouter, personliga anteckningar, bilder och delning är helt frivilliga och redo när du har lust.',
                  ],
                },
              ],
            },
            {
              heading: 'Gemenskap & bakgrund',
              items: [
                {
                  q: 'Vad är The Society of Great Gardens?',
                  a: [
                    'The Society of Great Gardens är sällskapet bakom Trädgård — skapat ur en enkel önskan om en värld med fler och bättre trädgårdar.',
                    'Här delar vi vårt manifest, tankarna bakom projektet och historien om människorna bakom.',
                  ],
                  link: { label: 'Läs om The Society of Great Gardens →', href: '/society' },
                },
                {
                  q: 'Är det här ännu ett socialt nätverk eller Instagram för trädgårdar?',
                  a: [
                    'Nej. Trädgård har inget offentligt flöde och ingen algoritm.',
                    'Tänk på det som en privat chattgrupp för din trädgård — bara mycket bättre. Du delar bilder, kommentarer, buketter och tips i en liten cirkel av riktiga trädgårdsvänner och familj, där varje växt, sort och rabattdetalj automatiskt följer med.',
                  ],
                },
                {
                  q: 'Varför heter det Trädgård?',
                  a: [
                    'Teamet bakom är hälften danskt och hälften svenskt. Vi tycker att Trädgård låter fint på båda språken, har en varm nordisk klang — och reser bra ut i världen.',
                  ],
                },
                {
                  q: 'Kommer det fler länder och klimatzoner?',
                  a: [
                    'Ja. Vi startar i Danmark och Sverige, men utökar löpande till många fler länder, regioner och klimatzoner.',
                  ],
                },
                {
                  q: 'Hur många växter finns det i katalogen?',
                  a: [
                    'I princip oändligt många. Vi har redan skrivit utförliga kalendrar och guider för de allra flesta vanliga växter i Danmark och Sverige — och saknas det någon skriver du bara in den, så lägger vi till den så snart som möjligt.',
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
