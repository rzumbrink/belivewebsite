/* Comparador antes/depois: liga todos os ".ba" da página (início e páginas locais).
   Sem JavaScript a imagem fica em 50%. Teclado: setas esquerda/direita no controle. */
(function () {
  'use strict';
  document.querySelectorAll('.ba').forEach(function (ba) {
    var r = ba.querySelector('input[type=range]');
    if (!r) return;
    function atualizar() {
      ba.style.setProperty('--p', r.value + '%');
      r.setAttribute('aria-valuetext', r.value + '% da foto de antes visível');
    }
    r.addEventListener('input', atualizar);
    atualizar();
  });
})();
