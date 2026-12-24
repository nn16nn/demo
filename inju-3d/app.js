import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { animate, stagger, splitText } from './anime.esm.min.js';
import { intro, cursor, magnetic, progressBar, revealHeads, reveal, tilt, fxCSS, reduce } from './fx.js';
import { SERVICES, ICON, LOGO, tg, wa } from './data.js';
const M = window.Motion, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
document.head.insertAdjacentHTML('beforeend', `<style>${fxCSS}</style>`); document.body.classList.add('fx-hide-cursor');
$('#lg').innerHTML = LOGO;
const hi = wa('Сәлеметсіз бе! Қабылдауға жазылғым келеді.'); ['#waTop', '#waCh', '#waC'].forEach(s => $(s).href = hi);
addEventListener('scroll', () => document.body.classList.toggle('sc', scrollY > 30), { passive: true });

/* ---------- renderer ---------- */
const canvas = $('#gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0xeef3f0);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
const camera = new THREE.PerspectiveCamera(34, 1, .1, 60);
scene.add(new THREE.HemisphereLight(0xffffff, 0xcfe3dc, .8));
const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 6, 5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 8;
Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 }); scene.add(key);
const rim = new THREE.DirectionalLight(0x9fe0d4, 1.4); rim.position.set(-4, 2, -3); scene.add(rim);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: .12 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -2.7; floor.receiveShadow = true; scene.add(floor);

/* ---------- tooth ---------- */
const tooth = new THREE.Group(); scene.add(tooth);
const enamel = new THREE.MeshPhysicalMaterial({ color: 0xf1e8d2, roughness: .22, clearcoat: 1, clearcoatRoughness: .12, sheen: .4, sheenColor: new THREE.Color(0xffffff) });
function crownGeo() {
  const g = new THREE.SphereGeometry(1, 96, 64), p = g.attributes.position, v = new THREE.Vector3();
  const cusps = [[.42, .36], [-.42, .36], [.42, -.36], [-.42, -.36]];
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); v.x *= 1.02; v.z *= .9;
    if (v.y > .25) { let b = 0; cusps.forEach(([cx, cz]) => b += Math.exp(-((v.x - cx) ** 2 + (v.z - cz) ** 2) * 9)); v.y = .25 + (v.y - .25) * .45 + b * .16 - Math.exp(-(v.x ** 2 + v.z ** 2) * 6) * .08; }
    if (v.y < -.15) { const k = 1 - Math.min(1, (-.15 - v.y) * .75); v.x *= .72 + .28 * k; v.z *= .72 + .28 * k; }
    v.y *= .92; p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals(); return g;
}
const crown = new THREE.Group(); tooth.add(crown);
const crownMesh = new THREE.Mesh(crownGeo(), enamel); crownMesh.castShadow = true; crown.add(crownMesh);
function rootGeo(len, r0) { const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push(new THREE.Vector2(r0 * (1 - t * .82) * (1 + Math.sin(t * Math.PI) * .06), -t * len)); } pts.push(new THREE.Vector2(0, -len - .04)); return new THREE.LatheGeometry(pts, 48); }
const roots = new THREE.Group(); tooth.add(roots);
const rootMat = new THREE.MeshPhysicalMaterial({ color: 0xeedfc2, roughness: .45, clearcoat: .3, transparent: true });
[[-.34, -.12], [.34, .12]].forEach(([x, rz]) => { const r = new THREE.Mesh(rootGeo(1.75, .36), rootMat); r.position.set(x, -.55, 0); r.rotation.z = rz; r.castShadow = true; roots.add(r); });
// decay spot + filling
const spotMat = new THREE.MeshStandardMaterial({ color: 0x3b2a1e, roughness: .9, transparent: true });
const spot = new THREE.Mesh(new THREE.SphereGeometry(.3, 32, 16), spotMat); spot.scale.set(1, .4, 1); spot.position.set(.12, .5, .3); crown.add(spot);
// scan ring
const ring = new THREE.Mesh(new THREE.TorusGeometry(1.35, .012, 8, 128), new THREE.MeshBasicMaterial({ color: 0x0f6e69, transparent: true, opacity: 0 })); ring.rotation.x = Math.PI / 2; scene.add(ring);
// implant
const ti = new THREE.MeshStandardMaterial({ color: 0xb8c2c7, metalness: 1, roughness: .28 });
const implant = new THREE.Group(); tooth.add(implant);
const core = new THREE.Mesh(new THREE.CylinderGeometry(.26, .16, 1.7, 40), ti); core.position.y = -1.35; implant.add(core);
const helix = new THREE.Curve(); helix.getPoint = (t, o = new THREE.Vector3()) => { const a = t * Math.PI * 2 * 7, r = .3 - t * .1; return o.set(Math.cos(a) * r, -.55 - t * 1.6, Math.sin(a) * r); };
implant.add(new THREE.Mesh(new THREE.TubeGeometry(helix, 400, .035, 8), ti));
const abut = new THREE.Mesh(new THREE.CylinderGeometry(.2, .27, .5, 32), ti); abut.position.y = -.3; implant.add(abut);
implant.traverse(m => m.isMesh && (m.castShadow = true));
// sparkles
const SN = 70, sg = new THREE.BufferGeometry(), sp = new Float32Array(SN * 3), sph = [];
for (let i = 0; i < SN; i++) { const a = Math.random() * Math.PI * 2, r = 1 + Math.random() * .9; sp.set([Math.cos(a) * r, Math.random() * 2.2 - .9, Math.sin(a) * r], i * 3); sph.push(Math.random() * 6); }
sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
const sparkTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.3, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); x.fillStyle = '#fff'; x.fillRect(30, 4, 4, 56); x.fillRect(4, 30, 56, 4); return new THREE.CanvasTexture(c); })();
const sparks = new THREE.Points(sg, new THREE.PointsMaterial({ map: sparkTex, size: .22, transparent: true, opacity: 0, depthWrite: false, color: 0xffffff }));
tooth.add(sparks);
// soft halo disc behind
const halo = new THREE.Mesh(new THREE.CircleGeometry(2.6, 64), new THREE.MeshBasicMaterial({ color: 0xd4ede4, transparent: true, opacity: .95, toneMapped: false })); halo.position.z = -2.2; scene.add(halo);

