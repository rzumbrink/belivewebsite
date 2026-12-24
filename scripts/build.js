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
const site = (process.env.SITE_URL || C.site).replace(/\/$/, '');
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

/* ---------- galeria / fotos ---------- */
const galByFoto = Object.fromEntries(D.galeria.map(g => [g.foto, g]));
const phs = (names, sizes) => names.map(n => {
  const g = galByFoto[n]; if (!g) throw new Error('Foto fora da galeria: ' + n);
  const st = (g.pos ? `object-position:${esc(g.pos)};` : '') + (g.ar ? `aspect-ratio:${esc(g.ar)};` : '');
  return `<a class="ph" href="${biggest(g.foto)}" aria-label="Ampliar foto: ${esc(g.legenda)}">${img(g.foto, { alt: g.alt, sizes }).replace('<img ', st ? `<img style="${st}" ` : '<img ')}<span class="cap">${esc(g.legenda)}</span></a>`;
}).join('\n');
const GSIZES = '(min-width:900px) 280px, 46vw';

/* ---------- produtos (só com foto no topo) ---------- */
const LOJA = D.lojaConfig.ativa !== false; /* seção Produtos ligada/desligada em conteudo.js */
const comFoto = D.produtos.filter(p => /^foto:/.test(p[4]));
const semFoto = D.produtos.length - comFoto.length;
if (LOJA && semFoto) warn(`${semFoto} produtos sem foto: aparecem como cartão simples. Adicione 'foto:' em conteudo.js quando tiver a foto.`);
const porCat = {}; comFoto.forEach(p => (porCat[p[2]] = porCat[p[2]] || []).push(p));
const variados = [];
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
const membro = m => {
  const foto = m.foto ? img(m.foto, { alt: `Foto de ${m.nome}`, sizes: '112px' }) : `<span class="mono" aria-hidden="true">${esc(m.nome[0])}</span>`;
  return `<li><div class="av${m.foto ? '' : ' av-ph'}">${foto}</div><b>${esc(m.nome)}</b><span>${esc(m.funcao)}</span>` +
    (m.insta ? `<a href="https://www.instagram.com/${esc(m.insta)}/" target="_blank" rel="noopener" aria-label="@${esc(m.insta)} – Instagram de ${esc(m.nome)}">@${esc(m.insta)}</a>` : '') + '</li>';
};
const equipe = D.equipe.map(membro).join('\n');
const equipeDe = nomes => D.equipe.filter(m => nomes.includes(m.nome)).map(membro).join('\n');

/* ---------- avaliações ---------- */
const nota = D.nota ? `<p class="rate"><span class="stars" aria-hidden="true">★★★★★</span> <b>${esc(D.nota.valor)}</b> no ${esc(D.nota.fonte)} · ${esc(D.nota.total)} avaliações</p>` : '';
const depo = n => D.depoimentos.slice(0, n).map(d =>
  `<figure class="q"><blockquote><p>“${esc(d.texto)}”</p></blockquote><figcaption><b>${esc(d.autor)}</b> · ${esc(d.fonte)}</figcaption></figure>`).join('\n');

/* ---------- vagas ---------- */
const V = D.vagas || {};
const vagasAtivo = !!V.ativo;
const vagas = vagasAtivo ? `<section class="sec" id="vagas" aria-labelledby="h-vagas">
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

/* ---------- horários / faq ---------- */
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


const filtraFaq = l => l.filter(f => LOJA || !f.loja).map(f => (!LOJA && f.rSemLoja) ? { ...f, r: f.rSemLoja } : f);
D.faq.geral = filtraFaq(D.faq.geral);
const faqHtml = l => l.map(f => `<details><summary>${esc(f.p)}</summary><p>${esc(f.r)}</p></details>`).join('\n');
const faqLd = l => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: l.map(f => ({ '@type': 'Question', name: f.p, acceptedAnswer: { '@type': 'Answer', text: f.r } })) });

/* ---------- navegação ---------- */
const PAG = D.paginas;
const navItems = PAG.map(p => [`/${p.slug}`, p.menu]).concat([['/sobre-e-contato', 'Contato']]);
const navHtml = cur => navItems.map(([h, t]) => `<a href="${h}"${h === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('\n      ');
const footNav = PAG.map(p => `<a href="/${p.slug}">${p.menu}</a>`).join('<br>') + '<br><a href="/sobre-e-contato">Salão e contato</a>';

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
const salaoRef = { '@type': 'BeautySalon', '@id': site + '/#salao', name: C.nome };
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
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Serviços', itemListElement: cats.map(c => ({ '@type': 'OfferCatalog', name: c, itemListElement: D.precos[c].map(offerOf) })) },
  potentialAction: { '@type': 'ReserveAction', target: { '@type': 'EntryPoint', urlTemplate: urlAgendar, actionPlatform: ['http://schema.org/DesktopWebPlatform', 'http://schema.org/MobileWebPlatform'] } }
  /* aggregateRating de propósito ausente: o Google não aceita nota própria em LocalBusiness. A nota aparece só como texto, com a fonte. */
};
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const crumbs = (...itens) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: itens.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site + url })) });

