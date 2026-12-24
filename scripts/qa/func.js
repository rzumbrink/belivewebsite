const { chromium } = require('playwright'); const { spawn } = require('child_process');
const dirs = process.argv.slice(2);
(async()=>{const b=await chromium.launch();
for (const dir of dirs){ const port=9500+Math.floor(Math.random()*400);
 const srv=spawn('python3',['-m','http.server',port,'-d',dir],{stdio:'ignore'}); await new Promise(r=>setTimeout(r,600));
 const res=[]; const ok=(n,c)=>res.push((c?'ok  ':'FAIL ')+n);
 const p=await b.newPage({viewport:{width:390,height:844}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto(`http://localhost:${port}/`);
 // anchors
 const miss=await p.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!document.querySelector(h)));
 ok('internal anchors resolve '+JSON.stringify(miss),miss.length===0);
 await p.click('.burger'); ok('menu opens',await p.$eval('#menu',e=>e.classList.contains('open'))); await p.click('#menu a[href="#servicos"]');
 const sum=(await p.$$('.panel summary'))[2]; await sum.scrollIntoViewIfNeeded(); await sum.click(); ok('price category opens',await p.$$eval('.panel',d=>d[2].open));
 await p.click('.card .more'); ok('"Ver preços" opens category',await p.$eval('#p-cabelo',d=>d.open));
 const f=(await p.$$('[data-filtro=fotos] button'))[2]; await f.scrollIntoViewIfNeeded(); await f.click(); await p.waitForTimeout(200);
 const vis=await p.$$eval('.ph',els=>els.filter(e=>e.offsetParent!==null).length); ok('gallery filter ('+vis+' visible)',vis>0&&vis<25);
 const ph=await p.$('.ph:not([hidden])'); await ph.scrollIntoViewIfNeeded(); await ph.click(); await p.waitForTimeout(200); ok('lightbox opens',await p.$eval('#lb',e=>e.open)); await p.keyboard.press('Escape');
 const ag=await p.$$eval('[data-agendar]',a=>a.map(x=>x.href)); ok('agendar links -> '+[...new Set(ag)].join(),ag.every(h=>h.includes('trinks.com')));
 ok('jsonld present',(await p.$$('script[type="application/ld+json"]')).length===2);
 ok('no js errors '+errs.join(';'),errs.length===0);
 console.log('==',dir);console.log(res.join('\n')); await p.close(); srv.kill();}
await b.close();})();
