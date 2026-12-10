import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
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
const fmt = n => n.toLocaleString('ru-RU').replace(/ |,/g, ' ') + ' ₸';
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
}
$$('.lsw button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.l)));
setLang(LANG);

/* ---------- preloader ---------- */
let opened = false;
function setP(p) { $('#num').textContent = String(p).padStart(3, '0'); $('#plogo').style.setProperty('--p', p); }
function reveal() { if (opened) return; opened = true; setP(100); $('#pre').classList.add('out'); document.body.classList.remove('lock'); setTimeout(() => { $('#pre').style.display = 'none'; }, 1500); }
const preStart = performance.now();
let ready = false;
(function tickPre() { if (opened) return; const k = cl((performance.now() - preStart) / 1500); const p = Math.round((ready ? 1 : .9) * ease(k) * 100); setP(p); if (ready && k >= 1) setTimeout(reveal, 250); else requestAnimationFrame(tickPre); })();
setTimeout(() => { ready = true; }, 6000);

/* ---------- scroll ---------- */
const story = $('#story'), beats = $$('.beat'), bars = $$('.prog b'), nav = $('#nav'), hint = $('#hint'), canvas = $('#gl');
const NB = beats.length - 1;
function storyP() { const r = story.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight), 0, 1); }
let lastBeat = 0, target = 0, active = true;
function onScroll() {
  const p = storyP(); target = p * NB;
  const b = Math.min(NB, Math.floor(target + .5));
  if (b !== lastBeat) { beats.forEach((el, i) => el.classList.toggle('on', i === b)); lastBeat = b; }
  bars.forEach((el, i) => el.style.setProperty('--f', cl(target - i + 1)));
  nav.classList.toggle('s', scrollY > 30);
  hint.style.opacity = p > .02 ? 0 : 1;
  const r = story.getBoundingClientRect();
  const out = cl((innerHeight - r.bottom) / innerHeight);
  canvas.style.opacity = 1 - out; $('#veil').style.opacity = 1 - out;
  active = out < 1;
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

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
scene.add(new THREE.HemisphereLight(0xf5f5ed, 0x2c443b, .5));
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
const panels = [];
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function box(parent, w, h, d, x, y, z, mat, center, exK = 1) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m);
  if (center) {
    const dir = new THREE.Vector3(x - center.x, y - center.y, z - center.z); if (dir.lengthSq() < 1e-4) dir.set(0, 0, 1);
    dir.normalize(); dir.y += .25; dir.z += .5;
    m.userData.home = m.position.clone(); m.userData.dir = dir.multiplyScalar((.35 + rnd() * .35) * exK);
    m.userData.rot = new THREE.Vector3((rnd() - .5) * .6, (rnd() - .5) * .8, (rnd() - .5) * .6);
    panels.push(m);
  }
  return m;
}
const kit = new THREE.Group(); world.add(kit);
const T18 = .018, BH = .72, BD = .56, BY = .1, MW = .6;
const doors = [], drawers = [], uppersDoors = [];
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
      const f = box(g, MW - .004, h - .004, .019, x0 + MW / 2, y + h / 2, fz, M.facade, C);
      box(g, MW - .08, h - .06, .45, x0 + MW / 2, y + h / 2 - .01, fz - .24, M.carcass);
      box(g, .14, .012, .02, x0 + MW / 2, y + h - .045, fz + .02, M.handle, C);
      g.userData.k = k; drawers.push(g);
    });
  } else {
    box(kit, MW - 2 * T18 - .004, T18, BD - .05, x0 + MW / 2, BY + BH / 2, -.02, M.carcass, C);
    const hinge = new THREE.Group(); hinge.position.set(x0 + .002, 0, fz); kit.add(hinge);
    box(hinge, MW - .004, BH - .004, .019, MW / 2 - .002, BY + BH / 2, 0, M.facade, C);
    box(hinge, .012, .14, .02, MW - .05, BY + BH - .14, .02, M.handle, C);
    doors.push(hinge);
  }
}
const KINDS = ['doors', 'drawers', 'cook', 'doors', 'sink'];
KINDS.forEach((k, i) => baseModule(-1.5 + i * MW, k === 'cook' ? 'drawers' : k));
const plinth = box(kit, 3.0, BY, .02, 0, BY / 2, BD / 2 - .05, M.plinth);
const ctop = box(kit, 3.04, .038, .62, 0, BY + BH + .019, .02, M.top, new THREE.Vector3(0, .5, 0), .6);
box(kit, .58, .006, .5, -1.5 + 2.5 * MW, BY + BH + .041, .02, M.glass);
box(kit, .5, .012, .42, -1.5 + 4.5 * MW, BY + BH + .035, .02, M.steel);
{ const pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, .32, 0), new THREE.Vector3(0, .36, .05), new THREE.Vector3(0, .3, .2)];
  const fau = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .012, 10), M.steel); fau.position.set(-1.5 + 4.5 * MW, BY + BH + .04, -.2); fau.castShadow = true; kit.add(fau); }
