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
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
/* THEME=a|b → desenho alternativo (src/themes/<id>/theme.css [+ theme.js]); vazio = site atual. OUT = pasta de saída. */
const DEFAULT_THEME = 'a';   // desenho escolhido (Luxury Editorial). THEME=base = site anterior; THEME=b = alternativa. Só o padrão é indexável.
const THEME = process.env.THEME !== undefined ? process.env.THEME.trim() : DEFAULT_THEME;
const themeDir = THEME && THEME !== 'base' ? path.join(__dirname, '..', 'src', 'themes', THEME) : null;
if (themeDir && !fs.existsSync(themeDir)) throw new Error('Tema desconhecido: ' + THEME);
const PREVIEW = THEME !== DEFAULT_THEME || process.env.BELIVE_PREVIEW === '1';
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
const pausa = C.pausaAgenda || null; /* conteudo.js: pausaAgenda → botões de agenda online viram WhatsApp */
const urlAgendar = (!pausa && C.trinks) || wa(pausa ? 'Olá! Vim pelo site da Belivê e gostaria de saber os horários disponíveis.' : 'Olá! Vim pelo site da Belivê e gostaria de agendar um horário.');
const onlineAtivo = !pausa && !!C.trinks;
const agendarTexto = onlineAtivo ? 'Agendar horário' : 'Fale pelo WhatsApp';
/* Na pausa o botão principal já abre o WhatsApp: o segundo botão leva então aos preços (nunca dois botões iguais). */
const semBotaoRepetido = (html, whats) => onlineAtivo ? html : html.replace(
  `<a class="btn btn-solid" href="{{urlAgendar}}"{{agendarAttrs}}>{{agendarTexto}}</a> <a class="btn btn-line" href="{{${whats}}}" target="_blank" rel="noopener">WhatsApp</a>`,
  `<a class="btn btn-solid" href="{{${whats}}}" target="_blank" rel="noopener">{{agendarTexto}}</a> <a class="btn btn-line" href="/#precos">Todos os preços</a>`);
/* Durante a pausa nenhum texto público promete agenda online (descrição, hero, serviços, mechas, FAQ). */
const semAgenda = t => pausa ? String(t).replace(/agende online/g, 'fale pelo WhatsApp').replace(/Agende online/g, 'Fale pelo WhatsApp') : t;
if (pausa) { D.seo.descricao = semAgenda(D.seo.descricao); D.hero.texto = semAgenda(D.hero.texto); D.servicosTexto = semAgenda(D.servicosTexto); }
const urlRota = `https://www.google.com/maps/dir/?api=1&destination=${enc(C.nome + ', ' + enderecoCompleto)}&destination_place_id=${C.placeId}`;
const urlMaps = `https://www.google.com/maps/search/?api=1&query=${enc(C.nome)}&query_place_id=${C.placeId}`;
const urlWaze = `https://waze.com/ul?ll=${C.lat},${C.lng}&navigate=yes&zoom=17`;
const urlEmbed = `https://maps.google.com/maps?q=${enc('Espaço Belivê, ' + C.endereco + ' ' + C.cidade + ' - ' + C.uf)}&z=16&hl=pt-BR&output=embed`;
const urlGoogleReviews = `https://search.google.com/local/reviews?placeid=${C.placeId}`;
const urlGoogleWrite = `https://search.google.com/local/writereview?placeid=${C.placeId}`;

if (!C.trinks) warn('config.trinks está vazio: o botão "Agendar horário" abre o WhatsApp. Cole o link do Trinks em conteudo.js.');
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
  <p>${esc(s.texto)}</p>
  <p class="from">${esc(s.desde)}</p>
  <a class="more" href="#${id}" data-tab="${id}">Ver preços ${icon('seta')}</a>
