#!/usr/bin/env node
/*
 * Zet diensten, prijzen en veelgestelde vragen uit conteudo.js als gewone
 * HTML in index.html, zodat Google ze leest zonder JavaScript uit te voeren.
 * app.js vervangt deze blokken in de browser door de interactieve versie.
 *
 * Draai na elke wijziging in conteudo.js:   node scripts/prerender.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'conteudo.js'), 'utf8'), sandbox);
const D = sandbox.window.BELIVE;

const esc = s => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const preco = p => String(p).replace(/^A R\$/, 'a partir de R$');

const av = D.aviso || {};
const avisoHtml = av.texto
  ? '<div id="aviso" data-ate="' + esc(av.ate || '') + '" data-texto="' + esc(av.texto) + '">' +
    (av.link ? '<a href="' + esc(av.link) + '">' + esc(av.texto) + '</a>' : esc(av.texto)) +
    '<button aria-label="Fechar aviso">×</button></div>'
  : '<div id="aviso" hidden></div>';

const blocos = {
  aviso: avisoHtml,

  servicos: D.servicos.map(s =>
    '<div class="card"><h3>' + esc(s.nome) + '</h3><p>' + esc(s.texto) + '</p><p class="from">' + esc(s.desde) + '</p></div>'
  ).join('\n'),

  precos: Object.keys(D.precos).map(cat =>
    '<div class="pre-cat"><h3>' + esc(cat) + '</h3><ul>' +
    D.precos[cat].map(([nome, valor, dur]) =>
      '<li>' + esc(nome) + ' – ' + esc(preco(valor)) + (dur ? ' (' + esc(dur) + ')' : '') + '</li>'
    ).join('') + '</ul></div>'
  ).join('\n'),

  faq: (D.faq || []).filter(f => !f.loja || D.lojaAtiva).map(f =>
    '<details class="fq"><summary>' + esc(f.p) + '</summary><p>' + esc(f.r) + '</p></details>'
  ).join('\n')
};

const file = path.join(root, 'index.html');
let html = fs.readFileSync(file, 'utf8');
for (const [nome, inhoud] of Object.entries(blocos)) {
  const re = new RegExp('(<!--pre:' + nome + '-->)[\\s\\S]*?(<!--/pre:' + nome + '-->)');
  if (!re.test(html)) { console.error('Marker ontbreekt in index.html: pre:' + nome); process.exit(1); }
  html = html.replace(re, (_, a, b) => a + '\n' + inhoud + '\n' + b);
}
/* Loja desligada (lojaAtiva: false): esconde seção, sacola e links "Loja" também sem JavaScript */
html = html.replace(/<(section id="loja"|button id="cartBtn"|a href="#loja")([^>]*?)( hidden)?>/g,
  (m, tag, resto) => '<' + tag + resto + (D.lojaAtiva ? '' : ' hidden') + '>');
fs.writeFileSync(file, html);
console.log('index.html bijgewerkt: ' + Object.keys(blocos).join(', '));