/* ---------- peças de página ---------- */
const rd = f => fs.readFileSync(f, 'utf8');
const themeFile = f => (themeDir && fs.existsSync(path.join(themeDir, f))) ? '\n' + rd(path.join(themeDir, f)) : '';
const minCss = c => c.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};,>])\s*/g, '$1').replace(/;}/g, '}').replace(/: /g, ':').trim();
const cssRaw = minCss(rd(path.join(src, 'belive.css')) + themeFile('theme.css') + rd(path.join(src, 'extra.css')));
const jsRaw = rd(path.join(src, 'app.js')) + themeFile('theme.js');
const preload = (foto, sizes) => { const v = manifest[foto]; return `<link rel="preload" as="image" href="/img/${foto}-${(v.find(([w]) => w >= 800) || v[v.length - 1])[0]}.webp" imagesrcset="${v.map(([w]) => `/img/${foto}-${w}.webp ${w}w`).join(', ')}" imagesizes="${sizes}" fetchpriority="high">`; };
const HSIZES = '(min-width:900px) 460px, 92vw';
const agendar = (cls, txt, extra = '') => `<a class="btn ${cls}" href="${esc(urlAgendar)}" data-agendar target="_blank" rel="noopener"${extra}>${txt}</a>`;
const whatsBtn = (cls, txt, msg) => `<a class="btn ${cls}" href="${esc(wa(msg))}" target="_blank" rel="noopener">${icon('whatsapp')}${txt}</a>`;
const heroBlock = ({ kicker, h1, texto, foto, alt, pos, foto2, alt2, msg, stamp, video, cls = '' }) => `<section class="hero${cls}" id="inicio" aria-labelledby="h-hero">
  <div class="wrap hero-g">
    <div class="hero-t">
      <p class="kicker">${kicker}</p>
      <h1 id="h-hero">${esc(h1)}</h1>
      <p class="lead">${esc(texto)}</p>
      <div class="cta">
        ${agendar('btn-solid', icon('calendario') + 'Agendar meu horário')}
        ${whatsBtn('btn-line', 'Chamar no WhatsApp', msg)}
      </div>
      <ul class="facts">
        <li>${icon('relogio')}<span><b data-status>${esc(C.horarioTexto)}</b><small>${esc(C.atendimento)}</small></span></li>
        <li>${icon('pin')}<span><b>${esc(C.endereco)}</b><small>${esc(C.bairro)}, ${esc(C.cidade)} – ${esc(C.uf)}</small></span></li>
      </ul>
    </div>
    <div class="hero-v">
      <figure class="arch arch-a">${video ? `<video data-src="/img/${video}.mp4" poster="/img/${video}.webp" width="720" height="936" muted loop playsinline preload="none" aria-label="Vídeo de clientes no salão Belivê: cabelo, maquiagem e atendimento"></video><button class="vbtn" type="button" aria-label="Pausar vídeo">❚❚</button>` : img(foto, { alt, sizes: HSIZES, eager: true }).replace('<img ', pos ? `<img style="object-position:${pos}" ` : '<img ')}</figure>
      ${foto2 && !video ? `<figure class="arch arch-b">${img(foto2, { alt: alt2, sizes: '220px' })}</figure>` : ''}
      ${stamp ? `<p class="stamp">Aberto desde<br><b>${esc(C.inauguracao)}</b></p>` : ''}
    </div>
  </div>
</section>`;
const ctaFinal = msg => `<section class="sec cta-final" aria-labelledby="h-cta">
  <div class="wrap">
    <h2 id="h-cta">Pronta para o seu horário?</h2>
    <p>Agende online ou fale com a gente pelo WhatsApp.</p>
    <div class="btns">${agendar('btn-solid', icon('calendario') + 'Agendar meu horário')} ${whatsBtn('btn-line', 'Chamar no WhatsApp', msg)}</div>
  </div>
</section>`;
const locBlock = (comHoras) => `<section class="sec sand" id="localizacao" aria-labelledby="h-loc">
  <div class="wrap">
    <header class="head"><p class="kicker">Venha nos visitar</p><h2 id="h-loc">Salão no Itambé, Caucaia</h2></header>
    <div class="loc">
      <div class="loc-i">
        <address><b>${esc(C.nome)}</b><br>${esc(C.endereco)} – ${esc(C.bairro)}<br>${esc(C.cidade)} – ${esc(C.uf)}, ${esc(C.cep)}</address>
        <div class="btns">
          <a class="btn btn-solid" href="${esc(urlRota)}" target="_blank" rel="noopener">${icon('pin')}Como chegar</a>
          <a class="btn btn-line" href="${esc(urlWaze)}" target="_blank" rel="noopener">Abrir no Waze</a>
        </div>
        <h3 class="h3">Horário de funcionamento</h3>
        <p class="status" data-status-box><span class="dot" aria-hidden="true"></span><span data-status>${esc(C.horarioTexto)}</span></p>
        <table class="hours"><caption class="sr">Horário de funcionamento por dia da semana</caption><tbody>${horarios}</tbody></table>
        <p class="special" data-especiais hidden></p>
        <p class="note-l">${esc(C.atendimento)}. Para serviços mais longos, como mechas e coloração, recomendamos agendar.</p>
        <p class="note-l"><b>Pagamento:</b> ${esc(C.pagamento)}. Estacionamento grátis para clientes.</p>
      </div>
      <div class="loc-m">
        <div class="map">
          <iframe src="${esc(urlEmbed)}" title="Mapa com a localização da Belivê" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
        </div>
        <p class="note-l"><a href="${esc(urlMaps)}" target="_blank" rel="noopener">Abrir no Google Maps</a></p>
      </div>
    </div>
  </div>
</section>`;
const faqSec = (lista, titulo = 'Dúvidas frequentes') => `<section class="sec faq-sec" aria-labelledby="h-faq"><div class="wrap faq"><h2 class="h3" id="h-faq">${titulo}</h2>${faqHtml(lista)}</div></section>`;
const LIMITE_PRECOS = 10; /* serviços visíveis de início em cada categoria; o resto abre em 'Ver todos' */
const precosSec = p => {
  const blocos = p.tabs.map(t => {
    const l = D.precos[t], curta = l.length > LIMITE_PRECOS;
    return `${p.tabs.length > 1 ? `<h3 class="h3">${esc(t)}</h3>` : ''}<ul class="plist${curta ? ' curta' : ''}">${l.map(([nome, valor, dur], k) => {
      const pr = precoParse(valor);
      const msg = `Olá! Quero agendar na Belivê: ${nome}${pr.num != null ? ` (${pr.de ? 'a partir de ' : ''}${pr.texto})` : ''}. Quais horários vocês têm disponíveis?`;
      return `<li${k >= LIMITE_PRECOS ? ' data-extra' : ''}><span class="pn">${esc(nome)}${dur ? ` <em>${esc(dur)}</em>` : ''}</span><span class="pv">${precoHtml(valor)}</span><a class="wa-row" href="${wa(msg)}" target="_blank" rel="noopener" aria-label="Agendar ${esc(nome)} pelo WhatsApp">${icon('whatsapp')}</a></li>`;
    }).join('')}</ul>${curta ? `<p class="mais-precos"><button type="button" class="btn-mais" data-mais-precos aria-expanded="false">Ver todos os serviços (${l.length - LIMITE_PRECOS} a mais)</button></p>` : ''}`;
  }).join('\n');
  return `<section class="sec" id="precos" aria-labelledby="h-precos"><div class="wrap precos">
    <header class="head"><p class="kicker">Valores</p><h2 id="h-precos">Valores de ${esc(p.menu.toLowerCase())}</h2></header>
    ${blocos}
    <p class="note">${esc(D.precosNota)}</p>
    <p class="center">${agendar('btn-solid', 'Agendar meu horário')}</p>
  </div></section>`;
};