/* uppers */
const UY = 1.42, UH = .72, UD = .32, UZ = -BD / 2 + UD / 2;
for (let i = 0; i < 5; i++) {
  const x0 = -1.5 + i * MW, C = new THREE.Vector3(x0 + MW / 2, UY + UH / 2, UZ);
  if (i === 2) { const hood = box(kit, MW - .02, .5, UD, x0 + MW / 2, UY + .45, UZ, M.steel, C); continue; }
  box(kit, T18, UH, UD, x0 + T18 / 2, UY + UH / 2, UZ, M.carcass, C);
  box(kit, T18, UH, UD, x0 + MW - T18 / 2, UY + UH / 2, UZ, M.carcass, C);
  box(kit, MW - 2 * T18, T18, UD, x0 + MW / 2, UY + T18 / 2, UZ, M.carcass, C);
  box(kit, MW - 2 * T18, T18, UD, x0 + MW / 2, UY + UH - T18 / 2, UZ, M.carcass, C);
  box(kit, MW - 2 * T18, T18, UD - .03, x0 + MW / 2, UY + UH / 2, UZ - .01, M.carcass, C);
  const hinge = new THREE.Group(); hinge.position.set(x0 + .002, 0, UZ + UD / 2 + .0095); kit.add(hinge);
  box(hinge, MW - .004, UH - .004, .019, MW / 2 - .002, UY + UH / 2, 0, M.facade, C);
  box(hinge, .012, .12, .02, MW - .05, UY + .12, .02, M.handle, C);
  uppersDoors.push(hinge);
}
/* wardrobe */
const ward = new THREE.Group(); ward.position.set(2.65, 0, .02); world.add(ward);
const WW = 1.2, WH = 2.3, WD = .6;
{ const C = new THREE.Vector3(0, WH / 2, 0);
  box(ward, T18, WH, WD, -WW / 2 + T18 / 2, WH / 2, 0, M.carcass, C); box(ward, T18, WH, WD, WW / 2 - T18 / 2, WH / 2, 0, M.carcass, C);
  box(ward, WW, T18, WD, 0, WH - T18 / 2, 0, M.carcass, C); box(ward, WW, T18, WD, 0, .06, 0, M.carcass, C);
  box(ward, WW - .04, WH, .004, 0, WH / 2, -WD / 2 + .002, M.back, C);
  box(ward, T18, WH - .1, WD - .06, 0, WH / 2, -.02, M.carcass, C);
  for (const y of [1.85, 1.45, 1.05, .65]) box(ward, WW / 2 - .04, T18, WD - .08, WW / 4, y, -.03, M.carcass, C);
  box(ward, WW / 2 - .06, .02, .02, -WW / 4, 1.9, 0, M.steel);
  for (let k = 0; k < 7; k++) { const cl_ = box(ward, .05, .7 + rnd() * .25, .38, -WW / 2 + .08 + k * .075, 1.9 - .45 - rnd() * .1, 0, M.cloth[k % 5]); cl_.rotation.y = (rnd() - .5) * .3; }
  for (const y of [1.88, 1.48, 1.08]) for (let k = 0; k < 3; k++) box(ward, .14, .08 + rnd() * .06, .3, WW / 8 + k * .16, y + .06, -.04, M.cloth[(k + 2) % 5]);
}
const wLight = new THREE.PointLight(0xffd9a0, 0, 2.2); wLight.position.set(0, 2.0, .1); ward.add(wLight);
const slideA = new THREE.Group(), slideB = new THREE.Group(); ward.add(slideA, slideB);
box(slideA, WW / 2 + .02, WH - .08, .02, -WW / 4 + .01, WH / 2, WD / 2 + .03, M.facade);
box(slideB, WW / 2 + .02, WH - .08, .02, WW / 4 - .01, WH / 2, WD / 2 + .055, M.mirror);
box(ward, WW, .03, .07, 0, WH - .02, WD / 2 + .04, M.steel);
/* ---- dimension overlay (замер) ---- */
const dim = new THREE.Group(); world.add(dim);
const dimM = new THREE.LineBasicMaterial({ color: 0xf5f5ed, transparent: true, opacity: 0 });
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
dline(new THREE.Vector3(-1.5, .02, .55), new THREE.Vector3(1.5, .02, .55), new THREE.Vector3(0, .06, 0), '3 000 мм', new THREE.Vector3(0, .14, .6));
dline(new THREE.Vector3(-1.66, 0, .3), new THREE.Vector3(-1.66, 2.14, .3), new THREE.Vector3(.06, 0, 0), '2 140 мм', new THREE.Vector3(-1.66, 1.07, .45));
dline(new THREE.Vector3(1.62, .88, -.28), new THREE.Vector3(1.62, .88, .32), new THREE.Vector3(0, .06, 0), '600 мм', new THREE.Vector3(1.75, 1.0, .05));
dline(new THREE.Vector3(2.05, 2.42, .4), new THREE.Vector3(3.25, 2.42, .4), new THREE.Vector3(0, .06, 0), '1 200 мм', new THREE.Vector3(2.65, 2.56, .45));
const dimSprites = dim.children.filter(o => o.isSprite);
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
function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), .05), now = clock.elapsedTime;
  if (!active) return;
  prog += (target - prog) * (RM ? 1 : 1 - Math.pow(.0012, dt));
  const i = Math.min(K.length - 2, Math.floor(prog)), f = sm(cl(prog - i));
  tP.lerpVectors(K[i].p, K[i + 1].p, f); tT.lerpVectors(K[i].t, K[i + 1].t, f);
  tP.x += mx * .35; tP.y -= my * .25;
  cam.position.copy(tP); cam.lookAt(tT);
  const o = K[i].o + (K[i + 1].o - K[i].o) * f, oy = K[i].y + (K[i + 1].y - K[i].y) * f;
  if (W >= 860) cam.setViewOffset(W, H, o * W * .21, oy * H, W, H); else cam.setViewOffset(W, H, 0, (Math.abs(o) * .2 + oy) * H, W, H);
  const idle = 1 - cl(prog * 2) + sm(cl(prog - 5.5));
  world.rotation.y = RM ? 0 : idle * Math.sin(now * .3) * .18;
  world.position.y += ((opened ? 0 : -.5) - world.position.y) * .05;
  pmat.uniforms.uT.value = RM ? 0 : now;
  /* beat 1: measurement overlay */
  const dimK = sm(cl((prog - .55) / .35)) * (1 - sm(cl((prog - 1.45) / .35)));
  dimM.opacity = dimK; dimSprites.forEach(s => s.material.opacity = dimK); dim.visible = dimK > .01;
  /* beat 2: exploded panels */
  const ex = sm(cl((prog - 1.55) / .35)) * (1 - sm(cl((prog - 2.3) / .4)));
  for (const m of panels) { m.position.copy(m.userData.home).addScaledVector(m.userData.dir, ex); m.rotation.set(m.userData.rot.x * ex, m.userData.rot.y * ex, m.userData.rot.z * ex); }
  /* beat 3: facade colours */
  if (!userPicked && prog > 2.6 && prog < 3.5 && !RM && now - lastCycle > 1.6) { lastCycle = now; pickFacade((facIdx + 1) % FACADES.length, false); }
  M.facade.color.lerp(facTarget, RM ? 1 : .08);
  /* beat 4: doors and drawers open */
  const op = sm(cl((prog - 3.6) / .35)) * (1 - sm(cl((prog - 4.4) / .35)));
  doors.forEach((d, k) => { d.rotation.y = -1.75 * sm(cl(op * 1.4 - k * .12)); });
  uppersDoors.forEach((d, k) => { d.rotation.y = -1.5 * sm(cl(op * 1.4 - .2 - k * .1)); });
  drawers.forEach((d, k) => { d.position.z = .34 * sm(cl(op * 1.5 - (d.userData.k * .18) - (k > 2 ? .15 : 0))); });
  /* beat 5: wardrobe slides */
  const wk = sm(cl((prog - 4.6) / .35)) * (1 - sm(cl((prog - 5.35) / .35)));
  slideA.position.x = wk * .56; wLight.intensity = wk * 3;
  renderer.render(scene, cam);
}
renderer.compile(scene, cam);
ready = true;
requestAnimationFrame(frame);
}
