/** /sv/delning · Delning (Swedish). */
import type { Page } from '../../sections';
import { ROUTES } from '../../i18n';
import { img, deco } from '../../media';

export const page: Page = {
  title: 'Delning',
  sections: [
    {
      type: 'S4', code: 'D2',
      slots: {
        first: true,
        eyebrow: 'Trädgårdscirklar',
        h2: 'Trädgårdsglädjen blir större när du delar den.',
        lead: 'Visa vad som växte, byt ärliga erfarenheter om sorter och följ med hos vänner och familj. En liten, privat krets. Ingen algoritm.',
        visual: {
          kind: 'people',
          style: 'cards',
          items: [
            { img: deco(img.avMetteLavendel), name: 'Maja', place: 'Trädgården på Österlen' },
            { img: deco(img.avJonasArtiskok), name: 'Jonas', place: 'Kolonilotten' },
            { img: deco(img.avHarvestSelfie), name: 'Anna & Per', place: 'Fruktparken' },
            { img: deco(img.avElderly), name: 'Lis', place: 'Balkongen' },
          ],
        },
        points: [
          { lead: 'Dela med ett tryck', text: 'Skicka en växt, ditt betyg eller en rabattplan — utan en lång förklaring.' },
          { lead: 'Din egen trädgårdscirkel', text: 'Vänner går på upptäcktsfärd bland dina växter, rabatter och bilder. Inget offentligt flöde.' },
          { lead: 'Vänliga tävlingar', text: 'Äran för årets första tomat, högsta solros eller finaste bukett.' },
        ],
        columns: 3,
        background: 'mint',
      },
    },
    { type: 'S9', code: 'D2-break', slots: { theme: 'forest', statement: 'Dela trädgården med de fem som faktiskt bryr sig.' } },
    {
      type: 'S2', code: 'D1',
      slots: {
        eyebrow: 'Mikrodelning',
        h2: 'Dela din trädgård med din egen lilla krets',
        items: [
          { lead: 'Växtlista, favoriter & önskelista', text: 'Visa vilka sorter som lyckades, dina egna betyg och vad du drömmer om till nästa år.' },
          { lead: 'Trädgårdsdagbok med bilder & växtdetaljer', text: 'Dela små ögonblick från rabatterna — automatiskt kopplade till växten och datumet.' },
          { lead: 'Kommentarer & ärligt bollplank', text: 'Byt tips, fröer och erfarenheter direkt på varandras inlägg och växter.' },
          { lead: 'En liten, förtrolig krets', text: 'Dela din trädgård med de vänner och familjemedlemmar som du ser fram emot att visa den för.' },
        ],
        line: 'Inget offentligt flöde. Ingen algoritm.',
        visual: {
          kind: 'device',
          device: 'tablet',
          bleed: true,
          img: { src: img.delFrugtparkenKreds, alt: 'Delad trädgård i Trädgård med växtlista, dagbok och krets' },
          overlay: { src: img.delDahliaFeed, alt: 'Delat dagboksinlägg om dahlia med bild, text och kommentarsfält' },
        },
        motion: 'rise',
        background: 'sand',
      },
    },
    {
      type: 'S2', code: 'D3',
      slots: {
        eyebrow: 'Dela det som fungerade',
        h2: 'Vilka tomater gillade du i år?',
        lead: 'Dela en bukett med växtlistan bakom den, eller dina sorter med betyg och bilder. Då ser vännerna precis vad som fungerade — och du ser vad de planerar till nästa år.',
        items: [
          { text: 'Buketter med växtlistan. Alla ser vad som är i — och kan hitta sorterna själva.' },
          { text: 'Sorter med ditt betyg. Stjärnor, anteckningar och egna bilder för varje sort.' },
          { text: 'Nästa års planer. Byt önskelistor, fröer och idéer i din trädgårdscirkel.' },
        ],
        visual: { kind: 'device', device: 'tablet', tilt: true, img: { src: img.delTomatVarieties, alt: 'Tomatkort i Trädgård med tomatsorter, anteckningar och betyg' } },
        flip: true,
      },
    },
    {
      type: 'S3', code: 'Havelegene',
      slots: {
        eyebrow: 'Trädgårdsleken',
        h2: 'Skapa roliga, privata tävlingar',
        lead: 'Rätt att skryta om den högsta solrosen. Starta en säsongstävling på sekunder — bilder, ställning och gliringar med riktiga växter i riktiga trädgårdar.',
        paintings: [deco(img.heroSolsikke)],
        card: {
          kind: 'game',
          img: deco(img.pSolsikke),
          title: 'Trädgårdsleken',
          name: 'Högsta solrosen',
          meta: 'Familjen · 4 deltagare · avgörs i september',
          standingsLabel: 'Ställningen',
          standings: [['Ella, 9 år', '2,84 m'], ['Morfar', '2,61 m'], ['Du', '1,95 m']],
          note: 'Namn och mått är exempel.',
        },
      },
    },
    {
      type: 'S7', code: 'Dyst',
      slots: {
        variant: 'pictures',
        h2: 'Vad ska ni tävla om?',
        cards: [
          { text: 'Vem ser den första snödroppen blomma?', img: deco(img.heroVintergaek) },
          { text: 'Flest dagar från första till sista gurka.', img: deco(img.panAgurk) },
          { text: 'Vem skördar den första jordgubben?', img: deco(img.heroJordbaer) },
          { text: 'Vem skördar den första mogna tomaten?', img: deco(img.heroTomat) },
          { text: 'Flest olika “första” noterade under perioden.', img: deco(img.panKosmos) },
          { text: 'Vem har den högsta solrosen?', img: deco(img.heroSolsikke) },
        ],
        link: { label: 'För vem är Trädgård gjord? →', href: ROUTES.sv.who },
      },
    },
  ],
};
