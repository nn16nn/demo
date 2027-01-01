import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { animate, stagger, splitText } from './anime.esm.min.js';
import { intro, cursor, magnetic, progressBar, revealHeads, reveal, tilt, fxCSS, reduce } from './fx.js';
import { BOUQUETS, FLOWERS, WRAPS, ICON, LOGO, U, tg, wa } from './data.js';
const M = window.Motion, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
document.head.insertAdjacentHTML('beforeend', `<style>${fxCSS}.fx-prog{background:#2a0f1f}</style>`); document.body.classList.add('fx-hide-cursor');
$('#lg').innerHTML = LOGO;
const hi = wa('Сәлеметсіз бе! Гүл тапсырыс бергім келеді.'); ['#waTop', '#waC'].forEach(s => $(s).href = hi);
addEventListener('scroll', () => document.body.classList.toggle('sc', scrollY > 30), { passive: true });

/* ---------- renderer ---------- */
const canvas = $('#gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0xffe1ec);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
const camera = new THREE.PerspectiveCamera(32, 1, .1, 80);
scene.add(new THREE.HemisphereLight(0xffffff, 0xffc2d9, 1.1));
const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(3, 6, 6); scene.add(key);
const rim = new THREE.DirectionalLight(0xffe08a, 1.6); rim.position.set(-5, 3, -4); scene.add(rim);

/* ---------- flower geometry (procedural petals, merged per type) ---------- */
const C = hex => new THREE.Color(hex);
function petal(w, h, cup, curl, ruffle, cBase, cTip) {
  const g = new THREE.PlaneGeometry(1, 1, 5, 6), p = g.attributes.position, col = [];
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) * 2, v = p.getY(i) + .5; // u -1..1, v 0..1
    const f = Math.pow(Math.sin(Math.PI * (.12 + .88 * v)), .65) * (v < .2 ? .55 + v * 2.2 : 1);
    const x = u * w / 2 * f, y = v * h, z = -cup * u * u + curl * v * v * v + (ruffle ? Math.sin(u * 9 + v * 5) * ruffle * v : 0);
    p.setXYZ(i, x, y, z); const c = cBase.clone().lerp(cTip, Math.min(1, v * 1.3)); col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}
function merge(list) {
  const geos = list.map(g => g.index ? g.toNonIndexed() : g); let n = 0; geos.forEach(g => n += g.attributes.position.count);
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), Co = new Float32Array(n * 3); let o = 0;
  geos.forEach(g => { P.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3); Co.set(g.attributes.color.array, o * 3); o += g.attributes.position.count; });
  const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.BufferAttribute(P, 3)); m.setAttribute('normal', new THREE.BufferAttribute(N, 3)); m.setAttribute('color', new THREE.BufferAttribute(Co, 3)); return m;
}
const place = (g, r0, tilt, ang, y = 0) => g.applyMatrix4(new THREE.Matrix4().makeRotationY(ang).multiply(new THREE.Matrix4().makeTranslation(0, y, r0)).multiply(new THREE.Matrix4().makeRotationX(tilt)));
const ball = (r, c, y = 0, sy = 1) => { const g = new THREE.SphereGeometry(r, 14, 10); g.scale(1, sy, 1); g.translate(0, y, 0); const a = []; for (let i = 0; i < g.attributes.position.count; i++) a.push(c.r, c.g, c.b); g.setAttribute('color', new THREE.Float32BufferAttribute(a, 3)); return g; };
const GA = Math.PI * (3 - Math.sqrt(5));
function flowerGeo(f) {
  const c = C(f.c), c2 = C(f.c2), L = [];
  if (f.k === 'rose') { for (let i = 0; i < 17; i++) { const t = i / 16; L.push(place(petal(.13 + .17 * t, .15 + .14 * t, .05, .05 * t, 0, c2, c), .015 + .05 * t, .12 + 1.2 * Math.pow(t, 1.4), i * 2.4)); } L.push(ball(.06, c2, .06)); }
  else if (f.k === 'peony') { for (let i = 0; i < 32; i++) { const t = i / 31; L.push(place(petal(.15 + .12 * t, .11 + .13 * t, .05, .02, .012, c2, c), .01 + .07 * t, .35 + 1.2 * t, i * GA)); } L.push(ball(.07, C('#ffd23f'), .05)); }
  else if (f.k === 'tulip') { for (let i = 0; i < 6; i++) L.push(place(petal(.21, .38, .1, -.02, 0, c2, c), .035, i < 3 ? .16 : .22, i * Math.PI * 2 / 3 + (i < 3 ? 0 : Math.PI / 3))); }
  else if (f.k === 'ranun') { for (let i = 0; i < 40; i++) { const t = i / 39; L.push(place(petal(.08 + .1 * t, .07 + .1 * t, .035, .02, 0, c2, c), .005 + .05 * t, .08 + 1.35 * t, i * GA)); } }
  else if (f.k === 'chry') { for (let i = 0; i < 38; i++) { const t = i / 37; L.push(place(petal(.05, .2 + .06 * t, .018, -.03, 0, c2, c), .02, .45 + .95 * t, i * GA)); } L.push(ball(.07, C('#ff9d1c'), .02, .6)); }
  else { for (let i = 0; i < 9; i++) { const t = i / 8, g = new THREE.CircleGeometry(.075 - t * .02, 12), a = []; for (let k = 0; k < g.attributes.position.count; k++) { const cc = c.clone().lerp(c2, Math.random() * .5); a.push(cc.r, cc.g, cc.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(a, 3));
    g.applyMatrix4(new THREE.Matrix4().makeRotationY(i * 2.2).multiply(new THREE.Matrix4().makeTranslation(.06, -.1 + t * .55, 0)).multiply(new THREE.Matrix4().makeRotationX(-.8))); L.push(g); } }
  return merge(L);
}
const petalMat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .55, sheen: 1, sheenRoughness: .45, sheenColor: new THREE.Color(0xffffff), side: THREE.DoubleSide });
const GEO = Object.fromEntries(FLOWERS.map(f => [f.k, flowerGeo(f)]));
const FBY = Object.fromEntries(FLOWERS.map(f => [f.k, f]));

