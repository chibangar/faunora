const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const raiz = document.documentElement, D = window.FAUNORA;
const pt = () => raiz.lang.startsWith('pt'), L = o => o[pt() ? 'pt' : 'en'];

/* ---------- Dados do jogo ---------- */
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
const TITULO = { pt: 'Faunora: oito ilhas, 171 criaturas originais', en: 'Faunora: eight islands, 171 original creatures' };
const RESUMO = { pt: 'Apanha o barco para oito ilhas, faz amizade com 171 criaturas originais e vence 14 ginásios. Versão de teste grátis para Windows.', en: 'Take the boat to eight islands, befriend 171 original creatures and beat 14 gyms. Free test version for Windows.' };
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
  lingua(pt() ? 'en' : 'pt-PT'); try { localStorage.setItem('faunora-lingua', pt() ? 'pt' : 'en'); } catch {}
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
new IntersectionObserver(x => $('#barra').classList.toggle('cheia', !x[0].isIntersecting), { rootMargin: '-76px 0px 0px 0px', threshold: 0 }).observe($('#entrada'));

/* ---------- Música do jogo ----------
   Os navegadores só deixam tocar som depois de a pessoa carregar na página: começa no primeiro clique. */
const musica = $('#musica'), som = $('#som'), VOLUME = 0.32;
let querSom = true, subida = 0;
try { querSom = localStorage.getItem('faunora-som') !== 'nao'; } catch {}
const mostrarSom = () => som.setAttribute('aria-pressed', String(!musica.paused));
function tocarMusica() {
  if (!querSom || document.hidden || !video.paused || !musica.paused) return;
  musica.volume = 0;
  musica.play().then(() => {
    if (!querSom || document.hidden || !video.paused) return musica.pause();
    clearInterval(subida);
    subida = setInterval(() => { musica.volume = Math.min(VOLUME, musica.volume + 0.02); if (musica.volume >= VOLUME) clearInterval(subida); }, 90);
  }).catch(() => {});
}
som.addEventListener('click', () => {
  querSom = musica.paused;
  try { localStorage.setItem('faunora-som', querSom ? 'sim' : 'nao'); } catch {}
  if (querSom) { video.pause(); tocarMusica(); } else musica.pause();
});
musica.addEventListener('play', mostrarSom); musica.addEventListener('pause', mostrarSom);
function primeiroGesto(e) {
  if (e.target.closest && e.target.closest('#som, #tocar, #video')) return;
  tocarMusica();
}
document.addEventListener('click', primeiroGesto); document.addEventListener('keydown', primeiroGesto);
musica.addEventListener('playing', () => { document.removeEventListener('click', primeiroGesto); document.removeEventListener('keydown', primeiroGesto); }, { once: true });
let antesDoTrailer = false;
video.addEventListener('play', () => { antesDoTrailer = !musica.paused || antesDoTrailer; musica.pause(); });
for (const ev of ['pause', 'ended']) video.addEventListener(ev, () => { if (antesDoTrailer && !video.seeking) { antesDoTrailer = false; tocarMusica(); } });
let antesDeSair = false;
document.addEventListener('visibilitychange', () => { if (document.hidden) { antesDeSair = !musica.paused; musica.pause(); } else if (antesDeSair) tocarMusica(); });
tocarMusica();

