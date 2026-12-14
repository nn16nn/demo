// KÖSHE 3D — photo fitting room. Fictional brand demo by Nurbol Dev.
// Real AI model photos are cut out and split into "top" (head + outerwear) and "bottom" (trousers + shoes) layers,
// aligned by height and composited on a 3D podium, so any compatible top can be worn with any bottom.
import * as THREE from 'three';
import { initFX } from './fx3d.js';

const $ = s => document.querySelector(s);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = n => n.toLocaleString('ru-RU').replace(/ /g, ' ') + ' ₸';
const MOB = () => innerWidth <= 820;
let L = 'ru';

/* ---------------- data ---------------- */
const META = {"1":{"W":787,"H":1400,"t":45,"b":1344,"cx":395.5,"hem":0.46,"wst":0.46},"2":{"W":787,"H":1400,"t":38,"b":1358,"cx":397.0,"hem":0.516,"wst":0.52},"3":{"W":787,"H":1400,"t":37,"b":1346,"cx":388.0,"hem":0.46,"wst":0.46},"4":{"W":787,"H":1400,"t":43,"b":1364,"cx":381.5,"hem":0.46,"wst":0.46},"5":{"W":787,"H":1400,"t":48,"b":1341,"cx":411.0,"hem":0.497,"wst":0.5},"6":{"W":787,"H":1400,"t":37,"b":1366,"cx":368.5,"hem":0.72,"wst":0.73}};
const P = {
  bomber: { ru: 'Бомбер «Тұран»', kk: '«Тұран» бомбері', p: 34900, img: 'bomber' }, tee: { ru: 'Футболка Heavy 280', kk: 'Heavy 280 футболкасы', p: 9900, img: 'tee' },
  jeans: { ru: 'Джинсы прямые «Қара»', kk: '«Қара» түзу джинсы', p: 21900, img: 'jeans' }, sneakers: { ru: 'Кеды «Ақ»', kk: '«Ақ» кедтері', p: 32900, img: 'sneakers' },
  blazer: { ru: 'Блейзер оверсайз', kk: 'Оверсайз блейзер', p: 39900, img: 'blazer' }, knit: { ru: 'Джемпер «Сүт»', kk: '«Сүт» джемпері', p: 18900, img: 'knit' },
  trousers: { ru: 'Брюки широкие', kk: 'Кең шалбар', p: 24900, img: 'trousers' }, beanie: { ru: 'Шапка рубчик', kk: 'Рубчик бөрік', p: 6900, img: 'beanie' },
  hoodie: { ru: 'Худи «Құм»', kk: '«Құм» худиі', p: 22900, img: 'hoodie' }, cargo: { ru: 'Карго «Дала»', kk: '«Дала» карго', p: 23900, img: 'cargo' },
  denim: { ru: 'Джинсовка «Көк»', kk: '«Көк» джинс куртка', p: 27900, img: 'denimjacket' }, baggy: { ru: 'Джинсы baggy', kk: 'Baggy джинсы', p: 22900, img: 'baggy' },
  shapan: { ru: 'Куртка-шапан «Ою»', kk: '«Ою» шапан-куртка', p: 49900, img: 'shapan' }, puffer: { ru: 'Пуховик «Түйе»', kk: '«Түйе» пуховигі', p: 59900, img: 'puffer' },
};
const PIMG = k => `../ai-img/ks-p-${P[k].img}-s.jpg`;
const LOOK = {
  1: { g: 'm', top: ['bomber', 'tee'], bot: ['jeans', 'sneakers'], tn: { ru: 'Бомбер', kk: 'Бомбер' }, bn: { ru: 'Джинсы + кеды', kk: 'Джинсы + кед' } },
  3: { g: 'm', top: ['beanie', 'hoodie'], bot: ['cargo'], tn: { ru: 'Худи', kk: 'Худи' }, bn: { ru: 'Карго + замша', kk: 'Карго + күдері' } },
  5: { g: 'm', top: ['shapan'], bot: ['jeans'], tn: { ru: 'Шапан «Ою»', kk: '«Ою» шапан' }, bn: { ru: 'Джинсы + челси', kk: 'Джинсы + челси' } },
  2: { g: 'f', top: ['blazer', 'knit'], bot: ['trousers'], tn: { ru: 'Блейзер', kk: 'Блейзер' }, bn: { ru: 'Брюки + лоферы', kk: 'Шалбар + лофер' } },
  4: { g: 'f', top: ['denim', 'tee'], bot: ['baggy', 'sneakers'], tn: { ru: 'Джинсовка', kk: 'Джинсовка' }, bn: { ru: 'Baggy + кеды', kk: 'Baggy + кед' } },
  6: { g: 'f', top: ['beanie', 'puffer'], bot: ['sneakers'], tn: { ru: 'Пуховик', kk: 'Пуховик' }, bn: { ru: 'Брюки + кеды', kk: 'Шалбар + кед' } },
};
const G = { m: [1, 3, 5], f: [2, 4, 6] };
// open jackets show the model's own trousers at the waist, so they only pair with their own bottoms
const ok = (t, b) => LOOK[t].g === LOOK[b].g && (LOOK[t].g === 'm' || t === 6 || t === b);
const T = {
  ru: { h1: 'Переоденьте модель.', sub: 'Выберите верх и низ — модель переоденется прямо на подиуме. Крутите сцену пальцем или мышкой.', hint: '⟲ ТЯНИТЕ, ЧТОБЫ ОСМОТРЕТЬ', silk: '✋ Потяните шёлк, чтобы открыть образ', bag: 'Корзина', nLooks: 'Образы', nCat: 'Каталог',
    rib: '3D демо-сайт · бренд KÖSHE вымышленный · фото сгенерированы ИИ · сделано в <a href="https://nn16nn.github.io/demo/uslugi/">Nurbol Dev</a>',
    men: 'Мужское', women: 'Женское', topH: 'Верх', botH: 'Низ и обувь', inLook: 'Вещи в образе', onlyWith: 'только со своим верхом', sum: 'Сумма', disc: 'Скидка 15% за весь образ', total: 'Итого',
    add: 'Весь образ в корзину', added: 'Образ в корзине ✓', link: 'Ссылка на образ', copied: 'Ссылка скопирована', cat: '2D каталог', swapped: 'Низ подобран под этот верх',
    empty: 'Корзина пуста. Соберите образ на подиуме.', checkout: 'Оформить в WhatsApp', rm: 'Убрать', opts: n => `${n} вар.` },
  kk: { h1: 'Модельді киіндіріңіз.', sub: 'Үстін және астын таңдаңыз — модель подиумда бірден киінеді. Сахнаны саусақпен не тышқанмен айналдырыңыз.', hint: '⟲ ҚАРАУ ҮШІН ТАРТЫҢЫЗ', silk: '✋ Образды ашу үшін жібекті тартыңыз', bag: 'Себет', nLooks: 'Образдар', nCat: 'Каталог',
    rib: '3D демо-сайт · KÖSHE бренді ойдан шығарылған · суреттер ЖИ-мен жасалған · <a href="https://nn16nn.github.io/demo/uslugi/">Nurbol Dev</a> жасаған',
    men: 'Ерлер', women: 'Әйелдер', topH: 'Үсті', botH: 'Асты және аяқ киім', inLook: 'Образдағы заттар', onlyWith: 'тек өз үстімен', sum: 'Сомасы', disc: 'Бүкіл образға 15% жеңілдік', total: 'Барлығы',
    add: 'Бүкіл образ себетке', added: 'Образ себетте ✓', link: 'Образ сілтемесі', copied: 'Сілтеме көшірілді', cat: '2D каталог', swapped: 'Асты осы үстіне сай таңдалды',
    empty: 'Себет бос. Подиумда образ құрастырыңыз.', checkout: 'WhatsApp арқылы рәсімдеу', rm: 'Алып тастау', opts: n => `${n} нұсқа` },
};
const t = k => T[L][k];