/* ---------- páginas ---------- */
const pages = [];   // { file, html }
const ctxBase = {
  site, nome: esc(C.nome), razaoSocial: esc(C.razaoSocial), cnpj: esc(C.cnpj), bairro: esc(C.bairro), cidade: esc(C.cidade), uf: esc(C.uf), cep: esc(C.cep), endereco: esc(C.endereco),
  telefone: esc(C.telefone), instagram: esc(C.instagram), instagramUser: esc(C.instagramUser), horarioTexto: esc(C.horarioTexto), atendimento: esc(C.atendimento),
  robots: PREVIEW ? 'noindex,nofollow' : 'index,follow,max-image-preview:large',
  themeColor: themeMeta.themeColor || '#FBF9F6',
  themeHead: (themeMeta.preload || []).map(f => `<link rel="preload" href="/fonts/${f}" as="font" type="font/woff2" crossorigin>`).join('\n'),
  urlTel: 'tel:+' + C.whatsapp, cssHash: hash(cssRaw), jsHash: hash(jsRaw), icones, footNav, urlAgendar: esc(urlAgendar), urlWhats: esc(wa('Olá! Vim pelo site da Belivê.')),
  logoImg: img('logo', { alt: C.nome, sizes: '220px' }),
  ano: new Date().getFullYear(),
  cfgJson: JSON.stringify({ horarios: C.horarios, excecoes: C.excecoes, tz: 'America/Fortaleza' }).replace(/</g, '\\u003c')
};
const layout = rd(path.join(src, 'layout.html'));
const render = (tpl, ctx) => tpl.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in ctx)) throw new Error('Onbekende plek in template: ' + m); return ctx[k]; });
const addPage = (file, canonicalPath, o) => pages.push({ file, url: canonicalPath, html: render(layout, Object.assign({}, ctxBase, {
  titulo: esc(o.titulo), descricao: esc(o.descricao), canonical: site + canonicalPath,
  ogImagem: o.ogImagem || site + '/img/og.jpg', ogW: o.ogW || 1200, ogH: o.ogH || 630, ogAlt: esc(o.ogAlt),
  preloadHero: o.preload || '', jsonld: o.jsonld, nav: navHtml(canonicalPath), body: o.body,
  urlWhatsPagina: esc(wa(o.msg || 'Olá! Vim pelo site da Belivê.'))
})) });

