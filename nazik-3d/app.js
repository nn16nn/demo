import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const $ = s => document.querySelector(s);
const canvas = $('#gl');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.setClearColor(0x1c1220, 1);

const scene = new THREE.Scene();
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.9;
const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
camera.position.set(0, 0, 7);

// soft backdrop: big gradient plane
const bgMat = new THREE.ShaderMaterial({
  uniforms: { t: { value: 0 }, c1: { value: new THREE.Color(0x3a2140) }, c2: { value: new THREE.Color(0x1c1220) }, c3: { value: new THREE.Color(0x6b2c4f) } },
  vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec2 v;uniform float t;uniform vec3 c1,c2,c3;void main(){vec2 p=v-.5;float d=length(p*vec2(1.6,1.));vec3 c=mix(c1,c2,smoothstep(.0,.7,d));float g=exp(-pow(length(p-vec2(.25*sin(t*.07),.18)),2.)*9.);c=mix(c,c3,g*.55);gl_FragColor=vec4(c,1.);}`,
  depthWrite: false
});
const bg = new THREE.Mesh(new THREE.PlaneGeometry(40, 24), bgMat);
bg.position.z = -8; scene.add(bg);

const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(3, 4, 5); scene.add(key);
const rim = new THREE.PointLight(0xff8fbf, 30, 20); rim.position.set(-3, 1.5, -2); scene.add(rim);
const rim2 = new THREE.PointLight(0xc9a3ff, 18, 20); rim2.position.set(3, -2, -1.5); scene.add(rim2);

const glass = (o = {}) => new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 1, roughness: 0.04, thickness: 0.5, ior: 1.5, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, attenuationColor: new THREE.Color(0xffe8f0), attenuationDistance: 3, ...o });
const gold = new THREE.MeshPhysicalMaterial({ color: 0xe2b77d, metalness: 1, roughness: 0.22, clearcoat: .4 });
const black = new THREE.MeshPhysicalMaterial({ color: 0x141014, metalness: 0.1, roughness: 0.18, clearcoat: 1, clearcoatRoughness: .08 });
const lathe = (pts, seg = 72) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);
const prof = (r, h, b = .12, n = 10) => { // rounded-cylinder profile
  const p = [[0, -h / 2]];
  for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + i / n * Math.PI / 2; p.push([r - b + Math.cos(a) * b, -h / 2 + b + Math.sin(a) * b]); }
  for (let i = 0; i <= n; i++) { const a = i / n * Math.PI / 2; p.push([r - b + Math.cos(a) * b, h / 2 - b + Math.sin(a) * b]); }
  p.push([0, h / 2]); return p;
};

const objs = [];
// 0 — nail polish
const polish = new THREE.Group();
const bodyG = lathe([[0, -.55], [.5, -.55], [.6, -.48], [.62, -.3], [.6, .25], [.48, .42], [.2, .5], [.18, .62], [0, .62]]);
const body = new THREE.Mesh(bodyG, glass({ thickness: .25, attenuationColor: new THREE.Color(0xffffff), attenuationDistance: 50 }));
const liqMat = new THREE.MeshPhysicalMaterial({ color: 0x9b1b30, roughness: .3, clearcoat: .6, metalness: 0 });
const liquid = new THREE.Mesh(lathe([[0, -.47], [.5, -.47], [.53, -.3], [.52, .18], [0, .18]]), liqMat);
const cap = new THREE.Mesh(lathe(prof(.24, 1.05, .06)), black); cap.position.y = 1.1;
const ring = new THREE.Mesh(new THREE.CylinderGeometry(.25, .25, .07, 48), gold); ring.position.y = .6;
polish.add(body, liquid, cap, ring); polish.position.y = -.25;
objs.push(polish);
// 1 — cream jar
const jar = new THREE.Group();
jar.add(new THREE.Mesh(lathe([[0, -.42], [.8, -.42], [.88, -.32], [.9, .2], [.84, .3], [0, .3]]), glass({ roughness: .3, thickness: 1.2, attenuationColor: new THREE.Color(0xf5d2e0) })));
const cream = new THREE.Mesh(lathe([[0, -.34], [.78, -.34], [.8, .08], [.5, .16], [0, .14]]), new THREE.MeshPhysicalMaterial({ color: 0xf7d7e2, roughness: .55, sheen: 1, sheenColor: new THREE.Color(0xffffff) }));
const lid = new THREE.Mesh(lathe(prof(.9, .36, .08)), gold); lid.position.y = .62; lid.rotation.z = -.22; lid.position.x = .45;
jar.add(cream, lid);
objs.push(jar);
// 2 — mascara
const masc = new THREE.Group();
const tube = new THREE.Mesh(lathe(prof(.2, 1.7, .1)), new THREE.MeshPhysicalMaterial({ color: 0xc97a9a, metalness: .7, roughness: .28, clearcoat: 1 }));
tube.position.y = -.55;
const mring = new THREE.Mesh(new THREE.CylinderGeometry(.205, .205, .08, 48), gold); mring.position.y = .34;
const mcap = new THREE.Mesh(lathe(prof(.205, 1.15, .1)), black); mcap.position.y = .95;
masc.add(tube, mring, mcap); masc.rotation.z = -.5;
objs.push(masc);
// 3 — hair oil (dropper)
const oil = new THREE.Group();
const ob = new THREE.Mesh(new RoundedBoxGeometry(1, 1.3, .55, 6, .16), glass({ thickness: 1, attenuationColor: new THREE.Color(0xe7a85a), attenuationDistance: .7 }));
const oilIn = new THREE.Mesh(new RoundedBoxGeometry(.84, .9, .4, 4, .12), new THREE.MeshPhysicalMaterial({ color: 0xd9913d, transmission: .6, roughness: .1, thickness: .4, ior: 1.45 }));
oilIn.position.y = -.17;
const collar = new THREE.Mesh(lathe(prof(.2, .3, .05)), gold); collar.position.y = .8;
const bulb = new THREE.Mesh(new THREE.CapsuleGeometry(.17, .38, 8, 24), black); bulb.position.y = 1.22;
oil.add(ob, oilIn, collar, bulb); oil.position.y = -.15;
objs.push(oil);

const holders = objs.map(o => { const h = new THREE.Group(); h.add(o); scene.add(h); return h; });

// floating petals / bokeh
const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffb3cf, transparent: true, opacity: .35, depthWrite: false }), 26);
const dd = [];
for (let i = 0; i < 26; i++) dd.push({ x: (Math.random() - .5) * 12, y: (Math.random() - .5) * 7, z: -1 - Math.random() * 5, s: .02 + Math.random() * .05, p: Math.random() * 6 });
scene.add(dots);
const m4 = new THREE.Matrix4();

/* shades */
const SH = [['Шие', '#9b1b30'], ['Пион', '#e5839f'], ['Нуд', '#d6a08a'], ['Маржан', '#ef6a57'], ['Түнгі шарап', '#4a1730'], ['Лаванда', '#a98bd0']];
let sh = 0; const target = new THREE.Color(SH[0][1]);
const shBox = $('#shades');
shBox.innerHTML = SH.map(([n, c], i) => `<button role="radio" aria-label="${n}" style="background:${c}" data-i="${i}"></button>`).join('');
function setShade(i) {
  sh = (i + SH.length) % SH.length; target.set(SH[sh][1]);
  shBox.querySelectorAll('button').forEach((b, k) => { b.classList.toggle('on', k === sh); b.setAttribute('aria-checked', k === sh); });
  $('#sname').textContent = SH[sh][0];
  $('#shadeBook').href = 'https://wa.me/77000000000?text=' + encodeURIComponent(`Сәлеметсіз бе! NAZIK-ке маникюрге жазылғым келеді. Лак түсі: «${SH[sh][0]}».`);
  spin = 1;
}
shBox.onclick = e => { const b = e.target.closest('button'); if (b) setShade(+b.dataset.i); };
let spin = 0;
setShade(0);

/* layout targets per section */
const secs = [...document.querySelectorAll('.sec')];
const dotNav = $('#dots');
dotNav.innerHTML = secs.map((s, i) => `<button aria-label="${(s.querySelector('h1,h2') || {}).textContent}" data-i="${i}"></button>`).join('');
dotNav.onclick = e => { const b = e.target.closest('button'); if (b) secs[+b.dataset.i].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };
let mobile = false;
function targetFor(si) {
  const s = secs[si], o = +s.dataset.o, side = s.classList.contains('r') ? -1 : 1;
  return objs.map((_, i) => {
    if (o === -1) { // finale: all in a row
      if (mobile) return { x: (i % 2 ? .62 : -.62), y: i < 2 ? 1.5 : .72, s: .27, v: 1 };
      return { x: (i - 1.5) * 1.6, y: .85, s: .52, v: 1 };
    }
    if (o === i) return mobile ? { x: 0, y: 1.0, s: .72, v: 1 } : { x: side * 1.7, y: -.1, s: .95, v: 1 };
    return { x: (i < o ? -1 : 1) * (mobile ? 3 : 5), y: mobile ? 1.15 : 0, s: .3, v: 0 };
  });
}
let T = [];
function layout() {
  const w = innerWidth, h = innerHeight; mobile = w < 820;
  renderer.setSize(w, h, false); camera.aspect = w / h;
  camera.fov = mobile ? 42 : 32; camera.updateProjectionMatrix();
  T = secs.map((_, i) => targetFor(i));
}
addEventListener('resize', layout); layout();

function scrollPos() { // float section index
  const y = scrollY + innerHeight / 2;
  for (let i = 0; i < secs.length - 1; i++) {
    const a = secs[i].offsetTop + secs[i].offsetHeight / 2, b = secs[i + 1].offsetTop + secs[i + 1].offsetHeight / 2;
    if (y < b) return i + Math.max(0, (y - a) / (b - a));
  }
  return secs.length - 1;
}
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const cur = objs.map(() => ({ x: 0, y: 0, s: 0, v: 0 }));
let mx = 0, my = 0;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });

const ray = new THREE.Raycaster(), pv = new THREE.Vector2();
canvas.style.pointerEvents = 'none';
addEventListener('click', e => {
  if (e.target.closest('a,button,input')) return;
  pv.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(pv, camera);
  if (ray.intersectObject(polish, true).length) setShade(sh + 1);
});

let active = -1;
function frame(t) {
  const f = scrollPos(), i0 = Math.floor(f), i1 = Math.min(secs.length - 1, i0 + 1), k = ease(f - i0);
  const si = Math.round(f);
  if (si !== active) { active = si; dotNav.querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i === si)); }
  const tt = reduce ? 0 : t / 1000;
  holders.forEach((h, i) => {
    const a = T[i0][i], b = T[i1][i];
    const g = { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, s: a.s + (b.s - a.s) * k, v: a.v + (b.v - a.v) * k };
    const c = cur[i]; for (const key of ['x', 'y', 's', 'v']) c[key] += (g[key] - c[key]) * .12;
    h.visible = c.v > .02;
    h.position.set(c.x, c.y + Math.sin(tt * .9 + i) * .06 - (1 - c.v) * .6, 0);
    h.scale.setScalar(Math.max(.001, c.s * (.6 + .4 * c.v)));
    h.rotation.y = tt * .25 + i * 1.3 + mx * .6 + (i === 0 ? spin * Math.PI * 2 : 0);
    h.rotation.x = my * .25;
  });
  spin *= .94; if (spin < .002) spin = 0;
  liqMat.color.lerp(target, .08);
  dd.forEach((d, i) => { m4.makeScale(d.s, d.s, d.s).setPosition(d.x + Math.sin(tt * .2 + d.p) * .3, d.y + Math.sin(tt * .3 + d.p) * .4, d.z); dots.setMatrixAt(i, m4); });
  dots.instanceMatrix.needsUpdate = true;
  bgMat.uniforms.t.value = tt;
  renderer.render(scene, camera);
}
let run = true;
function loop(t) { if (run) frame(t); requestAnimationFrame(loop); }
document.addEventListener('visibilitychange', () => { run = !document.hidden; });
requestAnimationFrame(t => { frame(t); $('#load').classList.add('off'); requestAnimationFrame(loop); });
window.__nazik = { frame, stop() { run = false; }, setShade, snap() { cur.forEach((c, i) => { const s = Math.round(scrollPos()); Object.assign(c, T[s][i]); }); liqMat.color.copy(target); } };
