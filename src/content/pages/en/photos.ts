/** /en/photos · Photos (English). */
import type { Page } from '../../sections';
import { getSite, ROUTES } from '../../i18n';
import { img, deco } from '../../media';

const siteEn = getSite('en');

export const page: Page = {
  title: 'Photos',
  sections: [
    {
      type: 'S1', code: 'B1',
      slots: {
        theme: 'paper',
        eyebrow: 'Photos',
        h1: 'Gardens and pictures have belonged together for centuries',
        lead: 'From watercolour paintings to landscape photography, the garden has always been a beloved subject. Photos deepen the joy for yourself — and when they’re automatically linked to plant, bed and date, they’re effortless to find again.',
        cta: siteEn.cta,
        visual: { kind: 'collage', img: deco(img.b1Collage) },
      },
    },
    { type: 'S9', code: 'B1-break', slots: { theme: 'sand', statement: 'No more scrolling through 4,812 photos to find the dahlia border.' } },
    {
      type: 'S2', code: 'B1-billeder',
      slots: {
        eyebrow: 'Photos',
        h2: 'Your favorite photos find their home.',
        lead: 'Linked to the plant, the bed and the date.',
        visual: {
          kind: 'polaroids',
          layout: 'ropes',
          items: [
            { img: deco(img.fpBuketSofia), caption: 'Bouquet, Aug' },
            { img: deco(img.fpHostJordbaer), caption: 'Strawberry harvest' },
            { img: deco(img.fpRanunkel), caption: 'Ranunculus' },
            { img: deco(img.fpDahliabedet), caption: 'Dahlia border' },
            { img: deco(img.fpFloks), caption: 'Annual phlox' },
            { img: deco(img.fpLavendelbedet), caption: 'Lavender bed' },
            { img: deco(img.fpQueenOfSweden), caption: 'Queen of Sweden' },
            { img: deco(img.fpCosmosbed), caption: 'Cosmos border' },
          ],
        },
        backdrop: { img: deco(img.bgFloks), style: 'full' },
      },
    },
    {
      type: 'S2', code: 'B1-buketter',
      slots: {
        eyebrow: 'Bouquets',
        h2: 'Your bouquets live on for years.',
        lead: 'Attach the plant list to the photo — so you know what to sow again.',
        visual: {
          kind: 'bouquet',
          photo: { src: img.fpBuketBord, alt: 'Summer bouquet on a table with dahlias, zinnias and garden flowers' },
          title: 'In the bouquet',
          items: [
            { img: deco(img.tZinnia), label: 'Zinnia' },
            { img: deco(img.cDahlia), label: 'Dahlia' },
            { img: deco(img.fSommerfloks), label: 'Phlox' },
            { img: deco(img.tCosmos), label: 'Cosmos' },
          ],
        },
        flip: true,
        backdrop: { img: deco(img.bgPaeon), style: 'full', mirror: true },
      },
    },
    {
      type: 'S2', code: 'B1-host',
      slots: {
        eyebrow: 'Harvest',
        h2: 'Harvesting is fun all over again.',
        lead: 'The day you pick it — and when you stumble across the photo six months later.',
        visual: {
          kind: 'polaroids',
          layout: 'scatter',
          items: [
            { img: deco(img.fpHostGulerod), caption: 'July · carrots' },
            { img: deco(img.fpHostTomat), caption: 'Aug · tomato harvest' },
            { img: deco(img.fpHostAgurk), caption: 'July · cucumbers' },
          ],
          note: '… and just as fun to rediscover in January.',
        },
        backdrop: { img: deco(img.bgGraeskar), style: 'full' },
      },
    },
    {
      type: 'S2', code: 'B1-aar',
      slots: {
        eyebrow: 'Year by year',
        h2: 'Same spot. Year 1, 3 and 5.',
        lead: 'Watch your borders mature — side by side.',
        visual: {
          kind: 'years',
          labels: ['Year 1', 'Year 3', 'Year 5'],
          imgs: [
            { src: img.fpAar1, alt: 'The garden in year 1' },
            { src: img.fpAar3, alt: 'The garden in year 3' },
            { src: img.fpAar5, alt: 'The garden in year 5' },
          ],
        },
        flip: true,
        backdrop: { img: deco(img.bgRoser), style: 'full', mirror: true },
      },
    },
    {
      type: 'S4', code: 'B1-share',
      slots: {
        h2: 'Photos are a joy to share with friends and family.',
        visual: {
          kind: 'people',
          style: 'tilted',
          items: [
            { img: deco(img.avLush), name: 'Mats' },
            { img: deco(img.avFreckledCarrot), name: 'Ella' },
            { img: deco(img.avElderly), name: 'Greta' },
            { img: deco(img.avHarvestSelfie), name: 'Björn' },
          ],
        },
        points: [
          { lead: 'Watch your beds mature over the years', text: 'Compare six months with four years side by side and follow how your garden evolves.' },
          { lead: 'Rescued from your camera roll', text: 'Tap any plant or bed to see its complete photo history. No more digging through ten thousand phone photos.' },
          { lead: 'Save bouquets with their exact recipe', text: 'Tag the varieties in your favorite cutting-garden bouquet so you can recreate it next summer.' },
          { lead: 'Show your garden to your garden team', text: 'Share a photo with your team to identify an unknown plant, catch a disease early or ask what to do — with your whole garden as context.' },
        ],
        columns: 4,
        link: { label: 'See how sharing works →', href: ROUTES.en.sharing },
        background: 'mint',
      },
    },
  ],
};
