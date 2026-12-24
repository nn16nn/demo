import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { P, U, tg, wa, LOGO } from './data.js';

const $ = s => document.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
$('#lg').innerHTML = LOGO;
const hi = wa('Сәлеметсіз бе! Сайттан жазып отырмын, киім туралы сұрағым бар.');
$('#waTop').href = hi; $('#waC').href = hi;
addEventListener('scroll', () => document.body.classList.toggle('scrolled', scrollY > 30), { passive: true });

/* ---------- scene ---------- */
const canvas = $('#gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf4e2e0);
scene.fog = new THREE.Fog(0xf4e2e0, 9, 20);
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
const camera = new THREE.PerspectiveCamera(34, 1, .1, 60);

scene.add(new THREE.HemisphereLight(0xfff4f2, 0xd9b8bd, 1.1));
const key = new THREE.DirectionalLight(0xffffff, 1.6);
key.position.set(3, 7, 5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 20 }); key.shadow.radius = 6;
scene.add(key);

// floor
const floor = new THREE.Mesh(new THREE.CircleGeometry(14, 64), new THREE.MeshStandardMaterial({ color: 0xf1d9d7, roughness: .9 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
// round podium
const pod = new THREE.Mesh(new THREE.CylinderGeometry(3.9, 4, .14, 96), new THREE.MeshStandardMaterial({ color: 0xfbf1ef, roughness: .55 }));
pod.position.y = .07; pod.receiveShadow = true; pod.castShadow = true; scene.add(pod);

const gold = new THREE.MeshStandardMaterial({ color: 0xc9a46a, metalness: .95, roughness: .28 });
const R = 3.1, RAIL_Y = 3.05, N = P.length, STEP = Math.PI * 2 / N;
const rack = new THREE.Group(); scene.add(rack);
const ring = new THREE.Mesh(new THREE.TorusGeometry(R, .028, 12, 160), gold);
ring.rotation.x = Math.PI / 2; ring.position.y = RAIL_Y; ring.castShadow = true; rack.add(ring);
for (let k = 0; k < 3; k++) { // rods to ceiling + to podium
  const a = k * Math.PI * 2 / 3 + STEP / 2;
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, RAIL_Y, 10), gold);
  rod.position.set(Math.sin(a) * R, RAIL_Y / 2, Math.cos(a) * R); rod.castShadow = true; rack.add(rod);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 6, 8), gold);
  top.position.set(Math.sin(a) * R, RAIL_Y + 3, Math.cos(a) * R); rack.add(top);
}

/* hanger: hook + shoulders */
function hanger() {
  const g = new THREE.Group();
  const hook = new THREE.Mesh(new THREE.TorusGeometry(.075, .009, 8, 28, Math.PI * 1.45), gold);
  hook.rotation.z = -Math.PI * .2; hook.position.y = .07; g.add(hook);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(.009, .009, .09, 8), gold); stem.position.y = -.04; g.add(stem);
  const path = new THREE.CatmullRomCurve3([new THREE.Vector3(-.62, -.3, 0), new THREE.Vector3(-.3, -.17, 0), new THREE.Vector3(0, -.085, 0), new THREE.Vector3(.3, -.17, 0), new THREE.Vector3(.62, -.3, 0)]);
  const bar = new THREE.Mesh(new THREE.TubeGeometry(path, 40, .022, 10), new THREE.MeshStandardMaterial({ color: 0xf6efe9, roughness: .4 }));
  bar.castShadow = true; g.add(bar);
  const low = new THREE.Mesh(new THREE.CylinderGeometry(.01, .01, 1.24, 8), gold); low.rotation.z = Math.PI / 2; low.position.y = -.3; g.add(low);
  return g;
}

