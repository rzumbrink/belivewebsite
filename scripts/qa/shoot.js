// usage: node shoot.js <dir> <outprefix>
const { chromium } = require('playwright'); const { spawn } = require('child_process');
const [dir, out] = process.argv.slice(2); const port = 8100 + Math.floor(Math.random()*500);
const srv = spawn('python3', ['-m','http.server',port,'-d',dir],{stdio:'ignore'});
(async () => {
  await new Promise(r=>setTimeout(r,800));
  const b = await chromium.launch();
  for (const [n,w,h] of [['m',390,844],['t',820,1180],['d',1440,900]]) {
    const p = await b.newPage({ viewport:{width:w,height:h} });
    const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
    await p.goto(`http://localhost:${port}/`); await p.waitForTimeout(600);
    await p.screenshot({ path:`${out}-${n}-hero.png` });
    for (const id of ['servicos','precos','fotos','produtos','equipe','avaliacoes','localizacao']) {
      await p.evaluate(i=>document.getElementById(i)?.scrollIntoView({behavior:'instant'}),id); await p.waitForTimeout(700);
      if (n!=='t') await p.screenshot({ path:`${out}-${n}-${id}.png` });
    }
    const ov = await p.evaluate(()=>document.documentElement.scrollWidth - innerWidth);
    console.log(n,'h-overflow',ov,'errors',errs.length?errs:'none');
    await p.close();
  }
  await b.close(); srv.kill();
})();
