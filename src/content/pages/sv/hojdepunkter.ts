/** /sv · Höjdpunkter (Swedish). */
import type { ImageMetadata } from 'astro';
import type { Page } from '../../sections';
import { img, deco, crestSv, months } from '../../media';
import { ROUTES } from '../../i18n';

const monthsSv = months.map((m, i) => ({
  ...m,
  label: ['Jan', 'Feb', 'Mar', 'Apr', 'Maj', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dec'][i]!,
}));

const teamTagsSv = [
  { label: 'Mentorn', img: deco(img.avatarMentoren), line: 'Din erfarna bollplank i vardagen' },
  { label: 'Arkitekten', img: deco(img.avatarArkitekten), line: 'Ritar rabattlayouter, former och kombinationer' },
  { label: 'Grottmänniskan', img: deco(img.avatarHulemanden), line: 'Korta, raka besked om vad som ska göras nu' },
  { label: 'Botanikern', img: deco(img.avatarBotanikeren), line: 'Nördig växtkunskap, sorter och säsongens uppgifter' },
];

export const page: Page = {
  title: 'Höjdpunkter',
  sections: [
    {
      type: 'S1', code: 'H1',
      slots: {
        theme: 'mint',
        crest: crestSv,
        h1: 'Vad ska jag göra i min trädgård i helgen?',
        h1Cycle: [
          'Vad ska jag göra i min trädgård i helgen?',
          'Ge mig några bra tips för just min trädgård.',
        ],
        backdrops: [deco(img.bgPaeon), deco(img.panRidderspore), deco(img.panHortensia), deco(img.bgRoser)],
      },
    },
    {
      type: 'S5', code: 'H1b',
      slots: {
        variant: 'index',
        heading: 'Trädgård hjälper alla odlare',
        center: true,
        mobileList: true,
        tags: [
          { label: 'Växtlista', img: deco(img.tagPlanteliste) },
          { label: 'Kalender', img: deco(img.tagKalender) },
          { label: 'Anteckningar', img: deco(img.tagNoter) },
          { label: 'Rabatter', img: deco(img.tagBede) },
          { label: 'Bilder', img: deco(img.tagBilleder) },
          { label: 'Trädgårdsteamet', img: deco(img.tagHavementor) },
          { label: 'Vänner', img: deco(img.tagVenner) },
        ],
      },
    },
    {
      type: 'S9', code: 'H9',
      slots: {
        theme: 'forest',
        statement: 'Skapa något vackert 2027',
        photo: { src: img.haveBaenk, alt: 'Akvarell av en trädgård med blommande äppelträd, tulpaner, odlingslådor och en person på en grön bänk' },
      },
    },
    {
      type: 'S2', code: 'H2',
      slots: {
        eyebrow: 'Grunden',
        h2: 'Börja med en enkel växtlista',
        items: [
          { text: 'Enkelt att hålla koll på dina växter och sorter' },
          { text: 'Personlig kalender för alla dina växter' },
          { text: 'Enkla guider, anpassade efter din odlingszon' },
          { text: 'Anteckningar, bilder och betyg — allt samlat på ett ställe' },
          { text: 'Lägg enkelt till växter genom att söka eller skriva en lista' },
        ],
        visual: { kind: 'device', device: 'tablet', tilt: true, img: { src: img.listePlanteliste, alt: 'Växtlistan i Trädgård med gurka, lönn och allium med sorter, antal och bilder' } },
        motion: 'rise',
      },
    },
    {
      type: 'S4', code: 'H3',
      slots: {
        eyebrow: 'Växtkatalogen',
        h2: 'Alla världens växter. Samlade på ett ställe.',
        lead: 'Växtkatalogen är nästintill oändlig, med innehåll skrivet på svenska',
        footnote: '* Saknas en växt, skriv bara in den så lägger vi till informationen.',
        visual: {
          kind: 'wall',
          rows: [
            [[img.tagPlanteliste, 'Dahlia'], [img.wSyren, 'Syren'], [img.pTomat, 'Tomat'], [img.wYuzu, 'Yuzu'], [img.pSolsikke, 'Solros'], [img.wStorkenaeb, 'Näva'], [img.pLavendel, 'Lavendel'], [img.jordbaer, 'Jordgubbe'], [img.pAgurk, 'Gurka'], [img.wAert, 'Ärt']],
            [[img.pBoegehaek, 'Bokhäck'], [img.wSyriskRose, 'Frilandshibiskus'], [img.pAubergine, 'Aubergine'], [img.wTulipan, 'Tulpan'], [img.pBasilikum, 'Basilika'], [img.wVedbend, 'Murgröna'], [img.tagBede, 'Ros'], [img.graeskar, 'Pumpa'], [img.wTimian, 'Timjan'], [img.tZinnia, 'Zinnia']],
            [[img.wAebletrae, 'Äppelträd'], [img.pkTomat, 'Tomat'], [img.tagBilleder, 'Aster'], [img.wViol, 'Viol'], [img.pkSyren, 'Syren'], [img.tCosmos, 'Rosenskära'], [img.pkAert, 'Ärt'], [img.wTomat, 'Tomat'], [img.pkTulipan, 'Tulpan'], [img.tagVenner, 'Lavendel']],
          ].map((row) => row.map(([src, label]) => ({ img: deco(src as ImageMetadata), label: label as string }))),
        },
      },
    },
    {
      type: 'S3', code: 'H4',
      slots: {
        eyebrow: 'Växtkort',
        h2: 'En växtlista som automatiskt fylls med kunskap',
        lead: 'Skötsel, jord, ljus och planteringstips skrivna för just dina växter och sorter — anpassade efter din odlingszon och plats.',
        items: [
          { lead: 'Beskrivningar & egenskaper', text: 'Sorter, höjd, blomningstid och härdighet på ett rent kort.' },
          { lead: 'Skötsel & vård', text: 'Jord, ljus, vatten, beskärning och övervintring för just dina växter.' },
          { lead: 'Planteringstips', text: 'Avstånd, djup, timing och vanliga fallgropar — innan spaden når jorden.' },
        ],
        paintings: [deco(img.panAgurk), deco(img.panRidderspore), deco(img.panHortensia)],
        card: {
          kind: 'screens',
          imgs: [
            { src: img.faktaSolsikke, alt: 'Växtkort för solros: sådd, skötsel, ljus, höjd och livscykel' },
          ],
        },
      },
    },
    {
      type: 'S4', code: 'H5a',
      slots: {
        eyebrow: 'Odlingskalender',
        h2: 'Den ultimata kalendern',
        months: monthsSv,
        numbered: true,
        points: [
          { text: 'Aktivitetsspår för varje växt' },
          { text: 'Förankrad i dina lokala frostdatum' },
          { text: 'Skräddarsydd efter just dina växter' },
          { text: 'Fördjupade svenska guider ett tryck bort' },
        ],
      },
    },
    {
      type: 'S2', code: 'H5b',
      slots: {
        eyebrow: 'Odlingskalender',
        h2: 'Dina växters år. Anpassat efter ditt klimat.',
        items: [
          { text: 'Dina lokala frostdatum och aktiviteter' },
          { text: 'En enkel kalender för varje växt.' },
          { text: 'Guider ett tryck bort.' },
        ],
        visual: { kind: 'device', device: 'phone', tilt: 'right', img: { src: img.phoneTomat, alt: 'Odlingskalendern för tomat: sådd, skötsel, blomning, skörd och vinter över hela året' } },
        motion: 'rise',
        background: 'paper',
        backdrop: { img: deco(img.bgDrivhus), style: 'panel' },
      },
    },
    {
      type: 'S4', code: 'H5c',
      slots: {
        eyebrow: 'Odlingskalender',
        h2: 'Alla aktiviteter samlade för varje växt',
        lead: 'Sådd, plantering, beskärning, blomning och skörd tydligt upplagt över hela året — med korta, relevanta guider för varje moment och månad.',
        visual: {
          kind: 'devices',
          main: { src: img.kalTomat, alt: 'Tomatens kalender på en surfplatta med alla aktiviteter över året' },
          side: [
            { src: img.kalTomatHost, alt: 'Guide för skörd av tomat' },
            { src: img.kalDahlia, alt: 'Guide för vattning av dahlia i maj och juni' },
          ],
        },
      },
    },
    {
      type: 'S3', code: 'H6a',
      slots: {
        h2: 'Du behöver inte kunna hela säsongen utantill.',
        paintings: [deco(img.panKosmos)],
        lineOnly: true,
      },
    },
    {
      type: 'S2', code: 'H6',
      slots: {
        eyebrow: 'Att göra',
        h2: 'Att-göra-listor som skriver sig själva.',
        lead: 'Precis för dina växter',
        items: [
          { lead: 'Månaden på ett ögonblick', text: 'Dina kalendrar samlas automatiskt till en skarp, överskådlig att-göra-lista.' },
          { lead: 'Tryck Klar, Senare eller Inte aktuellt', text: 'Håll koll på vad som är gjort, vad som kan vänta och vad som inte gäller dig — utan att skriva ett enda ord.' },
          { lead: 'Tydliga guider precis under ytan', text: 'Kort och snabbt på ytan, med det djupare varför och hur ett tryck bort när du vill.' },
        ],
        check: false,
        flip: true,
        backdrop: { img: deco(img.panHortensia), style: 'full' },
        visual: { kind: 'device', device: 'tablet', tilt: true, img: { src: img.todo, alt: 'Att göra för november med månadsöversikt och uppgifter som Skydda mot frost' } },
      },
    },
    {
      type: 'S9', code: 'H7',
      slots: {
        theme: 'forest',
        roundels: [deco(img.cDahlia), deco(img.cRose), deco(img.cKrokus), deco(img.cLavendel)],
        statement: 'Trädgård är gratis',
        line: 'Det som tidigare krävde många timmars research eller dyra och krångliga appar är nu enkelt och gratis. Växtlista, växtkort, klimatanpassad kalender och månadens uppgifter kostar ingenting. För många trädgårdsägare är det allt som behövs för att få ut mycket mer av trädgården.',
        kicker: 'Men det är bara början.',
      },
    },
    {
      type: 'S5', code: 'H8',
      slots: {
        variant: 'index',
        background: 'mint',
        heading: 'Öppna dörren till ett nytt trädgårdsteam',
        line: 'Med Trädgård kan alla nu få ett eget trädgårdsteam som känner din trädgård och guidar dig genom alla säsonger',
        link: { label: 'Möt ditt nya trädgårdsteam →', href: ROUTES.sv.mentor },
        tags: teamTagsSv,
        mobileList: true,
      },
    },
  ],
};
