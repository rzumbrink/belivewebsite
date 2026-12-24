// usage: node scripts/qa/func.js dist — rooktest de todas as páginas (mobile 390 px) com servidor local
const { chromium } = require('playwright'); const { spawn } = require('child_process');
const dir = process.argv[2] || 'dist', port = 9500 + Math.floor(Math.random() * 400);
(async () => {
  const srv = spawn('node', [__dirname + '/../serve.js', dir, port], { stdio: 'ignore' }); await new Promise(r => setTimeout(r, 700));
  const b = await chromium.launch(), res = []; let fail = 0;
  const ok = (n, c) => { res.push((c ? 'ok   ' : 'FALHA ') + n); if (!c) fail++; };
  const U = p => `http://localhost:${port}${p}`;
  const pages = ['/', '/cabelo', '/unhas', '/sobrancelhas-e-cilios', '/maquiagem-e-noivas', '/estetica-e-depilacao', '/sobre-e-contato', '/mechas', '/privacidade'];
  for (const u of pages) {
    const p = await b.newPage({ viewport: { width: 390, height: 844 } }), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    const r = await p.goto(U(u)); ok(`${u} abre (200)`, r.status() === 200);
    ok(`${u} sem erros de JS/console ${errs.join(';')}`, errs.length === 0);
    ok(`${u} sem rolagem horizontal`, await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0);
    if (u !== '/privacidade' && u !== '/mechas') {
      ok(`${u} JSON-LD válido`, await p.$$eval('script[type="application/ld+json"]', s => s.every(x => { try { JSON.parse(x.textContent); return true; } catch (e) { return false; } })));
      const ag = await p.$$eval('[data-agendar]', a => a.map(x => x.href)); ok(`${u} botões Agendar → Trinks`, ag.length >= 3 && ag.every(h => h.includes('trinks.com')));
      const wa = await p.$$eval('a[href*="wa.me"]', a => a.length); ok(`${u} WhatsApp presente (${wa})`, wa >= 2);
      ok(`${u} barra fixa visível`, await p.$eval('.mbar', e => getComputedStyle(e).display !== 'none'));
      await p.click('.burger'); ok(`${u} menu abre`, await p.$eval('#menu', e => e.classList.contains('open')));
    }
    if (u === '/') { const ph = await p.$('#galeria .ph'); await ph.scrollIntoViewIfNeeded(); await ph.click(); await p.waitForTimeout(200); ok('/ lightbox abre', await p.$eval('#lb', e => e.open)); await p.keyboard.press('Escape'); }
    if (u === '/sobre-e-contato') {
      if (await p.$('#busca-produtos')) { await p.fill('#busca-produtos', 'wella'); await p.waitForTimeout(150); ok('/sobre-e-contato busca de produtos', (await p.$eval('[data-busca-n]', e => e.textContent)).includes('encontrado')); } else ok('/sobre-e-contato loja desligada (sem produtos)', true);
      const d = await p.$('.faq details'); await d.scrollIntoViewIfNeeded(); await d.click(); ok('/sobre-e-contato FAQ abre', await d.evaluate(e => e.open));
      ok('/sobre-e-contato mapa presente', await p.$('.map iframe') !== null);
    }
    await p.close();
  }
  console.log(res.join('\n')); console.log(fail ? `\n✘ ${fail} falha(s)` : `\n✔ ${res.length} verificações ok`);
  await b.close(); srv.kill(); process.exit(fail ? 1 : 0);
})();
