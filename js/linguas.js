// Textos em 8 línguas: o português e o inglês estão na página; os outros vêm de linguas/<língua>.json, com o inglês como chave.
const raiz = document.documentElement, $$ = s => [...document.querySelectorAll(s)], dic = {};
export const pt = () => raiz.lang.startsWith('pt');
const D = () => dic[raiz.lang] || { h: {}, s: {} };
export const tr = en => D().s[en] ?? en;
export const T = (a, b) => pt() ? a : tr(b);
export const L = o => T(o.pt, o.en);
export const numero = n => n.toLocaleString(raiz.lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const ingles = new Map($$('[data-i]').map(e => [e, e.innerHTML]));
async function carregar(x) {
  if (x !== 'en' && !x.startsWith('pt') && !dic[x]) { const r = await fetch('linguas/' + x + '.json?v=470'); if (!r.ok) throw new Error(r.status); dic[x] = await r.json(); }
}
export async function lingua(x, depois) {
  try { await carregar(x); } catch { x = 'en'; }
  raiz.lang = x; const h = D().h;
  ingles.forEach((v, e) => { e.innerHTML = h[e.dataset.i] ?? v; });
  $$('[data-aria-pt]').forEach(e => e.setAttribute('aria-label', T(e.dataset.ariaPt, e.dataset.ariaEn)));
  $$('[data-alt-pt]').forEach(e => { e.alt = T(e.dataset.altPt, e.dataset.altEn); });
  document.querySelector('#lingua').value = x; depois(); raiz.classList.remove('a-traduzir');
}
export function ligar(depois) {
  const s = document.querySelector('#lingua');
  s.addEventListener('change', () => { const x = s.value; lingua(x, depois).then(() => { const c = raiz.lang.slice(0, 2); try { localStorage.setItem('faunora-lingua', c); } catch {} const u = new URL(location.href); u.searchParams.set('lang', c); history.replaceState(null, '', u); }); });
  return lingua(raiz.lang, depois);
}