/* ---------------- state ---------------- */
let gen = 'm', top = 1, bot = 1;
(() => { const m = location.hash.match(/t=(\d)&b=(\d)/); if (m && LOOK[+m[1]] && LOOK[+m[2]] && ok(+m[1], +m[2])) { top = +m[1]; bot = +m[2]; gen = LOOK[top].g; } })();
const bag = (() => { try { return JSON.parse(localStorage.getItem('koshe3d-bag2') || '[]'); } catch (e) { return []; } })();
const saveBag = () => { try { localStorage.setItem('koshe3d-bag2', JSON.stringify(bag)); } catch (e) {} };

/* ---------------- renderer ---------------- */
const canvas = $('#c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setClearColor(0xe8e6e1);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe8e6e1, 7, 15);
const camera = new THREE.PerspectiveCamera(28, 1, .05, 60);
scene.add(new THREE.HemisphereLight(0xffffff, 0xcfc9bf, 1.6));
const sun = new THREE.DirectionalLight(0xfff3e4, 1.6); sun.position.set(2.5, 5, 3); scene.add(sun);

const ctex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; return tx; };
// backdrop cyclorama
{
  const tx = ctex(16, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#d9d6cf'); gr.addColorStop(.55, '#ebe9e4'); gr.addColorStop(1, '#e8e6e1'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const cyc = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 9, 64, 1, true, Math.PI * .55, Math.PI * .9), new THREE.MeshBasicMaterial({ map: tx, side: THREE.BackSide, fog: false }));
  cyc.position.set(0, 4.5, 0); cyc.rotation.y = Math.PI; scene.add(cyc);
  const ftx = ctex(512, 512, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); gr.addColorStop(0, '#f2f0eb'); gr.addColorStop(.6, '#e8e6e1'); gr.addColorStop(1, '#e3e0da'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 64), new THREE.MeshBasicMaterial({ map: ftx })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
}
// arches with a quiet ою motif
{
  const tx = ctex(512, 1024, (g, w, h) => {
    g.clearRect(0, 0, w, h); const r = w / 2 - 30;
    g.strokeStyle = 'rgba(31,77,58,.26)'; g.lineWidth = 6;
    const arch = inset => { g.beginPath(); g.moveTo(30 + inset, h); g.lineTo(30 + inset, r + 30); g.arc(w / 2, r + 30, r - inset, Math.PI, 0); g.lineTo(w - 30 - inset, h); g.stroke(); };
    g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(30, h); g.lineTo(30, r + 30); g.arc(w / 2, r + 30, r, Math.PI, 0); g.lineTo(w - 30, h); g.fill();
    arch(0); g.lineWidth = 2; arch(22);
    g.strokeStyle = 'rgba(201,162,74,.55)'; g.lineWidth = 5; g.lineCap = 'round'; const cx = w / 2, cy = 120;
    [[-1], [1]].forEach(([s]) => { g.beginPath(); g.arc(cx + s * 34, cy, 30, s > 0 ? Math.PI * .9 : Math.PI * .1, s > 0 ? Math.PI * 2.4 : -Math.PI * 1.4, s < 0); g.stroke(); });
    g.beginPath(); g.moveTo(cx, cy + 40); g.lineTo(cx, cy - 20); g.stroke();
  });
  [[-2.3, -2.6, .92], [0, -3.4, 1.15], [2.3, -2.6, .92]].forEach(([x, z, s]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5 * s, 3 * s), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false }));
    m.position.set(x, 1.5 * s, z); m.lookAt(0, 1.5 * s, 4); scene.add(m);
  });
}
// podium
const podium = new THREE.Mesh(new THREE.CylinderGeometry(.62, .66, .06, 72), new THREE.MeshStandardMaterial({ color: 0xf4f2ee, roughness: .85 }));
podium.position.y = .03; scene.add(podium);
const ring = new THREE.Mesh(new THREE.TorusGeometry(.64, .005, 8, 120), new THREE.MeshBasicMaterial({ color: 0x1f4d3a })); ring.rotation.x = Math.PI / 2; ring.position.y = .062; scene.add(ring);
const blob = new THREE.Mesh(new THREE.CircleGeometry(.34, 48), new THREE.MeshBasicMaterial({ map: ctex(128, 128, (g, w) => { const gr = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(0,0,0,.32)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w); }), transparent: true, depthWrite: false }));
blob.rotation.x = -Math.PI / 2; blob.position.y = .0615; blob.scale.set(1, .55, 1); scene.add(blob);
// dust
{
  const n = 160, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - .5) * 6; p[i * 3 + 1] = Math.random() * 3.2; p[i * 3 + 2] = (Math.random() - .5) * 5 - .5; }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  var dust = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: .018, transparent: true, opacity: .7, depthWrite: false })); scene.add(dust);
}

