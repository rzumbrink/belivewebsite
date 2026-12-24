// usage: node scripts/qa/links.js dist  — confere links internos, âncoras, imagens, títulos e H1 únicos
const fs = require('fs'), path = require('path');
const dir = path.resolve(process.argv[2] || 'dist'); let bad = 0;
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
const exists = u => { u = u.split('#')[0].split('?')[0]; if (!u || u === '/') return true; const p = path.join(dir, u); return fs.existsSync(p) || fs.existsSync(p + '.html'); };
const titles = new Set();
for (const f of files) {
  const h = fs.readFileSync(path.join(dir, f), 'utf8'), ids = new Set([...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  const t = (h.match(/<title>([^<]*)/) || [])[1], d = (h.match(/name="description" content="([^"]*)/) || [])[1];
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (titles.has(t)) { console.log(f, 'título duplicado'); bad++; } titles.add(t);
  if (h1 !== 1) { console.log(f, 'H1 =', h1); bad++; }
  if (!t || t.length > 70) console.log(f, 'aviso título', t && t.length); if (!d || d.length > 165) console.log(f, 'aviso descrição', d && d.length);
  for (const m of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1]; if (/^(https?:|mailto:|tel:|data:)/.test(u)) continue;
    if (u.startsWith('#')) { if (!ids.has(u.slice(1))) { console.log(f, 'âncora quebrada', u); bad++; } continue; }
    if (!exists(u)) { console.log(f, 'link quebrado', u); bad++; }
    else if (u.includes('#') && /^\/[a-z-]+#/.test(u)) { const id = u.split('#')[1]; const tf = path.join(dir, u.split('#')[0].slice(1) + '.html'); if (fs.existsSync(tf) && !new RegExp(`id="${id}"`).test(fs.readFileSync(tf, 'utf8'))) { console.log(f, 'âncora quebrada', u); bad++; } }
  }
  for (const m of h.matchAll(/<img [^>]*>/g)) if (!/ alt=/.test(m[0])) { console.log(f, 'img sem alt'); bad++; }
  for (const m of h.matchAll(/srcset="([^"]+)"/g)) for (const s of m[1].split(',')) if (!exists(s.trim().split(' ')[0])) { console.log(f, 'srcset quebrado', s); bad++; }
}
console.log(bad ? `✘ ${bad} problema(s)` : `✔ ${files.length} páginas: links, âncoras, imagens, H1 e títulos ok`);
process.exit(bad ? 1 : 0);
