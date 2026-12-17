/** /sv/for-vem · För vem (Swedish). */
import type { ImageMetadata } from 'astro';
import type { Page, PageSection } from '../../sections';
import { getSite } from '../../i18n';
import { img, deco } from '../../media';

const siteSv = getSite('sv');

const tagImg: Record<string, ImageMetadata> = {
  Kalender: img.tagKalender,
  Trädgårdsteamet: img.tagHavementor,
  Klimat: img.panRidderspore,
  'Att göra': img.panKosmos,
  'Gemensam trädgård': img.pAert,
  Betyg: img.pkTomat,
  Helgbriefing: img.panHortensia,
  Växtlista: img.tagPlanteliste,
  Anteckningar: img.tagNoter,
  Bilder: img.tagBilleder,
  Trädgårdscirklar: img.tagVenner,
  Överblick: img.pBoegehaek,
  Överlämning: img.tagBede,
  Inspiration: img.pBasilikum,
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
      challengesHeading: 'Utmaningarna', challenges: p.challenges, portrait: deco(p.portrait),
    },
  },
  {
    type: 'S5', code: `${p.code}b`,
    slots: {
      variant: 'grid', heading: 'Så hjälper Trädgård', sub: p.name,
      tags: p.benefits.map(([label, line]) => ({ label, line, img: deco(tagImg[label]!) })),
    },
  },
];

