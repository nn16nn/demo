import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { animate, stagger, splitText } from './anime.esm.min.js';
const M = window.Motion, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tg = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₸';
const WA = '77000000000';
addEventListener('scroll', () => document.body.classList.toggle('sc', scrollY > 30), { passive: true });
$$('[data-spring]').forEach(el => M.press(el, () => { M.animate(el, { scale: .95 }, { type: 'spring', stiffness: 600, damping: 22 }); return () => M.animate(el, { scale: 1 }, { type: 'spring', stiffness: 380, damping: 14 }); }));

/* ---------- renderer ---------- */
const canvas = $('#gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
const scene = new THREE.Scene(); const BG = new THREE.Color(0x0f2620); scene.background = BG.clone();
scene.fog = new THREE.Fog(0x0f2620, 8, 22);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
const camera = new THREE.PerspectiveCamera(36, 1, .1, 60);
scene.add(new THREE.HemisphereLight(0xf3e9d9, 0x0f2620, .9));
const key = new THREE.DirectionalLight(0xfff1dc, 1.8); key.position.set(4, 6, 5); scene.add(key);
const heat = new THREE.PointLight(0xff7a2a, 0, 12, 1.6); heat.position.set(0, -1.6, 1); scene.add(heat);

/* ---------- bean geometry (ellipsoid + seam) ---------- */
function beanGeo() {
  const g = new THREE.SphereGeometry(1, 40, 28), p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    if (v.z > 0) { const s = Math.exp(-Math.pow(v.x * 6.5 - Math.sin(v.y * 2.4) * .9, 2)); v.z -= s * .32 * v.z; }
    v.z *= .62; v.x *= .82; v.y *= 1.12; p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals(); return g;
}
const N = 140;
const bMat = new THREE.MeshPhysicalMaterial({ color: 0x8faa63, roughness: .55, clearcoat: .2, clearcoatRoughness: .5 });
const beans = new THREE.InstancedMesh(beanGeo(), bMat, N); scene.add(beans);
const rnd = (a, b) => a + Math.random() * (b - a);
const B = Array.from({ length: N }, (_, i) => ({
  // stage A: floating cloud
  a: new THREE.Vector3(rnd(-1, 4.6), rnd(-2.4, 2.4), rnd(-3.5, 1.2)),
  // stage B: drum orbit params
  ang: Math.random() * Math.PI * 2, rad: rnd(.7, 1.9), dz: rnd(-.9, .9), sp: rnd(.6, 1.2),
  // stage C: cup pile
  c: (() => { const r = Math.sqrt(Math.random()) * .95, t = Math.random() * Math.PI * 2; return new THREE.Vector3(Math.cos(t) * r, -.15 + Math.random() * .25 + (1 - r) * .2, Math.sin(t) * r); })(),
  rot: new THREE.Euler(rnd(0, 6), rnd(0, 6), rnd(0, 6)), rs: new THREE.Vector3(rnd(-.6, .6), rnd(-.6, .6), rnd(-.6, .6)),
  s: rnd(.1, .14), delay: Math.random()
}));
const GREEN = new THREE.Color(0x8faa63), TAN = new THREE.Color(0xb98a4e), BROWN = new THREE.Color(0x4a2a16), DARK = new THREE.Color(0x2c180c);

/* ---------- drum (stage B) ---------- */
const drum = new THREE.Group(); scene.add(drum);
const steel = new THREE.MeshStandardMaterial({ color: 0x9aa39f, metalness: .95, roughness: .32 });
for (let k = 0; k < 2; k++) { const r = new THREE.Mesh(new THREE.TorusGeometry(2.3, .05, 12, 120), steel); r.position.z = k ? 1.1 : -1.1; drum.add(r); }
for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; const bar = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 2.2, 8), steel); bar.rotation.x = Math.PI / 2; bar.position.set(Math.cos(a) * 2.3, Math.sin(a) * 2.3, 0); drum.add(bar); }
// sparks
const SN = 160, sg = new THREE.BufferGeometry(), sp = new Float32Array(SN * 3), sv = [];
for (let i = 0; i < SN; i++) { sp.set([rnd(-2, 2), rnd(-2.6, -1.6), rnd(-1, 1)], i * 3); sv.push(rnd(.6, 1.6)); }
sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
const sparks = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffa24a, size: .045, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
scene.add(sparks);