/* ---------- layout / scroll ---------- */
let mobile = false;
function layout() { const w = innerWidth, h = innerHeight; mobile = w < 760; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = mobile ? 46 : 34; camera.updateProjectionMatrix(); }
addEventListener('resize', layout); layout();
const story = $('#story');
const prog = () => { const r = story.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))); };
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
$$('.prog button').forEach(b => b.onclick = () => { const r = story.getBoundingClientRect(), tgt = [.02, .34, .6, .95][+b.dataset.g]; scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * tgt, behavior: reduce ? 'auto' : 'smooth' }); });
const chs = $$('.ch'); let curCh = -1;
chs.forEach(c => { c._c = splitText(c.querySelector('h1,h2'), { words: { wrap: 'clip', class: 'w' }, chars: true }).chars; });
function showCh(i) {
  if (i === curCh) return; const prev = chs[curCh]; curCh = i; const c = chs[i];
  if (prev) { prev.classList.remove('on'); animate(prev, { opacity: 0, duration: 250 }); }
  c.classList.add('on'); animate(c, { opacity: [0, 1], duration: 300 });
  if (!reduce) { animate(c._c, { y: ['110%', '0%'], rotate: [8, 0], duration: 850, delay: stagger(14), ease: 'out(4)' }); animate(c.querySelectorAll('.k,p,.meta,.btn'), { opacity: [0, 1], y: [14, 0], duration: 600, delay: stagger(80, { start: 220 }), ease: 'out(3)' }); }
  $$('.prog button').forEach((b, k) => b.classList.toggle('on', k === i));
}
const A3 = new THREE.Color(0xe2cd9c), MID = new THREE.Color(0xf1e8d2), BL1 = new THREE.Color(0xfdfcf8), SHADES = ['A3', 'A2', 'A1', 'B1', 'BL2', 'BL1'];
let mx = 0, my = 0, pS = 0, first = true, last = 0;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
function frame(t) {
  const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; const tt = reduce ? 0 : t / 1000;
  const pt = prog(); pS = first ? pt : pS + (pt - pS) * Math.min(1, dt * 7); first = false; const p = pS;
  showCh(p < .24 ? 0 : p < .5 ? 1 : p < .76 ? 2 : 3);
  $('#hint').style.opacity = Math.max(0, 1 - p * 14);
  // stage 2: decay -> filling
  const scan = sm(.24, .36, p), heal = sm(.36, .48, p), lift = sm(.52, .62, p), place = sm(.64, .74, p), white = sm(.78, .95, p);
  spot.visible = p > .22 && p < .52;
  spotMat.color.set(0x3b2a1e).lerp(new THREE.Color(0xf1e8d2), heal); spotMat.opacity = sm(.2, .27, p) * (1 - sm(.47, .5, p));
  spot.scale.set(1 - heal * .1, .35 + heal * .1, 1 - heal * .1);
  ring.material.opacity = Math.sin(scan * Math.PI) * .9; ring.position.copy(tooth.position); ring.position.y += 1.2 - scan * 3.4; ring.scale.setScalar(1 - Math.abs(.5 - scan) * .3);
  $('#heal').textContent = Math.round(heal * 100) + '%';
  // stage 3: implant
  crown.position.y = lift * 1.5 * (1 - place) + place * .0;
  roots.children.forEach(r => r.material.opacity = 1 - lift);
  roots.visible = lift < .99;
  implant.visible = lift > .01; implant.position.y = (1 - sm(.56, .66, p)) * -2.4; implant.rotation.y = (1 - sm(.56, .7, p)) * 8;
  implant.children.forEach(m => m.material && (m.material.opacity = 1));
  // after implant stage keep implant until whitening done, crown on abutment
  if (p > .74) crown.position.y = 0;
  // stage 4: whitening
  const base = p < .76 ? MID : A3.clone().lerp(MID, 0);
  enamel.color.copy(p < .76 ? MID : A3).lerp(BL1, white);
  if (p > .74 && p < .78) enamel.color.copy(MID).lerp(A3, sm(.74, .78, p));
  $('#shade').textContent = SHADES[Math.min(5, Math.round(white * 5))];
  sparks.material.opacity = Math.max(sm(.4, .48, p) * (1 - sm(.5, .54, p)), white) * .9;
  const sa = sg.attributes.position; for (let i = 0; i < SN; i++) sparks.material.size = .2 + Math.sin(tt * 3) * .03;
  sparks.rotation.y = tt * .4;
  // tooth pose
  tooth.position.set(mobile ? 0 : 1.8, mobile ? 1.1 : .25, 0);
  tooth.rotation.y = tt * .25 + p * Math.PI * 2.2 + mx * .6; tooth.rotation.x = .15 + my * .2 + Math.sin(tt * .7) * .05;
  tooth.scale.setScalar((mobile ? .75 : 1) * (1 + white * .08));
  halo.position.x = tooth.position.x; halo.position.y = tooth.position.y; halo.scale.setScalar(1 + Math.sin(tt * 1.2) * .03 + white * .15);
  floor.position.y = tooth.position.y - 2.7;
  camera.position.set(mx * .5, (mobile ? 1.4 : .6) - my * .3, (mobile ? 10.5 : 9) - white * .8);
  camera.lookAt(mobile ? 0 : .9, mobile ? .7 : 0, 0);
  renderer.render(scene, camera);
}
let run = true;
function loop(t) { if (run) frame(t); requestAnimationFrame(loop); }
document.addEventListener('visibilitychange', () => { run = !document.hidden; });
document.fonts.ready.then(() => requestAnimationFrame(t => { frame(t); $('#load').classList.add('off'); requestAnimationFrame(loop); intro($('#intro'), () => { const c = curCh; curCh = -1; showCh(Math.max(0, c)); }); }));
window.__c = { frame, stop() { run = false; }, reset() { first = true; } };

/* ---------- below ---------- */
$('#grid').innerHTML = SERVICES.map(s => `<a class="svc" data-tilt target="_blank" rel="noopener" data-cursor="Жазылу" href="${wa(`Сәлеметсіз бе! «${s.n}» қызметіне жазылғым келеді.`)}"><span class="ic">${ICON[s.k]}</span><b>${s.n}</b><p>${s.d}</p><span class="pr">${tg(s.p)}-ден</span></a>`).join('');
cursor(); progressBar(); revealHeads('h3'); reveal(); tilt(); magnetic('[data-mag]');
