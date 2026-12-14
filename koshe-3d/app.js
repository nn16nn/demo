// KÖSHE 3D — fitting room. Fictional brand demo by Nurbol Dev. All garments are procedural (no models, no photos).
import * as THREE from 'three';

const $ = s => document.querySelector(s);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = n => n.toLocaleString('ru-RU').replace(/ /g, ' ') + ' ₸';
let L = 'ru';

/* ================= catalogue ================= */
const SLOTS = ['head', 'outer', 'top', 'bottom', 'shoes'];
const ITEMS = {
  head: [
    { id: 'none-h', ru: 'Без шапки', kk: 'Бөріксіз', p: 0, c: '#ffffff', none: 1 },
    { id: 'beanie-b', ru: 'Шапка рубчик, чёрная', kk: 'Қара рубчик бөрік', p: 6900, c: '#1b1b1c' },
    { id: 'beanie-s', ru: 'Шапка рубчик, песок', kk: 'Құм түсті бөрік', p: 6900, c: '#cdb28c' },
  ],
  outer: [
    { id: 'none-o', ru: 'Без куртки', kk: 'Курткасыз', p: 0, c: '#ffffff', none: 1 },
    { id: 'bomber', ru: 'Бомбер «Тұран»', kk: '«Тұран» бомбері', p: 34900, c: '#5c6446' },
    { id: 'blazer', ru: 'Блейзер оверсайз', kk: 'Оверсайз блейзер', p: 39900, c: '#1b1b1d' },
    { id: 'denim', ru: 'Джинсовка «Көк»', kk: '«Көк» джинс куртка', p: 27900, c: '#9db5d0' },
    { id: 'shapan', ru: 'Куртка-шапан «Ою»', kk: '«Ою» шапан-куртка', p: 49900, c: '#1d4a32' },
    { id: 'puffer', ru: 'Пуховик «Түйе»', kk: '«Түйе» пуховигі', p: 59900, c: '#c39b6b' },
  ],
  top: [
    { id: 'tee-w', ru: 'Футболка Heavy, белая', kk: 'Ақ Heavy футболка', p: 9900, c: '#f2f1ec' },
    { id: 'tee-b', ru: 'Футболка Heavy, чёрная', kk: 'Қара Heavy футболка', p: 9900, c: '#1d1d1f' },
    { id: 'hoodie', ru: 'Худи «Құм»', kk: '«Құм» худиі', p: 22900, c: '#d8c2a2' },
    { id: 'knit', ru: 'Джемпер «Сүт»', kk: '«Сүт» джемпері', p: 18900, c: '#eee4d1' },
  ],
  bottom: [
    { id: 'jeans', ru: 'Джинсы прямые «Қара»', kk: '«Қара» түзу джинсы', p: 21900, c: '#232326' },
    { id: 'baggy', ru: 'Джинсы baggy', kk: 'Baggy джинсы', p: 22900, c: '#7f9dc2' },
    { id: 'cargo', ru: 'Карго «Дала»', kk: '«Дала» карго', p: 23900, c: '#8a7b55' },
    { id: 'trousers', ru: 'Брюки широкие', kk: 'Кең шалбар', p: 24900, c: '#6e6f72' },
  ],
  shoes: [
    { id: 'sneakers', ru: 'Кеды «Ақ»', kk: '«Ақ» кедтері', p: 32900, c: '#f3f3f1' },
    { id: 'suede', ru: 'Кеды замша', kk: 'Күдері кедтер', p: 31900, c: '#7b5739' },
    { id: 'loafers', ru: 'Лоферы', kk: 'Лоферлер', p: 29900, c: '#141414' },
    { id: 'boots', ru: 'Челси', kk: 'Челси етік', p: 36900, c: '#1a1715' },
  ],
};
const BYID = {}; SLOTS.forEach(s => ITEMS[s].forEach(it => { it.slot = s; BYID[it.id] = it; }));
const LOOKS = [
  ['none-h', 'bomber', 'tee-w', 'jeans', 'sneakers'],
  ['none-h', 'blazer', 'knit', 'trousers', 'loafers'],
  ['beanie-b', 'none-o', 'hoodie', 'cargo', 'suede'],
  ['none-h', 'denim', 'tee-w', 'baggy', 'sneakers'],
  ['none-h', 'shapan', 'tee-b', 'jeans', 'boots'],
  ['beanie-b', 'puffer', 'tee-b', 'jeans', 'sneakers'],
];
const T = {
  ru: { h1: 'Соберите образ в 3D.', sub: 'Меняйте шапку, куртку, кофту, низ и обувь — манекен переоденется сразу. Крутите его пальцем или мышкой.', hint: '⟲ ТЯНИТЕ, ЧТОБЫ ПОВЕРНУТЬ', ready: 'Готовые образы', rand: '🎲 Случайный образ', bag: 'Корзина', nLooks: 'Образы', nCat: 'Каталог',
    rib: '3D демо-сайт · бренд KÖSHE вымышленный · одежда смоделирована кодом · сделано в <a href="https://nn16nn.github.io/demo/uslugi/">Nurbol Dev</a>',
    slots: { head: 'Шапка', outer: 'Куртка', top: 'Кофта', bottom: 'Низ', shoes: 'Обувь' }, sum: 'Сумма', disc: 'Скидка 15% за 3+ вещи', total: 'Итого', add: 'Весь образ в корзину', added: 'Образ в корзине ✓', link: 'Ссылка на образ', copied: 'Ссылка скопирована', cat: '2D каталог', free: '—',
    empty: 'Корзина пуста. Соберите образ на манекене.', checkout: 'Оформить в WhatsApp', rm: 'Убрать', pieces: n => `${n} вещ.` },
  kk: { h1: '3D-де образ құрастырыңыз.', sub: 'Бөрікті, куртканы, кофтаны, шалбарды және аяқ киімді ауыстырыңыз — манекен бірден киінеді. Саусақпен не тышқанмен айналдырыңыз.', hint: '⟲ БҰРУ ҮШІН ТАРТЫҢЫЗ', ready: 'Дайын образдар', rand: '🎲 Кездейсоқ образ', bag: 'Себет', nLooks: 'Образдар', nCat: 'Каталог',
    rib: '3D демо-сайт · KÖSHE бренді ойдан шығарылған · киім кодпен модельденген · <a href="https://nn16nn.github.io/demo/uslugi/">Nurbol Dev</a> жасаған',
    slots: { head: 'Бөрік', outer: 'Куртка', top: 'Кофта', bottom: 'Асты', shoes: 'Аяқ киім' }, sum: 'Сомасы', disc: '3+ затқа 15% жеңілдік', total: 'Барлығы', add: 'Бүкіл образ себетке', added: 'Образ себетте ✓', link: 'Образ сілтемесі', copied: 'Сілтеме көшірілді', cat: '2D каталог', free: '—',
    empty: 'Себет бос. Манекенге образ құрастырыңыз.', checkout: 'WhatsApp арқылы рәсімдеу', rm: 'Алып тастау', pieces: n => `${n} зат` },
};
const t = k => T[L][k];

