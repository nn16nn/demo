import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';
import Lenis from './vendor/lenis.mjs';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), cl = x => clamp(x, 0, 1), sm = x => x * x * (3 - 2 * x);
const ease = k => 1 - Math.pow(1 - k, 3);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOB = innerWidth < 860;
const WA = '77066979772';
let LANG = 'ru'; try { LANG = localStorage.getItem('tor-lang') || 'ru'; } catch (e) {}
const T = (ru, kk) => LANG === 'kk' ? kk : ru;
const U = (id, w) => id.startsWith('img/') ? id : `https://images.unsplash.com/photo-${id}?w=${w}&q=70&fm=jpg&fit=crop`;

/* ---------- data ---------- */
const CARE = [
  { id: '1748551204316-3b1106b827f3', n: ['Кухни', 'Ас үй жиһазы'], c: ['хит', 'хит'], d: ['Прямые, угловые, П-образные', 'Тура, бұрыштық, П-тәрізді'], p: 85000, from: 1, u: [' /пог. м', ' /қума м'],
    t: ['Проектируем под ваши размеры и технику. Фасады — ЛДСП, МДФ, эмаль или шпон, фурнитура Blum.', 'Өлшеміңіз бен техникаңызға қарай жобалаймыз. Фасад — ЛДСП, МДФ, эмаль не шпон, Blum фурнитурасы.'],
    l: [['ЛДСП Egger', 'ЛДСП Egger', 'от 85 000 ₸|85 000 ₸ бастап'], ['МДФ эмаль', 'МДФ эмаль', 'от 160 000 ₸|160 000 ₸ бастап'], ['Срок', 'Мерзімі', '14–21 дн.|14–21 күн']] },
  { id: 'img/wardrobe.jpg', n: ['Шкафы-купе', 'Купе шкафтар'], c: ['спальня', 'жатын бөлме'], d: ['Зеркало, стекло, ЛДСП', 'Айна, шыны, ЛДСП'], p: 180000, from: 1, u: ['', ''],
    t: ['Раздвижные двери на алюминиевом профиле, внутри — штанги, полки и ящики там, где вам удобно.', 'Алюминий профильдегі сырғымалы есік, ішінде — ілгіш, сөре, тартпа ыңғайлы жерде.'],
    l: [['Шкаф 2 м, 2 двери', 'Шкаф 2 м, 2 есік', 'от 180 000 ₸|180 000 ₸ бастап'], ['Зеркальная дверь', 'Айна есік', '+25 000 ₸'], ['Гарантия', 'Кепілдік', '2 года|2 жыл']] },
  { id: 'img/walkin.jpg', n: ['Гардеробные', 'Киім бөлмесі'], c: ['система', 'жүйе'], d: ['С подсветкой', 'Жарығымен'], p: 300000, from: 1, u: ['', ''],
    t: ['Открытые системы с подсветкой: каждой вещи своё место. Считаем по метрам стен.', 'Жарығы бар ашық жүйе: әр затқа өз орны. Қабырғаның метрімен есептейміз.'],
    l: [['Гардеробная 3 м', 'Киім бөлмесі 3 м', 'от 300 000 ₸|300 000 ₸ бастап'], ['LED-подсветка', 'LED жарық', '+30 000 ₸'], ['Монтаж', 'Орнату', '1 день|1 күн']] },
  { id: '1766245456954-4822cabf63ff', n: ['Прихожие', 'Дәліз жиһазы'], c: ['дом', 'үй'], d: ['Шкаф, банкетка, зеркало', 'Шкаф, отырғыш, айна'], p: 150000, from: 1, u: ['', ''],
    t: ['Собираем прихожую под нишу: верхняя одежда, обувь, зеркало и место, где присесть.', 'Дәлізді қуысқа қарай жинаймыз: сырт киім, аяқ киім, айна және отыратын орын.'],
    l: [['Прихожая 1,5 м', 'Дәліз 1,5 м', 'от 150 000 ₸|150 000 ₸ бастап'], ['Обувница', 'Аяқ киім сөресі', '+35 000 ₸'], ['Срок', 'Мерзімі', '14 дн.|14 күн']] },
  { id: '1757344454333-cc666252e596', n: ['Спальни', 'Жатын бөлме'], c: ['комплект', 'жиынтық'], d: ['Кровать, тумбы, комод', 'Төсек, тумба, комод'], p: 260000, from: 1, u: ['', ''],
    t: ['Кровать с подъёмным механизмом, тумбы и комод в одном цвете и материале.', 'Көтергіші бар төсек, тумба мен комод — бір түсте, бір материалдан.'],
    l: [['Кровать 160×200', 'Төсек 160×200', 'от 140 000 ₸|140 000 ₸ бастап'], ['Тумбы, 2 шт', 'Тумба, 2 дана', '40 000 ₸'], ['Комод', 'Комод', 'от 80 000 ₸|80 000 ₸ бастап']] },
  { id: '1779031242509-af360178ebb3', n: ['Своё производство', 'Өз цехымыз'], c: ['цех', 'цех'], d: ['Раскрой, кромка, сборка', 'Пішу, жиектеу, жинау'], p: 0, from: 0, u: ['', ''],
    t: ['Режем и кромим на своём оборудовании, поэтому держим сроки и не переплачиваем посредникам.', 'Өз жабдығымызда пішіп, жиектейміз — сондықтан мерзімді ұстаймыз, делдалға артық төлемейміз.'],
    l: [['Замер', 'Өлшеу', '0 ₸'], ['3D-проект', '3D жоба', '0 ₸'], ['Доставка по городу', 'Қала ішінде жеткізу', '0 ₸']] },
];
const RING = ['1622372738946-62e02505feb3', '1788910209057-45a91c34e9f2', '1781249144237-1946dd3e0389', '1748551204307-8f4ef4a51a7e', '1785395407788-71b829c98bb4', '1678555815116-52c1b10517f5', '1779031242528-da09f3af18c7', '1769430838012-8e1270d41f46', '1731275912929-a1ecd4191555', '1792270219156-9327e8175161', '1750420556288-d0e32a6f517b', '1600684388091-627109f3cd60'];
const fmt = n => Math.round(n).toLocaleString('ru-RU').replace(/ |,/g, ' ') + ' ₸';
const price = c => !c.p ? T('замер 0 ₸', 'өлшеу 0 ₸') : (c.from ? T('от ' + fmt(c.p), fmt(c.p) + ' бастап') : fmt(c.p)) + T(c.u[0], c.u[1]);
const pick = s => s.includes('|') ? T(...s.split('|')) : s;

