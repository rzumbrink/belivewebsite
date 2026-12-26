#!/usr/bin/env node
/*
 * Bouwt de site: leest conteudo.js + src/ en schrijft alles naar dist/.
 * Geen dependencies. Gebruik:  node scripts/build.js   (Vercel doet dit bij elke deploy, zie vercel.json)
 *
 * - Alle inhoud (diensten, prijzen, producten, team, reviews, vagas) komt uit conteudo.js.
 * - De pagina wordt als volledige HTML geschreven, zodat Google alles leest zonder JavaScript.
 * - app.js voegt alleen interactie toe (filters, lightbox, open/dicht-status, kaart).
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const root = path.join(__dirname, '..');
/* THEME=a|b → desenho alternativo (src/themes/<id>/theme.css [+ theme.js]); vazio = site atual. OUT = pasta de saída. */
const DEFAULT_THEME = 'a';   // desenho escolhido (Luxury Editorial). THEME=base = site anterior; THEME=b = alternativa. Só o padrão é indexável.
const THEME = process.env.THEME !== undefined ? process.env.THEME.trim() : DEFAULT_THEME;
const themeDir = THEME && THEME !== 'base' ? path.join(__dirname, '..', 'src', 'themes', THEME) : null;
if (themeDir && !fs.existsSync(themeDir)) throw new Error('Tema desconhecido: ' + THEME);
const PREVIEW = THEME !== DEFAULT_THEME;
const dist = path.join(root, process.env.OUT || 'dist');
const themeMeta = themeDir && fs.existsSync(path.join(themeDir, 'meta.json')) ? JSON.parse(fs.readFileSync(path.join(themeDir, 'meta.json'), 'utf8')) : {};
const src = path.join(root, 'src');
const warnings = [];
const warn = m => warnings.push(m);

/* ---------- inhoud laden ---------- */
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'conteudo.js'), 'utf8'), sandbox, { filename: 'conteudo.js' });
const D = sandbox.window.BELIVE;
const C = D.config;
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'img', 'manifest.json'), 'utf8'));

/* ---------- hulpjes ---------- */
const esc = s => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const enc = encodeURIComponent;
const slug = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const hash = s => crypto.createHash('md5').update(s).digest('hex').slice(0, 8);
const brl = n => 'R$ ' + Number(n).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\u00a0/g, ' ');
const icon = (id, cls) => `<svg class="ic${cls ? ' ' + cls : ''}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

/** <img> met srcset uit img/manifest.json (gemaakt door scripts/fotos.py). */
function img(name, { alt = '', sizes = '100vw', cls = '', eager = false } = {}) {
  const v = manifest[name];
  if (!v) throw new Error(`Foto "${name}" staat niet in img/manifest.json (draai scripts/fotos.py).`);
  const big = v[v.length - 1];
  const srcset = v.map(([w]) => `/img/${name}-${w}.webp ${w}w`).join(', ');
  return `<img src="/img/${name}-${big[0]}.webp" srcset="${srcset}" sizes="${sizes}" width="${big[0]}" height="${big[1]}" alt="${esc(alt)}"` +
    (cls ? ` class="${cls}"` : '') + (eager ? ' fetchpriority="high" decoding="async"' : ' loading="lazy" decoding="async"') + '>';
}
const biggest = name => { const v = manifest[name]; return `/img/${name}-${v[v.length - 1][0]}.webp`; };

/* ---------- urls ---------- */
const site = C.site.replace(/\/$/, '');
const waBase = `https://wa.me/${C.whatsapp}`;
const wa = txt => waBase + (txt ? `?text=${enc(txt)}` : '');
const enderecoCompleto = `${C.endereco}, ${C.bairro}, ${C.cidade} - ${C.uf}, ${C.cep}`;
const urlAgendar = C.trinks || wa('Olá! Vim pelo site da Belivê e gostaria de agendar um horário.');
const urlRota = `https://www.google.com/maps/dir/?api=1&destination=${enc(C.nome + ', ' + enderecoCompleto)}&destination_place_id=${C.placeId}`;
const urlMaps = `https://www.google.com/maps/search/?api=1&query=${enc(C.nome)}&query_place_id=${C.placeId}`;
const urlWaze = `https://waze.com/ul?ll=${C.lat},${C.lng}&navigate=yes&zoom=17`;
const urlEmbed = `https://maps.google.com/maps?q=${enc('Espaço Belivê, ' + C.endereco + ' ' + C.cidade + ' - ' + C.uf)}&z=16&hl=pt-BR&output=embed`;
const urlGoogleReviews = `https://search.google.com/local/reviews?placeid=${C.placeId}`;
const urlGoogleWrite = `https://search.google.com/local/writereview?placeid=${C.placeId}`;

if (!C.trinks) warn('config.trinks está vazio: o botão "Agende online" abre o WhatsApp. Cole o link do Trinks em conteudo.js.');
if (/vercel\.app/.test(C.site)) warn('config.site ainda é o endereço de teste (vercel.app). Troque pelo domínio próprio quando tiver (canonical, sitemap, Open Graph).');

