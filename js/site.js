const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const raiz = document.documentElement, D = window.FAUNORA;
const pt = () => raiz.lang.startsWith('pt'), L = o => o[pt() ? 'pt' : 'en'];

/* ---------- Dados do jogo ---------- */
$$('[data-descarga]').forEach(a => { a.href = D.descarregar; a.rel = 'noopener'; });
$$('[data-drive]').forEach(a => { a.href = D.drive; a.rel = 'noopener'; });
$$('[data-versao]').forEach(e => { e.textContent = D.versao; });
$$('[data-tamanho]').forEach(e => { e.textContent = D.tamanho[e.dataset.tamanho]; });

const TIPOS = { brasa: { pt: 'Brasa', en: 'Ember' }, mare: { pt: 'Maré', en: 'Tide' }, folha: { pt: 'Folha', en: 'Leaf' }, faisca: { pt: 'Faísca', en: 'Spark' }, rocha: { pt: 'Rocha', en: 'Rock' }, vento: { pt: 'Vento', en: 'Wind' }, sombra: { pt: 'Sombra', en: 'Shadow' } };
const BICHOS = [
  { id: 'brasito', nome: 'Brasito', tipo: 'brasa', tam: 1.6, pt: 'Raposa irrequieta. A cauda acende-se quando está feliz.', en: 'A restless fox. Its tail lights up when it’s happy.' },
  { id: 'gotim', nome: 'Gotim', tipo: 'mare', tam: 1.65, pt: 'Guarda a água da chuva na cabeça e partilha-a com as flores.', en: 'Keeps rainwater on its head and shares it with the flowers.' },
  { id: 'rebentim', nome: 'Rebentim', tipo: 'folha', tam: 1.75, pt: 'Adormece ao sol e acorda sempre um bocadinho mais alto.', en: 'Falls asleep in the sun and always wakes up a little taller.' },
  { id: 'faiscote', nome: 'Faiscote', tipo: 'faisca', tam: 1.35, voa: true, pt: 'Voa em ziguezague e carrega lanternas por diversão.', en: 'Flies in zigzags and charges lanterns for fun.' },
  { id: 'cristalim', nome: 'Cristalim', tipo: 'rocha', tam: 1.5, pt: 'Os cristais da carapaça crescem quando alguém lhe canta.', en: 'The crystals on its shell grow when someone sings to it.' },
  { id: 'nevasco', nome: 'Nevasco', tipo: 'vento', tam: 1.65, pt: 'Corre por cima da neve sem deixar pegadas.', en: 'Runs over the snow without leaving footprints.' },
  { id: 'vitralim', nome: 'Vitralim', tipo: 'sombra', tam: 1.45, voa: true, pt: 'Dorme de dia nas janelas velhas, à espera da lua.', en: 'Sleeps by day on old windows, waiting for the moon.' },
  { id: 'aurelion', nome: 'Aurélion', tipo: 'faisca', tam: 1.95, lendaria: true, pt: 'Dizem que a aurora nasce quando ele abre as asas.', en: 'They say dawn is born when it opens its wings.' },
  { id: 'solmeria', nome: 'Solméria', tipo: 'brasa', tam: 1.9, lendaria: true, pt: 'Diz-se que o primeiro verão nasceu da sua sombra.', en: 'They say the first summer was born from its shadow.' },
  { id: 'oceanor', nome: 'Oceanor', tipo: 'mare', tam: 1.75, voa: true, lendaria: true, pt: 'Foi ele que ensinou as ondas a voltar.', en: 'It was the one who taught the waves to come back.' },
  { id: 'verdania', nome: 'Verdânia', tipo: 'folha', tam: 1.95, lendaria: true, pt: 'Onde pisa, nasce um bosque que ainda não estava no mapa.', en: 'Where it steps, a forest grows that wasn’t on the map yet.' },
  { id: 'lunatero', nome: 'Lunatero', tipo: 'rocha', tam: 1.85, lendaria: true, pt: 'Acorda uma vez por século para ver a lua cheia.', en: 'Wakes up once a century to see the full moon.' },
  { id: 'vulcorao', nome: 'Vulcorão', tipo: 'brasa', tam: 1.75, lendaria: true, pt: 'Dormiu tanto tempo na cratera que a lava lhe tomou a forma.', en: 'It slept in the crater for so long that the lava took its shape.' },
  { id: 'abissalia', nome: 'Abissália', tipo: 'mare', tam: 1.75, voa: true, lendaria: true, pt: 'Só sobe à tona quando o mar inteiro se cala.', en: 'It only surfaces when the whole sea falls silent.' },
  { id: 'bosquerao', nome: 'Bosquerão', tipo: 'folha', tam: 1.8, lendaria: true, pt: 'Onde ele se deita, na primavera nasce um bosque.', en: 'Wherever it lies down, a forest grows in spring.' },
  { id: 'serracristal', nome: 'Serracristal', tipo: 'rocha', tam: 1.85, lendaria: true, pt: 'Diz-se que foi ele que abriu os caminhos da serra.', en: 'They say it opened the paths across the mountains.' },
  { id: 'ventalia', nome: 'Ventália', tipo: 'vento', tam: 1.85, lendaria: true, pt: 'Leva as nuvens de um lado ao outro do céu, uma a uma.', en: 'Carries the clouds across the sky, one by one.' },
  { id: 'eclipsar', nome: 'Eclipsar', tipo: 'sombra', tam: 1.8, lendaria: true, pt: 'Tapa a lua com o dorso para poder passear sem ser visto.', en: 'Hides the moon behind its back so it can wander unseen.' }
];
const bicho = id => BICHOS.find(b => b.id === id);
const nomeTipo = b => L(TIPOS[b.tipo]) + (b.lendaria ? L({ pt: ', lendário', en: ', legendary' }) : '');

