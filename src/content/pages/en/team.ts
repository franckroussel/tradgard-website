/** /en/team · Your garden team (English). */
import type { Page, S6Chat } from '../../sections';
import { getSite } from '../../i18n';
import { img, deco } from '../../media';

const siteEn = getSite('en');

const mentorsEn = {
  mentor: { name: 'The Mentor', img: img.avatarMentoren },
  architect: { name: 'The Architect', img: img.avatarArkitekten },
  caveman: { name: 'The Caveman', img: img.avatarHulemanden },
  botanist: { name: 'The Botanist', img: img.avatarBotanikeren },
};

type M = keyof typeof mentorsEn;
const chat = (who: M, eyebrow: string | undefined, h2: string, question: string, answer: string, extra: Partial<S6Chat> = {}): S6Chat => ({
  ...(eyebrow ? { eyebrow } : {}),
  h2,
  questionLabel: 'You ask',
  question,
  answerLabel: `${mentorsEn[who].name} replies`,
  answer,
  mentor: deco(mentorsEn[who].img),
  ...extra,
});

export const page: Page = {
  title: 'Your garden team',
  sections: [
    {
      type: 'S1', code: 'M1',
      slots: {
        theme: 'forest',
        eyebrow: 'Your garden + AI',
        h1: 'Meet your new garden team',
        visual: {
          kind: 'family',
          img: { src: img.haveholdetFamilie, alt: 'Family portrait of your garden team: The Mentor, The Architect, The Caveman and The Botanist' },
          members: [
            { label: 'The Mentor', detail: '“Frost Tuesday, my friend. The fig tree needs to come inside.”' },
            { label: 'The Architect', detail: '“Bare soil from November to May is a waste of a good border.”' },
            { label: 'The Caveman', detail: '“Water. Now. Not tomorrow.”' },
            { label: 'The Botanist', detail: '“This week’s three tasks, in the order your garden needs them.”', active: true },
          ],
        },
      },
    },
    {
      type: 'S9', code: 'M2b',
      slots: {
        theme: 'paper',
        eyebrow: 'AI today',
        statement: 'Your AI chat is already remarkable. But it expects you to be great at asking questions.',
      },
    },
    {
      type: 'S2', code: 'M3',
      slots: {
        eyebrow: 'The problem',
        h2: 'It doesn’t know your garden.',
        visual: {
          kind: 'points',
          items: [
            { lead: 'Repeating context is exhausting', text: 'Your exact variety, soil type, afternoon shade and last year’s mildew is already a lot for one plant. Multiply it across an entire garden and nobody bothers.' },
            { lead: 'You can’t ask the best questions', text: '“What should I do this weekend?” or “Did I forget anything?” are hard for an AI that doesn’t know what you grow or what you’ve already done.' },
            { lead: 'Great advice gets buried in endless chats', text: 'A chat forgets your garden between conversations, and the gems disappear in long threads. So you end up asking the same hard questions again and again.' },
          ],
        },
        background: 'sand',
      },
    },
    {
      type: 'S9', code: 'M5',
      slots: {
        theme: 'forest',
        eyebrow: 'What your garden team can help you with',
        statement: 'From “what should I do this weekend?” to “redesign my border”.',
      },
    },
    {
      type: 'S6', code: 'M5a',
      slots: chat('mentor', 'Just ask simply', 'Simple questions. Surprisingly sharp answers.',
        '"What should I do in the garden this weekend?"',
        'Three things stand out this weekend: pinch your ‘Café au Lait’ dahlias in the south border for bushier plants, tuck straw under the strawberries before Tuesday’s rain, and give the peas on the trellis a string to climb. Everything else can wait until next week.'),
    },
    {
      type: 'S6', code: 'M5b',
      slots: {
        eyebrow: 'A Friday briefing, tied to the weather',
        h2: 'Let your team reach out to you.',
        questionLabel: 'You ask',
        question: '"Give me a simple update every Friday on what needs doing in the garden, please."',
        answerLabel: 'The Caveman replies',
        answer: 'Sun Saturday. Wind Sunday. Stake delphiniums now. Pick courgettes before they get huge. Don’t water clay bed — rain Monday.',
        mentor: deco(mentorsEn.caveman.img),
        flip: true,
        background: 'sand',
      },
    },
    {
      type: 'S6', code: 'M5c',
      slots: chat('architect', 'Design & new plant ideas', 'Get suggestions that actually fit your garden — and your taste.',
        '"My garden feels a bit empty in spring — what am I missing?"',
        'Your garden peaks in July, but spring is quiet — especially in the front border. Repetition is what pulls a garden together: you already have geranium ‘Rozanne’ and purple salvia thriving by the patio. Repeat them along the front border and weave early botanical tulips between them, and the bed wakes up six weeks earlier. Want me to draft an autumn planting plan and add it to your calendar?'),
    },
    {
      type: 'S6', code: 'M5d',
      slots: chat('botanist', 'Reminders before the best varieties sell out', 'Catch narrow ordering windows based on your own wishlist.',
        '"Is there anything I should order soon?"',
        'Your tulips are blooming right now — which is actually the best time to plan next spring. You can see what works: ‘Queen of Night’ by the patio looks striking, while ‘Apricot Beauty’ gets lost in the front bed. Plan the bulbs now and order in early summer before the sought-after varieties sell out. Want me to build a wishlist from your favorites and remind you in early June?',
        { flip: true, background: 'sand' }),
    },
    {
      type: 'S6', code: 'M5e',
      slots: chat('mentor', 'Save great answers', 'Save great answers right on the plant — waiting for you next season.',
        '"How do I overwinter my dahlias?"',
        'Lift your ‘Café au Lait’ and ‘Wizard of Oz’ once the foliage blackens after the first frost. Let the tubers dry for a couple of days, then store them in crates with dry peat or wood shavings in your unheated cellar — check for rot in January. Shall I save this guide right on your dahlias and remind you when the first frost approaches?',
        { lead: 'Every answer and note builds your garden team’s memory — with seasonal recaps and “Last year you did …” tips for next year.' }),
    },
    {
      type: 'S6', code: 'M5f',
      slots: chat('mentor', 'Kitchen garden bed plans', 'Say what you feel like growing — your team solves the puzzle.',
        '"I’d love to grow brassicas and lettuce this year — how should I lay it out?"',
        'You had kale in Bed 2 last year, so let’s rotate brassicas to Bed 1 to protect your soil. Put the lettuce in the light dappled shade of Bed 3 so your tall runner beans don’t crowd it out, with a few marigolds along the edge to deter pests. Here’s a ready layout for your three raised beds — shall I save it to your beds?',
        { flip: true, background: 'sand' }),
    },
    {
      type: 'S6', code: 'M5g',
      slots: chat('architect', '3D sketches of your borders', 'See colors and structure across the seasons before you dig.',
        '"What do you think of my new perennial border?"',
        'Great height at the back, but there’s a bloom gap in June and the yellow rudbeckia sits right up against the orange echinacea. Shift the rudbeckia one step west and tuck three catmints in front. Want me to render a 3D sketch so you can see the colors and structure in May, July and October before the spade hits the soil?'),
    },
    {
      type: 'S6', code: 'M5h',
      slots: chat('botanist', 'Set up your garden in 10 minutes', 'Drop in photos, receipts and notes — and watch your plant list build itself.',
        '"Here are photos of my beds and a couple of nursery receipts — can you help me get my garden organized?"',
        'I found 23 plants in the photos and 11 varieties on the receipts, and added them all to your plant list. Open Trädgård and your whole garden is ready — with plant cards, calendar and to-dos prepared for every single plant.',
        { flip: true, background: 'sand' }),
    },
    {
      type: 'S6', code: 'M5i',
      slots: chat('mentor', 'What plant is this?', 'Snap a photo — get name, variety and diagnosis.',
        '"What plant is this — and why are the leaves getting brown spots?"',
        'That’s a dahlia — judging by the bloom, ‘Café au Lait’, which you already have two of in the raised bed. The brown spots look like leaf spot, which thrives in damp weather. Remove affected leaves, water at the base instead of overhead and give it more airflow. Want me to add it to your plant list and remind you to check again in two weeks?',
        { questionPhoto: { src: img.fCafe, alt: 'Photo of a Café au Lait dahlia in the garden' } }),
    },
    {
      type: 'S2', code: 'M4',
      slots: {
        eyebrow: 'The Garden Team',
        h2: 'No awkward prompts. Just clear answers written for you',
        items: [
          { text: 'The entire team knows your plants, your beds and your climate' },
          { text: 'Proactive help, gentle check-ins and timely reminders' },
          { text: 'Switch between The Botanist, The Mentor, The Caveman and The Architect whenever you like' },
          { text: 'Save great answers, bed layouts and inspiration directly to your garden' },
        ],
        visual: {
          kind: 'device',
          device: 'tablet',
          bleed: true,
          img: { src: img.haveholdetChat, alt: 'The Garden Team in Trädgård on a tablet with conversations and folders' },
        },
        motion: 'rise',
      },
    },
    {
      type: 'S2', code: 'M7',
      slots: {
        eyebrow: 'Personal notes',
        h2: 'Trädgård makes working with your garden team effortless',
        items: [
          { text: 'Capture quick notes in seconds. What bloomed early, what wilted in the heat, what you moved — linked to the right plant, bed and date.' },
          { text: 'Give your team real facts. Every observation feeds straight into your team’s context, turning broad advice into guidance built on your soil, weather and varieties.' },
          { text: 'Spot what you didn’t know to ask. Your garden team connects the dots and surfaces patterns, hidden causes and smarter moves.' },
          { text: 'All neatly placed in your calendar. Your actual sowing, bloom and harvest dates side by side with the seasonal plan.' },
        ],
        visual: {
          kind: 'monthnames',
          img: { src: img.noter, alt: 'Garden notes in Trädgård sorted by month and plant' },
          names: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
        },
        flip: true,
        background: 'sand',
      },
    },
    {
      type: 'S6', code: 'M7b',
      slots: chat('architect', undefined, 'Your team can sketch layouts and guide your borders',
        '"Create a spring layout for the round bed using what I already have."',
        'Tulips in the center, hardy geraniums along the edge and room for two new perennials. The layout is now saved on your bed card.',
        {
          lead: 'Draw a bed in seconds — shape, dimensions and sun. Ask your team for a layout from your own plants, placed plant by plant and ready to tweak.',
          phone: { src: img.bede, alt: 'The round bed in Trädgård with photos, dimensions and a plant-by-plant spring layout' },
        }),
    },
    {
      type: 'S9', code: 'M8',
      slots: {
        theme: 'forest',
        eyebrow: 'Your garden’s history',
        statement: 'The best time to start was five years ago. The second best is today.',
        line: 'Whether you love or hate yellow, what actually thrives in your north corner, and which varieties were worth growing. There are a thousand things about your garden only you know. That knowledge only lasts if you keep it — and Trädgård makes it a joy.',
      },
    },
    {
      type: 'S10', code: 'M10',
      slots: {
        h2: 'Free at its core. Forever.',
        line: 'When you want Trädgård as a shared memory with your garden team and a home for your notes and multi-year history, join The Society of Great Gardens.',
        cta: siteEn.cta,
        fine: 'Your data is yours. Export for free — always.',
        fan: [deco(img.pLavendel), deco(img.jul), deco(img.pSolsikke), deco(img.apr), deco(img.pTomat)],
      },
    },
  ],
};
