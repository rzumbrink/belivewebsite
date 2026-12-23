/* Belivê – interação. O conteúdo já vem pronto no HTML (gerado a partir de conteudo.js);
   este arquivo só liga menu, abas de preços, filtros, ampliação de fotos, status "aberto agora" e mapa. */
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

  /* ---------- filtros (fotos e produtos) ---------- */
  $$('[data-filtro]').forEach(function (grupo) {
    var alvo = grupo.getAttribute('data-filtro') === 'fotos' ? '#galeria' : '#lista-produtos';
    var itens = $$('[data-g]', $(alvo));
    grupo.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-f]');
      if (!b) return;
      var f = b.getAttribute('data-f');
      $$('button', grupo).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      itens.forEach(function (el) { el.hidden = !(f === 'todas' || el.getAttribute('data-g') === f); });
    });
  });

  /* ---------- produtos: mostra os primeiros e recolhe o resto ---------- */
  var listaProd = $('#lista-produtos');
  if (listaProd) {
    var LIMITE = 12, todos = $$('[data-g]', listaProd);
    if (todos.length > LIMITE + 4) {
      todos.slice(LIMITE).forEach(function (el) { el.setAttribute('data-extra', ''); });
      listaProd.classList.add('recolhido');
      var maisWrap = document.createElement('p');
      maisWrap.className = 'mais-prod';
      var maisBtn = document.createElement('button');
      maisBtn.type = 'button';
      maisBtn.className = 'btn btn-line';
      maisBtn.setAttribute('aria-controls', 'lista-produtos');
      maisBtn.setAttribute('aria-expanded', 'false');
      maisBtn.textContent = 'Ver todos os produtos (' + todos.length + ')';
      maisWrap.appendChild(maisBtn);
      listaProd.parentNode.insertBefore(maisWrap, listaProd.nextSibling);
      var abrirProdutos = function () {
        listaProd.classList.remove('recolhido');
        maisBtn.setAttribute('aria-expanded', 'true');
        maisWrap.hidden = true;
      };
      maisBtn.addEventListener('click', abrirProdutos);
      var filtroProd = $('[data-filtro=produtos]');
      if (filtroProd) filtroProd.addEventListener('click', function (e) {
        var b = e.target.closest('button[data-f]');
        if (b && b.getAttribute('data-f') !== 'todas') abrirProdutos();
      });
    }
  }

  /* ---------- ampliar fotos ---------- */
  var lb = $('#lb');
  if (lb && typeof lb.showModal === 'function') {
    var lbImg = $('#lb-img'), lbCap = $('#lb-cap'), lbCount = $('.lb-c', lb), atual = 0, lista = [];
    var fotos = $$('#galeria .ph');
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

  /* ---------- mapa (só carrega o Google Maps ao clicar) ---------- */
  var map = $('.map');
  if (map) {
    $('.map-btn', map).addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = map.getAttribute('data-map');
      f.title = map.getAttribute('data-titulo');
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.allowFullscreen = true;
      map.innerHTML = '';
      map.appendChild(f);
    });
  }
})();

/* Esconde a barra fixa do celular enquanto o botão principal do topo está visível. */
(function () {
  var b = document.querySelector('.hero .btn-solid');
  if (!b || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (e) {
    document.body.classList.toggle('hero-cta', e[0].isIntersecting);
  }).observe(b);
})();
