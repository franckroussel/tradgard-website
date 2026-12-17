/** /en/sharing · Sharing (English). */
import type { Page } from '../../sections';
import { ROUTES } from '../../i18n';
import { img, deco } from '../../media';

export const page: Page = {
  title: 'Sharing',
  sections: [
    {
      type: 'S4', code: 'D2',
      slots: {
        first: true,
        eyebrow: 'Garden circles',
        h2: 'The joy of gardening grows when you share it.',
        lead: 'Show what thrived, trade honest notes on varieties and follow along with friends and family. A small, private circle. No algorithm.',
        visual: {
          kind: 'people',
          style: 'cards',
          items: [
            { img: deco(img.avMetteLavendel), name: 'Mette', place: 'Cottage Garden' },
            { img: deco(img.avJonasArtiskok), name: 'Jonas', place: 'The Allotment' },
            { img: deco(img.avHarvestSelfie), name: 'Ane & Per', place: 'Orchard House' },
            { img: deco(img.avElderly), name: 'Lis', place: 'The Balcony' },
          ],
        },
        points: [
          { lead: 'Share in one tap', text: 'Send a plant, your rating or a bed plan — without writing a long explanation.' },
          { lead: 'Your own garden circle', text: 'Friends can browse your plants, beds and photos. No public feed.' },
          { lead: 'Friendly competitions', text: 'Bragging rights for the year’s first tomato, tallest sunflower or best bouquet.' },
        ],
        columns: 3,
        background: 'mint',
      },
    },
    { type: 'S9', code: 'D2-break', slots: { theme: 'forest', statement: 'Share your garden with the five people who actually care.' } },
    {
      type: 'S2', code: 'D1',
      slots: {
        eyebrow: 'Micro-sharing',
        h2: 'Share your garden with your own small circle',
        items: [
          { lead: 'Plant list, favorites & wishlist', text: 'Show which varieties succeeded, your personal ratings and what you’re dreaming of for next year.' },
          { lead: 'Garden journal with photos & plant details', text: 'Share little moments from the beds — automatically linked to the plant and the date.' },
          { lead: 'Comments & honest tips', text: 'Swap advice, seeds and experiences right on each other’s posts and plants.' },
          { lead: 'A small, trusted circle', text: 'Share your garden with the friends and family you actually look forward to showing it to.' },
        ],
        line: 'No public feed. No algorithm.',
        visual: {
          kind: 'device',
          device: 'tablet',
          bleed: true,
          img: { src: img.delFrugtparkenKreds, alt: 'Shared garden in Trädgård showing plant list, journal and circle' },
          overlay: { src: img.delDahliaFeed, alt: 'Shared dahlia journal post with photo, note and comment field' },
        },
        motion: 'rise',
        background: 'sand',
      },
    },
    {
      type: 'S2', code: 'D3',
      slots: {
        eyebrow: 'Share what worked',
        h2: 'Which tomatoes did you love this year?',
        lead: 'Share a bouquet with the plant list behind it, or your varieties with ratings and photos. Friends see exactly what worked — and you see what they’re planning for next year.',
        items: [
          { text: 'Bouquets with the plant list. Everyone can see what’s in it — and find the varieties themselves.' },
          { text: 'Varieties with your rating. Stars, notes and your own photos for every variety.' },
          { text: 'Next year’s plans. Trade wishlists, seeds and ideas inside your garden circle.' },
        ],
        visual: { kind: 'device', device: 'tablet', tilt: true, img: { src: img.delTomatVarieties, alt: 'Tomato card in Trädgård with varieties, notes and ratings' } },
        flip: true,
      },
    },
    {
      type: 'S3', code: 'Havelegene',
      slots: {
        eyebrow: 'The Garden Games',
        h2: 'Create fun, private competitions',
        lead: 'Bragging rights for the tallest sunflower. Start a seasonal challenge in seconds — photos, standings and friendly teasing with real plants in real gardens.',
        paintings: [deco(img.heroSolsikke)],
        card: {
          kind: 'game',
          img: deco(img.pSolsikke),
          title: 'The Garden Games',
          name: 'Tallest sunflower',
          meta: 'Family · 4 participants · decided in September',
          standingsLabel: 'Standings',
          standings: [['Ella, age 9', '2.84 m'], ['Grandpa', '2.61 m'], ['You', '1.95 m']],
          note: 'Names and measurements are examples.',
        },
      },
    },
    {
      type: 'S7', code: 'Dyst',
      slots: {
        variant: 'pictures',
        h2: 'What will you compete on?',
        cards: [
          { text: 'Who spots the first snowdrop blooming?', img: deco(img.heroVintergaek) },
          { text: 'Most days from first to last cucumber.', img: deco(img.panAgurk) },
          { text: 'Who harvests the first strawberry?', img: deco(img.heroJordbaer) },
          { text: 'Who picks the first ripe tomato?', img: deco(img.heroTomat) },
          { text: 'Most “firsts” logged across the season.', img: deco(img.panKosmos) },
          { text: 'Who grows the tallest sunflower?', img: deco(img.heroSolsikke) },
        ],
        link: { label: 'Who is Trädgård made for? →', href: ROUTES.en.who },
      },
    },
  ],
};