/* ---------- serviços e preços ---------- */
const precoParse = v => {
  const s = String(v).trim();
  const m = s.match(/^(A\s+)?R\$\s*([\d.,]+)$/i);
  if (!m) return { texto: s, de: false, num: null };
  return { texto: 'R$ ' + m[2], de: !!m[1], num: parseFloat(m[2].replace(/\./g, '').replace(',', '.')) };
};
const precoHtml = v => {
  const p = precoParse(v);
  return p.de ? `<small>a partir de</small> ${esc(p.texto)}` : esc(p.texto);
};
const cats = Object.keys(D.precos);
cats.forEach(c => D.precos[c].forEach(([nome, valor]) => {
  if (precoParse(valor).num == null) warn(`Preço por preencher: "${nome}" (${c}) mostra "${valor}".`);
}));

const servicos = D.servicos.map(s => {
  const id = 'p-' + slug(s.tab);
  return `<article class="card">
  ${s.foto ? `<span class="ico ico-foto">${img(s.foto, { sizes: themeMeta.servicoSizes || '112px' }).replace('<img ', `<img style="object-position:${s.pos || '50% 50%'}" `)}</span>` : `<span class="ico">${icon(s.icone)}</span>`}
  <h3>${esc(s.nome)}</h3>
  <p>${esc(s.texto)}${s.pagina ? ` <a class="pag-link" href="/${s.pagina}">Ver a página de ${esc(D.paginas.find(p => p.slug === s.pagina).menu.toLowerCase())}</a>` : ''}</p>
  <p class="from">${esc(s.desde)}</p>
  <a class="more" href="#${id}" data-tab="${id}">Ver preços ${icon('seta')}</a>
</article>`;
}).join('\n');

/* Uma categoria por <details>: começa fechada, abre sem JavaScript. */
const precoPaineis = cats.map(c => {
  const id = 'p-' + slug(c);
  const n = D.precos[c].length;
  return `<details class="panel" id="${id}">
  <summary><h4>${esc(c)}</h4><span class="qt">${n} ${n === 1 ? 'serviço' : 'serviços'}</span></summary>
  <ul class="plist">${D.precos[c].map(([nome, valor, dur]) => {
    const p = precoParse(valor);
    const msg = `Olá! Quero agendar na Belivê: ${nome}${p.num != null ? ` (${p.de ? 'a partir de ' : ''}${p.texto})` : ''}. Quais horários vocês têm disponíveis?`;
    return `<li><span class="pn">${esc(nome)}${dur ? ` <em>${esc(dur)}</em>` : ''}</span><span class="pv">${precoHtml(valor)}</span><a class="wa-row" href="${wa(msg)}" target="_blank" rel="noopener" aria-label="Agendar ${esc(nome)} pelo WhatsApp">${icon('whatsapp')}</a></li>`;
  }).join('')}</ul>
  <p class="panel-wa"><a class="btn btn-line btn-sm" href="${wa(`Olá! Quero agendar um horário na Belivê (${c}). Quais horários vocês têm disponíveis?`)}" target="_blank" rel="noopener">${icon('whatsapp')}Agendar ${esc(c.toLowerCase())} pelo WhatsApp</a></p>
</details>`;
}).join('\n');

/* ---------- controle: verlopen datums en prijzen t.o.v. opgeslagen Trinks-lijst ---------- */
const vandaag = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Fortaleza' }).format(new Date()); // AAAA-MM-DD
Object.keys(C.excecoes || {}).filter(d => d < vandaag).forEach(d => warn(`Verlopen datum: ${d} staat nog in config.excecoes (conteudo.js).`));
JSON.stringify([D.seo, D.hero, D.faq, D.vagas, D.paginas, D.servicosTexto, D.precosNota, D.lojaConfig]).replace(/\b(\d{2})\/(\d{2})\/(\d{4})\b/g, (m, d, mes, a) => {
  if (`${a}-${mes}-${d}` < vandaag) warn(`Verlopen datum in een tekst: ${m}.`);
  return m;
});
/* dados/trinks-precos.csv: "nome do serviço;preço", nomes iguais aos do site. Zie dados/README.md. */
const trinksCsv = path.join(root, 'dados', 'trinks-precos.csv');
const trinks = !fs.existsSync(trinksCsv) ? [] : fs.readFileSync(trinksCsv, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/)
  .filter(l => l.trim() && !l.startsWith('#') && !/^servi[cç]o;/i.test(l)).map(l => l.split(';').map(x => x.trim()));