/* --- início --- */
const H0 = D.hero;
const cartoes = D.servicos.map(s => `<article class="card">
  ${s.foto ? `<span class="ico ico-foto">${img(s.foto, { sizes: themeMeta.servicoSizes || '112px' }).replace('<img ', `<img style="object-position:${s.pos || '50% 50%'}" `)}</span>` : `<span class="ico">${icon(s.icone)}</span>`}
  <h3>${esc(s.nome)}</h3>
  <p>${esc(s.texto)}</p>
  <p class="from">${esc(s.desde)}</p>
  <a class="more" href="/${s.pagina}">Ver valores e agendar ${icon('seta')}</a>
</article>`).join('\n');
const homeBody = `${heroBlock({ kicker: `${esc(C.bairro)} · ${esc(C.cidade)}, ${esc(C.uf)}`, h1: H0.titulo, texto: H0.texto, foto: H0.foto, alt: H0.fotoAlt, pos: H0.fotoPos, foto2: H0.foto2, alt2: H0.foto2Alt, video: H0.video, msg: 'Olá! Vim pelo site da Belivê e gostaria de agendar um horário.', stamp: true })}
<section class="trust" aria-label="Em resumo"><div class="wrap"><ul>${D.confianca.map(c => `<li>${icon(c.icone)}<span><b>${esc(c.texto)}</b><small>${esc(c.sub)}</small></span></li>`).join('')}</ul></div></section>

<section class="sec" id="servicos" aria-labelledby="h-servicos">
  <div class="wrap">
    <header class="head"><p class="kicker">O que fazemos</p><h2 id="h-servicos">O que você quer fazer hoje?</h2><p>${esc(D.servicosTexto)}</p></header>
    <div class="cards">${cartoes}</div>
  </div>
</section>

<section class="sec sand why" aria-labelledby="h-why">
  <div class="wrap">
    <header class="head"><p class="kicker">Belivê</p><h2 id="h-why">${esc(D.porque.titulo)}</h2></header>
    <ol class="why-l">${D.porque.itens.map(i => `<li><h3>${esc(i.t)}</h3><p>${esc(i.p)}</p></li>`).join('')}</ol>
  </div>
</section>

<section class="sec" id="fotos" aria-labelledby="h-fotos">
  <div class="wrap">
    <header class="head"><p class="kicker">Galeria</p><h2 id="h-fotos">${esc(D.destaquesTitulo)}</h2></header>
    <div class="gal" id="galeria">${phs(D.destaques, GSIZES)}</div>
    <p class="center ig"><a class="btn btn-line" href="${esc(C.instagram)}" target="_blank" rel="noopener">${icon('instagram')}Mais no Instagram ${esc(C.instagramUser)}</a></p>
  </div>
</section>

<section class="sec sand" id="avaliacoes" aria-labelledby="h-aval">
  <div class="wrap">
    <header class="head"><p class="kicker">Clientes</p><h2 id="h-aval">Quem já veio fala por nós</h2>${nota}</header>
    <div class="quotes" tabindex="0" role="region" aria-label="Avaliações de clientes">${depo(3)}</div>
    <p class="center btns"><a class="btn btn-line" href="${esc(urlGoogleReviews)}" target="_blank" rel="noopener">Ver avaliações no Google</a> <a class="btn btn-line" href="${esc(urlGoogleWrite)}" target="_blank" rel="noopener">Avaliar a Belivê</a></p>
  </div>
</section>

<section class="sec" id="equipe" aria-labelledby="h-equipe">
  <div class="wrap">
    <header class="head"><p class="kicker">Quem cuida de você</p><h2 id="h-equipe">Nossa equipe</h2><p>Conheça quem cuida do seu cabelo, unhas, pele e maquiagem.</p></header>
    <ul class="team team-strip">${equipe}</ul>
  </div>
</section>

${locBlock()}
${ctaFinal('Olá! Vim pelo site da Belivê e gostaria de agendar um horário.')}`;
addPage('index.html', '/', {
  titulo: D.seo.titulo, descricao: D.seo.descricao, ogAlt: 'Logo da Belivê – Espaço de Beleza e cliente com cabelo loiro iluminado',
  preload: H0.video ? `<link rel="preload" as="image" href="/img/${H0.video}.webp" fetchpriority="high">` : preload(H0.foto, HSIZES), body: homeBody, jsonld: ld(salao)
});

