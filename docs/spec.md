# Trädgård website — implementation spec

Dec 12, 2026 · @Franck Roussel Rasmussen

## Purpose and how to use this spec

This spec turns the V4 design canvas into a buildable Danish marketing site of 6 pages. Claude Code and other agents build it in a new repository. Each page is assembled from 10 reusable section types (S1–S10), each designed for desktop and mobile.

- **Source of truth for copy:** the page maps in this doc (V5 copy, 12 Dec 2026). The canvas is the visual reference only: [Trädgård website V4](https://claude.ai/artifact/85zjnjVoBXBT9BGDmYx9ay).
- **Source of truth for look:** the design tokens and section types below. Never copy inline styles from the canvas HTML.
- **Section codes** (H1, M5a, W2b …) match the badges on the canvas, so feedback and tickets can point at the same thing.
- **Done means:** every section passes at 360, 390, 768, 1024 and 1440 px wide, with no horizontal scroll, and Lighthouse mobile scores 90+ for performance and accessibility.
- **Out of scope for v1:** sign-up and login flows (the CTA links to the app), a CMS, other languages. The Swedish version reuses everything with its own copy and crest.

### Standing content rules

- The main CTA is always "Opret din have" (one button, with "Log ind" beside it in the header).
- Trädgård is free. Membership of The Society of Great Gardens (69 kr./år) is optional and is never shown as required.
- Show the localized crest only (the Danish crest in Denmark), upright and large, never tilted.
- Keep it calm: no icon overload, no stacked badges and boxes. One message per section.

## Stack, structure and build rules

Build a static site with Astro, one component per section type, and plain CSS with custom properties. No UI framework is needed; the few interactive parts are small vanilla scripts.

| Area | Rule |
| --- | --- |
| Framework | Astro (static output), TypeScript, deploy to any static host |
| Styling | Global `tokens.css` (custom properties) + one scoped stylesheet per section component. No inline styles, no Tailwind |
| Content | One `src/content/pages/<page>.ts` file per page: an ordered list of sections, each `{ type, code, slots }`. Copy lives only there |
| Approach | Mobile-first: write the 360 px layout first, then add `min-width` queries |
| Breakpoints | `--bp-tablet: 768px`, `--bp-desktop: 1024px`, `--bp-wide: 1280px`. Content max width 1136 px |
| Images | Astro `<Image>`/`<Picture>`, AVIF + WebP, explicit width and height, `loading="lazy"` below the first screen, art-directed crops for mobile where a section says so |
| Fonts | Self-host Fraunces (400, 500, 600, italic 400), Inter (400, 500, 600), Caveat (500, 600) as WOFF2, `font-display: swap`, preload Fraunces 500 and Inter 400 |
| Motion | CSS only. Every animation is wrapped in `@media (prefers-reduced-motion: no-preference)` |
| Accessibility | Semantic headings (one h1 per page), alt text on every content image, 44 px minimum tap targets, AA contrast, visible focus ring |
| Pages | `/` Højdepunkter · `/mentor` Få en mentor · `/billeder` · `/deling` · `/hvem` Hvem er det til · `/pris` Specifikationer & pris |
| Testing | Playwright screenshots of each page at 360, 390, 768, 1024, 1440 px in CI; a test that fails on horizontal overflow |

Suggested folder layout:

```
src/
  styles/tokens.css, base.css
  components/sections/S1Hero.astro … S10CtaBand.astro
  components/ui/Header, Footer, Button, HangTag, ChatBubble, Crest
  content/pages/hojdepunkter.ts, mentor.ts, billeder.ts, deling.ts, hvem.ts, pris.ts
  pages/index.astro, mentor.astro, …
public/ or src/assets/  img/, crest/, personas/, mentors/
```

## Design tokens

All colours, type sizes and spacing come from these tokens, taken from the most-used values on the V4 canvas. Mobile values apply below 768 px; desktop values from 1024 px; tablet interpolates with `clamp()`.

### Colour

| Token | Hex | Use |
| --- | --- | --- |
| `--ink` | #1f3a2e | Headlines, primary button, dark text |
| `--green` | #2f6b4f | Eyebrows, links, check marks, active nav |
| `--paper` | #fbf7ec | Default page background |
| `--card` | #fdf9ef | Cards, hang tags, chat answers |
| `--sand` | #f3ecdc | Alternate section background |
| `--mint` | #e9f0e3 | Light green section background |
| `--forest` | #14261e | Dark statement sections |
| `--forest-2` | #16211c | Device frames |
| `--text` | #43594f | Body text |
| `--text-soft` | #6b7a72 | Captions, labels |
| `--rule` | #e2d6bc | Hairlines and dividers |
| `--placeholder` | #d9ccb0 | Image placeholder fill |
| `--rope` | #a0826a | Hang-tag rope and strings |
| `--clay` | #b0703a | Quote marks, the ✕ in challenge lists |
| `--on-dark` | #fbf7ec / #b8d0c1 / #8fc39f | Headline / body / eyebrow on dark |

### Type

| Token | Font | Mobile | Desktop | Line height |
| --- | --- | --- | --- | --- |
| `--display` (h1) | Fraunces 500, tracking -0.035em | 40 px | 64–80 px | 1.0 |
| `--h2` | Fraunces 500, tracking -0.03em | 30 px | 48–56 px | 1.05 |
| `--h3` | Fraunces 500 | 22 px | 26–34 px | 1.15 |
| `--statement` (dark breaks) | Fraunces 500 | 32 px | 60 px | 1.05 |
| `--quote` | Fraunces italic 400 | 23 px | 34 px | 1.25 |
| `--lead` | Inter 400 | 17 px | 19–20 px | 1.5 |
| `--body` | Inter 400 | 16 px | 16–17 px | 1.55 |
| `--small` | Inter 400 | 13.5 px | 14–15 px | 1.45 |
| `--eyebrow` | Inter 600, uppercase, tracking 0.16em | 12 px | 12 px | 1.2 |
| `--hand` | Caveat 600 (tag labels, "Du spørger bare …") | 21 px | 25 px | 1.0 |

### Space, shape, depth and motion

- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px. Section padding is 64 px top/bottom and 20 px sides on mobile, 110 px and 32 px on desktop.
- **Radii:** buttons 999 px, cards 20–28 px, devices 34 px (inner screen 20 px), persona arch `140px 140px 18px 18px`, big round cards 44 px.
- **Shadows:** `--shadow-card: 0 30px 60px -36px rgba(31,58,46,.5)`; `--shadow-float: 0 40px 80px -36px rgba(31,58,46,.55), 0 8px 20px rgba(31,58,46,.10)`.
- **Button:** pill, min height 52 px (44 px on mobile), padding 0 28 px, `--ink` background, Inter 600 16 px.
- **Motion:** ease-in-out; hang-tag sway 4–5.6 s; crossfades 1–1.5 s; portrait swap cycle 36 s (6 s per window). Nothing moves when reduced motion is set.

## Section-type library

Every section on the site is one of 10 types. Each type below lists its slots, its desktop and mobile layout, and where it is used. A page may set a type's background (paper, sand, mint, forest) and flip text left or right; nothing else varies per section.

### S1 Hero

- **Slots:** crest (optional), eyebrow, h1, lead, CTA, secondary link, visual (screenshot, typing chat or persona chooser).
- **Desktop:** two columns, text 470 px left, visual right anchored to the bottom edge so it runs into the next section. Height about 720 px. Background: mint gradient or forest.
- **Mobile:** one column, text centred, crest 120 px, h1 40 px, CTA full width up to 320 px. Visual below at max 340 px wide, still anchored to the bottom edge. No fixed height.
- **Used in:** H1, M1, W1 (with the persona chooser as visual), B1 (with the polaroid collage).

### S2 Split: text + visual

- **Slots:** eyebrow, h2, lead, check list (3–5 items), CTA or link, visual (device mock-up, screenshot, painting).
- **Desktop:** two columns 1fr 1fr, gap 64–80 px; visual may bleed off the page edge. Text side alternates per page rhythm.
- **Mobile:** text first, visual below at full width (device max 340 px, centred). Bleeding visuals are cropped inside the section, never wider than the screen.
- **Used in:** H2, H5b, H6, M3, M4, M7, M7b, D3, Billeder sub-sections.

### S3 Watercolour backdrop

- **Slots:** background painting (or a crossfading set), eyebrow, h2, lead, list, optional floating card.
- **Desktop:** painting covers the section; a horizontal cream gradient (opaque left, clear right) keeps text readable; text column max 500 px.
- **Mobile:** use a portrait crop of the painting placed at the bottom of the section; a vertical gradient (cream top, clear bottom) keeps text on cream. Floating cards are hidden or placed under the text at 85% scale. Min height removed.
- **Used in:** H4 (scroll-driven crossfade of 4 paintings), H6b, H9, Deling "Havelegene".

### S4 Centred intro + wide strip

- **Slots:** eyebrow, h2, lead, footnote, strip (month columns, plant cards, screenshot collage, polaroids, circle avatars).
- **Desktop:** centred text max 860 px, then the strip at full page width (tilted card wall, 12 month columns, collage).
- **Mobile:** centred text, then the strip as a horizontal scroll-snap row (month columns 56 px wide, cards 140 px) or a scaled-down collage. Never stack 12 items vertically.
- **Used in:** H3, H5a, H5c, D2, Billeder collages.

### S5 Hang-tag string

- **Slots:** optional heading, 4–7 tags (image or icon, Caveat label, one short line, link).
- **Desktop:** rope drawn as an SVG curve across the full width (`M0 8 Q600 80 1200 8`); tags hang from it with strings of varying length and sway gently.
- **Mobile:** two options per use. Index strings (H1b, H8, M1b) keep the rope and become a horizontal scroll-snap row with tags at 96 px wide. Benefit strings (Hvem) drop the rope and become a 2-column card grid.
- **Used in:** H1b, H8, M1b, W2b–W7b.

### S6 Chat example

- **Slots:** eyebrow, h2, short lead, user question (dark bubble, "Du spørger bare" label), mentor answer (light card with mentor avatar and Caveat name "Holger svarer"), optional photo in the question.
- **Desktop:** grid 5fr 6fr: text left, chat right. Avatar 128 px.
- **Mobile:** text first, then the chat at full width; avatar 64 px beside the answer; bubbles max 92% wide. Answers longer than 8 lines get a "Læs hele svaret" toggle.
- **Used in:** M5a–M5i, M7b. The floating question cloud in M2 is a variant: on mobile it becomes a vertical stack of 4 bubbles, alternating left and right.

### S7 Card grid

- **Slots:** eyebrow, h2, lead, 2–6 cards (number or image, h3, short text, optional link), optional CTA.
- **Desktop:** 2–4 columns depending on the card count, equal heights.
- **Mobile:** 1 column for text-heavy cards (steps, tiers, MCP points); 2 columns for image cards (competitions, tags). Cards keep 24 px padding.
- **Used in:** M6 (3 steps), M9, H10 and P1 (Aspirant vs Gartner), Deling competitions, D1.

### S8 Persona

- **S8a Chooser:** 6 arch windows with name, one line and "Læs mere ↓". Desktop 3 × 2 at 280 × 380 px; mobile 2 × 3 at full column width, aspect ratio 280:380. One window at a time crossfades to a second portrait and back, 6 s apart (36 s cycle).
- **S8b Persona:** quote (Fraunces italic, clay quote mark), arch portrait, h2 name, italic subline, intro paragraph, "Udfordringerne" list with ✕ markers. Desktop: quote centred, then portrait left and text right. Mobile: quote, portrait centred at 240 px, then text.
- **S8c Benefits:** "Sådan hjælper Trädgård" heading with the persona name, then an S5 benefit string (4–5 tags).
- **Used in:** W1, W2–W7.

### S9 Statement break

- **Slots:** eyebrow, one big statement (Fraunces), optional supporting line, optional handwritten kicker (Caveat).
- **Desktop:** centred, statement 56–80 px, generous padding (110–160 px), forest or paper background, optional faint circle shapes.
- **Mobile:** statement 32 px (40 px for one-line statements like "Trädgård er gratis"), padding 72 px top/bottom.
- **Used in:** H7, M2b, M5, M8, Billeder "Slut med at scrolle".

### S10 CTA band

- **Slots:** h2, one line, "Opret din have" button, fine print, up to 2 text links.
- **Desktop and mobile:** centred, max 640 px; on mobile the links stack.
- **Used in:** W8, M10, the end of every page before the footer.

## Global components

| Component | Desktop | Mobile |
| --- | --- | --- |
| Header | Sticky, cream at 94% with blur. Logo text "The Society of Great Gardens" (Fraunces 600, 2 lines) left; 6 text links centre (active = 2 px green underline); one pill "Opret din have / Log ind" right | Logo left, pill right (38 px high). Links in a second row that scrolls sideways with the active link scrolled into view. Header height max 96 px |
| Nav labels | Højdepunkter · Få en mentor · Billeder · Deling · Hvem er det til · Specifikationer & pris | Same labels |
| Footer | Forest background: brand + copyright, "Sider" links, "Gå i dybden" links, "Om" links in 3 columns | Brand, then the link groups stacked, 2 columns where they fit |
| Button | Primary pill (`--ink`), light variant on dark sections (paper background, ink text) | Same, 44 px min height |
| Text link | Inter 600, green, 2 px underline, " →" suffix | Same |
| Hang tag | 120–176 px card, hole dot, round image 64 px, Caveat label 25 px, one line 13.5 px, string 2 px rope colour, sway animation | 96 px in scroll rows; full cell in grids, no string |
| Chat bubble | Question: `--ink` background, light text, radius 20 20 6 20. Answer: `--card`, radius 6 20 20 20, card shadow, Caveat name in #8a5022 | Max 92% wide, 15 px text |
| Device frame | Phone and tablet frames in `--forest-2`, radius 34 px, 14 px bezel, screenshot inside at radius 20 px | Max 340 px wide (phone 260 px), never cropped by the screen edge |
| Crest | Localized crest only, upright, 170 px in hero, 84 px on tier cards | 120 px / 64 px |
| Section badge | The H1/M5a codes are canvas-only. Do not render them; use them as `data-section` attributes for testing and feedback | — |

## Page maps

Each page is the ordered list of sections below. Copy for every code is in the V5 copy tab, word for word; this table adds the section type, the visual and anything that differs from the type's default mobile behaviour.

### / · Højdepunkter

| Code | Type | Visual | Mobile exception |
| --- | --- | --- | --- |
| H1 | S1 Hero | Danish crest; screenshot `hero-planteliste` (ahorn hero card + Planteliste), mint gradient | Screenshot 340 px, anchored bottom |
| H1b | S5 Index string | 7 tags: Planteliste, Kalender, Noter, Bede, Billeder, Mentor, Venner (each links to its section/page) | Scroll row |
| H2 | S2 Split | Tablet with Planteliste screenshot, bleeding right | — |
| H3 | S4 Strip | Tilted wall of plant cards (3 rows × 11), painted plant images | 2 rows, sideways scroll, no tilt |
| H4 | S3 Watercolour | 4 wide paintings (agurk, ridderspore, hortensia, kosmos) crossfading on scroll + tilted plant card | Card hidden; one painting per scroll step |
| H5a | S4 Strip | 12 month columns with painted flowers, Jan–Dec, then 4 feature points in 2 × 2 | Months scroll; points 1 column |
| H5b | S2 Split | Phone with Tomat calendar screenshot | — |
| H5c | S4 Strip | Collage: tablet calendar + 2 tilted phone screens | Scaled collage, max 350 px |
| H6 | S3 + S2 | Painted lead line on wide image, then to-do phone/tablet screenshot (`todo-hero-full`) | — |
| H7 | S9 Statement | Forest, faint circles, Caveat kicker | — |
| H8 | S5 Index string | 5 mentor line-art tags (Grete, Bjørn, Holger, Vera, Ida) on mint | Scroll row |
| H9 | S9 Statement | Full-bleed garden photo, text bottom-left | Photo crop 4:5 |
| H10 | S7 Cards | 2 tier cards (Aspirant light, Gartner dark with crest) | Stacked |

### /mentor · Få en mentor

| Code | Type | Visual | Mobile exception |
| --- | --- | --- | --- |
| M1 | S1 Hero | Forest; typing chat that cycles 5 questions in large Fraunces | Typing text 30 px |
| M1b | S5 Index string | Mentor tags on forest, rope edge to edge | Scroll row |
| M2 | S2 Split | Floating question bubbles | Bubbles stack, alternating sides |
| M2b | S9 Statement | Paper, italic green second line | — |
| M3 | S2 Split | Card of "Du forklarer … igen" lines typing out | — |
| M5 | S9 Statement | Forest | — |
| M5a–M5i | S6 Chat | Mentor avatars; M5b shows "Fredag kl. 8" briefing; M5i has a photo in the question | Avatar 64 px |
| M6 | S7 Cards | 3 numbered steps + CTA | 1 column |
| M4 | S2 Split | "Din have i Trädgård" list → arrow → mentor card; AI model list below | List above, arrow turns down |
| M7 | S2 Split | Noter screenshot with month names in the background | Month names hidden |
| M7b | S6 Chat | Phone with bed layout + chat | — |
| M8 | S9 Statement | Forest | — |
| M9 | S7 Cards | 5 cards + dark "Det med småt" card | 1 column |
| M10 | S10 CTA | Fan of painted plant cards above the text | Fan scaled to 350 px |

### /billeder · Billeder

| Code | Type | Visual | Mobile exception |
| --- | --- | --- | --- |
| B1 hero | S1 Hero | Polaroid collage (real photos mixed with plant paintings) behind a centred text card | Collage above the text card |
| B1 break | S9 Statement | "Slut med at scrolle …" on sand | — |
| B1 features | S2 Split × 4 | Billeder (polaroids on a line), Buketter, Høst, År for år (year 1, 3, 5 placeholders) | Polaroid line scrolls |
| B1 share | S4 Strip | Persona photos + "Se hvordan deling virker →" | — |
| B1 points | S7 Cards | 4 text points | 1 column |

### /deling · Deling

| Code | Type | Visual | Mobile exception |
| --- | --- | --- | --- |
| D2 | S4 Strip | 4 persona circle cards with Gartner/Aspirant badges + 3 points | Cards 2 × 2 |
| D1 | S2 Split | Phone with shared garden + chat overlays; "Intet offentligt feed" polaroids | — |
| Havelegene | S3 Watercolour | Solsikke painting + competition card with standings | Card under the text |
| Dyst | S7 Cards | 6 competition cards with paintings | 2 columns |
| D3 | S2 Split | Bouquet card with plant list + rating overlay | — |

### /hvem · Hvem er det til

| Code | Type | Visual | Mobile exception |
| --- | --- | --- | --- |
| W1 | S1 + S8a | Persona chooser, 6 arches, one portrait swap at a time | 2 × 3 |
| W2–W7 a | S8b Persona | Portraits: ny haveejer (headscarf), familie (carrot girl), erfaren (older woman), havenørd (straw-hat man), boligejer, altan | Portrait 240 px |
| W2–W7 b | S8c Benefits | Benefit string, 3–5 tags | 2-column grid |
| W8 | S10 CTA | — | — |

### /pris · Specifikationer & pris

| Code | Type | Visual | Mobile exception |
| --- | --- | --- | --- |
| P1 | S7 Cards | Visual placeholder (missing), Aspirant card, Gartner card with crest, CTA, 2 links | Stacked |
| P2+ | — | Spec table and FAQ not designed yet | — |

## 7. Assets and open questions

### Assets to collect into the repo

All sources live in Franck's folder `~/Documents/Obsidian/Frugtparken/Inbox/www.tradgard.app visuals` and in the canvas `project/img/` folder. Export each at 2× its largest rendered size, as WebP (AVIF optional), into `public/img/<group>/`.

| Group | Files | Used in |
| --- | --- | --- |
| Crest | Danish crest (SVG or 1024 px PNG); Swedish crest for later | Højdepunkter hero, Gartner card |
| Persona portraits | av-ny, av-familie, av-elderly, av-nord, av-lush, av-herbs, plus six alternates for the chooser crossfade | Hvem |
| Mentor icons | Grete, Bjørn, Holger, Vera, Ida (line art, transparent) | Hang-tag strings, chat examples |
| App screenshots | hero-planteliste, Tomat calendar deep dive, todo, Noter, hero cards, plant cards | Højdepunkter, Havementor |
| Paintings | panorama backdrops, month flowers, plant cards, solsikke background | Watercolour backdrops, month strip, collages |
| Photos | Variety polaroids (c-\*), dahlia photos | Billeder, Deling |
| Fonts | Fraunces and the body sans, self-hosted WOFF2 | Everywhere |

### Open questions

- Pris: the full spec table and the FAQ are not designed yet, and P1 has no visual.
- Billeder: before/after photos of the same spot in year 1, 3 and 5 are needed.
- Mentor icons: hi-res versions from the app (the current tags are cropped from low-res images).
- Personas: final, more caricatured portraits to replace the placeholders.
- Family persona: keep or remove the small round child picture.
- Go Deeper pages (plant list, beds, notes and calendar, photos, circles, origin story) are not built.
- Sign-up: the app URL that "Opret din have" and "Log ind" point to.
- Domain, hosting and analytics.
- Swedish version: same structure, Swedish crest, translated copy (later).
- Storyline Google Doc: the V5 tab can be added there once the connected Google account is shared as Editor.

## 7b. Motion and interaction (the craft layer)

This layer is what makes the site feel premium. The rule is calm, garden-paced motion: slow ease-outs, nothing that bounces or blocks reading. Every effect must respect `prefers-reduced-motion` (fall back to a plain cut or a static image) and keep 60 fps on a mid-range phone. Use CSS scroll-driven animations and the View Transitions API first, and add a small library (Motion One or GSAP ScrollTrigger) only where CSS can't do it.

Today the mockups mostly fade things in or have no motion at all. Here is what each point means for this site:

| # | Area | Today | Spec |
| --- | --- | --- | --- |
| 1 | Section transitions | Hard edges between sections | Each section hands off to the next. The hero list runs into H2. A watercolour backdrop's colour bleeds into the next section's background. Statement breaks (S9) wipe in as the previous section scrolls out. No section simply fades up. |
| 2 | Page transitions | Full browser reload | Astro View Transitions. The header stays put, and the shared element (crest, persona portrait, mentor tag) morphs into its place on the next page. Content crossfades in 250 ms. |
| 3 | Parallax | None | Only on watercolour backdrops (S3) and the hero: the painting moves 10–15 % slower than the text. Never on text, cards or screenshots. Turned off on phones under 390 px and with reduced motion. |
| 4 | Scroll animations | Generic fade-up, or none | Tied to scroll progress, with one idea per section. The month strip (H5a) fills month by month. The calendar deep dive (H5b) zooms into the plant row. The Billeder before/after slider wipes from year 1 to year 5. Hang-tag strings unroll as they enter the screen. The M3 context dump types out at reading speed. |
| 5 | Cursor | Ignored | Desktop only, never a custom cursor. Hang tags sway towards the pointer. Persona arches lift slightly and their portrait comes to the front. Screenshots tilt up to 2° under the pointer. Links get the green underline that grows from the left. |
| 6 | Media showcase | Screenshots inside sections, some in grids | Each section's visual is the main event: full-bleed paintings, screenshots large and sharp at 2×, and app screens in quiet device frames that run off the edge. The polaroid collage drifts slowly. A short screen recording of the app (calendar, adding a plant) replaces a still where it shows more, muted with autoplay and a poster image. |
| 7 | Micro interactions | Few | The "Opret din have" button lifts and the leaf in it turns a little. Persona chooser windows show a pressed state. Pris toggles and FAQ rows animate open in 200 ms. Chat examples show a typing dot before each answer. Hang tags give a small swing on tap. Every interactive element has a focus ring in the brand green. |

Acceptance: record a 20-second scroll of each page at 390 px and at 1440 px. Every section should show at least one deliberate motion or hand-off, and nothing should jank or shift the layout (CLS under 0.05).

## 8. Hand-off to Claude Code

Paste this as the new repo's `CLAUDE.md`, then hand agents one page at a time.

```
# Trädgård website
Static Astro site. Danish first, Swedish later.

Source of truth
- Spec: "Trädgård website — implementation spec" (tokens, section types S1–S10, motion layer 7b, page maps).
- Copy: the spec's "V5 copy" tab, word for word. Never invent or rewrite copy.
- Visual reference: the "Trädgård website V4" canvas. Match it, but follow the spec where they differ.

Rules
- Build mobile first. Every section is one of S1–S10; add a new type only after asking.
- Tokens live in src/styles/tokens.css. No raw colours or font sizes in components.
- Copy lives in src/content/pages/*.ts, never in components.
- CTA text is "Opret din have". Only the localized crest, always upright.
- No icon or formatting overload: one headline, one line, one visual per section.
- Motion per section 7b: section hand-offs, View Transitions between pages, parallax only on
  paintings, scroll-linked (not fade-up) animations, pointer reactions on desktop, media as the
  main event, micro feedback on every interactive element. Calm pacing; honour prefers-reduced-motion.

Done means
- Playwright screenshots at 360, 390, 768, 1024 and 1440 px with no horizontal scroll,
  no overlapping text, and every section fitting one 1440×800 viewport on desktop.
- A 20-second scroll recording per page at 390 and 1440 px: every section has one deliberate
  motion or hand-off, no jank, CLS < 0.05.
- Lighthouse mobile: performance ≥ 90, accessibility ≥ 95.

Order of work
1. Tokens, layout shell, header and footer, page transitions.
2. Section types S1–S10 with their motion on a /patterns page.
3. Pages: Højdepunkter, Havementor, Billeder, Deling, Hvem, Pris.
```
