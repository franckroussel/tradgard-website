/**
 * / · Højdepunkter. Copy word for word from docs/copy.md § 1.
 * Plant names on the H3 wall and the H4 plant cards are visual annotation from
 * the V4 canvas (not V5 copy); they are aria-hidden.
 */
import type { Page } from '../sections';
import { site } from '../site';
import { img, deco, crest, months, mentorTags } from '../media';

export const page: Page = {
  title: 'Højdepunkter',
  sections: [
    {
      type: 'S1', code: 'H1',
      slots: {
        theme: 'mint',
        crest,
        h1: 'Din personlige havementor.',
        cta: site.cta,
        visual: { kind: 'device', device: 'none', img: { src: img.heroPlanteliste, alt: 'Planteliste i Trädgård med et malet ahornblad øverst og 180 planter i haven' } },
      },
    },
    {
      type: 'S5', code: 'H1b',
      slots: {
        variant: 'index',
        tags: [
          { label: 'Planteliste', img: deco(img.tagPlanteliste), href: '#h2' },
          { label: 'Kalender', img: deco(img.tagKalender), href: '#h5a' },
          { label: 'Noter', img: deco(img.tagNoter), href: '/mentor#m7' },
          { label: 'Bede', img: deco(img.tagBede), href: '/mentor#m7b' },
          { label: 'Billeder', img: deco(img.tagBilleder), href: '/billeder' },
          { label: 'Mentor', img: deco(img.tagHavementor), href: '#h8' },
          { label: 'Venner', img: deco(img.tagVenner), href: '/deling' },
        ],
      },
    },
    {
      type: 'S2', code: 'H2',
      slots: {
        eyebrow: 'Fundamentet',
        h2: 'Det hele starter med en god planteliste.',
        lead: 'Ét samlet overblik: Fra fem planter på altanen til tre hundrede stauder — når listen er inde, klarer Trädgård resten.',
        items: [
          { text: 'Enkelt at tilføje' },
          { text: 'Hold styr på alle planter og sorter' },
          { text: 'Tilfredshed fra år til år' },
          { text: 'Billeder, der gør det let at huske, hvad der er hvad' },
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
        lead: 'Kataloget er enormt — stort set alle verdens planter og sorter*, med billeder og pasning på dansk. Og med AI er det nærmest uendeligt: spørg din havementor om selv den mest sjældne sort.',
        footnote: '* Mangler en plante, så skriv den ind, eller bed din AI om at tilføje den. Så bliver al informationen udfyldt.',
        visual: {
          kind: 'wall',
          rows: [
            [[img.tagPlanteliste, 'Dahlia'], [img.pTomat, 'Tomat'], [img.pAert, 'Ært'], [img.pSolsikke, 'Solsikke'], [img.pLavendel, 'Lavendel'], [img.pAgurk, 'Agurk'], [img.pBasilikum, 'Basilikum']],
            [[img.pBoegehaek, 'Bøgehæk'], [img.pAubergine, 'Aubergine'], [img.tagVenner, 'Lavendel'], [img.pkTulipan, 'Tulipan'], [img.pkSyren, 'Syren'], [img.tagBede, 'Rose'], [img.pkAert, 'Ært']],
            [[img.pSolsikke, 'Solsikke'], [img.pkTomat, 'Tomat'], [img.tagBilleder, 'Asters'], [img.pAgurk, 'Agurk'], [img.pBasilikum, 'Basilikum'], [img.pAubergine, 'Aubergine'], [img.pLavendel, 'Lavendel']],
          ].map((row) => row.map(([src, label]) => ({ img: deco(src as ImageMetadata), label: label as string }))),
        },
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
        paintings: [deco(img.panAgurk), deco(img.panRidderspore), deco(img.panHortensia)],
        card: {
          kind: 'plant',
          cards: [
            { name: 'Agurk', latin: 'Cucumis sativus', facts: [['Lys', 'Fuld sol'], ['Vand', 'Jævnt, ved roden'], ['Plant ud', 'Efter sidste frost'], ['Oprindelse', 'Foden af Himalaya']] },
            { name: 'Ridderspore', latin: 'Delphinium elatum', facts: [['Lys', 'Sol'], ['Vand', 'Rigeligt i vækst'], ['Plant ud', 'Forår'], ['Oprindelse', 'Europa og Asien']] },
            { name: 'Hortensia', latin: 'Hydrangea macrophylla', facts: [['Lys', 'Halvskygge'], ['Vand', 'Altid fugtig jord'], ['Plant ud', 'Forår eller efterår'], ['Oprindelse', 'Japan']] },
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
          { text: 'En simpel kalender for hver plante. Såning, plantning, beskæring, blomstring og høst.' },
          { text: 'Guides ét tryk væk. Tryk på en aktivitet, og få klar vejledning.' },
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
        lead: 'Såning, plantning, beskæring, blomstring og høst lagt klart ud over hele året og med korte relevant guides for hver sektion.',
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
        h2: 'To-do lister der skriver sig selv. Skræddersyet til din have.',
        lead: 'På tværs af netop dine planter.',
        items: [
          { lead: 'Måneden på et øjeblik', text: 'Dine kalendere samler sig automatisk til én skarp, overskuelig handlingsliste.' },
          { lead: 'Tryk Udført, Senere eller Ikke relevant', text: 'Hold styr på hvad der er klaret, hvad der kan vente, og hvad der ikke gælder for dig — uden at skrive et eneste ord.' },
          { lead: 'Overskuelige guides lige under overfladen', text: 'Kort og hurtigt på overfladen, med det dybere hvorfor og hvordan ét tryk væk, når du har lyst.' },
        ],
        check: false,
        flip: true,
        backdrop: { img: deco(img.panHortensia), style: 'full' },
        visual: { kind: 'device', device: 'none', tilt: true, img: { src: img.todo, alt: 'Gøremål for november med månedsoversigt og opgaver som Beskyt mod frost og Ryd efter sæsonen' } },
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
        heading: 'Enhver gartner bør have en god mentor',
        line: 'Del din have med din foretrukne AI og skab den bedste havementor menneskeheden har set.',
        link: { label: 'Mød din havementor →', href: '/mentor' },
        // Selling-point recaps instead of mentor names (Franck, review round 1). Draft copy: Franck will sharpen.
        // Order: Grete, Bjørn, Holger, Vera, Ida.
        tags: mentorTags(['Husker alt om din have', 'Klar besked hver fredag', 'Svar om netop dine planter', 'Sparring på dine bede', 'Din have klar på 10 minutter']),
        mobileList: true,
      },
    },
    {
      type: 'S9', code: 'H9',
      slots: {
        theme: 'forest',
        statement: 'Skab en have, der gør dig glad og stolt.',
        photo: { src: img.haveSolnedgang, alt: 'Malet have i solnedgang med terrasse, lavendelbede og et gult hus' },
      },
    },
    {
      type: 'S7', code: 'H10',
      slots: {
        variant: 'tiers',
        eyebrow: 'Bliv en del af selskabet',
        h2: 'Trädgård er gratis. The Society of Great Gardens koster 69 kr./år.',
        lead: 'Din have holder længere end din telefon. Dine havenoter bør gøre det samme.',
        crest,
        cards: [
          { h3: 'Trädgård · Aspirant, gratis for altid', text: 'Planteliste, plantekort, havekalender, månedens gøremål, dine bede — og din egen AI forbundet.' },
          { h3: 'The Society of Great Gardens · Gartner, 69 kr./år inkl. moms', text: 'Støt bevægelsen. Få personlige noter, op til 10.000 billeder, arkiverede bedplaner, AI-tilbageskrivning og dit medlemsvåbenskjold.', dark: true },
        ],
        cta: site.cta,
        fine: 'Dine data forbliver dine. Eksportér alt gratis — altid.',
      },
    },
  ],
};
