import { test, expect } from '@playwright/test';

for (const width of [390, 1440]) {
  test(`client-side navigation keeps the header @ ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await page.evaluate(() => ((window as any).__noReload = true));
    const before = await page.locator('.site-header').boundingBox();

    await page.locator('.nav__link', { hasText: 'Hvem er det til' }).click();
    await expect(page).toHaveURL(/\/hvem$/);
    await expect(page).toHaveTitle(/Hvem er det til/);
    await expect(page.locator('.nav__link[aria-current="page"]')).toHaveText('Hvem er det til');

    // No full reload: the window survived the navigation
    expect(await page.evaluate(() => (window as any).__noReload)).toBe(true);

    // Header stays put
    const after = await page.locator('.site-header').boundingBox();
    expect(after?.y).toBe(before?.y);
    expect(after?.height).toBeCloseTo(before!.height, 0);

    // Active link is scrolled into view on the mobile nav
    await page.waitForTimeout(600);
    const inView = await page.locator('.nav__link[aria-current="page"]').evaluate((el) => {
      const r = el.getBoundingClientRect();
      return r.left >= 0 && r.right <= window.innerWidth;
    });
    expect(inView).toBe(true);
  });
}

test('reduced motion turns off transitions', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/');
  const dur = await page.locator('.actions .button').evaluate((el) => getComputedStyle(el).transitionDuration);
  expect(dur).toBe('0s');
  await ctx.close();
});

test('the browser supports view transitions and Astro enables them', async ({ page }) => {
  await page.goto('/');
  expect(await page.evaluate(() => typeof document.startViewTransition)).toBe('function');
  await expect(page.locator('meta[name="astro-view-transitions-enabled"]')).toHaveAttribute('content', 'true');
});
