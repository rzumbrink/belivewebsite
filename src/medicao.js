/* Belivê – medição de conversões do Google Ads e de visitas (Google Analytics 4). Só é publicado quando config.medicao.googleAds
   está preenchido em conteudo.js. A etiqueta do Google só carrega depois que a pessoa aceita. */
(function () {
  'use strict';
  var s = document.currentScript, id = s.getAttribute('data-ads');
  var ga = s.getAttribute('data-analytics');
  var rotulos = { whatsapp: s.getAttribute('data-whatsapp'), agendamento: s.getAttribute('data-agendamento') };
  var CHAVE = ga ? 'bel-medicao-2' : 'bel-medicao', /* chave nova: quem aceitou só anúncios é perguntado de novo */
       escolha = null, ativo = false;
  try { escolha = localStorage.getItem(CHAVE); } catch (e) {}

  function gtag() { window.dataLayer.push(arguments); }
  function ligar() {
    if (ativo) return;
    ativo = true;
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied', analytics_storage: ga ? 'granted' : 'denied' });
    gtag('js', new Date());
    gtag('config', id);
    if (ga) gtag('config', ga, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var g = document.createElement('script');
    g.async = true;
    g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(g);
  }
  function guardar(v) { escolha = v; try { localStorage.setItem(CHAVE, v); } catch (e) {} }

  function aviso() {
    if (document.getElementById('bel-aviso')) return;
    var d = document.createElement('div');
    d.id = 'bel-aviso';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Cookies de medição');
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:200;max-width:460px;margin:0 auto;padding:16px;background:#fff;border:1px solid #E7E0D8;border-radius:16px;box-shadow:0 12px 32px rgba(74,66,61,.18);font-size:14px;line-height:1.5';
    d.innerHTML = '<p style="margin:0 0 12px">Podemos usar cookies do Google para saber quantas pessoas visitam o site e se nossos anúncios funcionam? <a href="/privacidade">Saiba mais</a></p>' +
      '<div style="display:flex;gap:8px"><button type="button" class="btn btn-line btn-sm" data-v="nao" style="flex:1">Recusar</button>' +
      '<button type="button" class="btn btn-solid btn-sm" data-v="sim" style="flex:1">Aceitar</button></div>';
    d.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-v]');
      if (!b) return;
      var v = b.getAttribute('data-v');
      guardar(v);
      d.remove();
      if (v === 'sim') ligar();
      else if (ativo) location.reload();
    });
    document.body.appendChild(d);
  }

  if (escolha === 'sim') ligar(); else if (escolha !== 'nao') aviso();

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-rever-cookies]')) { e.preventDefault(); aviso(); return; }
    var a = e.target.closest('a[href]');
    if (!a || !ativo || a.closest('#vagas')) return; /* candidaturas a vagas não contam como cliente */
    var tipo = /^https:\/\/wa\.me\//.test(a.href) ? 'whatsapp' : /^https:\/\/www\.trinks\.com\//.test(a.href) ? 'agendamento' : null;
    if (tipo && ga) gtag('event', 'clique_' + tipo, { send_to: ga });
    if (tipo && rotulos[tipo]) gtag('event', 'conversion', { send_to: id + '/' + rotulos[tipo] });
  });
})();