/* ---------- split headings ---------- */
const I18N = $$('[data-kk]'); I18N.forEach(e => { e.dataset.ru = e.innerHTML; });
function splitAll() { $$('[data-split]').forEach(el => {
  let i = 0;
  const walk = n => [...n.childNodes].forEach(c => {
    if (c.nodeType === 3) {
      const f = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(t => {
        if (!t) return;
        if (/^\s+$/.test(t)) { f.append(' '); return; }
        const w = document.createElement('span'); w.className = 'w';
        const x = document.createElement('i'); x.style.setProperty('--i', i++); x.textContent = t;
        w.append(x); f.append(w);
      });
      c.replaceWith(f);
    } else walk(c);
  });
  walk(el);
}); }
/* ---------- render DOM ---------- */
let rendered = false;
function render() {
  $('#tilts').innerHTML = CARE.map((c, k) => `<article class="tc rv${rendered ? ' in' : ''}" data-k="${k}" tabindex="0" role="button" aria-label="${T(c.n[0], c.n[1])}"><div class="face"><img loading="lazy" src="${U(c.id, MOB ? 520 : 700)}" alt=""><div class="grad"></div><div class="shine"></div></div><span class="cat">${T(c.c[0], c.c[1])}</span><div class="info"><div><b>${T(c.n[0], c.n[1])}</b><small>${T(c.d[0], c.d[1])}</small></div><span class="price">${price(c)}</span></div></article>`).join('');
  if (!rendered) $('#ring').innerHTML = RING.map((id, k) => `<div style="--k:${k}"><img loading="lazy" src="${U(id, 320)}" alt=""></div>`).join('');
  $$('.wa').forEach(a => a.href = `https://wa.me/${WA}?text=${encodeURIComponent(T('Здравствуйте! TÖR (3D демо): хочу бесплатный замер.', 'Сәлеметсіз бе! TÖR (3D демо): тегін өлшеуге жазылғым келеді.'))}`);
  $('#dX').setAttribute('aria-label', T('Закрыть', 'Жабу'));
  if (curK >= 0) fillDlg(curK);
  rendered = true;
}
/* ---------- dialog ---------- */
let curK = -1;
const dlg = $('#dlg');
function fillDlg(k) {
  const c = CARE[k];
  $('#dT').textContent = T(c.n[0], c.n[1]); $('#dP').textContent = T(c.t[0], c.t[1]);
  $('#dL').innerHTML = c.l.map(r => `<li><span>${T(r[0], r[1])}</span><b>${pick(r[2])}</b></li>`).join('');
  $('#dPr').textContent = price(c);
  const w = $('#dW'); w.textContent = T('Хочу замер', 'Өлшеуге жазылу');
  w.href = `https://wa.me/${WA}?text=${encodeURIComponent(T('Здравствуйте! TÖR (3D демо): интересует ', 'Сәлеметсіз бе! TÖR (3D демо): қызықтырады — ') + T(c.n[0], c.n[1]).toLowerCase() + '.')}`;
}
let lastFocus = null;
function openDlg(k) {
  curK = k; const im = $('#dI'); im.style.opacity = 0; im.removeAttribute('src');
  fillDlg(k);
  im.onload = () => { im.style.opacity = 1; }; im.src = U(CARE[k].id, 900);
  lastFocus = document.activeElement; dlg.classList.add('on'); $('#dX').focus();
}
function closeDlg() { dlg.classList.remove('on'); curK = -1; if (lastFocus) lastFocus.focus(); }
$('#dX').onclick = closeDlg; dlg.addEventListener('click', e => { if (e.target === dlg) closeDlg(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && dlg.classList.contains('on')) closeDlg(); });
function bindCards() { $$('.tc').forEach(c => {
  c.onclick = () => openDlg(+c.dataset.k); c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDlg(+c.dataset.k); } };
  if (MOB) return;
  c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.classList.add('live');
    c.style.setProperty('--ry', ((x - .5) * 18).toFixed(2) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * 14).toFixed(2) + 'deg');
    c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
  });
  c.addEventListener('pointerleave', () => { c.classList.remove('live'); c.style.setProperty('--ry', '0deg'); c.style.setProperty('--rx', '0deg'); });
  io.observe(c);
}); }
/* ---------- reveal + counters ---------- */
const io = new IntersectionObserver(es => es.forEach(x => {
  if (!x.isIntersecting) return; x.target.classList.add('in'); io.unobserve(x.target);
  x.target.querySelectorAll('[data-count]').forEach(c => { const n = +c.dataset.count; if (RM || !n) { c.textContent = n; return; } const s = performance.now(); const f = t => { const k = cl((t - s) / 1400); c.textContent = Math.round(n * ease(k)); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); });
}), { threshold: .15 });
/* ---------- language ---------- */
function setLang(l) {
  LANG = l; document.documentElement.lang = l === 'kk' ? 'kk' : 'ru';
  try { localStorage.setItem('tor-lang', l); } catch (e) {}
  I18N.forEach(e => { e.innerHTML = l === 'kk' ? e.dataset.kk : e.dataset.ru; });
  splitAll(); render(); bindCards();
  $$('.lsw button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
  $$('.rv').forEach(el => { if (!el.classList.contains('in')) io.observe(el); });
  if (window.__torCfg) window.__torCfg();
}
$$('.lsw button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.l)));
setLang(LANG);

/* ---------- preloader ---------- */
let opened = false;
function setP(p) { $('#num').textContent = String(p).padStart(3, '0'); $('#plogo').style.setProperty('--p', p); }
function reveal() { if (opened) return; opened = true; setP(100); $('#pre').classList.add('out'); if (!window.__introHold) document.body.classList.remove('lock'); setTimeout(() => { $('#pre').style.display = 'none'; }, 1500); }
const preStart = performance.now();
let ready = false;
(function tickPre() { if (opened) return; const k = cl((performance.now() - preStart) / 1500); const p = Math.round((ready ? 1 : .9) * ease(k) * 100); setP(p); if (ready && k >= 1) setTimeout(reveal, 250); else requestAnimationFrame(tickPre); })();
setTimeout(() => { ready = true; }, 6000);

/* ---------- scroll ---------- */
const story = $('#story'), beats = $$('.beat'), bars = $$('.prog b'), nav = $('#nav'), hint = $('#hint'), canvas = $('#gl');
const NB = beats.length - 1;
function storyP() { const r = story.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight), 0, 1); }
let lastBeat = 0, target = 0, active = true, cfgK = 0;
function onScroll() {
  const p = storyP(); target = p * NB;
  const b = Math.min(NB, Math.floor(target + .5));
  if (b !== lastBeat) { beats.forEach((el, i) => el.classList.toggle('on', i === b)); lastBeat = b; }
  bars.forEach((el, i) => el.style.setProperty('--f', cl(target - i + 1)));
  nav.classList.toggle('s', scrollY > 30);
  hint.style.opacity = p > .02 ? 0 : 1;
  const r = story.getBoundingClientRect();
  const out = cl((innerHeight - r.bottom) / innerHeight);
  const cfgEl = $('#config'); cfgK = 0;
  if (cfgEl) { const q = cfgEl.getBoundingClientRect(); cfgK = cl(Math.min(innerHeight - q.top, q.bottom) / (innerHeight * .55)); }
  const vis = Math.max(1 - out, cfgK);
  canvas.style.opacity = vis; $('#veil').style.opacity = 1 - out;
  active = vis > 0;
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();


/* smooth scroll */
if (!RM) { try { new Lenis({ autoRaf: true, lerp: .09, smoothWheel: true }); } catch (e) {} }
/* before / after */
{ const ba = $('#ba'); if (ba) { const inp = ba.querySelector('input'); const set = v => ba.style.setProperty('--x', v + '%'); inp.addEventListener('input', () => set(inp.value)); set(50); } }
/* ---------- three ---------- */
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
catch (e) { $('#fallback').style.display = 'block'; canvas.style.display = 'none'; ready = true; }
if (renderer) {
renderer.setPixelRatio(Math.min(devicePixelRatio, MOB ? 1.6 : 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const BG = 0x22362f;
const scene = new THREE.Scene();
scene.background = new THREE.Color(BG);
scene.fog = new THREE.Fog(BG, 8, 19);
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = .55;
const cam = new THREE.PerspectiveCamera(MOB ? 44 : 32, 1, .05, 80);
const hemi = new THREE.HemisphereLight(0xf5f5ed, 0x2c443b, .5); scene.add(hemi);
const key = new THREE.DirectionalLight(0xfff1dc, 2.3); key.position.set(-3.5, 6, 5); key.castShadow = true;
key.shadow.mapSize.set(MOB ? 1024 : 2048, MOB ? 1024 : 2048); Object.assign(key.shadow.camera, { left: -5, right: 6, top: 5, bottom: -3, near: 1, far: 20 });
key.shadow.bias = -.0004; key.shadow.normalBias = .02; scene.add(key);
const rim = new THREE.DirectionalLight(0x849e93, 1.6); rim.position.set(5, 3, -3); scene.add(rim);
/* ---- procedural textures ---- */
function woodTex(base, dark, planks, w = 1024, h = 1024) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  x.fillStyle = base; x.fillRect(0, 0, w, h);
  const ph = h / planks;
  for (let p = 0; p < planks; p++) {
    const y0 = p * ph, sh = (Math.random() - .5) * 18;
    x.fillStyle = `rgba(${sh > 0 ? '255,240,220' : '60,35,10'},${Math.abs(sh) / 140})`; x.fillRect(0, y0, w, ph);
    for (let k = 0; k < 26; k++) { x.strokeStyle = `rgba(${dark},${.05 + Math.random() * .12})`; x.lineWidth = .6 + Math.random() * 1.6; x.beginPath(); const yy = y0 + Math.random() * ph; x.moveTo(0, yy); for (let s = 0; s <= w; s += 32) x.lineTo(s, yy + Math.sin(s * .01 + k) * (2 + Math.random() * 2)); x.stroke(); }
    x.fillStyle = `rgba(${dark},.35)`; x.fillRect(0, y0, w, 1.5);
    const cut = Math.random() * w; x.fillRect(cut, y0, 1.5, ph);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
const floorTex = woodTex('#9c7a4e', '50,30,12', 12); floorTex.repeat.set(5, 5);
const topTex = woodTex('#9a6a2e', '45,25,8', 3, 1024, 256);
/* ---- materials ---- */
const FACADES = [
  { c: 0x849e93, n: ['Шалфей', 'Шалфей'] }, { c: 0x3b5b4e, n: ['Хвоя', 'Қылқан'] }, { c: 0xece7d8, n: ['Слоновая кость', 'Піл сүйегі'] },
  { c: 0x3a3d3f, n: ['Графит', 'Графит'] }, { c: 0xb85c28, n: ['Терракота', 'Терракота'] },
];
const M = {
  carcass: new THREE.MeshStandardMaterial({ color: 0xece7d8, roughness: .7 }),
  back: new THREE.MeshStandardMaterial({ color: 0xd9d3c2, roughness: .9 }),
  facade: new THREE.MeshPhysicalMaterial({ color: FACADES[0].c, roughness: .55, clearcoat: .25, clearcoatRoughness: .5 }),
  handle: new THREE.MeshStandardMaterial({ color: 0x2a2c2d, metalness: .85, roughness: .35 }),
  top: new THREE.MeshStandardMaterial({ map: topTex, roughness: .45 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc9cdd0, metalness: 1, roughness: .25 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0x111314, roughness: .08, clearcoat: 1 }),
  wall: new THREE.MeshStandardMaterial({ color: 0x34503f, roughness: .9 }),
  floor: new THREE.MeshStandardMaterial({ map: floorTex, roughness: .6 }),
  plinth: new THREE.MeshStandardMaterial({ color: 0x1f2a26, roughness: .6 }),
  mirror: new THREE.MeshStandardMaterial({ color: 0xb9c4c2, metalness: 1, roughness: .06 }),
  cloth: [0xb85c28, 0xf5f5ed, 0x3b5b4e, 0x6e7036, 0x4b6396].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: .95 })),
};
const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), M.floor); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
const world = new THREE.Group(); scene.add(world);
const wall = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.7, .08), M.wall); wall.position.set(.55, 1.35, -.33); wall.receiveShadow = true; world.add(wall);
/* ---- panels with explode data ---- */
let panels = [];
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const RB = new Map();
function geoFor(w, h, d, round) {
  const k = `${w.toFixed(4)}|${h.toFixed(4)}|${d.toFixed(4)}|${round ? 1 : 0}`;
  if (!RB.has(k)) RB.set(k, round ? new RoundedBoxGeometry(w, h, d, 2, Math.min(.004, Math.min(w, h, d) / 2.2)) : new THREE.BoxGeometry(w, h, d));
  return RB.get(k);
}
function box(parent, w, h, d, x, y, z, mat, center, exK = 1, round = false) {
  const m = new THREE.Mesh(geoFor(w, h, d, round), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m);
  if (center) {
    const dir = new THREE.Vector3(x - center.x, y - center.y, z - center.z); if (dir.lengthSq() < 1e-4) dir.set(0, 0, 1);
    dir.normalize(); dir.y += .25; dir.z += .5;
    m.userData.home = m.position.clone(); m.userData.dir = dir.multiplyScalar((.35 + rnd() * .35) * exK);
    m.userData.rot = new THREE.Vector3((rnd() - .5) * .6, (rnd() - .5) * .8, (rnd() - .5) * .6);
    panels.push(m);
  }
  return m;
}
const T18 = .018, BH = .72, BD = .56, BY = .1, MW = .6;
const UY = 1.42, UH = .72, UD = .32, UZ = -BD / 2 + UD / 2;
let doors = [], drawers = [], uppersDoors = [];
/* extra materials for the configurator */
function stoneTex() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256; const x = c.getContext('2d');
  x.fillStyle = '#e9e7e1'; x.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 3000; i++) { x.fillStyle = `rgba(120,120,115,${Math.random() * .06})`; x.fillRect(Math.random() * 1024, Math.random() * 256, 2, 2); }
  for (let v = 0; v < 6; v++) { x.strokeStyle = `rgba(140,138,130,${.15 + Math.random() * .2})`; x.lineWidth = .8 + Math.random() * 1.5; x.beginPath(); let px = Math.random() * 1024, py = 0; x.moveTo(px, py); while (py < 256) { px += (Math.random() - .5) * 60; py += 12 + Math.random() * 20; x.lineTo(px, py); } x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
M.stone = new THREE.MeshPhysicalMaterial({ map: stoneTex(), roughness: .25, clearcoat: .6, clearcoatRoughness: .2 });
M.blackTop = new THREE.MeshStandardMaterial({ color: 0x1c1e1f, roughness: .55 });
M.brass = new THREE.MeshStandardMaterial({ color: 0xc9a46a, metalness: 1, roughness: .28 });
M.gola = new THREE.MeshStandardMaterial({ color: 0x8c9295, metalness: .9, roughness: .35 });
M.led = new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0 });
const TOPS = { oak: M.top, stone: M.stone, black: M.blackTop };
const kit = new THREE.Group(); world.add(kit);
const ward = new THREE.Group(); world.add(ward);
const dim = new THREE.Group(); world.add(dim);
const dimM = new THREE.LineBasicMaterial({ color: 0xf5f5ed, transparent: true, opacity: 0 });
let dimSprites = [];
const slideA = new THREE.Group(), slideB = new THREE.Group();
const wLight = new THREE.PointLight(0xffd9a0, 0, 2.2);
const pendants = [];
const CFG = { n: 5, up: 1, top: 'oak', handle: 'bar', fac: 0 };
function clearGroup(g) { while (g.children.length) g.remove(g.children[0]); }
function handleFor(parent, x, y, z, vertical, C) {
  if (CFG.handle === 'gola') return;
  const mat = CFG.handle === 'brass' ? M.brass : M.handle;
  if (vertical) box(parent, .012, .14, .02, x, y, z, mat, C); else box(parent, .14, .012, .02, x, y, z, mat, C);
}
function baseModule(x0, kind) {
  const C = new THREE.Vector3(x0 + MW / 2, BY + BH / 2, 0);
  box(kit, T18, BH, BD, x0 + T18 / 2, BY + BH / 2, 0, M.carcass, C);
  box(kit, T18, BH, BD, x0 + MW - T18 / 2, BY + BH / 2, 0, M.carcass, C);
  box(kit, MW - 2 * T18, T18, BD, x0 + MW / 2, BY + T18 / 2, 0, M.carcass, C);
  box(kit, MW - 2 * T18, T18, .1, x0 + MW / 2, BY + BH - T18 / 2, .22, M.carcass, C);
  box(kit, MW - 2 * T18, BH, .004, x0 + MW / 2, BY + BH / 2, -BD / 2 + .002, M.back, C);
  const fz = BD / 2 + .0095;
  if (kind === 'drawers') {
    const hs = [.16, .26, .28]; let y = BY + BH;
    hs.forEach((h, k) => {
      y -= h; const g = new THREE.Group(); kit.add(g);
      box(g, MW - .004, h - .004, .019, x0 + MW / 2, y + h / 2, fz, M.facade, C, 1, true);
      box(g, MW - .08, h - .06, .45, x0 + MW / 2, y + h / 2 - .01, fz - .24, M.carcass);
      handleFor(g, x0 + MW / 2, y + h - .045, fz + .02, false, C);
      g.userData.k = k; drawers.push(g);
    });
  } else {
    box(kit, MW - 2 * T18 - .004, T18, BD - .05, x0 + MW / 2, BY + BH / 2, -.02, M.carcass, C);
    const hinge = new THREE.Group(); hinge.position.set(x0 + .002, 0, fz); kit.add(hinge);
    box(hinge, MW - .004, BH - .004, .019, MW / 2 - .002, BY + BH / 2, 0, M.facade, C, 1, true);
    handleFor(hinge, MW - .05, BY + BH - .14, .02, true, C);
    doors.push(hinge);
  }
}
function label(txt) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128; const x = c.getContext('2d');
  x.fillStyle = 'rgba(44,68,59,.85)'; x.beginPath(); x.roundRect(6, 14, 500, 100, 50); x.fill();
  x.fillStyle = '#f5f5ed'; x.font = '800 60px M2,M1,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 256, 66);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, opacity: 0, depthTest: false })); s.scale.set(.56, .14, 1); s.renderOrder = 5; return s;
}
function dline(a, b, tick, txt, at) {
  const g = new THREE.BufferGeometry().setFromPoints([a, b, a.clone().add(tick), a.clone().sub(tick), b.clone().add(tick), b.clone().sub(tick)]);
  g.setIndex([0, 1, 2, 3, 4, 5]); dim.add(new THREE.LineSegments(g, dimM));
  const l = label(txt); l.position.copy(at); dim.add(l);
}
const mm = v => Math.round(v * 1000).toLocaleString('ru-RU').replace(/ |,/g, ' ') + ' мм';
let KW = 3, WX = 2.65;
function buildKitchen() {
  [kit, ward, dim].forEach(clearGroup); panels = []; doors = []; drawers = []; uppersDoors = []; seed = 7;
  const n = CFG.n, W = n * MW, X0 = -W / 2; KW = W;
  const kinds = []; for (let i = 0; i < n; i++) kinds.push(i === 1 || i === 2 ? 'drawers' : 'doors');
  kinds.forEach((k, i) => baseModule(X0 + i * MW, k));
  const cook = X0 + 2.5 * MW, sink = X0 + (n - .5) * MW;
  box(kit, W, BY, .02, 0, BY / 2, BD / 2 - .05, M.plinth);
  box(kit, W + .04, .038, .62, 0, BY + BH + .019, .02, TOPS[CFG.top], new THREE.Vector3(0, .5, 0), .6, true);
  box(kit, .58, .006, .5, cook, BY + BH + .041, .02, M.glass);
  box(kit, .5, .012, .42, sink, BY + BH + .035, .02, M.steel);
  { const pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, .32, 0), new THREE.Vector3(0, .36, .05), new THREE.Vector3(0, .3, .2)];
    const fau = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .012, 10), M.steel); fau.position.set(sink, BY + BH + .04, -.2); fau.castShadow = true; kit.add(fau); }
  if (CFG.handle === 'gola') { box(kit, W, .03, .02, 0, BY + BH - .02, BD / 2 + .005, M.gola); }
  if (CFG.up) {
    for (let i = 0; i < n; i++) {
      const x0 = X0 + i * MW, C = new THREE.Vector3(x0 + MW / 2, UY + UH / 2, UZ);
      if (i === 2) { box(kit, MW - .02, .5, UD, x0 + MW / 2, UY + .45, UZ, M.steel, C); continue; }
      box(kit, T18, UH, UD, x0 + T18 / 2, UY + UH / 2, UZ, M.carcass, C);
      box(kit, T18, UH, UD, x0 + MW - T18 / 2, UY + UH / 2, UZ, M.carcass, C);
      box(kit, MW - 2 * T18, T18, UD, x0 + MW / 2, UY + T18 / 2, UZ, M.carcass, C);
      box(kit, MW - 2 * T18, T18, UD, x0 + MW / 2, UY + UH - T18 / 2, UZ, M.carcass, C);
      box(kit, MW - 2 * T18, T18, UD - .03, x0 + MW / 2, UY + UH / 2, UZ - .01, M.carcass, C);
      const hinge = new THREE.Group(); hinge.position.set(x0 + .002, 0, UZ + UD / 2 + .0095); kit.add(hinge);
      box(hinge, MW - .004, UH - .004, .019, MW / 2 - .002, UY + UH / 2, 0, M.facade, C, 1, true);
      if (CFG.handle !== 'gola') handleFor(hinge, MW - .05, UY + .12, .02, true, C);
      uppersDoors.push(hinge);
    }
    box(kit, W - .04, .012, .02, 0, UY - .008, UZ + UD / 2 - .03, M.led);
  } else {
    box(kit, Math.min(1.2, W * .4), .03, .25, X0 + Math.min(1.2, W * .4) / 2 + .1, 1.55, -.15, M.top);
  }
  /* wardrobe */
  WX = W / 2 + 1.15; wardPivot.position.set(WX, 0, .33); ward.position.set(0, 0, -.31);
  const WW = 1.2, WH = 2.3, WD = .6, C = new THREE.Vector3(0, WH / 2, 0);
  box(ward, T18, WH, WD, -WW / 2 + T18 / 2, WH / 2, 0, M.carcass, C); box(ward, T18, WH, WD, WW / 2 - T18 / 2, WH / 2, 0, M.carcass, C);
  box(ward, WW, T18, WD, 0, WH - T18 / 2, 0, M.carcass, C); box(ward, WW, T18, WD, 0, .06, 0, M.carcass, C);
  box(ward, WW - .04, WH, .004, 0, WH / 2, -WD / 2 + .002, M.back, C);
  box(ward, T18, WH - .1, WD - .06, 0, WH / 2, -.02, M.carcass, C);
  for (const y of [1.85, 1.45, 1.05, .65]) box(ward, WW / 2 - .04, T18, WD - .08, WW / 4, y, -.03, M.carcass, C);
  box(ward, WW / 2 - .06, .02, .02, -WW / 4, 1.9, 0, M.steel);
  for (let k = 0; k < 7; k++) { const cl_ = box(ward, .05, .7 + rnd() * .25, .38, -WW / 2 + .08 + k * .075, 1.9 - .45 - rnd() * .1, 0, M.cloth[k % 5]); cl_.rotation.y = (rnd() - .5) * .3; }
  for (const y of [1.88, 1.48, 1.08]) for (let k = 0; k < 3; k++) box(ward, .14, .08 + rnd() * .06, .3, WW / 8 + k * .16, y + .06, -.04, M.cloth[(k + 2) % 5]);
  wLight.position.set(0, 2.0, .1); ward.add(wLight);
  clearGroup(slideA); clearGroup(slideB); ward.add(slideA, slideB);
  box(slideA, WW / 2 + .02, WH - .08, .02, -WW / 4 + .01, WH / 2, WD / 2 + .03, M.facade, null, 1, true);
  box(slideB, WW / 2 + .02, WH - .08, .02, WW / 4 - .01, WH / 2, WD / 2 + .055, M.mirror);
  box(ward, WW, .03, .07, 0, WH - .02, WD / 2 + .04, M.steel);
  /* wall + pendants */
  wall.scale.x = (W + 3.2) / 5.6; wall.position.x = (X0 + WX + WW / 2) / 2;
  pendants.forEach(p => world.remove(p)); pendants.length = 0;
  for (const x of [-W * .2, W * .2]) {
    const g = new THREE.Group(); g.position.set(x, 0, .45);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(.004, .004, .7), M.handle); cord.position.y = 2.65; g.add(cord);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(.16, .2, 32, 1, true), M.brass); shade.position.y = 2.22; shade.material.side = THREE.DoubleSide; g.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(.035, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffe2b0 })); bulb.position.y = 2.15; g.add(bulb);
    const pl = new THREE.PointLight(0xffcf8f, 0, 3.5, 1.6); pl.position.y = 2.1; g.add(pl); g.userData.pl = pl; g.userData.bulb = bulb;
    world.add(g); pendants.push(g);
  }
  /* dimension overlay */
  dline(new THREE.Vector3(X0, .02, .55), new THREE.Vector3(-X0, .02, .55), new THREE.Vector3(0, .06, 0), mm(W), new THREE.Vector3(0, .14, .6));
  dline(new THREE.Vector3(X0 - .16, 0, .3), new THREE.Vector3(X0 - .16, 2.14, .3), new THREE.Vector3(.06, 0, 0), '2 140 мм', new THREE.Vector3(X0 - .16, 1.07, .45));
  dline(new THREE.Vector3(-X0 + .12, .88, -.28), new THREE.Vector3(-X0 + .12, .88, .32), new THREE.Vector3(0, .06, 0), '600 мм', new THREE.Vector3(-X0 + .25, 1.0, .05));
  dline(new THREE.Vector3(WX - .6, 2.42, .4), new THREE.Vector3(WX + .6, 2.42, .4), new THREE.Vector3(0, .06, 0), '1 200 мм', new THREE.Vector3(WX, 2.56, .45));
  dimSprites = dim.children.filter(o => o.isSprite);
}
/* ================= FLOORPLAN INTRO (ink plan → origami fold → clay → materials) ================= */
const QS = new URLSearchParams(location.search);
let INTRO = !(RM || QS.has('skipIntro') || /^#k=/.test(location.hash));
let introT = 0, introSpeed = 1, introDone = !INTRO; window.__introHold = INTRO;
const INTRO_D = 6.6;
/* hinge pivots on real floor seams */
const kitPivot = new THREE.Group(); world.add(kitPivot); kitPivot.position.set(0, 0, .30); kitPivot.add(kit); kit.position.set(0, 0, -.30);
const wardPivot = new THREE.Group(); world.add(wardPivot); wardPivot.add(ward);
const wallPivot = new THREE.Group(); world.add(wallPivot); wallPivot.position.set(0, 0, -.37); wallPivot.add(wall); wall.position.z = .04;
function easeFold(u) { const c = cl(u); if (c <= 0) return 0; if (c >= 1) return 1; return clamp(1 - Math.pow(1 - c, 3.2) + Math.sin(c * Math.PI * 1.15) * Math.pow(1 - c, 2.2) * .045, 0, 1.015); }
function hinge(p, u, start) { if (u <= .001) { p.visible = false; return; } p.visible = true; p.rotation.x = start * (1 - easeFold(u)); }
/* clay + hatch + wavefront material patch */
const IU = { uClay: { value: INTRO ? 1 : 0 }, uWave: { value: INTRO ? -99 : 99 }, uGlow: { value: 0 }, uX0: { value: -3 } };
function patchIntro(m) {
  if (!m || m.userData.patched || !(m.isMeshStandardMaterial)) return; m.userData.patched = true;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, IU);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vIP;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvIP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vIP; uniform float uClay, uWave, uGlow, uX0;
float ih(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float inz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ih(i),ih(i+vec2(1,0)),f.x),mix(ih(i+vec2(0,1)),ih(i+vec2(1,1)),f.x),f.y);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float wv = (vIP.x - uX0) * .82 + vIP.z * .55 + vIP.y * .12 + (inz(vIP.xz * 3.1 + vIP.y) - .5) * .22;
float rev = 1.0 - smoothstep(uWave - .22, uWave + .02, wv);
float clayW = uClay * (1.0 - rev);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.925, .905, .855) * (.86 + .14 * clamp(vIP.y / 2.2, 0., 1.)), clayW);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .9, clayW);')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor *= 1.0 - clayW;')
      .replace('#include <dithering_fragment>', `#include <dithering_fragment>
{ float lum = dot(gl_FragColor.rgb, vec3(.299,.587,.114));
  float s1 = (gl_FragCoord.x + gl_FragCoord.y) / 6.5, s2 = (gl_FragCoord.x - gl_FragCoord.y) / 6.5;
  float w1 = fwidth(s1) * 1.2, w2 = fwidth(s2) * 1.2;
  float l1 = 1. - smoothstep(.06, .06 + w1, abs(fract(s1) - .5) - .38);
  float l2 = 1. - smoothstep(.06, .06 + w2, abs(fract(s2) - .5) - .38);
  float hatch = l1 * smoothstep(.62, .34, lum) + l2 * smoothstep(.40, .16, lum);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(.12,.15,.13), clamp(hatch, 0., 1.) * .5 * clayW);
  float bleed = exp(-pow((wv - uWave - .1) * 11., 2.)) * uGlow * uClay;
  float glow = exp(-pow((wv - uWave + .01) * 45., 2.)) * uGlow * uClay;
  gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(.09,.11,.1), bleed * .55);
  gl_FragColor.rgb += vec3(.85, .62, .3) * glow * .55; }`);
  };
  m.customProgramCacheKey = () => 'clayIntroV1';
}
/* 1:1 drafted floorplan canvas */
let plan = null, planMat = null, PX0 = -3, PSPAN = 8;
function drawPlan() {
  const n = CFG.n, W = n * MW, X0 = -W / 2, WXc = WX, cx = (X0 + WXc + .6) / 2;
  const POR = innerWidth < innerHeight, BW = POR ? 14 : 18, BH_ = POR ? 26 : 11, CX = cx, CZ = 1.2, SW = 2304, SH = Math.round(SW * BH_ / BW);
  const c = document.createElement('canvas'); c.width = SW; c.height = SH; const x = c.getContext('2d');
  const P = (wx, wz) => [((wx - CX) / BW + .5) * SW, ((wz - CZ) / BH_ + .5) * SH], S = m => m / BW * SW;
  x.fillStyle = '#ebe6d8'; x.fillRect(0, 0, SW, SH);
  for (let i = 0; i < 2600; i++) { x.strokeStyle = `rgba(${Math.random() < .5 ? '120,110,90' : '255,255,250'},${Math.random() * .08})`; x.lineWidth = .6; const a = Math.random() * SW, b = Math.random() * SH, r = Math.random() * 6.3; x.beginPath(); x.moveTo(a, b); x.lineTo(a + Math.cos(r) * 9, b + Math.sin(r) * 9); x.stroke(); }
  const INK = '#1c2622', RED = '#b85c28', mono = (w, s) => `${w} ${s}px ui-monospace,"DejaVu Sans Mono",Menlo,monospace`;
  /* grid axes */
  x.setLineDash([S(.08), S(.05)]); x.strokeStyle = 'rgba(184,92,40,.55)'; x.lineWidth = 1.4;
  const axX = [X0, 0, -X0, WXc + .6], axN = ['A', 'B', 'C', 'D'];
  axX.forEach((ax, i) => { const [p, q] = P(ax, -1.25), [, q2] = P(ax, 2.6); x.beginPath(); x.moveTo(p, q); x.lineTo(p, q2); x.stroke(); x.setLineDash([]); x.beginPath(); x.arc(p, q - S(.16), S(.13), 0, 7); x.stroke(); x.fillStyle = RED; x.font = mono(700, S(.14)); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(axN[i], p, q - S(.16)); x.setLineDash([S(.08), S(.05)]); });
  x.setLineDash([]);
  /* wall with hatch */
  const [wx0, wz0] = P(X0 - 1.6, -.37), [wx1, wz1] = P(WXc + 1.6, -.29);
  x.fillStyle = INK; x.fillRect(wx0, wz0, wx1 - wx0, wz1 - wz0);
  x.save(); x.beginPath(); x.rect(wx0, wz1, wx1 - wx0, S(.12)); x.clip(); x.strokeStyle = INK; x.lineWidth = 1.2; for (let k = wx0 - 40; k < wx1; k += 11) { x.beginPath(); x.moveTo(k, wz1 + S(.12)); x.lineTo(k + S(.12), wz1); x.stroke(); } x.restore();
  const box2 = (a, b, cc, d, lw = 2.4, dash) => { const [p, q] = P(a, b), [p2, q2] = P(cc, d); x.setLineDash(dash || []); x.lineWidth = lw; x.strokeStyle = INK; x.strokeRect(p, q, p2 - p, q2 - q); x.setLineDash([]); };
  /* base run */
  box2(X0, -.28, -X0, .28, 3);
  for (let i = 1; i < n; i++) { const [p, q] = P(X0 + i * MW, -.28), [, q2] = P(0, .28); x.lineWidth = 1.4; x.beginPath(); x.moveTo(p, q); x.lineTo(p, q2); x.stroke(); }
  box2(X0, -.28, -X0, .04, 1.4, [S(.06), S(.04)]); /* uppers, dashed */
  for (let i = 0; i < n; i++) { const kind = i === 1 || i === 2 ? 'drawers' : 'doors', [hx, hz] = P(X0 + i * MW, .28);
    x.lineWidth = 1; x.strokeStyle = 'rgba(28,38,34,.55)';
    if (kind === 'doors') { x.beginPath(); x.moveTo(hx, hz); x.lineTo(hx, hz + S(MW)); x.arc(hx, hz, S(MW), Math.PI / 2, 0, true); x.stroke(); }
    else for (let k = 1; k <= 3; k++) { const [p, q] = P(X0 + i * MW + .05, .28 + k * .09); x.beginPath(); x.moveTo(p, q); x.lineTo(p + S(MW - .1), q); x.stroke(); } }
  const cook = X0 + 2.5 * MW, sink = X0 + (n - .5) * MW;
  x.strokeStyle = INK; x.lineWidth = 1.6; [[-.13, -.1], [.13, -.1], [-.13, .14], [.13, .14]].forEach(([a, b], k) => { const [p, q] = P(cook + a, b); x.beginPath(); x.arc(p, q, S(k === 1 ? .1 : .075), 0, 7); x.stroke(); });
  { const [p, q] = P(sink - .21, -.15), [p2, q2] = P(sink + .21, .2); x.beginPath(); x.roundRect(p, q, p2 - p, q2 - q, S(.05)); x.stroke(); const [d1, d2] = P(sink, .02); x.beginPath(); x.arc(d1, d2, S(.02), 0, 7); x.fill(); }
  /* wardrobe */
  box2(WXc - .6, -.28, WXc + .6, .32, 3); box2(WXc - .6, .3, WXc + .02, .34, 1.2); box2(WXc - .02, .345, WXc + .6, .385, 1.2);
  { const [p, q] = P(WXc - .55, 0), [p2] = P(WXc - .05, 0); x.setLineDash([S(.03), S(.03)]); x.beginPath(); x.moveTo(p, q); x.lineTo(p2, q); x.stroke(); x.setLineDash([]); }
  /* pendants */
  for (const px of [-W * .2, W * .2]) { const [p, q] = P(px, .45); x.lineWidth = 1.2; x.beginPath(); x.arc(p, q, S(.16), 0, 7); x.stroke(); x.beginPath(); x.moveTo(p - S(.2), q); x.lineTo(p + S(.2), q); x.moveTo(p, q - S(.2)); x.lineTo(p, q + S(.2)); x.stroke(); }
  /* dimension chains */
  const dimH = (a, b, z, txt) => { const [p, q] = P(a, z), [p2] = P(b, z); x.strokeStyle = INK; x.lineWidth = 1.1; x.beginPath(); x.moveTo(p, q); x.lineTo(p2, q); [p, p2].forEach(t => { x.moveTo(t - 7, q + 7); x.lineTo(t + 7, q - 7); x.moveTo(t, q - S(.1)); x.lineTo(t, q + S(.06)); }); x.stroke(); x.fillStyle = INK; x.font = mono(600, S(.11)); x.textAlign = 'center'; x.textBaseline = 'bottom'; x.fillText(txt, (p + p2) / 2, q - 6); };
  for (let i = 0; i < n; i++) dimH(X0 + i * MW, X0 + (i + 1) * MW, 1.05, '600');
  dimH(X0, -X0, 1.4, mm(W).replace(' мм', '')); dimH(WXc - .6, WXc + .6, 1.05, '1 200');
  { const [p, q] = P(X0 - .35, -.28), [, q2] = P(0, .28); x.beginPath(); x.moveTo(p, q); x.lineTo(p, q2); x.stroke(); x.save(); x.translate(p - 8, (q + q2) / 2); x.rotate(-Math.PI / 2); x.textAlign = 'center'; x.fillText('600', 0, 0); x.restore(); }
  /* room labels */
  x.fillStyle = INK; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = mono(700, S(.17)); { const [p, q] = P(0, 1.95); x.fillText(T('КУХНЯ · 12,4 м²', 'АС ҮЙ · 12,4 м²'), p, q); }
  x.font = mono(600, S(.12)); { const [p, q] = P(WXc, .75); x.fillText(T('ШКАФ-КУПЕ', 'КУПЕ ШКАФ'), p, q); }
  /* margin details: fig callouts */
  x.font = mono(600, S(.1)); x.textAlign = 'left';
  const fig = (wx, wz, tx, tz, t1, t2) => { const [a, b] = P(wx, wz), [p, q] = P(tx, tz); x.strokeStyle = RED; x.setLineDash([5, 5]); x.lineWidth = 1.2; x.beginPath(); x.moveTo(a, b); x.lineTo(p, q); x.stroke(); x.setLineDash([]); x.beginPath(); x.arc(a, b, 5, 0, 7); x.fillStyle = RED; x.fill(); x.fillStyle = RED; x.fillText(t1, p + 8, q - 10); x.fillStyle = INK; x.fillText(t2, p + 8, q + 12); };
  fig(cook, .02, X0 - 1.9, 2.3, 'FIG.01', T('варочная 4 конф.', 'плита 4 конфорка'));
  fig(sink, .02, -X0 + .4, 2.35, 'FIG.02', T('мойка + смеситель', 'жуғыш + араластырғыш'));
  fig(WXc + .3, .36, WXc + 1.0, 1.7, 'FIG.03', T('двери купе, зеркало', 'купе есік, айна'));
  /* title cartouche + seal */
  { const [p, q] = P(CX + BW / 2 - 4.4, CZ + BH_ / 2 - 1.55); const w = S(3.9), h = S(1.0);
    x.strokeStyle = INK; x.lineWidth = 2; x.strokeRect(p, q, w, h); x.lineWidth = 1; x.beginPath(); x.moveTo(p, q + h * .5); x.lineTo(p + w, q + h * .5); x.moveTo(p + w * .62, q); x.lineTo(p + w * .62, q + h); x.stroke();
    x.fillStyle = INK; x.font = mono(700, S(.15)); x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(T('TÖR · ПРОЕКТ №047', 'TÖR · ЖОБА №047'), p + S(.12), q + h * .25);
    x.font = mono(500, S(.11)); x.fillText(T('кухня + шкаф · М 1:25', 'ас үй + шкаф · М 1:25'), p + S(.12), q + h * .75);
    x.fillText(T('Тараз, 2026', 'Тараз, 2026'), p + w * .65, q + h * .25); x.fillText(T('лист 1/1', 'парақ 1/1'), p + w * .65, q + h * .75);
    const sx = p - S(.75), sy = q + S(.1); x.fillStyle = RED; x.globalAlpha = .85; x.fillRect(sx, sy, S(.6), S(.6)); x.globalAlpha = 1; x.strokeStyle = '#ebe6d8'; x.lineWidth = 3; x.strokeRect(sx + 6, sy + 6, S(.6) - 12, S(.6) - 12);
    x.fillStyle = '#ebe6d8'; x.font = mono(800, S(.2)); x.textAlign = 'center'; x.fillText('TÖR', sx + S(.3), sy + S(.31)); }
  /* north arrow */
  { const [p, q] = P(CX - BW / 2 + 1.0, CZ - BH_ / 2 + 1.0); x.strokeStyle = INK; x.lineWidth = 1.6; x.beginPath(); x.arc(p, q, S(.28), 0, 7); x.stroke(); x.beginPath(); x.moveTo(p, q - S(.36)); x.lineTo(p - S(.09), q); x.lineTo(p + S(.09), q); x.closePath(); x.fillStyle = INK; x.fill(); x.font = mono(700, S(.14)); x.textAlign = 'center'; x.fillText('N', p, q - S(.5)); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  PX0 = X0 - 1.6; PSPAN = (WXc + 1.6) - PX0;
  planMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false, fog: false,
    uniforms: { uTex: { value: tex }, uDraw: { value: 0 }, uTime: { value: 0 }, uWave: IU.uWave, uX0: IU.uX0, uA: { value: 1 }, uC: { value: new THREE.Vector2(CX, CZ) }, uS: { value: new THREE.Vector2(BW, BH_) } },
    vertexShader: `varying vec3 vW; varying vec2 vU; void main(){ vU = uv; vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform sampler2D uTex; uniform float uDraw,uTime,uWave,uX0,uA; uniform vec2 uC,uS; varying vec3 vW; varying vec2 vU;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n2(p);p*=2.03;a*=.5;}return v;}
void main(){
  vec2 wp = vW.xz; vec3 paper = vec3(.922,.902,.847);
  vec3 tex = texture2D(uTex, vU).rgb;
  float nM = fbm(wp*.42+vec2(uTime*.05,-uTime*.07)), nm = fbm(wp*1.18+vec2(-uTime*.08,uTime*.11)), nf = fbm(wp*3.85+vec2(uTime*.04,0.));
  vec2 q = (wp - uC) / uS + .5;
  float d = q.x*.56 + q.y*.44 + (nM-.5)*.145 + (nm-.5)*.052 + (nf-.5)*.018;
  float sw = mix(-.08, 1.18, uDraw), act = smoothstep(.01,.08,uDraw)*(1.-smoothstep(.92,1.,uDraw));
  float rev = 1. - smoothstep(sw-.068, sw+.012, d);
  float damp = exp(-pow((d-(sw+.042))*14.,2.))*act*(.5+.6*nm), back = exp(-pow((d-(sw-.022))*13.5,2.))*act*(.45+.85*nM);
  float men = exp(-pow((d-(sw-.005))*38.,2.))*act*(.45+.72*nf), rose = exp(-pow((d-(sw+.012))*26.,2.))*act*(.42+.68*nm);
  vec3 col = mix(paper*(1.-damp*.068), tex, rev);
  col = mix(col, vec3(.54,.535,.52), clamp(back*.38,0.,.42)); col = mix(col, vec3(.72,.36,.16), clamp(rose*.3,0.,.34)); col = mix(col, vec3(.11,.15,.13), clamp(men*.36,0.,.4));
  vec2 sd = normalize(vec2(.66,.75)), sp = vec2(-sd.y, sd.x); float pc = dot(wp-uC, sp), ac = dot(wp-uC, sd);
  float beam = smoothstep(-6.2,-1.9,pc+sin(uTime*.36)*.28)*(1.-smoothstep(2.4,5.8,pc+sin(uTime*.36)*.28));
  float can = fbm(vec2(pc*.5,ac*.27)*1.45+vec2(sin(uTime*.64+ac*.14)*.26,cos(uTime*.5+pc*.16)*.18)*.6);
  float leaf = smoothstep(.4,.73,can)*.7, lit = clamp(beam*(1.-leaf*.58),0.,1.);
  col *= mix(vec3(.88,.885,.9), vec3(1.08,1.05,.97), lit); col *= 1. - leaf*(.04+.06*beam);
  float wv = (vW.x - uX0)*.82 + vW.z*.55 + (nm-.5)*.3;
  float gone = smoothstep(uWave-.05, uWave-.45, wv);
  float edge = exp(-pow((wv-uWave+.06)*14.,2.)) * step(-50.,uWave);
  col = mix(col, vec3(.09,.11,.1), edge*.6);
  gl_FragColor = vec4(col, (1.-gone)*uA);
}`
  });
  plan = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH_), planMat); plan.rotation.x = -Math.PI / 2; plan.position.set(CX, .004, CZ); plan.renderOrder = -1; scene.add(plan);
  IU.uX0.value = PX0;
  return { CX, CZ, W };
}

