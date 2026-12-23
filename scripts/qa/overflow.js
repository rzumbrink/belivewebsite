const { chromium } = require('playwright'); const { spawn } = require('child_process');
const [dir,w] = process.argv.slice(2); const port=9000+Math.floor(Math.random()*500);
const srv=spawn('python3',['-m','http.server',port,'-d',dir],{stdio:'ignore'});
(async()=>{await new Promise(r=>setTimeout(r,700));const b=await chromium.launch();const p=await b.newPage({viewport:{width:+w,height:800}});
await p.goto(`http://localhost:${port}/`);await p.waitForTimeout(500);
console.log(await p.evaluate(()=>{const W=innerWidth;return [...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>W+1&&!e.closest('.quotes,.chips,.cards,.team')).slice(0,8).map(e=>e.tagName+'.'+e.className+' '+Math.round(e.getBoundingClientRect().right))}));
await b.close();srv.kill();})();
