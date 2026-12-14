/**
 * /patterns — every section type once, filled with real V5 copy from the section
 * it is used in (code in brackets). Copy is word for word from docs/copy.md.
 */
import type { PatternSection } from '../sections';
import { site } from '../site';

import heroPlanteliste from '../../assets/img/screens/hero-planteliste.webp';
import phoneTomat from '../../assets/img/screens/kal-phone-hero.webp';
import panAgurk from '../../assets/img/paintings/pan-agurk.webp';
import panRidderspore from '../../assets/img/paintings/pan-ridderspore.webp';
import panHortensia from '../../assets/img/paintings/pan-hortensia.webp';
import panKosmos from '../../assets/img/paintings/pan-kosmos.webp';
import grete from '../../assets/img/mentors/mentor-grete.webp';
import bjorn from '../../assets/img/mentors/mentor-bjorn.webp';
import holger from '../../assets/img/mentors/mentor-holger.webp';
import vera from '../../assets/img/mentors/mentor-vera.webp';
import ida from '../../assets/img/mentors/mentor-ida.webp';
import jan from '../../assets/img/months/jan.webp';
import feb from '../../assets/img/months/feb.webp';
import mar from '../../assets/img/months/mar.webp';
import apr from '../../assets/img/months/apr.webp';
import maj from '../../assets/img/months/maj.webp';
import jun from '../../assets/img/months/jun.webp';
import jul from '../../assets/img/months/jul.webp';
import aug from '../../assets/img/months/aug.webp';
import sep from '../../assets/img/months/sep.webp';
import okt from '../../assets/img/months/okt.webp';
import nov from '../../assets/img/months/nov.webp';
import dec from '../../assets/img/months/dec.webp';
import avNy from '../../assets/img/personas/av-ny.webp';
import avSeedling from '../../assets/img/personas/av-seedling.webp';
import avFamilie from '../../assets/img/personas/av-familie.webp';
import avFreckledCarrot from '../../assets/img/personas/av-freckled-carrot.webp';
import avElderly from '../../assets/img/personas/av-elderly.webp';
import avBasketGran from '../../assets/img/personas/av-basket-gran.webp';
import avNord from '../../assets/img/personas/av-nord.webp';
import avHarvestSelfie from '../../assets/img/personas/av-harvest-selfie.webp';
import avLush from '../../assets/img/personas/av-lush.webp';
import avFreckledWater from '../../assets/img/personas/av-freckled-water.webp';
import avHerbs from '../../assets/img/personas/av-herbs.webp';
import avBouquet from '../../assets/img/personas/av-bouquet.webp';
import tagKalender from '../../assets/img/tags/kalender.jpg';
import tagHavementor from '../../assets/img/tags/havementor.jpg';

const decorative = (src: ImageMetadata) => ({ src, alt: '' });

