import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, MOB = innerWidth < 820;
const WA = '77052434635';
let L = 'ru'; try { L = localStorage.getItem('ps-lang') || 'ru'; } catch (e) {}

/* ---------- jersey state ---------- */
const COLORS = [
  { k: 'blue', c: '#1f6fd1', d: '#123f7a', t: '#ffffff', n: { ru: 'синий', kk: 'көк' } },
  { k: 'white', c: '#f1f3f6', d: '#c9ced6', t: '#123f7a', n: { ru: 'белый', kk: 'ақ' } },
  { k: 'red', c: '#d22b2b', d: '#7d1313', t: '#ffffff', n: { ru: 'красный', kk: 'қызыл' } },
  { k: 'yellow', c: '#f5c400', d: '#a77f00', t: '#10243f', n: { ru: 'жёлтый', kk: 'сары' } },
  { k: 'black', c: '#16181c', d: '#2b86f0', t: '#ffffff', n: { ru: 'чёрный', kk: 'қара' } },
];
const J = { col: 0, team: 'EKIBASTUZ', name: 'ERLAN', num: '10', q: 11, back: false };
const PRICE = 1500; // за комплект: фамилия + номер (демо-оценка)
const fmt = n => n.toLocaleString('ru-RU').replace(/ |,/g, ' ') + ' ₸';
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 1600); }
function ui() {
  $('#sw').innerHTML = COLORS.map((c, i) => `<button style="background:${c.c}" aria-label="${c.n[L]}" aria-pressed="${i === J.col}" data-i="${i}"></button>`).join('');
  $('#q').textContent = J.q; $('#sum').textContent = fmt(J.q * PRICE);
  const msg = (L === 'kk' ? 'Сәлеметсіз бе! PROSPORT (демо сайттан): баспасы бар форма керек.\n' : 'Здравствуйте! PROSPORT (с демо-сайта): нужна форма с печатью.\n') +
    `${L === 'kk' ? 'Түсі' : 'Цвет'}: ${COLORS[J.col].n[L]}\n${L === 'kk' ? 'Команда' : 'Команда'}: ${J.team}\n${L === 'kk' ? 'Мысалы' : 'Пример'}: ${J.name} №${J.num}\n${L === 'kk' ? 'Саны' : 'Количество'}: ${J.q}`;
  $('#order').href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
}
$('#sw').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; J.col = +b.dataset.i; ui(); drawJersey(); });
$('#team').addEventListener('input', e => { J.team = e.target.value.toUpperCase().slice(0, 14); J.back = false; ui(); drawJersey(); });
$('#name').addEventListener('input', e => { J.name = e.target.value.toUpperCase().slice(0, 12); J.back = true; ui(); drawJersey(); });
$('#num').addEventListener('input', e => { e.target.value = e.target.value.replace(/\D/g, ''); J.num = e.target.value || '0'; J.back = true; ui(); drawJersey(); });
$('#minus').addEventListener('click', () => { J.q = Math.max(1, J.q - 1); ui(); });
$('#plus').addEventListener('click', () => { J.q = Math.min(60, J.q + 1); ui(); });
$('#flip').addEventListener('click', () => { J.back = !J.back; });

/* ---------- language ---------- */
const RU = new Map();
function setLang(l) {
  L = l; try { localStorage.setItem('ps-lang', l); } catch (e) {}
  document.documentElement.lang = l === 'kk' ? 'kk' : 'ru';
  $$('[data-kk]').forEach(el => { if (!RU.has(el)) RU.set(el, el.innerHTML); el.innerHTML = l === 'kk' ? el.dataset.kk : RU.get(el); });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
  ui();
}
$$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.l)));
setLang(L);
await document.fonts.ready.catch(() => {});