/* ---------- bouquet ---------- */
const bq = new THREE.Group(); scene.add(bq);
const stemMat = new THREE.MeshStandardMaterial({ color: 0x2f8a62, roughness: .6 });
const stemGeo = new THREE.CylinderGeometry(.018, .022, 1, 6); stemGeo.translate(0, .5, 0);
const TIE = new THREE.Vector3(0, -1.3, 0);
const live = new Map(); // key -> {mesh, stem, pos, quat, s, ts, dead}
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
let R = 1;
function setBouquet(counts, instant) {
  const list = []; FLOWERS.forEach(f => { for (let i = 0; i < (counts[f.k] || 0); i++) list.push(f.k + ':' + i); });
  const r = rnd(11), order = list.map(k => [k, r()]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
  const n = order.length, s = Math.max(.72, Math.min(1.2, 1.25 - n * .008));
  R = n ? Math.sqrt(n * .2 / Math.PI) * s * 1.05 + .15 : .4;
  const keep = new Set(order);
  live.forEach((o, k) => { if (!keep.has(k)) { o.ts = 0; o.dead = true; } });
  order.forEach((k, i) => {
    const d = Math.sqrt((i + .5) / Math.max(1, n)), a = i * GA, rr = d * R;
    const pos = new THREE.Vector3(Math.cos(a) * rr, .15 + R * .55 * (1 - d * d), Math.sin(a) * rr);
    const type = k.split(':')[0], f = FBY[type];
    const nrm = new THREE.Vector3(pos.x, (pos.y - (-R * .6)) * .9, pos.z).normalize();
    if (f.green) { pos.multiplyScalar(1.02); pos.y -= .12; }
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), nrm).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), a * 3));
    let o = live.get(k);
    if (!o || o.dead) {
      if (o) { bq.remove(o.mesh, o.stem); }
      const mesh = new THREE.Mesh(GEO[type], petalMat), stem = new THREE.Mesh(stemGeo, stemMat); bq.add(stem, mesh);
      o = { mesh, stem, pos: pos.clone(), quat: quat.clone(), s: instant ? s : 0, ts: s, dead: false, delay: instant ? 0 : i * .012 };
      mesh.position.copy(pos); mesh.quaternion.copy(quat); live.set(k, o);
    }
    o.tpos = pos; o.tquat = quat; o.ts = s; o.dead = false;
  });
  return n;
}
// wrap: lathe cone with wavy rim + ribbon
const wrapMat = new THREE.MeshPhysicalMaterial({ color: 0xffc2d9, roughness: .7, sheen: .6, sheenColor: new THREE.Color(0xffffff), side: THREE.DoubleSide });
const prof = []; for (let i = 0; i <= 16; i++) { const t = i / 16; prof.push(new THREE.Vector2(.09 + Math.pow(t, 1.25) * 1, -1.9 + t * 1.75)); }
const coneG = new THREE.LatheGeometry(prof, 72); { const p = coneG.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = p.getY(i); const t = (y + 1.9) / 1.75, a = Math.atan2(z, x);
  p.setY(i, y + Math.sin(a * 7) * .09 * t * t); const k = 1 + Math.sin(a * 14) * .025 * t; p.setX(i, x * k); p.setZ(i, z * k); } coneG.computeVertexNormals(); }
