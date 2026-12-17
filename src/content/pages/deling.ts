/**
 * /deling · Deling. Copy word for word from docs/copy.md § 4.
 * The competition card's name, meta and standings are visual annotation from the
 * V4 canvas ("Navne og mål er eksempler"), not V5 copy.
 */
import type { Page } from '../sections';
import { img, deco } from '../media';

export const page: Page = {
  title: 'Deling',
  sections: [
    {
      type: 'S4', code: 'D2',
      slots: {
        first: true,
        eyebrow: 'Havecirkler',
        h2: 'Haveglæden bliver større, når du deler den.',
        lead: 'Vis hvad der voksede, byt ærlige erfaringer om sorter, og følg med hos venner og familie. En lille, privat kreds. Ingen algoritme.',
        // Round 2: member cards as on the V4 canvas (names and places are examples from the canvas)
        visual: {
          kind: 'people',
          style: 'cards',
          items: [
            { img: deco(img.avMetteLavendel), name: 'Mette', place: 'Haven i Gudhjem' },
            { img: deco(img.avJonasArtiskok), name: 'Jonas', place: 'Kolonihaven' },
            { img: deco(img.avHarvestSelfie), name: 'Ane & Per', place: 'Frugtparken' },
            { img: deco(img.avElderly), name: 'Lis', place: 'Altanen' },
          ],
        },
        points: [
          { lead: 'Del med ét tryk', text: 'Send en plante, din vurdering eller en bedplan — uden en lang forklaring.' },
          { lead: 'Din egen havecirkel', text: 'Venner går på opdagelse i dine planter, bede og billeder. Intet offentligt feed.' },
          { lead: 'Venskabelige konkurrencer', text: 'Håneret for årets første tomat, højeste solsikke eller flotteste buket.' },
        ],
        columns: 3,
        background: 'mint',
      },
    },
    { type: 'S9', code: 'D2-break', slots: { theme: 'forest', statement: 'Del haven med de fem, der faktisk interesserer sig.' } },
    {
      type: 'S2', code: 'D1',
      slots: {
        eyebrow: 'Mikrodeling',
        h2: 'Del din have med din egen lille kreds',
        items: [
          { lead: 'Planteliste, favoritter & ønskeliste', text: 'Vis hvilke sorter der lykkedes, dine egne vurderinger og hvad du drømmer om næste år.' },
          { lead: 'Havejournal med billeder & plantedetaljer', text: 'Del små øjeblikke fra bedene — automatisk koblet til planten og datoen.' },
          { lead: 'Kommentarer & ærlig sparring', text: 'Byt tips, frø og erfaringer direkte på hinandens opslag og planter.' },
          { lead: 'En lille, fortrolig kreds', text: 'Del din have med de venner og familiemedlemmer, du glæder dig til at vise den frem for.' },
        ],
        line: 'Intet offentligt feed. Ingen algoritme.',
        visual: {
          kind: 'device',
          device: 'tablet',
          bleed: true,
          img: { src: img.delFrugtparkenKreds, alt: 'Frugtparken delt i Trädgård med planteliste, journal og kreds' },
          overlay: { src: img.delDahliaFeed, alt: 'Delt journalopslag om dahlia fra Højbed Blomster med billede, tekst og kommentarfelt' },
        },
        motion: 'rise',
        background: 'sand',
      },
    },
    {
      type: 'S2', code: 'D3',
      slots: {
        eyebrow: 'Del det, der virkede',
        h2: 'Hvilke tomater kunne du lide i år?',
        lead: 'Del en buket med plantelisten bag den, eller dine sorter med vurderinger og billeder. Så ser vennerne præcis, hvad der virkede — og du ser, hvad de planlægger til næste år.',
        items: [
          { text: 'Buketter med plantelisten. Alle kan se, hvad der er i — og finde sorterne selv.' },
          { text: 'Sorter med din vurdering. Stjerner, noter og egne billeder for hver sort.' },
          { text: 'Næste års planer. Byt ønskelister, frø og idéer i din havecirkel.' },
        ],
        visual: { kind: 'device', device: 'tablet', tilt: true, img: { src: img.delTomatVarieties, alt: 'Tomatkort i Trädgård med dine tomatsorter, noter og vurderinger' } },
        flip: true,
      },
    },
    {
      type: 'S3', code: 'Havelegene',
      slots: {
        eyebrow: 'Havelegene',
        h2: 'Skab sjove, private konkurrencer',
        lead: 'Ret til at prale af den højeste solsikke. Start en sæsonkonkurrence på sekunder — billeder, stilling og drillerier med rigtige planter i rigtige haver.',
        paintings: [deco(img.heroSolsikke)],
        card: {
          kind: 'game',
          img: deco(img.pSolsikke),
          title: 'Havelegene',
          name: 'Højeste solsikke',
          meta: 'Familien · 4 deltagere · afgøres i september',
          standingsLabel: 'Stillingen',
          standings: [['Ella, 9 år', '2,84 m'], ['Morfar', '2,61 m'], ['Dig', '1,95 m']],
          note: 'Navne og mål er eksempler.',
        },
      },
    },
    {
      type: 'S7', code: 'Dyst',
      slots: {
        variant: 'pictures',
        h2: 'Hvad skal I dyste om?',
        cards: [
          { text: 'Hvem ser den første vintergæk blomstre?', img: deco(img.heroVintergaek) },
          { text: 'Flest dage fra første til sidste agurk.', img: deco(img.panAgurk) },
          { text: 'Hvem høster det første jordbær?', img: deco(img.heroJordbaer) },
          { text: 'Hvem høster den første modne tomat?', img: deco(img.heroTomat) },
          { text: 'Flest forskellige “første” noteret i perioden.', img: deco(img.panKosmos) },
          { text: 'Hvem har den højeste solsikke?', img: deco(img.heroSolsikke) },
        ],
        link: { label: 'Hvem er Trädgård lavet til? →', href: '/hvem' },
      },
    },
  ],
};
