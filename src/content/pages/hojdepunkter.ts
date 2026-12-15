/**
 * / · Højdepunkter. Copy word for word from docs/copy.md § 1.
 * Plant names on the H3 wall and the H4 plant cards are visual annotation from
 * the V4 canvas (not V5 copy); they are aria-hidden.
 */
import type { Page, PageSection } from '../sections';
import { img, deco, crest, months, mentorTags } from '../media';

export const page: Page = {
  title: 'Højdepunkter',
  sections: [
    {
      type: 'S1', code: 'H1',
      slots: {
        // Round 3 (Franck): no hero card. Large paintings behind the crest and the typed line,
        // crossfading to the next painting each time a new line is typed. The old H1 is saved below.
        theme: 'mint',
        crest,
        // Franck, 2026-12-15: the hero types questions you can ask your havementor
        h1: 'Hvad er de 3 vigtigste ting jeg skal gøre i min have i weekenden?',
        h1Cycle: ['Hvad er de 3 vigtigste ting jeg skal gøre i min have i weekenden?', 'Hvordan skal jeg indrette mit bed?', 'Noget jeg skal være opmærksom på de næste par uger?', 'Giv mig nogle gode råd der passer til mig.'],
        backdrops: [deco(img.bgPaeon), deco(img.panRidderspore), deco(img.panHortensia), deco(img.bgRoser)],
      },
    },
    {
      type: 'S5', code: 'H1b',
      slots: {
        variant: 'index',
        tags: [
          { label: 'Planteliste', img: deco(img.tagPlanteliste), detail: 'Ét samlet overblik over alle dine planter og sorter — med billeder, kalender og pasning.' },
          { label: 'Kalender', img: deco(img.tagKalender), detail: 'Såning, plantning, beskæring, blomstring og høst tilpasset dine lokale frostdatoer.' },
          { label: 'Noter', img: deco(img.tagNoter), detail: 'Gem korte observationer med foto og dato på den enkelte plante og find dem altid igen.' },
          { label: 'Bede', img: deco(img.tagBede), detail: 'Tegn dine bede med mål og solforhold, og se hvilke planter der står hvor.' },
          { label: 'Billeder', img: deco(img.tagBilleder), detail: 'Dine havebilleder knyttet direkte til plante, bed og dato — slut med at scrolle kamerarullen.' },
          { label: 'Mentor', img: deco(img.tagHavementor), detail: 'Forbind din foretrukne AI til din have og få konkrete svar ud fra dine egne planter.' },
          { label: 'Venner', img: deco(img.tagVenner), detail: 'Del din have, dine billeder og små sæsonkonkurrencer i en lille, privat kreds.' },
        ],
      },
    },
    {
      type: 'S9', code: 'H9',
      slots: {
        theme: 'forest',
        // Franck, round 2: new quote. Round 3: moved up to follow the hero
        statement: 'Skab noget smukt.',
        photo: { src: img.haveSolnedgang, alt: 'Malet have i solnedgang med terrasse, lavendelbede og et gult hus' },
      },
    },
    {
      type: 'S2', code: 'H2',
      slots: {
        eyebrow: 'Fundamentet',
        h2: 'Det hele starter med en god planteliste.',
        lead: 'Ét samlet overblik: Fra fem planter på altanen til tre hundrede stauder — når listen er inde, klarer Trädgård resten.',
        items: [
          { text: 'Enkelt at holde styr på planter og sorter' },
          { text: 'Kalender for alle planter' },
          { text: 'Simple vejledninger, tilpasset din klimazone' },
          { text: 'Noter, billeder og ratings. Alt er samlet og tilgængeligt' },
          { text: 'Tilføj nemt ved at søge, skrive en liste eller lade din agent udfylde den' },
        ],
        visual: { kind: 'device', device: 'tablet', bleed: true, img: { src: img.listePlanteliste, alt: 'Plantelisten i Trädgård: agurk, ahorn og prydløg med sorter, antal og billeder' } },
        motion: 'zoom',
      },
    },
    {
      type: 'S4', code: 'H3',
      slots: {
        eyebrow: 'Plantekataloget',
        h2: 'Alle verdens planter. Samlet et sted.',
        lead: 'Kataloget er enormt — stort set alle verdens planter og sorter*, med billeder og pasning på dansk.',
        footnote: '* Mangler en plante, så skriv den ind, og information vil blive tilføjet.',
        visual: {
          kind: 'wall',
          rows: [
            // Round 3: 10 different paintings per row, so a row never runs out while it slides.
            [[img.tagPlanteliste, 'Dahlia'], [img.wSyren, 'Syren'], [img.pTomat, 'Tomat'], [img.wYuzu, 'Yuzu'], [img.pSolsikke, 'Solsikke'], [img.wStorkenaeb, 'Storkenæb'], [img.pLavendel, 'Lavendel'], [img.jordbaer, 'Jordbær'], [img.pAgurk, 'Agurk'], [img.wAert, 'Ært']],
            [[img.pBoegehaek, 'Bøgehæk'], [img.wSyriskRose, 'Syrisk rose'], [img.pAubergine, 'Aubergine'], [img.wTulipan, 'Tulipan'], [img.pBasilikum, 'Basilikum'], [img.wVedbend, 'Vedbend'], [img.tagBede, 'Rose'], [img.graeskar, 'Græskar'], [img.wTimian, 'Timian'], [img.tZinnia, 'Zinnia']],
            [[img.wAebletrae, 'Æbletræ'], [img.pkTomat, 'Tomat'], [img.tagBilleder, 'Asters'], [img.wViol, 'Viol'], [img.pkSyren, 'Syren'], [img.tCosmos, 'Kosmos'], [img.pkAert, 'Ært'], [img.wTomat, 'Tomat'], [img.pkTulipan, 'Tulipan'], [img.tagVenner, 'Lavendel']],
          ].map((row) => row.map(([src, label]) => ({ img: deco(src as ImageMetadata), label: label as string }))),
        },
      },
    },
    {
      type: 'S3', code: 'H4',
      slots: {
        eyebrow: 'Plantekort',
        h2: 'En planteliste, der automatisk fyldes med viden',
        lead: 'Pasning, jord, lys og plantetips skrevet til netop dine planter og sorter — tilpasset din klimazone og lokation.',
        items: [
          { lead: 'Beskrivelser & egenskaber', text: 'Sorter, højde, blomstringsvindue og hårdførhed på ét rent kort.' },
          { lead: 'Pasning & pleje', text: 'Jord, lys, vand, beskæring og overvintring for netop dine planter.' },
          { lead: 'Plantetips', text: 'Afstand, dybde, timing og typiske faldgruber — før spaden rammer jorden.' },
        ],
        paintings: [deco(img.panAgurk), deco(img.panRidderspore), deco(img.panHortensia)],
        // Franck, round 2: a phone whose screen changes as you scroll, like H5b. Placeholder screens until his new ones.
        card: {
          kind: 'screens',
          imgs: [
            { src: img.faktaTomat, alt: 'Plantekortet for tomat: sådybde, såning, plantning, blomstring, høst og korte tips' },
            { src: img.faktaGrid, alt: 'Plantekortets fakta: lys, højde, vand, jord, planteafstand og blomstring' },
            { src: img.guideTomat, alt: 'Guide til at så tomater på friland, med tidslinje over året' },
          ],
        },
      },
    },
    {
      type: 'S4', code: 'H5a',
      slots: {
        eyebrow: 'Havekalender',
        h2: 'Den ultimative kalender',
        months,
        points: [
          { lead: 'Aktivitetsspor for hver plante', text: 'Såning, plantning, beskæring, blomstring og høst lagt klart ud over hele året.' },
          { lead: 'Forankret i dine lokale frostdatoer', text: 'Hvert vindue rykker sig efter dit virkelige klima. "Grav dahliaknoldene op" kommer før frosten, ikke bagefter.' },
          { lead: 'Skræddersyet til netop dine planter', text: 'Råd til de planter, du faktisk har — i stedet for dem, havecenteret gerne vil sælge dig.' },
          { lead: 'Dybdegående danske guides ét tryk væk', text: 'Tryk på en hvilken som helst aktivitet og få klar, lokalt tilpasset vejledning på dit eget sprog.' },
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
          { text: 'En simpel kalender for hver plante.' },
          { text: 'Guides ét tryk væk.' },
        ],
        visual: { kind: 'device', device: 'phone', tilt: 'right', img: { src: img.phoneTomat, alt: 'Havekalenderen for tomat: såning, pasning, blomstring, høst og vinter lagt ud over året' } },
        motion: 'zoom',
        background: 'paper',
        backdrop: { img: deco(img.bgDrivhus), style: 'panel' },
      },
    },
    {
      type: 'S4', code: 'H5c',
      slots: {
        eyebrow: 'Havekalender',
        h2: 'Alle aktiviter samlet for hver plante',
        lead: 'Såning, plantning, beskæring, blomstring og høst lagt klart ud over hele året og med korte relevante guides for hver sektion og pr. måned.',
        visual: {
          kind: 'devices',
          main: { src: img.kalTomat, alt: 'Tomatens kalender på en tablet med alle aktiviteter over året' },
          side: [
            { src: img.kalTomatHost, alt: 'Guide til høst af tomat: knæk stilken over bægeret' },
            { src: img.kalDahlia, alt: 'Guide til vanding af dahlia i maj og juni' },
          ],
        },
      },
    },
    {
      type: 'S3', code: 'H6a',
      slots: {
        h2: 'Du behøver ikke huske hele sæsonen udenad. Bare tjek, hvad der skal gøres nu.',
        paintings: [deco(img.panKosmos)],
        lineOnly: true,
      },
    },
    {
      type: 'S2', code: 'H6',
      slots: {
        eyebrow: 'Gøremål',
        h2: 'To-do lister der skriver sig selv.',
        lead: 'På tværs af netop dine planter.',
        items: [
          { lead: 'Måneden på et øjeblik', text: 'Dine kalendere samler sig automatisk til én skarp, overskuelig handlingsliste.' },
          { lead: 'Tryk Udført, Senere eller Ikke relevant', text: 'Hold styr på hvad der er klaret, hvad der kan vente, og hvad der ikke gælder for dig — uden at skrive et eneste ord.' },
          { lead: 'Overskuelige guides lige under overfladen', text: 'Kort og hurtigt på overfladen, med det dybere hvorfor og hvordan ét tryk væk, når du har lyst.' },
        ],
        check: false,
        flip: true,
        backdrop: { img: deco(img.panHortensia), style: 'full' },
        visual: { kind: 'device', device: 'tablet', tilt: true, img: { src: img.todo, alt: 'Gøremål for november med månedsoversigt og opgaver som Beskyt mod frost og Ryd efter sæsonen' } },
      },
    },
    {
      type: 'S9', code: 'H7',
      slots: {
        theme: 'forest',
        roundels: [deco(img.cDahlia), deco(img.cRose), deco(img.cKrokus), deco(img.cLavendel)],
        statement: 'Trädgård er gratis',
        line: 'Det, der før kostede mange timers research eller dyre og besværlige apps, er nu let og gratis. Planteliste, plantekort, klimabaseret kalender og månedens gøremål koster ingenting. For mange haveejere er det alt, hvad der skal til for at få langt mere ud af haven.',
        kicker: 'Men det er kun begyndelsen.',
      },
    },
    {
      type: 'S5', code: 'H8',
      slots: {
        variant: 'index',
        background: 'mint',
        heading: 'Enhver gartner bør have en personlig mentor',
        line: 'Del din have med din foretrukne AI og få adgang til et nyt niveau af sparring',
        link: { label: 'Mød din havementor →', href: '/mentor' },
        // Selling-point recaps instead of mentor names (Franck, review round 1). Draft copy: Franck will sharpen.
        // Order: Grete, Bjørn, Holger, Vera, Ida.
        tags: mentorTags(['En AI der faktisk kender din have', 'Klar besked hver fredag', 'Svar om netop dine planter', 'Sparring på dine bede', 'Din have klar på 10 minutter']),
        mobileList: true,
      },
    },
  ],
};

/** H1 as it was before round 3 (hero card on mint), kept on /patterns. */
export const h1Saved: PageSection = {
  type: 'S1', code: 'H1-v1',
  slots: {
    theme: 'mint',
    crest,
    h1: 'Din personlige planteliste.',
    h1Cycle: ['Din personlige\nplanteliste.', 'Din personlige\nhavekalender.', 'Din personlige\nhavementor.', 'Gratis.'],
    visual: { kind: 'device', device: 'none', img: { src: img.heroPlanteliste, alt: 'Frugtparken i Trädgård med anemoner og genveje til Min have, 88 Billeder og Gartneren' } },
  },
};