</article>`;
}).join('\n');

const LIMITE_PRECOS = 10; /* serviços visíveis de início em cada categoria; o resto abre em 'Ver todos' */
const precoTabs = cats.map((c, i) => {
  const id = 'p-' + slug(c);
  return `<button type="button" role="tab" id="t-${id}" aria-controls="${id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(c)}</button>`;
}).join('');
const precoPaineis = cats.map((c, i) => {
  const id = 'p-' + slug(c);
  return `<div class="panel" role="tabpanel" id="${id}" aria-labelledby="t-${id}"${i ? ' hidden' : ''}>
  <h4 class="sr">${esc(c)}</h4>
  <ul class="plist${D.precos[c].length > LIMITE_PRECOS ? ' curta' : ''}">${D.precos[c].map(([nome, valor, dur], k) => {
    const p = precoParse(valor);
    const msg = `Olá! Quero agendar na Belivê: ${nome}${p.num != null ? ` (${p.de ? 'a partir de ' : ''}${p.texto})` : ''}. Quais horários vocês têm disponíveis?`;
    return `<li${k >= LIMITE_PRECOS ? ' data-extra' : ''}><span class="pn">${esc(nome)}${dur ? ` <em>${esc(dur)}</em>` : ''}</span><span class="pv">${precoHtml(valor)}</span><a class="wa-row" href="${wa(msg)}" target="_blank" rel="noopener" aria-label="Agendar ${esc(nome)} pelo WhatsApp">${icon('whatsapp')}</a></li>`;
  }).join('')}</ul>${D.precos[c].length > LIMITE_PRECOS ? `
  <p class="mais-precos"><button type="button" class="btn-mais" data-mais-precos aria-expanded="false">Ver todos os serviços (${D.precos[c].length - LIMITE_PRECOS} a mais)</button></p>` : ''}
  <p class="panel-wa"><a class="btn btn-line btn-sm" href="${wa(`Olá! Quero agendar um horário na Belivê (${c}). Quais horários vocês têm disponíveis?`)}" target="_blank" rel="noopener">${icon('whatsapp')}Agendar ${esc(c.toLowerCase())} pelo WhatsApp</a></p>
</div>`;
}).join('\n');

/* ---------- galeria ---------- */
const galeria = D.galeria.map((g, i) => {
  if (g.video) return `<div class="ph" data-g="${esc(g.grupo)}"><video src="/img/${g.video}.mp4" poster="/img/${g.video}.webp" width="720" height="900" autoplay muted loop playsinline preload="metadata" aria-label="Vídeo: ${esc(g.legenda)}"></video><span class="cap">${esc(g.legenda)}</span></div>`;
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
const estrelas = D.nota ? `<span class="stars" style="--nota:${Math.round(parseFloat(String(D.nota.valor).replace(',', '.')) / 5 * 100)}%" aria-hidden="true">★★★★★</span>` : '';
const notaTxt = D.nota ? `<b>${esc(D.nota.valor)}</b> no ${esc(D.nota.fonte)} · ${esc(D.nota.total)} avaliações` : '';
const nota = D.nota ? `<p class="rate">${estrelas} ${notaTxt}</p>` : '';
const notaHero = D.nota ? `<p class="rate rate-hero">${estrelas} <a href="#avaliacoes">${notaTxt}</a></p>` : '';
const depoimentos = D.depoimentos.map(d =>
  `<figure class="q"><blockquote><p>“${esc(d.texto)}”</p></blockquote><figcaption><b>${esc(d.autor)}</b> · ${esc(d.fonte)}</figcaption></figure>`).join('\n');

/* ---------- vagas (aan/uit) ---------- */
const V = D.vagas || {};
const vagasAtivo = !!V.ativo;
const vagas = vagasAtivo ? `<!-- 7. VAGAS -->
<section class="sec" id="vagas" aria-labelledby="h-vagas">
  <div class="wrap vagas">
    <div class="vagas-t">
      <p class="kicker">Trabalhe conosco</p>
      <h2 id="h-vagas">${esc(V.titulo)}</h2>
      <p>${esc(V.texto)}</p>
      <p><a class="btn btn-solid" href="${wa(V.mensagem)}" target="_blank" rel="noopener">${icon('whatsapp')}${esc(V.botao)}</a></p>
    </div>
    ${V.imagem ? `<div class="vagas-i">${img(V.imagem, { alt: V.imagemAlt || '', sizes: '(min-width:900px) 300px, 70vw' })}</div>` : ''}
  </div>
</section>` : '';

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
const faqItens = D.faq.filter(f => LOJA || !f.loja).map(f => (!LOJA && f.rSemLoja) ? { ...f, r: f.rSemLoja } : f).map(f => (pausa && f.rPausa) ? { ...f, r: f.rPausa } : f);
const faq = faqItens.map(f => `<details><summary>${esc(f.p)}</summary><p>${esc(f.r)}</p></details>`).join('\n');

/* ---------- navegação ---------- */
const nav = [['servicos', 'Serviços'], ['fotos', 'Fotos'], ...(LOJA ? [['produtos', 'Produtos']] : []), ['equipe', 'Equipe'], ['avaliacoes', 'Avaliações']]
  .concat([['localizacao', 'Localização']])
  .map(([id, t]) => `<a href="#${id}">${t}</a>`).join('\n      ').replace('<a href="#fotos">', '<a href="/mechas">Mechas</a>\n      <a href="#fotos">');
/* páginas de serviço: links reais no rodapé (o menu do topo fica como está) */
const paginasServico = (D.paginas || []);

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
  ...(pausa ? {} : { potentialAction: { '@type': 'ReserveAction', target: { '@type': 'EntryPoint', urlTemplate: urlAgendar, actionPlatform: ['http://schema.org/DesktopWebPlatform', 'http://schema.org/MobileWebPlatform'] } } })
};
/* aggregateRating bewust niet in JSON-LD: Google staat zelf-gepubliceerde sterren voor een lokaal bedrijf niet toe. De score blijft zichtbaar op de pagina. */
const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqItens.map(f => ({ '@type': 'Question', name: f.p, acceptedAnswer: { '@type': 'Answer', text: f.r } })) };
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