/* ---------- cup (stage C) ---------- */
const cup = new THREE.Group(); scene.add(cup);
const cer = new THREE.MeshPhysicalMaterial({ color: 0xefe6d6, roughness: .35, clearcoat: .6, clearcoatRoughness: .2, side: THREE.DoubleSide });
const prof = [[0, -1], [.62, -1], [.78, -.92], [.98, -.4], [1.12, .45], [1.14, .55], [1.06, .55], [.95, -.35], [.7, -.84], [0, -.86]].map(([x, y]) => new THREE.Vector2(x, y));
cup.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 72), cer));
const handle = new THREE.Mesh(new THREE.TorusGeometry(.38, .085, 16, 48, Math.PI * 1.25), cer); handle.position.set(1.12, 0, 0); handle.rotation.z = -Math.PI * .62; cup.add(handle);
const saucer = new THREE.Mesh(new THREE.LatheGeometry([[0, -1.12], [1.7, -1.1], [1.86, -.98], [1.8, -.95], [1.6, -1.02], [0, -1.04]].map(([x, y]) => new THREE.Vector2(x, y)), 72), cer); cup.add(saucer);
const crema = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); const g = x.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, '#c98a4e'); g.addColorStop(.55, '#a8683a'); g.addColorStop(.85, '#6b3d1f'); g.addColorStop(1, '#3b2112'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  x.strokeStyle = 'rgba(240,215,170,.55)'; x.lineWidth = 6; x.beginPath(); for (let t = 0; t < 7; t++) { const r = 70 - t * 9; x.moveTo(128 + r, 128); x.arc(128 + t * 2, 128, r, 0, Math.PI * 2); } x.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const coffee = new THREE.Mesh(new THREE.CircleGeometry(1.03, 64), new THREE.MeshPhysicalMaterial({ map: crema, roughness: .25, clearcoat: 1 }));
coffee.rotation.x = -Math.PI / 2; coffee.position.y = .3; coffee.scale.setScalar(.001); cup.add(coffee);
// steam ribbons
const steam = [];
for (let k = 0; k < 3; k++) {
  const pts = Array.from({ length: 24 }, (_, i) => new THREE.Vector3((k - 1) * .35, .6 + i * .07, 0));
  const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, .025, 6);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xefe6d6, transparent: true, opacity: 0, depthWrite: false }));
  m.userData = { pts, k }; cup.add(m); steam.push(m);
}

/* ---------- layout & scroll ---------- */
let mobile = false;
function layout() { const w = innerWidth, h = innerHeight; mobile = w < 760; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = mobile ? 52 : 36; camera.updateProjectionMatrix(); }
addEventListener('resize', layout); layout();
const story = $('#story');
const prog = () => { const r = story.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))); };
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
$$('.prog button').forEach(b => b.onclick = () => { const r = story.getBoundingClientRect(), tgt = [0, .5, .97][+b.dataset.g]; scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * tgt, behavior: reduce ? 'auto' : 'smooth' }); });

/* chapter text (Anime.js) */
const chs = $$('.ch'); let curCh = -1;
chs.forEach(c => { const h = c.querySelector('h1,h2'); c._chars = splitText(h, { words: { wrap: 'clip' }, chars: true }).chars; });
function showCh(i) {
  if (i === curCh) return; const prev = chs[curCh]; curCh = i; const c = chs[i];
  if (prev) { prev.classList.remove('on'); animate(prev, { opacity: 0, duration: 250, ease: 'out(2)' }); }
  c.classList.add('on'); animate(c, { opacity: [0, 1], duration: 300 });
  if (!reduce) { animate(c._chars, { y: ['110%', '0%'], duration: 800, delay: stagger(14), ease: 'out(4)' }); animate(c.querySelectorAll('.k,p,.meter,.btn'), { opacity: [0, 1], y: [12, 0], duration: 600, delay: stagger(80, { start: 250 }), ease: 'out(3)' }); }
  $$('.prog button').forEach((b, k) => b.classList.toggle('on', k === i));
}