/* ---------- Mapa das ilhas ---------- */
const SITIOS = [
  { id: 'aldeia', x: 50, y: 63, n: { pt: 'Vila da Aurora', en: 'Aurora Village' }, t: { pt: 'É aqui que tudo começa: a fonte, a feira e a tua primeira criatura.', en: 'Where it all begins: the fountain, the market and your first creature.' } },
  { id: 'luzeiro', x: 49, y: 90, n: { pt: 'Luzeiro', en: 'Luzeiro' }, t: { pt: 'A cidade do farol. Há mais de cem anos que a luz nunca falhava, até ontem.', en: 'The lighthouse city. For over a hundred years its light never failed, until yesterday.' } },
  { id: 'lilas', x: 85, y: 53, n: { pt: 'Floresta Lilás', en: 'Lilac Forest' }, t: { pt: 'Copas cor-de-rosa até ao mar e um labirinto de sebes para te perderes.', en: 'Pink treetops down to the sea, and a hedge maze to get lost in.' } },
  { id: 'pantano', x: 83, y: 84, n: { pt: 'Pântano das Luzes', en: 'Marsh of Lights' }, t: { pt: 'Água parada, uma torre assombrada e um casarão onde ninguém mora.', en: 'Still water, a haunted tower and a manor where nobody lives.' } },
  { id: 'coral', x: 20, y: 86, n: { pt: 'Costa Coral', en: 'Coral Coast' }, t: { pt: 'Palmeiras, casas azuis e o passadiço onde se pesca.', en: 'Palm trees, blue houses and the pier where people fish.' } },
  { id: 'vermelha', x: 11, y: 60, n: { pt: 'Serra Vermelha', en: 'Red Ridge' }, t: { pt: 'Terra encarnada, rochedos altos e o Caminho dos Campeões.', en: 'Red earth, tall crags and the Trail of Champions.' } },
  { id: 'dunas', x: 14, y: 33, n: { pt: 'Dunas Douradas', en: 'Golden Dunes' }, t: { pt: 'Areia, cactos e um oásis escondido para quem procurar bem.', en: 'Sand, cacti and a hidden oasis for those who look carefully.' } },
  { id: 'vulcao', x: 17, y: 15, n: { pt: 'Terras de Cinza', en: 'Ash Lands' }, t: { pt: 'Um vulcão adormecido, árvores secas e telhados cor de brasa.', en: 'A sleeping volcano, bare trees and ember-red roofs.' } },
  { id: 'neve', x: 48, y: 13, n: { pt: 'Terras Brancas', en: 'White Lands' }, t: { pt: 'Neve, pinheiros gelados, um farol e uma central abandonada.', en: 'Snow, frozen pines, a lighthouse and an abandoned power station.' } },
  { id: 'planalto', x: 79, y: 24, n: { pt: 'Planalto dos Ventos', en: 'Windy Plateau' }, t: { pt: 'Moinhos, relva alta e a Grande Árvore.', en: 'Windmills, tall grass and the Great Tree.' } }
];
let sitio = SITIOS[2];
for (const s of SITIOS) { const k = document.createElement('button'); k.type = 'button'; k.dataset.id = s.id; k.className = 'x' + s.id; k.append(document.createElement('span')); k.addEventListener('click', () => ver(s)); $('#carta').append(k); }
function ver(s) {
  sitio = s; $('#p-img').src = 'img/' + s.id + '.webp'; $('#p-nome').textContent = L(s.n); $('#p-texto').textContent = L(s.t);
  $$('#carta button').forEach((k, i) => { k.firstChild.textContent = L(SITIOS[i].n); k.setAttribute('aria-pressed', String(SITIOS[i] === s)); });
}
ver(sitio); outraLingua.push(() => ver(sitio));

/* ---------- Descarga ---------- */
function partes() {
  $('#partes').replaceChildren(...D.partes.map((p, i) => { const a = document.createElement('a'); a.className = 'botao'; a.href = p.url; a.rel = 'noopener'; const s = document.createElement('small'); s.textContent = p.gb.toLocaleString(raiz.lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '\u00a0GB'; a.append(L({ pt: 'Parte ', en: 'Part ' }) + (i + 1), s); return a; }));
}
partes(); outraLingua.push(partes);

/* ---------- Vídeo da entrada e criaturas em 3D ---------- */
const poucoMov = matchMedia('(prefers-reduced-motion: reduce)'), fundo = $('#fundo');
let parado = poucoMov.matches;
function pausar(p) { parado = p; $('#parar').setAttribute('aria-pressed', String(p)); if (p) fundo.pause(); else fundo.play().catch(() => {}); mostra && mostra.pausar(p); }
$('#parar').addEventListener('click', () => pausar(!parado)); poucoMov.addEventListener('change', e => pausar(e.matches));
new IntersectionObserver(x => { if (!parado) x[0].isIntersecting ? fundo.play().catch(() => {}) : fundo.pause(); }).observe(fundo);
const temWebGL = (() => { try { const c = document.createElement('canvas'), g = c.getContext('webgl2'); if (!g) return false; g.getExtension('WEBGL_lose_context')?.loseContext(); return true; } catch { return false; } })();
async function ligarMostra() {
  const { criarMostra } = await import('./cena.js'), tela = $('#palco');
  mostra = await criarMostra(tela, { quieto: parado });
  let pedido; do { pedido = escolhida; await mostra.mostrar(pedido); } while (pedido !== escolhida);
  tela.classList.add('pronta');
  tela.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); mostra.rodar(e.key === 'ArrowLeft' ? -1 : 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mostra.saudar(); }
  });
}
lingua(raiz.lang); ecra(false);
pausar(parado);
if (temWebGL) {
  const o = new IntersectionObserver(x => { if (x.some(k => k.isIntersecting)) { o.disconnect(); ligarMostra().catch(e => console.warn('Faunora 3D:', e && e.message)); } }, { rootMargin: '500px' }); o.observe($('#criaturas'));
} else raiz.classList.add('sem-3d');