/* --- páginas de serviço --- */
PAG.forEach(p => {
  const url = '/' + p.slug, msg = p.msg, outras = PAG.filter(x => x.slug !== p.slug);
  const lista = D.faq[p.slug] || [];
  const body = `<nav class="crumbs wrap" aria-label="Você está em"><a href="/">Início</a> <span aria-hidden="true">/</span> <span aria-current="page">${esc(p.cardNome)}</span></nav>
${heroBlock({ kicker: `${esc(C.bairro)} · ${esc(C.cidade)}, ${esc(C.uf)}`, h1: p.h1, texto: p.intro, foto: p.foto, alt: p.fotoAlt, msg, cls: ' pg' })}
${precosSec(p)}
<section class="sec sand" id="fotos" aria-labelledby="h-fotos">
  <div class="wrap">
    <header class="head"><p class="kicker">Galeria</p><h2 id="h-fotos">Trabalhos feitos na Belivê</h2></header>
    <div class="gal" id="galeria">${phs(p.fotos, GSIZES)}</div>
    <p class="center ig"><a class="btn btn-line" href="${esc(C.instagram)}" target="_blank" rel="noopener">${icon('instagram')}Mais no Instagram ${esc(C.instagramUser)}</a></p>
  </div>
</section>
<section class="sec" id="equipe" aria-labelledby="h-equipe">
  <div class="wrap">
    <header class="head"><p class="kicker">Quem atende</p><h2 id="h-equipe">Profissionais desta área</h2></header>
    <ul class="team team-strip">${equipeDe(p.quem)}</ul>
  </div>
</section>
${lista.length ? faqSec(lista) : ''}
<section class="sec sand outras" aria-labelledby="h-outras"><div class="wrap"><h2 class="h3" id="h-outras">Veja também</h2><p>${outras.map(x => `<a class="btn btn-line btn-sm" href="/${x.slug}">${esc(x.cardNome)}</a>`).join(' ')}${p.slug === 'cabelo' ? ' <a class="btn btn-line btn-sm" href="/mechas">Mechas e loiros: preços e fotos</a>' : ''}</p></div></section>
${ctaFinal(msg)}`;
  const v = manifest[p.foto], big = v[v.length - 1];
  addPage(p.slug + '.html', url, {
    titulo: p.title, descricao: p.desc, ogAlt: p.fotoAlt, ogImagem: site + biggest(p.foto), ogW: big[0], ogH: big[1], msg,
    preload: preload(p.foto, HSIZES), body,
    jsonld: ld(crumbs(['Início', '/'], [p.cardNome, url])) + '\n' + ld({
      '@context': 'https://schema.org', '@type': 'Service', name: p.h1, serviceType: p.cardNome, url: site + url, provider: salaoRef,
      areaServed: { '@type': 'City', name: C.cidade },
      hasOfferCatalog: { '@type': 'OfferCatalog', name: p.cardNome, itemListElement: p.tabs.flatMap(t => D.precos[t].map(offerOf)) }
    }) + (lista.length ? '\n' + ld(faqLd(lista)) : '')
  });
});