/* ---------- página ---------- */
const rd = f => fs.readFileSync(f, 'utf8');
const themeFile = f => (themeDir && fs.existsSync(path.join(themeDir, f))) ? '\n' + rd(path.join(themeDir, f)) : '';
const cssRaw = rd(path.join(src, 'belive.css')) + themeFile('theme.css');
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
  cssHash: hash(cssRaw), jsHash: hash(jsRaw),
  jsonld: ld([{ '@context': 'https://schema.org', '@type': 'WebSite', name: C.nome, alternateName: 'Belivê', url: site + '/' }, salao]) + '\n' + ld(faqLd),
  icones, nav, urlAgendar: esc(urlAgendar), agendarTexto,
  heroAgendarIcon: icon(onlineAtivo ? 'calendario' : 'whatsapp'),
  heroContato: onlineAtivo ? `<a class="hero-contact" href="${esc(wa('Olá! Vim pelo site da Belivê.'))}" target="_blank" rel="noopener">Prefere conversar? WhatsApp</a>` : '',
  mobileContato: onlineAtivo ? `<a class="btn btn-line" href="${esc(wa('Olá! Vim pelo site da Belivê.'))}" target="_blank" rel="noopener">${icon('whatsapp')}WhatsApp</a>` : '<a class="btn btn-line" href="#precos">Ver preços</a>',
  avisoPausa: pausa ? `<p class="note">${esc(pausa.texto || '')}</p>` : '', agendarAttrs: ' target="_blank" rel="noopener"',
  urlTel: 'tel:+' + C.whatsapp, urlWhats: esc(wa('Olá! Vim pelo site da Belivê.')), urlRota: esc(urlRota), urlWaze: esc(urlWaze), urlMaps: esc(urlMaps), urlEmbed: esc(urlEmbed),
  urlGoogleReviews: esc(urlGoogleReviews), urlGoogleWrite: esc(urlGoogleWrite),
  notaHero, footVagas: vagasAtivo ? '<a href="#vagas">Trabalhe conosco</a>' : '',
  empresa: C.razaoSocial && C.razaoSocial !== C.nome ? `${esc(C.nome)} · ${esc(C.razaoSocial)}` : esc(C.nome),
  heroTitulo: esc(hero.titulo), heroTexto: esc(hero.texto),
  heroImg: hero.video
    ? `<video src="/img/${hero.video}.mp4" poster="/img/${hero.video}.webp" width="720" height="936" autoplay muted loop playsinline preload="metadata" aria-label="Vídeo de clientes no salão Belivê: cabelo, maquiagem e atendimento"></video><button class="vbtn" type="button" aria-label="Pausar vídeo">❚❚</button>`
    : img(hero.foto, { alt: hero.fotoAlt, sizes: '(min-width:900px) 460px, 84vw', eager: true }),
  heroExtra: hero.video ? '' : '<figure class="arch arch-b">' + img(hero.foto2, { alt: hero.foto2Alt, sizes: '220px' }) + '</figure>',
  servicosTexto: esc(D.servicosTexto), servicos, precoTabs, precoPaineis, precosNota: esc(D.precosNota),
  galeria, galeriaFiltros,
  lojaMensagem: esc(D.lojaConfig.mensagem), lojaAviso: esc(D.lojaConfig.aviso), produtoFiltros, produtos, produtosTotal: ordenados.length,
  equipe, nota, depoimentos, vagas, horarios, faq,
  mapaImg: img('mapa', { alt: 'Mapa da região da Belivê no Itambé, Caucaia', sizes: '(min-width:900px) 560px, 92vw' }),
  logoImg: img('logo', { alt: 'Espaço Belivê', sizes: '220px' }).replace('loading="lazy"', 'loading="lazy"'),
  ano: new Date().getFullYear(),
  cfgJson: JSON.stringify({ horarios: C.horarios, excecoes: C.excecoes, tz: 'America/Fortaleza' }).replace(/</g, '\\u003c')
};
// logo.webp is niet in het manifest: voeg toe als het ontbreekt
function render(tpl) {
  if (!LOJA) tpl = tpl.replace(/<!-- 4\. PRODUTOS -->[\s\S]*?<\/section>\s*/, '');
  const out = tpl.replace(/\{\{(\w+)\}\}/g, (m, k) => {
    if (!(k in ctx)) throw new Error('Onbekende plek in template: ' + m);
    return ctx[k];
  });
  return out;
}

