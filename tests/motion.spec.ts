import { routes } from './routes';
import { test, expect, type Page } from '@playwright/test';

/** Scroll the page smoothly with the wheel, like a reader, over `ms` milliseconds. */
async function readerScroll(page: Page, ms: number) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const steps = Math.ceil(ms / 50);
  const dy = height / steps;
  for (let i = 0; i < steps; i++) {
    await page.mouse.wheel(0, dy);
    await page.waitForTimeout(50);
  }
}

for (const width of [390, 1440]) {
  test.describe(`patterns motion @ ${width}px`, () => {
    test.use({ viewport: { width, height: 800 } });

    test('every section has one deliberate motion', async ({ page }) => {
      await page.goto('/patterns');
      const missing = await page.evaluate(() => {
        const sections = [...document.querySelectorAll<HTMLElement>('main [data-section]')];
        const anims = document.getAnimations();
        return sections
          .filter((s) => {
            // S6's motion is the typing dot, started by script when it scrolls into view
            if (s.querySelector('[data-chat]')) return false;
            return !anims.some((a) => {
              const t = (a.effect as KeyframeEffect | null)?.target;
              return t instanceof Element && s.contains(t);
            });
          })
          .map((s) => s.dataset.section);
      });
      expect(missing).toEqual([]);
    });

    test('scroll-driven animations follow the scroll, and CLS stays under 0.05', async ({ page }) => {
      await page.goto('/patterns');
      await page.evaluate(() => {
        (window as any).__cls = 0;
        new PerformanceObserver((list) => {
          for (const e of list.getEntries() as any[]) if (!e.hadRecentInput) (window as any).__cls += e.value;
        }).observe({ type: 'layout-shift', buffered: true });
      });
      // The month strip starts clipped and is fully grown once it has crossed the screen
      const months = page.locator('[data-section="H5a"] .month__art').last();
      const before = await months.evaluate((el) => getComputedStyle(el).clipPath);
      await readerScroll(page, 6000);
      const cls = await page.evaluate(() => (window as any).__cls);
      expect(cls).toBeLessThan(0.05);
      await page.locator('[data-section="H5a"]').scrollIntoViewIfNeeded();
      await page.mouse.wheel(0, 300);
      await page.waitForTimeout(200);
      const mid = await months.evaluate((el) => getComputedStyle(el).clipPath);
      expect(before).not.toBe(mid);
    });

    test('chat shows a typing dot, then the answer', async ({ page }) => {
      await page.goto('/patterns');
      const chat = page.locator('[data-section="M5a"] [data-chat]');
      await expect(chat).toHaveAttribute('data-state', 'waiting');
      await chat.scrollIntoViewIfNeeded();
      await expect(chat).toHaveAttribute('data-state', 'typing');
      await expect(chat).toHaveAttribute('data-state', 'answered', { timeout: 3000 });
    });
  });
}

test('reduced motion: answers are shown at once and nothing animates on scroll', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 390, height: 800 } });
  const page = await ctx.newPage();
  await page.goto('/patterns');
  await expect(page.locator('[data-section="M5a"] [data-chat]')).toHaveAttribute('data-state', 'answered');
  const running = await page.evaluate(() => document.getAnimations().filter((a) => !(a as any).transitionProperty).length);
  expect(running).toBe(0);
  await ctx.close();
});

test('"Læs hele svaret" opens a long answer on mobile', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/mentor');
  const toggle = page.locator('[data-section="M5c"] [data-more]');
  await toggle.scrollIntoViewIfNeeded();
  const text = page.locator('[data-section="M5c"] .a__text');
  const h1 = await text.evaluate((el) => el.getBoundingClientRect().height);
  await toggle.click();
  await expect(toggle).toBeHidden();
  const h2 = await text.evaluate((el) => el.getBoundingClientRect().height);
  expect(h2).toBeGreaterThan(h1);
  await ctx.close();
});

for (const route of routes) {
  for (const width of [390, 1440] as const) {
    test.describe(`${route.slug} motion @ ${width}px`, () => {
      test.use({ viewport: { width, height: 800 } });

      test('every section has one deliberate motion, and CLS stays under 0.05', async ({ page }) => {
        await page.goto(route.path);
        await page.evaluate(() => {
          (window as any).__cls = 0;
          new PerformanceObserver((list) => {
            for (const e of list.getEntries() as any[]) if (!e.hadRecentInput) (window as any).__cls += e.value;
          }).observe({ type: 'layout-shift', buffered: true });
        });
        const missing = await page.evaluate(() => {
          const anims = document.getAnimations();
          return [...document.querySelectorAll<HTMLElement>('main [data-section]')]
            .filter((s) => !s.querySelector('[data-chat]'))
            .filter((s) => !anims.some((a) => {
              const t = (a.effect as KeyframeEffect | null)?.target;
              return t instanceof Element && s.contains(t);
            }))
            .map((s) => s.dataset.section);
        });
        expect(missing).toEqual([]);
        await readerScroll(page, 6000);
        expect(await page.evaluate(() => (window as any).__cls)).toBeLessThan(0.05);
      });
    });
  }
}
