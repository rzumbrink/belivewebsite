#!/usr/bin/env node
/*
 * Gera as páginas locais de serviço (ex.: /mechas-caucaia/) a partir de conteudo.js.
 * Preços, equipe, endereço e links vêm sempre de conteudo.js; os textos ficam abaixo.
 * O domínio vem do <link rel="canonical"> do index.html (um único lugar para trocar).
 *
 * Rodar depois de mudar conteudo.js ou este arquivo:   node scripts/paginas.js
 * (e também  node scripts/prerender.js  para a página inicial)
 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const sb = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'conteudo.js'), 'utf8'), sb);
const D = sb.window.BELIVE, C = D.config;
const BASE = fs.readFileSync(path.join(root, 'index.html'), 'utf8').match(/<link rel="canonical" href="([^"]+?)\/?">/)[1].replace(/\/$/, '');

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const preco = p => String(p).replace(/^A R\$/, 'a partir de R$');
const wa = t => 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(t);
const item = (cat, nome) => {
  const r = D.precos[cat].find(x => x[0] === nome);
  if (!r) throw new Error('Serviço não encontrado em conteudo.js: ' + cat + ' / ' + nome);
  return r;
};
const equipe = nomes => nomes.map(n => {
  const p = D.equipe.find(e => e.nome === n);
  if (!p) throw new Error('Pessoa não encontrada em conteudo.js: ' + n);
  return p;
});

const PAGINAS = [
  {
    slug: 'mechas-caucaia',
    titulo: 'Mechas em Caucaia: softglow, brunette glow e blond protect | Belivê',
    descricao: 'Faça mechas em Caucaia, no Padre Romualdo: brunette glow, softglow e blond protect, com teste de mechas por R$ 20. Veja preços e agende pelo Trinks ou WhatsApp.',
    h1: 'Mechas em Caucaia',
    kicker: 'Cabelo · Padre Romualdo',
    intro: 'Na Belivê você faz mechas com avaliação do seu cabelo antes de começar. Mostramos o valor final antes do serviço, porque o preço depende do comprimento, do volume e do resultado que você quer.',
    categoria: 'Cabelo',
    destaque: 'Mechas',
    itens: ['Teste de mechas', 'Mechas brunette glow', 'Mechas softglow', 'Mechas blond protect', 'Tonalização Glow colour', 'Decapagem com acidificação'],
    itens2titulo: 'Cuidados para cabelo com mechas',
    itens2: ['Botox capilar', 'Nutrição', 'Hidratação', 'Acidificação', 'Reconstrução'],
    comoTitulo: 'Como funciona',
    como: [
      ['Teste de mechas', 'Por R$ 20 você vê como o seu cabelo reage antes do procedimento completo.'],
      ['Avaliação e valor', 'Olhamos comprimento, volume e o tom desejado e informamos o valor antes de começar.'],
      ['Reserve o tempo', 'Mechas softglow e blond protect levam cerca de 5 horas. Agende com antecedência.']
    ],
    equipe: ['Naty', 'Regi', 'Mikael', 'John'],
    equipeTexto: 'A equipe de cabelo da Belivê inclui a Naty (hair colorist), o Regi, o Mikael e o John. No agendamento pelo Trinks você escolhe a profissional.',
    faq: [
      ['Quanto custa fazer mechas em Caucaia?', 'Na Belivê, mechas brunette glow custam a partir de R$ 450, softglow a partir de R$ 600 e blond protect a partir de R$ 700. O valor final depende do comprimento e do volume do cabelo e é informado antes do serviço.'],
      ['Quanto tempo demora?', 'Mechas softglow e blond protect levam cerca de 5 horas. Na hora de agendar informamos o tempo previsto para o seu caso.'],
      ['Preciso fazer o teste de mechas?', 'O teste custa R$ 20 e mostra como o seu cabelo reage antes do procedimento completo. Fale com a gente para saber se ele é indicado para você.'],
      ['Preciso agendar?', 'Atendemos com hora marcada e por ordem de chegada. Para serviços longos, como mechas, recomendamos agendar para garantir o horário.']
    ],
    zap: 'Olá! Quero saber mais sobre mechas na Belivê.',
    irmas: ['manicure-caucaia', 'sobrancelhas-caucaia']
  },
  {
    slug: 'manicure-caucaia',
    titulo: 'Manicure e pedicure em Caucaia: gel, alongamento e spa dos pés | Belivê',
    descricao: 'Manicure e pedicure em Caucaia, no Padre Romualdo: esmaltação em gel, blindagem, alongamento e spa dos pés. Veja preços e agende pelo Trinks ou WhatsApp.',
    h1: 'Manicure e pedicure em Caucaia',
    kicker: 'Mãos e pés · Padre Romualdo',
    intro: 'Mão, pé, esmaltação em gel, blindagem, alongamento e spa dos pés em um salão no Padre Romualdo. Os valores abaixo são os da nossa tabela; alongamentos são “a partir de” e o preço final depende da técnica.',
    categoria: 'Mãos e pés',
    destaque: 'Mãos e pés',
    itens: ['Mão', 'Pé', 'Pé e mão', 'Esmaltação em gel', 'Banho de gel', 'Blindagem', 'Alongamento acrílico / gel / polygel', 'Manutenção', 'Spa dos pés', 'Plástica podal'],
    itens2titulo: 'Remoções e extras',
    itens2: ['Remoção de esmaltação em gel', 'Remoção de alongamento', 'Decoração', 'Francesinha', 'Esmaltação infantil'],
    comoTitulo: 'Bom saber',
    como: [
      ['Hora marcada ou ordem de chegada', 'Atendemos das 9h às 19h, de segunda a sábado.'],
      ['Alongamento', 'Leva cerca de 3h15. Agende com antecedência para garantir o horário.'],
      ['Esmaltação em gel', 'Também fazemos a remoção da esmaltação em gel (R$ 20).']
    ],
    equipe: ['Daniele', 'Thais', 'Dora', 'Lidia'],
    equipeTexto: 'Nossas manicures são a Daniele, a Thais, a Dora e a Lidia. No agendamento pelo Trinks você escolhe a profissional.',
    faq: [
      ['Quanto custa manicure e pedicure em Caucaia?', 'Na Belivê, mão custa R$ 35, pé R$ 35 e pé e mão R$ 60. Esmaltação em gel custa R$ 80.'],
      ['Quanto tempo leva o alongamento de unhas?', 'Cerca de 3h15. O alongamento (acrílico, gel ou polygel) é a partir de R$ 120 e a manutenção custa R$ 100.'],
      ['Vocês fazem spa dos pés?', 'Sim. O spa dos pés custa R$ 100, e também temos plástica podal a partir de R$ 100.'],
      ['Preciso agendar?', 'Atendemos com hora marcada e por ordem de chegada. Para alongamento, recomendamos agendar.']
    ],
    antesDepois: { titulo: 'Esmaltação: antes e depois', texto: 'Arraste a linha para comparar. Foto real de um atendimento na Belivê.', antes: 'unhas-antes', depois: 'unhas-depois', altAntes: 'Unhas antes da esmaltação', altDepois: 'Unhas depois da esmaltação na Belivê' },
    zap: 'Olá! Quero saber mais sobre manicure e pedicure na Belivê.',
    irmas: ['mechas-caucaia', 'sobrancelhas-caucaia']
  },
  {
    slug: 'sobrancelhas-caucaia',
    titulo: 'Sobrancelhas e cílios em Caucaia: design, brow lamination e nanoblading | Belivê',
    descricao: 'Design de sobrancelhas, henna, brow lamination, lash lifting e nanoblading em Caucaia, no Padre Romualdo. Veja preços e agende pelo Trinks ou WhatsApp.',
    h1: 'Sobrancelhas e cílios em Caucaia',
    kicker: 'Sobrancelha & cílios · Padre Romualdo',
    intro: 'Design, henna, brow lamination, lash lifting, nano fios e nanoblading no Padre Romualdo, em Caucaia. Veja os valores da nossa tabela e escolha o serviço que combina com você.',
    categoria: 'Sobrancelha & cílios',
    destaque: 'Sobrancelha',
    itens: ['Design simples', 'Design personalizado', 'Aplicação de henna', 'Aplicação de tintura', 'Brow lamination', 'Brow repair', 'Lash lifting', 'Nano fios', 'Nanoblading'],
    itens2titulo: null,
    itens2: [],
    comoTitulo: 'Bom saber',
    como: [
      ['Nanoblading e nano fios', 'Cada um leva cerca de 2 horas. Recomendamos agendar para garantir o horário.'],
      ['Design', 'Escolha entre o design simples e o personalizado.'],
      ['Horário', 'Atendemos de segunda a sábado, das 9h às 19h.']
    ],
    equipe: ['Deborah'],
    equipeTexto: 'A Deborah atende estética, sobrancelhas e cílios. No agendamento pelo Trinks você escolhe a profissional.',
    faq: [
      ['Quanto custa design de sobrancelhas em Caucaia?', 'Na Belivê, o design simples custa R$ 35 e o personalizado R$ 50. A aplicação de henna custa R$ 15.'],
      ['Quanto custa brow lamination e lash lifting?', 'Brow lamination custa R$ 120 e lash lifting R$ 130.'],
      ['Quanto tempo leva o nanoblading?', 'Cerca de 2 horas. O nanoblading custa R$ 600 e os nano fios R$ 420.'],
      ['Preciso agendar?', 'Atendemos com hora marcada e por ordem de chegada. Para nanoblading, recomendamos agendar.']
    ],
    zap: 'Olá! Quero saber mais sobre sobrancelhas e cílios na Belivê.',
    irmas: ['mechas-caucaia', 'manicure-caucaia']
  }
];
const porSlug = Object.fromEntries(PAGINAS.map(p => [p.slug, p]));

function linhaPreco(cat, nome) {
  const [n, v, d] = item(cat, nome);
  return '<li><span>' + esc(n) + (d ? ' <small>' + esc(d) + '</small>' : '') + '</span><b>' + esc(preco(v)) + '</b></li>';
}

function pagina(p) {
  const url = BASE + '/' + p.slug + '/';
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'Service', name: p.h1, serviceType: p.h1, url,
      areaServed: { '@type': 'City', name: 'Caucaia' },
      provider: { '@type': 'BeautySalon', name: 'Belivê – Espaço de Beleza', url: BASE + '/', telephone: '+55 85 99818-4831',
        address: { '@type': 'PostalAddress', streetAddress: 'R. João Forte, 589 - Padre Romualdo', postalCode: '61602-275', addressLocality: 'Caucaia', addressRegion: 'CE', addressCountry: 'BR' } },
      hasOfferCatalog: { '@type': 'OfferCatalog', name: p.h1, itemListElement: p.itens.concat(p.itens2).map(n => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n } })) }
    },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Belivê', item: BASE + '/' },
      { '@type': 'ListItem', position: 2, name: p.h1, item: url } ] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
  ];
  const lista2 = p.itens2.length
    ? '<h3>' + esc(p.itens2titulo) + '</h3><ul class="lp-prices">' + p.itens2.map(n => linhaPreco(p.categoria, n)).join('') + '</ul>' : '';
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.titulo)}</title>
<meta name="description" content="${esc(p.descricao)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${esc(p.titulo)}">
<meta property="og:description" content="${esc(p.descricao)}">
<meta property="og:image" content="${BASE}/img/salao-logo.jpg">
<meta name="theme-color" content="#F8F7F5">
<link rel="icon" href="/logo.png">
<link rel="preload" as="font" type="font/woff2" href="/fonts/montserrat-latin-var.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="/fonts/gilda-display-latin-400.woff2" crossorigin>
<link rel="stylesheet" href="/belive.css">
<script type="application/ld+json">
${JSON.stringify(ld)}
</script>
</head>
<body class="lp" data-ga="${esc(C.googleAnalytics)}" data-pixel="${esc(C.metaPixel)}">
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<header class="lp-top"><div class="wrap">
<a class="lp-logo" href="/"><img src="/logo-280.webp" alt="Belivê Espaço de Beleza" width="66" height="52"></a>
<a class="btn main" data-acao="agendar" href="${esc(C.trinks)}">Agendar</a>
</div></header>
<main id="conteudo">
<section class="lp-hero"><div class="wrap">
<nav class="lp-bc" aria-label="Você está em"><a href="/">Belivê</a> <span aria-hidden="true">/</span> <span>${esc(p.h1)}</span></nav>
<div class="kicker">${esc(p.kicker)}</div>
<h1>${esc(p.h1)}</h1>
<p class="lp-intro">${esc(p.intro)}</p>
<div class="cta"><a class="btn main" data-acao="agendar" href="${esc(C.trinks)}">Agendar online</a><a class="btn" data-acao="whatsapp" href="${esc(wa(p.zap))}">Falar no WhatsApp</a></div>
<p class="lp-meta">${esc(C.horario)} · ${esc(C.endereco)}, Caucaia</p>
</div></section>

<section class="lp-sec"><div class="wrap">
<h2>Preços de ${esc(p.h1.toLowerCase().replace(' em caucaia', ''))}</h2>
<ul class="lp-prices">${p.itens.map(n => linhaPreco(p.categoria, n)).join('')}</ul>
${lista2}
<p class="note">“a partir de” = valor inicial; o preço final depende do comprimento, do volume ou da técnica, e informamos antes do serviço. Valores sujeitos a alteração. <a href="/#precos">Ver tabela completa</a>.</p>
</div></section>

<section class="lp-sec tint"><div class="wrap">
<h2>${esc(p.comoTitulo)}</h2>
<div class="lp-grid">${p.como.map(([t, x]) => '<div class="lp-card"><h3>' + esc(t) + '</h3><p>' + esc(x) + '</p></div>').join('')}</div>
</div></section>

<section class="lp-sec"><div class="wrap">
<h2>Quem atende</h2>
<p>${esc(p.equipeTexto)}</p>
<ul class="lp-team">${equipe(p.equipe).map(e => '<li>' + (e.foto ? '<img src="/img/' + esc(e.foto) + '.webp" alt="' + esc(e.nome) + ' – ' + esc(e.funcao) + ' na Belivê" width="64" height="64" loading="lazy">' : '') + '<b>' + esc(e.nome) + '</b><span>' + esc(e.funcao) + '</span></li>').join('')}</ul>
</div></section>

${p.antesDepois ? `<section class="lp-sec"><div class="wrap lp-ba">
<h2>${esc(p.antesDepois.titulo)}</h2>
<p>${esc(p.antesDepois.texto)}</p>
<div class="ba"><img src="/img/${esc(p.antesDepois.depois)}.webp" alt="${esc(p.antesDepois.altDepois)}" width="449" height="300" loading="lazy"><img class="top" src="/img/${esc(p.antesDepois.antes)}.webp" alt="${esc(p.antesDepois.altAntes)}" width="449" height="300" loading="lazy"><span class="lb" style="left:12px">Antes</span><span class="lb" style="right:12px">Depois</span><div class="line"></div><input type="range" min="0" max="100" value="50" aria-label="Comparar antes e depois: arraste ou use as setas"></div>
</div></section>
` : ''}
<section class="lp-sec tint"><div class="wrap">
<h2>Perguntas frequentes</h2>
${p.faq.map(([q, a]) => '<details class="fq"><summary>' + esc(q) + '</summary><p>' + esc(a) + '</p></details>').join('\n')}
</div></section>

<section class="lp-sec"><div class="wrap lp-end">
<div>
<h2>Onde fica a Belivê</h2>
<p>${esc(C.endereco)}, ${esc(C.cidade)}.<br>${esc(C.horario)}.<br>Estacionamento grátis e Wi-Fi.</p>
<div class="cta"><a class="btn main" data-acao="agendar" href="${esc(C.trinks)}">Agendar pelo Trinks</a><a class="btn" data-acao="mapa" href="${esc(C.maps)}">Como chegar</a></div>
</div>
<div>
<h3>Outros serviços</h3>
<ul class="lp-links">${p.irmas.map(s => '<li><a href="/' + s + '/">' + esc(porSlug[s].h1) + '</a></li>').join('')}<li><a href="/">Todos os serviços da Belivê</a></li></ul>
</div>
</div></section>
</main>
<footer class="lp-foot"><div class="wrap">© 2026 Belivê – Espaço de Beleza · Caucaia, CE · <a href="/privacidade.html">Política de privacidade</a><span id="cookiesWrap"> · <a href="#" id="cookiesDeNovo">Preferências de cookies</a></span></div></footer>
<script src="/rastreio.js" defer></script>
${p.antesDepois ? '<script src="/antes-depois.js" defer></script>\n' : ''}
</body>
</html>
`;
}

for (const p of PAGINAS) {
  const dir = path.join(root, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), pagina(p));
}

/* sitemap.xml: página inicial, políticas e páginas locais */
const hoje = new Date().toISOString().slice(0, 10);
const urls = [[BASE + '/', hoje], ...PAGINAS.map(p => [BASE + '/' + p.slug + '/', hoje]), [BASE + '/privacidade.html', hoje]];
fs.writeFileSync(path.join(root, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(([u, d]) => '  <url><loc>' + u + '</loc><lastmod>' + d + '</lastmod></url>').join('\n') + '\n</urlset>\n');
console.log('Páginas geradas: ' + PAGINAS.map(p => p.slug).join(', ') + ' + sitemap.xml');
