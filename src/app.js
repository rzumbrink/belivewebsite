/* Belivê – interação. O conteúdo já vem pronto no HTML (gerado a partir de conteudo.js);
   este arquivo só liga menu, abas de preços, filtros, ampliação de fotos, status "aberto agora". */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cfg = {};
  try { cfg = JSON.parse($('#bel-cfg').textContent); } catch (e) {}

  /* ---------- menu (celular) ---------- */
  var burger = $('.burger'), menu = $('#menu');
  if (burger && menu) {
    var setMenu = function (open) {
      menu.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    };
    burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });
  }

  /* ---------- abas da tabela de preços ---------- */
  var tabs = $$('[role=tab]');
  function selectTab(id, focus) {
    tabs.forEach(function (t) {
      var on = t.getAttribute('aria-controls') === id;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute('aria-controls'));
      if (p) p.hidden = !on;
      if (on && focus) t.focus();
      if (on) t.scrollIntoView({ block: 'nearest', inline: 'center' });
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t.getAttribute('aria-controls')); });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
      if (n == null) return;
      e.preventDefault();
      selectTab(tabs[(n + tabs.length) % tabs.length].getAttribute('aria-controls'), true);
    });
  });
  $$('[data-tab]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      selectTab(a.getAttribute('data-tab'));
      var alvo = $('#precos');
      if (alvo) alvo.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* ---------- busca de serviços (dados da tabela, sem APIs) ---------- */
  (function () {
    var busca = $('[data-service-search]'), catalogo = $('[data-service-catalog]');
    if (!busca || !catalogo) return;
    var campo = $('#buscar-servico', busca), lista = $('[data-service-list]', busca);
    var contador = $('[data-service-count]', busca), resultados = $('[data-service-results]', busca);
    var vazio = $('[data-service-empty]', busca);
    var normalizar = function (txt) {
      return txt.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    };
    var aliases = {
      'maos e pes': 'manicure pedicure unhas',
      'sobrancelha cilios': 'sobrancelhas sombrancelhas cílios',
      'estetica facial': 'rosto pele',
      'maquiagem': 'make maquiagem'
    };
    var sinonimos = { mechas: 'luzes' }; /* palavra no nome do serviço → como as clientes também procuram */
    var linhas = $$('.panel .plist li', catalogo).map(function (linha) {
      var categoria = $('h4', linha.closest('.panel')).textContent.trim();
      var dur = $('.pn em', linha), duracao = dur ? dur.textContent.trim() : '';
      var nome = $('.pn', linha).firstChild.textContent.trim();
      var extra = normalizar(nome).split(' ').map(function (w) { return sinonimos[w] || ''; }).join(' ');
      var preco = $('.pv', linha).textContent.replace(/\s+/g, ' ').trim();
      var link = $('.wa-row', linha);
      return { categoria: categoria, nome: nome, duracao: duracao, preco: preco, href: link.href,
        label: link.getAttribute('aria-label'), busca: ' ' + normalizar(categoria + ' ' + nome + ' ' + extra + ' ' + (aliases[normalizar(categoria)] || '')) + ' ',
        palavrasNome: ' ' + normalizar(nome) + ' ' };
    });
    function desenhar() {
      var consulta = normalizar(campo.value), termos = consulta.split(/\s+/).filter(Boolean);
      var ativo = consulta.length >= 2;
      catalogo.hidden = ativo;
      resultados.hidden = !ativo;
      lista.replaceChildren();
      contador.textContent = '';
      vazio.hidden = true;
      if (!ativo) return;
      /* início de palavra; termos curtos (pé, mão, gel) usam a palavra inteira quando ela existe num nome */
      var padroes = termos.map(function (t) {
        var inteira = ' ' + t + ' ';
        var exata = t.length <= 3 && linhas.some(function (s) { return s.palavrasNome.indexOf(inteira) !== -1; });
        return { campo: exata ? 'palavrasNome' : 'busca', texto: exata ? inteira : ' ' + t };
      });
      var encontrados = linhas.filter(function (s) {
        return padroes.every(function (p) { return s[p.campo].indexOf(p.texto) !== -1; });
      });
      contador.textContent = encontrados.length + (encontrados.length === 1 ? ' serviço encontrado' : ' serviços encontrados');
      vazio.hidden = encontrados.length !== 0;
      encontrados.forEach(function (s) {
        var li = document.createElement('li'), detalhes = document.createElement('div');
        var cat = document.createElement('small'), nome = document.createElement('strong');
        var preco = document.createElement('span'), acao = document.createElement('a');
        cat.textContent = s.categoria + (s.duracao ? ' · ' + s.duracao : ''); nome.textContent = s.nome;
        preco.textContent = s.preco; preco.className = 'search-price';
        acao.href = s.href; acao.target = '_blank'; acao.rel = 'noopener';
        acao.className = 'btn btn-line btn-sm'; acao.textContent = 'Agendar';
        acao.setAttribute('aria-label', s.label);
        detalhes.append(cat, nome); li.append(detalhes, preco, acao); lista.append(li);
      });
    }
    busca.hidden = false;
    campo.addEventListener('input', desenhar);
    desenhar();
    $$('[data-tab]').forEach(function (a) {
      a.addEventListener('click', function () { if (campo.value) { campo.value = ''; desenhar(); } });
    });
  })();

  /* ---------- filtros (fotos e produtos) ---------- */
  $$('[data-filtro]').forEach(function (grupo) {
    if (grupo.getAttribute('data-filtro') === 'produtos') return; /* produtos: bloco próprio abaixo */
    var alvo = grupo.getAttribute('data-filtro') === 'fotos' ? '#galeria' : '#lista-produtos';
    var itens = $$('[data-g]', $(alvo));
    /* fotos: na aba 'Todas' só até 4 fotos (as marcadas com destaque, ou as 4 primeiras) */
    var mostra = function (el, f) {
      if (f !== 'todas') return el.getAttribute('data-g') === f;
      if (alvo !== '#galeria') return true;
      var tops = itens.filter(function (x) { return x.hasAttribute('data-top'); });
      return (tops.length ? tops : itens).slice(0, 4).indexOf(el) > -1;
    };
    itens.forEach(function (el) { el.hidden = !mostra(el, 'todas'); });
    grupo.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-f]');
      if (!b) return;
      var f = b.getAttribute('data-f');
      $$('button', grupo).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      itens.forEach(function (el) { el.hidden = !mostra(el, f); });
    });
  });

  /* ---------- produtos: filtro por categoria + busca + 'ver mais' (lista curta no início) ---------- */
  (function () {
    var lista = $('#lista-produtos'), grupo = $('[data-filtro=produtos]'), caixa = $('#busca-produtos');
    if (!lista || !grupo || !caixa) return;
    var itens = $$('.prod', lista), n = $('[data-busca-n]'), vazio = $('[data-busca-vazio]'), mais = $('[data-mais]');
    var LIMITE = 8, f = 'todas', q = '', aberto = false;
    var norm = function (s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); };
    function desenhar() {
      var termos = norm(q).split(' ').filter(Boolean), achados = 0, mostrados = 0, curto = !aberto && !termos.length;
      itens.forEach(function (el) {
        var ok = (f === 'todas' || el.getAttribute('data-g') === f) && termos.every(function (t) { return (el.getAttribute('data-q') || '').indexOf(t) > -1; });
        if (ok) achados++;
        var ver = ok && (!curto || mostrados < LIMITE);
        if (ver) mostrados++;
        el.hidden = !ver;
      });
      vazio.hidden = achados > 0;
      mais.hidden = mostrados >= achados;
      mais.textContent = 'Ver mais produtos (' + (achados - mostrados) + ')';
      n.textContent = !achados ? '' : (termos.length || f !== 'todas')
        ? achados + (achados === 1 ? ' produto encontrado' : ' produtos encontrados')
        : 'Mostrando ' + mostrados + ' de ' + achados + ' produtos';
    }
    grupo.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-f]'); if (!b) return;
      f = b.getAttribute('data-f'); aberto = false;
      $$('button', grupo).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      desenhar();
    });
    caixa.addEventListener('input', function () { q = caixa.value; desenhar(); });
    mais.addEventListener('click', function () { aberto = true; desenhar(); });
    desenhar();
  })();

  /* ---------- preços: 'ver todos os serviços' ---------- */
  $$('[data-mais-precos]').forEach(function (b) {
    var ul = b.closest('.panel').querySelector('.plist'), txt = b.textContent;
    b.addEventListener('click', function () {
      var abre = !ul.classList.contains('aberta');
      ul.classList.toggle('aberta', abre);
      b.setAttribute('aria-expanded', String(abre));
      b.textContent = abre ? 'Mostrar menos' : txt;
    });
  });

  /* ---------- ampliar fotos ---------- */
  var lb = $('#lb');
  if (lb && typeof lb.showModal === 'function') {
    var lbImg = $('#lb-img'), lbCap = $('#lb-cap'), lbCount = $('.lb-c', lb), atual = 0, lista = [];
    var fotos = $$('#galeria a.ph');
    var mostrar = function (i) {
      atual = (i + lista.length) % lista.length;
      var a = lista[atual], im = $('img', a);
      lbImg.removeAttribute('srcset');
      lbImg.src = a.getAttribute('href');
      lbImg.alt = im ? im.alt : '';
      lbCap.textContent = $('.cap', a).textContent;
      lbCount.textContent = (atual + 1) + ' de ' + lista.length;
    };
    fotos.forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        lista = fotos.filter(function (x) { return !x.hidden; });
        mostrar(lista.indexOf(a));
        lb.showModal();
      });
    });
    $('.lb-x', lb).addEventListener('click', function () { lb.close(); });
    $('.lb-p', lb).addEventListener('click', function () { mostrar(atual - 1); });
    $('.lb-n', lb).addEventListener('click', function () { mostrar(atual + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.tagName === 'FIGURE') lb.close(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') mostrar(atual - 1);
      if (e.key === 'ArrowRight') mostrar(atual + 1);
    });
    var x0 = null;
    lb.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    lb.addEventListener('pointerup', function (e) {
      if (x0 == null) return;
      var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 60 && e.target.tagName === 'IMG') mostrar(atual + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------- aberto agora / horário de hoje ---------- */
  var tz = cfg.tz || 'America/Fortaleza';
  function agora() {
    var p = {};
    new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    var data = p.year + '-' + p.month + '-' + p.day;
    var dia = new Date(Date.UTC(+p.year, +p.month - 1, +p.day)).getUTCDay();
    return { data: data, dia: dia, hora: +p.hour + (+p.minute) / 60 };
  }
  function janela(data, dia) {
    var ex = cfg.excecoes || {};
    if (Object.prototype.hasOwnProperty.call(ex, data)) return ex[data];
    return (cfg.horarios || {})[dia] || null;
  }
  var fmtH = function (n) { var h = Math.floor(n), m = Math.round((n - h) * 60); return h + 'h' + (m ? String(m).padStart(2, '0') : ''); };
  var NOMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  function status() {
    var t = agora(), j = janela(t.data, t.dia), aberto = j && t.hora >= j[0] && t.hora < j[1], txt;
    if (aberto) txt = 'Aberto agora · fecha às ' + fmtH(j[1]);
    else if (j && t.hora < j[0]) txt = 'Fechado agora · abre hoje às ' + fmtH(j[0]);
    else {
      var d = new Date(Date.UTC(+t.data.slice(0, 4), +t.data.slice(5, 7) - 1, +t.data.slice(8, 10)));
      txt = 'Fechado agora';
      for (var i = 1; i <= 7; i++) {
        d.setUTCDate(d.getUTCDate() + 1);
        var iso = d.toISOString().slice(0, 10), w = janela(iso, d.getUTCDay());
        if (w) { txt += ' · abre ' + (i === 1 ? 'amanhã' : 'na ' + NOMES[d.getUTCDay()]) + ' às ' + fmtH(w[0]); break; }
      }
    }
    $$('[data-status]').forEach(function (el) { el.textContent = txt; });
    var box = $('[data-status-box]');
    if (box) { box.classList.toggle('open', !!aberto); box.classList.toggle('closed', !aberto); }
    var tr = $('.hours tr[data-d="' + t.dia + '"]');
    $$('.hours tr').forEach(function (r) { r.classList.toggle('hoje', r === tr); });
  }
  status(); setInterval(status, 60000);

  /* datas especiais nas próximas 3 semanas */
  (function () {
    var box = $('[data-especiais]'), ex = cfg.excecoes || {}, t = agora(), lim = new Date(Date.UTC(+t.data.slice(0, 4), +t.data.slice(5, 7) - 1, +t.data.slice(8, 10)) + 21 * 864e5).toISOString().slice(0, 10);
    if (!box) return;
    var itens = Object.keys(ex).sort().filter(function (d) { return d >= t.data && d <= lim; }).map(function (d) {
      return d.slice(8) + '/' + d.slice(5, 7) + ': ' + (ex[d] ? fmtH(ex[d][0]) + ' às ' + fmtH(ex[d][1]) : 'fechado');
    });
    if (itens.length) { box.textContent = 'Datas especiais – ' + itens.join(' · '); box.hidden = false; }
  })();
})();

/* Esconde a barra fixa do celular enquanto o botão principal do topo está visível. */
(function () {
  var b = document.querySelector('.hero .btn-solid');
  if (!b || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (e) {
    document.body.classList.toggle('hero-cta', e[0].isIntersecting);
  }).observe(b);
})();

/* Video in de hero: pauzeknop, en niet automatisch afspelen bij "minder beweging". */
(function () {
  var v = document.querySelector('.hero video'), b = document.querySelector('.vbtn');
  if (!v || !b) return;
  function ui() { b.textContent = v.paused ? '▶' : '❚❚'; b.setAttribute('aria-label', v.paused ? 'Reproduzir vídeo' : 'Pausar vídeo'); }
  v.addEventListener('play', ui);
  v.addEventListener('pause', ui);
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); }
  b.addEventListener('click', function () { if (v.paused) v.play(); else v.pause(); });
  ui();
})();