/* ---------- frame ---------- */
const dummy = new THREE.Object3D(), col = new THREE.Color(), V = new THREE.Vector3(), Vb = new THREE.Vector3();
let mx = 0, my = 0, last = 0, pS = 0, first = true;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
function frame(t) {
  const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; const tt = reduce ? 0 : t / 1000;
  const pt = prog(); pS = first ? pt : pS + (pt - pS) * Math.min(1, dt * 7); first = false; const p = pS;
  const ab = sm(.22, .42, p), bc = sm(.66, .86, p), roast = sm(.34, .66, p);
  showCh(p < .33 ? 0 : p < .72 ? 1 : 2);
  $('#hint').style.opacity = Math.max(0, 1 - p * 12);
  // roast meters
  $('#temp').textContent = Math.round(20 + roast * 190) + '°C';
  const sec = Math.round(roast * 720); $('#time').textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
  // colour
  const cR = roast < .5 ? col.copy(GREEN).lerp(TAN, roast * 2) : col.copy(TAN).lerp(BROWN, (roast - .5) * 2);
  if (p > .8) cR.lerp(DARK, 0); bMat.color.copy(cR); bMat.clearcoat = .2 + roast * .5;
  // background warms during roast
  scene.background.copy(BG).lerp(new THREE.Color(0x2a1a10), Math.sin(roast * Math.PI) * .55 * (1 - bc));
  scene.fog.color.copy(scene.background);
  heat.intensity = Math.sin(roast * Math.PI) * 9 * (1 - bc);
  // drum
  const drumOn = ab * (1 - sm(.62, .72, p));
  drum.visible = drumOn > .01; drum.scale.setScalar(.6 + .4 * drumOn); drum.rotation.z = tt * .9 + p * 6; drum.children.forEach(c => c.material.opacity = 1);
  drum.position.set(mobile ? 0 : 2.1, mobile ? .9 : 0, 0);
  sparks.material.opacity = Math.sin(roast * Math.PI) * (1 - bc) * .9;
  const sa = sg.attributes.position;
  for (let i = 0; i < SN; i++) { let y = sa.getY(i) + sv[i] * dt * 1.2; if (y > 2.2) y = -2.4; sa.setY(i, y); }
  sa.needsUpdate = true; sparks.position.copy(drum.position);
  // cup
  cup.visible = bc > .01; cup.position.set(mobile ? 0 : 2.0, (mobile ? .7 : -.1) - (1 - bc) * 3, 0); cup.rotation.y = -.5 + mx * .4 + tt * .05; cup.scale.setScalar(mobile ? .85 : 1.0);
  const fill = sm(.86, .97, p); coffee.scale.setScalar(.001 + fill); coffee.position.y = -.5 + fill * .78; coffee.rotation.z = tt * .2;
  steam.forEach(s => { s.material.opacity = fill * .28; const { pts, k } = s.userData; pts.forEach((q, i) => { q.x = (k - 1) * .3 + Math.sin(tt * 1.4 + i * .35 + k * 2) * .12 * (i / 24); q.z = Math.cos(tt * 1.1 + i * .3 + k) * .08 * (i / 24); }); s.geometry.dispose(); s.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, .022, 6); });
  // beans
  for (let i = 0; i < N; i++) {
    const b = B[i];
    // A: floating
    V.copy(b.a); V.y += Math.sin(tt * .6 + i) * .12; if (mobile) { V.x = (b.a.x - 1.8) * .55; V.y = b.a.y * .9 + 1.2; }
    // B: drum orbit
    const ang = b.ang + tt * b.sp * 1.4 + p * 8;
    Vb.set(Math.cos(ang) * b.rad + drum.position.x, Math.sin(ang) * b.rad * .9 + drum.position.y - .1, b.dz);
    V.lerp(Vb, ab);
    // C: into cup (falls, then hidden under coffee surface for most)
    const ci = sm(.66 + b.delay * .12, .8 + b.delay * .1, p);
    const cx = cup.position.x + b.c.x * 1.1, cy = cup.position.y + b.c.y + .25, cz = b.c.z * 1.1;
    V.x += (cx - V.x) * ci; V.y += (cy + (1 - ci) * 2.5 - V.y) * ci; V.z += (cz - V.z) * ci;
    dummy.position.copy(V);
    dummy.rotation.set(b.rot.x + tt * b.rs.x * (1 - ci), b.rot.y + tt * b.rs.y * (1 - ci), b.rot.z + tt * b.rs.z);
    const shrink = 1 - fill;   // beans disappear as coffee fills
    dummy.scale.setScalar(b.s * (1 + roast * .18) * (ci > .99 ? shrink : 1) * (mobile ? .9 : 1));
    dummy.updateMatrix(); beans.setMatrixAt(i, dummy.matrix);
  }
  beans.instanceMatrix.needsUpdate = true;
  // camera
  camera.position.set(mx * .6, (mobile ? .6 : .2) - my * .3 + bc * 3.4, mobile ? 10 - bc * 1.2 : 8.2 - bc * 1.6);
  camera.lookAt(mobile ? 0 : .9 + bc * .3, (mobile ? .9 : 0) - bc * .2, 0);
  renderer.render(scene, camera);
}
let run = true;
function loop(t) { if (run) frame(t); requestAnimationFrame(loop); }
document.addEventListener('visibilitychange', () => { run = !document.hidden; });
document.fonts.ready.then(() => { requestAnimationFrame(t => { frame(t); $('#load').classList.add('off'); requestAnimationFrame(loop); }); });
window.__c = { frame, stop() { run = false; }, reset() { first = true; } };

/* ---------- shop ---------- */
const BEANS = [['Эфиопия', 'Гуджи · 250 г', 'Жасмин, шабдалы, бергамот', 6500], ['Колумбия', 'Уила · 250 г', 'Шоколад, алма, карамель', 5900], ['Кения', 'Ньери AA · 250 г', 'Қарақат, грейпфрут, бал', 7200]];
$('#beans').innerHTML = BEANS.map(([n, o, d, p]) => `<div class="card"><span class="o">${o}</span><b>${n}</b><p>${d}</p><div class="row"><span class="pr">${tg(p)}</span><a class="btn" data-spring target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(`Сәлеметсіз бе! «${n}» дәнін (250 г, ${tg(p)}) алғым келеді.`)}">Тапсырыс</a></div></div>`).join('');
$$('#beans [data-spring]').forEach(el => M.press(el, () => { M.animate(el, { scale: .95 }, { type: 'spring', stiffness: 600, damping: 22 }); return () => M.animate(el, { scale: 1 }, { type: 'spring', stiffness: 380, damping: 14 }); }));
if (!reduce) M.inView('.card', el => { M.animate(el, { opacity: [0, 1], y: [24, 0] }, { duration: .7, ease: [.22, 1, .36, 1] }); }, { amount: .3 });
