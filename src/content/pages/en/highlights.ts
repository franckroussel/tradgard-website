/** /en · Highlights (English). */
import type { ImageMetadata } from 'astro';
import type { Page } from '../../sections';
import { img, deco, crestEn, months } from '../../media';
import { ROUTES } from '../../i18n';

const monthsEn = months.map((m, i) => ({
  ...m,
  label: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]!,
}));

const teamTagsEn = [
  { label: 'The Mentor', img: deco(img.avatarMentoren), line: 'Your experienced sounding board for everyday garden questions' },
  { label: 'The Architect', img: deco(img.avatarArkitekten), line: 'Sketches bed layouts, structure and plant pairings' },
  { label: 'The Caveman', img: deco(img.avatarHulemanden), line: 'Short, direct nudges on what needs doing right now' },
  { label: 'The Botanist', img: deco(img.avatarBotanikeren), line: 'Deep plant knowledge, varieties and seasonal tasks' },
];

export const page: Page = {
  title: 'Highlights',
  sections: [
    {
      type: 'S1', code: 'H1',
      slots: {
        theme: 'mint',
        crest: crestEn,
        h1: 'What should I do in my garden this weekend?',
        h1Cycle: [
          'What should I do in my garden this weekend?',
          'Give me a few good tips for my garden.',
        ],
        backdrops: [deco(img.bgPaeon), deco(img.panRidderspore), deco(img.panHortensia), deco(img.bgRoser)],
      },
    },
    {
      type: 'S5', code: 'H1b',
      slots: {
        variant: 'index',
        heading: 'Trädgård helps every gardener',
        center: true,
        mobileList: true,
        tags: [
          { label: 'Plant list', img: deco(img.tagPlanteliste) },
          { label: 'Calendar', img: deco(img.tagKalender) },
          { label: 'Notes', img: deco(img.tagNoter) },
          { label: 'Beds', img: deco(img.tagBede) },
          { label: 'Photos', img: deco(img.tagBilleder) },
          { label: 'Garden team', img: deco(img.tagHavementor) },
          { label: 'Friends', img: deco(img.tagVenner) },
        ],
      },
    },
    {
      type: 'S9', code: 'H9',
      slots: {
        theme: 'forest',
        statement: 'Grow something beautiful in 2027',
        photo: { src: img.haveBaenk, alt: 'Watercolour of a garden with a blossoming apple tree, tulips, raised beds and a person on a green bench' },
      },
    },
    {
      type: 'S2', code: 'H2',
      slots: {
        eyebrow: 'The foundation',
        h2: 'Start with a simple plant list',
        items: [
          { text: 'Easy to keep track of all your plants and varieties' },
          { text: 'Personal calendar for every plant you grow' },
          { text: 'Clear guides, tailored to your climate zone' },
          { text: 'Notes, photos and ratings — all in one calm place' },
          { text: 'Add plants effortlessly by searching or pasting a list' },
        ],
        visual: { kind: 'device', device: 'tablet', tilt: true, img: { src: img.listePlanteliste, alt: 'Plant list in Trädgård showing plants, varieties, counts and photos' } },
        motion: 'rise',
      },
    },
    {
      type: 'S4', code: 'H3',
      slots: {
        eyebrow: 'The plant catalogue',
        h2: 'All the world’s plants. Gathered in one place.',
        lead: 'A virtually endless plant catalogue, written clearly in your language',
        footnote: '* Missing a plant? Just type it in and we’ll add it.',
        visual: {
          kind: 'wall',
          rows: [
            [[img.tagPlanteliste, 'Dahlia'], [img.wSyren, 'Lilac'], [img.pTomat, 'Tomato'], [img.wYuzu, 'Yuzu'], [img.pSolsikke, 'Sunflower'], [img.wStorkenaeb, 'Geranium'], [img.pLavendel, 'Lavender'], [img.jordbaer, 'Strawberry'], [img.pAgurk, 'Cucumber'], [img.wAert, 'Pea']],
            [[img.pBoegehaek, 'Beech hedge'], [img.wSyriskRose, 'Rose of Sharon'], [img.pAubergine, 'Aubergine'], [img.wTulipan, 'Tulip'], [img.pBasilikum, 'Basil'], [img.wVedbend, 'Ivy'], [img.tagBede, 'Rose'], [img.graeskar, 'Pumpkin'], [img.wTimian, 'Thyme'], [img.tZinnia, 'Zinnia']],
            [[img.wAebletrae, 'Apple tree'], [img.pkTomat, 'Tomato'], [img.tagBilleder, 'Aster'], [img.wViol, 'Viola'], [img.pkSyren, 'Lilac'], [img.tCosmos, 'Cosmos'], [img.pkAert, 'Pea'], [img.wTomat, 'Tomato'], [img.pkTulipan, 'Tulip'], [img.tagVenner, 'Lavender']],
          ].map((row) => row.map(([src, label]) => ({ img: deco(src as ImageMetadata), label: label as string }))),
        },
      },
    },
    {
      type: 'S3', code: 'H4',
      slots: {
        eyebrow: 'Plant cards',
        h2: 'A plant list that automatically fills itself with knowledge',
        lead: 'Care, soil, light and planting tips written for your exact plants and varieties — tailored to your climate zone and location.',
        items: [
          { lead: 'Descriptions & traits', text: 'Varieties, height, bloom window and hardiness on one clean card.' },
          { lead: 'Care & maintenance', text: 'Soil, light, watering, pruning and overwintering for your exact plants.' },
          { lead: 'Planting tips', text: 'Spacing, depth, timing and common pitfalls — before the spade hits the soil.' },
        ],
        paintings: [deco(img.panAgurk), deco(img.panRidderspore), deco(img.panHortensia)],
        card: {
          kind: 'screens',
          imgs: [
            { src: img.faktaSolsikke, alt: 'Sunflower plant card showing sowing, care, light, height and lifecycle' },
          ],
        },
      },
    },
    {
      type: 'S4', code: 'H5a',
      slots: {
        eyebrow: 'Garden calendar',
        h2: 'The ultimate calendar',
        months: monthsEn,
        numbered: true,
        points: [
          { text: 'Activity tracks for every plant' },
          { text: 'Anchored to your local frost dates' },
          { text: 'Tailored to the plants you actually grow' },
          { text: 'In-depth guides one tap away' },
        ],
      },
    },
    {
      type: 'S2', code: 'H5b',
      slots: {
        eyebrow: 'Garden calendar',
        h2: 'Your plants’ year. Tuned to your climate.',
        items: [
          { text: 'Your local frost dates and seasonal windows' },
          { text: 'One simple calendar for every plant.' },
          { text: 'Guides one tap away.' },
        ],
        visual: { kind: 'device', device: 'phone', tilt: 'right', img: { src: img.phoneTomat, alt: 'Tomato garden calendar with sowing, care, bloom, harvest and winter tracks' } },
        motion: 'rise',
        background: 'paper',
        backdrop: { img: deco(img.bgDrivhus), style: 'panel' },
      },
    },
    {
      type: 'S4', code: 'H5c',
      slots: {
        eyebrow: 'Garden calendar',
        h2: 'Every activity gathered for every plant',
        lead: 'Sowing, planting, pruning, blooming and harvest laid out clearly across the year — with short, relevant guides for each stage and month.',
        visual: {
          kind: 'devices',
          main: { src: img.kalTomat, alt: 'Tomato calendar on a tablet with every activity across the year' },
          side: [
            { src: img.kalTomatHost, alt: 'Tomato harvest guide' },
            { src: img.kalDahlia, alt: 'Dahlia watering guide for May and June' },
          ],
        },
      },
    },
    {
      type: 'S3', code: 'H6a',
      slots: {
        h2: 'You don’t have to memorize the entire season.',
        paintings: [deco(img.panKosmos)],
        lineOnly: true,
      },
    },
    {
      type: 'S2', code: 'H6',
      slots: {
        eyebrow: 'To-dos',
        h2: 'To-do lists that write themselves.',
        lead: 'Made for your exact plants',
        items: [
          { lead: 'The month at a glance', text: 'Your calendars automatically come together into one crisp, calm action list.' },
          { lead: 'Tap Done, Later or Not relevant', text: 'Keep track of what’s finished, what can wait and what doesn’t apply to you — without typing a single word.' },
          { lead: 'Clear guides just beneath the surface', text: 'Brief and fast up front, with the deeper why and how one tap away whenever you want it.' },
        ],
        check: false,
        flip: true,
        backdrop: { img: deco(img.panHortensia), style: 'full' },
        visual: { kind: 'device', device: 'tablet', tilt: true, img: { src: img.todo, alt: 'November to-dos in Trädgård with monthly overview and frost protection tasks' } },
      },
    },
    {
      type: 'S9', code: 'H7',
      slots: {
        theme: 'forest',
        roundels: [deco(img.cDahlia), deco(img.cRose), deco(img.cKrokus), deco(img.cLavendel)],
        statement: 'Trädgård is free',
        line: 'What used to take hours of research or expensive, clunky apps is now simple and free. Your plant list, plant cards, climate-based calendar and monthly to-dos cost nothing. For many gardeners, that’s all it takes to get far more joy out of the garden.',
        kicker: 'And that’s only the beginning.',
      },
    },
    {
      type: 'S5', code: 'H8',
      slots: {
        variant: 'index',
        background: 'mint',
        heading: 'Open the door to a new garden team',
        line: 'With Trädgård, anyone can now have a personal garden team that knows their garden and guides them through every season',
        link: { label: 'Meet your new garden team →', href: ROUTES.en.mentor },
        tags: teamTagsEn,
        mobileList: true,
      },
    },
  ],
};