/* ---------------- light cone, pulse, sparks ---------------- */
const coneTex = ctex(8, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,250,235,0)'); gr.addColorStop(.25, 'rgba(255,250,235,.55)'); gr.addColorStop(1, 'rgba(255,250,235,.9)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
const cone = new THREE.Mesh(new THREE.CylinderGeometry(.08, .7, 3.4, 48, 1, true), new THREE.MeshBasicMaterial({ map: coneTex, transparent: true, opacity: .1, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
cone.position.y = 1.76; scene.add(cone);
let pulseT = 0; const pulse = () => { pulseT = 1; };
const SP = 140, spG = new THREE.BufferGeometry(), spP = new Float32Array(SP * 3), spC = new Float32Array(SP * 3), spV = new Float32Array(SP * 3); let spLife = 0;
spG.setAttribute('position', new THREE.BufferAttribute(spP, 3)); spG.setAttribute('color', new THREE.BufferAttribute(spC, 3));
const sparks = new THREE.Points(spG, new THREE.PointsMaterial({ size: .035, vertexColors: true, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); scene.add(sparks);
function burst(cols) {
  if (RM) return; const pal = cols.map(c => new THREE.Color(c));
  for (let i = 0; i < SP; i++) { const a = Math.random() * Math.PI * 2, r = .05 + Math.random() * .1, up = .6 + Math.random() * 1.4, sp = .6 + Math.random() * 1.1;
    spP.set([Math.cos(a) * r, .9 + Math.random() * .8, Math.sin(a) * r * .5 + .1], i * 3); spV.set([Math.cos(a) * sp, up, Math.sin(a) * sp * .6], i * 3); const c = pal[i % pal.length]; spC.set([c.r, c.g, c.b], i * 3); }
  spG.attributes.position.needsUpdate = spG.attributes.color.needsUpdate = true; spLife = 1;
}
/* ---------------- photo layers ---------------- */
const loader = new THREE.TextureLoader();
const tex = {}; const texP = i => tex[i] || (tex[i] = new Promise(res => loader.load(`img/m${i}.webp`, tx => { tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; res(tx); })));
const FEET = .062;
const heightOf = i => LOOK[i].g === 'm' ? 1.78 : 1.7;
const norm = (i, f) => { const m = META[i]; return (f * m.H - m.t) / (m.b - m.t); };
const figure = new THREE.Group(); scene.add(figure);
const shadowRoot = new THREE.Group(); shadowRoot.position.y = FEET + .001; scene.add(shadowRoot); shadowRoot.visible = false; let veiled = true;
function layerMaterial(map, shadow) {
  const m = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, color: shadow ? 0x000000 : 0xffffff, opacity: shadow ? .2 : 1, fog: false, side: THREE.DoubleSide });
  m.userData.u = { y0: { value: -1 }, y1: { value: 2 }, fe: { value: .01 }, prog: { value: 1 }, dir: { value: 1 }, tb: { value: new THREE.Vector2(0, 1) }, Hpx: { value: 1400 }, glow: { value: shadow ? 0 : 1 }, refl: { value: 0 } };
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, m.userData.u);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      uniform float y0,y1,fe,prog,dir,Hpx,glow,refl; uniform vec2 tb;
      float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}`)
      .replace('#include <map_fragment>', `#include <map_fragment>
      float yy = ((1.0 - vMapUv.y) * Hpx - tb.x) / (tb.y - tb.x);
      float mask = smoothstep(y0 - fe, y0, yy) * (1.0 - smoothstep(y1, y1 + fe, yy));
      float n = hh(floor(vMapUv * vec2(90.0, 160.0))) * .025;
      float edge = dir > 0.0 ? mix(-.08, 1.08, prog) : mix(1.08, -.08, prog);
      float rev = dir > 0.0 ? step(yy, edge + n) : step(edge - n, yy);
      float line = (1.0 - smoothstep(0.0, .012, abs(yy - edge - n))) * step(.001, prog) * step(prog, .999) * glow;
      diffuseColor.a *= mask * max(rev, 0.0);
      if (refl > 0.0) diffuseColor.a *= refl * smoothstep(.62, 1.0, yy);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55, .9, .7), line * .8);
      diffuseColor.a = max(diffuseColor.a, line * mask * .9 * sampledDiffuseColor.a);`);
  };
  m.customProgramCacheKey = () => 'koshe-layer2' + (shadow ? 's' : 'c');
  return m;
}
// one slot = mesh pair (photo + floor shadow); each slot can hold an outgoing and incoming layer at once
function makeLayer(i, part) {
  return texP(i).then(map => {
    const M = META[i], s = heightOf(i) / (M.b - M.t), w = M.W * s, h = M.H * s;
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = layerMaterial(map, false), smat = layerMaterial(map, true);
    [mat, smat].forEach(mm => { const u = mm.userData.u; u.tb.value.set(M.t, M.b); u.Hpx.value = M.H; });
    const mesh = new THREE.Mesh(geo, mat); mesh.position.set((M.W / 2 - M.cx) * s, FEET + (M.b - M.H / 2) * s, 0);
    const sm = new THREE.Mesh(geo, smat); sm.position.copy(mesh.position); sm.position.y -= FEET;
    mesh.renderOrder = part === 'top' ? 3 : 2; sm.renderOrder = 1;
    return { i, part, mesh, sm, mats: [mat, smat] };
  });
}
const slot = { top: null, bot: null };
const anims = [];
function setRange(layer, y0, y1) { layer.mats.forEach(m => { m.userData.u.y0.value = y0; m.userData.u.y1.value = y1; }); }
function ranges() { const bs = norm(bot, META[bot].wst) - .004, te = Math.max(norm(top, META[top].hem), bs) + .008; return { bs, te }; }
async function apply(changed, instant) {
  const want = { top, bot }, made = {};
  for (const part of changed) made[part] = await makeLayer(want[part], part);
  if (want.top !== top || want.bot !== bot) return; // a newer choice arrived meanwhile
  const { bs, te } = ranges();
  for (const part of ['top', 'bot']) {
    const inc = made[part];
    if (inc) {
      figure.add(inc.mesh); shadowRoot.add(inc.sm); pulse(part);
      const out = slot[part]; slot[part] = inc;
      const d = part === 'top' ? 1 : -1;
      inc.mats.forEach(m => { m.userData.u.dir.value = d; m.userData.u.prog.value = instant || RM ? 1 : 0; });
      if (!instant && !RM) anims.push({ l: inc, from: 0, to: 1, t: 0, dur: .9 });
      if (out) { if (instant || RM) disposeLayer(out); else { out.mats.forEach(m => { m.userData.u.dir.value = -d; }); anims.push({ l: out, from: 1, to: 0, t: 0, dur: .9, kill: true, inv: true }); } }
    }
  }
  setRange(slot.top, -1, te); setRange(slot.bot, bs, 1.05);
}
function disposeLayer(l) { figure.remove(l.mesh); shadowRoot.remove(l.sm); l.mesh.geometry.dispose(); l.mats.forEach(m => m.dispose()); }

/* ---------------- cinematic FX: post, chrome letters, silk curtain ---------------- */
const FX = initFX({ scene, camera, renderer, canvas, MOB, RM, FEET, onReveal: () => { veiled = false; setTimeout(() => { shadowRoot.visible = true; }, 500); pulse(); burst(['#c9a24a', '#ffffff', '#8fd3b0']); } });

/* ---------------- floating product cards ---------------- */
const cards = new THREE.Group(); scene.add(cards);
const cardTex = {};
function cardTexture(k) {
  if (cardTex[k]) return cardTex[k];
  const c = document.createElement('canvas'); c.width = 256; c.height = 320; const g = c.getContext('2d');
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  const im = new Image(); im.onload = () => {
    g.clearRect(0, 0, 256, 320); g.save(); g.beginPath(); g.roundRect(4, 4, 248, 312, 22); g.clip(); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 320);
    g.drawImage(im, 4, 4, 248, 248); g.fillStyle = '#0d0d0d'; g.font = '600 19px Onest, sans-serif'; g.fillText(fmt(P[k].p), 16, 290); g.restore();
    g.strokeStyle = 'rgba(13,13,13,.12)'; g.lineWidth = 2; g.beginPath(); g.roundRect(4, 4, 248, 312, 22); g.stroke(); tx.needsUpdate = true;
  }; im.src = PIMG(k);
  return cardTex[k] = tx;
}
function layoutCards() {
  while (cards.children.length) { const c = cards.children.pop(); c.material.dispose(); c.geometry.dispose(); }
  const tl = LOOK[top].top, bl = LOOK[bot].bot;
  const put = (k, x, y, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.3, .375), new THREE.MeshBasicMaterial({ map: cardTexture(k), transparent: true, depthWrite: false, opacity: 0, fog: false })); m.position.set(x, y, .05); m.userData = { k, by: y, ph: i * 1.3, born: performance.now() + i * 90 }; m.renderOrder = 5; cards.add(m); };
  const sc = MOB() ? .8 : 1, x0 = MOB() ? .58 : .7, dx = MOB() ? .3 : .36;
  tl.forEach((k, i) => put(k, x0 + (i % 2) * dx, 1.5 - Math.floor(i / 2) * .44, i));
  bl.forEach((k, i) => put(k, x0 + (i % 2) * dx, .7 - Math.floor(i / 2) * .44, i + 2));
  cards.children.forEach(c => c.scale.setScalar(sc));
}

/* ---------------- camera ---------------- */
const cam = { yaw: .15, pitch: .1, dist: 5.2, ty: .95, tYaw: .15, tPitch: .1, tDist: 5.2, tTy: .95, v: 0 };
let lastInput = -1e9, drag = false; const pts = new Map(); const par = { x: 0, y: 0, tx: 0, ty: 0 };
addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; par.tx = (e.clientX / innerWidth - .5); par.ty = (e.clientY / innerHeight - .5); });
const K = () => { const a = canvas.clientWidth / Math.max(1, canvas.clientHeight); return a < .9 ? 1.18 : 1; };
const FOC = { full: [.98, 5.2], top: [1.15, 4.3], bot: [.7, 4.3] };
let backT; const settle = () => { clearTimeout(backT); backT = setTimeout(() => focus('full'), 2300); };
const focus = k => { cam.tTy = FOC[k][0]; cam.tDist = FOC[k][1] * K(); };
canvas.addEventListener('pointerdown', e => { if (FX.down(e)) { canvas.setPointerCapture(e.pointerId); lastInput = performance.now(); return; } canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); drag = true; lastInput = performance.now(); pick(e, true); });
canvas.addEventListener('pointermove', e => {
  if (FX.move(e)) return;
  if (!pts.has(e.pointerId)) { pick(e); return; } const pr = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (cam.pd) cam.tDist = Math.min(7, Math.max(2.2, cam.tDist * cam.pd / d)); cam.pd = d; return; }
  const dx = e.clientX - pr[0], dy = e.clientY - pr[1]; cam.tYaw = Math.max(-.62, Math.min(.62, cam.tYaw - dx * .006)); cam.tPitch = Math.max(.0, Math.min(.38, cam.tPitch + dy * .004)); lastInput = performance.now();
});
const up = e => { if (FX.up(e)) return; pts.delete(e.pointerId); cam.pd = 0; if (!pts.size) drag = false; };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
canvas.addEventListener('wheel', e => { e.preventDefault(); cam.tDist = Math.min(7, Math.max(2.2, cam.tDist * (1 + Math.sign(e.deltaY) * .1))); lastInput = performance.now(); }, { passive: false });
$('#zin').onclick = () => { cam.tDist = Math.max(2.2, cam.tDist * .8); lastInput = performance.now(); };
$('#zout').onclick = () => { cam.tDist = Math.min(7, cam.tDist * 1.25); lastInput = performance.now(); };
$('#zfull').onclick = () => { focus('full'); cam.tYaw = .15; cam.tPitch = .1; lastInput = performance.now(); };
// hovering / tapping a floating card highlights it in the list
const ray = new THREE.Raycaster(), mv = new THREE.Vector2(); let hov = null;
function pick(e, click) {
  const r = canvas.getBoundingClientRect(); mv.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(mv, camera);
  const hit = ray.intersectObjects(cards.children)[0]; const k = hit ? hit.object.userData.k : null;
  if (k !== hov) { hov = k; canvas.style.cursor = k ? 'pointer' : ''; document.querySelectorAll('.it').forEach(el => el.classList.toggle('hl', el.dataset.k === k)); }
  if (click && k) toast(`${P[k][L]} · ${fmt(P[k].p)}`);
}
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h;
  if (!MOB()) camera.setViewOffset(w, h, 210, 0, w, h); else camera.clearViewOffset();
  camera.updateProjectionMatrix(); FX && FX.resize(w, h);
}
addEventListener('resize', () => { resize(); focus('full'); });

/* ---------------- loop ---------------- */
let last = performance.now();
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!drag && now - lastInput > 3500 && !RM) cam.tYaw = Math.sin(now / 5200) * .32;
  const k = 1 - Math.pow(.003, dt);
  for (const key of ['yaw', 'pitch', 'dist', 'ty']) { const T0 = 't' + key[0].toUpperCase() + key.slice(1); cam[key] += (cam[T0] - cam[key]) * k; }
  par.x += (par.tx - par.x) * k * .6; par.y += (par.ty - par.y) * k * .6; const pyaw = RM ? 0 : par.x * .12, ppit = RM ? 0 : par.y * .05;
  camera.position.set(Math.sin(cam.yaw + pyaw) * Math.cos(cam.pitch + ppit) * cam.dist, cam.ty + .15 + Math.sin(cam.pitch + ppit) * cam.dist, Math.cos(cam.yaw + pyaw) * Math.cos(cam.pitch + ppit) * cam.dist);
  camera.lookAt(0, cam.ty, 0);
  figure.rotation.y = cam.yaw; cards.rotation.y = cam.yaw;
  shadowRoot.rotation.set(-Math.PI / 2, 0, cam.yaw * .25 + .55); shadowRoot.scale.set(1, .5, 1);
  for (let i = anims.length - 1; i >= 0; i--) {
    const a = anims[i]; a.t += dt / a.dur; const e = Math.min(1, a.t), s = e < .5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2, v = a.from + (a.to - a.from) * s;
    a.l.mats.forEach(m => { m.userData.u.prog.value = v; });
    if (a.t >= 1) { anims.splice(i, 1); if (a.kill) disposeLayer(a.l); }
  }
  cards.children.forEach(c => { const u = c.userData, age = (now - u.born) / 400; c.material.opacity = Math.max(0, Math.min(1, age)); c.position.y = u.by + Math.sin(now / 900 + u.ph) * .025; c.rotation.y = Math.sin(now / 1400 + u.ph) * .12; });
  if (dust) { dust.rotation.y += dt * .01; }
  pulseT = Math.max(0, pulseT - dt * 1.4); cone.material.opacity = (veiled ? .015 : .045) + pulseT * .1; ring.scale.setScalar(1 + pulseT * .04); ring.material.color.setHSL(.42, .43, .21 + pulseT * .3);
  if (spLife > 0) { spLife -= dt * .7; for (let i = 0; i < SP; i++) { spV[i * 3 + 1] -= dt * 2.2; spP[i * 3] += spV[i * 3] * dt; spP[i * 3 + 1] += spV[i * 3 + 1] * dt; spP[i * 3 + 2] += spV[i * 3 + 2] * dt; } spG.attributes.position.needsUpdate = true; sparks.material.opacity = Math.max(0, spLife); }
  FX.update(dt, now); FX.render(now); requestAnimationFrame(frame);
}

/* ---------------- UI ---------------- */
function renderPanel() {
  document.querySelectorAll('#seg button').forEach(b => b.classList.toggle('on', b.dataset.g === gen));
  const list = G[gen];
  $('#tops').innerHTML = list.map(i => `<button class="op ${i === top ? 'on' : ''}" data-i="${i}"><img src="img/t${i}.webp" alt=""><span>${LOOK[i].tn[L]}</span></button>`).join('');
  $('#bots').innerHTML = list.map(i => { const off = !ok(top, i); return `<button class="op ${i === bot ? 'on' : ''} ${off ? 'off' : ''}" data-i="${i}" data-off="${t('onlyWith')}" ${off ? 'aria-disabled="true"' : ''}><img src="img/b${i}.webp" alt=""><span>${LOOK[i].bn[L]}</span></button>`; }).join('');
  $('#topN').textContent = t('opts')(list.length); $('#botN').textContent = t('opts')(list.filter(i => ok(top, i)).length);
  if (window.gsap && !RM && renderPanel.g !== gen) { window.gsap.from('.op', { y: 14, opacity: 0, duration: .5, stagger: .04, ease: 'power2.out' }); } renderPanel.g = gen;
  [...$('#tops').children].forEach(b => b.onclick = () => chooseTop(+b.dataset.i));
  [...$('#bots').children].forEach(b => b.onclick = () => { const i = +b.dataset.i; if (ok(top, i)) chooseBot(i); else { chooseTop(i); } });
  const ks = [...LOOK[top].top, ...LOOK[bot].bot];
  $('#items').innerHTML = ks.map(k => `<div class="it" data-k="${k}"><img src="${PIMG(k)}" alt=""><b>${P[k][L]}</b><span class="pr">${fmt(P[k].p)}</span></div>`).join('');
  const sum = ks.reduce((a, k) => a + P[k].p, 0), disc = Math.round(sum * .15 / 100) * 100;
  $('#sum').innerHTML = `<div class="row m"><span>${t('sum')}</span><span>${fmt(sum)}</span></div><div class="row s"><span>${t('disc')}</span><span>−${fmt(disc)}</span></div><div class="row t"><span>${t('total')}</span><span>${fmt(sum - disc)}</span></div><button class="cta" id="addAll">${t('add')}</button><div class="sub"><button id="share">${t('link')}</button><a href="../koshe/">${t('cat')}</a></div>`;
  $('#addAll').onclick = () => { const id = Date.now(); ks.forEach(k => bag.push({ k, set: id })); saveBag(); renderBag(); burst(['#1f4d3a', '#c9a24a', '#ffffff', '#8fd3b0']); pulse(); [...document.querySelectorAll('#items img')].forEach((im, i) => fly(im, i * 90)); const b = $('#addAll'); b.classList.add('ok'); b.textContent = t('added'); toast(t('added')); setTimeout(() => { b.classList.remove('ok'); b.textContent = t('add'); }, 1600); };
  $('#share').onclick = async () => { try { await navigator.clipboard.writeText(location.href); toast(t('copied')); } catch (e) { toast(location.href); } };
  history.replaceState(null, '', `#t=${top}&b=${bot}`);
}
function chooseTop(i) {
  if (i === top) return; const changed = ['top']; top = i;
  if (!ok(top, bot)) { bot = LOOK[top].g === 'm' ? bot : (top === 6 ? bot : top); if (!ok(top, bot)) bot = top; changed.push('bot'); if (LOOK[top].g === gen) toast(t('swapped')); }
  apply(changed); renderPanel(); layoutCards(); focus(changed.length > 1 ? 'full' : 'top'); settle(); lastInput = performance.now();
}
function chooseBot(i) { if (i === bot) return; bot = i; apply(['bot']); renderPanel(); layoutCards(); focus('bot'); settle(); lastInput = performance.now(); }
document.querySelectorAll('#seg button').forEach(b => b.onclick = () => { const g = b.dataset.g; if (g === gen) return; gen = g; const [a] = G[g]; top = a; bot = a; apply(['top', 'bot']); renderPanel(); layoutCards(); focus('full'); });

