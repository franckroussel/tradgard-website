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
            { img: deco(img.avLush), badge: 'Gartner', name: 'Mette', place: 'Haven i Gudhjem' },
            { img: deco(img.avFreckledCarrot), badge: 'Aspirant', name: 'Jonas', place: 'Kolonihaven' },
            { img: deco(img.avHarvestSelfie), badge: 'Gartner', name: 'Ane & Per', place: 'Frugtparken' },
            { img: deco(img.avElderly), badge: 'Aspirant', name: 'Lis', place: 'Altanen' },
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
    {
      type: 'S2', code: 'D1',
      slots: {
        eyebrow: 'Havecirkler',
        h2: 'Haveglæden bliver endnu større, når du deler den med dem, der betyder noget',
        lead: 'Vis hvad der voksede godt, byt ærlige erfaringer om sorter, og følg med hos venner og familie i en lille, privat kreds af mennesker, der faktisk interesserer sig.',
        items: [
          { lead: 'Del en plante eller et bed med ét tryk', text: 'Send en ven en planteprofil, din vurdering eller en bedplan uden at skrive en lang forklaring.' },
          { lead: 'Invitér din egen havecirkel', text: 'Del din planteliste med dine egne vurderinger og billeder. Så kan vennerne se, hvad der faktisk vokser hos dig, hvilke sorter du elsker — og hvad der er værd at prøve selv. De kan kommentere og like, og du får idéer tilbage.' },
          { text: 'Uhøjtidelig håneret for årets første tomat, højeste solsikke eller flotteste buket.' },
        ],
        check: false,
        line: 'Intet offentligt feed, ingen algoritme.',
        visual: { kind: 'device', device: 'none', tilt: true, img: { src: img.delFrugtparken, alt: 'En delt have i Trädgård: Frugtparken med journal, planteliste og kreds' } },
        background: 'sand',
      },
    },
    {
      type: 'S3', code: 'Havelegene',
      slots: {
        eyebrow: 'Havelegene',
        h2: 'Ret til at prale af den højeste solsikke.',
        lead: 'Start en sæsonkonkurrence på sekunder. Billeder, stilling og drillerier — med rigtige planter i rigtige haver.',
        paintings: [deco(img.bgSolsikke)],
        card: {
          kind: 'game',
          img: deco(img.pSolsikke),
          title: 'Havelegene',
          name: 'Højeste solsikke',
          meta: 'Familien · 4 deltagere · afgøres i september',
          standingsLabel: 'Stillingen',
          standings: [['Morfar', '2,84 m'], ['Dig', '2,61 m'], ['Ella, 9 år', '1,95 m']],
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
          { text: 'Hvem ser den første vintergæk blomstre?', img: deco(img.pVintergaek) },
          { text: 'Flest dage fra første til sidste agurk.', img: deco(img.pAgurk) },
          { text: 'Hvem høster det første jordbær?', img: deco(img.jordbaer) },
          { text: 'Hvem høster den første modne tomat?', img: deco(img.pTomat) },
          { text: 'Flest forskellige “første” noteret i perioden.', img: deco(img.apr) },
          { text: 'Hvem har den højeste solsikke?', img: deco(img.pSolsikke) },
        ],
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
        visual: { kind: 'photo', img: { src: img.tomatH4, alt: 'Malede tomater i mange sorter og farver på planten' } },
        flip: true,
      },
    },
  ],
};
