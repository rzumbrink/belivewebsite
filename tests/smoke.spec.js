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

test('CLS no carregamento fica abaixo de 0,1', async ({ page }) => {
  await page.addInitScript(() => {
    window.__cls = 0;
    new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) window.__cls += e.value; }))
      .observe({ type: 'layout-shift', buffered: true });
  });
  await page.goto('/');
  await page.waitForTimeout(2500);
  expect(await page.evaluate(() => window.__cls)).toBeLessThan(0.1);
});

test('aviso expirado ou fechado fica oculto antes da primeira pintura', async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('avisoFechado', 'Belivê faz 1 ano! Venha comemorar com a gente nos dias 21 e 22 de dezembro.'));
  await page.goto('/');
  await expect(page.locator('#aviso')).toBeHidden();
});

for (const slug of ['mechas-caucaia', 'manicure-caucaia', 'sobrancelhas-caucaia']) {
  test('página local /' + slug + '/: conteúdo, schema, canonical e axe', async ({ page }) => {
    const res = await page.goto('/' + slug + '/');
    expect(res.status()).toBe(200);
    await expect(page.locator('h1')).toContainText('Caucaia');
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', new RegExp('/' + slug + '/$'));
    expect(await page.locator('.lp-prices li').count()).toBeGreaterThan(4);
    await expect(page.locator('a[href^="https://www.trinks.com/belive"]:visible').first()).toBeVisible();
    const ld = await page.locator('script[type="application/ld+json"]').innerText();
    expect(JSON.parse(ld).map(x => x['@type'])).toEqual(['Service', 'BreadcrumbList', 'FAQPage']);
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    expect(r.violations.map(v => v.id)).toEqual([]);
  });
}

test('preços das páginas locais batem com conteudo.js', async ({ page }) => {
  await page.goto('/mechas-caucaia/');
  const txt = await page.locator('.lp-prices').first().innerText();
  expect(txt).toContain('a partir de R$ 600');   // Mechas softglow
  expect(txt).toContain('R$ 20');                // Teste de mechas
});
