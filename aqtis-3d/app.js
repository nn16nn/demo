import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
/* ---------- language ---------- */
let L = 'ru'; try { L = localStorage.getItem('aqtis-lang') || 'ru'; } catch (e) {}
const RU = new Map();
function setLang(l) {
  L = l; try { localStorage.setItem('aqtis-lang', l); } catch (e) {}
  document.documentElement.lang = l === 'kk' ? 'kk' : 'ru';
  $$('[data-kk]').forEach(el => { if (!RU.has(el)) RU.set(el, el.innerHTML); el.innerHTML = l === 'kk' ? el.dataset.kk : RU.get(el); });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
  $('#wa').href = 'https://wa.me/77066979772?text=' + encodeURIComponent(l === 'kk' ? 'Сәлеметсіз бе! AQTIS (3D демо): тексеруге жазылғым келеді.' : 'Здравствуйте! AQTIS (3D демо): хочу записаться на осмотр.');
}
$$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.l)));
setLang(L);
const ST = $$('.st');
$('#rail').innerHTML = ST.map((s, i) => `<button aria-label="${i}" data-i="${i}"></button>`).join('');
$('#rail').addEventListener('click', e => { const b = e.target.closest('button'); if (b) ST[+b.dataset.i].scrollIntoView({ behavior: 'smooth' }); });
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOB = innerWidth < 820;
/* ---------- three ---------- */
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas: $('#gl'), antialias: true, powerPreference: 'high-performance' }); }
catch (e) { $('#fallback').style.display = 'block'; $('#gl').style.display = 'none'; $('#loader').classList.add('done'); }
if (renderer) {
renderer.setPixelRatio(Math.min(devicePixelRatio, MOB ? 1.6 : 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
renderer.localClippingEnabled = true;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b1e2a);
scene.fog = new THREE.Fog(0x0b1e2a, 7, 18);
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.9;
const cam = new THREE.PerspectiveCamera(MOB ? 42 : 30, 1, 0.05, 60);
const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-3, 5, 4); scene.add(key);
const rim = new THREE.DirectionalLight(0x2fd1b0, 2.4); rim.position.set(4, 2, -4); scene.add(rim);
const fill = new THREE.DirectionalLight(0xbcd6ff, .6); fill.position.set(1, -1, 3); scene.add(fill);
const grid = new THREE.GridHelper(24, 48, 0x1d5a55, 0x15303e); grid.position.y = -1.75; scene.add(grid);
/* ---------- materials ---------- */
const cut = new THREE.Plane(new THREE.Vector3(0, 0, -1), 3);      // keeps z <= constant
const clean = new THREE.Plane(new THREE.Vector3(0, -1, 0), 2);    // plaque kept where y <= constant
const CP = [cut];
const M = {
  enamel: new THREE.MeshPhysicalMaterial({ color: 0xf4f1ea, roughness: .22, clearcoat: .7, clearcoatRoughness: .2, sheen: .2, clippingPlanes: CP }),
  cement: new THREE.MeshPhysicalMaterial({ color: 0xeee2c6, roughness: .45, clearcoat: .2, clippingPlanes: CP }),
  inside: new THREE.MeshStandardMaterial({ color: 0xe8c98f, roughness: .7, side: THREE.BackSide, clippingPlanes: CP }),
  pulp: new THREE.MeshStandardMaterial({ color: 0xe5606f, roughness: .55, emissive: 0x5a1018, emissiveIntensity: .4, side: THREE.DoubleSide, clippingPlanes: CP }),
  gum: new THREE.MeshPhysicalMaterial({ color: 0xe48b98, roughness: .5, clearcoat: .4, side: THREE.DoubleSide, clippingPlanes: CP }),
  plaque: new THREE.MeshStandardMaterial({ color: 0xd2ad48, roughness: .95, transparent: true, opacity: 0, depthWrite: false, clippingPlanes: [cut, clean] }),
  decay: new THREE.MeshStandardMaterial({ color: 0x3b2817, roughness: .8, emissive: 0x000000, clippingPlanes: CP }),
  zirc: new THREE.MeshPhysicalMaterial({ color: 0xf8f8f5, roughness: .12, clearcoat: 1, clearcoatRoughness: .08, transparent: true, opacity: 0 }),
  ti: new THREE.MeshStandardMaterial({ color: 0xb9c3cb, metalness: 1, roughness: .28 }),
  tiDark: new THREE.MeshStandardMaterial({ color: 0x8d98a1, metalness: 1, roughness: .35 }),
};
/* ---------- geometry ---------- */
const V2 = (x, y) => new THREE.Vector2(x, y);
const sm = x => x * x * (3 - 2 * x), cl = x => Math.max(0, Math.min(1, x));
function crownGeo(sx = 1, sy = 1, seg = MOB ? 72 : 96) {
  const prof = [V2(.40, 0), V2(.46, .1), V2(.53, .28), V2(.555, .46), V2(.53, .62), V2(.47, .73), V2(.37, .8), V2(.25, .79), V2(.13, .73), V2(.001, .7)];
  const g = new THREE.LatheGeometry(prof, seg);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const th = Math.atan2(z, x), r = Math.hypot(x, z);
    const tf = sm(cl((y - .55) / .25));
    y += tf * (.045 + .06 * Math.cos(4 * th + Math.PI / 4)) * Math.min(1, r / .3);
    p.setXYZ(i, x * 1.1 * sx, y * sy, z * sx);
  }
  g.computeVertexNormals(); return g;
}
function rootGeo(len = 1.25, r0 = .2) {
  const prof = []; for (let i = 0; i <= 16; i++) { const t = i / 16; prof.push(V2(Math.max(.004, r0 * Math.pow(1 - t, .55) * (1 - .25 * t)), -t * len)); }
  prof.reverse();
  return new THREE.LatheGeometry(prof, 40);
}
function part(geo, mat, inside = true) {
  const g = new THREE.Group(); g.add(new THREE.Mesh(geo, mat)); if (inside) g.add(new THREE.Mesh(geo, M.inside)); return g;
}
const root = new THREE.Group(); scene.add(root);
const tooth = new THREE.Group(); root.add(tooth);
const crownG = crownGeo();
tooth.add(part(crownG, M.enamel));
const neck = part(new THREE.CylinderGeometry(.40, .34, .32, 48, 1, true), M.cement); neck.position.y = -.16; tooth.add(neck);
const roots = [];
for (const [x, tilt] of [[-.19, -.12], [.19, .12]]) { const r = part(rootGeo(), M.cement); r.position.set(x, -.24, 0); r.rotation.z = tilt; tooth.add(r); roots.push(r); }
/* pulp */
const pulp = new THREE.Group(); tooth.add(pulp);
const ch = new THREE.Mesh(crownGeo(.42, .5), M.pulp); ch.position.y = .12; pulp.add(ch);
const chNeck = new THREE.Mesh(new THREE.CylinderGeometry(.17, .12, .5, 24), M.pulp); chNeck.position.y = -.05; pulp.add(chNeck);
for (const [x, tilt] of [[-.19, -.12], [.19, .12]]) { const c = new THREE.Mesh(rootGeo(1.1, .055), M.pulp); c.position.set(x, -.26, 0); c.rotation.z = tilt; pulp.add(c); }
/* decay spot */
const decay = new THREE.Mesh(new THREE.SphereGeometry(.1, 24, 16), M.decay); decay.position.set(.25, .78, .22); decay.scale.set(1, .55, 1); tooth.add(decay);
/* plaque shell */
const plaque = new THREE.Mesh(crownGeo(1.035, 1.03), M.plaque); plaque.position.y = -.01; tooth.add(plaque);
const plaqueNeck = new THREE.Mesh(new THREE.CylinderGeometry(.42, .37, .2, 48, 1, true), M.plaque); plaqueNeck.position.y = -.05; tooth.add(plaqueNeck);
/* gum */
const gum = new THREE.Mesh(new THREE.TorusGeometry(.6, .01, 10, 96), new THREE.MeshBasicMaterial({ color: 0xe9798d })); gum.rotation.x = Math.PI / 2; gum.scale.set(1.1, 1, 1); gum.position.y = -.14; root.add(gum);
const gum2 = new THREE.Mesh(new THREE.RingGeometry(.4, .6, 96), new THREE.MeshBasicMaterial({ color: 0xe9798d, transparent: true, opacity: .12, side: THREE.DoubleSide, depthWrite: false })); gum2.rotation.x = -Math.PI / 2; gum2.scale.set(1.1, 1, 1); gum2.position.y = -.14; root.add(gum2);
/* zirconia crown (becomes implant crown) */
const cap = new THREE.Mesh(crownGeo(1.06, 1.04), M.zirc); root.add(cap);
/* implant */
const implant = new THREE.Group(); root.add(implant);
const screw = new THREE.Group(); implant.add(screw);
{
  const prof = [V2(.001, -1.25), V2(.06, -1.24), V2(.1, -1.18), V2(.13, -.9), V2(.155, -.4), V2(.165, -.02), V2(.15, 0)];
  screw.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 40), M.ti));
  const pts = [], turns = 9, H = 1.12;
  for (let i = 0; i <= 360; i++) { const t = i / 360, y = -1.17 + t * H, rr = .125 + .055 * cl((y + 1.17) / .4) + .01 * t; pts.push(new THREE.Vector3(Math.cos(t * turns * Math.PI * 2) * rr, y, Math.sin(t * turns * Math.PI * 2) * rr)); }
  screw.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), MOB ? 300 : 500, .022, 8), M.tiDark));
}
const abut = new THREE.Group(); implant.add(abut);
{
  const hex = new THREE.Mesh(new THREE.CylinderGeometry(.13, .15, .16, 6), M.ti); hex.position.y = .08; abut.add(hex);
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(.11, .19, .38, 32), M.ti); cone.position.y = .35; abut.add(cone);
}
implant.visible = false;
/* ---------- choreography ---------- */
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const K = [
  { p: V(3.0, 1.0, 6.2), t: V(0, -.3, 0) },
  { p: V(1.6, 2.3, 3.4), t: V(0, .4, 0) },
  { p: V(.5, .1, 5.6), t: V(0, -.3, 0) },
  { p: V(1.5, 2.0, 3.2), t: V(.1, .45, .1) },
  { p: V(-2.5, 1.6, 4.4), t: V(0, .35, 0) },
  { p: V(3.4, 1.0, 7.0), t: V(0, .15, 0) },
  { p: V(-2.8, 1.1, 6.0), t: V(0, -.2, 0) },
];
if (MOB) K.forEach((k, i) => { const d = k.p.clone().sub(k.t); k.p.copy(k.t).add(d.multiplyScalar(i === 1 || i === 3 ? 1.35 : 1.5)); });
let prog = 0, target = 0, mx = 0, my = 0;
function measure() { const last = ST[ST.length - 1].offsetTop; return cl(scrollY / Math.max(1, last)) * (ST.length - 1); }
addEventListener('scroll', () => { target = measure(); }, { passive: true });
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); cam.aspect = w / h; if (w >= 820) cam.setViewOffset(w, h, -w * .2, 0, w, h); else cam.setViewOffset(w, h, 0, h * .22, w, h); cam.updateProjectionMatrix(); target = measure(); }
addEventListener('resize', resize); resize();
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); $$('#rail button').forEach((b, i) => b.setAttribute('aria-current', ST[i] === e.target)); } else e.target.classList.remove('on'); }), { threshold: .45 });
ST.forEach(s => io.observe(s));
const tmpP = new THREE.Vector3(), tmpT = new THREE.Vector3(), clock = new THREE.Clock();
const cBrown = new THREE.Color(0x3b2817), cMint = new THREE.Color(0x2fd1b0), cEnamel = new THREE.Color(0xf1ede4), cTmp = new THREE.Color();
function frame() {
  const dt = Math.min(clock.getDelta(), .05), now = clock.elapsedTime;
  prog += (target - prog) * (RM ? 1 : 1 - Math.pow(.0008, dt));
  const i = Math.min(K.length - 2, Math.floor(prog)), f = sm(cl(prog - i));
  tmpP.lerpVectors(K[i].p, K[i + 1].p, f); tmpT.lerpVectors(K[i].t, K[i + 1].t, f);
  tmpP.x += mx * .3; tmpP.y -= my * .2;
  cam.position.copy(tmpP); cam.lookAt(tmpT);
  /* idle turn in hero and end */
  const idle = 1 - cl(prog * 2) + sm(cl(prog - 5.4));
  root.rotation.y = RM ? 0 : idle * Math.sin(now * .45) * .7;
  /* s1: plaque appears, then is cleaned top-down */
  const pIn = sm(cl((prog - .25) / .45)), pClean = sm(cl((prog - .8) / .55));
  M.plaque.opacity = .62 * pIn;
  clean.constant = 1.05 - pClean * 1.3;
  /* s2-s3: cutaway */
  const cutK = sm(cl((prog - 1.45) / .6)) * (1 - sm(cl((prog - 3.25) / .5)));
  cut.constant = 3 - cutK * 3;
  /* s3: decay → filling */
  const fillK = sm(cl((prog - 2.55) / .5));
  if (fillK < .5) cTmp.copy(cBrown).lerp(cMint, fillK * 2); else cTmp.copy(cMint).lerp(cEnamel, (fillK - .5) * 2);
  M.decay.color.copy(cTmp); M.decay.emissive.copy(cMint).multiplyScalar(.6 * Math.sin(Math.PI * fillK));
  decay.scale.set(1 + .15 * fillK, .55 - .25 * fillK, 1 + .15 * fillK);
  /* s4: zirconia crown descends */
  const capIn = sm(cl((prog - 3.3) / .7));
  /* s5: tooth leaves, implant explodes; s6: implant assembles */
  const swap = sm(cl((prog - 4.25) / .55));
  const expl = swap * (1 - sm(cl((prog - 5.25) / .6)));
  tooth.position.y = -swap * 3.4; tooth.visible = swap < .98;
  M.enamel.opacity = 1;
  implant.visible = swap > .02;
  screw.position.y = -2.6 * (1 - swap) - .02;
  abut.position.y = .02 + expl * .5;
  cap.position.y = (1 - capIn) * 1.7 + expl * 1.05;
  M.zirc.opacity = capIn;
  cap.visible = capIn > .01;
  renderer.render(scene, cam);
  requestAnimationFrame(frame);
}
renderer.compile(scene, cam);
requestAnimationFrame(() => { $('#loader').classList.add('done'); frame(); });
}