function renderBag() {
  $('#bagN').textContent = bag.length;
  if (!bag.length) { $('#bagList').innerHTML = `<p class="empty">${t('empty')}</p>`; $('#bagF').innerHTML = ''; return; }
  $('#bagList').innerHTML = bag.map((b, i) => `<div class="bi"><img src="${PIMG(b.k)}" alt=""><div><b>${P[b.k][L]}</b><button class="rm" data-i="${i}">${t('rm')}</button></div><span>${fmt(P[b.k].p)}</span></div>`).join('');
  [...$('#bagList').querySelectorAll('.rm')].forEach(r => r.onclick = () => { bag.splice(+r.dataset.i, 1); saveBag(); renderBag(); });
  const sets = {}; bag.forEach(b => (sets[b.set] = sets[b.set] || []).push(P[b.k].p));
  const sum = bag.reduce((a, b) => a + P[b.k].p, 0); let disc = 0; Object.values(sets).forEach(p => { if (p.length >= 2) disc += p.reduce((a, x) => a + x, 0) * .15; }); disc = Math.round(disc / 100) * 100;
  const msg = encodeURIComponent((L === 'kk' ? 'Сәлеметсіз бе! KÖSHE 3D (демо) тапсырысы:\n' : 'Здравствуйте! Заказ KÖSHE 3D (демо):\n') + bag.map(b => `• ${P[b.k][L]} — ${fmt(P[b.k].p)}`).join('\n') + `\n${t('total')}: ${fmt(sum - disc)}`);
  $('#bagF').innerHTML = `<div class="row"><span>${t('sum')}</span><span>${fmt(sum)}</span></div>${disc ? `<div class="row s"><span>${t('disc')}</span><span>−${fmt(disc)}</span></div>` : ''}<div class="row t"><span>${t('total')}</span><span>${fmt(sum - disc)}</span></div><a class="cta" href="https://wa.me/77066979772?text=${msg}" target="_blank" rel="noopener">${t('checkout')}</a>`;
}
function fly(src, delay) {
  if (RM || !src) return; let r = src.getBoundingClientRect(); if (!r.width) r = $('#addAll').getBoundingClientRect(); const tgt = $('#bagBtn').getBoundingClientRect();
  const im = document.createElement('img'); im.src = src.src; im.alt = ''; Object.assign(im.style, { position: 'fixed', zIndex: 95, left: (r.left + r.width / 2 - 30) + 'px', top: (r.top + r.height / 2 - 30) + 'px', width: '60px', height: '60px', borderRadius: '12px', objectFit: 'cover', pointerEvents: 'none', boxShadow: '0 12px 30px rgba(0,0,0,.25)' });
  document.body.appendChild(im); const dx = tgt.left + tgt.width / 2 - (r.left + r.width / 2), dy = tgt.top + tgt.height / 2 - (r.top + r.height / 2);
  im.animate([{ transform: 'none' }, { transform: `translate(${dx * .5}px,${dy * .5 - 100}px) scale(.8) rotate(-8deg)`, offset: .55 }, { transform: `translate(${dx}px,${dy}px) scale(.15)`, opacity: .2 }], { duration: 800, delay, easing: 'cubic-bezier(.3,.1,.3,1)', fill: 'both' }).onfinish = () => { im.remove(); $('#bagBtn').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 400 }); };
}
let lastFocus = null;
const openBag = () => { lastFocus = document.activeElement; $('#bag').classList.add('on'); $('#bag').setAttribute('aria-hidden', 'false'); $('#scrim').classList.add('on'); setTimeout(() => $('#bag [data-close]').focus(), 50); };
const closeBag = () => { $('#bag').classList.remove('on'); $('#bag').setAttribute('aria-hidden', 'true'); $('#scrim').classList.remove('on'); if (lastFocus) lastFocus.focus(); };
$('#bagBtn').onclick = () => { renderBag(); openBag(); }; $('#scrim').onclick = closeBag; $('#bag [data-close]').onclick = closeBag;
addEventListener('keydown', e => { if (e.key === 'Escape') closeBag(); });
let tt; function toast(s) { const e = $('#toast'); e.textContent = s; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 1700); }
function setLang(l) {
  L = l; document.documentElement.lang = l === 'kk' ? 'kk' : 'ru';
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === l));
  document.querySelectorAll('[data-t]').forEach(e => { const v = T[l][e.dataset.t]; if (typeof v === 'string') e.innerHTML = v; });
  renderPanel(); renderBag();
}
document.querySelectorAll('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));

/* ---------------- start ---------------- */
resize(); focus('full'); cam.dist = cam.tDist * 1.3; cam.ty = cam.tTy;
if (window.gsap && !RM) { cam.yaw = cam.tYaw = -.75; window.gsap.to(cam, { tYaw: .15, duration: 2.6, ease: 'power3.inOut', delay: .3 }); }
setLang('ru'); layoutCards();
apply(['top', 'bot'], RM).then(() => { requestAnimationFrame(t0 => { last = t0; frame(t0); }); setTimeout(() => $('#load').classList.add('off'), 200); });
[1, 2, 3, 4, 5, 6].forEach(i => setTimeout(() => texP(i), 1200 + i * 150)); // warm up the rest
window.__k3 = { reveal: () => FX.reveal(1), chooseTop, chooseBot, get s() { return { top, bot, gen }; } };
