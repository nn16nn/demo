import * as THREE from 'three';

const $ = s => document.querySelector(s);
const tg = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₸';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA = '77000000000';
const LOCAL = new URLSearchParams(location.search).has('local');
const img = (id, w = 900) => LOCAL ? `qa_img/${id}.jpg` : `https://images.unsplash.com/photo-${id}?w=${w}&q=72&fm=jpg&fit=crop&crop=faces,entropy&ar=3:4`;

const P = [
  ['1564557287817-3785e38ec1f5', 'Худи «Бұлт»', 'Худи', 24900, 1],
  ['1578768079052-aa76e52ff62e', 'Худи «Шөл»', 'Худи', 24900, 0],
  ['1609873814058-a8928924184a', 'Худи «Қара мысық»', 'Худи', 27900, 1],
  ['1565978771542-0db9ab9ad3de', 'Анорак «Түн»', 'Сырт киім', 39900, 0],
  ['1611817757591-c3f345024273', 'Худи «Құм»', 'Худи', 23900, 0],
  ['1685328403732-64be6bb9d112', 'Худи «Сүт»', 'Худи', 24900, 1],
  ['1508216310976-c518daae0cdc', 'Капюшон «Желкен»', 'Әйелдерге', 22900, 0],
  ['1632682582909-2b3a2581eef7', 'Свитшот «Кірпіш»', 'Свитшот', 19900, 0]
].map(([id, n, c, p, nw], i) => ({ i, id, n, c, p, nw, left: 7 + (i * 11) % 38 }));
const SIZES = ['S', 'M', 'L', 'XL'];

/* ---------- shop ---------- */
let cf = 'Барлығы'; const pick = {}; const cart = [];
const cats = ['Барлығы', ...new Set(P.map(p => p.c))];
$('#filt').innerHTML = cats.map(c => `<button data-c="${c}">${c}</button>`).join('');
$('#filt').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { cf = b.dataset.c; shop(); } };
function shop() {
  $('#filt').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.c === cf));
  $('#cat').innerHTML = P.filter(p => cf === 'Барлығы' || p.c === cf).map(p => `<div class="it" id="it${p.i}"><div class="im" style="background-image:url('${img(p.id, 600)}')">${p.nw ? '<span class="nw">ЖАҢА</span>' : ''}</div>
   <div class="ib"><b>${p.n}</b><span style="color:var(--mu);font-size:13.5px">${p.c} · ${p.left} дана қалды</span><span class="pr">${tg(p.p)}</span>
   <div class="sz">${SIZES.map(s => `<button data-p="${p.i}" data-s="${s}" class="${pick[p.i] === s ? 'on' : ''}" aria-pressed="${pick[p.i] === s}">${s}</button>`).join('')}</div>
   <button class="add" data-a="${p.i}" ${pick[p.i] ? '' : 'disabled'}>${pick[p.i] ? 'Себетке салу' : 'Өлшемді таңдаңыз'}</button></div></div>`).join('');
}
$('#cat').onclick = e => {
  const s = e.target.closest('[data-s]'); if (s) { pick[+s.dataset.p] = s.dataset.s; shop(); return; }
  const a = e.target.closest('[data-a]'); if (a && !a.disabled) { const i = +a.dataset.a; cart.push({ i, s: pick[i] }); renderCart(); $('#cnt').animate?.([{ transform: 'scale(1.6)' }, { transform: 'scale(1)' }], { duration: 300 }); }
};
function renderCart() {
  const sum = cart.reduce((a, c) => a + P[c.i].p, 0);
  $('#cnt').textContent = cart.length; $('#tot').textContent = tg(sum);
  $('#dl').innerHTML = cart.length ? cart.map((c, k) => `<div class="ci"><div class="m" style="background-image:url('${img(P[c.i].id, 200)}')"></div><div><b>${P[c.i].n}</b><span>Өлшем ${c.s} · ${tg(P[c.i].p)}</span></div><button data-r="${k}" aria-label="Алып тастау">×</button></div>`).join('') : '<div class="empty">Себет бос. Дроптан бірдеңе таңдаңыз.</div>';
  $('#order').href = `https://wa.me/${WA}?text=` + encodeURIComponent(`Сәлем! QYZYL тапсырыс:\n${cart.map(c => `• ${P[c.i].n}, ${c.s}`).join('\n')}\nЖалпы: ${tg(sum)}\nҚала: `);
  $('#order').style.opacity = cart.length ? 1 : .45; $('#order').style.pointerEvents = cart.length ? '' : 'none';
}
$('#dl').onclick = e => { const r = e.target.closest('[data-r]'); if (r) { cart.splice(+r.dataset.r, 1); renderCart(); } };
const openCart = o => { $('#drawer').classList.toggle('on', o); $('#shade').classList.toggle('on', o); };
$('#cartB').onclick = () => openCart(true); $('#dx').onclick = () => openCart(false); $('#shade').onclick = () => openCart(false);
addEventListener('keydown', e => { if (e.key === 'Escape') openCart(false); });
shop(); renderCart();