const cone = new THREE.Mesh(coneG, wrapMat); bq.add(cone);
const ribMat = new THREE.MeshStandardMaterial({ color: 0xffd23f, roughness: .35, metalness: .1 });
const rib = new THREE.Group(); bq.add(rib);
rib.add(new THREE.Mesh(new THREE.TorusGeometry(.2, .035, 10, 40), ribMat)); rib.children[0].rotation.x = Math.PI / 2;
[-1, 1].forEach(sd => { const b = new THREE.Mesh(new THREE.TorusGeometry(.12, .03, 8, 24), ribMat); b.scale.set(1.5, .8, 1); b.position.set(sd * .2, .02, .2); b.rotation.z = sd * .4; rib.add(b);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(.07, .5, .012), ribMat); tail.position.set(sd * .1, -.28, .22); tail.rotation.z = sd * .25; rib.add(tail); });
const shadow = new THREE.Mesh(new THREE.CircleGeometry(1.4, 48), new THREE.MeshBasicMaterial({ color: 0x2a0f1f, transparent: true, opacity: .06, depthWrite: false }));
shadow.rotation.x = -Math.PI / 2; shadow.position.y = -1.8; bq.add(shadow);

/* ---------- falling petals ---------- */
const PN = 70, pGeo = petal(.12, .16, .03, .02, 0, C('#ffffff'), C('#ffffff')); pGeo.translate(0, -.08, 0);
const petals = new THREE.InstancedMesh(pGeo, new THREE.MeshStandardMaterial({ roughness: .6, side: THREE.DoubleSide }), PN); scene.add(petals);
const PD = Array.from({ length: PN }, (_, i) => ({ x: (Math.random() - .5) * 16, y: Math.random() * 12 - 6, z: -Math.random() * 6 - .5, v: .25 + Math.random() * .45, r: Math.random() * 6, rs: (Math.random() - .5) * 2, c: ['#ff2d78', '#ffd23f', '#ffffff', '#ff6a3d', '#c9a4ff'][i % 5] }));
PD.forEach((d, i) => petals.setColorAt(i, C(d.c)));
const dm = new THREE.Object3D();

/* ---------- chapters ---------- */
const PRE = [{ rose: 7, peony: 3, ranun: 4, chry: 3, euca: 4 }, { rose: 21, euca: 3 }, { peony: 9, euca: 3 }, { tulip: 19, euca: 2 }];
const BG = ['#ffe1ec', '#ff2d78', '#c9a4ff', '#ffd23f', '#d6f5e6'].map(C), WRP = ['#ffc2d9', '#ffffff', '#fff5ef', '#2a0f1f'];
const user = { rose: 7, peony: 3, tulip: 0, ranun: 4, chry: 3, euca: 4 }; let wrap = WRAPS[1];
const story = $('#story');
const prog = () => { const r = story.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))); };
const CH = [0, .2, .4, .6, .82];
$$('[data-go]').forEach(b => b.onclick = () => { const r = story.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * (CH[+b.dataset.go] + (+b.dataset.go ? .06 : 0)), behavior: reduce ? 'auto' : 'smooth' }); });
const chs = $$('.ch'); let curCh = -1;
chs.forEach(c => { c._c = splitText(c.querySelector('h1,h2'), { words: { wrap: 'clip', class: 'w' }, chars: true }).chars; });
const wrapCol = new THREE.Color(WRP[0]);
function showCh(i) {
  if (i === curCh) return; const prev = chs[curCh]; curCh = i; const c = chs[i];
  if (prev) { prev.classList.remove('on'); animate(prev, { opacity: 0, duration: 250 }); }
  c.classList.add('on'); animate(c, { opacity: [0, 1], duration: 300 });
  if (!reduce) { animate(c._c, { y: ['110%', '0%'], rotate: [8, 0], duration: 850, delay: stagger(12), ease: 'out(4)' }); animate(c.querySelectorAll('.k,p,.meta,.cta,.fls,.wr,.tot,.drag-hint'), { opacity: [0, 1], y: [14, 0], duration: 600, delay: stagger(70, { start: 200 }), ease: 'out(3)' }); }
  $$('.dots button').forEach((b, k) => b.classList.toggle('on', k === i));
  setBouquet(i === 4 ? user : PRE[i]); wrapCol.set(i === 4 ? wrap.c : WRP[i]);
}

