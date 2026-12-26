// Escolhe a língua antes de desenhar a página: ?lang=pt ou ?lang=en, senão a do navegador.
(function () {
  var r = document.documentElement, p = /[?&]lang=(pt|en)\b/.exec(location.search);
  r.lang = (p ? p[1] === 'pt' : /^pt\b/i.test(navigator.language || '')) ? 'pt-PT' : 'en';
  r.classList.remove('sem-js');
})();
