const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const raiz = document.documentElement, { ef, golpes, criaturas } = window.DIARIO;
const pt = () => raiz.lang.startsWith('pt'), T = (a, b) => pt() ? a : b;
const TIPOS = [['Neutro', 'Neutral'], ['Brasa', 'Ember'], ['Maré', 'Tide'], ['Folha', 'Leaf'], ['Faísca', 'Spark'], ['Rocha', 'Rock'], ['Vento', 'Wind'], ['Sombra', 'Shadow']];
const VALORES = [['Vida', 'Health'], ['Ataque', 'Attack'], ['Defesa', 'Defense'], ['Velocidade', 'Speed']];
const maior = Math.max(...criaturas.flatMap(c => c.v)), antes = new Map(criaturas.filter(c => c.evo).map(c => [c.evo[0], c]));
const por = n => criaturas[n - 1], no = n => String(n).padStart(3, '0'), foto = n => `img/diario/${no(n)}.webp`;
const simples = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

/* Constrói elementos sem HTML em texto: el('p.classe', {atributos}, filhos...) */
function el(q, a = {}, ...f) {
  const [t, ...c] = q.split('.'), e = document.createElement(t); if (c.length) e.className = c.join(' ');
  for (const [k, v] of Object.entries(a)) if (v !== undefined && v !== null) e.setAttribute(k, v);
  e.append(...f.flat().filter(x => x !== null && x !== undefined)); return e;
}
function icone(id, classe = 'ic') {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), u = document.createElementNS(s.namespaceURI, 'use');
  s.setAttribute('class', classe); s.setAttribute('aria-hidden', 'true'); u.setAttribute('href', '#' + id); s.append(u); return s;
}
function traco(d) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS(s.namespaceURI, 'path');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', d); s.append(p); return s;
}
const nomeTipo = t => T(...TIPOS[t]);
const selo = t => el('span.selo', { 'data-t': t }, icone('t' + t), nomeTipo(t));

/* ---------- Lista ---------- */
let filtro = -1, atual = null; // -1 todas, 0 a 7 elemento, 8 lendárias
const cartas = criaturas.map(c => {
  const a = el('a', { href: '#' + c.id, 'data-t': c.tipo }, el('span.no', {}, no(c.n)), c.lenda ? icone('estrela', 'st') : null,
    el('img', { src: foto(c.n), alt: '', width: 360, height: 360, loading: c.n > 24 ? 'lazy' : 'eager', decoding: 'async' }), el('b', {}, c.nome));
  return { c, a, li: el('li', {}, a) };
});
function filtros() {
  const conta = f => f < 0 ? criaturas.length : f === 8 ? criaturas.filter(c => c.lenda).length : criaturas.filter(c => c.tipo === f).length;
  const b = (f, texto, ic) => { const k = el('button', { type: 'button', 'aria-pressed': String(filtro === f), 'data-f': f, 'data-t': f >= 0 && f < 8 ? f : undefined }, ic, texto, el('small', {}, String(conta(f)))); k.addEventListener('click', () => { filtro = f; $$('#tipos button').forEach(x => x.setAttribute('aria-pressed', String(+x.dataset.f === f))); listar(); }); return k; };
  $('#tipos').replaceChildren(b(-1, T('Todas', 'All'), null), ...TIPOS.map((_, t) => conta(t) ? b(t, nomeTipo(t), icone('t' + t)) : null).filter(Boolean), b(8, T('Lendárias', 'Legendary'), icone('estrela')));
  const o = $('#ordem'), v = o.value || 'n';
  o.replaceChildren(...[['n', T('Por número', 'By number')], ['a', T('Por nome', 'By name')], ...VALORES.map((x, i) => [String(i), T('Mais ', 'Highest ') + T(...x).toLowerCase()])].map(([a, b]) => el('option', { value: a }, b))); o.value = v;
  $('#procura').placeholder = T('Nome ou número', 'Name or number');
}
function visiveis() {
  const q = simples($('#procura').value), o = $('#ordem').value, num = /^\d+$/.test(q) ? +q : 0;
  const l = cartas.filter(({ c }) => (filtro < 0 || (filtro === 8 ? c.lenda : c.tipo === filtro)) && (!q || (num ? c.n === num || no(c.n).startsWith(q) : simples(c.nome).includes(q))));
  if (o === 'a') l.sort((x, y) => x.c.nome.localeCompare(y.c.nome, 'pt')); else if (o !== 'n') l.sort((x, y) => y.c.v[o] - x.c.v[o] || x.c.n - y.c.n);
  return l;
}
function listar() {
  const l = visiveis(); $('#grelha').replaceChildren(...l.map(x => x.li)); $('#nada').hidden = !!l.length;
  $('#conta').textContent = l.length === 1 ? T('1 criatura', '1 creature') : l.length + T(' criaturas', ' creatures');
}
$('#procura').addEventListener('input', listar); $('#ordem').addEventListener('change', listar);

