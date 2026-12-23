/* Tema C: lichte 3D-tilt van de hero met de muis. Alleen bij hover-apparaten en zonder reduced-motion. */
(function () {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var v = document.querySelector('.hero-v'), h = document.querySelector('.hero');
  if (!v || !h) return;
  var raf = 0;
  h.addEventListener('pointermove', function (e) {
    var r = h.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () { v.style.setProperty('--ry', (x * 9).toFixed(2) + 'deg'); v.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg'); });
  });
  h.addEventListener('pointerleave', function () { v.style.setProperty('--rx', '0deg'); v.style.setProperty('--ry', '0deg'); });
})();
