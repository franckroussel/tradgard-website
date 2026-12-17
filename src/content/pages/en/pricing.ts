/** /en/pricing · Specs & pricing (English). */
import type { Page } from '../../sections';
import { getSite } from '../../i18n';
import { crestEn } from '../../media';

const siteEn = getSite('en');
const Y = true;
const N = false;

export const page: Page = {
  title: 'Specs & pricing',
  sections: [
    {
      type: 'S7', code: 'P1',
      slots: {
        first: true,
        h2: 'Trädgård is free. No strings attached.',
        lead: 'Aspirant gives you everything most gardeners need. If you also want to use Trädgård as your garden’s memory with a full garden team at your side, there is a small annual fee.',
        crest: crestEn,
        cards: [],
        membership: [
          {
            name: 'Aspirant',
            badge: 'Available today · Free for all',
            featured: true,
            price: 'Free',
            per: 'Enough for most',
            look: 'paper',
            bullets: [
              'Full plant list, varieties & wishlist',
              'Plant cards & guides tailored to your climate zone',
              'Frost-anchored garden calendar & monthly to-dos',
              'Your beds, soil, light & active bed layout',
              'Private garden circles & The Garden Games',
            ],
            cta: siteEn.cta,
          },
          {
            name: 'Gardener',
            badge: 'Beta · Invite only',
            price: '€20/yr',
            per: 'The Enthusiast',
            look: 'mint',
            crest: true,
            text: 'For the enthusiast who wants more. Get The Garden Team — your own team that knows your garden, meets for seasonal Garden Councils and sketches bed layouts — plus your garden’s full memory: notes, 10,000 photos, year-by-year history and your member crest.',
            ctaNote: 'Free users can apply directly inside the app.',
          },
          {
            name: 'Master Gardener',
            badge: 'Coming in 2027',
            price: '€49/yr',
            per: 'The Master',
            look: 'forest',
            crest: true,
            text: 'Everything in Gardener — plus the visual studio for your garden: image creation, 3D border renderings, illustrated garden portraits, your personal year in review and later video visualizations from your garden.',
          },
        ],
        fine: 'All prices are per year incl. VAT. No credit card required to sign up. Full export and download of all your garden data anytime, free — on every tier.',
      },
    },
    {
      type: 'S4', code: 'P2',
      slots: {
        eyebrow: 'Specifications',
        h2: 'Everything included.',
        visual: {
          kind: 'table',
          columns: ['Aspirant', 'Gardener', 'Master Gardener'],
          groups: [
            {
              heading: 'Your garden',
              rows: [
                { label: 'Personal plant list, varieties, ratings & wishlist', cells: [Y, Y, Y] },
                { label: 'Extensive plant catalogue (missing one? Type it in and we’ll add it)', cells: [Y, Y, Y] },
                { label: 'Climate-tailored plant cards & care guides', cells: [Y, Y, Y] },
                { label: 'Climate- and frost-anchored garden calendar & monthly to-dos', cells: [Y, Y, Y] },
                { label: 'Zones, beds, soil, light & active bed layout', cells: [Y, Y, Y] },
              ],
            },
            {
              heading: 'Sharing & garden circles',
              rows: [
                { label: 'Private garden circles & plant sharing with family, neighbors & friends', cells: [Y, Y, Y] },
                { label: 'Friendly seasonal competitions (The Garden Games)', cells: [Y, Y, Y] },
              ],
            },
            {
              heading: 'Photos',
              rows: [
                { label: 'Plant, bed, bouquet & harvest photos', cells: ['~10', 'Up to 10,000', 'Up to 10,000'] },
                { label: 'Year-by-year photo comparisons of your beds', cells: [Y, Y, Y] },
                { label: 'Bouquets saved with their exact plant list', cells: [Y, Y, Y] },
              ],
            },
            {
              heading: 'Notes & history',
              rows: [
                { label: 'Personal notes & garden journal linked to plant, bed & date', cells: [N, Y, Y] },
                { label: 'Your own dates in the calendar & multi-year task history', cells: [N, Y, Y] },
                { label: 'Archived bed plans & bed notes year by year', cells: [N, Y, Y] },
              ],
            },
            {
              heading: 'The Garden Team',
              rows: [
                { label: 'The full Garden Team right inside the app — everyone knows your garden', cells: [N, Y, Y] },
                { label: 'Proactive help, Friday briefings & advice tuned to your climate', cells: [N, Y, Y] },
                { label: 'Seasonal Garden Council: your team meets, discusses your garden & shares advice', cells: [N, Y, Y] },
                { label: 'Bed layouts suggested and sketched by your garden team', cells: [N, Y, Y] },
                { label: 'Chat with anyone on your team about anything in your garden', cells: [N, Y, Y] },
                { label: 'Save great answers, guides & seasonal memory right on the plant', cells: [N, Y, Y] },
                { label: 'Connect your own AI (open MCP access)', cells: [Y, Y, Y] },
              ],
            },
            {
              heading: 'The Visual Studio (coming in 2027)',
              rows: [
                { label: 'Image creation & 3D renderings of your beds', cells: [N, N, Y] },
                { label: 'Illustrated garden & household portraits', cells: [N, N, Y] },
                { label: 'Your personal year-in-review recap', cells: [N, N, Y] },
                { label: 'Video visualizations from your garden (on the way)', cells: [N, N, Y] },
              ],
            },
            {
              heading: 'Membership & your data',
              rows: [
                { label: 'Member of The Society of Great Gardens', cells: [Y, Y, Y] },
                { label: 'Digital member crest & monthly badges', cells: [N, Y, '✓ (Master)'] },
                { label: 'Full export & download of all your data anytime', cells: [Y, Y, Y] },
              ],
            },
          ],
          note: 'Master Gardener arrives in 2027.',
        },
      },
    },
    {
      type: 'S4', code: 'P3',
      slots: {
        eyebrow: 'Q&A',
        h2: 'What most people ask.',
        background: 'sand',
        visual: {
          kind: 'faq',
          groups: [
            {
              heading: 'Pricing, business & data',
              items: [
                {
                  q: 'Do I have to pay to use Trädgård?',
                  a: [
                    'No. Our free tier (Aspirant) is a complete garden app with your plant list, climate-tailored plant cards and guides, frost-anchored calendar, monthly to-dos, beds and private garden circles — stronger than most paid apps on its own.',
                    'A membership only comes in if you want deeper personal features like The Garden Team, multi-year notes and room for thousands of photos.',
                  ],
                },
                {
                  q: 'How do you make money?',
                  a: [
                    'We hope many gardeners will choose to support Trädgård by becoming paying members (Gardener or later Master Gardener).',
                    'At the same time, Trädgård is built by a very small team with low overhead in a new era of great tools. That lets us craft genuinely good software without raising huge venture rounds — and without ever selling ads or user data.',
                  ],
                },
                {
                  q: 'Can I take all my data with me?',
                  a: [
                    'Yes. You can export and download all of your garden data — plants, varieties, beds, notes, dates and photos — anytime, completely free and with zero friction.',
                    'If you ever cancel a membership, nothing is deleted or locked away. We want to win by delivering the best garden experience, never by locking in your data.',
                  ],
                },
              ],
            },
            {
              heading: 'The Garden Team & AI',
              items: [
                {
                  q: 'Can’t I just ask ChatGPT or Claude?',
                  a: [
                    'You certainly can — and for a quick one-off question they’re great. The problem is that a standard AI chat doesn’t know your garden:',
                    { lead: '1. Repeating context is exhausting:', text: 'Your exact variety, soil type, afternoon shade and last year’s mildew is already a lot for one plant. Multiply that by 20, 50 or 200 plants and nobody bothers.' },
                    { lead: '2. You can’t ask the best questions:', text: '“What should I do this weekend?” or “Did I forget anything?” are hard for an AI that doesn’t know what you grow, which climate zone you’re in or what you’ve already done.' },
                    { lead: '3. Great answers get buried in endless chats:', text: 'A chat forgets your garden between conversations, and the gems vanish in long threads. Trädgård brings plants, guides, frost calendar and your own garden team together in one calm place that remembers season to season.' },
                    { lead: 'Even better together:', text: 'If you’d also like to use your own preferred AI (like ChatGPT or Claude), you can always connect it directly to your Trädgård garden via MCP — completely free.' },
                  ],
                },
                {
                  q: 'Do I have to set up anything technical to get The Garden Team?',
                  a: [
                    'No. Every gardener deserves a team that knows their garden — without technical setup.',
                    'As a Gardener member, the entire Garden Team is ready right inside Trädgård from day one. And if you also want to connect your own external AI (such as ChatGPT or Claude) to your garden data via MCP, that door is open too.',
                  ],
                },
              ],
            },
            {
              heading: 'Getting started & photos',
              items: [
                {
                  q: 'Can I use my camera to snap plants and import them?',
                  a: [
                    'Plant lookup is already built right into most phones — on iPhone, for example, you can simply tap the info button in the Photos app on a plant picture and get the name immediately.',
                    { lead: 'Upload photos as a Gardener:', text: 'With a Gardener membership, you can also upload photos directly to your garden team inside Trädgård to identify plants, spot issues and add them straight to your garden.' },
                    { lead: 'Take photos straight from your phone:', text: 'Use your camera to link photos to your plants, varieties, beds, bouquets and harvests. The ~10 photos included in Aspirant work with every photo feature so you can try everything at your own pace.' },
                    { lead: 'Import via your own AI or paste a list:', text: 'You can also connect your own AI (like ChatGPT or Claude) via MCP and drop in photos, seed packets or receipts — or import an existing plant list from Notes or Excel in seconds.' },
                  ],
                },
                {
                  q: 'Do I have to enter my whole garden on day one?',
                  a: [
                    'No. Start with five plants — or import a list you already have — and you immediately get climate-tailored plant cards, a calendar and monthly to-dos.',
                    'Beds, layouts, personal notes, photos and sharing are completely optional and ready whenever you feel like it.',
                  ],
                },
              ],
            },
            {
              heading: 'Community & background',
              items: [
                {
                  q: 'What is The Society of Great Gardens?',
                  a: [
                    'The Society of Great Gardens is the society behind Trädgård — created from a simple wish for a world with more and better gardens.',
                    'Here we share our manifesto, the ideas behind the project and the story of the people building it.',
                  ],
                  link: { label: 'Read about The Society of Great Gardens →', href: '/society' },
                },
                {
                  q: 'Is this another social network or Instagram for gardens?',
                  a: [
                    'No. Trädgård has no public feed and no algorithm.',
                    'Think of it as a private group chat for your garden — only far better. You share photos, comments, bouquets and tips inside a small circle of real garden friends and family, with every plant, variety and bed detail automatically attached.',
                  ],
                },
                {
                  q: 'Why is it called Trädgård?',
                  a: [
                    'The team behind it is half Danish and half Swedish. Trädgård means “garden” in Swedish — we love its warm Nordic ring, and it travels well around the world.',
                  ],
                },
                {
                  q: 'Are more countries and climate zones coming?',
                  a: [
                    'Yes. We started in Denmark and Sweden and are expanding steadily to many more countries, regions and climate zones.',
                  ],
                },
                {
                  q: 'How many plants are in the catalogue?',
                  a: [
                    'In principle, an endless number. We’ve already written thorough calendars and guides for the vast majority of common garden plants — and if one is missing, just type it in and we’ll add it as quickly as possible.',
                  ],
                },
              ],
            },
          ],
        },
      },
    },
  ],
};