/* --- sobre e contato --- */
const contatoBody = `<nav class="crumbs wrap" aria-label="Você está em"><a href="/">Início</a> <span aria-hidden="true">/</span> <span aria-current="page">Salão e contato</span></nav>
${heroBlock({ kicker: `${esc(C.bairro)} · ${esc(C.cidade)}, ${esc(C.uf)}`, h1: 'Salão no Itambé, em Caucaia', texto: `Estamos na ${C.endereco}, com estacionamento grátis para clientes. Venha nos visitar ou agende pelo site e pelo WhatsApp.`, foto: 'cadeiras', alt: 'Cadeira de corte preta com detalhe em madeira, em frente ao espelho do salão', msg: 'Olá! Vim pelo site da Belivê.', cls: ' pg' })}
<section class="sec sand" id="equipe" aria-labelledby="h-equipe">
  <div class="wrap">
    <header class="head"><p class="kicker">Quem cuida de você</p><h2 id="h-equipe">Nossa equipe de profissionais</h2></header>
    <ul class="team">${equipe}</ul>
  </div>
</section>
${locBlock()}
${faqSec(D.faq.geral, 'Dúvidas frequentes')}
${LOJA ? `<section class="sec" id="produtos" aria-labelledby="h-produtos">
  <div class="wrap">
    <header class="head"><p class="kicker">Loja</p><h2 id="h-produtos">Produtos para retirar no salão</h2><p>${esc(D.lojaConfig.mensagem)}</p></header>
    <p class="aviso">${icon('pin')}${esc(D.lojaConfig.aviso)}</p>
    <div class="chips" role="group" aria-label="Filtrar produtos" data-filtro="produtos">${produtoFiltros}</div>
    <form class="busca" role="search" data-busca onsubmit="return false">
      <label class="sr" for="busca-produtos">Buscar produto ou marca</label>
      ${icon('busca')}
      <input type="search" id="busca-produtos" name="q" placeholder="Buscar produto ou marca" autocomplete="off" enterkeyhint="search">
    </form>
    <p class="busca-n" aria-live="polite" data-busca-n></p>
    <div class="prods" id="lista-produtos" data-total="${ordenados.length}">${produtos}</div>
    <p class="busca-vazio" data-busca-vazio hidden>Nenhum produto encontrado. <a href="${esc(wa('Olá! Vim pelo site da Belivê.'))}" target="_blank" rel="noopener">Pergunte pelo WhatsApp</a>: talvez tenhamos o que você procura.</p>
    <p class="center"><button type="button" class="btn btn-line" data-mais hidden>Ver mais produtos</button></p>
  </div>