/* ---------- Página de uma criatura ---------- */
const lista = (t, f) => { const x = TIPOS.map((_, i) => i).filter(f); return x.length ? [el('dt', {}, t), el('dd', {}, x.map(selo))] : []; };
function pagina(c) {
  const familia = [c]; while (antes.has(familia[0].n)) familia.unshift(antes.get(familia[0].n)); while (familia.at(-1).evo) familia.push(por(familia.at(-1).evo[0]));
  const b = (d, rot, passo) => { const k = el('button', { type: 'button', 'aria-label': rot }, traco(d)); k.addEventListener('click', () => andar(passo)); return k; };
  const fechar = el('button.fechar', { type: 'button', 'aria-label': T('Fechar', 'Close') }, traco('M5 5l14 14M19 5 5 19')); fechar.addEventListener('click', () => janela.close());
  const valor = (n, i) => { const barra = el('i'); barra.style.setProperty('--w', c.v[i] / maior * 100 + '%'); return el('div', {}, el('dt', {}, T(...n)), el('dd', {}, String(c.v[i])), el('dd', { 'aria-hidden': 'true' }, barra)); };
  const p = $('#pagina'); p.dataset.t = c.tipo;
  p.replaceChildren(
    el('div.foto', {}, el('span.no', {}, no(c.n)), el('img', { src: foto(c.n), alt: c.nome, width: 360, height: 360 }), fechar, el('div.passa', {}, b('M15 4 7 12l8 8', T('Criatura anterior', 'Previous creature'), -1), b('m9 4 8 8-8 8', T('Criatura seguinte', 'Next creature'), 1))),
    el('div.texto', {},
      el('div.nome', {}, el('h2', {}, c.nome), selo(c.tipo)), c.lenda ? el('p.lenda', {}, T('Criatura lendária', 'Legendary creature')) : null, el('p.desc', {}, T(c.pt, c.en)),
      el('h3', {}, T('Onde vive', 'Where it lives')), el('p', {}, T(...c.onde).replace(/^./, x => x.toUpperCase()) + '.'),
      el('h3', {}, T('Atributos', 'Attributes')), el('dl.valores', {}, VALORES.map(valor)),
      el('h3', {}, T('Em combate', 'In battle')), el('dl.luta', {}, lista(T('Forte contra', 'Strong against'), t => ef[c.tipo][t] > 1), lista(T('Cuidado com', 'Beware of'), t => ef[t][c.tipo] > 1), lista(T('Resiste a', 'Resists'), t => ef[t][c.tipo] < 1)),
      familia.length > 1 ? [el('h3', {}, T('Evolução', 'Evolution')), el('div.cadeia', {}, familia.flatMap((x, i) => [i ? el('em', {}, T('nível ', 'level ') + familia[i - 1].evo[1]) : null, el(x === c ? 'span.eu' : 'a', x === c ? {} : { href: '#' + x.id }, el('img', { src: foto(x.n), alt: '', width: 72, height: 72 }), x.nome)]))] : null,
      c.aurora ? [el('h3', {}, T('Forma Aurora', 'Aurora Form')), el('div.aurora', {}, el('img', { src: foto(c.n).replace('.webp', 'a.webp'), alt: c.nome + ' Aurora', width: 104, height: 104 }), el('p', {}, T('Em combate, pode despertar esta forma mais forte.', 'In battle, it can awaken this stronger form.')))] : null,
      el('h3', {}, T('Golpes', 'Moves')), el('table.golpes', {}, el('thead', {}, el('tr', {}, [T('Golpe', 'Move'), T('Nível', 'Level'), T('Força', 'Power'), T('Precisão', 'Accuracy')].map(x => el('th', { scope: 'col' }, x)))),
        el('tbody', {}, c.golpes.map(([nv, g]) => { const [a, e, t, f, pr, cura] = golpes[g]; return el('tr', {}, el('td', { 'data-t': t }, icone('t' + t), T(a, e)), el('td', {}, String(nv)), el('td', {}, cura ? T('cura ', 'heals ') + cura + '%' : f ? String(f) : '–'), el('td', {}, pr + '%')); })))));
}
const janela = $('#janela'), estreito = matchMedia('(max-width:1020px)');
function andar(p) { const l = visiveis(), i = l.findIndex(x => x.c === atual); location.replace('#' + (l.length ? l[(Math.max(i, p > 0 ? -1 : 0) + p + l.length) % l.length].c : criaturas[(atual.n - 1 + p + 171) % 171]).id); }
function abrir(c, mostra) {
  atual = c; pagina(c); cartas.forEach(x => x.c === c ? x.a.setAttribute('aria-current', 'true') : x.a.removeAttribute('aria-current'));
  if (estreito.matches) { janela.append($('#pagina')); if (mostra && !janela.open) janela.showModal(); janela.scrollTop = 0; } else { if (janela.open) janela.close(); $('#lado').append($('#pagina')); $('#lado').scrollTop = 0; }
}
const doEndereco = () => criaturas.find(c => c.id === decodeURIComponent(location.hash.slice(1)));
addEventListener('hashchange', () => { const c = doEndereco(); if (c) abrir(c, true); });
estreito.addEventListener('change', () => abrir(atual, !!doEndereco()));
janela.addEventListener('click', e => { if (e.target === janela) janela.close(); });
janela.addEventListener('close', () => { if (estreito.matches) { history.replaceState(null, '', location.pathname + location.search); cartas.find(x => x.c === atual)?.a.focus({ preventScroll: true }); } });
// Setas: criatura anterior e seguinte, menos quando se está a escrever.
addEventListener('keydown', e => { if (e.altKey || e.ctrlKey || e.metaKey || /INPUT|SELECT/.test(e.target.tagName) || !/^Arrow(Left|Right)$/.test(e.key)) return; e.preventDefault(); andar(e.key === 'ArrowLeft' ? -1 : 1); });
// Voltar a carregar na mesma carta, com o endereço já certo, também abre.
$('#grelha').addEventListener('click', e => { const a = e.target.closest('a'); if (a && a.hash === location.hash) { e.preventDefault(); abrir(doEndereco(), true); } });