/* ---------- constructor ---------- */
$('#fls').innerHTML = FLOWERS.map(f => `<div class="fl"><span class="sw" style="background:${f.c}"></span><b>${f.n}<small>${tg(f.p)}</small></b><button class="qb" data-k="${f.k}" data-d="-1" aria-label="${f.n} азайту">${ICON.minus}</button><span class="qn" id="q-${f.k}">0</span><button class="qb" data-k="${f.k}" data-d="1" aria-label="${f.n} қосу">${ICON.plus}</button></div>`).join('');
$('#wraps').innerHTML = WRAPS.map((w, i) => `<button class="wo" data-i="${i}" aria-pressed="${i === 1}"><i style="background:${w.c}"></i>${w.n}</button>`).join('');
let shown = 0;
const total = () => FLOWERS.reduce((s, f) => s + f.p * user[f.k], 0) + (Object.values(user).some(Boolean) ? wrap.p : 0);
function upd(first) {
  FLOWERS.forEach(f => $('#q-' + f.k).textContent = user[f.k]);
  const t = total(), o = { v: shown };
  if (first || reduce) { shown = t; $('#sum').textContent = tg(t); } else animate(o, { v: t, duration: 450, ease: 'out(3)', onUpdate: () => { shown = o.v; $('#sum').textContent = tg(o.v); } });
  const parts = FLOWERS.filter(f => user[f.k]).map(f => `${f.n} × ${user[f.k]}`).join(', ');
  $('#waB').href = wa(parts ? `Сәлеметсіз бе! 3D конструкторда букет жинадым: ${parts}. Орауы: ${wrap.n}. Баға: ${tg(t)}.` : 'Сәлеметсіз бе! Букет құрастыруға көмек керек.');
  if (!first && curCh === 4) { setBouquet(user); wrapCol.set(wrap.c); }
}
$('#fls').addEventListener('click', e => { const b = e.target.closest('.qb'); if (!b) return; const f = FBY[b.dataset.k];
  user[f.k] = Math.max(0, Math.min(f.max, user[f.k] + +b.dataset.d)); upd(); if (!reduce) animate('#q-' + f.k, { scale: [1.5, 1], duration: 400, ease: 'outBack(3)' }); });
$('#wraps').addEventListener('click', e => { const b = e.target.closest('.wo'); if (!b) return; wrap = WRAPS[+b.dataset.i]; $$('.wo').forEach(x => x.setAttribute('aria-pressed', x === b)); upd(); });
upd(true);

/* ---------- drag to spin ---------- */
let spin = 0, vel = 0, dragging = false, lx = 0;
canvas.addEventListener('pointerdown', e => { dragging = true; lx = e.clientX; canvas.classList.add('drag'); });
addEventListener('pointermove', e => { if (!dragging) return; const dx = e.clientX - lx; lx = e.clientX; vel = dx * .006; spin += vel; });
addEventListener('pointerup', () => { dragging = false; canvas.classList.remove('drag'); });

