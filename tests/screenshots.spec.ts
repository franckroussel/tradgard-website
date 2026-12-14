import { test, expect, type Page } from '@playwright/test';
import { routes, widths } from './routes';

const SHOT_DIR = 'docs/screenshots';

// Layout screenshots show each section's resting (final) state. Scroll-driven
// motion is checked separately in motion.spec.ts.
test.use({ reducedMotion: 'reduce' });

/** Text-bearing elements that must never overlap one another. */
const TEXT_SELECTORS = [
  '.logo', '.actions .button', '.actions .login', '.nav__link',
  'main :is(h1, h2, h3, p, li, figcaption, .window__name, .tag__label)', '.brand__logo', '.brand__copy', '.group__heading', '.group__link',
].join(',');

async function overlaps(page: Page) {
  return page.evaluate((sel) => {
    // Decorative visuals (aria-hidden: the tilted plant wall, stacked plant cards) are art, not text to read
    const els = [...document.querySelectorAll<HTMLElement>(sel)].filter((el) => !el.closest('[aria-hidden="true"]'));
    const visible = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      // ignore nav links scrolled out of the sideways nav
      const clip = el.closest('.nav')?.getBoundingClientRect();
      if (clip && (r.right <= clip.left || r.left >= clip.right)) return null;
      return r.width && r.height ? r : null;
    };
    const hits: string[] = [];
    for (let i = 0; i < els.length; i++) {
      for (let j = i + 1; j < els.length; j++) {
        const a = els[i]!, b = els[j]!;
        if (a.contains(b) || b.contains(a)) continue;
        const ra = visible(a), rb = visible(b);
        if (!ra || !rb) continue;
        const ix = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
        const iy = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
        if (ix > 0.5 && iy > 0.5) hits.push(`${a.textContent?.trim()} ⟷ ${b.textContent?.trim()}`);
      }
    }
    return hits;
  }, TEXT_SELECTORS);
}

for (const width of widths) {
  for (const route of routes) {
    test(`${route.slug} @ ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: width < 768 ? 800 : 900 });
      await page.goto(route.path);
      await page.evaluate(() => document.fonts.ready);
      // Walk the page once so lazy images load before measuring
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); }
        scrollTo(0, 0);
        const loaded = Promise.all([...document.images].map((img) => img.complete || new Promise((r) => { img.onload = img.onerror = r; })));
        await Promise.race([loaded, new Promise((r) => setTimeout(r, 5000))]);
      });

      // No horizontal scroll
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, 'horizontal overflow in px').toBeLessThanOrEqual(0);

      // No overlapping text
      expect(await overlaps(page)).toEqual([]);

      // Header height: max 96 px on mobile (spec)
      const headerH = await page.locator('.site-header').evaluate((el) => el.getBoundingClientRect().height);
      if (width < 768) expect(headerH, 'mobile header height').toBeLessThanOrEqual(96);

      // Desktop: every section fits one 1440 × 800 viewport.
      if (width === 1440) {
        const tall = await page.evaluate(() =>
          [...document.querySelectorAll<HTMLElement>('main [data-section]')]
            .filter((s) => s.getBoundingClientRect().height > 800)
            .map((s) => `${s.dataset.section}: ${Math.round(s.getBoundingClientRect().height)}px`),
        );
        expect(tall, 'sections taller than 800 px').toEqual([]);
      }

      // Active nav link is marked and in view (the patterns page is not in the nav)
      const active = page.locator('.nav__link[aria-current="page"]');
      if (route.slug === 'patterns') return void (await page.screenshot({ path: `${SHOT_DIR}/step-3/${route.slug}-${width}.png`, fullPage: true }));
      await expect(active).toHaveCount(1);
      const inView = await active.evaluate((el) => {
        const r = el.getBoundingClientRect();
        return r.left >= 0 && r.right <= window.innerWidth;
      });
      expect(inView, 'active nav link visible').toBe(true);

      // 44 px tap targets in header and footer (pill uses an enlarged hit area)
      const small = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>('.site-header a, .site-footer a')]
          .filter((a) => {
            const r = a.getBoundingClientRect();
            const after = getComputedStyle(a, '::after');
            // .tap-area enlarges the hit box with a negative ::after inset
            const top = a.classList.contains('tap-area') ? parseFloat(after.top) : 0;
            const hitH = r.height - 2 * Math.min(0, top);
            return hitH < 43.5; // sub-pixel tolerance
          })
          .map((a) => a.textContent?.trim()),
      );
      expect(small, 'links under 44 px').toEqual([]);

      await page.screenshot({ path: `${SHOT_DIR}/step-3/${route.slug}-${width}.png`, fullPage: true, animations: 'disabled' });
    });
  }
}
