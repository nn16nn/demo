import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import Lenis from './vendor/lenis.mjs';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), cl = x => clamp(x, 0, 1), sm = x => x * x * (3 - 2 * x), ease = k => 1 - Math.pow(1 - k, 3);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, MOB = innerWidth < 860, WA = '77066979772';
let LANG = 'ru'; try { LANG = localStorage.getItem('dastar-lang') || 'ru'; } catch (e) {}
const T = (ru, kk) => LANG === 'kk' ? kk : ru;
const fmt = n => Math.round(n).toLocaleString('ru-RU').replace(/ |,/g, ' ') + ' ₸';
/* ---------- i18n ---------- */
const I18N = $$('[data-kk]'); I18N.forEach(e => { e.dataset.ru = e.innerHTML; });
function setLang(l) { LANG = l; try { localStorage.setItem('dastar-lang', l); } catch (e) {} document.documentElement.lang = l === 'kk' ? 'kk' : 'ru';
  I18N.forEach(e => { e.innerHTML = l === 'kk' ? e.dataset.kk : e.dataset.ru; }); $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l)); updCfg(); }
$$('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));
/* ---------- preloader ---------- */
let opened = false, ready = false; window.__introHold = false;
function setP(p) { $('#num').textContent = String(p).padStart(3, '0'); $('#plogo').style.setProperty('--p', p); $('#pre').style.setProperty('--p', p); }
function reveal() { if (opened) return; opened = true; setP(100); $('#pre').classList.add('out'); if (!window.__introHold) document.body.classList.remove('lock'); }
const preStart = performance.now();
(function tick() { if (opened) return; const k = cl((performance.now() - preStart) / 1300); setP(Math.round((ready ? 1 : .9) * ease(k) * 100)); if (ready && k >= 1) setTimeout(reveal, 200); else requestAnimationFrame(tick); })();
setTimeout(() => { ready = true; }, 6000);
/* ---------- scroll story ---------- */
const story = $('#story'), beats = $$('.beat'), bars = $$('.prog b'), NB = beats.length - 1;
let target = 0, lastBeat = 0, cfgK = 0;
function onScroll() {
  const r = story.getBoundingClientRect(), p = clamp(-r.top / (r.height - innerHeight), 0, 1); target = p * NB;
  const b = Math.min(NB, Math.round(target)); if (b !== lastBeat) { beats[lastBeat].classList.remove('on'); beats[b].classList.add('on'); lastBeat = b; }
  bars.forEach((x, i) => x.classList.toggle('on', i <= b));
  const c = $('#config').getBoundingClientRect(); cfgK = cl(1 - c.top / innerHeight);
}
addEventListener('scroll', onScroll, { passive: true });
if (!RM) { try { new Lenis({ autoRaf: true, lerp: .09, smoothWheel: true }); } catch (e) {} }
/* ---------- config state ---------- */
const THEMES = [
  { id: 'iv', ru: 'Айвори + шафран', kk: 'Айвори + шафран', cloth: 0xf4f1e8, run: 0xe2a72e, sw: '#f4f1e8' },
  { id: 'em', ru: 'Изумруд', kk: 'Зүмірет', cloth: 0xe9efe9, run: 0x2f7a5b, sw: '#2f7a5b' },
  { id: 'ro', ru: 'Роза', kk: 'Раушан', cloth: 0xf6ece9, run: 0xb2475b, sw: '#b2475b' },
  { id: 'sk', ru: 'Небесный', kk: 'Аспан', cloth: 0xeef2f6, run: 0x6f9fbf, sw: '#6f9fbf' }];
const CFG = { g: 200, th: 0, pk: 16000, night: 1 };
$('#th').innerHTML = THEMES.map((t, i) => `<button aria-label="${t.ru}" data-i="${i}" aria-pressed="${i === 0}" style="background:${t.sw}"></button>`).join('');
let applyTheme = () => {}, layoutTables = () => {};
function updCfg() {
  const tables = Math.ceil(CFG.g / 10), th = THEMES[CFG.th], tot = CFG.g * CFG.pk;
  $('#gO').textContent = CFG.g; $('#thO').textContent = T(th.ru, th.kk);
  $('#tables').textContent = T(`${tables} столов · ${CFG.g > 120 ? 'большой зал' : 'малый зал'}`, `${tables} үстел · ${CFG.g > 120 ? 'үлкен зал' : 'кіші зал'}`);
  $('#tot').textContent = fmt(tot);
  const pkN = { 12000: 'Стандарт', 16000: 'Премиум', 22000: 'Люкс' }[CFG.pk];
  const msg = T(`Здравствуйте! DASTAR (3D демо).\nГостей: ${CFG.g} (${tables} столов)\nДекор: ${th.ru}\nМеню: ${pkN}\nПримерно: ${fmt(tot)}\nДата: ___`, `Сәлеметсіз бе! DASTAR (3D демо).\nҚонақ: ${CFG.g} (${tables} үстел)\nБезендіру: ${th.kk}\nМәзір: ${pkN}\nШамамен: ${fmt(tot)}\nКүні: ___`);
  $('#waCfg').href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  $('#waFin').href = `https://wa.me/${WA}?text=${encodeURIComponent(T('Здравствуйте! DASTAR (3D демо): хочу узнать свободные даты.', 'Сәлеметсіз бе! DASTAR (3D демо): бос күндерді білгім келеді.'))}`;
}
$('#g').oninput = e => { CFG.g = +e.target.value; layoutTables(); updCfg(); };
$$('#th button').forEach(b => b.onclick = () => { CFG.th = +b.dataset.i; $$('#th button').forEach(x => x.setAttribute('aria-pressed', x === b)); applyTheme(); updCfg(); });
$$('#pk button').forEach(b => b.onclick = () => { CFG.pk = +b.dataset.v; $$('#pk button').forEach(x => x.setAttribute('aria-pressed', x === b)); updCfg(); });
$$('#lt button').forEach(b => b.onclick = () => { CFG.night = +b.dataset.v; $$('#lt button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
/* ---------- three ---------- */
const canvas = $('#gl'); let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
catch (e) { $('#fallback').style.display = 'block'; canvas.style.display = 'none'; ready = true; }
if (renderer) {
renderer.setPixelRatio(Math.min(devicePixelRatio, MOB ? 1.5 : 2)); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = !MOB; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(); const cBG = new THREE.Color(0x0b2a2e); scene.background = cBG.clone(); scene.fog = new THREE.Fog(0x0b2a2e, 16, 40);
const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .45;
const cam = new THREE.PerspectiveCamera(MOB ? 52 : 38, 1, .1, 120);
const hemi = new THREE.HemisphereLight(0xfff3e0, 0x0b2a2e, .55); scene.add(hemi);
const key = new THREE.DirectionalLight(0xfff1dc, 1.6); key.position.set(-8, 14, -6); key.castShadow = !MOB; key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -14, right: 14, top: 12, bottom: -12, near: 1, far: 40 }); key.shadow.bias = -.0004; scene.add(key);
/* clay / ink-wave patch (from the floorplan intro skill) */
const IU = { uClay: { value: 1 }, uWave: { value: -99 }, uGlow: { value: 0 }, uX0: { value: -12 } };
function patch(m) {
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, IU);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vIP;').replace('#include <project_vertex>', `#include <project_vertex>
      #ifdef USE_INSTANCING
        vIP = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
      #else
        vIP = (modelMatrix * vec4(transformed, 1.0)).xyz;
      #endif`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vIP; uniform float uClay, uWave, uGlow, uX0;
      float ih(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float inz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ih(i),ih(i+vec2(1,0)),f.x),mix(ih(i+vec2(0,1)),ih(i+vec2(1,1)),f.x),f.y);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float wv = (vIP.x - uX0) * .7 + (vIP.z + 10.) * .45 + vIP.y * .1 + (inz(vIP.xz * 1.3 + vIP.y) - .5) * .5;
      float clayW = uClay * smoothstep(uWave - .4, uWave + .02, wv);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.93,.91,.86), clayW);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .9, clayW);')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor *= 1.0 - clayW;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= 1.0 - clayW;')
      .replace('#include <dithering_fragment>', `#include <dithering_fragment>
      { float lum = dot(gl_FragColor.rgb, vec3(.299,.587,.114));
        float s1 = (gl_FragCoord.x + gl_FragCoord.y) / 6.5, s2 = (gl_FragCoord.x - gl_FragCoord.y) / 6.5;
        float l1 = 1. - smoothstep(.06, .06 + fwidth(s1) * 1.2, abs(fract(s1) - .5) - .38);
        float l2 = 1. - smoothstep(.06, .06 + fwidth(s2) * 1.2, abs(fract(s2) - .5) - .38);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(.06,.2,.22), clamp(l1 * smoothstep(.62,.34,lum) + l2 * smoothstep(.4,.16,lum), 0., 1.) * .5 * clayW);
        gl_FragColor.rgb += vec3(.85,.62,.3) * exp(-pow((wv - uWave + .01) * 30., 2.)) * uGlow * .6; }`);
  };
  m.customProgramCacheKey = () => 'dastarClay1'; return m;
}
const std = (c, r = .6, mt = 0, o = {}) => patch(new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: mt, ...o }));
const M = {
  floor: patch(new THREE.MeshPhysicalMaterial({ color: 0x1a2223, roughness: .16, clearcoat: .8, clearcoatRoughness: .1 })),
  wall: std(0x0f3a3f, .85), wall2: std(0x134a50, .7), ceil: std(0x0c2a2e, .95), stage: std(0x1b2a2c, .35),
  gold: std(0xd9a441, .3, 1), cloth: std(0xf4f1e8, .82), run: std(0xe2a72e, .5), chair: std(0xefe9dc, .5),
  arch: std(0xf4f1e8, .65), rose: std(0xb2475b, .6), leaf: std(0x3d6b4f, .6), plate: std(0xfbfaf6, .25),
  bulb: patch(new THREE.MeshStandardMaterial({ color: 0xfff2d8, emissive: 0xffc27a, emissiveIntensity: 2.2, roughness: .4 })) };