/* ---------- layout / loop ---------- */
let mobile = false;
function layout() { const w = innerWidth, h = innerHeight; mobile = w < 760; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = mobile ? 44 : 32; camera.updateProjectionMatrix(); }
addEventListener('resize', layout); layout();
let mx = 0, my = 0, pS = 0, first = true, last = 0, bump = 0;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
const ease = x => 1 - Math.pow(1 - x, 3);
function frame(t) {
  const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; const tt = reduce ? 0 : t / 1000;
  const pt = prog(); pS = first ? pt : pS + (pt - pS) * Math.min(1, dt * 6); first = false; const p = pS;
  const i = p < CH[1] ? 0 : p < CH[2] ? 1 : p < CH[3] ? 2 : p < CH[4] ? 3 : 4; showCh(i);
  $('#hint').style.opacity = Math.max(0, 1 - p * 12);
  scene.background.lerp(BG[i], Math.min(1, dt * 3));
  wrapMat.color.lerp(wrapCol, Math.min(1, dt * 4));
  // flowers: spring to targets
  const k = reduce ? 1 : Math.min(1, dt * 6);
  live.forEach((o, key) => {
    if (o.delay > 0) { o.delay -= dt; return; }
    o.s += (o.ts - o.s) * (reduce ? 1 : Math.min(1, dt * (o.dead ? 9 : 5)));
    o.mesh.position.lerp(o.tpos, k); o.mesh.quaternion.slerp(o.tquat, k);
    const pop = o.dead ? o.s : o.s * (1 + Math.sin(Math.min(1, o.s / o.ts) * Math.PI) * .25);
    o.mesh.scale.setScalar(Math.max(.0001, pop));
    const from = o.mesh.position, dir = new THREE.Vector3().subVectors(TIE, from), len = dir.length();
    o.stem.position.copy(from); o.stem.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()); o.stem.scale.set(1, len * (o.s / (o.ts || 1)), 1);
    o.stem.visible = o.s > .02;
    if (o.dead && o.s < .01) { bq.remove(o.mesh, o.stem); live.delete(key); }
  });
  // wrap follows bouquet size
  const wr = cone.userData.r = (cone.userData.r || R) + (R - (cone.userData.r || R)) * Math.min(1, dt * 4);
  cone.scale.set(.55 + wr * .6, 1, .55 + wr * .6); cone.position.y = .38;
  rib.position.set(0, -1.28, 0); rib.scale.setScalar(.8 + wr * .2);
  shadow.scale.setScalar(.35 + wr * .3);
  // pose
  if (!dragging) { vel *= .94; spin += vel; }
  const asp = Math.min(1, camera.aspect / 1.6), baseX = mobile ? 0 : (i === 0 ? 1.75 : 1.5) * (.75 + .25 * asp), baseY = mobile ? (i === 0 ? 1.3 : i === 4 ? 2.05 : 1.35) : .05;
  bq.position.x += (baseX - bq.position.x) * Math.min(1, dt * 3); bq.position.y += (baseY - bq.position.y) * Math.min(1, dt * 3);
  bq.rotation.y = tt * .22 + p * Math.PI * 1.5 + mx * .5 + spin;
  bq.rotation.x = .18 + my * .12 + Math.sin(tt * .8) * .03;
  const sc = (mobile ? (i === 4 ? .62 : .72) : 1) * (1 / Math.max(1, R * .62));
  bq.scale.setScalar(bq.scale.x + (sc - bq.scale.x) * Math.min(1, dt * 3));
  // petals
  PD.forEach((d, j) => { d.y -= d.v * dt * (reduce ? 0 : 1); if (d.y < -6) { d.y = 6; d.x = (Math.random() - .5) * 16; } d.r += d.rs * dt;
    dm.position.set(d.x + Math.sin(tt * .8 + j) * .4, d.y, d.z); dm.rotation.set(d.r, d.r * .7, d.r * .3); dm.scale.setScalar(.9); dm.updateMatrix(); petals.setMatrixAt(j, dm.matrix); });
  petals.instanceMatrix.needsUpdate = true; petals.visible = !reduce;
  camera.position.set(mx * .5, (mobile ? 1.9 : .9) - my * .3, mobile ? 11 : 9.4);
  camera.lookAt(mobile ? 0 : .95, mobile ? 1.1 : 0, 0);
  renderer.render(scene, camera);
}
petals.instanceColor.needsUpdate = true;
let run = true;
function loop(t) { if (run) frame(t); requestAnimationFrame(loop); }
document.addEventListener('visibilitychange', () => { run = !document.hidden; });
setBouquet(PRE[0], true);
document.fonts.ready.then(() => requestAnimationFrame(t => { frame(t); $('#load').classList.add('off'); requestAnimationFrame(loop); intro($('#intro'), () => { const c = curCh; curCh = -1; showCh(Math.max(0, c)); }); }));
window.__c = { frame, stop() { run = false; }, reset() { first = true; } };

/* ---------- below ---------- */
$('#grid').innerHTML = BOUQUETS.slice(0, 8).map(b => `<a class="bq" data-tilt target="_blank" rel="noopener" data-cursor="Тапсыру" href="${wa(`Сәлеметсіз бе! «${b.n}» букетін (${tg(b.p)}) тапсырыс бергім келеді.`)}"><div class="ph"><img src="${U(b.img, 560)}" alt="${b.n} букеті" loading="lazy"></div><div class="bd2"><b>${b.n}</b><p>${b.d}</p><div class="rw"><span class="pr">${tg(b.p)}</span><span class="go">Тапсыру</span></div></div></a>`).join('');
cursor(); progressBar(); revealHeads('h3'); reveal(); tilt(); magnetic('[data-mag]');