/* ---------- Língua ---------- */
const TITULO = { pt: 'Faunora: faz amizade com 171 criaturas originais', en: 'Faunora: befriend 171 original creatures' };
const RESUMO = { pt: 'Explora uma ilha, faz amizade com 171 criaturas originais e voa nas costas delas por cima do mar. Versão de teste grátis para Windows.', en: 'Explore an island, befriend 171 original creatures and fly over the sea on their backs. Free test version for Windows.' };
const video = $('#video'), tocar = $('#tocar');
const outraLingua = [];
function lingua(x) {
  raiz.lang = x; const k = pt() ? 'pt' : 'en', b = $('#lingua');
  b.textContent = pt() ? 'English' : 'Português'; b.lang = pt() ? 'en' : 'pt-PT';
  document.title = TITULO[k]; $('meta[name=description]').content = RESUMO[k];
  $$('[data-aria-pt]').forEach(e => e.setAttribute('aria-label', e.getAttribute('data-aria-' + k)));
  $$('[data-alt-pt]').forEach(e => { e.alt = e.getAttribute('data-alt-' + k); });
  const src = 'media/trailer_' + k + '.mp4';
  if (video.getAttribute('src') !== src) { video.pause(); video.src = src; ecra(false); }
  outraLingua.forEach(f => f());
}
$('#lingua').addEventListener('click', () => {
  lingua(pt() ? 'en' : 'pt-PT');
  const u = new URL(location.href); u.searchParams.set('lang', pt() ? 'pt' : 'en'); history.replaceState(null, '', u);
});

/* ---------- Trailer ---------- */
function ecra(aTocar) { tocar.hidden = aTocar; video.controls = aTocar; }
tocar.addEventListener('click', () => { ecra(true); video.focus(); video.play().catch(() => {}); });
video.addEventListener('play', () => ecra(true));

/* ---------- Fotografias em grande ---------- */
const grande = $('#grande'), fotos = $$('#fotos a'); let qual = 0;
function foto(i) { qual = (i + fotos.length) % fotos.length; const a = fotos[qual], im = $('#g-img'); im.src = a.getAttribute('href'); im.alt = a.firstElementChild.alt; $('#g-texto').textContent = a.firstElementChild.alt; }
fotos.forEach((a, i) => a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey || !grande.showModal) return; e.preventDefault(); foto(i); grande.showModal(); }));
$('#g-antes').addEventListener('click', () => foto(qual - 1)); $('#g-depois').addEventListener('click', () => foto(qual + 1)); $('#g-fechar').addEventListener('click', () => grande.close());
grande.addEventListener('click', e => { if (e.target === grande) grande.close(); });
grande.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') foto(qual - 1); else if (e.key === 'ArrowRight') foto(qual + 1); });

/* ---------- Escolha de criaturas ---------- */
let escolhida = BICHOS[0], mostra = null;
for (const b of BICHOS) {
  const k = document.createElement('button'); k.type = 'button'; k.dataset.id = b.id; k.dataset.tipo = b.tipo; k.setAttribute('aria-pressed', 'false');
  const i = new Image(88, 88); i.src = 'img/r_' + b.id + '.webp'; i.alt = ''; i.loading = 'lazy'; const s = document.createElement('span'); s.textContent = b.nome; k.append(i, s);
  k.addEventListener('click', () => escolher(b)); $(`[data-grupo=${b.lendaria ? 'lendarios' : 'elementos'}]`).append(k);
}
function ficha() { $('#c-nome').textContent = escolhida.nome; $('#c-tipo').textContent = nomeTipo(escolhida); $('#c-texto').textContent = L(escolhida); }
function escolher(b) {
  escolhida = b; const s = $('#criaturas'); s.dataset.tipo = b.tipo; s.classList.toggle('noite', !!b.lendaria);
  $$('#escolha button').forEach(k => k.setAttribute('aria-pressed', String(k.dataset.id === b.id)));
  $('#retrato').src = 'img/r_' + b.id + '.webp'; ficha();
  if (mostra) mostra.mostrar(b).catch(() => $('#palco').classList.remove('pronta'));
}
escolher(escolhida); outraLingua.push(ficha);

