/** /hvem · Hvem er det til. Copy word for word from docs/copy.md § 5. */
import type { ImageMetadata } from 'astro';
import type { Page, PageSection } from '../sections';
import { site } from '../site';
import { img, deco } from '../media';

const tagImg: Record<string, ImageMetadata> = {
  Kalender: img.tagKalender, Havementor: img.tagHavementor, Klima: img.panRidderspore, Gøremål: img.panKosmos,
  'Fælles have': img.pAert, Vurderinger: img.pkTomat, 'Weekend-briefing': img.panHortensia,
  Planteliste: img.tagPlanteliste, Noter: img.tagNoter, Billeder: img.tagBilleder, Havecirkler: img.tagVenner,
  Overblik: img.pBoegehaek, Overdragelse: img.tagBede, Inspiration: img.pBasilikum,
};

interface P {
  code: string; id: string; quote: string; name: string; subline: string; intro: string;
  challenges: string[]; portrait: ImageMetadata; benefits: [string, string][];
}
const persona = (p: P): PageSection[] => [
  {
    type: 'S8b', code: `${p.code}a`,
    slots: {
      id: p.id, quote: p.quote, name: p.name, subline: p.subline, intro: p.intro,
      challengesHeading: 'Udfordringerne', challenges: p.challenges, portrait: deco(p.portrait),
    },
  },
  {
    type: 'S5', code: `${p.code}b`,
    slots: {
      variant: 'grid', heading: 'Sådan hjælper Trädgård', sub: p.name,
      tags: p.benefits.map(([label, line]) => ({ label, line, img: deco(tagImg[label]!) })),
    },
  },
];