/* ================= state ================= */
let sel = LOOKS[0].slice();
let tab = 'outer', lookIdx = 0;
(() => { const m = location.hash.match(/o=([\w.-]+)/); if (m) { const ids = m[1].split('.'); if (ids.length === 5 && ids.every((id, i) => BYID[id] && BYID[id].slot === SLOTS[i])) { sel = ids; lookIdx = -1; } } })();
const bag = (() => { try { return JSON.parse(localStorage.getItem('koshe3d-bag') || '[]'); } catch (e) { return []; } })();
const saveBag = () => { try { localStorage.setItem('koshe3d-bag', JSON.stringify(bag)); } catch (e) {} };

/* ================= renderer / scene ================= */
const canvas = $('#c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, 1, .05, 50);
scene.add(new THREE.HemisphereLight(0xffffff, 0xb9b3a9, 1.15));
const key = new THREE.DirectionalLight(0xfff4e8, 2.3); key.position.set(2.2, 4.2, 3); key.castShadow = true;
key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -1.2, right: 1.2, top: 2.2, bottom: -.3, near: .5, far: 10 }); key.shadow.bias = -.0005; key.shadow.radius = 4;
scene.add(key);
const fill = new THREE.DirectionalLight(0xe8eeff, .55); fill.position.set(-3, 2, 1.5); scene.add(fill);
const rim = new THREE.DirectionalLight(0xffffff, 1.1); rim.position.set(-.5, 3, -4); scene.add(rim);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.ShadowMaterial({ opacity: .16 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -.05; floor.receiveShadow = true; scene.add(floor);
const podium = new THREE.Mesh(new THREE.CylinderGeometry(.5, .52, .05, 64), new THREE.MeshStandardMaterial({ color: 0xf2f1ed, roughness: .9 }));
podium.position.y = -.025; podium.receiveShadow = true; scene.add(podium);
const ringM = new THREE.Mesh(new THREE.TorusGeometry(.505, .004, 8, 96), new THREE.MeshStandardMaterial({ color: 0x1f4d3a, roughness: .5 }));
ringM.rotation.x = Math.PI / 2; ringM.position.y = .001; scene.add(ringM);

/* ================= geometry helpers ================= */
const DEPTH = .68;
const BODY = [[.86, .162], [.95, .174], [1.02, .17], [1.1, .148], [1.2, .158], [1.3, .18], [1.38, .19], [1.43, .175], [1.47, .13], [1.5, .078], [1.54, .055]];
function prof(keys, y) {
  if (y <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (y <= keys[i][0]) { const [y0, r0] = keys[i - 1], [y1, r1] = keys[i], k = (y - y0) / (y1 - y0), s = k * k * (3 - 2 * k); return r0 + (r1 - r0) * s; }
  return keys[keys.length - 1][1];
}
// torso-like shell around the body profile; u=0 is the front (+z)
function shell({ y0, y1, d = .01, extra = () => 0, segY = 64, segA = 56 }) {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= segY; j++) {
    const v = j / segY, y = y0 + (y1 - y0) * v, r = prof(BODY, y) + extra(y);
    for (let i = 0; i <= segA; i++) { const u = i / segA, a = u * Math.PI * 2; pos.push(Math.sin(a) * (r + d), y, Math.cos(a) * (r * DEPTH + d)); uv.push(u, v); }
  }
  for (let j = 0; j < segY; j++) for (let i = 0; i < segA; i++) { const a = j * (segA + 1) + i, b = a + segA + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
// tapered tube along a curve; rad(t) gives radius; u around, v along
function tube(curve, rad, { seg = 28, radial = 20, t0 = 0, t1 = 1 } = {}) {
  const pos = [], uv = [], idx = [];
  const fr = curve.computeFrenetFrames(seg, false);
  for (let j = 0; j <= seg; j++) {
    const tt = t0 + (t1 - t0) * j / seg, P = curve.getPointAt(tt), T0 = curve.getTangentAt(tt);
    const N = new THREE.Vector3(0, 0, 1).cross(T0).normalize(); if (N.lengthSq() < .1) N.copy(fr.normals[j]);
    const B = new THREE.Vector3().crossVectors(T0, N).normalize(), r = rad(tt);
    for (let i = 0; i <= radial; i++) { const a = i / radial * Math.PI * 2; pos.push(P.x + r * (Math.cos(a) * N.x + Math.sin(a) * B.x), P.y + r * (Math.cos(a) * N.y + Math.sin(a) * B.y), P.z + r * (Math.cos(a) * N.z + Math.sin(a) * B.z)); uv.push(i / radial, j / seg); }
  }
  for (let j = 0; j < seg; j++) for (let i = 0; i < radial; i++) { const a = j * (radial + 1) + i, b = a + radial + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const lerpArr = (arr, x) => { const f = x * (arr.length - 1), i = Math.min(arr.length - 2, Math.floor(f)), k = f - i; return arr[i] + (arr[i + 1] - arr[i]) * k; };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const ARM = s => new THREE.CatmullRomCurve3([V(s * .175, 1.43, 0), V(s * .225, 1.40, -.005), V(s * .27, 1.24, -.012), V(s * .292, 1.12, -.01), V(s * .318, 1.0, .01), V(s * .335, .9, .02)]);
const LEG = (s, hem = .08) => new THREE.CatmullRomCurve3([V(s * .086, 1.0, 0), V(s * .09, .78, .005), V(s * .095, .52, .012), V(s * .097, .3, .004), V(s * .098, hem, 0)]);

/* ================= textures ================= */
const texCache = new Map();
function canvasTex(keyStr, draw, rep = [1, 1]) {
  if (texCache.has(keyStr)) return texCache.get(keyStr);
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); draw(g, 512, 512);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(rep[0], rep[1]); tx.anisotropy = 4;
  texCache.set(keyStr, tx); return tx;
}
const shade = (hex, k) => { const c = new THREE.Color(hex); const h = {}; c.getHSL(h); c.setHSL(h.h, h.s, Math.max(0, Math.min(1, h.l + k))); return '#' + c.getHexString(); };
function noise(g, W, H, n, a) { for (let i = 0; i < n; i++) { g.fillStyle = Math.random() < .5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`; g.fillRect(Math.random() * W, Math.random() * H, 1 + Math.random() * 2, 1 + Math.random() * 2); } }
function ornament(g, y, h, W, col) {
  g.save(); g.strokeStyle = col; g.lineWidth = h * .12; g.lineCap = 'round';
  const s = h * .8; for (let x = s * .6; x < W + s; x += s * 1.6) {
    const cy = y + h / 2; g.beginPath(); g.arc(x - s * .3, cy, s * .28, Math.PI * .1, Math.PI * 1.6); g.stroke();
    g.beginPath(); g.arc(x + s * .3, cy, s * .28, Math.PI * 1.4, Math.PI * .9 + Math.PI * 2, false); g.stroke();
    g.beginPath(); g.moveTo(x, cy + s * .35); g.lineTo(x, cy - s * .2); g.stroke();
  }
  g.restore();
}
// pattern: cotton | knit | denim | nylon | fleece | wool | quilt | puffer
function fabric(pattern, col, o = {}) {
  const k = [pattern, col, JSON.stringify(o)].join('|');
  return canvasTex(k, (g, W, H) => {
    g.fillStyle = col; g.fillRect(0, 0, W, H);
    if (pattern === 'knit') { for (let x = 0; x < W; x += 8) { g.fillStyle = x % 16 ? shade(col, -.04) : shade(col, .03); g.fillRect(x, 0, 4, H); } noise(g, W, H, 2500, .05); }
    else if (pattern === 'denim') { const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, 'rgba(0,0,0,.08)'); gr.addColorStop(.5, 'rgba(255,255,255,.1)'); gr.addColorStop(1, 'rgba(0,0,0,.08)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1; for (let i = -H; i < W; i += 5) { g.beginPath(); g.moveTo(i, H); g.lineTo(i + H, 0); g.stroke(); } noise(g, W, H, 4000, .06); }
    else if (pattern === 'nylon') { const gr = g.createLinearGradient(0, 0, W, 0); [0, .25, .5, .75, 1].forEach((p, i) => gr.addColorStop(p, i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.05)')); g.fillStyle = gr; g.fillRect(0, 0, W, H); noise(g, W, H, 1500, .03); }
    else if (pattern === 'fleece') { noise(g, W, H, 9000, .05); }
    else if (pattern === 'wool') { noise(g, W, H, 7000, .06); g.strokeStyle = 'rgba(255,255,255,.04)'; for (let y = 0; y < H; y += 6) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 3); g.stroke(); } }
    else if (pattern === 'quilt') { g.strokeStyle = shade(col, -.08); g.lineWidth = 3; const s = 46; for (let i = -H; i < W + H; i += s) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + H, H); g.stroke(); g.beginPath(); g.moveTo(i, H); g.lineTo(i + H, 0); g.stroke(); }
      g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 1; for (let i = -H + 4; i < W + H; i += s) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + H, H); g.stroke(); } noise(g, W, H, 3000, .05); }
    else if (pattern === 'puffer') { const n = o.baffles || 9; for (let b = 0; b < n; b++) { const y0 = b * H / n, gr = g.createLinearGradient(0, y0, 0, y0 + H / n); gr.addColorStop(0, shade(col, -.12)); gr.addColorStop(.45, shade(col, .06)); gr.addColorStop(1, shade(col, -.14)); g.fillStyle = gr; g.fillRect(0, y0, W, H / n); } noise(g, W, H, 1500, .03); }
    else noise(g, W, H, 3500, .04);
    // bands: [v0,v1,color,'rib'|'gold'|'solid']
    (o.bands || []).forEach(([v0, v1, c, kind]) => { const y = (1 - v1) * H, h = (v1 - v0) * H; g.fillStyle = c; g.fillRect(0, y, W, h);
      if (kind === 'rib') for (let x = 0; x < W; x += 6) { g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(x, y, 2, h); }
      if (kind === 'gold') { g.fillStyle = shade(c, -.25); g.fillRect(0, y, W, 2); g.fillRect(0, y + h - 2, W, 2); ornament(g, y + h * .15, h * .7, W, '#3b2a0e'); } });
    // front opening showing the layer underneath, with a placket edge
    if (o.front) { const f = o.fw || .06; g.fillStyle = o.front; g.fillRect(0, 0, f * W, H); g.fillRect((1 - f) * W, 0, f * W, H);
      g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(f * W, 0, 3, H); g.fillRect((1 - f) * W - 3, 0, 3, H);
      if (o.frontBand) { const [v0, v1, c] = o.frontBand; g.fillStyle = c; g.fillRect(f * W, (1 - v1) * H, 8, (v1 - v0) * H); g.fillRect((1 - f) * W - 8, (1 - v1) * H, 8, (v1 - v0) * H); } }
    if (o.zip) { g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, 3, H); g.fillRect(W - 3, 0, 3, H); }
    if (o.seams) { g.strokeStyle = o.seams; g.lineWidth = 2; g.setLineDash([6, 5]); o.seamV.forEach(v => { g.beginPath(); g.moveTo(0, (1 - v) * H); g.lineTo(W, (1 - v) * H); g.stroke(); }); g.setLineDash([]); }
  });
}
const mats = new Map();
function mat(color, rough = .8, map = null, extra = {}) {
  const k = color + rough + (map ? map.uuid : '') + JSON.stringify(extra);
  if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: map ? 0xffffff : color, roughness: rough, metalness: 0, map, side: THREE.DoubleSide, ...extra }));
  return mats.get(k);
}
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; return o; };

/* ================= mannequin ================= */
const SKIN = new THREE.MeshStandardMaterial({ color: 0xd9d1c7, roughness: .55, metalness: 0 });
const man = new THREE.Group(); scene.add(man);
(() => {
  man.add(mesh(shell({ y0: .84, y1: 1.54, d: 0 }), SKIN));
  [-1, 1].forEach(s => {
    man.add(mesh(tube(ARM(s), tt => lerpArr([.05, .048, .042, .038, .032, .028], tt)), SKIN));
    const hand = mesh(new THREE.SphereGeometry(1, 20, 16), SKIN); hand.scale.set(.03, .055, .022); const w = ARM(s).getPointAt(1); hand.position.set(w.x + s * .005, w.y - .04, w.z); man.add(hand);
    man.add(mesh(tube(LEG(s), tt => lerpArr([.086, .076, .058, .056, .04], tt)), SKIN));
  });
  const neck = mesh(new THREE.CylinderGeometry(.045, .05, .14, 24), SKIN); neck.position.y = 1.56; man.add(neck);
  const head = mesh(new THREE.SphereGeometry(1, 40, 32), SKIN); head.scale.set(.092, .118, .104); head.position.y = 1.7; man.add(head);
  const hip = mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), SKIN); hip.scale.set(.162, .07, .162 * DEPTH); hip.position.y = .86; man.add(hip);
})();

/* ================= garment builders ================= */
function sleeves(grp, m, radFn, t1 = 1, add = 0) { [-1, 1].forEach(s => grp.add(mesh(tube(ARM(s), tt => radFn(tt) + add, { t0: 0, t1 }), m))); }
const topSleeve = tt => lerpArr([.062, .06, .054, .05, .046, .042], tt);
function buildTop(id, cover) {
  const it = BYID[id], g = new THREE.Group();
  if (id.startsWith('tee')) {
    const m = mat(0, .9, fabric('cotton', it.c, { bands: [[.97, 1, shade(it.c, -.06), 'rib']] }));
    g.add(mesh(shell({ y0: .9, y1: 1.505, d: .008 }), m));
    sleeves(g, m, tt => lerpArr([.064, .062], tt / .42 > 1 ? 1 : tt / .42), .42);
    const col = mesh(new THREE.TorusGeometry(.078, .008, 8, 40), m); col.rotation.x = Math.PI / 2; col.scale.z = 1; col.position.y = 1.505; col.scale.set(1, DEPTH + .12, 1); g.add(col);
  } else if (id === 'hoodie') {
    const m = mat(0, .95, fabric('fleece', it.c, { bands: [[0, .06, shade(it.c, -.05), 'rib']] }));
    const ms = mat(0, .95, fabric('fleece', it.c, { bands: [[.9, 1, shade(it.c, -.05), 'rib']] }));
    g.add(mesh(shell({ y0: .86, y1: 1.505, d: .022, extra: y => y < 1.0 ? .008 : 0 }), m));
    sleeves(g, ms, topSleeve, 1, .006);
    if (!cover) {
      const pocket = mesh(new THREE.BoxGeometry(.2, .1, .006), mat(shade(it.c, -.03), .95)); pocket.position.set(0, .99, .136); pocket.rotation.x = -.05; g.add(pocket);
      [-1, 1].forEach(s => { const str = mesh(new THREE.CylinderGeometry(.004, .004, .13, 6), mat('#efe8dc', .8)); str.position.set(s * .035, 1.4, .135); str.rotation.x = .12; g.add(str); });
    }
    const hood = mesh(new THREE.SphereGeometry(1, 32, 20, Math.PI * 1.17, Math.PI * .66, Math.PI * .08, Math.PI * .6), m); hood.scale.set(.122, .14, .11); hood.position.set(0, 1.585, -.06); hood.rotation.x = .25; g.add(hood);
    const hring = mesh(new THREE.TorusGeometry(.105, .024, 10, 40), m); hring.rotation.x = Math.PI / 2 + .25; hring.scale.y = DEPTH + .2; hring.position.set(0, 1.52, -.01); g.add(hring);
  } else if (id === 'knit') {
    const m = mat(0, 1, fabric('knit', it.c, { bands: [[0, .07, shade(it.c, -.03), 'rib']] }));
    const ms = mat(0, 1, fabric('knit', it.c, { bands: [[.9, 1, shade(it.c, -.03), 'rib']] }));
    g.add(mesh(shell({ y0: .9, y1: 1.51, d: .015 }), m)); sleeves(g, ms, topSleeve, 1, .002);
    const col = mesh(new THREE.TorusGeometry(.082, .012, 8, 40), ms); col.rotation.x = Math.PI / 2; col.position.y = 1.51; col.scale.set(1, DEPTH + .12, 1); g.add(col);
  }
  return g;
}
function buildOuter(id, inner) {
  const it = BYID[id], g = new THREE.Group(); if (it.none) return g;
  const ic = BYID[inner].c;
  if (id === 'bomber') {
    const rib = shade(it.c, -.12);
    const m = mat(0, .55, fabric('nylon', it.c, { front: ic, fw: .032, bands: [[0, .07, rib, 'rib']] }));
    g.add(mesh(shell({ y0: .9, y1: 1.49, d: .042, extra: y => y < 1.0 ? -.01 * (1 - (y - .9) / .1) : 0 }), m));
    sleeves(g, mat(0, .55, fabric('nylon', it.c, { bands: [[.91, 1, rib, 'rib']] })), topSleeve, .99, .022);
    const col = mesh(new THREE.TorusGeometry(.095, .016, 10, 48, Math.PI * 1.7), mat(0, .9, fabric('knit', rib))); col.rotation.set(Math.PI / 2, 0, Math.PI / 2 + Math.PI * .15); col.position.y = 1.49; col.scale.set(1, DEPTH + .14, 1); g.add(col);
    const zipP = mesh(new THREE.BoxGeometry(.012, .02, .006), mat('#b9b9b4', .3, null, { metalness: .9 })); zipP.position.set(.03, 1.36, .155); g.add(zipP);
  } else if (id === 'blazer') {
    const m = mat(0, .75, fabric('wool', it.c, { front: ic, fw: .045 }));
    g.add(mesh(shell({ y0: .76, y1: 1.49, d: .036, extra: y => (y < .95 ? (.95 - y) * .12 : 0) + (y > 1.38 && y < 1.46 ? .006 : 0) }), m));
    sleeves(g, mat(0, .75, fabric('wool', it.c)), topSleeve, .97, .02);
    [-1, 1].forEach(s => {
      const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(s * .075, .2); sh.lineTo(s * .03, .23); sh.lineTo(0, .07); sh.closePath();
      const lap = mesh(new THREE.ExtrudeGeometry(sh, { depth: .008, bevelEnabled: false }), mat(shade(it.c, .03), .6)); lap.position.set(s * .028, 1.22, .145); lap.rotation.x = -.18; g.add(lap);
    });
    [1.05, .98].forEach(y => { const b = mesh(new THREE.CylinderGeometry(.009, .009, .006, 16), mat('#0a0a0a', .3)); b.rotation.x = Math.PI / 2; b.position.set(.05, y, .17); g.add(b); });
  } else if (id === 'denim') {
    const m = mat(0, .85, fabric('denim', it.c, { front: ic, fw: .03, bands: [[0, .08, shade(it.c, -.04), 'solid']], seams: '#d9b36a', seamV: [.08, .62] }));
    g.add(mesh(shell({ y0: .9, y1: 1.49, d: .034 }), m));
    sleeves(g, mat(0, .85, fabric('denim', it.c, { bands: [[.9, 1, shade(it.c, -.04), 'solid']], seams: '#d9b36a', seamV: [.9] })), topSleeve, .97, .016);
    [-1, 1].forEach(s => { const p = mesh(new THREE.BoxGeometry(.075, .07, .01), mat(0, .85, fabric('denim', shade(it.c, -.02)))); p.position.set(s * .1, 1.3, .148); p.rotation.y = s * .32; g.add(p);
      const bt = mesh(new THREE.CylinderGeometry(.007, .007, .006, 12), mat('#b88a3e', .35, null, { metalness: .8 })); bt.rotation.x = Math.PI / 2; bt.position.set(s * .1, 1.315, .156); bt.rotation.y = s * .32; g.add(bt); });
    const col = mesh(new THREE.TorusGeometry(.098, .02, 8, 48, Math.PI * 1.6), mat(0, .85, fabric('denim', it.c))); col.rotation.set(Math.PI / 2, 0, Math.PI / 2 + Math.PI * .2); col.position.y = 1.485; col.scale.set(1, DEPTH + .16, 1); g.add(col);
  } else if (id === 'shapan') {
    const gold = '#c9a24a';
    const m = mat(0, .5, fabric('quilt', it.c, { front: ic, fw: .03, bands: [[0, .07, gold, 'gold']], frontBand: [0, 1, gold] }));
    g.add(mesh(shell({ y0: .82, y1: 1.48, d: .044, extra: y => y < .95 ? (.95 - y) * .05 : 0 }), m));
    sleeves(g, mat(0, .5, fabric('quilt', it.c, { bands: [[.88, 1, gold, 'gold']] })), topSleeve, .98, .022);
    const col = mesh(new THREE.CylinderGeometry(.09, .1, .06, 48, 1, true, Math.PI * .12, Math.PI * 1.76), mat(0, .45, fabric('quilt', gold, { bands: [[0, 1, gold, 'gold']] }), { metalness: .25 }));
    col.position.y = 1.505; col.scale.z = DEPTH + .14; g.add(col);
    [1.38, 1.26, 1.14, 1.02].forEach(y => { const b = mesh(new THREE.SphereGeometry(.009, 12, 8), mat('#151515', .4)); b.position.set(.042, y, prof(BODY, y) * DEPTH + .05); g.add(b); });
  } else if (id === 'puffer') {
    const m = mat(0, .45, fabric('puffer', it.c, { baffles: 13, zip: 1 }));
    const ridge = y => .012 * Math.abs(Math.sin((y - .42) / (1.47 - .42) * Math.PI * 13));
    g.add(mesh(shell({ y0: .42, y1: 1.47, d: .06, extra: y => (y < .95 ? (.95 - y) * .16 : 0) + ridge(y) }), m));
    sleeves(g, mat(0, .45, fabric('puffer', it.c, { baffles: 9 })), tt => topSleeve(tt) + .012 * Math.abs(Math.sin(tt * Math.PI * 9)), .99, .04);
    const col = mesh(new THREE.TorusGeometry(.11, .04, 14, 48), m); col.rotation.x = Math.PI / 2; col.position.y = 1.5; col.scale.set(1, DEPTH + .2, 1); g.add(col);
  }
  return g;
}
function buildBottom(id) {
  const it = BYID[id], g = new THREE.Group();
  const P = {
    jeans: { pat: 'denim', r: [.098, .088, .07, .066, .062], hem: .085, rough: .85 },
    baggy: { pat: 'denim', r: [.112, .108, .102, .1, .098], hem: .04, rough: .85 },
    cargo: { pat: 'cotton', r: [.104, .096, .082, .074, .066], hem: .1, rough: .9 },
    trousers: { pat: 'wool', r: [.104, .1, .1, .106, .112], hem: .03, rough: .75 },
  }[id];
  const belt = id === 'trousers' ? '#151515' : shade(it.c, -.04);
  const m = mat(0, P.rough, fabric(P.pat, it.c, { bands: [[.82, 1, belt, 'solid']], seams: P.pat === 'denim' ? '#c9a15a' : null, seamV: [.8] }));
  g.add(mesh(shell({ y0: .84, y1: 1.03, d: .016 }), m));
  const ml = mat(0, P.rough, fabric(P.pat, it.c, P.pat === 'denim' ? { seams: '#c9a15a', seamV: [.03] } : {}));
  const crotch = mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), ml); crotch.scale.set(.18, .1, .18 * DEPTH + .018); crotch.position.y = .855; g.add(crotch);
  [-1, 1].forEach(s => {
    g.add(mesh(tube(LEG(s, P.hem), tt => lerpArr(P.r, tt)), ml));
    if (id === 'cargo') { const pk = mesh(new THREE.BoxGeometry(.012, .11, .09), mat(shade(it.c, -.03), .9)); pk.position.set(s * .192, .7, .01); g.add(pk); }
    if (id === 'trousers') { const cr = mesh(new THREE.BoxGeometry(.003, .82, .003), mat(shade(it.c, -.1), .7)); cr.position.set(s * .094, .5, .11); cr.rotation.z = s * -.008; g.add(cr); }
  });
  if (id === 'cargo') [-1, 1].forEach(s => { const cuff = mesh(new THREE.TorusGeometry(.068, .012, 8, 24), mat(shade(it.c, -.04), .9)); cuff.rotation.x = Math.PI / 2; cuff.position.set(s * .098, .11, 0); g.add(cuff); });
  return g;
}
function buildShoes(id) {
  const it = BYID[id], g = new THREE.Group();
  const up = { sneakers: [.6, '#f3f3f1', '#ffffff'], suede: [1, '#7b5739', '#eee6d6'], loafers: [.25, '#141414', '#2a1a10'], boots: [.35, '#1a1715', '#0e0d0c'] }[id];
  const mU = new THREE.MeshStandardMaterial({ color: up[1], roughness: up[0] }), mS = new THREE.MeshStandardMaterial({ color: up[2], roughness: .7 });
  [-1, 1].forEach(s => {
    const low = id === 'loafers';
    const u = mesh(new THREE.CapsuleGeometry(.046, .15, 8, 20), mU); u.rotation.x = Math.PI / 2; u.scale.set(s ? .9 : .9, 1, low ? .6 : .8); u.position.set(s * .1, low ? .045 : .055, .05); g.add(u);
    const so = mesh(new THREE.CapsuleGeometry(.05, .16, 6, 20), mS); so.rotation.x = Math.PI / 2; so.scale.set(1, 1, .3); so.position.set(s * .1, .014, .05); g.add(so);
    if (id === 'boots') { const sh = mesh(new THREE.CylinderGeometry(.056, .052, .16, 24), mU); sh.position.set(s * .099, .14, .0); g.add(sh); }
    if (id === 'sneakers' || id === 'suede') { for (let k = 0; k < 4; k++) { const lc = mesh(new THREE.BoxGeometry(.05, .005, .006), new THREE.MeshStandardMaterial({ color: id === 'suede' ? '#efe6d6' : '#dcdcd8' })); lc.position.set(s * .1, .098 - k * .004, .06 + k * .022); lc.rotation.x = -.5; g.add(lc); } }
    if (id === 'loafers') { const strap = mesh(new THREE.BoxGeometry(.07, .012, .02), mS); strap.position.set(s * .1, .072, .085); g.add(strap); }
  });
  return g;
}
function buildHead(id) {
  const it = BYID[id], g = new THREE.Group(); if (it.none) return g;
  const m = mat(0, 1, fabric('knit', it.c));
  const cap = mesh(new THREE.SphereGeometry(1, 36, 24, 0, Math.PI * 2, 0, Math.PI * .52), m); cap.scale.set(.1, .128, .112); cap.position.y = 1.725; g.add(cap);
  const cuff = mesh(new THREE.CylinderGeometry(.102, .104, .05, 40, 1, true), mat(0, 1, fabric('knit', shade(it.c, -.03)))); cuff.position.y = 1.735; cuff.scale.z = 1.1; g.add(cuff);
  return g;
}

/* ================= dress / swap ================= */
const layers = { head: null, outer: null, top: null, bottom: null, shoes: null };
const pops = [];
function place(slot, grp, animate) {
  if (layers[slot]) { man.remove(layers[slot]); }
  layers[slot] = grp; man.add(grp);
  if (animate && !RM) { grp.scale.set(1.08, 1.02, 1.08); pops.push({ g: grp, t: 0 }); }
}
function dress(changed = SLOTS, animate = false) {
  const [h, o, tp, b, s] = sel, hasOuter = !BYID[o].none;
  if (changed.includes('head')) place('head', buildHead(h), animate);
  if (changed.includes('top') || changed.includes('outer')) place('top', buildTop(tp, hasOuter), changed.includes('top') && animate);
  if (changed.includes('outer') || changed.includes('top')) place('outer', buildOuter(o, tp), changed.includes('outer') && animate);
  if (changed.includes('bottom')) place('bottom', buildBottom(b), animate);
  if (changed.includes('shoes')) place('shoes', buildShoes(s), animate);
  // a long puffer hides the hoodie pocket/strings and the upper legs
  history.replaceState(null, '', '#o=' + sel.join('.'));
}

/* ================= camera / orbit ================= */
const cam = { yaw: .45, pitch: .12, dist: 4.2, ty: .95, tYaw: .45, tPitch: .12, tDist: 4.2, tTy: .95, vy: 0 };
let lastInput = -1e9, dragging = null;
const pts = new Map();
const FOCUS = { head: [1.62, 1.9], outer: [1.18, 2.9], top: [1.22, 2.6], bottom: [.55, 3.0], shoes: [.12, 1.9], full: [.95, 4.2] };
function focus(k) { const [y, d] = FOCUS[k]; cam.tTy = y; cam.tDist = d * aspectK(); }
const aspectK = () => { const a = canvas.clientWidth / Math.max(1, canvas.clientHeight); return a < .9 ? 1.22 : a < 1.2 ? 1.12 : 1; };
canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); dragging = [e.clientX, e.clientY]; lastInput = performance.now(); });
canvas.addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId)) return; const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (cam._pd) cam.tDist = Math.min(6.5, Math.max(1.4, cam.tDist * cam._pd / d)); cam._pd = d; return; }
  const dx = e.clientX - prev[0], dy = e.clientY - prev[1]; cam.tYaw -= dx * .009; cam.tPitch = Math.min(.7, Math.max(-.2, cam.tPitch + dy * .005)); cam.vy = -dx * .009; lastInput = performance.now();
});
const up = e => { pts.delete(e.pointerId); cam._pd = 0; if (!pts.size) dragging = null; };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
canvas.addEventListener('wheel', e => { e.preventDefault(); cam.tDist = Math.min(6.5, Math.max(1.4, cam.tDist * (1 + Math.sign(e.deltaY) * .1))); lastInput = performance.now(); }, { passive: false });
$('#zin').onclick = () => { cam.tDist = Math.max(1.4, cam.tDist * .8); lastInput = performance.now(); };
$('#zout').onclick = () => { cam.tDist = Math.min(6.5, cam.tDist * 1.25); lastInput = performance.now(); };
$('#zfull').onclick = () => { focus('full'); lastInput = performance.now(); };
addEventListener('keydown', e => { if (e.target.closest('input,textarea')) return; if (e.key === 'ArrowLeft') cam.tYaw += .3; if (e.key === 'ArrowRight') cam.tYaw -= .3; });

function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h;
  const panel = innerWidth > 820 ? 400 : 0; if (panel) camera.setViewOffset(w, h, panel / 2 - 120 * (w > 1100 ? 0 : 0), 0, w, h); else camera.clearViewOffset();
  camera.updateProjectionMatrix();
}
addEventListener('resize', () => { resize(); focus('full'); });

/* ================= loop ================= */
let last = performance.now();
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!dragging) { cam.tYaw += cam.vy; cam.vy *= .92; if (now - lastInput > 4000 && !RM) cam.tYaw += dt * .25; }
  const k = 1 - Math.pow(.0025, dt);
  cam.yaw += (cam.tYaw - cam.yaw) * k; cam.pitch += (cam.tPitch - cam.pitch) * k; cam.dist += (cam.tDist - cam.dist) * k; cam.ty += (cam.tTy - cam.ty) * k;
  camera.position.set(Math.sin(cam.yaw) * Math.cos(cam.pitch) * cam.dist, cam.ty + Math.sin(cam.pitch) * cam.dist, Math.cos(cam.yaw) * Math.cos(cam.pitch) * cam.dist);
  camera.lookAt(0, cam.ty, 0);
  for (let i = pops.length - 1; i >= 0; i--) { const p = pops[i]; p.t += dt / .45; const e = p.t >= 1 ? 1 : 1 - Math.pow(1 - p.t, 3) * Math.cos(p.t * 6); const s = 1 + (1 - Math.min(1, e)) * .08; p.g.scale.set(s, 1 + (s - 1) * .25, s); if (p.t >= 1) { p.g.scale.set(1, 1, 1); pops.splice(i, 1); } }
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

/* ================= UI ================= */
function renderTabs() {
  $('#tabs').innerHTML = SLOTS.map((s, i) => { const it = BYID[sel[i]]; return `<button role="tab" aria-selected="${s === tab}" class="${s === tab ? 'on' : ''}" data-s="${s}"><i style="background:${it.none ? 'transparent' : it.c}"></i>${t('slots')[s]}</button>`; }).join('');
  [...$('#tabs').children].forEach(b => b.onclick = () => { tab = b.dataset.s; renderTabs(); renderList(); focus(tab); lastInput = performance.now(); });
}
function swStyle(it) { return it.none ? 'background:repeating-linear-gradient(45deg,#fff 0 6px,#eee 6px 12px)' : `background:radial-gradient(circle at 30% 30%,${shade(it.c, .1)},${it.c} 60%,${shade(it.c, -.12)})`; }
function renderList() {
  const i = SLOTS.indexOf(tab);
  $('#list').innerHTML = ITEMS[tab].map(it => `<button class="opt ${sel[i] === it.id ? 'on' : ''}" data-id="${it.id}"><span class="sw" style="${swStyle(it)}"></span><span><b>${it[L]}</b><small>${t('slots')[tab]}</small></span><span class="pr">${it.p ? fmt(it.p) : t('free')}</span></button>`).join('');
  [...$('#list').children].forEach(b => b.onclick = () => choose(tab, b.dataset.id));
}
function choose(slot, id) {
  const i = SLOTS.indexOf(slot); if (sel[i] === id) return; sel[i] = id; lookIdx = LOOKS.findIndex(l => l.every((x, k) => x === sel[k]));
  dress([slot], true); renderTabs(); renderList(); renderSum(); renderLooks(); focus(slot); lastInput = performance.now();
}
function paid() { return sel.map(id => BYID[id]).filter(it => it.p); }
function totals() { const items = paid(), sum = items.reduce((a, it) => a + it.p, 0), disc = items.length >= 3 ? Math.round(sum * .15 / 100) * 100 : 0; return { items, sum, disc, total: sum - disc }; }
function renderSum() {
  const { items, sum, disc, total } = totals();
  $('#sum').innerHTML = `<div class="row m"><span>${t('sum')} · ${t('pieces')(items.length)}</span><span>${fmt(sum)}</span></div>${disc ? `<div class="row s"><span>${t('disc')}</span><span>−${fmt(disc)}</span></div>` : ''}<div class="row t"><span>${t('total')}</span><span>${fmt(total)}</span></div><button class="cta" id="addAll">${t('add')}</button><div class="sub"><button id="share">${t('link')}</button><a href="../koshe/">${t('cat')}</a></div>`;
  $('#addAll').onclick = () => { const id = Date.now(); paid().forEach(it => bag.push({ id: it.id, set: id })); saveBag(); renderBag(); const b = $('#addAll'); b.classList.add('ok'); b.textContent = t('added'); toast(t('added')); setTimeout(() => { b.classList.remove('ok'); b.textContent = t('add'); }, 1600); };
  $('#share').onclick = async () => { try { await navigator.clipboard.writeText(location.href); toast(t('copied')); } catch (e) { toast(location.href); } };
}
function renderLooks() {
  $('#lk').innerHTML = LOOKS.map((l, i) => `<button class="${i === lookIdx ? 'on' : ''}" data-i="${i}">${String(i + 1).padStart(2, '0')}</button>`).join('');
  [...$('#lk').children].forEach(b => b.onclick = () => applyLook(+b.dataset.i));
}
function applyLook(i, list = LOOKS[i]) {
  const changed = SLOTS.filter((s, k) => sel[k] !== list[k]); sel = list.slice(); lookIdx = LOOKS.findIndex(l => l.every((x, k) => x === sel[k]));
  dress(changed.length ? changed : [], true); renderTabs(); renderList(); renderSum(); renderLooks(); focus('full'); lastInput = performance.now();
}
$('#rand').onclick = () => { let n; do { n = SLOTS.map(s => ITEMS[s][Math.floor(Math.random() * ITEMS[s].length)].id); } while (n.every((x, k) => x === sel[k])); applyLook(-1, n); };

/* bag */
function renderBag() {
  $('#bagN').textContent = bag.length;
  if (!bag.length) { $('#bagList').innerHTML = `<p class="empty">${t('empty')}</p>`; $('#bagF').innerHTML = ''; return; }
  $('#bagList').innerHTML = bag.map((b, i) => { const it = BYID[b.id]; return `<div class="bi"><span class="sw" style="${swStyle(it)}"></span><div><b>${it[L]}</b><small>${t('slots')[it.slot]}</small><br><button class="rm" data-i="${i}">${t('rm')}</button></div><span>${fmt(it.p)}</span></div>`; }).join('');
  [...$('#bagList').querySelectorAll('.rm')].forEach(r => r.onclick = () => { bag.splice(+r.dataset.i, 1); saveBag(); renderBag(); });
  const sets = {}; bag.forEach(b => (sets[b.set] = sets[b.set] || []).push(BYID[b.id].p));
  const sum = bag.reduce((a, b) => a + BYID[b.id].p, 0); let disc = 0; Object.values(sets).forEach(p => { if (p.length >= 3) disc += p.reduce((a, x) => a + x, 0) * .15; }); disc = Math.round(disc / 100) * 100;
  const msg = encodeURIComponent((L === 'kk' ? 'Сәлеметсіз бе! KÖSHE 3D (демо) тапсырысы:\n' : 'Здравствуйте! Заказ KÖSHE 3D (демо):\n') + bag.map(b => `• ${BYID[b.id][L]} — ${fmt(BYID[b.id].p)}`).join('\n') + `\n${t('total')}: ${fmt(sum - disc)}`);
  $('#bagF').innerHTML = `<div class="row"><span>${t('sum')}</span><span>${fmt(sum)}</span></div>${disc ? `<div class="row s"><span>${t('disc')}</span><span>−${fmt(disc)}</span></div>` : ''}<div class="row t"><span>${t('total')}</span><span>${fmt(sum - disc)}</span></div><a class="cta" href="https://wa.me/77066979772?text=${msg}" target="_blank" rel="noopener">${t('checkout')}</a>`;
}
let lastFocus = null;
function openBag() { lastFocus = document.activeElement; $('#bag').classList.add('on'); $('#bag').setAttribute('aria-hidden', 'false'); $('#scrim').classList.add('on'); setTimeout(() => $('#bag [data-close]').focus(), 50); }
function closeBag() { $('#bag').classList.remove('on'); $('#bag').setAttribute('aria-hidden', 'true'); $('#scrim').classList.remove('on'); if (lastFocus) lastFocus.focus(); }
$('#bagBtn').onclick = () => { renderBag(); openBag(); }; $('#scrim').onclick = closeBag; $('#bag [data-close]').onclick = closeBag;
addEventListener('keydown', e => { if (e.key === 'Escape') closeBag(); });
let tt; function toast(s) { const e = $('#toast'); e.textContent = s; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 1600); }
function setLang(l) {
  L = l; document.documentElement.lang = l === 'kk' ? 'kk' : 'ru';
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === l));
  document.querySelectorAll('[data-t]').forEach(e => { const v = T[l][e.dataset.t]; if (typeof v === 'string') e.innerHTML = v; });
  renderTabs(); renderList(); renderSum(); renderLooks(); renderBag();
}
document.querySelectorAll('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));

/* ================= start ================= */
resize(); dress(SLOTS, false); focus('full'); cam.dist = cam.tDist * 1.25; cam.ty = cam.tTy; setLang('ru');
requestAnimationFrame(t0 => { last = t0; frame(t0); setTimeout(() => $('#load').classList.add('off'), 250); });
window.__koshe = { sel: () => sel.slice(), choose, applyLook, cam };
