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