</section>` : ''}
${vagas}
${ctaFinal('Olá! Vim pelo site da Belivê.')}`;
addPage('sobre-e-contato.html', '/sobre-e-contato', {
  titulo: 'Salão no Itambé, Caucaia – endereço e horário | Belivê',
  descricao: 'Belivê na R. João Forte, 589, Itambé, Caucaia. Segunda a sábado, 9h às 19h, estacionamento grátis. Veja a equipe, como chegar e tire dúvidas.',
  ogAlt: 'Logo da Belivê – Espaço de Beleza', body: contatoBody,
  preload: preload('cadeiras', HSIZES),
  jsonld: ld(crumbs(['Início', '/'], ['Salão e contato', '/sobre-e-contato'])) + '\n' + ld(faqLd(D.faq.geral))
});

if (!C.trinks) warn('config.trinks está vazio: o botão "Agendar" abre o WhatsApp.');
warn('Página "Salão e contato": falta a história curta do salão e os diferenciais reais [PREENCHER].');
warn('Confirmar o link do Trinks (config.trinks) e o número atual de profissionais.');

/* ---------- medição do Google Ads / GA4 (só com config.medicao.googleAds; só depois do aceite) ---------- */
const M = C.medicao || {};
const medJs = M.googleAds ? rd(path.join(src, 'medicao.js')) : '';
const comMedicao = html => !M.googleAds ? html : html.replace('</body>',
  `<script src="/medicao.js?v=${hash(medJs)}" data-ads="${esc(M.googleAds)}" data-whatsapp="${esc(M.whatsapp || '')}" data-agendamento="${esc(M.agendamento || '')}"${M.analytics ? ` data-analytics="${esc(M.analytics)}"` : ''} defer></script>\n</body>`);
pages.forEach(pg => { pg.html = comMedicao(pg.html); });

/* ---------- página /mechas (já existia no site; tudo vem de conteudo.js) ---------- */
const mechas = D.precos['Cabelo'].filter(([n]) => /mecha|descolora|decapagem/i.test(n));
const mechasMin = Math.min(...mechas.filter(([n]) => /^Mechas/.test(n)).map(([, v]) => precoParse(v).num));
const mechasFotosH = D.galeria.filter(g => g.grupo === 'cabelo' && /mechas|luzes|loiro/i.test(`${g.legenda} ${g.alt}`)).map(g =>
  `<a class="ph" href="${biggest(g.foto)}">${img(g.foto, { alt: g.alt, sizes: '(min-width:900px) 280px, 46vw' })}<span class="cap">${esc(g.legenda)}</span></a>`).join('\n');