/* ---------- pagina /mechas (alles uit conteudo.js) ---------- */
const mechas = D.precos['Cabelo'].filter(([n]) => /mecha|descolora|decapagem/i.test(n));
const mechasMin = Math.min(...mechas.filter(([n]) => /^Mechas/.test(n)).map(([, v]) => precoParse(v).num));
const mechasDesc = `Mechas a partir de R$ ${mechasMin} em ${C.cidade}. Veja fotos da Belivê, conheça o teste de mechas e ${pausa ? 'fale pelo WhatsApp' : 'agende online'}.`;
const mechasFotos = D.galeria.filter(g => g.grupo === 'cabelo' && /mechas|luzes|loiro/i.test(`${g.legenda} ${g.alt}`)).map(g =>
  `<a class="ph" href="${biggest(g.foto)}">${img(g.foto, { alt: g.alt, sizes: '(min-width:900px) 280px, 46vw' })}<span class="cap">${esc(g.legenda)}</span></a>`).join('\n');
const mechasFaq = faqItens.filter(f => /mecha|a partir de/i.test(f.p));
Object.assign(ctx, {
  mechasTitulo: esc(`Mechas e loiros em ${C.cidade}: preços e fotos | Espaço Belivê`),
  mechasDescricao: esc(mechasDesc),
  mechasPrecos: mechas.map(([n, v, dur]) => `<li><span class="pn">${esc(n)}${dur ? ` <em>${esc(dur)}</em>` : ''}</span><span class="pv">${precoHtml(v)}</span></li>`).join(''),
  mechasFotos,
  mechasFaq: mechasFaq.map(f => `<details><summary>${esc(f.p)}</summary><p>${esc(f.r)}</p></details>`).join('\n'),
  mechasWhats: esc(wa('Olá! Vi a página de mechas no site e gostaria de agendar uma avaliação.')),
  mechasJsonld: ld({ '@context': 'https://schema.org', '@type': 'Service', '@id': site + '/mechas#servico', name: 'Mechas', serviceType: 'Mechas e loiros', url: site + '/mechas',
    provider: { '@id': site + '/#salao', '@type': 'BeautySalon', name: C.nome, url: site + '/' }, areaServed: { '@type': 'City', name: C.cidade },
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Mechas', itemListElement: mechas.map(offerOf) } })
});

/* ---------- privacy-pagina ---------- */
const priv = fs.readFileSync(path.join(src, 'privacidade.html'), 'utf8');

/* ---------- medição do Google Ads (só com config.medicao.googleAds) ---------- */
const M = PREVIEW ? {} : (C.medicao || {});
const medJs = M.googleAds ? rd(path.join(src, 'medicao.js')) : '';
const comMedicao = html => !M.googleAds ? html : html.replace('</body>',
  `<script src="/medicao.js?v=${hash(medJs)}" data-ads="${esc(M.googleAds)}" data-whatsapp="${esc(M.whatsapp || '')}" data-agendamento="${esc(M.agendamento || '')}"${M.analytics ? ` data-analytics="${esc(M.analytics)}"` : ''} defer></script>\n</body>`);
const privacidade = !M.googleAds ? priv : priv
  .replace(/<li><b>Cookies e medição de acessos\.<\/b>[^\n]*<\/li>/, m => m.replace('Este site não usa cookies de análise nem de publicidade. ', '') +
    '\n<li><b>Medição de anúncios (Google Ads).</b> Somente se você aceitar, o site usa cookies do Google para saber se quem chegou por um anúncio clicou para falar no WhatsApp ou agendar. O Google recebe o seu endereço IP, informações do aparelho e esse clique; o conteúdo das suas mensagens não é enviado. Não usamos esses dados para anúncios personalizados. Você pode <a href="#" data-rever-cookies>mudar a sua escolha</a> quando quiser.</li>' +
    (M.analytics ? '\n<li><b>Estatísticas de visitas (Google Analytics).</b> Somente se você aceitar, o site usa cookies do Google para contar visitas, ver quais páginas e botões são usados e de onde vêm os visitantes. O Google recebe informações do aparelho, do navegador e da navegação no site. Você pode <a href="#" data-rever-cookies>mudar a sua escolha</a> quando quiser.</li>' : ''))
  .replace('Google (mapa)', M.analytics ? 'Google (mapa, medição de anúncios e estatísticas)' : 'Google (mapa e medição de anúncios)');
if (M.googleAds && !privacidade.includes('Medição de anúncios')) throw new Error('privacidade.html mudou: o texto sobre a medição não foi inserido.');


/* ---------- páginas de serviço (D.paginas → /<slug>) ---------- */
const svLinks = [['mechas', 'Mechas'], ...paginasServico.map(pg => [pg.slug, pg.nome])];
ctx.linksServicos = svLinks.map(([s, n]) => `<li><a href="/${s}">${esc(n)}</a></li>`).join('');
const servicoTpl = semBotaoRepetido(fs.readFileSync(path.join(src, 'servico.html'), 'utf8'), 'svWhats');
const servicoPaginas = paginasServico.map(pg => {
  const lista = (D.precos[pg.categoria] || []).filter(([n]) => !pg.excluir || !new RegExp(pg.excluir, 'i').test(n));
  if (!lista.length) throw new Error(`Página /${pg.slug}: categoria "${pg.categoria}" sem serviços em conteudo.js`);
  const mins = lista.map(([, v]) => precoParse(v).num).filter(n => n != null);
  const url = `${site}/${pg.slug}`;
  const faqPg = faqItens.filter(f => new RegExp(pg.faq, 'i').test(f.p));
  const fotos = D.galeria.filter(g => g.foto && g.grupo === pg.grupoFotos && !(pg.excluir && new RegExp(pg.excluir, 'i').test(`${g.legenda} ${g.alt}`)));
  const outras = svLinks.filter(([s]) => s !== pg.slug).map(([s, n]) => `<a href="/${s}">${esc(n)}</a>`).join(' · ');
  const vars = {
    svNome: esc(pg.nome), svUrl: url, svH1: esc(`${pg.nome} em ${C.cidade}`), svIntro: esc(pg.intro),
    svTitulo: esc(`${pg.nome} em ${C.cidade}: preços e fotos | Espaço Belivê`),
    svDescricao: esc(`${pg.nome} em ${C.cidade}, no ${C.bairro}.${mins.length ? ` Valores a partir de R$ ${Math.min(...mins)}.` : ''} Veja os serviços, fotos e dúvidas. ${pausa ? 'Fale com a gente pelo WhatsApp.' : 'Agende online.'}`),
    svPrecos: lista.map(([n, v, dur]) => `<li><span class="pn">${esc(n)}${dur ? ` <em>${esc(dur)}</em>` : ''}</span><span class="pv">${precoHtml(v)}</span></li>`).join(''),
    svWhats: esc(wa(`Olá! Vi a página de ${pg.nome.toLowerCase()} no site e gostaria de agendar um horário.`)),
    svFotos: fotos.length ? `<section class="sec sand"><div class="wrap"><header class="head"><h2>Fotos</h2></header><div class="gal">${fotos.map(g =>
      `<a class="ph" href="${biggest(g.foto)}">${img(g.foto, { alt: g.alt, sizes: '(min-width:900px) 280px, 46vw' })}<span class="cap">${esc(g.legenda)}</span></a>`).join('\n')}</div></div></section>` : '',
    svFaq: faqPg.length ? `<div class="faq"><h2 class="h3">Dúvidas sobre ${esc(pg.nome.toLowerCase())}</h2>${faqPg.map(f => `<details><summary>${esc(f.p)}</summary><p>${esc(f.r)}</p></details>`).join('\n')}</div>` : '',
    svOutras: `Outros serviços: ${outras}`,
    svJsonld: ld({ '@context': 'https://schema.org', '@graph': [
      { '@type': 'Service', '@id': url + '#servico', name: pg.nome, url,
        provider: { '@id': site + '/#salao', '@type': 'BeautySalon', name: C.nome, url: site + '/' }, areaServed: { '@type': 'City', name: C.cidade },
        hasOfferCatalog: { '@type': 'OfferCatalog', name: pg.nome, itemListElement: lista.map(offerOf) } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: site + '/' },
        { '@type': 'ListItem', position: 2, name: pg.nome, item: url }] }
    ] })
  };
  return { pg, html: comMedicao(render(servicoTpl.replace(/\{\{sv(\w+)\}\}/g, (m, k) => { const v = vars['sv' + k]; if (v === undefined) throw new Error('Plek onbekend: ' + m); return v; }))) };
});