export const page: Page = {
  title: 'Hvem er det til',
  sections: [
    {
      type: 'S8a', code: 'W1',
      slots: {
        first: true,
        h2: 'Til dig med fem planter — og til dig med tre hundrede.',
        lead: 'Uanset hvor meget erfaring eller tid du har, tilpasser Trädgård sig din have.',
        more: 'Læs mere ↓',
        personas: [
          { name: 'Den nye haveejer', line: 'Kom godt gennem din første sæson uden at drukne i råd.', img: deco(img.avNy), alt: deco(img.avSeedling), href: '#ny' },
          { name: 'Den travle familiehave', line: 'Brug tiden i haven i stedet for at planlægge den.', img: deco(img.avFamilie), alt: deco(img.avFreckledCarrot), href: '#familie' },
          { name: 'Den erfarne haveejer', line: 'Saml et livs haveerfaring ét sted, og giv den videre.', img: deco(img.avElderly), alt: deco(img.avBasketGran), href: '#erfaren' },
          { name: 'Havenørden', line: 'Hold styr på hundredvis af sorter, bede og forsøg.', img: deco(img.avNord), alt: deco(img.avHarvestSelfie), href: '#nord' },
          { name: 'Boligejeren der vil passe på sin ejendom', line: 'Haven er en stor del af dit hus. Gør vedligeholdelsen enkel.', img: deco(img.avLush), alt: deco(img.avFreckledWater), href: '#bolig' },
          { name: 'Lejlighedsejeren med altan', line: 'Et grønt rum på få kvadratmeter, der holder år efter år.', img: deco(img.avHerbs), alt: deco(img.avBouquet), href: '#altan' },
        ],
      },
    },
    ...persona({
      code: 'W2', id: 'ny', portrait: img.avNy,
      quote: 'Vi købte huset for havens skyld. Ikke for et researchprojekt på 40 timer om ugen.',
      name: 'Den nye haveejer',
      subline: 'Kom godt gennem din første sæson uden at drukne i råd.',
      intro: 'Du er lige flyttet i hus med en rigtig have. Du vil gerne nyde at træde udenfor — ikke melde dig til et ekstra fuldtidsjob.',
      challenges: [
        'Du kan slå en plante op med telefonen. Men hvor holder du styr på den — og hvad skal du gøre med den næste måned?',
        'Hvad er en klimazone — og gælder YouTube-videoen fra Sydengland i din baghave?',
        '60.000 planter på planteskolen. Hvad i alverden skal du købe?',
        'En flad græsplæne og en robotplæneklipper ser mistænkeligt fristende ud.',
      ],
      benefits: [
        ['Kalender', 'Hver plante får sin egen årsplan.'],
        ['Havementor', 'Spørg om alt — også på planteskolen.'],
        ['Klima', 'Guides og frost følger din placering.'],
        ['Gøremål', 'Kun det, der betyder noget nu.'],
      ],
    }),
    ...persona({
      code: 'W3', id: 'familie', portrait: img.avFreckledCarrot,
      quote: 'Jeg elsker at få jord under neglene. Men jeg har ikke tid til at skulle studere havevidenskab for at komme igang. Vi har allerede lektier nok for i familien.',
      name: 'Den travle familiehave',
      subline: 'Brug tiden i haven i stedet for at planlægge den.',
      intro: 'Du elsker at få jord under neglene. Det er researchen og projektstyringen oven i arbejde, børn og weekendfødselsdage, der tager lysten.',
      challenges: [
        'Halvdelen af lørdag formiddag går med at finde ud af, hvad der trænger.',
        'Ingen ved, hvem der har vandet drivhuset eller gødet tomaterne.',
        'Hvert forår har du glemt, hvilken tomat der smagte himmelsk — og hvilken der smagte af vand.',
      ],
      benefits: [
        ['Gøremål', 'Én skarp liste over det, der haster.'],
        ['Fælles have', 'Alle sætter flueben. Ingen gætter.'],
        ['Vurderinger', 'Stjerner og én linje pr. sort.'],
        ['Weekend-briefing', 'Vejr og opgaver hver fredag.'],
      ],
    }),
    ...persona({
      code: 'W4', id: 'erfaren', portrait: img.avElderly,
      quote: 'Jeg har haft have i fyrre år. Det meste står i mit hoved — og det er ikke altid, hvor jeg finder det igen.',
      name: 'Den erfarne haveejer',
      subline: 'Saml et livs haveerfaring ét sted, og giv den videre.',
      intro: 'Du ved, hvornår rosen skal beskæres, og hvorfor pæonen ikke må flyttes. Trädgård gemmer det, du ved, så haven husker med dig — og så andre kan lære af det.',
      challenges: [
        'Erfaringen ligger i hovedet, i gamle notesbøger og på bagsiden af frøposer.',
        'Var det i 2019 eller 2021, at frosten tog æbleblomsterne?',
        'Børn og naboer spørger — men det er svært at give mange års viden videre.',
        'Billeder af haven gennem årene ligger spredt i album og på telefonen.',
      ],
      benefits: [
        ['Planteliste', 'Hele haven samlet, plante for plante.'],
        ['Havementor', 'Spørg, og få svar ud fra din egen have.'],
        ['Noter', 'Skriv det ned én gang. Find det altid.'],
        ['Billeder', 'Haven år for år, samlet ét sted.'],
        ['Havecirkler', 'Giv din viden videre til familie og naboer.'],
      ],
    }),
    ...persona({
      code: 'W5', id: 'nord', portrait: img.avNord,
      quote: 'Jeg glemte navneskiltene på dahliaknoldene, og næste sommer var ren gætteleg. Jeg vil samle ti års erfaring — ikke gentage det samme år ti gange.',
      name: 'Havenørden',
      subline: 'Hold styr på hundredvis af sorter, bede og forsøg.',
      intro: 'Fire, tyve eller to hundrede sorter er et levende økosystem af tidsplaner, bestillingsvinduer og små erfaringer — præcis den slags puslespil, AI løser let, når haven er struktureret.',
      challenges: [
        'Hver ny sort lægger sin egen kalender oveni. Med hundrede planter bryder hukommelsen sammen.',
        'Du forspirede tomaterne for tidligt sidste forår — men hvornår præcis?',
        'Noter i halvfyldte notesbøger og regneark. Havebilleder væk blandt ti tusind andre.',
        'Dem, der deler din passion, står ikke i din have hver weekend.',
      ],
      benefits: [
        ['Planteliste', 'Hundredvis af sorter. Ét sted.'],
        ['Havementor', 'Bestillingsvinduer og sædskifte klaret.'],
        ['Noter', 'Hvert år bygger på det forrige.'],
        ['Billeder', 'Tidslinjer for planter, bede og buketter.'],
        ['Havecirkler', 'Del detaljerne med dem, der gider.'],
      ],
    }),
    ...persona({
      code: 'W6', id: 'bolig', portrait: img.avLush,
      quote: 'Ærligt talt ved jeg ikke ret meget om haver — og jeg er heller ikke særlig interesseret. Men hækken og de gamle træer tog et årti at vokse til. Dem vil jeg ikke ødelægge.',
      name: 'Boligejeren der vil passe på sin ejendom',
      subline: 'Haven er en stor del af dit hus. Gør vedligeholdelsen enkel.',
      intro: 'Du behøver ikke være haveentusiast for at passe på værdien af dit hjem. At lade haven forfalde er som at forsømme taget eller facaden.',
      challenges: [
        'En forsømt have tærer stille på boligens værdi — og selv enkel pleje føles uoverskuelig.',
        'Årevis af træer, stauder og forårsløg. Al viden forsvinder, den dag huset skifter ejer.',
        'De nye ejere graver bedet op i marts — og opdager for sent, at det var tulipaner for tusind kroner.',
      ],
      benefits: [
        ['Havementor', 'En plan på dit ambitionsniveau.'],
        ['Overblik', 'Et kort over din ejendom, der vokser af sig selv.'],
        ['Overdragelse', 'Haveplanen følger med husnøglerne.'],
      ],
    }),
    ...persona({
      code: 'W7', id: 'altan', portrait: img.avHerbs,
      quote: 'Jeg har købt det samme oliventræ fire forår i træk. Det dør hver eneste vinter.',
      name: 'Lejlighedsejeren med altan eller tagterrasse',
      subline: 'Et lille rum kan blive en stor have.',
      intro: 'Du vil have et flot, grønt rum inden for dine rammer: krukker, kasser og et par træer i potter. Men vind, sol og frost på femte sal er en helt anden verden end haven i bogen.',
      challenges: [
        'Oliventræet dør vinter efter vinter — og du ved ikke helt hvorfor.',
        'Krukkerne tørrer ud på få timer i sol og blæst og bliver glemt, når du er væk.',
        'Rådene passer til haver med jord og læ — ikke til en tagterrasse på få kvadratmeter.',
        'Det er overvældende at stå på en planteskole bygget til folk med tre hektar, når du bare vil finde noget til dine tre krukker.',
      ],
      benefits: [
        ['Klima', 'Råd til vind, sol og frost på din altan.'],
        ['Gøremål', 'Vanding og vinterbeskyttelse, når det gælder.'],
        ['Havementor', 'Spørg, hvorfor oliventræet har det skidt.'],
        ['Inspiration', 'Idéer til dine tre krukker — ikke til tre hektar.'],
      ],
    }),
    {
      type: 'S10', code: 'W8',
      slots: { h2: 'Kender du dig selv?', line: 'Start med din planteliste. Resten tilpasser sig dig.', cta: site.cta },
    },
  ],
};