/* photo texture with cover crop + paper frame */
const loader = new THREE.TextureLoader(); loader.setCrossOrigin('anonymous');
const local = location.search.includes('local');
function placeholder(i) {
  const c = document.createElement('canvas'); c.width = 300; c.height = 400; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, ['#d9b3bf', '#c99aa8', '#e2c3c9', '#b98493'][i % 4]); g.addColorStop(1, '#8e5b6b');
  x.fillStyle = g; x.fillRect(0, 0, 300, 400); x.fillStyle = 'rgba(255,255,255,.5)'; x.font = '28px Y'; x.textAlign = 'center'; x.fillText(P[i].n, 150, 210);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const CW = 1.22, CH = 1.66;
const items = [];
let loaded = 0;
P.forEach((x, i) => {
  const piv = new THREE.Group();
  const a = i * STEP;
  piv.position.set(Math.sin(a) * R, RAIL_Y, Math.cos(a) * R); piv.rotation.y = a;
  const h = hanger(); piv.add(h);
  const body = new THREE.Group(); body.position.y = -.3; piv.add(body);
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(CW + .08, CH + .08), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .7, side: THREE.DoubleSide }));
  paper.position.set(0, -CH / 2 - .02, -.004); paper.castShadow = true; body.add(paper);
  const mat = new THREE.MeshStandardMaterial({ roughness: .62, color: 0xffffff });
  const photo = new THREE.Mesh(new THREE.PlaneGeometry(CW, CH), mat); photo.position.set(0, -CH / 2 - .02, 0); body.add(photo);
  // clips
  [-.42, .42].forEach(cx => { const cl = new THREE.Mesh(new THREE.BoxGeometry(.07, .1, .03), gold); cl.position.set(cx, -.03, .01); body.add(cl); });
  // price tag on string
  const tagC = document.createElement('canvas'); tagC.width = 256; tagC.height = 128;
  const tagT = new THREE.CanvasTexture(tagC); tagT.colorSpace = THREE.SRGBColorSpace;
  const drawTag = () => { const c = tagC.getContext('2d'); c.clearRect(0, 0, 256, 128); c.fillStyle = '#ab2654'; c.beginPath(); c.roundRect(8, 8, 240, 112, 18); c.fill(); c.fillStyle = '#fff'; c.font = '700 44px M'; c.textAlign = 'center'; c.fillText(tg(x.p), 128, 80); tagT.needsUpdate = true; };
  drawTag(); document.fonts.ready.then(drawTag);
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(.46, .23), new THREE.MeshBasicMaterial({ map: tagT, transparent: true }));
  tag.position.set(.42, -CH - .24, .02); body.add(tag);
  const str = new THREE.Mesh(new THREE.CylinderGeometry(.003, .003, .14, 4), new THREE.MeshBasicMaterial({ color: 0x6e535a })); str.position.set(.42, -CH - .07, .02); body.add(str);
  const done = t => {
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const ia = t.image.width / t.image.height, ca = CW / CH;
    if (ia > ca) { t.repeat.set(ca / ia, 1); t.offset.set((1 - ca / ia) / 2, 0); } else { t.repeat.set(1, ia / ca); t.offset.set(0, (1 - ia / ca) / 2); }
    mat.map = t; mat.needsUpdate = true; loaded++;
  };
  if (local) done(placeholder(i)); else loader.load(U(x.img, 700), done, undefined, () => done(placeholder(i)));
  photo.userData.i = i; paper.userData.i = i;
  rack.add(piv);
  items.push({ piv, body, mat, sw: 0, sv: 0, hit: [photo, paper] });
});

