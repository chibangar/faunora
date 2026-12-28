// Escolhe a língua antes de desenhar a página: ?lang=pt ou ?lang=en, senão a última escolhida, senão a do navegador.
(function () {
  var r = document.documentElement, p = /[?&]lang=(pt|en)\b/.exec(location.search);
  var g = null; try { g = localStorage.getItem('faunora-lingua'); } catch (e) {}
  r.lang = (p || g ? (p ? p[1] : g) === 'pt' : /^pt\b/i.test(navigator.language || '')) ? 'pt-PT' : 'en';
  r.classList.remove('sem-js');
})();