const world = new THREE.Group(); scene.add(world);
const add = (geo, mat, x = 0, y = 0, z = 0, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; world.add(m); return m; };
/* room 24 x 18, stage at -z */
const HW = 12, HD = 9, HH = 6.5;
add(new THREE.PlaneGeometry(2 * HW, 2 * HD).rotateX(-Math.PI / 2), M.floor, 0, 0, 0, false);
add(new THREE.BoxGeometry(2 * HW, HH, .3), M.wall, 0, HH / 2, -HD, false);
for (const s of [-1, 1]) {
  add(new THREE.BoxGeometry(.3, HH, 2 * HD), M.wall, s * HW, HH / 2, 0, false);
  for (let k = 0; k < 5; k++) { const z = -6 + k * 3.2;
    add(new THREE.BoxGeometry(.05, 3.2, 1.6), M.wall2, s * (HW - .16), 2, z, false);
    add(new THREE.CylinderGeometry(.8, .8, .05, 40, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateY(s > 0 ? Math.PI : 0), M.wall2, s * (HW - .16), 3.6, z, false);
    const ring = add(new THREE.TorusGeometry(.8, .025, 8, 48, Math.PI), M.gold, s * (HW - .2), 3.6, z, false); ring.rotation.y = Math.PI / 2;
    add(new THREE.SphereGeometry(.1, 12, 8), M.bulb, s * (HW - .4), 2.6, z, false); } }
add(new THREE.BoxGeometry(9, .6, 3.2), M.stage, 0, .3, -7.2);
add(new THREE.BoxGeometry(9.2, .08, .08), M.gold, 0, .62, -5.62);
add(new THREE.BoxGeometry(5.2, 4.4, .1), M.arch, 0, 2.6, -8.75, false);
add(new THREE.TorusGeometry(2.6, .09, 12, 96, Math.PI), M.gold, 0, 3, -8.6);
for (const x of [-2.6, 2.6]) add(new THREE.BoxGeometry(.18, 3, .18), M.gold, x, 1.5 + .6 - .1, -8.6);
add(new THREE.BoxGeometry(5, .76, 1), M.cloth, 0, .98, -7.0);
{ const n = 90, g = new THREE.IcosahedronGeometry(1, 1), mats = [M.rose, M.cloth, M.leaf];
  mats.forEach((mt, mi) => { const im = new THREE.InstancedMesh(g, mt, n); const o = new THREE.Object3D(); let c = 0;
    for (let i = 0; i < n; i++) { const r = Math.random(); if ((r < .55 ? 0 : r < .85 ? 1 : 2) !== mi) continue;
      const a = Math.PI * (i / (n - 1)), R = 2.6 + (Math.random() - .3) * .25, s = .1 + Math.random() * .12;
      o.position.set(Math.cos(a) * R, 3 + Math.sin(a) * R, -8.45 + (Math.random() - .5) * .2); o.scale.setScalar(s); o.updateMatrix(); im.setMatrixAt(c++, o.matrix); }
    im.count = c; world.add(im); }); }
/* chandeliers */
const CH = [[-6, -3.5], [0, -3.5], [6, -3.5], [-6, 2.5], [0, 2.5], [6, 2.5]], chLights = [];
{ const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(.07, 10, 8), M.bulb, CH.length * 20), o = new THREE.Object3D(); let c = 0;
  for (const [x, z] of CH) {
    const r1 = add(new THREE.TorusGeometry(.9, .04, 8, 64), M.gold, x, 5.0, z, false); r1.rotation.x = Math.PI / 2;
    const r2 = add(new THREE.TorusGeometry(.55, .035, 8, 48), M.gold, x, 4.7, z, false); r2.rotation.x = Math.PI / 2;
    add(new THREE.CylinderGeometry(.012, .012, 1.5, 6), M.gold, x, 5.8, z, false);
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; o.position.set(x + Math.cos(a) * .9, 5.08, z + Math.sin(a) * .9); o.updateMatrix(); bulbs.setMatrixAt(c++, o.matrix); }
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; o.position.set(x + Math.cos(a) * .55, 4.78, z + Math.sin(a) * .55); o.updateMatrix(); bulbs.setMatrixAt(c++, o.matrix); }
    const pl = new THREE.PointLight(0xffc98a, 0, 14, 1.6); pl.position.set(x, 4.5, z); world.add(pl); chLights.push(pl); }
  world.add(bulbs); }
