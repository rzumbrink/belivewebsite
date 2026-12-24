#!/usr/bin/env node
/* Servidor local de pré-visualização com "clean URLs" (como no Vercel): /cabelo → dist/cabelo.html. Uso: node scripts/serve.js [pasta] [porta] */
const http = require('http'), fs = require('fs'), path = require('path');
const dir = path.resolve(process.argv[2] || 'dist'), port = +process.argv[3] || 8000;
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' };
http.createServer((q, r) => {
  let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index';
  const c = [u, u + '.html'].map(x => path.join(dir, x)).find(f => f.startsWith(dir) && fs.existsSync(f) && fs.statSync(f).isFile());
  if (!c) { r.writeHead(404); return r.end('404'); }
  r.writeHead(200, { 'Content-Type': T[path.extname(c)] || 'application/octet-stream' }); fs.createReadStream(c).pipe(r);
}).listen(port, () => console.log('http://localhost:' + port));