/* ---------- three ---------- */
const ST = $$('.st');
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: $('#gl'), antialias: true }); } catch (e) { $('#gl').style.background = 'radial-gradient(#1a2230,#0c0f14)'; }
let drawJersey = () => {};
if (renderer) {
renderer.setPixelRatio(Math.min(devicePixelRatio, MOB ? 1.6 : 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0c0f14); scene.fog = new THREE.Fog(0x0c0f14, 10, 26);
const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .7;
const cam = new THREE.PerspectiveCamera(MOB ? 44 : 32, 1, .05, 80);
const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-3, 7, 5); key.castShadow = true;
key.shadow.mapSize.set(MOB ? 1024 : 2048, MOB ? 1024 : 2048); Object.assign(key.shadow.camera, { left: -7, right: 11, top: 6, bottom: -6, near: 1, far: 22 }); key.shadow.bias = -.0004; key.shadow.normalBias = .02;
scene.add(key);
const blueL = new THREE.DirectionalLight(0x2b86f0, 2.2); blueL.position.set(4, 2.5, -4); scene.add(blueL);
/* floor: sports hall */
const fc = document.createElement('canvas'); fc.width = fc.height = 1024; const fx = fc.getContext('2d');
fx.fillStyle = '#1a2230'; fx.fillRect(0, 0, 1024, 1024);
for (let i = 0; i < 64; i++) { fx.fillStyle = i % 2 ? 'rgba(255,255,255,.018)' : 'rgba(0,0,0,.05)'; fx.fillRect(i * 16, 0, 16, 1024); }
fx.strokeStyle = 'rgba(43,134,240,.55)'; fx.lineWidth = 6; fx.beginPath(); fx.arc(512, 512, 180, 0, 7); fx.stroke(); fx.beginPath(); fx.moveTo(512, 0); fx.lineTo(512, 1024); fx.stroke();
const ft = new THREE.CanvasTexture(fc); ft.colorSpace = THREE.SRGBColorSpace; ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(3, 3); ft.anisotropy = 8;
const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ map: ft, roughness: .55, metalness: .05 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

/* ---------- balls ---------- */
const PHI = (1 + Math.sqrt(5)) / 2;
const ICO = [[0, 1, PHI], [0, -1, PHI], [0, 1, -PHI], [0, -1, -PHI], [1, PHI, 0], [-1, PHI, 0], [1, -PHI, 0], [-1, -PHI, 0], [PHI, 0, 1], [-PHI, 0, 1], [PHI, 0, -1], [-PHI, 0, -1]].map(v => new THREE.Vector3(...v).normalize());
function football(r) {
  const g = new THREE.IcosahedronGeometry(r, MOB ? 5 : 6), p = g.attributes.position, col = new Float32Array(p.count * 3), v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    let best = -1; for (const c of ICO) best = Math.max(best, v.dot(c));
    const blk = best > .955 ? 0.04 : (best > .945 ? .3 : .93);
    const seam = Math.abs(best - .76) < .006 ? .55 : 1;
    col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = blk * seam;
    if (blk < .1) { col[i * 3 + 2] = .09; col[i * 3] = .02; col[i * 3 + 1] = .04; }
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  return new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .35, clearcoat: .6, clearcoatRoughness: .3 }));
}
function texBall(draw, r, rough) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d'); draw(x); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return new THREE.Mesh(new THREE.SphereGeometry(r, 64, 40), new THREE.MeshPhysicalMaterial({ map: t, roughness: rough, clearcoat: .25, clearcoatRoughness: .5 }));
}
const basket = r => texBall(x => {
  x.fillStyle = '#d8641f'; x.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 9000; i++) { x.fillStyle = Math.random() < .5 ? 'rgba(0,0,0,.08)' : 'rgba(255,200,150,.06)'; x.fillRect(Math.random() * 1024, Math.random() * 512, 2, 2); }
  x.strokeStyle = '#1b1310'; x.lineWidth = 7;
  x.beginPath(); x.moveTo(0, 256); x.lineTo(1024, 256); x.stroke();
  for (const u of [0, 512, 1024]) { x.beginPath(); x.moveTo(u, 0); x.lineTo(u, 512); x.stroke(); }
  for (const u0 of [256, 768]) { x.beginPath(); for (let v = 0; v <= 512; v += 8) { const u = u0 + Math.cos(v / 512 * Math.PI * 2) * 120; v ? x.lineTo(u, v) : x.moveTo(u, v); } x.stroke(); }
}, r, .7);
const volley = r => texBall(x => {
  const C = ['#1e5bd6', '#f5c800', '#f4f4f2'];
  for (let s = 0; s < 6; s++) for (let b = 0; b < 3; b++) {
    x.fillStyle = C[(b + s) % 3]; x.beginPath();
    const u0 = s / 6 * 1024, u1 = (s + 1) / 6 * 1024;
    for (let u = u0; u <= u1; u += 8) { const v = b / 3 * 512 + Math.sin(u / 1024 * Math.PI * 6) * 26; u === u0 ? x.moveTo(u, v) : x.lineTo(u, v); }
    for (let u = u1; u >= u0; u -= 8) { const v = (b + 1) / 3 * 512 + Math.sin(u / 1024 * Math.PI * 6) * 26; x.lineTo(u, v); }
    x.closePath(); x.fill();
  }
  x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = 3; for (let b = 1; b < 3; b++) { x.beginPath(); for (let u = 0; u <= 1024; u += 8) { const v = b / 3 * 512 + Math.sin(u / 1024 * Math.PI * 6) * 26; u ? x.lineTo(u, v) : x.moveTo(u, v); } x.stroke(); }
}, r, .45);
const balls = [];
const kinds = [['f', .34], ['b', .38], ['v', .32], ['f', .34], ['b', .38], ['v', .32], ['f', .34]].slice(0, MOB ? 5 : 7);
kinds.forEach(([k, r], i) => {
  const m = k === 'f' ? football(r) : k === 'b' ? basket(r) : volley(r);
  m.castShadow = true; m.receiveShadow = true; scene.add(m);
  const b = { m, r, p: new THREE.Vector3((MOB ? -2.6 : -.9) + i * (MOB ? 1.2 : .7), 3 + i * .9 + Math.random(), (Math.random() - .5) * 1.6), v: new THREE.Vector3((Math.random() - .5) * 1.5, 0, (Math.random() - .5) * 1.2), q: new THREE.Quaternion() };
  m.position.copy(b.p); m.userData.ball = b; balls.push(b);
});
const XC = MOB ? 0 : 1.1, BOX = { x: MOB ? 3.2 : 2.2, z: 1.8 };
const tmp = new THREE.Vector3(), ax = new THREE.Vector3(), dq = new THREE.Quaternion();
function physics(dt) {
  for (const b of balls) {
    b.v.y -= 9.8 * dt; b.p.addScaledVector(b.v, dt);
    if (b.p.y < b.r) { b.p.y = b.r; if (b.v.y < 0) b.v.y = -b.v.y * .62; if (Math.abs(b.v.y) < .25) b.v.y = 0; b.v.x *= .992; b.v.z *= .992; }
    for (const [k, lim] of [['x', BOX.x], ['z', BOX.z]]) { const c0 = k === 'x' ? XC : 0; if (b.p[k] > c0 + lim - b.r) { b.p[k] = c0 + lim - b.r; b.v[k] = -Math.abs(b.v[k]) * .6; } if (b.p[k] < c0 - lim + b.r) { b.p[k] = c0 - lim + b.r; b.v[k] = Math.abs(b.v[k]) * .6; } }
  }
  for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
    const a = balls[i], c = balls[j]; tmp.subVectors(c.p, a.p); const d = tmp.length(), m = a.r + c.r;
    if (d < m && d > 1e-5) { tmp.divideScalar(d); const ov = (m - d) / 2; a.p.addScaledVector(tmp, -ov); c.p.addScaledVector(tmp, ov); const rv = tmp.dot(ax.subVectors(c.v, a.v)); if (rv < 0) { const imp = -rv * .85; a.v.addScaledVector(tmp, -imp); c.v.addScaledVector(tmp, imp); } }
  }
  for (const b of balls) {
    b.m.position.copy(b.p);
    const sp = Math.hypot(b.v.x, b.v.z); if (sp > .001 && b.p.y < b.r + .02) { ax.set(b.v.z, 0, -b.v.x).normalize(); dq.setFromAxisAngle(ax, sp * dt / b.r); b.m.quaternion.premultiply(dq); }
  }
}
/* ---------- inventory: kettlebell + dumbbell at x=4.6 ---------- */
const inv = new THREE.Group(); inv.position.set(4.8, 0, -.4); scene.add(inv);
{
  const blackM = new THREE.MeshStandardMaterial({ color: 0x15171b, roughness: .55, metalness: .4 });
  const pts = []; for (let i = 0; i <= 24; i++) { const a = -Math.PI / 2 + i / 24 * Math.PI * .92; pts.push(new THREE.Vector2(Math.cos(a) * .42 + (i === 0 ? -.15 : 0), Math.sin(a) * .42 + .42)); }
  pts[0].set(0, 0); pts.splice(1, 0, new THREE.Vector2(.26, 0));
  const kb = new THREE.Mesh(new THREE.LatheGeometry(pts, 64), blackM); kb.castShadow = true; inv.add(kb);
  const h = new THREE.Mesh(new THREE.TorusGeometry(.24, .05, 20, 48, Math.PI), blackM); h.position.y = .78; h.castShadow = true; inv.add(h);
  for (const s of [-1, 1]) { const leg = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .12, 20), blackM); leg.position.set(s * .24, .73, 0); inv.add(leg); }
  const band = new THREE.Mesh(new THREE.TorusGeometry(.4, .012, 8, 64), new THREE.MeshStandardMaterial({ color: 0x2b86f0, emissive: 0x2b86f0, emissiveIntensity: .6 })); band.rotation.x = Math.PI / 2; band.position.y = .42; inv.add(band);
  const chromeM = new THREE.MeshStandardMaterial({ color: 0xdfe3e8, metalness: 1, roughness: .15 });
  const db = new THREE.Group(); db.position.set(1.1, .16, .5); db.rotation.y = .5; inv.add(db);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .7, 20), chromeM); bar.rotation.z = Math.PI / 2; db.add(bar);
  for (const s of [-1, 1]) { const hd = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .16, 6), blackM); hd.rotation.z = Math.PI / 2; hd.position.x = s * .3; hd.castShadow = true; db.add(hd); }
}
/* ---------- jersey at x=9 ---------- */
const jersey = new THREE.Group(); jersey.position.set(9.5, 1.25, 0); scene.add(jersey);
const JS = new THREE.Shape();
JS.moveTo(-.17, .62); JS.lineTo(-.45, .55); JS.lineTo(-.74, .30); JS.lineTo(-.6, .14); JS.lineTo(-.42, .28); JS.lineTo(-.43, -.62); JS.quadraticCurveTo(0, -.66, .43, -.62); JS.lineTo(.42, .28); JS.lineTo(.6, .14); JS.lineTo(.74, .30); JS.lineTo(.45, .55); JS.lineTo(.17, .62); JS.quadraticCurveTo(0, .45, -.17, .62);
function piece() {
  const g = new THREE.ExtrudeGeometry(JS, { depth: .03, bevelEnabled: true, bevelThickness: .02, bevelSize: .018, bevelSegments: 3, curveSegments: 20 });
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setZ(i, z + .16 * Math.max(0, 1 - (x / .44) ** 2)); }
  g.computeVertexNormals(); return g;
}
const mk = () => { const c = document.createElement('canvas'); c.width = c.height = 1024; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.repeat.set(1 / 1.5, 1 / 1.3); t.offset.set(.75 / 1.5, .65 / 1.3); return { c, x: c.getContext('2d'), t }; };
const FT = mk(), BT = mk();
const sideM = new THREE.MeshStandardMaterial({ color: 0x1f6fd1, roughness: .8 });
const fM = new THREE.MeshStandardMaterial({ map: FT.t, roughness: .78 }), bM = new THREE.MeshStandardMaterial({ map: BT.t, roughness: .78 });
const front = new THREE.Mesh(piece(), [fM, sideM]); front.castShadow = true; jersey.add(front);
const backP = new THREE.Mesh(piece(), [bM, sideM]); backP.rotation.y = Math.PI; backP.castShadow = true; jersey.add(backP);
const PX = x => (x + .75) / 1.5 * 1024, PY = y => (.65 - y) / 1.3 * 1024;
function fabric(x, col) {
  x.fillStyle = col.c; x.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 1024; i += 4) { x.fillStyle = i % 8 ? 'rgba(255,255,255,.025)' : 'rgba(0,0,0,.03)'; x.fillRect(0, i, 1024, 2); }
  x.fillStyle = col.d; x.fillRect(PX(-.43), PY(.28), PX(-.33) - PX(-.43), PY(-.62) - PY(.28)); x.fillRect(PX(.33), PY(.28), PX(.43) - PX(.33), PY(-.62) - PY(.28));
  x.save(); x.strokeStyle = col.d; x.lineWidth = 26; x.beginPath(); x.moveTo(PX(-.18), PY(.61)); x.quadraticCurveTo(PX(0), PY(.44), PX(.18), PY(.61)); x.stroke(); x.restore();
  x.strokeStyle = col.d; x.lineWidth = 18; x.beginPath(); x.moveTo(PX(-.74), PY(.30)); x.lineTo(PX(-.6), PY(.14)); x.moveTo(PX(.74), PY(.30)); x.lineTo(PX(.6), PY(.14)); x.stroke();
}
const fit = (x, txt, max, size, font) => { let s = size; x.font = `${font} ${s}px H2,H3,H1,sans-serif`; while (x.measureText(txt).width > max && s > 20) { s -= 4; x.font = `${font} ${s}px H2,H3,H1,sans-serif`; } };
drawJersey = () => {
  const col = COLORS[J.col];
  sideM.color.set(col.c);
  let x = FT.x; fabric(x, col); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = col.t;
  fit(x, J.team, 520, 64, '800'); x.fillText(J.team, PX(0), PY(.22));
  x.font = '800 230px H2,H3,H1,sans-serif'; x.fillText(J.num, PX(0), PY(-.12));
  x.font = '800 30px H1,sans-serif'; x.globalAlpha = .9; x.fillText('PROSPORT', PX(.24), PY(.36)); x.globalAlpha = 1;
  FT.t.needsUpdate = true;
  x = BT.x; fabric(x, col); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = col.t;
  fit(x, J.name, 520, 84, '800'); x.fillText(J.name, PX(0), PY(.3));
  x.font = '800 330px H2,H3,H1,sans-serif'; x.fillText(J.num, PX(0), PY(-.14));
  BT.t.needsUpdate = true;
};
drawJersey();
/* ---------- choreography ---------- */
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const K = [
  { p: V(-.4, 2.3, 7.2), t: V(0, .6, 0) },
  { p: V(-2.2, 4.6, 7.4), t: V(0, .3, 0) },
  { p: V(9.5, 1.45, 3.4), t: V(9.5, 1.2, 0) },
  { p: V(3.2, 2.4, 6.2), t: V(4.9, .55, 0) },
  { p: V(0, 2.6, 8.2), t: V(0, .6, 0) },
];
if (MOB) K.forEach((k, i) => { const d = k.p.clone().sub(k.t); k.p.copy(k.t).add(d.multiplyScalar(i === 2 ? 1.25 : 1.55)); });
const sm = x => x * x * (3 - 2 * x), cl = x => Math.max(0, Math.min(1, x));
let prog = 0, target = 0, mx = 0, my = 0, jrot = 0, drag = null;
function measure() { const last = ST[ST.length - 1].offsetTop; const p = cl(scrollY / Math.max(1, last)); const tops = ST.map(s => s.offsetTop / last); let i = 0; while (i < tops.length - 2 && p >= tops[i + 1]) i++; return i + cl((p - tops[i]) / (tops[i + 1] - tops[i])); }
addEventListener('scroll', () => { target = measure(); }, { passive: true });
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); cam.aspect = w / h; if (w >= 820) cam.setViewOffset(w, h, -w * .2, 0, w, h); else cam.setViewOffset(w, h, 0, h * .22, w, h); cam.updateProjectionMatrix(); target = measure(); }
addEventListener('resize', resize); resize();
const ray = new THREE.Raycaster(), pt = new THREE.Vector2();
const cv = $('#gl');
cv.addEventListener('pointerdown', e => {
  pt.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(pt, cam);
  const h = ray.intersectObjects(balls.map(b => b.m), false)[0];
  if (h) { const b = h.object.userData.ball; b.v.y = 5 + Math.random() * 2; b.v.x += (Math.random() - .5) * 3; b.v.z += (Math.random() - .5) * 2; return; }
  if (ray.intersectObject(jersey, true).length) drag = { x: e.clientX, r: jrot };
});
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; if (drag) jrot = drag.r + (e.clientX - drag.x) * .01; });
addEventListener('pointerup', () => { drag = null; });
const tp = new THREE.Vector3(), tt = new THREE.Vector3(), clock = new THREE.Clock();
let lastBack = J.back;
function frame() {
  const dt = Math.min(clock.getDelta(), .033), now = clock.elapsedTime;
  prog += (target - prog) * (RM ? 1 : 1 - Math.pow(.001, dt));
  const i = Math.min(K.length - 2, Math.floor(prog)), f = sm(cl(prog - i));
  tp.lerpVectors(K[i].p, K[i + 1].p, f); tt.lerpVectors(K[i].t, K[i + 1].t, f);
  tp.x += mx * .5; tp.y -= my * .3; cam.position.copy(tp); cam.lookAt(tt);
  if (!RM) { physics(dt / 2); physics(dt / 2); } else if (!frame.once) { for (let k = 0; k < 900; k++) physics(1 / 120); frame.once = 1; }
  if (lastBack !== J.back) { lastBack = J.back; jrot = J.back ? Math.PI : 0; }
  const want = jrot + (drag || RM ? 0 : Math.sin(now * .6) * .25);
  jersey.rotation.y += (want - jersey.rotation.y) * (RM ? 1 : .08);
  jersey.position.y = 1.25 + (RM ? 0 : Math.sin(now * 1.2) * .03);
  inv.rotation.y = RM ? .4 : now * .15;
  renderer.render(scene, cam);
  requestAnimationFrame(frame);
}
frame();
}
