/* =====================================================================
   BELIVÊ – rastreamento (Google Analytics 4 e Meta Pixel) + aviso de cookies.
   Só liga com consentimento (LGPD) e só se houver código em conteudo.js.
   Usado pela página inicial (depois de conteudo.js) e pelas páginas locais
   (que trazem os códigos em data-ga / data-pixel no <body>).
   ===================================================================== */
(function () {
  'use strict';
  const B = window.BELIVE && window.BELIVE.config;
  const C = B || { googleAnalytics: document.body.dataset.ga || '', metaPixel: document.body.dataset.pixel || '' };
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
    bar.innerHTML = '<p>Usamos cookies para entender como o site é usado e melhorar nossos anúncios. <a href="/privacidade.html">Saiba mais</a></p><div><button type="button" class="btn" data-c="nao">Recusar</button><button type="button" class="btn main" data-c="sim">Aceitar</button></div>';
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

  document.addEventListener('click', e => { const a = e.target.closest('[data-acao]'); if (a) track(a.dataset.acao, a.dataset.item ? { item: a.dataset.item } : undefined); });
})();