export const page: Page = {
  title: 'För vem',
  sections: [
    {
      type: 'S8a', code: 'W1',
      slots: {
        first: true,
        h2: 'För dig med fem växter — och för dig med trehundra.',
        lead: 'Oavsett hur mycket erfarenhet eller tid du har anpassar sig Trädgård efter din trädgård.',
        more: 'Läs mer ↓',
        personas: [
          { name: 'Den nya trädgårdsägaren', line: 'Kom bra igenom din första säsong utan att drunkna i råd.', img: deco(img.selNy), href: '#ny' },
          { name: 'Den upptagna familjeträdgården', line: 'Lägg tiden i trädgården i stället för att planera den.', img: deco(img.selFamilie1), alts: [deco(img.selFamilie2), deco(img.selFamilie3)], href: '#familj' },
          { name: 'Den erfarna odlaren', line: 'Samla ett helt livs trädgårdserfarenhet på ett ställe och ge den vidare.', img: deco(img.selErfaren1), alts: [deco(img.selErfaren2)], href: '#erfaren' },
          { name: 'Trädgårdsnörden', line: 'Håll koll på hundratals sorter, rabatter och experiment.', img: deco(img.selNord1), alts: [deco(img.selNord2)], href: '#nord' },
          { name: 'Husägaren som vill ta hand om sin fastighet', line: 'Trädgården är en stor del av ditt hus. Gör skötseln enkel.', img: deco(img.selBolig), href: '#hus' },
          { name: 'Lägenhetsägaren med balkong', line: 'Ett grönt rum på få kvadratmeter som håller år efter år.', img: deco(img.selAltan), href: '#balkong' },
        ],
      },
    },
    ...persona({
      code: 'W2', id: 'ny', portrait: img.selNy,
      quote: 'Vi köpte huset för trädgårdens skull. Inte för ett forskningsprojekt på 40 timmar i veckan.',
      name: 'Den nya trädgårdsägaren',
      subline: 'Kom bra igenom din första säsong utan att drunkna i råd.',
      intro: 'Du har precis flyttat till hus med en riktig trädgård. Du vill njuta av att kliva ut — inte skaffa dig ett extra heltidsjobb.',
      challenges: [
        'Du kan slå upp en växt med mobilen. Men var håller du koll på den — och vad ska du göra med den nästa månad?',
        'Vad är en odlingszon — och gäller YouTube-videon från södra England i din trädgård?',
        '60 000 växter på plantskolan. Vad i hela världen ska du köpa?',
        'En platt gräsmatta och en robotgräsklippare ser misstänkt lockande ut.',
      ],
      benefits: [
        ['Kalender', 'Varje växt får sin egen årsplan.'],
        ['Trädgårdsteamet', 'Fråga om allt — även på plantskolan.'],
        ['Klimat', 'Guider och frost följer din plats.'],
        ['Att göra', 'Bara det som spelar roll just nu.'],
      ],
    }),
    ...persona({
      code: 'W3', id: 'familj', portrait: img.selFamilie1,
      quote: 'Jag älskar att få jord under naglarna. Men jag har inte tid att läsa trädgårdsvetenskap för att komma igång. Vi har redan nog med läxor i familjen.',
      name: 'Den upptagna familjeträdgården',
      subline: 'Lägg tiden i trädgården i stället för att planera den.',
      intro: 'Du älskar att få jord under naglarna. Det är researchen och projektledningen ovanpå jobb, barn och helgkalas som tar bort lusten.',
      challenges: [
        'Halva lördagsförmiddagen går åt till att lista ut vad som behöver göras.',
        'Det är så mycket att slå upp och sätta sig in i att trädgården slutar som dåligt samvete i stället för glädje.',
        'Varje vår har du glömt vilken tomat som smakade himmelskt — och vilken som smakade vatten.',
      ],
      benefits: [
        ['Att göra', 'En skarp lista över det som brådskar.'],
        ['Gemensam trädgård', 'Alla bockar av. Ingen gissar.'],
        ['Betyg', 'Stjärnor och en rad per sort.'],
        ['Helgbriefing', 'Väder och uppgifter varje fredag.'],
      ],
    }),
    ...persona({
      code: 'W4', id: 'erfaren', portrait: img.selErfaren1,
      quote: 'Jag har haft trädgård i fyrtio år. Det mesta sitter i huvudet — och det är inte alltid jag hittar det igen.',
      name: 'Den erfarna odlaren',
      subline: 'Samla ett helt livs trädgårdserfarenhet på ett ställe och ge den vidare.',
      intro: 'Du vet när rosen ska beskäras och varför pionen inte får flyttas. Trädgård sparar det du vet så att trädgården minns med dig — och så att andra kan lära av det.',
      challenges: [
        'Erfarenheten ligger i huvudet, i gamla anteckningsböcker och på baksidan av fröpåsar.',
        'Var det 2019 eller 2021 som frosten tog äppelblommorna?',
        'Barn och grannar frågar — men det är svårt att lämna vidare många års kunskap.',
        'Bilder på trädgården genom åren ligger utspridda i album och på mobilen.',
      ],
      benefits: [
        ['Växtlista', 'Hela trädgården samlad, växt för växt.'],
        ['Trädgårdsteamet', 'Fråga och få svar utifrån din egen trädgård.'],
        ['Anteckningar', 'Skriv ner det en gång. Hitta det alltid.'],
        ['Bilder', 'Trädgården år för år, samlad på ett ställe.'],
        ['Trädgårdscirklar', 'Ge din kunskap vidare till familj och grannar.'],
      ],
    }),
    ...persona({
      code: 'W5', id: 'nord', portrait: img.selNord1,
      quote: 'Jag glömde namnlapparna på dahliaknölarna och nästa sommar blev ren gissningslek. Jag vill samla tio års erfarenhet — inte upprepa samma år tio gånger.',
      name: 'Trädgårdsnörden',
      subline: 'Håll koll på hundratals sorter, rabatter och experiment.',
      intro: 'Fyra, tjugo eller tvåhundra sorter är ett levande ekosystem av tidsplaner, beställningsfönster och små lärdomar — precis den typ av pussel som AI löser enkelt när trädgården är strukturerad.',
      challenges: [
        'Varje ny sort lägger sin egen kalender ovanpå. Med hundra växter brister minnet.',
        'Du förodlade tomaterna för tidigt förra våren — men när exakt?',
        'Anteckningar i halvfulla skrivböcker och kalkylark. Trädgårdsbilder försvunna bland tiotusen andra.',
        'De som delar din passion står inte i din trädgård varje helg.',
      ],
      benefits: [
        ['Växtlista', 'Hundratals sorter. Ett ställe.'],
        ['Trädgårdsteamet', 'Beställningsfönster och växtföljd fixat.'],
        ['Anteckningar', 'Varje år bygger vidare på det förra.'],
        ['Bilder', 'Tidslinjer för växter, rabatter och buketter.'],
        ['Trädgårdscirklar', 'Dela detaljerna med dem som bryr sig.'],
      ],
    }),
    ...persona({
      code: 'W6', id: 'hus', portrait: img.selBolig,
      quote: 'Ärligt talat kan jag inte särskilt mycket om trädgårdar — och är inte särskilt intresserad heller. Men häcken och de gamla träden tog ett decennium att växa upp. Dem vill jag inte förstöra.',
      name: 'Husägaren som vill ta hand om sin fastighet',
      subline: 'Trädgården är en stor del av ditt hus. Gör skötseln enkel.',
      intro: 'Du behöver inte vara trädgårdsentusiast för att vårda värdet på ditt hem. Att låta trädgården förfalla är som att strunta i taket eller fasaden.',
      challenges: [
        'En eftersatt trädgård tär tyst på bostadens värde — och även enkel skötsel känns oöverskådlig.',
        'År av träd, perenner och vårlökar. All kunskap försvinner den dag huset byter ägare.',
        'De nya ägarna gräver upp rabatten i mars — och upptäcker för sent att det var tulpaner för tusen kronor.',
      ],
      benefits: [
        ['Trädgårdsteamet', 'En plan på din ambitionsnivå.'],
        ['Överblick', 'En karta över din tomt som växer av sig själv.'],
        ['Överlämning', 'Trädgårdsplanen följer med husnycklarna.'],
      ],
    }),
    ...persona({
      code: 'W7', id: 'balkong', portrait: img.selAltan,
      quote: 'Jag har köpt samma olivträd fyra vårar i rad. Det dör varenda vinter.',
      name: 'Lägenhetsägaren med balkong eller takterrass',
      subline: 'Ett litet rum kan bli en stor trädgård.',
      intro: 'Du vill ha ett fint, grönt rum inom dina ramar: krukor, lådor och ett par träd i kruka. Men vind, sol och frost på femte våningen är en helt annan värld än trädgården i boken.',
      challenges: [
        'Olivträdet dör vinter efter vinter — och du vet inte riktigt varför.',
        'Krukorna torkar ut på några timmar i sol och blåst och glöms bort när du är borta.',
        'Råden passar trädgårdar med jord och lä — inte en takterrass på några kvadratmeter.',
        'Det är överväldigande att stå på en plantskola byggd för folk med tre hektar när du bara vill hitta något till dina tre krukor.',
      ],
      benefits: [
        ['Klimat', 'Råd för vind, sol och frost på din balkong.'],
        ['Att göra', 'Vattning och vinterskydd när det gäller.'],
        ['Trädgårdsteamet', 'Fråga varför olivträdet mår dåligt.'],
        ['Inspiration', 'Idéer för dina tre krukor — inte för tre hektar.'],
      ],
    }),
    {
      type: 'S10', code: 'W8',
      slots: { h2: 'Känner du igen dig?', line: 'Börja med din växtlista. Resten anpassar sig efter dig.', cta: siteSv.cta },
    },
  ],
};