const spot = new THREE.SpotLight(0xffe2b8, 0, 30, .55, .6, 1.2); spot.position.set(0, 7, -1); spot.target.position.set(0, 1.5, -8); world.add(spot, spot.target);
/* tables (instanced, re-laid by guest count) */
const MAXT = 40, TR = .95;
const geoTop = new THREE.CylinderGeometry(TR, 1.02, .78, 48).translate(0, .39, 0), geoRun = new THREE.TorusGeometry(.62, .06, 8, 48).rotateX(Math.PI / 2).translate(0, .8, 0);
const geoSeat = new THREE.BoxGeometry(.46, .47, .46).translate(0, .235, 0), geoBack = new THREE.BoxGeometry(.46, .62, .07).translate(0, .78, 0), geoSash = new THREE.BoxGeometry(.48, .07, .09).translate(0, .66, 0);
const geoPlate = new THREE.CylinderGeometry(.12, .12, .015, 20).translate(0, .8, 0), geoStem = new THREE.CylinderGeometry(.025, .025, .55, 8).translate(0, 1.07, 0), geoFl = new THREE.IcosahedronGeometry(.2, 1).translate(0, 1.45, 0);
const iTop = new THREE.InstancedMesh(geoTop, M.cloth, MAXT), iRun = new THREE.InstancedMesh(geoRun, M.run, MAXT), iStem = new THREE.InstancedMesh(geoStem, M.gold, MAXT), iFl = new THREE.InstancedMesh(geoFl, M.rose, MAXT);
const iSeat = new THREE.InstancedMesh(geoSeat, M.chair, MAXT * 10), iBack = new THREE.InstancedMesh(geoBack, M.chair, MAXT * 10), iSash = new THREE.InstancedMesh(geoSash, M.run, MAXT * 10), iPlate = new THREE.InstancedMesh(geoPlate, M.plate, MAXT * 10);
const TI = [iTop, iRun, iStem, iFl], CI = [iSeat, iBack, iSash, iPlate];
[...TI, ...CI].forEach(m => { m.castShadow = true; m.receiveShadow = true; world.add(m); m.frustumCulled = false; });
let SLOTS = [], tablesN = 0, rise = 1; const o3 = new THREE.Object3D();
function slotsFor(n) { const out = [], cols = n > 24 ? 6 : n > 12 ? 5 : 4, sx = n > 24 ? 3.4 : 3.9, sz = 3.3, rows = Math.ceil(n / cols);
  for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), c = i % cols, inRow = Math.min(cols, n - r * cols);
    let x = (c - (inRow - 1) / 2) * sx; if (Math.abs(x) < 2.2 && r === 0) x += x < 0 ? -1.6 : 1.6;
    out.push([x, -2.6 + r * sz - (rows > 3 ? 0 : 0)]); } return out; }
