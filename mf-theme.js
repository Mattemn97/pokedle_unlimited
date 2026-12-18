/* mf-theme · tema chiaro/scuro condiviso con https://www.matteo-filippini.it
   Va caricato nel <head>: applica subito il tema salvato per evitare il flash. */
(function () {
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem('theme');
    if (saved) root.setAttribute('data-theme', saved);
  } catch (e) {}

  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('#mfTheme')) return;
    var current = root.getAttribute('data-theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (err) {}
  });
  // MD3 top app bar: cambia colore quando la pagina scorre
  var onScroll = function () {
    var bar = document.querySelector(".mf-topbar");
    if (bar) bar.classList.toggle("scrolled", window.scrollY > 4);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("DOMContentLoaded", onScroll);
})();
