/** /en/who-its-for · Who it’s for (English). */
import type { ImageMetadata } from 'astro';
import type { Page, PageSection } from '../../sections';
import { getSite } from '../../i18n';
import { img, deco } from '../../media';

const siteEn = getSite('en');

const tagImg: Record<string, ImageMetadata> = {
  Calendar: img.tagKalender,
  'Garden team': img.tagHavementor,
  Climate: img.panRidderspore,
  'To-dos': img.panKosmos,
  'Shared garden': img.pAert,
  Ratings: img.pkTomat,
  'Weekend briefing': img.panHortensia,
  'Plant list': img.tagPlanteliste,
  Notes: img.tagNoter,
  Photos: img.tagBilleder,
  'Garden circles': img.tagVenner,
  Overview: img.pBoegehaek,
  Handover: img.tagBede,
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
      challengesHeading: 'The challenges', challenges: p.challenges, portrait: deco(p.portrait),
    },
  },
  {
    type: 'S5', code: `${p.code}b`,
    slots: {
      variant: 'grid', heading: 'How Trädgård helps', sub: p.name,
      tags: p.benefits.map(([label, line]) => ({ label, line, img: deco(tagImg[label]!) })),
    },
  },
];

export const page: Page = {
  title: 'Who it’s for',
  sections: [
    {
      type: 'S8a', code: 'W1',
      slots: {
        first: true,
        h2: 'For five plants — and for three hundred.',
        lead: 'No matter how much experience or time you have, Trädgård adapts to your garden.',
        more: 'Read more ↓',
        personas: [
          { name: 'The new gardener', line: 'Make it through your first season without drowning in advice.', img: deco(img.selNy), href: '#new' },
          { name: 'The busy family garden', line: 'Spend time in the garden instead of planning it.', img: deco(img.selFamilie1), alts: [deco(img.selFamilie2), deco(img.selFamilie3)], href: '#family' },
          { name: 'The seasoned gardener', line: 'Gather a lifetime of garden wisdom in one place and pass it on.', img: deco(img.selErfaren1), alts: [deco(img.selErfaren2)], href: '#seasoned' },
          { name: 'The plant enthusiast', line: 'Keep track of hundreds of varieties, beds and experiments.', img: deco(img.selNord1), alts: [deco(img.selNord2)], href: '#enthusiast' },
          { name: 'The homeowner caring for their property', line: 'The garden is a huge part of your home. Keep upkeep simple.', img: deco(img.selBolig), href: '#homeowner' },
          { name: 'The balcony & terrace grower', line: 'A green sanctuary in a few square meters that lasts year after year.', img: deco(img.selAltan), href: '#balcony' },
        ],
      },
    },
    ...persona({
      code: 'W2', id: 'new', portrait: img.selNy,
      quote: 'We bought the house for the garden. Not for a 40-hour-a-week research project.',
      name: 'The new gardener',
      subline: 'Make it through your first season without drowning in advice.',
      intro: 'You’ve just moved into a house with a real garden. You want to enjoy stepping outside — not sign up for a second full-time job.',
      challenges: [
        'You can identify a plant with your phone. But where do you keep track of it — and what do you do with it next month?',
        'What is a hardiness zone — and does that YouTube video from another climate apply to your backyard?',
        '60,000 plants at the garden center. What on earth should you buy?',
        'A flat lawn and a robot mower start looking suspiciously tempting.',
      ],
      benefits: [
        ['Calendar', 'Every plant gets its own yearly plan.'],
        ['Garden team', 'Ask anything — even while standing at the nursery.'],
        ['Climate', 'Guides and frost dates follow your location.'],
        ['To-dos', 'Only what actually matters right now.'],
      ],
    }),
    ...persona({
      code: 'W3', id: 'family', portrait: img.selFamilie1,
      quote: 'I love getting soil under my fingernails. I just don’t have time to study horticulture first. Our family already has enough homework.',
      name: 'The busy family garden',
      subline: 'Spend time in the garden instead of planning it.',
      intro: 'You love getting your hands in the soil. It’s the research and project management on top of work, kids and weekend birthdays that drains the joy.',
      challenges: [
        'Half of Saturday morning disappears just figuring out what needs attention.',
        'There is so much to look up and study that the garden ends up feeling like a chore and guilt instead of joy.',
        'Every spring you’ve forgotten which tomato tasted amazing — and which tasted like water.',
      ],
      benefits: [
        ['To-dos', 'One crisp list of what actually needs doing.'],
        ['Shared garden', 'Everyone checks things off. Nobody guesses.'],
        ['Ratings', 'Stars and one quick line per variety.'],
        ['Weekend briefing', 'Weather and tasks every Friday.'],
      ],
    }),
    ...persona({
      code: 'W4', id: 'seasoned', portrait: img.selErfaren1,
      quote: 'I’ve had a garden for forty years. Most of it lives in my head — and I don’t always find it when I need it.',
      name: 'The seasoned gardener',
      subline: 'Gather a lifetime of garden wisdom in one place and pass it on.',
      intro: 'You know when the rose wants pruning and why the peony shouldn’t be moved. Trädgård remembers alongside you — and makes it easy for others to learn from it.',
      challenges: [
        'Years of know-how live in your head, old notebooks and the backs of seed packets.',
        'Was it 2019 or 2021 that a late frost caught the apple blossoms?',
        'Family and neighbors ask for advice — but passing down decades of experience is hard.',
        'Photos of the garden over the years are scattered across albums and phones.',
      ],
      benefits: [
        ['Plant list', 'Your whole garden gathered, plant by plant.'],
        ['Garden team', 'Ask and get answers grounded in your own garden.'],
        ['Notes', 'Write it down once. Find it always.'],
        ['Photos', 'Your garden year by year, all in one place.'],
        ['Garden circles', 'Pass your knowledge on to family and neighbors.'],
      ],
    }),
    ...persona({
      code: 'W5', id: 'enthusiast', portrait: img.selNord1,
      quote: 'I forgot to label the dahlia tubers and next summer was pure guesswork. I want to build ten years of experience — not repeat year one ten times.',
      name: 'The plant enthusiast',
      subline: 'Keep track of hundreds of varieties, beds and experiments.',
      intro: 'Four, twenty or two hundred varieties are a living ecosystem of schedules, ordering windows and small lessons — exactly the kind of puzzle AI handles effortlessly once your garden is structured.',
      challenges: [
        'Every new variety adds its own calendar on top. Past a hundred plants, memory breaks down.',
        'You started tomatoes too early last spring — but on what exact date?',
        'Notes split across half-filled notebooks and spreadsheets. Garden photos lost among ten thousand others.',
        'The people who share your obsession aren’t standing in your garden every weekend.',
      ],
      benefits: [
        ['Plant list', 'Hundreds of varieties. One calm home.'],
        ['Garden team', 'Ordering windows and crop rotation handled.'],
        ['Notes', 'Every season builds on the last.'],
        ['Photos', 'Timelines for plants, beds and bouquets.'],
        ['Garden circles', 'Share the details with people who get it.'],
      ],
    }),
    ...persona({
      code: 'W6', id: 'homeowner', portrait: img.selBolig,
      quote: 'Honestly, I don’t know much about gardens — and I’m not especially into it. But the hedge and old trees took a decade to grow. I don’t want to ruin them.',
      name: 'The homeowner caring for their property',
      subline: 'The garden is a huge part of your home. Keep upkeep simple.',
      intro: 'You don’t need to be a garden enthusiast to protect the value of your home. Letting the garden go is like neglecting the roof or the facade.',
      challenges: [
        'A neglected garden quietly erodes your home’s value — yet even basic upkeep feels overwhelming.',
        'Years of trees, perennials and spring bulbs. All that knowledge vanishes the day a house changes hands.',
        'New owners dig up a bed in March — and realize too late it was full of prize tulips.',
      ],
      benefits: [
        ['Garden team', 'A plan matched to your ambition level.'],
        ['Overview', 'A living map of your property that grows itself.'],
        ['Handover', 'The garden plan goes with the house keys.'],
      ],
    }),
    ...persona({
      code: 'W7', id: 'balcony', portrait: img.selAltan,
      quote: 'I’ve bought the same olive tree four springs in a row. It dies every single winter.',
      name: 'The balcony or roof-terrace grower',
      subline: 'A small space can be a great garden.',
      intro: 'You want a lush, green room within your space: pots, planters and a couple of container trees. But wind, sun and frost five floors up are a completely different world from the garden in the book.',
      challenges: [
        'The olive tree dies winter after winter — and you’re never quite sure why.',
        'Pots dry out in hours in sun and wind, and get forgotten when you’re away.',
        'Most advice is written for ground soil and shelter — not a windy terrace.',
        'Standing in a nursery built for three-acre estates when you just want something for three pots.',
      ],
      benefits: [
        ['Climate', 'Advice tuned to wind, sun and frost on your balcony.'],
        ['To-dos', 'Watering and winter protection right when it counts.'],
        ['Garden team', 'Ask why the olive tree is struggling.'],
        ['Inspiration', 'Ideas for your three pots — not three acres.'],
      ],
    }),
    {
      type: 'S10', code: 'W8',
      slots: { h2: 'Sound familiar?', line: 'Start with your plant list. The rest adapts to you.', cta: siteEn.cta },
    },
  ],
};