/* drop timer: next Friday 20:00 local */
function nextDrop() { const d = new Date(); d.setHours(20, 0, 0, 0); const add = (5 - d.getDay() + 7) % 7; d.setDate(d.getDate() + add); if (d < new Date()) d.setDate(d.getDate() + 7); return d; }
const DROP = nextDrop();
function timer() { let s = Math.max(0, (DROP - new Date()) / 1000 | 0); const v = [s / 86400 | 0, s % 86400 / 3600 | 0, s % 3600 / 60 | 0, s % 60]; $('#timer').innerHTML = v.map((x, i) => `<div><b>${String(x).padStart(2, '0')}</b><span>${['күн', 'сағ', 'мин', 'сек'][i]}</span></div>`).join(''); }
timer(); setInterval(timer, 1000);

/* ---------- 3D ring lookbook ---------- */
const canvas = $('#gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.setClearColor(0x22040f, 1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0x22040f, 4, 16);
const camera = new THREE.PerspectiveCamera(38, 1, .1, 100);
// glow backdrop
const bg = new THREE.Mesh(new THREE.PlaneGeometry(40, 22), new THREE.ShaderMaterial({ depthWrite: false, uniforms: { t: { value: 0 } },
  vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec2 v;uniform float t;void main(){vec2 p=v-vec2(.5,.52);float g=exp(-dot(p*vec2(1.7,2.6),p*vec2(1.7,2.6))*9.);vec3 c=mix(vec3(.133,.016,.059),vec3(.85,.05,.42),g*.75);c+=vec3(1.,.75,0.)*exp(-dot(p-vec2(.18*sin(t*.2),-.05),p-vec2(.18*sin(t*.2),-.05))*60.)*.12;gl_FragColor=vec4(c,1.);}` }));
bg.position.z = -9; scene.add(bg);
// grid floor
const grid = new THREE.GridHelper(40, 40, 0xff1f8e, 0x6b0f2e); grid.position.y = -1.9; grid.material.transparent = true; grid.material.opacity = .35; scene.add(grid);
const tunnel = new THREE.Group(); scene.add(tunnel);
const N = P.length, GAP = 2.6, loader = new THREE.TextureLoader(); loader.setCrossOrigin('anonymous');
const hoops = [];
for (let k = 0; k <= N + 2; k++) {
  const h = new THREE.Mesh(new THREE.TorusGeometry(3.1, .012, 6, 96), new THREE.MeshBasicMaterial({ color: k % 2 ? 0xffc000 : 0xff1f8e, transparent: true, opacity: .55 }));
  h.position.z = -k * GAP + GAP / 2; tunnel.add(h); hoops.push(h);
}
const cards = P.map((p, i) => {
  const a = i * 2.2 + .6, r = 1.75;
  const g = new THREE.Group(); g.position.set(Math.cos(a) * r, Math.sin(a) * r * .55, -i * GAP); g.rotation.set(0, -Math.cos(a) * .35, Math.sin(a) * .08);
  const m = new THREE.MeshBasicMaterial({ color: 0x4a0d24, side: THREE.DoubleSide, transparent: true });
  loader.load(img(p.id, 700), t => { t.colorSpace = THREE.SRGBColorSpace; m.map = t; m.color.set(0xffffff); m.needsUpdate = true; });
  g.add(new THREE.Mesh(new THREE.PlaneGeometry(1.35, 1.8), m));
  const frame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(1.41, 1.86)), new THREE.LineBasicMaterial({ color: 0xffc000, transparent: true, opacity: 0 }));
  frame.position.z = .002; g.add(frame); g.userData = { frame, i, m, base: g.position.clone() };
  tunnel.add(g); return g;
});
// streaks
const SN = 220, sg = new THREE.BufferGeometry(), sp = new Float32Array(SN * 6);
for (let i = 0; i < SN; i++) { const a = Math.random() * Math.PI * 2, r = 3.4 + Math.random() * 3, z = 6 - Math.random() * (N * GAP + 12), l = .3 + Math.random() * .9; sp.set([Math.cos(a) * r, Math.sin(a) * r * .7, z, Math.cos(a) * r, Math.sin(a) * r * .7, z - l], i * 6); }
sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
tunnel.add(new THREE.LineSegments(sg, new THREE.LineBasicMaterial({ color: 0xff7ac0, transparent: true, opacity: .35 })));
grid.visible = false;
let mobile = false;
function layout() { const w = innerWidth, h = innerHeight; mobile = w < 760; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = mobile ? 58 : 38; camera.updateProjectionMatrix(); }
addEventListener('resize', layout); layout();
let mx = 0, my = 0; addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
const ray = new THREE.Raycaster(), pv = new THREE.Vector2();
addEventListener('click', e => {
  if (e.target.closest('a,button,input,.solid,.drawer')) return;
  pv.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(pv, camera);
  const hit = ray.intersectObjects(cards, true)[0]; if (!hit) return;
  let o = hit.object; while (o && o.userData.i === undefined) o = o.parent;
  const el = $('#it' + o.userData.i); if (!el) { cf = 'Барлығы'; shop(); }
  const t = $('#it' + o.userData.i); t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); t.classList.add('hl'); setTimeout(() => t.classList.remove('hl'), 1800);
});
let focusI = -1, first = true, camZ = 6;
function frame(t) {
  const tt = reduce ? 0 : t / 1000;
  const sh = $('#shop').offsetTop, p = Math.min(1, scrollY / Math.max(1, sh - innerHeight * .4));
  const tz = 6.2 - p * ((N - 1) * GAP + 3.2);
  camZ = first ? tz : camZ + (tz - camZ) * .08; first = false;
  const ox = mobile ? 0 : -1.6;
  tunnel.position.x = mobile ? 0 : 1.9; tunnel.position.y = mobile ? 1.3 : 0;
  camera.position.set(mx * .6 + (mobile ? 0 : .3), my * -.35 + (mobile ? 1.3 : 0), camZ);
  camera.lookAt(tunnel.position.x * .15, tunnel.position.y, camZ - 8);
  tunnel.rotation.z = tt * .05 + p * 1.2;
  let bi = 0, bd = 1e9;
  cards.forEach((g, i) => { const d = camZ - 2.6 - g.position.z; const ad = Math.abs(d); if (d > -.5 && ad < bd) { bd = ad; bi = i; }
    g.position.y = g.userData.base.y + Math.sin(tt * .9 + i) * .06; g.userData.frame.material.opacity = 0;
    g.userData.m.opacity = THREE.MathUtils.clamp((camZ - g.position.z) / 1.6, 0, 1); });
  cards[bi].userData.frame.material.opacity = .95;
  hoops.forEach((h, k) => { h.rotation.z = tt * .2 * (k % 2 ? 1 : -1); h.scale.setScalar(1 + .03 * Math.sin(tt * 2 + k)); });
  if (bi !== focusI) { focusI = bi; const f = $('#focus'); f.querySelector('b').textContent = P[bi].n; f.querySelector('span').textContent = `${P[bi].c} · ${tg(P[bi].p)}`; }
  bg.material.uniforms.t.value = tt; bg.position.z = camZ - 14;
  canvas.style.opacity = p >= 1 ? 0 : 1;
  renderer.render(scene, camera);
}
let run = true;
function loop(t) { if (run) frame(t); requestAnimationFrame(loop); }
document.addEventListener('visibilitychange', () => { run = !document.hidden; });
requestAnimationFrame(t => { frame(t); $('#load').classList.add('off'); requestAnimationFrame(loop); });
window.__q = { frame, stop() { run = false; }, reset() { first = true; } };
