const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test('homepage laadt met titel, Trinks- en WhatsApp-links', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Belivê/);
  await expect(page.locator('a[href^="https://www.trinks.com/belive"]:visible').first()).toBeVisible();
  await expect(page.locator('a[href^="https://wa.me/5585998184831"]:visible').first()).toBeVisible();
});

test('axe: geen WCAG 2.x AA-schendingen (automatisch)', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(1500);
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  expect(r.violations.map(v => v.id)).toEqual([]);
});