buildKitchen();
/* ---- dust ---- */
const PN = MOB ? 200 : 460, pg = new THREE.BufferGeometry(), pos = new Float32Array(PN * 3), sp = new Float32Array(PN);
for (let i = 0; i < PN; i++) { pos[i * 3] = (Math.random() - .5) * 14 + .5; pos[i * 3 + 1] = Math.random() * 5; pos[i * 3 + 2] = (Math.random() - .5) * 8; sp[i] = .2 + Math.random() * .8; }
pg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); pg.setAttribute('sp', new THREE.BufferAttribute(sp, 1));
const pmat = new THREE.ShaderMaterial({
  uniforms: { uT: { value: 0 }, uPR: { value: renderer.getPixelRatio() } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  vertexShader: `attribute float sp;uniform float uT,uPR;varying float vA;void main(){vec3 p=position;p.y=mod(p.y+uT*sp*.12,5.);p.x+=sin(uT*.25*sp+p.y)*.2;
  vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(1.2+sp*2.)*uPR*(7./-mv.z);vA=sp*smoothstep(16.,3.,-mv.z);gl_Position=projectionMatrix*mv;}`,
  fragmentShader: `varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.9,.72,(1.-smoothstep(.1,.5,d))*vA*.45);}`
});
scene.add(new THREE.Points(pg, pmat));
/* ---- facade picker (beat 3) ---- */
let facIdx = 0, userPicked = false, lastCycle = 0;
const facTarget = new THREE.Color(FACADES[0].c);
function pickFacade(i, user) {
  facIdx = i; facTarget.set(FACADES[i].c); if (user) userPicked = true;
  $$('#swatches button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  const nm = $('#swName'); if (nm) nm.textContent = T(FACADES[i].n[0], FACADES[i].n[1]);
}
window.__torFac = () => pickFacade(facIdx, false);
const sw = $('#swatches');
if (sw) { sw.innerHTML = FACADES.map((f, i) => `<button type="button" style="--c:#${f.c.toString(16).padStart(6, '0')}" aria-label="${f.n[0]}" aria-pressed="${i === 0}"></button>`).join('');
  sw.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pickFacade([...sw.children].indexOf(b), true); }); pickFacade(0, false); }