export const patterns: { title: string; sections: PatternSection[] } = {
  title: 'Mønstre',
  sections: [
    {
      type: 'S1', code: 'H1',
      slots: {
        h1: 'Din personlige havementor.',
        cta: site.cta,
        theme: 'mint',
        // TODO: Danish crest asset missing (spec 7: "Danish crest (SVG or 1024 px PNG)")
        visual: { src: heroPlanteliste, alt: 'Planteliste i Trädgård med et malet ahornblad øverst og 180 planter i haven' },
      },
    },
    {
      type: 'S5', code: 'H8',
      slots: {
        variant: 'index',
        background: 'mint',
        heading: 'Enhver gartner bør have en god mentor',
        line: 'Del din have med din foretrukne AI og skab den bedste havementor menneskeheden har set.',
        link: { label: 'Mød din havementor →', href: '/mentor' },
        tags: [
          { label: 'Grete', img: decorative(grete) },
          { label: 'Bjørn', img: decorative(bjorn) },
          { label: 'Holger', img: decorative(holger) },
          { label: 'Vera', img: decorative(vera) },
          { label: 'Ida', img: decorative(ida) },
        ],
      },
    },
    {
      type: 'S2', code: 'H5b',
      slots: {
        eyebrow: 'Havekalender',
        h2: 'Dine planters år. Tilpasset dit klima.',
        items: [
          { text: 'Dine lokale frostdatoer og aktiviteter' },
          { text: 'En simpel kalender for hver plante. Såning, plantning, beskæring, blomstring og høst.' },
          { text: 'Guides ét tryk væk. Tryk på en aktivitet, og få klar vejledning.' },
        ],
        visual: { src: phoneTomat, alt: 'Havekalenderen for tomat: såning, pasning, blomstring, høst og vinter lagt ud over året' },
        device: 'phone',
        motion: 'zoom',
      },
    },
    {
      type: 'S4', code: 'H5a',
      slots: {
        eyebrow: 'Havekalender',
        h2: 'Den ultimative kalender',
        months: [
          ['Jan', jan], ['Feb', feb], ['Mar', mar], ['Apr', apr], ['Maj', maj], ['Jun', jun],
          ['Jul', jul], ['Aug', aug], ['Sep', sep], ['Okt', okt], ['Nov', nov], ['Dec', dec],
        ].map(([label, src]) => ({ label: label as string, img: decorative(src as ImageMetadata) })),
        points: [
          { lead: 'Aktivitetsspor for hver plante', text: 'Såning, plantning, beskæring, blomstring og høst lagt klart ud over hele året.' },
          { lead: 'Forankret i dine lokale frostdatoer', text: 'Hvert vindue rykker sig efter dit virkelige klima. "Grav dahliaknoldene op" kommer før frosten, ikke bagefter.' },
          { lead: 'Skræddersyet til netop dine planter', text: 'Råd til de planter, du faktisk har — i stedet for dem, havecenteret gerne vil sælge dig.' },
          { lead: 'Dybdegående danske guides ét tryk væk', text: 'Tryk på en hvilken som helst aktivitet og få klar, lokalt tilpasset vejledning på dit eget sprog.' },
        ],
      },
    },
    {
      type: 'S3', code: 'H4',
      slots: {
        eyebrow: 'Plantekort',
        h2: 'En planteliste, der automatisk fyldes med relevant viden',
        lead: 'Pasning, jord, lys og plantetips skrevet til netop dine planter og sorter — tilpasset din klimazone og lokation.',
        items: [
          { lead: 'Beskrivelser & egenskaber', text: 'Sorter, højde, blomstringsvindue og hårdførhed på ét rent kort.' },
          { lead: 'Pasning & pleje', text: 'Jord, lys, vand, beskæring og overvintring for netop dine planter.' },
          { lead: 'Plantetips', text: 'Afstand, dybde, timing og typiske faldgruber — før spaden rammer jorden.' },
        ],
        paintings: [decorative(panAgurk), decorative(panRidderspore), decorative(panHortensia), decorative(panKosmos)],
      },
    },
    {
      type: 'S9', code: 'H7',
      slots: {
        theme: 'forest',
        circles: true,
        statement: 'Trädgård er gratis',
        line: 'Det, der før kostede mange timers research eller dyre og besværlige apps, er nu let og gratis. Planteliste, plantekort, klimabaseret kalender og månedens gøremål koster ingenting. For mange haveejere er det alt, hvad der skal til for at få langt mere ud af haven.',
        kicker: 'Men det er kun begyndelsen.',
      },
    },
    {
      type: 'S6', code: 'M5a',
      slots: {
        eyebrow: 'Stil de helt enkle spørgsmål',
        h2: 'Du behøver ikke forklare hele din have først.',
        questionLabel: 'Du spørger',
        question: '"Hvad skal jeg lave i haven i weekenden?"',
        answerLabel: 'Holger svarer',
        answer: 'Tre ting: Dine dahliaer i bed 2 skal op før frosten torsdag. Rosen ‘Desdemona’ har ikke fået regn i ni dage og trænger til en god vanding. Og tulipanløgene til forbedet ligger stadig i skuret — lørdag er perfekt til at få dem i jorden.',
        mentor: decorative(holger),
      },
    },
    {
      type: 'S6', code: 'M5c',
      slots: {
        eyebrow: 'Sparring og planlægning af dine bede',
        h2: 'Stil et enkelt spørgsmål — og få øje på det, du ikke selv så.',
        questionLabel: 'Du spørger',
        question: '"Min have er lidt kedelig. Hvad gør jeg?"',
        answerLabel: 'Vera svarer',
        answer: 'Din have topper i juli, men i foråret sker der ikke meget — især i forbedet. Gentagelse er det, der binder en have sammen — du har allerede storkenæb ‘Rozanne’ og lilla salvie, der trives ved terrassen. Gentager du dem langs forbedet og lægger tidlige botaniske tulipaner ind imellem, vågner bedet seks uger tidligere. Skal jeg lave en planteplan til efteråret og lægge den i din kalender?',
        mentor: decorative(vera),
        flip: true,
        background: 'sand',
      },
    },
    {
      type: 'S7', code: 'M6',
      slots: {
        eyebrow: 'Kom i gang',
        h2: 'Forbind din AI på to minutter',
        cards: [
          { number: '1', h3: 'Opret en Trädgård-konto', text: 'Også selvom den er helt tom — din havementor kan fylde din planteliste op for dig.' },
          { number: '2', h3: 'Forbind Trädgård i Claude eller ChatGPT', text: 'Åbn din AI, tilføj Trädgård, og godkend adgangen med ét klik.' },
          { number: '3', h3: 'Bare begynd at tale', text: 'Spørg "Hvad skal jeg lave i haven i weekenden?", eller smid billeder, kvitteringer og skitser ind for at bygge din planteliste på få minutter.' },
        ],
        cta: site.cta,
      },
    },
    {
      type: 'S8a', code: 'W1',
      slots: {
        h2: 'Til dig med fem planter — og til dig med tre hundrede.',
        lead: 'Uanset hvor meget erfaring eller tid du har, tilpasser Trädgård sig din have.',
        more: 'Læs mere ↓',
        personas: [
          { name: 'Den nye haveejer', line: 'Kom godt gennem din første sæson uden at drukne i råd.', img: decorative(avNy), alt: decorative(avSeedling), href: '#ny' },
          { name: 'Den travle familiehave', line: 'Brug tiden i haven i stedet for at planlægge den.', img: decorative(avFamilie), alt: decorative(avFreckledCarrot), href: '#familie' },
          { name: 'Den erfarne haveejer', line: 'Saml et livs haveerfaring ét sted, og giv den videre.', img: decorative(avElderly), alt: decorative(avBasketGran), href: '#erfaren' },
          { name: 'Havenørden', line: 'Hold styr på hundredvis af sorter, bede og forsøg.', img: decorative(avNord), alt: decorative(avHarvestSelfie), href: '#nord' },
          { name: 'Boligejeren der vil passe på sin ejendom', line: 'Haven er en stor del af dit hus. Gør vedligeholdelsen enkel.', img: decorative(avLush), alt: decorative(avFreckledWater), href: '#bolig' },
          { name: 'Lejlighedsejeren med altan', line: 'Et grønt rum på få kvadratmeter, der holder år efter år.', img: decorative(avHerbs), alt: decorative(avBouquet), href: '#altan' },
        ],
      },
    },
    {
      type: 'S8b', code: 'W2a',
      slots: {
        id: 'ny',
        quote: 'Vi købte huset for havens skyld. Ikke for et researchprojekt på 40 timer om ugen.',
        name: 'Den nye haveejer',
        subline: 'Kom godt gennem din første sæson uden at drukne i råd.',
        intro: 'Du er lige flyttet i hus med en rigtig have. Du vil gerne nyde at træde udenfor — ikke melde dig til et ekstra fuldtidsjob.',
        challengesHeading: 'Udfordringerne',
        challenges: [
          'Du kan slå en plante op med telefonen. Men hvor holder du styr på den — og hvad skal du gøre med den næste måned?',
          'Hvad er en klimazone — og gælder YouTube-videoen fra Sydengland i din baghave?',
          '60.000 planter på planteskolen. Hvad i alverden skal du købe?',
          'En flad græsplæne og en robotplæneklipper ser mistænkeligt fristende ud.',
        ],
        portrait: decorative(avNy),
      },
    },
    {
      type: 'S5', code: 'W2b',
      slots: {
        variant: 'grid',
        heading: 'Sådan hjælper Trädgård',
        sub: 'Den nye haveejer',
        tags: [
          { label: 'Kalender', line: 'Hver plante får sin egen årsplan.', img: decorative(tagKalender) },
          { label: 'Havementor', line: 'Spørg om alt — også på planteskolen.', img: decorative(tagHavementor) },
          { label: 'Klima', line: 'Guides og frost følger din placering.', img: decorative(panRidderspore) },
          { label: 'Gøremål', line: 'Kun det, der betyder noget nu.', img: decorative(panKosmos) },
        ],
      },
    },
    {
      type: 'S10', code: 'W8',
      slots: {
        h2: 'Kender du dig selv?',
        line: 'Start med din planteliste. Resten tilpasser sig dig.',
        cta: site.cta,
      },
    },
  ],
};