function writeTables(k = 1) {
  const n = tablesN;
  SLOTS.forEach(([x, z], i) => {
    const u = cl((k * (n + 6) - i * .9) / 6), s = Math.max(.001, ease(u));
    o3.position.set(x, 0, z); o3.rotation.set(0, 0, 0); o3.scale.set(1, s, 1); o3.updateMatrix(); TI.forEach(m => m.setMatrixAt(i, o3.matrix));
    for (let j = 0; j < 10; j++) { const a = j / 10 * Math.PI * 2;
      o3.position.set(x + Math.cos(a) * 1.38, 0, z + Math.sin(a) * 1.38); o3.rotation.set(0, -a - Math.PI / 2, 0); o3.scale.set(1, s, 1);
      o3.updateMatrix(); iSeat.setMatrixAt(i * 10 + j, o3.matrix);
      o3.position.set(x + Math.cos(a) * 1.6, 0, z + Math.sin(a) * 1.6); o3.updateMatrix(); iBack.setMatrixAt(i * 10 + j, o3.matrix); iSash.setMatrixAt(i * 10 + j, o3.matrix);
      o3.position.set(x + Math.cos(a) * .72, 0, z + Math.sin(a) * .72); o3.rotation.set(0, 0, 0); o3.updateMatrix(); iPlate.setMatrixAt(i * 10 + j, o3.matrix); } });
  TI.forEach(m => { m.count = n; m.instanceMatrix.needsUpdate = true; }); CI.forEach(m => { m.count = n * 10; m.instanceMatrix.needsUpdate = true; });
}
layoutTables = () => { tablesN = Math.ceil(CFG.g / 10); SLOTS = slotsFor(tablesN); writeTables(rise); };
const cTmpA = new THREE.Color(), cTmpB = new THREE.Color(), cTmpV = new THREE.Vector3(); let thK = 1, thFrom = 0;
applyTheme = () => { thFrom = 1; thK = 0; };
/* ---------- ink seating plan intro ---------- */
const QS = new URLSearchParams(location.search);
let INTRO = !(RM || QS.has('skipIntro')), introT = 0, introSpeed = 1, introDone = !INTRO; window.__introHold = INTRO;
const INTRO_D = 6.4, cPaper = new THREE.Color(0xf1ede3), pill = $('#ipill');
let plan = null, planMat = null;
function drawPlan() {
  const BW = 30, BH = MOB ? 34 : 20, SW = 2304, SH = Math.round(SW * BH / BW), cv = document.createElement('canvas'); cv.width = SW; cv.height = SH; const x = cv.getContext('2d');
  const P = (wx, wz) => [(wx / BW + .5) * SW, ((wz + 1) / BH + .5) * SH], S = m => m / BW * SW;
  x.fillStyle = '#f1ede3'; x.fillRect(0, 0, SW, SH);
  for (let i = 0; i < 2400; i++) { x.strokeStyle = `rgba(${Math.random() < .5 ? '80,90,90' : '255,255,255'},${Math.random() * .07})`; x.lineWidth = .6; const a = Math.random() * SW, b = Math.random() * SH, r = Math.random() * 6.3; x.beginPath(); x.moveTo(a, b); x.lineTo(a + Math.cos(r) * 9, b + Math.sin(r) * 9); x.stroke(); }
  const INK = '#0f3a3f', RED = '#b2475b', mono = (w, s) => `${w} ${s}px ui-monospace,"DejaVu Sans Mono",Menlo,monospace`;
  const [a0, b0] = P(-HW, -HD), [a1, b1] = P(HW, HD); x.fillStyle = INK; x.fillRect(a0 - 10, b0 - 10, a1 - a0 + 20, 12); x.fillRect(a0 - 10, b0 - 10, 12, b1 - b0 + 10); x.fillRect(a1 - 2, b0 - 10, 12, b1 - b0 + 10);
  x.fillRect(a0 - 10, b1 - 2, S(9), 12); x.fillRect(a1 - S(9) + 10, b1 - 2, S(9), 12);
  x.strokeStyle = INK; x.lineWidth = 2.5; { const [p, q] = P(-4.5, -8.8), [p2, q2] = P(4.5, -5.6); x.strokeRect(p, q, p2 - p, q2 - q); const [c1, c2] = P(0, -8.6); x.beginPath(); x.arc(c1, c2, S(2.6), 0, Math.PI, false); x.stroke(); }
  x.setLineDash([S(.15), S(.1)]); x.strokeStyle = RED; x.lineWidth = 1.6; { const [p, q] = P(-2.2, -5), [p2, q2] = P(2.2, -1.2); x.strokeRect(p, q, p2 - p, q2 - q); } x.setLineDash([]);
  SLOTS.forEach(([tx, tz], i) => { const [p, q] = P(tx, tz); x.strokeStyle = INK; x.lineWidth = 2.4; x.beginPath(); x.arc(p, q, S(TR), 0, 7); x.stroke();
    for (let j = 0; j < 10; j++) { const a = j / 10 * Math.PI * 2; x.fillStyle = '#c98a1c'; x.beginPath(); x.arc(p + Math.cos(a) * S(1.4), q + Math.sin(a) * S(1.4), S(.13), 0, 7); x.fill(); }
    x.fillStyle = INK; x.font = mono(700, S(.32)); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(i + 1), p, q); });
  x.fillStyle = INK; x.font = mono(700, S(.4)); x.textAlign = 'center';
  { const [p, q] = P(0, -7.2); x.fillText(T('СЦЕНА', 'САХНА'), p, q); } { const [p, q] = P(0, -3.1); x.fillStyle = RED; x.fillText(T('ТАНЦПОЛ', 'БИ АЛАҢЫ'), p, q); }
  { const [p, q] = P(0, HD - .6); x.fillStyle = INK; x.fillText(T('ВХОД', 'КІРЕБЕРІС'), p, q); }
  { const [p, q] = P(HW - 5.6, HD + 1.2); const w = S(5.4), h = S(1.4); x.strokeStyle = INK; x.lineWidth = 2; x.strokeRect(p, q, w, h); x.font = mono(700, S(.32)); x.textAlign = 'left'; x.fillStyle = INK;
    x.fillText(T(`DASTAR · ПЛАН РАССАДКИ`, `DASTAR · ОТЫРҒЫЗУ ЖОСПАРЫ`), p + S(.2), q + h * .3); x.font = mono(500, S(.26)); x.fillText(T(`${CFG.g} гостей · ${tablesN} столов · М 1:100`, `${CFG.g} қонақ · ${tablesN} үстел · М 1:100`), p + S(.2), q + h * .72);
    x.fillStyle = RED; x.fillRect(p - S(1.3), q + S(.1), S(1.1), S(1.1)); x.fillStyle = '#f1ede3'; x.font = mono(800, S(.26)); x.textAlign = 'center'; x.fillText('DASTAR', p - S(.75), q + S(.67)); }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  planMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, fog: false,
    uniforms: { uTex: { value: tex }, uDraw: { value: 0 }, uTime: { value: 0 }, uWave: IU.uWave, uX0: IU.uX0, uA: { value: 1 } },
    vertexShader: `varying vec3 vW; varying vec2 vU; void main(){ vU = uv; vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform sampler2D uTex; uniform float uDraw,uTime,uWave,uX0,uA; varying vec3 vW; varying vec2 vU;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n2(p);p*=2.03;a*=.5;}return v;}
      void main(){ vec2 wp = vW.xz; vec3 paper = vec3(.945,.929,.89); vec3 tex = texture2D(uTex, vU).rgb;
        float nM = fbm(wp*.18+vec2(uTime*.05,-uTime*.07)), nm = fbm(wp*.5+vec2(-uTime*.08,uTime*.1));
        float d = vU.x*.5 + (1.-vU.y)*.5 + (nM-.5)*.15 + (nm-.5)*.05;
        float sw = mix(-.08, 1.18, uDraw), act = smoothstep(.01,.08,uDraw)*(1.-smoothstep(.92,1.,uDraw));
        float rev = 1. - smoothstep(sw-.068, sw+.012, d);
        float men = exp(-pow((d-(sw-.005))*38.,2.))*act, rose = exp(-pow((d-(sw+.012))*26.,2.))*act;
        vec3 col = mix(paper, tex, rev); col = mix(col, vec3(.7,.3,.36), clamp(rose*.3,0.,.3)); col = mix(col, vec3(.06,.2,.22), clamp(men*.35,0.,.35));
        float wv = (vW.x - uX0)*.7 + (vW.z + 10.)*.45 + (nm-.5)*.6; float gone = smoothstep(uWave-.05, uWave-.6, wv);
        col = mix(col, vec3(.06,.2,.22), exp(-pow((wv-uWave+.1)*9.,2.))*step(-50.,uWave)*.55);
        gl_FragColor = vec4(col, (1.-gone)*uA); }` });
  plan = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH).rotateX(-Math.PI / 2), planMat); plan.position.set(0, .01, -1); plan.renderOrder = -1; scene.add(plan);
}
/* ---------- camera keyframes (one per beat) ---------- */
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const K = [{ p: V(0, 3.2, 15), t: V(0, 2.2, -2) }, { p: V(3.2, 2.3, -1.2), t: V(0, 2.6, -8.4) }, { p: V(-3.6, 2.1, 1.6), t: V(-6.8, .8, -2.2) }, { p: V(5.5, 1.6, 6.5), t: V(0, 4.6, -1) }, { p: V(4.8, 19, 3.5), t: V(4.8, 0, -.8) }];
const KC = { p: V(-9, 7, 13), t: V(2.5, 0, -1) };
if (MOB) { K.forEach((k, i) => { const d = k.p.clone().sub(k.t); k.p.copy(k.t).add(d.multiplyScalar(i === 3 ? 1.08 : 1.3)); }); K[4].p.set(0, 30, 6); K[4].t.set(0, 0, -.6); KC.p.set(-3, 13, 19); KC.t.set(0, 0, -1.5); }
let prog = 0, mx = 0, my = 0, W = 1, H = 1, nightK = 1;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
function size() { W = innerWidth; H = innerHeight; renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); } size(); addEventListener('resize', size);
const tP = new THREE.Vector3(), tT = new THREE.Vector3(), clock = new THREE.Clock();
let iCP, iCT;
function introSetup() {
  drawPlan(); const hh = MOB ? 38 : 26;
  iCP = new THREE.CatmullRomCurve3([V(0, hh, .5), V(0, hh - 1, 1.2), V(-2, hh * .45, 14), K[0].p.clone()], false, 'centripetal', .45);
  iCT = new THREE.CatmullRomCurve3([V(0, 0, -.6), V(0, 0, -.7), V(0, 1, -2), K[0].t.clone()], false, 'centripetal', .45);
  scene.background.copy(cPaper); scene.fog.near = 80; scene.fog.far = 120; rise = 0; writeTables(0); document.body.classList.add('intro');
}
function applyIntro(t) {
  planMat.uniforms.uDraw.value = cl(t / 1.3) * (2 - cl(t / 1.3)); planMat.uniforms.uTime.value = t; planMat.uniforms.uA.value = 1 - sm(cl((t - 4.4) / .35));
  rise = cl((t - 1.3) / 1.9); writeTables(rise);
  const wk = sm(cl((t - 3.1) / 1.5)); IU.uWave.value = t < 3.1 ? -99 : -1 + 30 * wk; IU.uGlow.value = t > 3.1 && t < 4.7 ? 1 : 0; IU.uClay.value = t < 4.7 ? 1 : 0;
  const bgk = sm(cl((t - 3.3) / 1.3)); scene.background.copy(cPaper).lerp(cBG, bgk); scene.fog.color.copy(scene.background); scene.fog.near = 80 - 64 * bgk; scene.fog.far = 120 - 80 * bgk;
  const ck = ease(sm(cl((t - 1.1) / 4.7))); iCP.getPoint(ck, cam.position); cam.lookAt(iCT.getPoint(ck));
  chLights.forEach(l => { l.intensity = 0; }); key.intensity = 1.8;
  if (pill) { $('#ipillL').textContent = T(...[['01 · план зала', '01 · зал жоспары'], ['02 · расстановка', '02 · орналастыру'], ['03 · материалы', '03 · материал'], ['04 · ваш зал', '04 · сіздің зал']][t < 1.3 ? 0 : t < 3.1 ? 1 : t < 4.7 ? 2 : 3]); $('#ipillB').style.setProperty('--f', cl(t / INTRO_D)); pill.classList.toggle('out', t > INTRO_D - .5); }
}
function finishIntro() {
  if (introDone) return; introDone = true; if (plan) { scene.remove(plan); plan.geometry.dispose(); planMat.uniforms.uTex.value.dispose(); planMat.dispose(); plan = null; }
  IU.uClay.value = 0; IU.uWave.value = 99; IU.uGlow.value = 0; rise = 1; writeTables(1); scene.background.copy(cBG); scene.fog.color.copy(cBG); scene.fog.near = 16; scene.fog.far = 40;
  window.__introHold = false; document.body.classList.remove('intro'); if (opened) document.body.classList.remove('lock');
  const b0 = beats[0]; b0.classList.remove('on'); void b0.offsetWidth; requestAnimationFrame(() => b0.classList.add('on')); if (pill) setTimeout(() => pill.remove(), 700);
}

