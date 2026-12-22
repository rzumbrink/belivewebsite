/* =====================================================================
   BELIVÊ – componentes do site. O conteúdo vem de conteudo.js.
   ===================================================================== */
(function () {
  'use strict';
  const D = window.BELIVE, C = D.config;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hoje = (() => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); })();
  const ic = n => '<svg class="ic" aria-hidden="true"><use href="#i-' + n + '"/></svg>';
  const valido = x => !x.ate || hoje <= x.ate;
  const preco = p => p.startsWith('A ') ? 'a partir de ' + p.slice(2) : p;

  /* ---------- Grupos com abas (menos seções na página) ---------- */
  const ICONES_ABA = { servicos: 'tesoura', precos: 'cartao', promocoes: 'estrela', sobre: 'folha', galeria: 'olho', equipe: 'brilho', depoimentos: 'estrela', vagas: 'sacola', agendar: 'calendario', contato: 'pin' };
  const GRUPOS = [
    { id: 'g-servicos', kicker: 'Serviços', titulo: 'Serviços e preços', antes: 'servicos', abas: [['servicos', 'Serviços'], ['precos', 'Tabela de preços'], ['promocoes', 'Pacotes e promoções']] },
    { id: 'g-sobre', kicker: 'Sobre nós', titulo: 'Conheça a Belivê', antes: 'galeria', abas: [['sobre', 'O salão'], ['galeria', 'Galeria'], ['equipe', 'Equipe'], ['vagas', 'Vagas']] },
    { id: 'g-contato', kicker: 'Agendamento e contato', titulo: 'Venha nos visitar', antes: 'contato', abas: [['contato', 'Localização e contato'], ['agendar', 'Agendar horário']] }
  ];
  const painelGrupo = {};
  GRUPOS.forEach(g => {
    const ref = document.getElementById(g.antes); if (!ref) return;
    const sec = document.createElement('section'); sec.className = 'grp-sec'; sec.id = g.id;
    sec.innerHTML = '<div class="ghead"><div class="kicker">' + esc(g.kicker) + '</div><h2>' + esc(g.titulo) + '</h2></div><div class="gtabs" role="tablist" aria-label="' + esc(g.titulo) + '">' +
      g.abas.map(([id, nome], i) => '<button class="chip" role="tab" type="button" id="tab-' + id + '" aria-controls="' + id + '" aria-selected="' + (i === 0) + '">' + (ICONES_ABA[id] ? ic(ICONES_ABA[id]) : '') + esc(nome) + '</button>').join('') + '</div>';
    ref.parentNode.insertBefore(sec, ref);
    g.abas.forEach(([id], i) => { const el = document.getElementById(id); if (!el) return; el.classList.add('panel'); el.setAttribute('role', 'tabpanel'); el.setAttribute('aria-labelledby', 'tab-' + id); el.hidden = i > 0; sec.appendChild(el); painelGrupo[id] = g; });
    sec.querySelector('.gtabs').addEventListener('click', e => { const b = e.target.closest('[role=tab]'); if (b) abrirPainel(b.getAttribute('aria-controls'), false); });
    sec.querySelector('.gtabs').addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const tabs = [...sec.querySelectorAll('[role=tab]')], i = tabs.indexOf(document.activeElement); if (i < 0) return;
      const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); abrirPainel(n.getAttribute('aria-controls'), false);
    });
  });
  function abrirPainel(id, rolar) {
    const g = painelGrupo[id]; if (!g) return false;
    g.abas.forEach(([pid]) => { const el = document.getElementById(pid), t = document.getElementById('tab-' + pid); if (el) el.hidden = pid !== id; if (t) t.setAttribute('aria-selected', pid === id); });
    document.querySelectorAll('#' + id + ' .reveal').forEach(x => x.classList.add('in'));
    if (rolar !== false) document.getElementById(g.id).scrollIntoView();
    return true;
  }
  window.abrirPainel = abrirPainel;
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href').slice(1);
    if (painelGrupo[id]) { e.preventDefault(); abrirPainel(id); history.replaceState(null, '', '#' + id); }
  });
  if (location.hash && painelGrupo[location.hash.slice(1)]) setTimeout(() => abrirPainel(location.hash.slice(1)), 50);

  /* ---------- Rastreamento (Google Analytics 4 e Meta Pixel) – só com consentimento (LGPD) ---------- */
  function iniciarRastreamento() {
    if (C.googleAnalytics) {
      const s = document.createElement('script'); s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(C.googleAnalytics);
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag('js', new Date()); gtag('config', C.googleAnalytics);
    }
    if (C.metaPixel) {
      !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', C.metaPixel); fbq('track', 'PageView');
    }
  }
  (function () {
    const temRastreio = C.googleAnalytics || C.metaPixel;
    let escolha = null; try { escolha = localStorage.getItem('belive_cookies'); } catch (e) {}
    const rever = document.getElementById('cookiesDeNovo');
    if (rever) { if (!temRastreio) document.getElementById('cookiesWrap').hidden = true; rever.addEventListener('click', e => { e.preventDefault(); try { localStorage.removeItem('belive_cookies'); } catch (er) {} location.reload(); }); }
    if (escolha === 'sim') { if (temRastreio) iniciarRastreamento(); return; }
    if (escolha === 'nao' || !temRastreio) return;
    const bar = document.createElement('div'); bar.className = 'cookies'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Aviso de cookies');
    bar.innerHTML = '<p>Usamos cookies para entender como o site é usado e melhorar nossos anúncios. <a href="privacidade.html">Saiba mais</a></p><div><button type="button" class="btn" data-c="nao">Recusar</button><button type="button" class="btn main" data-c="sim">Aceitar</button></div>';
    document.body.appendChild(bar); requestAnimationFrame(() => bar.classList.add('on'));
    bar.addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return;
      try { localStorage.setItem('belive_cookies', b.dataset.c); } catch (er) {}
      if (b.dataset.c === 'sim') iniciarRastreamento();
      bar.classList.remove('on'); setTimeout(() => bar.remove(), 400); });
  })();
  const eventosMeta = { agendar: 'Schedule', whatsapp: 'Contact', vaga: 'Contact', mapa: 'FindLocation', adicionar_sacola: 'AddToCart', finalizar_pedido: 'InitiateCheckout' };
  window.track = (acao, extra) => {
    try {
      if (window.gtag) gtag('event', 'clique_' + acao, extra || {});
      if (window.fbq) eventosMeta[acao] ? fbq('track', eventosMeta[acao], extra || {}) : fbq('trackCustom', 'Clique_' + acao, extra || {});
    } catch (e) {}
  };

  /* ---------- Links de ação ---------- */
  const wa = msg => 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(msg);
  const hrefs = {
    agendar: C.trinks,
    whatsapp: wa('Olá! Vim pelo site da Belivê e gostaria de mais informações.'),
    vaga: wa('Olá! Tenho interesse na vaga da Belivê.'),
    instagram: C.instagram,
    mapa: C.maps,
    avaliacoes: C.maps
  };
  const ligar = root => root.querySelectorAll('[data-acao]').forEach(a => {
    if (a.dataset.msg) a.href = wa(a.dataset.msg);
    else if (hrefs[a.dataset.acao]) a.href = hrefs[a.dataset.acao];
    if (/^https?:/.test(a.href) && !a.href.startsWith(location.origin)) { a.target = '_blank'; a.rel = 'noopener'; }
  });
  document.addEventListener('click', e => { const a = e.target.closest('[data-acao]'); if (a) track(a.dataset.acao, a.dataset.item ? { item: a.dataset.item } : undefined); });

  /* ---------- Aviso no topo ---------- */
  const av = $('#aviso');
  let fechado = false; try { fechado = sessionStorage.getItem('avisoFechado') === D.aviso.texto; } catch (e) {}
  /* O aviso já vem pronto no HTML (scripts/prerender.js) para não empurrar a página; o script em linha logo após o aviso (index.html) o esconde antes da primeira pintura se expirou ou foi fechado. */
  if (D.aviso && D.aviso.texto && valido(D.aviso) && !fechado) {
    av.innerHTML = (D.aviso.link ? '<a href="' + esc(D.aviso.link) + '">' + esc(D.aviso.texto) + '</a>' : esc(D.aviso.texto)) + '<button aria-label="Fechar aviso">×</button>';
    av.hidden = false;
    av.querySelector('button').onclick = () => { av.hidden = true; try { sessionStorage.setItem('avisoFechado', D.aviso.texto); } catch (e) {} };
  } else { av.hidden = true; }

  /* ---------- Serviços ---------- */
  $('#listaServicos').innerHTML = D.servicos.map((s, i) =>
    '<article class="card reveal"' + (s.cursor ? ' data-cursor="' + esc(s.cursor) + '"' : '') + '><span class="num">' + String(i + 1).padStart(2, '0') + '</span><div class="ctext"><h3>' + esc(s.nome) + '</h3><p>' + esc(s.texto) +
    '</p><div class="cfoot"><span class="from">' + esc(s.desde) + '</span><button type="button" data-tab="' + esc(s.tab) + '">Ver preços →</button></div></div>' + (s.foto ? '<img class="cimg" src="img/' + esc(s.foto) + '.webp" alt="' + esc(s.nome) + ' na Belivê, salão de beleza em Caucaia" loading="lazy" decoding="async">' : '') + '</article>').join('');

  /* ---------- Tabela de preços (busca + categoria) ---------- */
  const cats = Object.keys(D.precos), catSel = $('#categoria'), lista = $('#lista'), busca = $('#busca'), contagem = $('#contagem');
  catSel.innerHTML = '<option value="">Todas as categorias</option>' + cats.map(c => '<option>' + esc(c) + '</option>').join('');
  const ICONES_CAT = { 'Cabelo': 'tesoura', 'Mãos e pés': 'esmalte', 'Sobrancelha & cílios': 'olho', 'Maquiagem': 'pincel', 'Estética facial': 'brilho', 'Depilação': 'folha', 'Massagem': 'folha' };
  const sel = new Map();
  const chave = (c, r) => c + '|' + r[0];
  const linha = (r, cat, c) => { const k = chave(c, r), on = sel.has(k);
    return '<div class="row' + (on ? ' sel' : '') + '"><span>' + esc(r[0]) + (r[2] ? '<em class="dur" title="Duração aproximada">' + ic('relogio') + esc(r[2]) + '</em>' : '') + (cat ? '<small>' + esc(cat) + '</small>' : '') + '</span><span class="p">' + esc(preco(r[1])) +
      '</span><button class="add" type="button" data-k="' + esc(k) + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remover ' : 'Adicionar ') + esc(r[0]) + ' ao orçamento">' + ic(on ? 'check' : 'mais') + '</button></div>'; };
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function mostrar() {
    const q = norm(busca.value.trim()), c0 = catSel.value, html = [];
    let n = 0;
    (c0 ? [c0] : cats).forEach(c => {
      const rs = D.precos[c].filter(r => !q || norm(r[0]).includes(q) || norm(c).includes(q));
      if (!rs.length) return;
      n += rs.length;
      if (!c0) html.push('<h3 class="grp"><span class="gic">' + ic(ICONES_CAT[c] || 'brilho') + '</span>' + esc(c) + '<span class="gcount">' + rs.length + '</span></h3>');
      rs.forEach(r => html.push(linha(r, '', c)));
    });
    lista.innerHTML = n ? html.join('') : '<div class="empty">Nenhum serviço encontrado. Fale com a gente no WhatsApp!</div>';
    contagem.textContent = n + (n === 1 ? ' serviço encontrado' : ' serviços encontrados');
  }
  const abrirCat = nome => { if (cats.includes(nome)) { catSel.value = nome; busca.value = ''; mostrar(); } };
  busca.addEventListener('input', mostrar); catSel.addEventListener('change', mostrar);
  $('#listaServicos').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) { abrirCat(b.dataset.tab); abrirPainel('precos'); } });
  mostrar();

  /* ---------- Orçamento ---------- */
  const valor = p => { const m = p.replace(/\./g, '').match(/\d+/); return m ? +m[0] : 0; };
  const brl = n => 'R$ ' + n.toLocaleString('pt-BR');
  function orcamento() {
    const itens = [...sel.values()], bar = $('#orcamento');
    bar.classList.toggle('on', itens.length > 0); document.body.classList.toggle('orc', itens.length > 0);
    if (!itens.length) return;
    const total = itens.reduce((t, r) => t + valor(r[1]), 0), apartir = itens.some(r => r[1].startsWith('A '));
    $('#oQtd').textContent = itens.length + (itens.length > 1 ? ' serviços selecionados' : ' serviço selecionado');
    $('#oTot').textContent = (apartir ? 'a partir de ' : '') + brl(total);
    const msg = 'Olá! Montei este orçamento no site da Belivê:\n' + itens.map(r => '• ' + r[0] + ' – ' + preco(r[1])).join('\n') + '\nTotal estimado: ' + (apartir ? 'a partir de ' : '') + brl(total) + '\nGostaria de agendar!';
    $('#oEnviar').href = wa(msg);
  }
  lista.addEventListener('click', e => {
    const b = e.target.closest('.add'); if (!b) return;
    const k = b.dataset.k, [c, n] = [k.slice(0, k.indexOf('|')), k.slice(k.indexOf('|') + 1)];
    if (sel.has(k)) sel.delete(k); else { const r = D.precos[c].find(x => x[0] === n); if (r) sel.set(k, r); track('orcamento_item', { item: n }); }
    const on = sel.has(k); b.setAttribute('aria-pressed', on); const rw = b.closest('.row'); if (rw) { rw.classList.toggle('sel', on); } b.innerHTML = ic(on ? 'check' : 'mais'); b.setAttribute('aria-label', (on ? 'Remover ' : 'Adicionar ') + n + ' ao orçamento');
    orcamento();
  });
  $('#oLimpar').onclick = () => { sel.clear(); mostrar(); orcamento(); };
  $('#oEnviar').addEventListener('click', () => track('orcamento_enviado', { itens: sel.size }));
  $('#oEnviar').target = '_blank'; $('#oEnviar').rel = 'noopener';


  /* ---------- Solicitar horário ---------- */
  const fServ = $('#fServico'), fData = $('#fData'), fAviso = $('#fAviso');
  fServ.innerHTML = '<option value="">Selecione um serviço</option>' + cats.map(c => '<optgroup label="' + esc(c) + '">' + D.precos[c].map(r => '<option>' + esc(r[0]) + '</option>').join('') + '</optgroup>').join('');
  fData.min = hoje;
  const diaInfo = d => { if (!d) return ''; const x = (C.excecoes && d in C.excecoes) ? C.excecoes[d] : C.horarios[new Date(d + 'T12:00:00').getDay()];
    return x ? 'Atendimento nesse dia: ' + x[0] + 'h às ' + x[1] + 'h.' : 'Estamos fechados nesse dia. Escolha outra data.'; };
  const fmtData = d => d.split('-').reverse().join('/');
  fData.addEventListener('change', () => { fAviso.textContent = diaInfo(fData.value); fAviso.classList.toggle('erro', /fechados/.test(fAviso.textContent)); });
  $('#formHorario').addEventListener('submit', e => {
    e.preventDefault();
    if (!fServ.value) { fAviso.textContent = 'Selecione um serviço para continuar.'; fAviso.classList.add('erro'); fServ.focus(); return; }
    if (fData.value && /fechados/.test(diaInfo(fData.value))) { fAviso.textContent = diaInfo(fData.value); fAviso.classList.add('erro'); fData.focus(); return; }
    const per = $('#fPeriodo').value;
    const msg = 'Olá! Gostaria de solicitar um horário na Belivê.\nServiço: ' + fServ.value + (fData.value ? '\nDia de preferência: ' + fmtData(fData.value) : '') + (per ? '\nPeríodo: ' + per : '');
    track('solicitar_horario', { servico: fServ.value });
    const w = window.open(wa(msg), '_blank', 'noopener');
    if (!w) location.href = wa(msg);
    fAviso.classList.remove('erro'); fAviso.textContent = 'Abrimos o WhatsApp com a sua solicitação.';
  });


  /* ---------- Agenda do Trinks dentro do site ---------- */
  (function () {
    const box = $('#trkBox'), ph = $('#trkPh'), btn = $('#trkLoad'); if (!box) return;
    const preview = /claude/.test(location.hostname);
    const carregar = () => {
      if (box.querySelector('iframe')) return;
      if (preview) { ph.querySelector('p').textContent = 'Nesta pré-visualização a agenda não pode ser exibida. No site publicado ela aparece aqui.'; btn.textContent = 'Abrir agenda do Trinks'; btn.onclick = () => window.open(C.trinks, '_blank', 'noopener'); return; }
      const f = document.createElement('iframe'); f.src = C.trinks; f.title = 'Agendamento online Belivê (Trinks)'; f.loading = 'lazy';
      f.setAttribute('allow', 'payment; clipboard-write'); box.appendChild(f); box.classList.add('aberta'); ph.hidden = true; track('agenda_aberta');
    };
    btn.addEventListener('click', carregar);
    if (!preview) new IntersectionObserver((es, o) => es.forEach(en => { if (en.isIntersecting) { carregar(); o.disconnect(); } }), { rootMargin: '200px' }).observe(box);
  })();

  /* ---------- Promoções e pacotes ---------- */
  const promos = D.promocoes.filter(valido);
  $('#listaPromos').innerHTML = promos.map(p => '<article class="promo reveal' + (p.destaque ? ' hi' : '') + '"' + (p.ate ? ' data-ate="' + esc(p.ate) + '"' : '') + (p.de ? ' data-de="' + esc(p.de) + '"' : '') + '><div class="when">' + esc(p.quando) + '</div><h3>' + esc(p.titulo) + '</h3><p>' + esc(p.texto) + '</p></article>').join('');
  if (!promos.length) $('#listaPromos').hidden = true;
  $('#listaPacotes').innerHTML = D.pacotes.map(p =>
    '<article class="pack reveal"><h3>' + esc(p.nome) + '</h3><ul>' + p.itens.map(i => '<li>' + esc(i) + '</li>').join('') + '</ul><p>' + esc(p.nota) +
    '</p><div class="val">' + esc(p.preco) + '</div><a data-acao="whatsapp" data-item="' + esc(p.nome) + '" data-msg="' + esc('Olá! Tenho interesse no pacote ' + p.nome + ' da Belivê.') + '" href="#">Quero este pacote →</a></article>').join('');
  const temPacotes = D.pacotes && D.pacotes.length;
  if (!temPacotes) $('#listaPacotes').hidden = true;
  { const t = $('#tab-promocoes');
    if (t && !temPacotes) { if (promos.length) t.lastChild.textContent = 'Promoções'; else t.remove(); }
    $$('a[href="#promocoes"]').forEach(a => { if (!temPacotes && a.textContent.trim() === 'Pacotes e promoções') { if (promos.length) a.textContent = 'Promoções'; else a.remove(); } }); }


  /* ---------- LOJA ---------- */
  const P = D.produtos.map((r, i) => ({ i, nome: r[0], marca: r[1], cat: r[2], preco: r[3], tipo: r[4], ops: r[5] || null }));
  const real = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const cores = { Wella: ['#E7D9CB', '#B08D6E', '#4A423D'], Sebastian: ['#2F2A27', '#1E1A18', '#D8B77C'], London: ['#DCC9C1', '#7D5E55', '#4A423D'], 'M Karrari': ['#C9D4C0', '#5D6E55', '#3E4A38'], WU: ['#EFD9CD', '#A8746A', '#4A423D'], Truss: ['#2B2B2B', '#141414', '#D4AF7A'] };
  function desenho(tipo, marca) {
    if (tipo && tipo.startsWith('foto:')) return '<img src="img/' + esc(tipo.slice(5)) + '.webp" alt="" loading="lazy">';
    const [c, t, tx] = cores[marca] || ['#E4DED7', '#8C7258', '#4A423D'], lab = marca === 'Sebastian' || marca === 'Truss' ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.82)';
    const nome = '<text x="50" y="78" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="' + Math.min(11, 62 / marca.length).toFixed(1) + '" fill="' + tx + '">' + esc(marca.toUpperCase()) + '</text>';
    const L = (y, h) => '<rect x="30" y="' + y + '" width="40" height="' + h + '" rx="3" fill="' + lab + '"/>';
    let g;
    switch (tipo) {
      case 'pote': g = '<rect x="18" y="46" width="64" height="16" rx="4" fill="' + t + '"/><rect x="16" y="60" width="68" height="56" rx="12" fill="' + c + '"/>' + L(68, 32) + nome.replace('y="78"', 'y="88"'); break;
      case 'oleo': g = '<ellipse cx="50" cy="15" rx="8" ry="10" fill="' + t + '"/><rect x="40" y="23" width="20" height="13" rx="2" fill="' + t + '"/><rect x="28" y="35" width="44" height="85" rx="15" fill="' + c + '"/>' + L(60, 34) + nome; break;
      case 'tubo': g = '<path d="M26 10h48l-8 94H34z" fill="' + c + '"/><rect x="24" y="8" width="52" height="6" rx="2" fill="' + t + '"/><rect x="37" y="103" width="26" height="18" rx="4" fill="' + t + '"/>' + L(52, 34) + nome.replace('y="78"', 'y="73"'); break;
      case 'spray': g = '<rect x="43" y="5" width="14" height="18" rx="3" fill="' + t + '"/><rect x="55" y="9" width="14" height="5" rx="2" fill="' + t + '"/><rect x="38" y="22" width="24" height="10" rx="2" fill="' + t + '"/><rect x="26" y="31" width="48" height="90" rx="13" fill="' + c + '"/>' + L(58, 36) + nome; break;
      case 'kit': return '<svg viewBox="0 0 100 130" aria-hidden="true"><g transform="translate(-14 14) scale(.8)"><rect x="38" y="8" width="24" height="16" rx="4" fill="' + t + '"/><rect x="24" y="22" width="52" height="100" rx="11" fill="' + c + '"/></g><g transform="translate(34 30) scale(.72)"><rect x="18" y="46" width="64" height="16" rx="4" fill="' + t + '"/><rect x="16" y="60" width="68" height="56" rx="12" fill="' + c + '"/>' + L(68, 32) + '</g><text x="50" y="122" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="11" fill="' + tx + '">KIT</text></svg>';
      default: g = '<rect x="38" y="6" width="24" height="18" rx="4" fill="' + t + '"/><rect x="24" y="22" width="52" height="100" rx="11" fill="' + c + '"/>' + L(56, 40) + nome;
    }
    return '<svg viewBox="0 0 100 130" aria-hidden="true">' + g + '</svg>';
  }
  const V = D.lojaConfig.soComFoto ? P.filter(p => p.tipo && p.tipo.startsWith('foto:')) : P;
  const marcas = [...new Set(V.map(p => p.marca))], categorias = [...new Set(V.map(p => p.cat))];
  let lMarca = '', lLimite = 8;
  $('#lCat').innerHTML = '<option value="">Todas as categorias</option>' + categorias.map(c => '<option>' + esc(c) + '</option>').join('');
  $('#lMarcas').innerHTML = ['Todas'].concat(marcas).map(m => '<button class="chip" type="button" aria-pressed="' + (m === 'Todas') + '" data-m="' + (m === 'Todas' ? '' : esc(m)) + '">' + esc(m) + '</button>').join('');
  function loja() {
    const q = norm($('#lBusca').value.trim()), c = $('#lCat').value, o = $('#lOrdem').value;
    let l = V.filter(p => (!lMarca || p.marca === lMarca) && (!c || p.cat === c) && (!q || norm(p.nome + ' ' + p.marca + ' ' + p.cat + ' ' + (p.ops || []).join(' ')).includes(q)));
    if (o === 'menor') l.sort((a, b) => a.preco - b.preco); else if (o === 'maior') l.sort((a, b) => b.preco - a.preco); else if (o === 'nome') l.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    $('#lCount').textContent = l.length + (l.length === 1 ? ' produto' : ' produtos');
    $('#lProdutos').innerHTML = l.length ? l.slice(0, lLimite).map(p => '<article class="prod"><div class="pimg">' + desenho(p.tipo, p.marca) + '</div><div class="pbody"><span class="pbrand">' + esc(p.marca) + '</span><span class="pname">' + esc(p.nome) + '</span>' +
      (p.ops ? '<select aria-label="Escolha a opção de ' + esc(p.nome) + '" data-op="' + p.i + '">' + p.ops.map(x => '<option>' + esc(x) + '</option>').join('') + '</select>' : '') +
      '<div class="pfoot"><span class="pprice">' + real(p.preco) + '</span><button class="padd" type="button" data-add="' + p.i + '">' + ic('sacola') + ' Adicionar</button></div></div></article>').join('')
      : '<div class="empty">Nenhum produto encontrado. Pergunte pelo WhatsApp!</div>';
    $('#lMais').hidden = l.length <= lLimite;
  }
  ['#lBusca', '#lCat', '#lOrdem'].forEach(id => $(id).addEventListener(id === '#lBusca' ? 'input' : 'change', () => { lLimite = 8; loja(); }));
  $('#lMarcas').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; lMarca = b.dataset.m; $$('#lMarcas .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); lLimite = 12; loja(); });
  $('#lMais').addEventListener('click', () => { lLimite += 12; loja(); });
  loja();

  /* Sacola (guardada neste navegador) */
  let sacola = [];
  try { sacola = JSON.parse(localStorage.getItem('belive_sacola') || '[]').filter(x => P[x.i] && P[x.i].nome === x.n); } catch (e) {}
  const salvar = () => { try { localStorage.setItem('belive_sacola', JSON.stringify(sacola)); } catch (e) {} };
  const sTotal = () => sacola.reduce((t, x) => t + P[x.i].preco * x.q, 0);
  function desenharSacola() {
    const n = sacola.reduce((t, x) => t + x.q, 0), badge = $('#cartQtd');
    badge.hidden = !n; badge.textContent = n;
    $('#cartBtn').setAttribute('aria-label', 'Abrir sacola de compras' + (n ? ' (' + n + ' itens)' : ''));
    $('#sItens').innerHTML = sacola.length ? sacola.map((x, k) => { const p = P[x.i];
      return '<div class="sitem"><div class="mini">' + desenho(p.tipo, p.marca) + '</div><div><b>' + esc(p.nome) + '</b><small>' + esc(p.marca) + (x.op ? ' · ' + esc(x.op) : '') + ' · ' + real(p.preco * x.q) + '</small></div>' +
        '<div class="qty"><button type="button" data-q="' + k + '" data-d="-1" aria-label="Diminuir">−</button><span>' + x.q + '</span><button type="button" data-q="' + k + '" data-d="1" aria-label="Aumentar">+</button></div></div>'; }).join('')
      : '<div class="sempty">Sua sacola está vazia.<br><a href="#loja" id="sVoltar">Ver produtos</a></div>';
    $('#sTotal').textContent = real(sTotal());
    $('#sForm').style.display = sacola.length ? '' : 'none';
  }
  $('#sPag').innerHTML = D.lojaConfig.pagamento.map(x => '<option>' + esc(x) + '</option>').join('');
  $('#lProdutos').addEventListener('click', e => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    const i = +b.dataset.add, sOp = b.closest('.prod').querySelector('[data-op]'), op = sOp ? sOp.value : '';
    const ex = sacola.find(x => x.i === i && x.op === op);
    if (ex) ex.q++; else sacola.push({ i, n: P[i].nome, op, q: 1 });
    salvar(); desenharSacola();
    b.classList.add('ok'); b.innerHTML = ic('check') + ' Adicionado';
    setTimeout(() => { b.classList.remove('ok'); b.innerHTML = ic('sacola') + ' Adicionar'; }, 1300);
    const cb = $('#cartBtn'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
    track('adicionar_sacola', { content_name: P[i].nome, value: P[i].preco, currency: 'BRL' });
  });
  $('#sItens').addEventListener('click', e => {
    const b = e.target.closest('[data-q]'); if (b) { const x = sacola[+b.dataset.q]; x.q += +b.dataset.d; if (x.q < 1) sacola.splice(+b.dataset.q, 1); salvar(); desenharSacola(); }
    if (e.target.id === 'sVoltar') fecharSacola();
  });
  const sac = $('#sacola'); let antesFoco = null;
  const abrirSacola = () => { antesFoco = document.activeElement; sac.classList.add('on'); sac.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; setTimeout(() => $('#sFechar').focus(), 50); };
  function fecharSacola() { sac.classList.remove('on'); sac.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; if (antesFoco) antesFoco.focus(); }
  $('#cartBtn').onclick = abrirSacola; $('#sFechar').onclick = fecharSacola; $('#sBg').onclick = fecharSacola;
  addEventListener('keydown', e => { if (e.key === 'Escape' && sac.classList.contains('on')) fecharSacola(); });
  $('#sForm').addEventListener('submit', e => {
    e.preventDefault();
    const nome = $('#sNome').value.trim(), msgEl = $('#sMsg');
    msgEl.style.color = ''; if (!nome) { msgEl.textContent = 'Informe seu nome.'; $('#sNome').focus(); return; }
    const linhas = sacola.map(x => { const p = P[x.i]; return '• ' + x.q + 'x ' + p.nome + ' (' + p.marca + ')' + (x.op ? ' – ' + x.op : '') + ' – ' + real(p.preco * x.q); });
    const msg = 'Olá! Quero fazer um pedido na Loja Belivê:\n' + linhas.join('\n') + '\n\nSubtotal: ' + real(sTotal()) + '\nNome: ' + nome +
      '\nReceber: Retirada no salão\nPagamento: ' + $('#sPag').value;
    track('finalizar_pedido', { value: sTotal(), currency: 'BRL', num_items: sacola.length });
    const w = window.open(wa(msg), '_blank', 'noopener'); if (!w) location.href = wa(msg);
    msgEl.style.color = '#2B7A48'; msgEl.textContent = 'Pedido enviado para o WhatsApp. Confirmaremos a disponibilidade com você.';
  });
  desenharSacola();

  /* ---------- Galeria com filtro e ampliação ---------- */
  const gal = $('#listaGaleria'); let filtro = 'todos', vis = [];
  function galeria() {
    vis = D.galeria.filter(g => filtro === 'todos' || g.grupo === filtro);
    gal.innerHTML = vis.map((g, i) => '<button type="button" data-i="' + i + '" aria-label="Ampliar: ' + esc(g.legenda) + '"><img src="img/' + esc(g.foto) + '.webp" alt="' + esc(g.alt) + '" loading="lazy"><span>' + esc(g.legenda) + '</span></button>').join('');
  }
  $('#filtros').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; filtro = b.dataset.f; $$('#filtros .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); galeria(); });
  galeria();
  const lb = $('#lightbox'); let li = 0, lbl = [];
  const lbShow = i => { li = (i + lbl.length) % lbl.length; const g = lbl[li]; $('#lbImg').src = 'img/' + g.foto + '.webp'; $('#lbImg').alt = g.alt; $('#lbCap').textContent = g.legenda; };
  function abrirLb(l, i) { lbl = l; lbShow(i); if (lb.showModal) lb.showModal(); else lb.setAttribute('open', ''); track('galeria', { foto: lbl[li].foto }); }
  gal.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) abrirLb(vis, +b.dataset.i); });
  $('#lbPrev').onclick = () => lbShow(li - 1); $('#lbNext').onclick = () => lbShow(li + 1); $('#lbClose').onclick = () => lb.close();
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') lbShow(li - 1); if (e.key === 'ArrowRight') lbShow(li + 1); });
  $$('.js-iguser').forEach(s => s.textContent = C.instagramUser);

  /* ---------- Equipe ---------- */
  $('#listaEquipe').innerHTML = D.equipe.map(p => {
    const foto = p.foto ? '<img class="av" src="img/' + esc(p.foto) + '.webp" alt="' + esc(p.nome) + ' – ' + esc(p.funcao) + ' na Belivê">' : '<div class="av" aria-hidden="true">' + esc(p.nome[0]) + '</div>';
    const corpo = foto + '<b>' + esc(p.nome) + '</b><span>' + esc(p.funcao) + '</span>';
    return p.insta ? '<a class="person reveal" href="https://www.instagram.com/' + esc(p.insta) + '/" target="_blank" rel="noopener" aria-label="' + esc(p.nome) + ' no Instagram">' + corpo + '</a>' : '<div class="person reveal">' + corpo + '</div>';
  }).join('');

  /* ---------- Depoimentos ---------- */
  const qs = $('#listaDepoimentos');
  const cartao = (d, extra) => '<blockquote class="quote"' + extra + '><p>“' + esc(d.texto) + '”</p><cite><span class="stars">★★★★★</span>' + esc(d.autor) + ' · ' + esc(d.fonte) + '</cite></blockquote>';
  const fita = D.depoimentos.map(d => cartao(d, '')).join('') + D.depoimentos.map(d => cartao(d, ' aria-hidden="true"')).join('');
  qs.innerHTML = '<div class="mq-track" style="--dur:' + Math.max(30, D.depoimentos.length * 9) + 's">' + fita + '</div>';
  $('#notaGoogle').textContent = '★ ' + D.nota.valor + ' de 5 em ' + D.nota.total + ' avaliações no ' + D.nota.fonte;

  /* ---------- Vídeos do início (só os visíveis; nada se o visitante prefere menos movimento) ---------- */
  (function () {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    $$('.hero-bg video').forEach(v => {
      if (!v.offsetWidth) return;
      v.src = v.dataset.src; v.muted = true;
      const p = v.play(); if (p && p.catch) p.catch(() => {});
    });
  })();

  /* ---------- Título do início: palavras sobem uma a uma ---------- */
  (function () {
    const h = $('.hero h1 .h1t') || $('.hero h1'); if (!h) return;
    let k = 0;
    h.innerHTML = h.innerHTML.split(/(<br\s*\/?>)/).map(p => /^<br/.test(p) ? p : p.split(/\s+/).filter(Boolean).map(w => '<span class="w"><span style="--k:' + (k++) + '">' + w + '</span></span>').join(' ')).join('');
    requestAnimationFrame(() => $('.hero h1').classList.add('pronto'));
  })();

  /* ---------- Perguntas frequentes (+ dados para o Google) ---------- */
  if (D.faq && D.faq.length) {
    $('#listaFaq').innerHTML = D.faq.map(f => '<details class="fq reveal"><summary>' + esc(f.p) + '<span class="pm" aria-hidden="true"></span></summary><p>' + esc(f.r) + '</p></details>').join('');
    $('#listaFaq').addEventListener('toggle', e => { if (e.target.open) track('faq', { pergunta: e.target.querySelector('summary').textContent }); }, true);
    const ld = document.createElement('script'); ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: D.faq.map(f => ({ '@type': 'Question', name: f.p, acceptedAnswer: { '@type': 'Answer', text: f.r } })) });
    document.head.appendChild(ld);
  } else { const s = $('#duvidas'); if (s) s.hidden = true; }

  /* ---------- Mapa interativo (no site publicado) ---------- */
  if (!/claude/.test(location.hostname) && C.mapsEmbed) {
    const f = document.createElement('iframe');
    f.src = C.mapsEmbed; f.title = 'Mapa: Belivê – ' + C.endereco; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    $('#mapa').appendChild(f);
  }


  /* ---------- Aberto agora? (horário de Fortaleza) ---------- */
  function status() {
    let p = {};
    try { new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Fortaleza', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hourCycle: 'h23' }).formatToParts(new Date()).forEach(x => p[x.type] = x.value); } catch (e) { return; }
    const data = p.year + '-' + p.month + '-' + p.day, dia = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday), h = +p.hour + p.minute / 60;
    const hor = d => (C.excecoes && d in C.excecoes) ? C.excecoes[d] : C.horarios[new Date(d + 'T12:00:00').getDay()];
    const hj = hor(data), aberto = hj && h >= hj[0] && h < hj[1];
    let txt;
    if (aberto) txt = 'Aberto agora · fecha às ' + hj[1] + 'h';
    else if (hj && h < hj[0]) txt = 'Fechado agora · abre hoje às ' + hj[0] + 'h';
    else { let d = new Date(data + 'T12:00:00'), n = 0, x; do { d.setDate(d.getDate() + 1); n++; const ds = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); x = hor(ds); } while (!x && n < 8);
      txt = 'Fechado agora · abre ' + (n === 1 ? 'amanhã' : ['domingo','segunda','terça','quarta','quinta','sexta','sábado'][d.getDay()]) + ' às ' + (x ? x[0] : 9) + 'h'; }
    ['#status', '#status2', '#status3'].forEach(id => { const el = $(id); if (el) { el.classList.toggle('open', !!aberto); el.querySelector('span').textContent = txt; } });
  }
  status(); setInterval(status, 60000);

  /* ---------- Números animados ---------- */
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ($('#nEquipe')) $('#nEquipe').dataset.count = D.equipe.length;
  if ($('#nServicos')) $('#nServicos').dataset.count = Object.values(D.precos).reduce((t, l) => t + l.length, 0);
  if ($('#nNota') && D.nota) $('#nNota').dataset.count = String(D.nota.valor).replace(',', '.');
  const contar = el => { const alvo = +el.dataset.count, dec = +(el.dataset.dec || 0), fmt = v => v.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    if (reduz) { el.textContent = fmt(alvo); return; }
    const t0 = performance.now(), dur = 1400; const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(alvo * e); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
  const cobs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { contar(en.target); cobs.unobserve(en.target); } }), { threshold: 0 });
  $$('[data-count]').forEach(el => cobs.observe(el));

  /* ---------- Antes e depois ---------- */
  if (D.antesDepois) { $('#baAntes').src = 'img/' + D.antesDepois.antes + '.webp'; $('#baDepois').src = 'img/' + D.antesDepois.depois + '.webp'; $('#baTit').textContent = D.antesDepois.legenda; }
  $('#baRange').addEventListener('input', e => $('#ba').style.setProperty('--p', e.target.value + '%'));

  /* ---------- Vídeo da vaga ---------- */
  const vid = $('#vVaga'), vp = $('#vPlay');
  if (D.videoVaga) { vid.poster = D.videoVaga.capa; vid.src = D.videoVaga.video; }
  if (reduz) { vp.hidden = false; vp.onclick = () => { vid.play(); vp.hidden = true; vid.controls = true; }; }
  else new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) vid.play().catch(() => { vp.hidden = false; }); else vid.pause(); }), { threshold: .4 }).observe(vid);
  vp.addEventListener('click', () => { vid.play(); vp.hidden = true; });

  /* ---------- Ícones nos botões ---------- */
  const icones = { agendar: 'calendario', whatsapp: 'whatsapp', vaga: 'whatsapp', instagram: 'instagram', avaliacoes: 'estrela' };
  $$('.btn[data-acao]').forEach(b => { if (!b.querySelector('svg') && icones[b.dataset.acao]) b.insertAdjacentHTML('afterbegin', ic(icones[b.dataset.acao])); });

  /* ---------- Scroll reveal ---------- */
  (function () {
    const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const REGRAS = [
      ['.ghead', 'up'], ['#loja .head', 'up'], ['.gtabs', 'up'], ['.lnote', 'up'], ['.ltools', 'up'], ['.tools', 'up'],
      ['.prod', 'up'], ['.gal button', 'up'], ['.person', 'up'], ['.quote', 'up'],
      ['.about > img', 'up'], ['.about > div', 'up'], ['.fcard', 'up'], ['.book > div:first-child', 'up'],
      ['.promo', 'up'], ['.pack', 'up'], ['.trk', 'up'], ['.info .ci', 'up'],
      ['.map', 'up'], ['.jobs .phone', 'up'], ['.fgrid > div', 'up'], ['.ig', 'up']
    ];
    if (reduz) return;
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('rv-in'); io.unobserve(en.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    const preparar = raiz => REGRAS.forEach(([sel, tipo]) => {
      (raiz.matches && raiz.matches(sel) ? [raiz] : []).concat([...raiz.querySelectorAll(sel)]).forEach(el => {
        if (el.dataset.rv) return;
        el.dataset.rv = tipo;
        const irmaos = el.parentElement ? [...el.parentElement.children].filter(x => x.matches(sel)) : [el];
        el.style.setProperty('--d', (Math.max(0, irmaos.indexOf(el)) % 4) * 90 + 'ms');
        io.observe(el);
      });
    });
    preparar(document.body);
    new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) preparar(n); }))).observe(document.querySelector('main'), { childList: true, subtree: true });
  })();


  /* ---------- Voltar ao topo ---------- */
  (function () {
    const b = $('#topoBtn'); if (!b) return;
    const upd = () => b.classList.toggle('on', scrollY > 600);
    addEventListener('scroll', upd, { passive: true }); upd();
    b.addEventListener('click', () => { scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); setTimeout(() => { const l = document.querySelector('header a'); if (l) l.focus({ preventScroll: true }); }, 600); });
  })();

  /* ---------- Menu, cabeçalho e animações ---------- */
  const nav = $('#nav'), mb = $('#menuBtn'), hdr = $('#topo');
  mb.addEventListener('click', () => { const o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu'); });
  nav.addEventListener('click', e => { if (e.target.closest('a')) { nav.classList.remove('open'); mb.setAttribute('aria-expanded', false); } });
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); mb.setAttribute('aria-expanded', false); mb.focus(); } });
  addEventListener('scroll', () => hdr.classList.toggle('scrolled', scrollY > 8), { passive: true });

  const links = $$('nav a[href^="#"]');
  const spy = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(a => { const s = $(a.getAttribute('href')); if (s) spy.observe(s); });

  const rev = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); rev.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; rev.observe(el); });


  /* =====================================================================
     MAIS VIDA – dez 2026: barra de progresso, faixa de serviços, pausas,
     contagem regressiva das promoções, barra fixa no celular, catálogo
     de serviços para o Google
     ===================================================================== */
  const menosMov = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* barra de progresso de leitura no cabeçalho */
  (function () {
    const bar = $('#progresso'); if (!bar) return;
    let pend = false;
    const upd = () => { pend = false; const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0).toFixed(4) + ')'; };
    addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(upd); } }, { passive: true }); upd();
  })();

  /* botão de pausa do vídeo do início */
  (function () {
    const b = $('#heroPausa'); if (!b || menosMov) return;
    const vs = $$('.hero-bg video').filter(v => v.src);
    if (!vs.length) return;
    b.hidden = false;
    b.addEventListener('click', () => {
      const pausar = b.getAttribute('aria-pressed') !== 'true';
      vs.forEach(v => pausar ? v.pause() : v.play().catch(() => {}));
      b.setAttribute('aria-pressed', pausar); b.setAttribute('aria-label', pausar ? 'Continuar vídeo' : 'Pausar vídeo');
      b.innerHTML = ic(pausar ? 'play' : 'pausa');
    });
  })();

  /* faixa animada de serviços */
  (function () {
    const tr = $('#fitaTrack'), box = $('#fitaS'); if (!tr) return;
    const nomes = (D.fita && D.fita.length) ? D.fita : D.servicos.map(s => s.nome);
    const um = nomes.map(n => '<span>' + esc(n) + '</span><i aria-hidden="true">✦</i>').join('');
    tr.innerHTML = '<div class="fitaS-g">' + um + '</div><div class="fitaS-g" aria-hidden="true">' + um + '</div>';
    tr.style.setProperty('--dur', Math.max(28, nomes.length * 4) + 's');
    const b = $('#fitaPausa');
    b.addEventListener('click', () => { const p = box.classList.toggle('parado'); b.setAttribute('aria-pressed', p); b.setAttribute('aria-label', p ? 'Continuar animação' : 'Pausar animação'); b.innerHTML = ic(p ? 'play' : 'pausa'); });
    if (menosMov) b.hidden = true;
  })();

  /* pausa dos depoimentos */
  (function () {
    const b = $('#qPausa'), q = $('#listaDepoimentos'); if (!b || !q) return;
    if (menosMov) { b.hidden = true; return; }
    b.addEventListener('click', () => { const p = q.classList.toggle('parado'); b.setAttribute('aria-pressed', p); b.innerHTML = ic(p ? 'play' : 'pausa') + '<span>' + (p ? 'Continuar' : 'Pausar') + '</span>'; });
  })();

  /* contagem regressiva nas promoções que terminam em até 7 dias (horário de Fortaleza) */
  (function () {
    const els = $$('.promo[data-ate]'); if (!els.length) return;
    els.forEach(el => { const cd = document.createElement('div'); cd.className = 'cd'; cd.setAttribute('aria-live', 'off'); el.appendChild(cd); });
    const tick = () => els.forEach(el => {
      const ini = el.dataset.de ? new Date(el.dataset.de + 'T00:00:00-03:00').getTime() : 0, antes = ini > Date.now();
      const fim = antes ? ini : new Date(el.dataset.ate + 'T23:59:59-03:00').getTime(), ms = fim - Date.now(), cd = el.querySelector('.cd');
      if (ms <= 0 || ms > 7 * 864e5) { cd.hidden = true; return; }
      const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
      const p2 = n => String(n).padStart(2, '0');
      cd.hidden = false;
      cd.innerHTML = '<span class="cdl">' + (antes ? 'Começa em' : 'Termina em') + '</span>' + (d ? '<b>' + d + '</b><small>' + (d === 1 ? 'dia' : 'dias') + '</small>' : '') + '<b>' + p2(h) + '</b><small>h</small><b>' + p2(m) + '</b><small>min</small>';
    });
    tick(); setInterval(tick, 30000);
  })();

  /* barra fixa de ações no celular (aparece depois do início) */
  (function () {
    const mb = $('#mbar'), hero = $('.hero'); if (!mb) return;
    const mq = matchMedia('(max-width: 820px)');
    const upd = () => {
      const lim = hero ? hero.offsetTop + hero.offsetHeight * .55 : 400;
      const on = mq.matches && scrollY > lim && !$('#sacola').classList.contains('on');
      mb.classList.toggle('on', on); document.body.classList.toggle('mb', on);
    };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd);
    new MutationObserver(upd).observe($('#sacola'), { attributes: true, attributeFilter: ['class'] });
    upd();
  })();

  /* catálogo de serviços e preços para o Google (dados estruturados) */
  (function () {
    const num = p => { const m = p.replace(/\./g, '').match(/\d+/); return m ? m[0] : null; };
    const cat = {
      '@context': 'https://schema.org', '@type': 'BeautySalon', name: 'Belivê – Espaço de Beleza',
      hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Serviços e preços', itemListElement: Object.keys(D.precos).map(c => ({
        '@type': 'OfferCatalog', name: c, itemListElement: D.precos[c].map(r => {
          const o = { '@type': 'Offer', itemOffered: { '@type': 'Service', name: r[0] }, priceCurrency: 'BRL' }, v = num(r[1]);
          if (v) { if (r[1].startsWith('A ')) o.priceSpecification = { '@type': 'PriceSpecification', minPrice: +v, priceCurrency: 'BRL' }; else o.price = v; }
          return o; }) })) }
    };
    const ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.textContent = JSON.stringify(cat); document.head.appendChild(ld);
  })();

  $('#ano').textContent = new Date().getFullYear();
  ligar(document);
})();