/* ---------- uitvoer ---------- */
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.writeFileSync(path.join(dist, 'index.html'), comMedicao(render(fs.readFileSync(path.join(src, 'index.html'), 'utf8'))));
fs.writeFileSync(path.join(dist, 'privacidade.html'), comMedicao(privacidade).replace(/index,follow/, PREVIEW ? ctx.robots : 'index,follow').replace(/\{\{site\}\}/g, site).replace(/\{\{cssHash\}\}/g, ctx.cssHash)
  .replace(/\{\{(telefone|endereco|bairro|cidade|uf|cep|nome|razaoSocial|cnpj|instagramUser)\}\}/g, (m, k) => ctx[k]));
fs.writeFileSync(path.join(dist, 'mechas.html'), comMedicao(render(semBotaoRepetido(fs.readFileSync(path.join(src, 'mechas.html'), 'utf8'), 'mechasWhats'))));
for (const { pg, html } of servicoPaginas) fs.writeFileSync(path.join(dist, pg.slug + '.html'), html);
fs.writeFileSync(path.join(dist, '404.html'), render(fs.readFileSync(path.join(src, '404.html'), 'utf8')));
/* cabeçalhos para Cloudflare Pages / Netlify (a Vercel usa o vercel.json; este arquivo é inofensivo lá) */
fs.writeFileSync(path.join(dist, '_headers'), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/img/*
  Cache-Control: public, max-age=31536000, immutable
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
/*.css
  Cache-Control: public, max-age=31536000, immutable
/*.js
  Cache-Control: public, max-age=31536000, immutable
`);
fs.writeFileSync(path.join(dist, 'belive.css'), cssRaw);
fs.writeFileSync(path.join(dist, 'app.js'), jsRaw);
if (medJs) fs.writeFileSync(path.join(dist, 'medicao.js'), medJs);
for (const d of ['img', 'fonts']) fs.cpSync(path.join(root, d), path.join(dist, d), { recursive: true });
fs.rmSync(path.join(dist, 'img', 'manifest.json'));
for (const f of ['logo.png', 'favicon-32.png', 'apple-touch-icon.png', 'icon-512.png']) fs.copyFileSync(path.join(root, f), path.join(dist, f));

/* lastmod = data do último commit que mudou os arquivos-fonte da página (não a data do build). Sem git: sem lastmod. */
const ultimaMudanca = arquivos => {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...arquivos], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return out || null;
  } catch (e) { return null; }
};
const base = ['conteudo.js', 'scripts/build.js', 'src/belive.css', 'src/app.js'];
const paginasSitemap = [
  { loc: '/', fontes: [...base, 'src/index.html'] },
  { loc: '/mechas', fontes: [...base, 'src/mechas.html'] },
  ...paginasServico.map(pg => ({ loc: '/' + pg.slug, fontes: [...base, 'src/servico.html'] })),
  { loc: '/privacidade', fontes: ['src/privacidade.html'] }
];
fs.writeFileSync(path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  paginasSitemap.map(({ loc, fontes }) => { const d = ultimaMudanca(fontes); return `  <url><loc>${site}${loc === '/' ? '/' : loc}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`; }).join('\n') + '\n</urlset>\n');
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);