/* ---------- state ---------- */
let mobile = false;
function layout() {
  const w = innerWidth, h = innerHeight; mobile = w < 760;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = mobile ? 50 : 34; camera.updateProjectionMatrix();
}
addEventListener('resize', layout); layout();
const stage = $('#stage');
const prog = () => { const r = stage.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))); };
let rot = 0, rotV = 0, mx = 0, my = 0, cur = -1, first = true;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
const pick = {};
const dots = $('#dots'); dots.innerHTML = P.map(() => '<i></i>').join('');
function show(i) {
  if (i === cur) return; cur = i; const x = P[i];
  $('#pos').textContent = `${String(i + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
  [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
  $('#pn').textContent = x.n; $('#pd').textContent = x.d; $('#pp').textContent = tg(x.p);
  sizes(i);
}
function sizes(i) {
  const x = P[i];
  $('#ps').innerHTML = x.s.map(s => `<button class="${pick[i] === s ? 'on' : ''}" data-s="${s}">${s}</button>`).join('');
  $('#order').href = wa(`Сәлеметсіз бе! «${x.n}» (${tg(x.p)}) алғым келеді. Өлшемім: ${pick[i] || ''}`);
}
$('#ps').onclick = e => { const b = e.target.closest('[data-s]'); if (b) { pick[cur] = b.dataset.s; sizes(cur); } };
function goTo(i) {
  i = (i + N) % N; const r = stage.getBoundingClientRect();
  const top = scrollY + r.top + (r.height - innerHeight) * (i / (N - 1));
  scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
}
$('#prev').onclick = () => goTo(cur - 1); $('#next').onclick = () => goTo(cur + 1);
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
canvas.addEventListener('click', e => {
  v2.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(v2, camera);
  const h = ray.intersectObjects(items.flatMap(it => it.hit))[0]; if (h) goTo(h.object.userData.i);
});
canvas.addEventListener('pointermove', e => {
  v2.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(v2, camera);
  canvas.style.cursor = ray.intersectObjects(items.flatMap(it => it.hit)).length ? 'pointer' : '';
});

let last = 0;
function frame(t) {
  const dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
  const p = prog();
  const target = -p * (N - 1) * STEP;
  const prev = rot;
  rot = first ? target : rot + (target - rot) * Math.min(1, dt * 6);
  rotV = (rot - prev) / Math.max(dt, .001); first = false;
  rack.rotation.y = rot;
  const idx = Math.round(-rot / STEP); show(Math.min(N - 1, Math.max(0, idx)));
  // camera
  const io0 = Math.max(0, 1 - p * 7), ease = io0 * io0 * (3 - 2 * io0);
  const cz = mobile ? 10.2 : 9.2, cy = mobile ? 2.7 : 2.5;
  const sx = mobile ? 0 : 1.15 + 1.5 * ease;
  camera.position.set(-sx + mx * .35, cy - my * .2, cz);
  camera.lookAt(-sx + .9, mobile ? 1.0 : 1.75, 0);
  // sway physics + focus
  items.forEach((it, i) => {
    const acc = -18 * it.sw - 3.2 * it.sv + rotV * .9;
    it.sv += acc * dt; it.sw += it.sv * dt;
    it.body.rotation.x = reduce ? 0 : THREE.MathUtils.clamp(it.sw, -.5, .5) * .35;
    it.body.rotation.z = reduce ? 0 : Math.sin(t / 1300 + i) * .012;
    const d = Math.abs(((i * STEP + rot) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI); // 0 = back
    const f = d / Math.PI; // 1 = front
    it.mat.color.setScalar(.55 + .45 * f);
    const s = 1 + .08 * Math.pow(f, 8); it.piv.scale.setScalar(s);
  });
  const io = Math.max(0, 1 - p * 9);
  const intro = $('#intro'); intro.style.opacity = io; intro.style.transform = `translateY(${(1 - io) * -20}px)`; intro.style.pointerEvents = io < .2 ? 'none' : '';
  const pa = $('#panel'), po = mobile ? 1 : Math.min(1, 1 - ease + .0); pa.style.opacity = po; pa.style.transform = `translateY(${(1 - po) * 16}px)`; pa.style.pointerEvents = po < .3 ? 'none' : '';
  renderer.render(scene, camera);
}
let run = true;
function loop(t) { if (run) frame(t); requestAnimationFrame(loop); }
document.addEventListener('visibilitychange', () => { run = !document.hidden; });
requestAnimationFrame(t => { frame(t); $('#load').classList.add('off'); requestAnimationFrame(loop); });
window.__b = { frame, stop() { run = false; }, reset() { first = true; } };