const mechasFaq = D.faq.cabelo.concat(D.faq.geral.filter(f => /a partir de/i.test(f.p)));
const ctxMechas = Object.assign({}, ctxBase, {
  agendarAttrs: ' target="_blank" rel="noopener"', icones, precosNota: esc(D.precosNota),
  mechasTitulo: esc(`Mechas e loiros em ${C.cidade}: preços e fotos | ${C.nome}`),
  mechasDescricao: esc(`Mechas a partir de R$ ${mechasMin} em ${C.cidade}. Veja fotos da Belivê, conheça o teste de mechas e agende online.`),
  mechasPrecos: mechas.map(([n, v, dur]) => `<li><span class="pn">${esc(n)}${dur ? ` <em>${esc(dur)}</em>` : ''}</span><span class="pv">${precoHtml(v)}</span></li>`).join(''),
  mechasFotos: mechasFotosH, mechasFaq: faqHtml(mechasFaq),
  mechasWhats: esc(wa('Olá! Vi a página de mechas no site e gostaria de agendar uma avaliação.')),
  mechasJsonld: ld({ '@context': 'https://schema.org', '@type': 'Service', '@id': site + '/mechas#servico', name: 'Mechas', serviceType: 'Mechas e loiros', url: site + '/mechas',
    provider: salaoRef, areaServed: { '@type': 'City', name: C.cidade }, hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Mechas', itemListElement: mechas.map(offerOf) } })
});
pages.push({ file: 'mechas.html', url: '/mechas', html: comMedicao(render(rd(path.join(src, 'mechas.html')).replace('href="/#precos"', 'href="/cabelo#precos"'), ctxMechas)) });

/* ---------- uitvoer ---------- */
const priv = fs.readFileSync(path.join(src, 'privacidade.html'), 'utf8');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
pages.forEach(pg => fs.writeFileSync(path.join(dist, pg.file), pg.html));
const privM = !M.googleAds ? priv : priv;
fs.writeFileSync(path.join(dist, 'privacidade.html'), comMedicao(priv).replace(/index,follow/, PREVIEW ? ctxBase.robots : 'index,follow').replace(/\{\{site\}\}/g, site).replace(/\{\{cssHash\}\}/g, ctxBase.cssHash)
  .replace(/\{\{(telefone|endereco|bairro|cidade|uf|cep|nome|razaoSocial|cnpj|instagramUser)\}\}/g, (m, k) => ctxBase[k]));
fs.writeFileSync(path.join(dist, '404.html'), render(rd(path.join(src, '404.html')), Object.assign({}, ctxBase, { icones, agendarAttrs: ' target="_blank" rel="noopener"' })));
fs.writeFileSync(path.join(dist, '_headers'), `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n\n/img/*\n  Cache-Control: public, max-age=31536000, immutable\n/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n/*.css\n  Cache-Control: public, max-age=31536000, immutable\n/*.js\n  Cache-Control: public, max-age=31536000, immutable\n`);
if (medJs) fs.writeFileSync(path.join(dist, 'medicao.js'), medJs);
fs.writeFileSync(path.join(dist, 'belive.css'), cssRaw);
fs.writeFileSync(path.join(dist, 'app.js'), jsRaw);
for (const d of ['img', 'fonts']) fs.cpSync(path.join(root, d), path.join(dist, d), { recursive: true });
fs.rmSync(path.join(dist, 'img', 'manifest.json'));
for (const f of ['logo.png', 'favicon-32.png', 'apple-touch-icon.png', 'icon-512.png']) fs.copyFileSync(path.join(root, f), path.join(dist, f));

const hoje = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  pages.map(pg => `  <url><loc>${site}${pg.url}</loc><lastmod>${hoje}</lastmod><priority>${pg.url === '/' ? '1.0' : '0.8'}</priority></url>\n`).join('') +
  `  <url><loc>${site}/privacidade</loc><lastmod>${hoje}</lastmod><priority>0.2</priority></url>\n</urlset>\n`);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);

const llms = [
  `# ${C.nome}`, '',
  `> Salão de beleza em ${C.cidade} (${C.uf}), no bairro ${C.bairro}. ${D.hero.texto}`, '',
  `- Endereço: ${C.endereco} – ${C.bairro}, ${C.cidade} – ${C.uf}, ${C.cep}`,
  `- Horário: ${C.horarioTexto}. ${C.atendimento}.`,
  `- WhatsApp: ${C.telefone} (${wa()})`,
  `- Instagram: ${C.instagram}`,
  C.trinks ? `- Agendamento online (Trinks): ${C.trinks}` : null,
  `- Site: ${site}/`, '',
  '## Páginas', '', ...PAG.map(p => `- ${p.cardNome}: ${site}/${p.slug}`), `- Salão e contato: ${site}/sobre-e-contato`, '',
  '## Serviços e preços', '',
  ...cats.map(c => `### ${c}\n` + D.precos[c].map(([n, v, d]) => `- ${n}: ${precoParse(v).de ? 'a partir de ' : ''}${precoParse(v).texto}${d ? ' (' + d + ')' : ''}`).join('\n') + '\n'),
  D.precosNota, ''
].filter(x => x != null).join('\n');
fs.writeFileSync(path.join(dist, 'llms.txt'), llms);

const kb = f => (fs.statSync(path.join(dist, f)).size / 1024).toFixed(1) + ' KB';
console.log(`✔ dist/ gerado: ${pages.length} páginas + privacidade; index ${kb('index.html')}, belive.css ${kb('belive.css')}, app.js ${kb('app.js')}`);
if (warnings.length) { console.log('\nATENÇÃO – por preencher / a verificar:'); warnings.forEach(w => console.log('  • ' + w)); }