/* ---------- Língua ---------- */
function lingua(x) {
  raiz.lang = x; const k = pt() ? 'pt' : 'en', b = $('#lingua'); b.textContent = pt() ? 'English' : 'Português'; b.lang = pt() ? 'en' : 'pt-PT';
  document.title = T('Diário do Faunora: as 171 criaturas', 'Faunora Journal: all 171 creatures');
  $('meta[name=description]').content = T('Todas as criaturas do Faunora, com o elemento, os atributos, os golpes, as evoluções e o sítio onde vivem.', 'Every creature in Faunora, with its element, attributes, moves, evolutions and where it lives.');
  $$('[data-aria-pt]').forEach(e => e.setAttribute('aria-label', e.getAttribute('data-aria-' + k)));
  filtros(); listar(); if (atual) pagina(atual);
  $('#forcas').replaceChildren(...TIPOS.map((_, t) => { const f = TIPOS.map((_, i) => i).filter(i => ef[t][i] > 1); return el('li', {}, selo(t), el('span', {}, f.length ? T('ganha a', 'beats') : T('não tem vantagem contra nenhum', 'has no advantage over any')), f.map(selo)); }));
}
$('#lingua').addEventListener('click', () => {
  lingua(pt() ? 'en' : 'pt-PT'); try { localStorage.setItem('faunora-lingua', pt() ? 'pt' : 'en'); } catch {}
  const u = new URL(location.href); u.searchParams.set('lang', pt() ? 'pt' : 'en'); history.replaceState(null, '', u);
});
lingua(raiz.lang); abrir(doEndereco() || criaturas[0], !!doEndereco());

/* ---------- Música do jogo, como na página principal ---------- */
const musica = $('#musica'), som = $('#som'); let quer = true;
try { quer = localStorage.getItem('faunora-som') !== 'nao'; } catch {}
const tocar = () => { if (quer && !document.hidden && musica.paused) { musica.volume = 0.32; musica.play().catch(() => {}); } };
som.addEventListener('click', () => { quer = musica.paused; try { localStorage.setItem('faunora-som', quer ? 'sim' : 'nao'); } catch {} quer ? tocar() : musica.pause(); });
for (const ev of ['play', 'pause']) musica.addEventListener(ev, () => som.setAttribute('aria-pressed', String(!musica.paused)));
const gesto = e => { if (!(e.target.closest && e.target.closest('#som'))) tocar(); };
document.addEventListener('click', gesto); document.addEventListener('keydown', gesto);
musica.addEventListener('playing', () => { document.removeEventListener('click', gesto); document.removeEventListener('keydown', gesto); }, { once: true });
let tocava = false; document.addEventListener('visibilitychange', () => { if (document.hidden) { tocava = !musica.paused; musica.pause(); } else if (tocava) tocar(); });
tocar();