/* ---- signatures: guest's-eye seat view + light show ---- */
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(); let seat = null, seatK = 0, show = 0, showT = 0;
const seatP = new THREE.Vector3(), seatT = new THREE.Vector3(), cShow = new THREE.Color();
function trySeat(e) {
  if (cfgK < .5 || e.target.closest('.cfg,a,button,input,nav,.seatbar')) return;
  ptr.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ptr, cam);
  const hit = ray.intersectObject(iTop, false)[0]; if (!hit || hit.instanceId == null) return;
  const [x, z] = SLOTS[hit.instanceId], a = Math.atan2(8 - z, -x) + Math.PI;
  const sx = x + Math.cos(a) * 1.45, sz = z - Math.sin(a) * 1.45;
  seatP.set(sx, 1.18, z + 1.45 * (z > -6 ? 1 : -1)); seatP.set(x + (x === 0 ? 0 : -Math.sign(x) * .2), 1.18, z + 1.45);
  seatT.set(0, 2.1, -8.4); seat = hit.instanceId + 1;
  $('#seatbar').classList.add('on'); $('#seatN').textContent = seat; document.body.classList.add('seated');
}
addEventListener('click', trySeat);
$('#seatX').onclick = () => { seat = null; $('#seatbar').classList.remove('on'); document.body.classList.remove('seated'); };
addEventListener('keydown', e => { if (e.key === 'Escape' && seat) $('#seatX').click(); });
$('#showB').onclick = e => { show = show ? 0 : 1; e.currentTarget.setAttribute('aria-pressed', !!show); if (show) { CFG.night = 1; $$('#lt button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === '1')); } };
layoutTables(); applyTheme(); thK = 1;
if (INTRO) { introSetup(); const ff = () => { if (introT > .6) introSpeed = 5; }; addEventListener('wheel', ff, { passive: true }); addEventListener('touchmove', ff, { passive: true });
  $('#ipillS').onclick = () => { introT = INTRO_D; }; window.__setIntroT = t => { introT = t; introSpeed = 0; }; }
else { IU.uClay.value = 0; IU.uWave.value = 99; if (pill) pill.remove(); }
function frame() {
  requestAnimationFrame(frame); const dt = Math.min(clock.getDelta(), .05), now = clock.elapsedTime;
  if (!introDone) { if (opened) introT += dt * introSpeed; if (introT >= INTRO_D) finishIntro(); else { applyIntro(introT); renderer.render(scene, cam); return; } }
  prog += (target - prog) * (RM ? 1 : 1 - Math.pow(.002, dt));
  const i = Math.min(K.length - 2, Math.floor(prog)), f = sm(cl(prog - i));
  tP.lerpVectors(K[i].p, K[i + 1].p, f); tT.lerpVectors(K[i].t, K[i + 1].t, f);
  const ck = sm(cfgK); tP.lerp(KC.p, ck); tT.lerp(KC.t, ck);
  seatK += ((seat && ck > .5 ? 1 : 0) - seatK) * (RM ? 1 : .06); if (ck < .5 && seat) { seat = null; $('#seatbar').classList.remove('on'); document.body.classList.remove('seated'); }
  if (seatK > .001) { const k = sm(seatK); tP.lerp(seatP, k); tT.lerp(seatT, k); }
  tP.x += mx * .5 * (1 - seatK); tP.y -= my * .3 * (1 - seatK); cam.position.copy(tP); cam.lookAt(tT);
  if (!MOB) cam.setViewOffset(W, H, -W * .14 * ck * (1 - seatK), 0, W, H); else cam.clearViewOffset();
  /* evening on the light beat, and in the configurator by choice */
  const eveStory = sm(cl((prog - 2.4) / .8)) * (1 - sm(cl((prog - 3.6) / .6))), want = ck > .5 ? CFG.night : Math.max(.35, eveStory);
  nightK += (want - nightK) * (RM ? 1 : .05);
  showT += dt * show;
  chLights.forEach((l, k) => { l.intensity = 22 * nightK * (1 + .06 * Math.sin(now * 2 + k)) * (show ? .55 + .45 * Math.max(0, Math.sin(showT * 4 + k * 1.1)) : 1);
    if (show) l.color.setHSL((showT * .08 + k / 6) % 1, .9, .55); else l.color.lerp(cShow.set(0xffc98a), .05); });
  if (show) { M.bulb.emissive.setHSL((showT * .08) % 1, .9, .6); } else M.bulb.emissive.lerp(cShow.set(0xffc27a), .05);
  spot.intensity = 60 * nightK * (show ? 1.6 : 1); if (show) { spot.target.position.set(Math.sin(showT * .9) * 5, 1, -3 + Math.cos(showT * .7) * 4); spot.color.setHSL((showT * .1 + .5) % 1, .7, .65); } else { spot.target.position.lerp(cTmpV.set(0, 1.5, -8), .05); spot.color.lerp(cShow.set(0xffe2b8), .05); }
  key.intensity = 1.8 * (1 - .75 * nightK); hemi.intensity = .55 * (1 - .55 * nightK); scene.environmentIntensity = .45 * (1 - .4 * nightK); M.bulb.emissiveIntensity = .6 + 2.4 * nightK;
  if (show) { key.intensity *= .35; hemi.intensity *= .5; M.bulb.emissiveIntensity = 3.2 + 1.5 * Math.sin(showT * 6); }
  if (thK < 1) { thK = Math.min(1, thK + dt * 2.5); const th = THEMES[CFG.th]; M.cloth.color.lerp(cTmpA.set(th.cloth), thK); M.run.color.lerp(cTmpB.set(th.run), thK); }
  renderer.render(scene, cam);
}
ready = true; requestAnimationFrame(frame); onScroll();
}
updCfg(); setLang(LANG);
