// Escolhe a língua antes de desenhar a página: ?lang=xx, senão a última escolhida, senão a do navegador, senão inglês.
(function () {
  var r = document.documentElement, tem = /^(en|pt|es|fr|de|ja|ko|zh)\b/i, p = /[?&]lang=([a-z]{2})/.exec(location.search), g = null;
  try { g = localStorage.getItem('faunora-lingua'); } catch (e) {}
  var l = [p && p[1], g].concat(navigator.languages || [navigator.language]).map(function (x) { var m = tem.exec(x || ''); return m && m[1].toLowerCase(); }).filter(Boolean)[0] || 'en';
  r.lang = l === 'pt' ? 'pt-PT' : l; r.classList.remove('sem-js');
  if (l !== 'pt' && l !== 'en') { r.classList.add('a-traduzir'); setTimeout(function () { r.classList.remove('a-traduzir'); }, 2500); }
})();