if (!trinks.length) warn('Geen Trinks-lijst opgeslagen (dados/trinks-precos.csv): prijzen niet vergeleken.');
else {
  const opSite = new Map(cats.flatMap(c => D.precos[c]).map(([n, v]) => [slug(n), [n, precoParse(v)]]));
  const gezien = new Set();
  trinks.forEach(([nome, valor]) => {
    const t = String(valor || '').replace(/[^\d.,]/g, '');
    const num = parseFloat(t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : t);
    const s = opSite.get(slug(nome));
    if (!s) return warn(`Trinks-lijst: "${nome}" staat niet (onder die naam) op de site.`);
    gezien.add(slug(nome));
    if (Number.isNaN(num)) warn(`Trinks-lijst: geen leesbare prijs bij "${nome}".`);
    else if (s[1].num !== num) warn(`Prijsverschil "${s[0]}": site ${s[1].de ? 'a partir de ' : ''}${s[1].texto}, Trinks ${brl(num)}.`);
  });
  const mist = [...opSite].filter(([k]) => !gezien.has(k)).map(([, [n]]) => n);
  if (mist.length) warn(`${mist.length} diensten van de site staan niet in de Trinks-lijst: ${mist.slice(0, 8).join(', ')}${mist.length > 8 ? ', …' : ''}.`);
}

/* ---------- galeria ---------- */
const galeria = D.galeria.map((g, i) => {
  const href = biggest(g.foto);
  return `<a class="ph" href="${href}" data-g="${esc(g.grupo)}" data-i="${i}"${g.destaque ? ' data-top' : ''} aria-label="Ampliar foto: ${esc(g.legenda)}">${img(g.foto, { alt: g.alt, sizes: '(min-width:900px) 280px, 46vw' }).replace('<img ', (g.pos || g.ar) ? `<img style="${g.pos ? `object-position:${esc(g.pos)};` : ''}${g.ar ? `aspect-ratio:${esc(g.ar)};` : ''}" ` : '<img ')}<span class="cap">${esc(g.legenda)}</span></a>`;
}).join('\n');
const usados = new Set(D.galeria.map(g => g.grupo));
const galeriaFiltros = D.galeriaFiltros.filter(f => f.id === 'todas' || usados.has(f.id)).map((f, i) =>
  `<button type="button" data-f="${esc(f.id)}" aria-pressed="${i === 0}">${esc(f.nome)}</button>`).join('');

/* ---------- produtos (só com foto) ---------- */
const LOJA = D.lojaConfig.ativa !== false; /* seção Produtos ligada/desligada em conteudo.js */
const comFoto = D.produtos.filter(p => /^foto:/.test(p[4]));
const semFoto = D.produtos.length - comFoto.length;
if (LOJA && semFoto) warn(`${semFoto} produtos ainda sem foto: aparecem como cartão simples (nome, marca e preço). Adicione 'foto:' em conteudo.js quando tiver a foto.`);
const porCat = {}; comFoto.forEach(p => (porCat[p[2]] = porCat[p[2]] || []).push(p));
const variados = []; // uma foto por categoria de cada vez: os primeiros produtos mostrados têm variedade
for (let i = 0; variados.length < comFoto.length; i++) Object.values(porCat).forEach(l => { if (l[i]) variados.push(l[i]); });
const ordenados = [...variados, ...D.produtos.filter(p => !/^foto:/.test(p[4]))];
const pcats = [...new Set(ordenados.map(p => p[2]))];
const produtoFiltros = ['Todos', ...pcats].map((c, i) =>
  `<button type="button" data-f="${i ? esc(slug(c)) : 'todas'}" aria-pressed="${i === 0}">${esc(c)}</button>`).join('');
const produtos = ordenados.map(([nome, marca, cat, preco, foto, opcoes]) => {
  const temFoto = /^foto:/.test(foto);
  const f = foto.replace(/^foto:/, '');
  const msg = `Olá! Quero reservar na Belivê: ${nome} (${marca}) – ${brl(preco)}. Retiro no salão.`;
  const q = slug([nome, marca, cat, (opcoes || []).join(' ')].join(' ')).replace(/-/g, ' ');
  return `<article class="prod${temFoto ? '' : ' prod-s'}" data-g="${esc(slug(cat))}" data-q="${esc(q)}">
  ${temFoto ? `<div class="pimg">${img(f, { alt: `${nome} – ${marca}`, sizes: '(min-width:900px) 200px, 44vw' })}</div>` : ''}
  <p class="pm">${esc(marca)}</p>
  <h3>${esc(nome)}</h3>
  ${opcoes ? `<p class="po">Opções: ${esc(opcoes.join(', '))}</p>` : ''}
  <p class="pp">${brl(preco)}</p>
  <a class="btn btn-line btn-sm" href="${wa(msg)}" target="_blank" rel="noopener">${icon('whatsapp')}Reservar</a>
</article>`;
}).join('\n');

/* ---------- equipe ---------- */
const equipe = D.equipe.map(m => {
  const foto = m.foto ? img(m.foto, { alt: `Foto de ${m.nome}`, sizes: '(min-width:900px) 190px, 45vw' }) : `<span class="mono" aria-hidden="true">${esc(m.nome[0])}</span>`;
  return `<li><div class="av${m.foto ? '' : ' av-ph'}">${foto}</div><b>${esc(m.nome)}</b><span>${esc(m.funcao)}</span>` +
    (m.insta ? `<a href="https://www.instagram.com/${esc(m.insta)}/" target="_blank" rel="noopener" aria-label="@${esc(m.insta)} – Instagram de ${esc(m.nome)}">@${esc(m.insta)}</a>` : '') + '</li>';
}).join('\n');