/* ---------- Barra ---------- */
new IntersectionObserver(x => $('#barra').classList.toggle('cheia', !x[0].isIntersecting), { rootMargin: '-76px 0px 0px 0px', threshold: 0 }).observe($('.entrada'));

/* ---------- Cenas em 3D ---------- */
const poucoMov = matchMedia('(prefers-reduced-motion: reduce)');
let ilha = null, parado = poucoMov.matches, hora = 'dia', cena = null;
const achadas = new Set(), inicio = $('#inicio'), eti = $('#etiqueta');
const temWebGL = (() => { try { const c = document.createElement('canvas'), g = c.getContext('webgl2'); if (!g) return false; g.getExtension('WEBGL_lose_context')?.loseContext(); return true; } catch { return false; } })();
const trazer = () => cena || (cena = import('./cena.js'));

function contar() {
  const n = achadas.size, b = $('#achadas'); if (!n) { b.textContent = ''; return; }
  b.textContent = n >= 8 ? L({ pt: 'Encontraste as oito!', en: 'You found all eight!' }) : achadas.has('vitralim') || n < 7 ? L({ pt: `Encontraste ${n} de 8.`, en: `Found ${n} of 8.` }) : L({ pt: 'Falta uma, que só sai à noite.', en: 'One left. It only comes out at night.' });
}
let naEtiqueta = null, tempo = 0;
function etiqueta(id) {
  const b = bicho(id); naEtiqueta = b; eti.dataset.tipo = b.tipo; eti.children[0].textContent = b.nome; eti.children[1].textContent = nomeTipo(b); eti.children[2].textContent = L(b); eti.hidden = false;
  clearTimeout(tempo); tempo = setTimeout(semEtiqueta, 6500);
}
function semEtiqueta() { eti.hidden = true; naEtiqueta = null; ilha && ilha.esquecer(); }
outraLingua.push(() => { contar(); if (naEtiqueta) etiqueta(naEtiqueta.id); });

function mudarHora(h) {
  hora = h; inicio.dataset.hora = h; $$('.horas button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.hora === h)));
  $('meta[name=theme-color]').content = { dia: '#4fb3ef', tarde: '#6b86d6', noite: '#0d1a4a' }[h]; ilha && ilha.hora(h);
}
$$('.horas button').forEach(b => b.addEventListener('click', () => mudarHora(b.dataset.hora)));
function pausar(p) { parado = p; $('#parar').setAttribute('aria-pressed', String(p)); ilha && ilha.pausar(p); mostra && mostra.pausar(p); }
$('#parar').addEventListener('click', () => pausar(!parado)); poucoMov.addEventListener('change', e => pausar(e.matches));

async function ligarIlha() {
  const { criarIlha } = await trazer(), tela = $('#ilha');
  ilha = await criarIlha(tela, {
    quieto: parado, zona: inicio,
    aoTocar(id) { achadas.add(id); etiqueta(id); contar(); $('#voz').textContent = `${bicho(id).nome}. ${nomeTipo(bicho(id))}. ${L(bicho(id))}`; },
    aoFarol() { mudarHora(hora === 'noite' ? 'dia' : 'noite'); },
    aoLargar: semEtiqueta,
    aoSeguir(x, y) { const m = eti.offsetWidth / 2 + 12, w = inicio.clientWidth; eti.style.transform = `translate(${Math.min(w - m, Math.max(m, x))}px, ${Math.max(eti.offsetHeight + 84, y)}px) translate(-50%, -100%)`; }
  });
  ilha.hora(hora); $('#mandos').hidden = false; $('#parar').setAttribute('aria-pressed', String(parado));
  requestAnimationFrame(() => requestAnimationFrame(() => { tela.classList.add('pronta'); inicio.classList.add('viva'); }));
  let n = -1;
  tela.addEventListener('keydown', e => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (d) { e.preventDefault(); ilha.rodar(d[0], d[1]); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const v = ilha.visiveis(); n = (n + 1) % v.length; ilha.tocarNome(v[n]); }
    else if (e.key === 'Escape') semEtiqueta();
  });
  await ilha.resto;
}
async function ligarMostra() {
  const { criarMostra } = await trazer(), tela = $('#palco');
  mostra = await criarMostra(tela, { quieto: parado });
  let pedido; do { pedido = escolhida; await mostra.mostrar(pedido); } while (pedido !== escolhida);
  tela.classList.add('pronta');
  tela.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); mostra.rodar(e.key === 'ArrowLeft' ? -1 : 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mostra.saudar(); }
  });
}
lingua(raiz.lang); ecra(false);
if (temWebGL) {
  const falha = e => { console.warn('Faunora 3D:', e && e.message); };
  ligarIlha().catch(falha);
  const o = new IntersectionObserver(x => { if (x.some(k => k.isIntersecting)) { o.disconnect(); ligarMostra().catch(falha); } }, { rootMargin: '500px' }); o.observe($('#criaturas'));
} else raiz.classList.add('sem-3d');