/* ---- choreography ---- */
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const K = [
  { p: V(.5, 1.9, 8.8), t: V(.6, 1.0, 0), o: 0, y: 0 },
  { p: V(-2.3, 2.0, 7.0), t: V(.1, 1.05, 0), o: -1, y: 0 },
  { p: V(3.0, 2.6, 7.4), t: V(0, 1.0, .2), o: 1, y: 0 },
  { p: V(-1.4, 1.5, 5.6), t: V(-.4, 1.05, 0), o: -1, y: 0 },
  { p: V(2.3, 1.7, 5.0), t: V(-.4, .85, 0), o: 1, y: 0 },
  { p: V(1.1, 1.5, 5.8), t: V(2.65, 1.15, 0), o: -1, y: 0 },
  { p: V(-2.2, 2.1, 9.2), t: V(.6, 1.0, 0), o: 0, y: .12 },
];
if (MOB) K.forEach((k, i) => { const d = k.p.clone().sub(k.t); k.p.copy(k.t).add(d.multiplyScalar(i === 0 || i === 6 ? 1.25 : 1.4)); if (i === 6) k.y = .1; });
let prog = 0, mx = 0, my = 0;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
let W = 1, H = 1;
function size() { W = innerWidth; H = innerHeight; renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); }
size(); addEventListener('resize', size);
const tP = new THREE.Vector3(), tT = new THREE.Vector3(), clock = new THREE.Clock(), tmpV = new THREE.Vector3();
/* ---------- configurator ---------- */
const PRICE = { fac: [85000, 110000, 160000, 160000, 160000], top: { oak: 0, stone: 35000, black: 20000 }, handle: { bar: 0, brass: 4000, gola: 15000 } };
const FAC_MAT = [['ЛДСП Egger', 'ЛДСП Egger'], ['МДФ плёнка', 'МДФ пленка'], ['МДФ эмаль', 'МДФ эмаль'], ['МДФ эмаль', 'МДФ эмаль'], ['МДФ эмаль', 'МДФ эмаль']];
const FAC_PRICE_IDX = [2, 2, 0, 1, 2];
const TOP_N = { oak: ['Дуб', 'Емен'], stone: ['Кварц', 'Кварц'], black: ['Чёрный мат', 'Қара күңгірт'] };
const HND_N = { bar: ['Скоба графит', 'Графит тұтқа'], brass: ['Латунь', 'Жез'], gola: ['Без ручек (Gola)', 'Тұтқасыз (Gola)'] };
let NIGHT = 0, nightK = 0;
function cfgPrice() {
  const m = CFG.n * MW, per = PRICE.fac[FAC_PRICE_IDX[CFG.fac]];
  let t = per * m * (CFG.up ? 1 : .65) + PRICE.top[CFG.top] * m;
  if (CFG.handle === 'brass') t += PRICE.handle.brass * CFG.n * (CFG.up ? 2 : 1);
  if (CFG.handle === 'gola') t += PRICE.handle.gola * m;
  return Math.round(t / 1000) * 1000;
}
function cfgHash() { return `#k=${CFG.n}.${CFG.up}.${CFG.top}.${CFG.handle}.${CFG.fac}.${NIGHT}`; }
function readHash() {
  const m = location.hash.match(/k=(\d)\.(\d)\.(oak|stone|black)\.(bar|brass|gola)\.(\d)\.(\d)/);
  if (!m) return false;
  CFG.n = clamp(+m[1], 3, 7); CFG.up = +m[2] ? 1 : 0; CFG.top = m[3]; CFG.handle = m[4]; CFG.fac = clamp(+m[5], 0, FACADES.length - 1); NIGHT = +m[6] ? 1 : 0;
  return true;
}
function renderCfg() {
  const el = $('#cfgPanel'); if (!el) return;
  const seg = (k, opts) => opts.map(([v, ru, kk]) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${String(CFG[k]) === String(v)}">${T(ru, kk)}</button>`).join('');
  $('#cN').innerHTML = [3, 4, 5, 6, 7].map(n => `<button type="button" data-k="n" data-v="${n}" aria-pressed="${CFG.n === n}">${(n * .6).toFixed(1).replace('.', ',')}</button>`).join('');
  $('#cF').innerHTML = FACADES.map((f, i) => `<button type="button" class="dot" data-k="fac" data-v="${i}" style="--c:#${f.c.toString(16).padStart(6, '0')}" aria-label="${T(f.n[0], f.n[1])}" aria-pressed="${CFG.fac === i}"></button>`).join('') + `<span>${T(FACADES[CFG.fac].n[0], FACADES[CFG.fac].n[1])} · ${T(...FAC_MAT[FAC_PRICE_IDX[CFG.fac]])}</span>`;
  $('#cT').innerHTML = seg('top', Object.entries(TOP_N).map(([v, n]) => [v, ...n]));
  $('#cH').innerHTML = seg('handle', Object.entries(HND_N).map(([v, n]) => [v, ...n]));
  $('#cU').innerHTML = seg('up', [[1, 'С верхними', 'Жоғарғымен'], [0, 'Без верхних', 'Жоғарғысыз']]);
  $('#cL').innerHTML = seg('night', [[0, 'День', 'Күндіз'], [1, 'Вечер', 'Кешкі']]).replaceAll('data-k="night"', 'data-k="night"');
  $$('#cL button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === NIGHT));
  const p = cfgPrice();
  $('#cP').textContent = fmt(p); $('#cM').textContent = T('или ' + fmt(p / 12) + ' в месяц, 12 мес.', 'немесе айына ' + fmt(p / 12) + ', 12 ай');
  const link = location.origin + location.pathname + cfgHash();
  const spec = T(`Здравствуйте! TÖR (3D демо): собрал кухню в конструкторе.\nДлина: ${(CFG.n * .6).toFixed(1)} м\nФасады: ${FACADES[CFG.fac].n[0]} (${FAC_MAT[FAC_PRICE_IDX[CFG.fac]][0]})\nСтолешница: ${TOP_N[CFG.top][0]}\nРучки: ${HND_N[CFG.handle][0]}\nВерхние шкафы: ${CFG.up ? 'да' : 'нет'}\nПримерно: ${fmt(p)}\nПроект: ${link}\nХочу бесплатный замер.`,
    `Сәлеметсіз бе! TÖR (3D демо): конструкторда ас үй жинадым.\nҰзындығы: ${(CFG.n * .6).toFixed(1)} м\nФасад: ${FACADES[CFG.fac].n[1]} (${FAC_MAT[FAC_PRICE_IDX[CFG.fac]][1]})\nҮстел беті: ${TOP_N[CFG.top][1]}\nТұтқа: ${HND_N[CFG.handle][1]}\nЖоғарғы шкаф: ${CFG.up ? 'иә' : 'жоқ'}\nШамамен: ${fmt(p)}\nЖоба: ${link}\nТегін өлшеу керек.`);
  $('#cW').href = `https://wa.me/${WA}?text=${encodeURIComponent(spec)}`;
}
let rebuildT = 0;
function applyCfg(k, v, user) {
  if (k === 'night') { NIGHT = +v; }
  else if (k === 'fac') { CFG.fac = +v; pickFacade(+v, true); }
  else { CFG[k] = k === 'n' || k === 'up' ? +v : v; clearTimeout(rebuildT); rebuildT = setTimeout(buildKitchen, 40); }
  renderCfg();
  if (user) history.replaceState(null, '', cfgHash());
}
const cfgPanel = $('#cfgPanel');
if (cfgPanel) cfgPanel.addEventListener('click', e => {
  const b = e.target.closest('button[data-k]'); if (b) { applyCfg(b.dataset.k, b.dataset.v, true); return; }
  if (e.target.closest('#cS')) { const u = location.origin + location.pathname + cfgHash(); (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => { const s = $('#cS'); s.textContent = T('Ссылка скопирована ✓', 'Сілтеме көшірілді ✓'); setTimeout(() => { s.textContent = T('Скопировать ссылку на проект', 'Жоба сілтемесін көшіру'); }, 1800); }).catch(() => prompt('Link', u)); }
});
if (readHash()) { buildKitchen(); pickFacade(CFG.fac, true); }
renderCfg();
window.__torCfg = renderCfg;
/* drag to orbit in the configurator */
let az = -.15, azV = 0, dragX = null, lastDrag = -10;
const stage = $('#cfgStage');
if (stage) {
  stage.addEventListener('pointerdown', e => { dragX = e.clientX; stage.setPointerCapture(e.pointerId); lastDrag = performance.now(); });
  stage.addEventListener('pointermove', e => { if (dragX === null) return; azV = (e.clientX - dragX) * .006; az += azV; dragX = e.clientX; lastDrag = performance.now(); });
  const up = () => { dragX = null; }; stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
}
/* ---- intro controller ---- */
Object.values(M).flat().forEach(patchIntro);
let introInfo = null, introCurveP = null, introCurveT = null;
const cPaper = new THREE.Color(0xebe6d8);
const pill = $('#ipill'), pillL = $('#ipillL'), pillB = $('#ipillB');
const PH = [['01 · чертёж', '01 · сызба'], ['02 · сборка', '02 · құрастыру'], ['03 · материалы', '03 · материал'], ['04 · ваша кухня', '04 · сіздің ас үй']];
function introSetup() {
  introInfo = drawPlan();
  const { CX, CZ } = introInfo, asp = innerWidth / innerHeight, span = introInfo.W + (asp < 1 ? 1.2 : 7.5);
  const hh = Math.max(asp < 1 ? 6 : 9, (span / 2) / (Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * Math.min(asp, 1.9)) * 1.05);
  const P0 = V(CX, hh, CZ + .6), T0 = V(CX, 0, CZ - .2);
  const P1 = V(CX - .6, hh * .55, CZ + hh * .45), T1 = V(CX * .5, .4, .3);
  introCurveP = new THREE.CatmullRomCurve3([P0, P0.clone().add(V(0, -.4, .25)), P1, K[0].p.clone()], false, 'centripetal', .45);
  introCurveT = new THREE.CatmullRomCurve3([T0, T0.clone().add(V(0, 0, -.05)), T1, K[0].t.clone()], false, 'centripetal', .45);
  scene.background.copy(cPaper); scene.fog.near = 40; scene.fog.far = 80;
  world.position.y = 0;
  [wallPivot, kitPivot, wardPivot].forEach(p => p.visible = false); pendants.forEach(p => p.visible = false);
  document.body.classList.add('intro');
}
function applyIntro(t) {
  const draw = cl(t / 1.25); planMat.uniforms.uDraw.value = draw * (2 - draw); planMat.uniforms.uTime.value = t; planMat.uniforms.uA.value = 1 - sm(cl((t - 4.3) / .35));
  hinge(wallPivot, (t - 1.3) / .75, -Math.PI / 2);
  hinge(kitPivot, (t - 1.6) / .95, Math.PI / 2);
  wardPivot.rotation.x = 0; hinge(wardPivot, (t - 1.95) / .85, Math.PI / 2);
  pendants.forEach((p, k) => { const u = sm(cl((t - 2.7 - k * .12) / .6)); p.visible = u > 0; p.position.y = (1 - u) * 1.2; });
  const w0 = -.6, w1 = PSPAN * .82 + 5, wk = sm(cl((t - 3.05) / 1.45));
  IU.uWave.value = t < 3.05 ? -99 : w0 + (w1 - w0) * wk; IU.uGlow.value = t > 3.05 && t < 4.6 ? 1 : 0;
  IU.uClay.value = t < 4.55 ? 1 : 0;
  const bgk = sm(cl((t - 3.4) / 1.3)); scene.background.copy(cPaper).lerp(cBG, bgk); scene.fog.color.copy(scene.background);
  scene.fog.near = 40 + (8 - 40) * bgk; scene.fog.far = 80 + (19 - 80) * bgk;
  const ck = ease(sm(cl((t - 1.15) / 4.6)));
  introCurveP.getPoint(ck, cam.position); cam.lookAt(introCurveT.getPoint(ck));
  cam.setViewOffset(W, H, 0, (MOB ? K[0].y : 0) * H * ck, W, H);
  const ph = t < 1.3 ? 0 : t < 3.05 ? 1 : t < 4.6 ? 2 : 3;
  if (pill) { pillL.textContent = T(...PH[ph]); pillB.style.setProperty('--f', cl(t / INTRO_D)); pill.classList.toggle('out', t > INTRO_D - .55); }
}
function finishIntro() {
  if (introDone) return; introDone = true;
  if (plan) { scene.remove(plan); plan.geometry.dispose(); planMat.uniforms.uTex.value.dispose(); planMat.dispose(); plan = null; }
  IU.uClay.value = 0; IU.uWave.value = 99; IU.uGlow.value = 0;
  [wallPivot, kitPivot, wardPivot].forEach(p => { p.visible = true; p.rotation.x = 0; }); pendants.forEach(p => { p.visible = true; p.position.y = 0; });
  scene.background.copy(cBG); scene.fog.color.copy(cBG); scene.fog.near = 8; scene.fog.far = 19;
  window.__introHold = false; document.body.classList.remove('intro'); if (opened) document.body.classList.remove('lock');
  const b0 = beats[0]; b0.classList.remove('on'); void b0.offsetWidth; requestAnimationFrame(() => b0.classList.add('on'));
  if (pill) setTimeout(() => pill.remove(), 700);
}
if (INTRO) {
  introSetup();
  const ff = () => { if (introT > .6) introSpeed = 5; };
  addEventListener('wheel', ff, { passive: true }); addEventListener('touchmove', ff, { passive: true }); addEventListener('keydown', e => { if (['ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) ff(); });
  if (pill) $('#ipillS').onclick = () => { introT = INTRO_D; };
  window.__setIntroT = t => { introT = t; introSpeed = 0; };
} else if (pill) pill.remove();
/* scroll-linked time of day: morning → day → golden hour → evening */
const cKeyDay = new THREE.Color(0xfff1dc), cKeyMorning = new THREE.Color(0xe6f0ff), cKeyGold = new THREE.Color(0xffc38a);

/* ---- signature: tap any front to open it ---- */
const fray = new THREE.Raycaster(), fptr = new THREE.Vector2();
function frontOf(o) { while (o) { if (doors.includes(o) || uppersDoors.includes(o) || drawers.includes(o) || o === slideA) return o; o = o.parent; } return null; }
function pickFront(e, apply) {
  if (e.target.closest && e.target.closest('a,button,input,label,nav,dialog,.cfg-panel,.panel,form,.beat .t')) return null;
  fptr.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); fray.setFromCamera(fptr, cam);
  const hit = fray.intersectObjects([kit, ward], true)[0]; const f = hit && frontOf(hit.object);
  if (f && apply) { f.userData.uo = !f.userData.uo; const h = $('#tapHint'); if (h) h.classList.add('done'); }
  return f;
}
let pdx = 0, pdy = 0; addEventListener('pointerdown', e => { pdx = e.clientX; pdy = e.clientY; }, { passive: true });
addEventListener('click', e => { if (introDone && Math.hypot(e.clientX - pdx, e.clientY - pdy) < 6) pickFront(e, true); });
let lastPM = 0; if (!MOB) addEventListener('pointermove', e => { const t = performance.now(); if (!introDone || e.buttons || t - lastPM < 120) return; lastPM = t; document.body.style.cursor = pickFront(e, false) ? 'pointer' : ''; }, { passive: true });
/* ---------- frame ---------- */
const cBG = new THREE.Color(BG), cNight = new THREE.Color(0x121c18), cTmp = new THREE.Color();
const oP = new THREE.Vector3(), oT = new THREE.Vector3();
function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), .05), now = clock.elapsedTime;
  if (!active) return;
  if (!introDone) {
    if (opened) introT += dt * introSpeed;
    if (introT >= INTRO_D) { finishIntro(); }
    else { applyIntro(introT); pmat.uniforms.uT.value = now; key.intensity = 2.3; renderer.render(scene, cam); return; }
  }
  prog += (target - prog) * (RM ? 1 : 1 - Math.pow(.0012, dt));
  const i = Math.min(K.length - 2, Math.floor(prog)), f = sm(cl(prog - i));
  tP.lerpVectors(K[i].p, K[i + 1].p, f); tT.lerpVectors(K[i].t, K[i + 1].t, f);
  /* configurator orbit */
  const ck = sm(cl(cfgK));
  if (ck > 0) {
    if (dragX === null && performance.now() - lastDrag > 2500 && !RM) az += Math.sin(now * .25) * .0012;
    if (dragX === null) { az += azV; azV *= .92; }
    az = clamp(az, -1.05, .9);
    const cx = (-KW / 2 + WX + .6) / 2, span = KW + 2.2, dist = Math.max(MOB ? 7 : 6.6, span * (MOB ? 2.05 : 1.55));
    oT.set(cx, 1.05, 0); oP.set(cx + Math.sin(az) * dist, 1.9, Math.cos(az) * dist);
    tP.lerp(oP, ck); tT.lerp(oT, ck);
  }
  tP.x += mx * .35 * (1 - ck); tP.y -= my * .25 * (1 - ck);
  cam.position.copy(tP); cam.lookAt(tT);
  let o = K[i].o + (K[i + 1].o - K[i].o) * f, oy = K[i].y + (K[i + 1].y - K[i].y) * f;
  o += (.6 - o) * ck; oy += ((MOB ? .2 : 0) - oy) * ck;
  if (W >= 860) cam.setViewOffset(W, H, o * W * .19, oy * H, W, H); else cam.setViewOffset(W, H, 0, (Math.abs(o) * .2 * (1 - ck) + oy) * H, W, H);
  const idle = (1 - cl(prog * 2) + sm(cl(prog - 5.5))) * (1 - ck);
  world.rotation.y = RM ? 0 : idle * Math.sin(now * .3) * .18;
  if (!INTRO) world.position.y += ((opened ? 0 : -.5) - world.position.y) * .05;
  pmat.uniforms.uT.value = RM ? 0 : now;
  /* day / night */
  nightK += (NIGHT - nightK) * (RM ? 1 : .05);
  const sc = 1 - ck, morn = (1 - sm(cl(prog / 1.5))) * sc, gold = sm(cl((prog - 2.4) / 1.4)) * (1 - sm(cl((prog - 4.9) / .9))) * sc, eve = sm(cl((prog - 4.8) / 1.1)) * sc;
  const nk = Math.max(nightK, eve * .8);
  key.color.copy(cKeyDay).lerp(cKeyMorning, morn * .7).lerp(cKeyGold, gold * .85);
  key.position.set(-3.5 + gold * 1.5, 6 - gold * 2.6, 5);
  key.intensity = 2.3 * (1 - .78 * nk) * (1 + gold * .15); hemi.intensity = .5 * (1 - .75 * nk); scene.environmentIntensity = .55 * (1 - .65 * nk);
  cTmp.copy(cBG).lerp(cNight, nk); scene.background.copy(cTmp); scene.fog.color.copy(cTmp);
  pendants.forEach(p => { p.userData.pl.intensity = 4.5 * nk; p.userData.bulb.material.color.setRGB(.55 + .45 * nk, .5 + .4 * nk, .4 + .3 * nk); });
  M.led.opacity = nk;
  /* beat 1: measurement overlay */
  const dimK = sm(cl((prog - .55) / .35)) * (1 - sm(cl((prog - 1.45) / .35))) * (1 - ck);
  dimM.opacity = dimK; dimSprites.forEach(s => s.material.opacity = dimK); dim.visible = dimK > .01;
  /* beat 2: exploded panels */
  const ex = sm(cl((prog - 1.55) / .35)) * (1 - sm(cl((prog - 2.3) / .4)));
  for (const m of panels) { m.position.copy(m.userData.home).addScaledVector(m.userData.dir, ex); m.rotation.set(m.userData.rot.x * ex, m.userData.rot.y * ex, m.userData.rot.z * ex); }
  /* beat 3: facade colours */
  if (!userPicked && prog > 2.6 && prog < 3.5 && !RM && now - lastCycle > 1.6) { lastCycle = now; pickFacade((facIdx + 1) % FACADES.length, false); }
  M.facade.color.lerp(facTarget, RM ? 1 : .08);
  /* beat 4: doors and drawers open */
  const op = sm(cl((prog - 3.6) / .35)) * (1 - sm(cl((prog - 4.4) / .35)));
  const ua = d => { const u = d.userData; u.ua = (u.ua || 0) + ((u.uo ? 1 : 0) - (u.ua || 0)) * (RM ? 1 : .12); return sm(cl(u.ua)); };
  doors.forEach((d, k) => { d.rotation.y = -1.75 * Math.max(sm(cl(op * 1.4 - k * .12)), ua(d)); });
  uppersDoors.forEach((d, k) => { d.rotation.y = -1.5 * Math.max(sm(cl(op * 1.4 - .2 - k * .1)), ua(d)); });
  drawers.forEach((d, k) => { d.position.z = .34 * Math.max(sm(cl(op * 1.5 - (d.userData.k * .18) - (k > 2 ? .15 : 0))), ua(d)); });
  /* beat 5: wardrobe slides */
  const wk = sm(cl((prog - 4.6) / .35)) * (1 - sm(cl((prog - 5.35) / .35)));
  slideA.position.x = Math.max(wk, ua(slideA)) * .56; wLight.intensity = wk * 3 + nightK * 1.2;
  renderer.render(scene, cam);
}
renderer.compile(scene, cam);
ready = true;
requestAnimationFrame(frame);
}