/* ---------- avaliações ---------- */
const nota = D.nota ? `<p class="rate"><span class="stars" aria-hidden="true">★★★★★</span> <b>${esc(D.nota.valor)}</b> no ${esc(D.nota.fonte)} · ${esc(D.nota.total)} avaliações</p>` : '';
const depoimentos = D.depoimentos.map(d =>
  `<figure class="q"><blockquote><p>“${esc(d.texto)}”</p></blockquote><figcaption><b>${esc(d.autor)}</b> · ${esc(d.fonte)}</figcaption></figure>`).join('\n');

/* ---------- vagas (aan/uit) ---------- */
const V = D.vagas || {};
const vagasAtivo = !!V.ativo;
/* Na página inicial só uma faixa curta; a vaga completa fica em /vagas (src/vagas.html). */
const vagas = vagasAtivo ? `<!-- 7. VAGAS -->
<aside class="vagas-faixa" id="vagas" aria-label="Trabalhe conosco">
  <div class="wrap"><p><b>${esc(V.titulo)}:</b> ${esc(V.cargo)}</p><a class="btn btn-line btn-sm" href="/vagas">Ver a vaga</a></div>
</aside>` : '';

/* ---------- horários ---------- */
const dias = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
const h = n => (Number.isInteger(n) ? n + 'h' : Math.floor(n) + 'h' + String(Math.round((n % 1) * 60)).padStart(2, '0'));
const horarios = [1, 2, 3, 4, 5, 6, 0].map(d => {
  const x = C.horarios[d];
  return `<tr data-d="${d}"><th scope="row">${dias[d]}</th><td>${x ? `${h(x[0])} às ${h(x[1])}` : 'Fechado'}</td></tr>`;
}).join('');
const dow = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const hh = n => String(Math.floor(n)).padStart(2, '0') + ':' + String(Math.round((n % 1) * 60)).padStart(2, '0');
const abre = Object.entries(C.horarios);

/* ---------- FAQ ---------- */
const faqItens = D.faq.filter(f => LOJA || !f.loja).map(f => (!LOJA && f.rSemLoja) ? { ...f, r: f.rSemLoja } : f);
const faq = faqItens.map(f => `<details><summary>${esc(f.p)}</summary><p>${esc(f.r)}</p></details>`).join('\n');

/* ---------- navegação: as páginas de serviço ficam dentro de "Serviços" ---------- */
const link = (href, t) => `<a href="${href}">${t}</a>`;
const nav = [
  `<div class="sub">${link('#servicos', 'Serviços')}<div class="sub-l">${D.paginas.map(p => link('/' + p.slug, esc(p.menu))).join('')}</div></div>`,
  link('#precos', 'Preços'), link('#fotos', 'Fotos'), ...(LOJA ? [link('#produtos', 'Produtos')] : []), link('#equipe', 'Equipe'), link('#avaliacoes', 'Avaliações'),
  ...(vagasAtivo ? [link('/vagas', 'Vagas')] : []), link('#localizacao', 'Localização')
].join('\n      ');

