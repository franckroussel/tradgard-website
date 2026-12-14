import { test, expect, type Page } from '@playwright/test';
import { routes, widths } from './routes';

const SHOT_DIR = 'docs/screenshots/step-1';

/** Text-bearing elements that must never overlap one another. */
const TEXT_SELECTORS = [
  '.logo', '.actions .button', '.actions .login', '.nav__link',
  'main h1', '.brand__logo', '.brand__copy', '.group__heading', '.group__link',
].join(',');

async function overlaps(page: Page) {
  return page.evaluate((sel) => {
    const els = [...document.querySelectorAll<HTMLElement>(sel)];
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

      // No horizontal scroll
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, 'horizontal overflow in px').toBeLessThanOrEqual(0);

      // No overlapping text
      expect(await overlaps(page)).toEqual([]);

      // Header height: max 96 px on mobile (spec)
      const headerH = await page.locator('.site-header').evaluate((el) => el.getBoundingClientRect().height);
      if (width < 768) expect(headerH, 'mobile header height').toBeLessThanOrEqual(96);

      // Active nav link is marked and in view
      const active = page.locator('.nav__link[aria-current="page"]');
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

      await page.screenshot({ path: `${SHOT_DIR}/${route.slug}-${width}.png`, fullPage: true, animations: 'disabled' });
    });
  }
}
