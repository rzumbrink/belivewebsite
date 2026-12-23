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

/* ---------- rastreamento só com consentimento (LGPD) ---------- */
async function comGA(page) {
  const pedidos = [];
  await page.route('**/*', route => {
    const u = route.request().url();
    if (u.includes('googletagmanager.com')) { pedidos.push(u); return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' }); }
    if (/maps\.google|trinks\.com/.test(u)) return route.abort();
    return route.continue();
  });
  await page.route(/\/(conteudo\.js|mechas-caucaia\/)$/, async route => {
    const r = await route.fetch(); let b = await r.text();
    b = b.replace("googleAnalytics: ''", "googleAnalytics: 'G-TESTE12345'").replace('data-ga=""', 'data-ga="G-TESTE12345"');
    route.fulfill({ response: r, body: b });
  });
  return pedidos;
}

for (const url of ['/', '/mechas-caucaia/']) {
  test('rastreamento em ' + url + ': nada carrega antes do consentimento; "Recusar" mantém desligado', async ({ page }) => {
    const pedidos = await comGA(page);
    await page.goto(url);
    await expect(page.locator('.cookies')).toBeVisible();
    expect(pedidos).toEqual([]);
    await page.locator('.cookies [data-c="nao"]').click();
    await page.reload();
    await expect(page.locator('.cookies')).toHaveCount(0);
    expect(pedidos).toEqual([]);
    expect(await page.evaluate(() => !!window.gtag)).toBe(false);
  });

  test('rastreamento em ' + url + ': "Aceitar" liga o GA4 e envia eventos de clique', async ({ page }) => {
    const pedidos = await comGA(page);
    await page.goto(url);
    await page.locator('.cookies [data-c="sim"]').click();
    await expect.poll(() => pedidos.length).toBeGreaterThan(0);
    expect(pedidos[0]).toContain('G-TESTE12345');
    const evs = await page.evaluate(() => { window.__ev = []; const g = window.gtag; window.gtag = function () { window.__ev.push([].slice.call(arguments)); return g.apply(this, arguments); }; return 1; });
    await page.locator('a[data-acao="whatsapp"]:visible').first().evaluate(a => { a.addEventListener('click', e => e.preventDefault(), true); a.click(); });
    expect(await page.evaluate(() => window.__ev.map(x => x[1]))).toContain('clique_whatsapp');
  });
}

test('sem códigos configurados não aparece aviso de cookies', async ({ page }) => {
  await page.goto('/mechas-caucaia/');
  await expect(page.locator('.cookies')).toHaveCount(0);
  await expect(page.locator('#cookiesWrap')).toBeHidden();
});

for (const [url, sel] of [['/#galeria', '#baRange'], ['/manicure-caucaia/', '.lp-ba input[type=range]']]) {
  test('comparador antes/depois em ' + url + ': teclado altera a posição e tem foco visível', async ({ page }) => {
    await page.goto(url);
    const r = page.locator(sel);
    await r.scrollIntoViewIfNeeded();
    await r.focus();
    const ba = page.locator(sel + ' >> xpath=..');
    const antes = await ba.evaluate(e => getComputedStyle(e).getPropertyValue('--p').trim());
    await r.press('ArrowRight');
    await r.press('ArrowRight');
    const depois = await ba.evaluate(e => getComputedStyle(e).getPropertyValue('--p').trim());
    expect(antes).toBe('50%');
    expect(parseFloat(depois)).toBeGreaterThan(50);
    expect(await r.getAttribute('aria-valuetext')).toMatch(/% da foto de antes/);
    const outline = await ba.evaluate(e => getComputedStyle(e).outlineStyle);
    expect(outline).not.toBe('none');
  });
}

test('loja desligada: seção, sacola, links e perguntas sobre a loja ficam escondidos', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(500);
  await expect(page.locator('#loja')).toBeHidden();
  await expect(page.locator('#cartBtn')).toBeHidden();
  await expect(page.locator('a[href="#loja"]:visible')).toHaveCount(0);
  const faq = await page.locator('#listaFaq').innerText();
  expect(faq).not.toMatch(/produtos da loja/i);
  expect(await page.evaluate(() => !!document.querySelector('script[type="application/ld+json"]'))).toBe(true);
});

test('loja ligada (lojaAtiva: true): produtos aparecem, exceto os inativos', async ({ page }) => {
  await page.route(/\/conteudo\.js$/, async route => {
    const r = await route.fetch();
    route.fulfill({ response: r, body: (await r.text()).replace('lojaAtiva: false', 'lojaAtiva: true') });
  });
  await page.goto('/#loja');
  await expect(page.locator('#loja')).toBeVisible();
  await expect(page.locator('#cartBtn')).toBeVisible();
  await page.fill('#lBusca', 'Dream Shield');
  await expect(page.locator('#lProdutos .prod', { hasText: 'Dream Shield' })).toHaveCount(0);
  await page.fill('#lBusca', 'Shampoo Linha CMC');
  await expect(page.locator('#lProdutos .prod', { hasText: 'Shampoo Linha CMC' })).toHaveCount(1);
});

test('WCAG 2.2: botão de pausa do vídeo não é coberto pelo WhatsApp flutuante (mobile)', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'só mobile');
  await page.goto('/');
  await page.waitForTimeout(800);
  const a = await page.locator('#heroPausa').boundingBox();
  const b = await page.locator('a.float').boundingBox();
  const overlap = !(a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y);
  expect(overlap).toBe(false);
});

test('WCAG 2.2: item focado por Tab não fica totalmente coberto por barras fixas', async ({ page }) => {
  await page.goto('/');
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  await page.waitForTimeout(1200);
  const cobertos = [];
  for (let i = 0; i < 80; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(40);
    const r = await page.evaluate(() => {
      const e = document.activeElement;
      if (!e || e === document.body || e.tagName === 'IFRAME' || e.classList.contains('skip')) return null;
      const rc = e.getBoundingClientRect(); if (!rc.width) return null;
      let obs = 0;
      for (let a = 1; a <= 3; a++) for (let b = 1; b <= 3; b++) {
        const x = rc.left + rc.width * a / 4, y = rc.top + rc.height * b / 4;
        const t = (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) ? null : document.elementFromPoint(x, y);
        if (!t || !(e === t || e.contains(t) || t.contains(e))) obs++;
      }
      return obs === 9 ? (e.id || e.textContent.trim().slice(0, 25)) : null;
    });
    if (r) cobertos.push(r);
  }
  expect(cobertos).toEqual([]);
});

test('WCAG 1.4.10: sem rolagem horizontal em 320 px', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 320, height: 700 } });
  const page = await ctx.newPage();
  for (const u of ['/', '/mechas-caucaia/', '/manicure-caucaia/', '/sobrancelhas-caucaia/', '/privacidade.html']) {
    await page.goto(u);
    await page.waitForTimeout(500);
    const w = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    expect(w[0], u).toBeLessThanOrEqual(w[1] + 1);
  }
  await ctx.close();
});