/* ---------- ícones (sprite) ---------- */
const sym = (id, d) => `<symbol id="i-${id}" viewBox="0 0 24 24">${d}</symbol>`;
const icones = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>${[
  sym('tesoura', '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.6 7.6 20 19M8.6 16.4 20 5"/>'),
  sym('esmalte', '<rect x="7.5" y="11" width="9" height="10" rx="2.5"/><path d="M9.5 11V8.5h5V11M11 8.5V3h2v5.5"/>'),
  sym('olho', '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  sym('pincel', '<path d="M20 4 11.500 12.500"/><path d="M11.500 12.500c-2.500-1-5 .5-5 3 0 1.500-.8 2.600-2.500 3.500 3 1 7.500.5 8.500-2.500.6-1.700-.2-3.300-1-4z"/>'),
  sym('brilho', '<path d="M11 3l1.800 5.200L18 10l-5.200 1.800L11 17l-1.800-5.200L4 10l5.200-1.800z"/><path d="M19 15l.7 1.800 1.800.7-1.800.7L19 20l-.7-1.800-1.800-.7 1.800-.7z"/>'),
  sym('folha', '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19c3-5 6-8 10-10"/>'),
  sym('whatsapp', '<path d="M3.500 20.500l1.300-4.300A8.500 8.500 0 1 1 8 19.200z"/><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l1-1.500-2-1-1 .7c-.9-.4-1.700-1.200-2.100-2.100l.7-1-1-2z"/>'),
  sym('instagram', '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r=".8"/>'),
  sym('telefone', '<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
  sym('pin', '<path d="M12 21s7-6.100 7-11.500A7 7 0 0 0 5 9.500C5 14.900 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>'),
  sym('relogio', '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  sym('calendario', '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
  sym('seta', '<path d="M5 12h14M13 6l6 6-6 6"/>'),
  sym('busca', '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>'),
  sym('menu', '<path d="M4 8h16M4 16h16"/>'),
  sym('x', '<path d="M6 6l12 12M18 6 6 18"/>'),
  sym('esq', '<path d="m15 5-7 7 7 7"/>'),
  sym('dir', '<path d="m9 5 7 7-7 7"/>')
].join('')}</defs></svg>`;

/* ---------- dados estruturados ---------- */
const nums = [];
cats.forEach(c => D.precos[c].forEach(([, v]) => { const p = precoParse(v); if (p.num != null) nums.push(p.num); }));
const offerOf = ([nome, valor]) => {
  const p = precoParse(valor);
  const o = { '@type': 'Offer', itemOffered: { '@type': 'Service', name: nome } };
  if (p.num != null) {
    if (p.de) o.priceSpecification = { '@type': 'PriceSpecification', minPrice: p.num, priceCurrency: 'BRL' };
    else { o.price = p.num.toFixed(2); o.priceCurrency = 'BRL'; }
  }
  return o;
};
const salao = {
  '@context': 'https://schema.org', '@type': 'BeautySalon', '@id': site + '/#salao',
  name: C.nome, legalName: C.razaoSocial, taxID: C.cnpj, alternateName: 'Belivê', url: site + '/',
  image: [`${site}/img/og.jpg`, site + biggest(D.hero.foto)], logo: site + '/logo.png',
  description: D.seo.descricao,
  telephone: '+' + C.whatsapp.replace(/^(\d{2})(\d{2})(\d{5})(\d{4})$/, '$1 $2 $3-$4'),
  priceRange: `R$ ${Math.min(...nums)} – R$ ${Math.max(...nums)}`,
  currenciesAccepted: 'BRL', paymentAccepted: C.pagamento,
  address: { '@type': 'PostalAddress', streetAddress: `${C.endereco} - ${C.bairro}`, addressLocality: C.cidade, addressRegion: C.uf, postalCode: C.cep, addressCountry: 'BR' },
  geo: { '@type': 'GeoCoordinates', latitude: C.lat, longitude: C.lng },
  hasMap: urlMaps, areaServed: { '@type': 'City', name: C.cidade },
  foundingDate: '2025-12',
  openingHoursSpecification: abre.map(([d, [a, f]]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: dow[d], opens: hh(a), closes: hh(f) })),
  sameAs: [C.instagram, C.trinks].filter(Boolean),
  specialOpeningHoursSpecification: Object.entries(C.excecoes || {}).map(([data, x]) => ({ '@type': 'OpeningHoursSpecification', validFrom: data, validThrough: data, opens: x ? hh(x[0]) : '00:00', closes: x ? hh(x[1]) : '00:00' })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Serviços',
    itemListElement: cats.map(c => ({ '@type': 'OfferCatalog', name: c, itemListElement: D.precos[c].map(offerOf) }))
  },
  potentialAction: { '@type': 'ReserveAction', target: { '@type': 'EntryPoint', urlTemplate: urlAgendar, actionPlatform: ['http://schema.org/DesktopWebPlatform', 'http://schema.org/MobileWebPlatform'] } }
};
/* aggregateRating bewust niet in JSON-LD: Google staat zelf-gepubliceerde sterren voor een lokaal bedrijf niet toe. De score blijft zichtbaar op de pagina. */
const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqItens.map(f => ({ '@type': 'Question', name: f.p, acceptedAnswer: { '@type': 'Answer', text: f.r } })) };
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

/* ---------- página ---------- */
const rd = f => fs.readFileSync(f, 'utf8');
const themeFile = f => (themeDir && fs.existsSync(path.join(themeDir, f))) ? '\n' + rd(path.join(themeDir, f)) : '';
/* CSS staat in de pagina zelf (geen blokkerend bestand); commentaar en inspringing gaan eruit. */
const cssRaw = (rd(path.join(src, 'belive.css')) + themeFile('theme.css'))
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').trim();
const jsRaw = rd(path.join(src, 'app.js')) + themeFile('theme.js');
const hero = D.hero;
const heroV = manifest[hero.foto];
const ctx = {
  seoTitulo: esc(D.seo.titulo), seoDescricao: esc(D.seo.descricao), site, nome: esc(C.nome), razaoSocial: esc(C.razaoSocial), cnpj: esc(C.cnpj),
  bairro: esc(C.bairro), cidade: esc(C.cidade), uf: esc(C.uf), cep: esc(C.cep), endereco: esc(C.endereco),
  telefone: esc(C.telefone), instagram: esc(C.instagram), instagramUser: esc(C.instagramUser),
  horarioTexto: esc(C.horarioTexto), atendimento: esc(C.atendimento), pagamento: esc(C.pagamento), inauguracao: esc(C.inauguracao),
  preloadHero: hero.video ? `<link rel="preload" as="image" href="/img/${hero.video}.webp" fetchpriority="high">` : `<link rel="preload" as="image" href="/img/${hero.foto}-${heroV.find(([w]) => w >= 800)?.[0] || heroV[heroV.length - 1][0]}.webp" imagesrcset="${heroV.map(([w]) => `/img/${hero.foto}-${w}.webp ${w}w`).join(', ')}" imagesizes="(min-width:900px) 460px, 84vw" fetchpriority="high">`,
  robots: PREVIEW ? 'noindex,nofollow' : 'index,follow,max-image-preview:large',
  themeColor: themeMeta.themeColor || '#FBF9F6',
  themeHead: (themeMeta.preload || []).map(f => `<link rel="preload" href="/fonts/${f}" as="font" type="font/woff2" crossorigin>`).join('\n'),
  css: `<style>\n${cssRaw}\n</style>`, appJs: `app.${hash(jsRaw)}.js`,
  jsonld: ld([{ '@context': 'https://schema.org', '@type': 'WebSite', name: C.nome, alternateName: 'Belivê', url: site + '/' }, salao]) + '\n' + ld(faqLd),
  icones, nav, urlAgendar: esc(urlAgendar), agendarAttrs: ' target="_blank" rel="noopener"',
  urlTel: 'tel:+' + C.whatsapp, urlWhats: esc(wa('Olá! Vim pelo site da Belivê.')), urlRota: esc(urlRota), urlWaze: esc(urlWaze), urlMaps: esc(urlMaps), urlEmbed: esc(urlEmbed),
  urlGoogleReviews: esc(urlGoogleReviews), urlGoogleWrite: esc(urlGoogleWrite),
  heroTitulo: esc(hero.titulo), heroTexto: esc(hero.texto),
  heroImg: hero.video
    ? `<video src="/img/${hero.video}.mp4" poster="/img/${hero.video}.webp" width="720" height="936" autoplay muted loop playsinline preload="metadata" aria-label="Vídeo de clientes no salão Belivê: cabelo, maquiagem e atendimento"></video><button class="vbtn" type="button" aria-label="Pausar vídeo">❚❚</button>`
    : img(hero.foto, { alt: hero.fotoAlt, sizes: '(min-width:900px) 460px, 84vw', eager: true }),
  heroExtra: hero.video ? '' : '<figure class="arch arch-b">' + img(hero.foto2, { alt: hero.foto2Alt, sizes: '220px' }) + '</figure>',
  servicosTexto: esc(D.servicosTexto), servicos, precoPaineis, precosNota: esc(D.precosNota),
  galeria, galeriaFiltros,
  lojaMensagem: esc(D.lojaConfig.mensagem), lojaAviso: esc(D.lojaConfig.aviso), produtoFiltros, produtos, produtosTotal: ordenados.length,
  equipe, nota, depoimentos, vagas, horarios, faq,
  logoImg: img('logo', { alt: 'Espaço Belivê', sizes: '220px' }),
  ano: new Date().getFullYear(),
  cfgJson: JSON.stringify({ horarios: C.horarios, excecoes: C.excecoes, tz: 'America/Fortaleza' }).replace(/</g, '\\u003c')
};
function render(tpl) {
  if (!LOJA) tpl = tpl.replace(/<!-- 4\. PRODUTOS -->[\s\S]*?<\/section>\s*/, '');
  const out = tpl.replace(/\{\{(\w+)\}\}/g, (m, k) => {
    if (!(k in ctx)) throw new Error('Onbekende plek in template: ' + m);
    return ctx[k];
  });
  return out;
}

/* ---------- páginas de serviço (D.paginas, modelo src/servico.html) ---------- */
const precoDe = {};
cats.forEach(c => D.precos[c].forEach(([n, v]) => { precoDe[n] = precoParse(v); }));
const comPrecos = txt => txt.replace(/\[\[(.+?)\]\]/g, (m, n) => {
  if (!precoDe[n] || precoDe[n].num == null) throw new Error('Preço não encontrado na tabela: ' + n);
  return (precoDe[n].de ? 'a partir de ' : '') + precoDe[n].texto;
});
const paginas = D.paginas.map(pg => {
  const linhas = pg.precos.flatMap(([cat, filtro]) => D.precos[cat].filter(([n]) => !filtro || new RegExp(filtro, 'i').test(n)));
  const fotos = pg.fotos.map(nome => {
    const g = D.galeria.find(x => x.foto === nome);
    if (!g) throw new Error(`Foto "${nome}" da página /${pg.slug} não está na galeria.`);
    return `<a class="ph" href="${biggest(g.foto)}">${img(g.foto, { alt: g.alt, sizes: '(min-width:900px) 280px, 46vw' })}<span class="cap">${esc(g.legenda)}</span></a>`;
  }).join('\n');
  const perguntas = pg.faq.map(f => ({ p: f.p, r: comPrecos(f.r) }));
  const url = `${site}/${pg.slug}`;
  return { slug: pg.slug, ctx: {
    pagSlug: pg.slug, pagTitulo: esc(pg.titulo), pagDescricao: esc(comPrecos(pg.descricao)), pagH1: esc(pg.h1), pagIntro: esc(pg.intro),
    pagPrecos: linhas.map(([n, v, dur]) => `<li><span class="pn">${esc(n)}${dur ? ` <em>${esc(dur)}</em>` : ''}</span><span class="pv">${precoHtml(v)}</span></li>`).join(''),
    pagFotosTitulo: esc(pg.fotosTitulo || 'Fotos'), pagFotos: fotos, pagFaqTitulo: esc(pg.faqTitulo),
    pagFaq: perguntas.map(f => `<details><summary>${esc(f.p)}</summary><p>${esc(f.r)}</p></details>`).join('\n'),
    pagWhats: esc(wa(pg.whats)),
    pagOutros: D.paginas.filter(o => o !== pg).map(o => `<a class="btn btn-line btn-sm" href="/${o.slug}">${esc(o.menu)}</a>`).join('\n      '),
    pagJsonld: ld({ '@context': 'https://schema.org', '@type': 'Service', '@id': url + '#servico', name: pg.servico, serviceType: pg.tipo, url,
      provider: { '@id': site + '/#salao', '@type': 'BeautySalon', name: C.nome, url: site + '/' }, areaServed: { '@type': 'City', name: C.cidade },
      hasOfferCatalog: { '@type': 'OfferCatalog', name: pg.servico, itemListElement: linhas.map(offerOf) } })
  } };
});

/* ---------- página /vagas ---------- */
if (vagasAtivo) Object.assign(ctx, {
  vagasTitulo: esc(`Vaga para ${V.cargo} em ${C.cidade} | ${C.nome}`),
  vagasDescricao: esc(`${V.titulo}: ${V.cargo} no ${C.bairro}, ${C.cidade}. ${V.texto}`),
  vagaCargo: esc(V.cargo.charAt(0).toUpperCase() + V.cargo.slice(1)), vagaKicker: esc(V.titulo), vagaChamada: esc(V.chamada), vagaTexto: esc(V.texto),
  vagaOferece: V.oferece.map(x => `<li>${esc(x)}</li>`).join(''),
  vagaBotao: esc(V.botao), vagaWhats: esc(wa(V.mensagem))
});

/* ---------- privacy-pagina ---------- */
const priv = fs.readFileSync(path.join(src, 'privacidade.html'), 'utf8');

/* ---------- medição do Google Ads (só com config.medicao.googleAds) ---------- */
const M = C.medicao || {};
const medJs = M.googleAds ? rd(path.join(src, 'medicao.js')) : '';
const medNome = `medicao.${hash(medJs)}.js`;
const comMedicao = html => !M.googleAds ? html : html.replace('</body>',
  `<script src="/${medNome}" data-ads="${esc(M.googleAds)}" data-whatsapp="${esc(M.whatsapp || '')}" data-agendamento="${esc(M.agendamento || '')}"${M.analytics ? ` data-analytics="${esc(M.analytics)}"` : ''} defer></script>\n</body>`);
const privacidade = !M.googleAds ? priv : priv
  .replace(/<li><b>Cookies e medição de acessos\.<\/b>[^\n]*<\/li>/, m => m.replace('Este site não usa cookies de análise nem de publicidade. ', '') +
    '\n<li><b>Medição de anúncios (Google Ads).</b> Somente se você aceitar, o site usa cookies do Google para saber se quem chegou por um anúncio clicou para falar no WhatsApp ou agendar. O Google recebe o seu endereço IP, informações do aparelho e esse clique; o conteúdo das suas mensagens não é enviado. Não usamos esses dados para anúncios personalizados. Você pode <a href="#" data-rever-cookies>mudar a sua escolha</a> quando quiser.</li>' +
    (M.analytics ? '\n<li><b>Estatísticas de visitas (Google Analytics).</b> Somente se você aceitar, o site usa cookies do Google para contar visitas, ver quais páginas e botões são usados e de onde vêm os visitantes. O Google recebe informações do aparelho, do navegador e da navegação no site. Você pode <a href="#" data-rever-cookies>mudar a sua escolha</a> quando quiser.</li>' : ''))
  .replace('Google (mapa)', M.analytics ? 'Google (mapa, medição de anúncios e estatísticas)' : 'Google (mapa e medição de anúncios)');
if (M.googleAds && !privacidade.includes('Medição de anúncios')) throw new Error('privacidade.html mudou: o texto sobre a medição não foi inserido.');

/* ---------- uitvoer ---------- */
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.writeFileSync(path.join(dist, 'index.html'), comMedicao(render(fs.readFileSync(path.join(src, 'index.html'), 'utf8'))));
fs.writeFileSync(path.join(dist, 'privacidade.html'), comMedicao(privacidade).replace(/index,follow/, PREVIEW ? ctx.robots : 'index,follow').replace(/\{\{site\}\}/g, site).replace('{{css}}', () => ctx.css)
  .replace(/\{\{(telefone|endereco|bairro|cidade|uf|cep|nome|razaoSocial|cnpj|instagramUser)\}\}/g, (m, k) => ctx[k]));
const tplServico = fs.readFileSync(path.join(src, 'servico.html'), 'utf8');
paginas.forEach(p => { Object.assign(ctx, p.ctx); fs.writeFileSync(path.join(dist, p.slug + '.html'), comMedicao(render(tplServico))); });
/* sem medição de anúncios: candidaturas não contam como cliente */
if (vagasAtivo) fs.writeFileSync(path.join(dist, 'vagas.html'), render(fs.readFileSync(path.join(src, 'vagas.html'), 'utf8')));
fs.writeFileSync(path.join(dist, '404.html'), render(fs.readFileSync(path.join(src, '404.html'), 'utf8')));
/* O domínio é servido pela Cloudflare, que lê dist/_headers (não o vercel.json).
   Os cabeçalhos de segurança vêm do vercel.json, para haver uma única fonte. */
const seguranca = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'))
  .headers.find(h => h.source === '/(.*)').headers.map(h => `  ${h.key}: ${h.value}`).join('\n');
fs.writeFileSync(path.join(dist, '_headers'), `/*
${seguranca}

/img/*
  Cache-Control: public, max-age=31536000, immutable
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
/*.js
  Cache-Control: public, max-age=31536000, immutable
`);
fs.writeFileSync(path.join(dist, ctx.appJs), jsRaw);
if (medJs) fs.writeFileSync(path.join(dist, medNome), medJs);
for (const f of ['logo.png', 'favicon-32.png', 'apple-touch-icon.png', 'icon-512.png']) fs.copyFileSync(path.join(root, f), path.join(dist, f));

const hoje = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  `  <url><loc>${site}/</loc><lastmod>${hoje}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n` +
  paginas.map(p => `  <url><loc>${site}/${p.slug}</loc><lastmod>${hoje}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>\n`).join('') +
  (vagasAtivo ? `  <url><loc>${site}/vagas</loc><lastmod>${hoje}</lastmod><changefreq>monthly</changefreq><priority>0.4</priority></url>\n` : '') +
  `  <url><loc>${site}/privacidade</loc><lastmod>${hoje}</lastmod><changefreq>yearly</changefreq><priority>0.2</priority></url>\n</urlset>\n`);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);

/* llms.txt: resumo para buscadores com IA, gerado do mesmo conteúdo */
const llms = [
  `# ${C.nome}`, '',
  `> Salão de beleza em ${C.cidade} (${C.uf}), no bairro ${C.bairro}. ${D.hero.texto}`, '',
  `- Endereço: ${C.endereco} – ${C.bairro}, ${C.cidade} – ${C.uf}, ${C.cep}`,
  `- Horário: ${C.horarioTexto}. ${C.atendimento}.`,
  `- WhatsApp: ${C.telefone} (${wa()})`,
  `- Instagram: ${C.instagram}`,
  C.trinks ? `- Agendamento online (Trinks): ${C.trinks}` : null,
  `- Site: ${site}/`, '',
  '## Serviços e preços', '',
  ...cats.map(c => `### ${c}\n` + D.precos[c].map(([n, v, d]) => `- ${n}: ${precoParse(v).de ? 'a partir de ' : ''}${precoParse(v).texto}${d ? ' (' + d + ')' : ''}`).join('\n') + '\n'),
  D.precosNota, ''
].filter(x => x != null).join('\n');
fs.writeFileSync(path.join(dist, 'llms.txt'), llms);

/* ---------- afbeeldingen, video en fonts: versie in de bestandsnaam ----------
   Alleen wat een pagina echt gebruikt gaat mee. Een vervangen bestand krijgt zo vanzelf een nieuwe naam. */
const assets = new Map();
const metVersie = (m, dir, naam, ext) => {
  if (!assets.has(m)) {
    const bron = path.join(root, dir, `${naam}.${ext}`);
    if (!fs.existsSync(bron)) throw new Error('Bestand ontbreekt: ' + m);
    const doel = `/${dir}/${naam}.${hash(fs.readFileSync(bron))}.${ext}`;
    fs.mkdirSync(path.join(dist, dir), { recursive: true });
    fs.copyFileSync(bron, path.join(dist, doel));
    assets.set(m, doel);
  }
  return assets.get(m);
};
fs.readdirSync(dist).filter(f => /\.(html|txt|xml)$/.test(f)).forEach(f => {
  const p = path.join(dist, f);
  fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/\/(img|fonts)\/([\w-]+)\.(webp|mp4|jpg|png|svg|woff2)/g, metVersie));
});
fs.copyFileSync(path.join(root, 'img', 'og.jpg'), path.join(dist, 'img', 'og.jpg')); // oud adres voor al gedeelde links

/* ---------- resumo ---------- */
const kb = f => (fs.statSync(path.join(dist, f)).size / 1024).toFixed(1) + ' KB';
console.log(`✔ dist/ gerado: index.html ${kb('index.html')}, CSS inline ${(cssRaw.length / 1024).toFixed(1)} KB, app.js ${kb(ctx.appJs)}, ${assets.size} bestanden in img/ en fonts/`);
console.log(`  ${cats.length} categorias de preço, ${comFoto.length} produtos com foto + ${semFoto} sem foto, ${D.galeria.length} fotos, ${D.equipe.length} pessoas, vagas ${vagasAtivo ? 'ativas' : 'desligadas'}`);
if (warnings.length) { console.log('\nATENÇÃO – por preencher / a verificar:'); warnings.forEach(w => console.log('  • ' + w)); }
