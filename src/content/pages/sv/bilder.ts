/** /sv/bilder · Bilder (Swedish). */
import type { Page } from '../../sections';
import { getSite, ROUTES } from '../../i18n';
import { img, deco } from '../../media';

const siteSv = getSite('sv');

export const page: Page = {
  title: 'Bilder',
  sections: [
    {
      type: 'S1', code: 'B1',
      slots: {
        theme: 'paper',
        eyebrow: 'Bilder',
        h1: 'Trädgårdar och bilder har hört ihop i århundraden',
        lead: 'Från målningar till landskapsfotografi har trädgården alltid varit ett vackert motiv. Bilder gör odlingsglädjen större för dig själv — och när de automatiskt kopplas till växt, rabatt och datum blir de lätta att hitta tillbaka till.',
        cta: siteSv.cta,
        visual: { kind: 'collage', img: deco(img.b1Collage) },
      },
    },
    { type: 'S9', code: 'B1-break', slots: { theme: 'sand', statement: 'Slut på att scrolla genom 4 812 bilder för att hitta dahliarabatten.' } },
    {
      type: 'S2', code: 'B1-billeder',
      slots: {
        eyebrow: 'Bilder',
        h2: 'Dina favoritbilder hittar hem.',
        lead: 'Kopplade till växten, rabatten och datumet.',
        visual: {
          kind: 'polaroids',
          layout: 'ropes',
          items: [
            { img: deco(img.fpBuketSofia), caption: 'Bukett, aug' },
            { img: deco(img.fpHostJordbaer), caption: 'Skörd · jordgubbar' },
            { img: deco(img.fpRanunkel), caption: 'Ranunkel' },
            { img: deco(img.fpDahliabedet), caption: 'Dahliarabatten' },
            { img: deco(img.fpFloks), caption: 'Sommarflox' },
            { img: deco(img.fpLavendelbedet), caption: 'Lavendelrabatten' },
            { img: deco(img.fpQueenOfSweden), caption: 'Queen of Sweden' },
            { img: deco(img.fpCosmosbed), caption: 'Rosenskärarabatten' },
          ],
        },
        backdrop: { img: deco(img.bgFloks), style: 'full' },
      },
    },
    {
      type: 'S2', code: 'B1-buketter',
      slots: {
        eyebrow: 'Buketter',
        h2: 'Buketterna lever vidare i åratal.',
        lead: 'Sätt växtlistan på bilden. Så vet du vad du ska så igen.',
        visual: {
          kind: 'bouquet',
          photo: { src: img.fpBuketBord, alt: 'Foto av en sommarbukett på bordet med dahlior, zinnia och sommarblommor från trädgården' },
          title: 'I buketten',
          items: [
            { img: deco(img.tZinnia), label: 'Zinnia' },
            { img: deco(img.cDahlia), label: 'Dahlia' },
            { img: deco(img.fSommerfloks), label: 'Sommarflox' },
            { img: deco(img.tCosmos), label: 'Rosenskära' },
          ],
        },
        flip: true,
        backdrop: { img: deco(img.bgPaeon), style: 'full', mirror: true },
      },
    },
    {
      type: 'S2', code: 'B1-host',
      slots: {
        eyebrow: 'Skörd',
        h2: 'Skörden är rolig om och om igen.',
        lead: 'När du plockar den — och när du hittar bilden igen ett halvår senare.',
        visual: {
          kind: 'polaroids',
          layout: 'scatter',
          items: [
            { img: deco(img.fpHostGulerod), caption: 'Juli · morötter' },
            { img: deco(img.fpHostTomat), caption: 'Aug · tomatskörd' },
            { img: deco(img.fpHostAgurk), caption: 'Juli · gurkskörd' },
          ],
          note: '… och lika roligt att hitta igen i januari.',
        },
        backdrop: { img: deco(img.bgGraeskar), style: 'full' },
      },
    },
    {
      type: 'S2', code: 'B1-aar',
      slots: {
        eyebrow: 'År för år',
        h2: 'Samma plats. År 1, 3 och 5.',
        lead: 'Se rabatten växa till sig — sida vid sida.',
        visual: {
          kind: 'years',
          labels: ['År 1', 'År 3', 'År 5'],
          imgs: [
            { src: img.fpAar1, alt: 'Trädgården år 1' },
            { src: img.fpAar3, alt: 'Trädgården år 3' },
            { src: img.fpAar5, alt: 'Trädgården år 5' },
          ],
        },
        flip: true,
        backdrop: { img: deco(img.bgRoser), style: 'full', mirror: true },
      },
    },
    {
      type: 'S4', code: 'B1-share',
      slots: {
        h2: 'Bilder är roliga att dela med vänner och familj.',
        visual: {
          kind: 'people',
          style: 'tilted',
          items: [
            { img: deco(img.avLush), name: 'Mats' },
            { img: deco(img.avFreckledCarrot), name: 'Ella' },
            { img: deco(img.avElderly), name: 'Greta' },
            { img: deco(img.avHarvestSelfie), name: 'Björn' },
          ],
        },
        points: [
          { lead: 'Se dina rabatter mogna över åren', text: 'Jämför sex månader med fyra år sida vid sida och följ utvecklingen i dina rabatter över tid.' },
          { lead: 'Räddade ur kamerarullen', text: 'Tryck på en växt eller en rabatt och se hela dess bildhistoria. Slut på att scrolla genom tiotusen mobilbilder.' },
          { lead: 'Spara buketter med sin exakta växtlista', text: 'Tagga sorterna i din favoritbukett från snittblomsrabatten så att du kan återskapa den nästa sommar.' },
          { lead: 'Visa din trädgård för ditt trädgårdsteam', text: 'Dela en bild med ditt team för att identifiera en okänd växt, upptäcka en sjukdom tidigt eller fråga vad du ska göra — med hela din trädgård som bakgrund.' },
        ],
        columns: 4,
        link: { label: 'Se hur delning fungerar →', href: ROUTES.sv.sharing },
        background: 'mint',
      },
    },
  ],
};