/* llms.txt: resumo para buscadores com IA, gerado do mesmo conteúdo */
const llms = [
  `# ${C.nome}`, '',
  `> Salão de beleza em ${C.cidade} (${C.uf}), no bairro ${C.bairro}. ${D.hero.texto}`, '',
  `- Endereço: ${C.endereco} – ${C.bairro}, ${C.cidade} – ${C.uf}, ${C.cep}`,
  `- Horário: ${C.horarioTexto}. ${C.atendimento}.`,
  `- WhatsApp: ${C.telefone} (${wa()})`,
  `- Instagram: ${C.instagram}`,
  C.trinks ? (pausa ? `- Agendamento online (Trinks) pausado: ${pausa.texto || ''}` : `- Agendamento online (Trinks): ${C.trinks}`) : null,
  `- Site: ${site}/`, '',
  '## Serviços e preços', '',
  ...cats.map(c => `### ${c}\n` + D.precos[c].map(([n, v, d]) => `- ${n}: ${precoParse(v).de ? 'a partir de ' : ''}${precoParse(v).texto}${d ? ' (' + d + ')' : ''}`).join('\n') + '\n'),
  D.precosNota, ''
].filter(x => x != null).join('\n');
fs.writeFileSync(path.join(dist, 'llms.txt'), llms);

/* ---------- resumo ---------- */
const kb = f => (fs.statSync(path.join(dist, f)).size / 1024).toFixed(1) + ' KB';
console.log(`✔ dist/ gerado: index.html ${kb('index.html')}, belive.css ${kb('belive.css')}, app.js ${kb('app.js')}`);
console.log(`  ${cats.length} categorias de preço, ${comFoto.length} produtos com foto + ${semFoto} sem foto, ${D.galeria.length} fotos, ${D.equipe.length} pessoas, vagas ${vagasAtivo ? 'ativas' : 'desligadas'}`);
if (warnings.length) { console.log('\nATENÇÃO – por preencher / a verificar:'); warnings.forEach(w => console.log('  • ' + w)); }
