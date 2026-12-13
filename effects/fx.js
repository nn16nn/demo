// 10 эффектов — Nurbol Dev. Каждый эффект: отдельная init-функция, анимация только transform/opacity или canvas/WebGL.
import * as THREE from 'three';
const $ = s => document.querySelector(s);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DPR = Math.min(devicePixelRatio || 1, 2);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const IMGS = ['img/k1.jpg', 'img/h1.jpg', 'img/k2.jpg', 'img/h2.jpg', 'img/f1.jpg', 'img/k3.jpg', 'img/h3.jpg', 'img/f2.jpg', 'img/h4.jpg'];
const loadImg = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
/* run a loop only while the section is on screen */
function whenVisible(el, fn) { let on = false, raf = 0; const loop = t => { if (!on) return; fn(t); raf = requestAnimationFrame(loop); };
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !on) { on = true; raf = requestAnimationFrame(loop); } else if (!e.isIntersecting) { on = false; cancelAnimationFrame(raf); } }), { rootMargin: '100px' }).observe(el); }
const sectionProgress = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight), 0, 1); };
/* draw a "mini site" into a canvas (used as texture for glass, silk, water) */
function drawPage(ctx, w, h, o) {
  const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, o.bg[0]); g.addColorStop(1, o.bg[1]); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const pad = Math.max(24, w * .06), s = Math.min(w, h * 1.6) / 1200;
  if (o.img) { const iw = w * (w > h ? .42 : .8), ih = iw * o.img.height / o.img.width, x = w > h ? w - pad - iw : pad, y = w > h ? h * .2 : h * .48;
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, iw, Math.min(ih, h * .62), 18 * s + 6); ctx.clip(); ctx.drawImage(o.img, x, y, iw, ih); ctx.restore(); }
  ctx.fillStyle = o.ink; ctx.font = `800 ${Math.round(22 * s + 8)}px ${o.nav || 'Onest'}`; ctx.fillText(o.brand, pad, pad + 34 * s);
  ctx.font = `500 ${Math.round(14 * s + 6)}px Onest`; ctx.globalAlpha = .75; if (w > 640) o.links.forEach((l, i) => ctx.fillText(l, pad + (180 + i * 120) * s + 40, pad + 32 * s)); ctx.globalAlpha = 1;
  ctx.font = `${o.hw || 600} ${Math.round(74 * s + 14)}px ${o.font}`; const lines = o.title, lh = (74 * s + 14) * 1.05;
  lines.forEach((l, i) => ctx.fillText(l, pad, h * (w > h ? .38 : .2) + i * lh));
  ctx.font = `400 ${Math.round(18 * s + 7)}px Onest`; ctx.globalAlpha = .82; ctx.fillText(o.sub, pad, h * (w > h ? .38 : .2) + lines.length * lh + 10 * s); ctx.globalAlpha = 1;
  const by = h * (w > h ? .38 : .2) + lines.length * lh + 50 * s, bw = 230 * s + 80, bh = 54 * s + 14;
  ctx.fillStyle = o.btn; ctx.beginPath(); ctx.roundRect(pad, by, bw, bh, 12); ctx.fill(); ctx.fillStyle = o.btnInk; ctx.font = `700 ${Math.round(16 * s + 6)}px Onest`; ctx.fillText(o.cta, pad + 22 * s + 8, by + bh * .62);
}

/* ---------- 1. Broken glass: Delaunay shards fly from the click point ---------- */
function delaunay(P) { // Bowyer–Watson
  const big = [[-1e5, -1e5], [1e5, -1e5], [0, 1e5]]; const pts = P.concat(big); let tris = [[P.length, P.length + 1, P.length + 2]];
  const circ = t => { const [a, b, c] = t.map(i => pts[i]); const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
    const ux = ((a[0] ** 2 + a[1] ** 2) * (b[1] - c[1]) + (b[0] ** 2 + b[1] ** 2) * (c[1] - a[1]) + (c[0] ** 2 + c[1] ** 2) * (a[1] - b[1])) / d;
    const uy = ((a[0] ** 2 + a[1] ** 2) * (c[0] - b[0]) + (b[0] ** 2 + b[1] ** 2) * (a[0] - c[0]) + (c[0] ** 2 + c[1] ** 2) * (b[0] - a[0])) / d; return [ux, uy, (a[0] - ux) ** 2 + (a[1] - uy) ** 2]; };
  P.forEach((p, pi) => { const bad = tris.filter(t => { const [x, y, r] = circ(t); return (p[0] - x) ** 2 + (p[1] - y) ** 2 < r; }); const edges = [];
    bad.forEach(t => [[t[0], t[1]], [t[1], t[2]], [t[2], t[0]]].forEach(e => { const k = edges.findIndex(f => (f[0] === e[1] && f[1] === e[0]) || (f[0] === e[0] && f[1] === e[1])); k >= 0 ? edges.splice(k, 1) : edges.push(e); }));
    tris = tris.filter(t => !bad.includes(t)); edges.forEach(e => tris.push([e[0], e[1], pi])); });
  return tris.filter(t => t.every(i => i < P.length)).map(t => t.map(i => P[i]));
}
async function initGlass() {
  const sec = $('#s1'), cv = $('#c1'), ctx = cv.getContext('2d'), page = document.createElement('canvas'), pc = page.getContext('2d'); const img = await loadImg('img/k1.jpg');
  let W, H, shards = [], t0 = 0, broken = false;
  function paint() { W = sec.clientWidth; H = sec.clientHeight; for (const c of [cv, page]) { c.width = W * DPR; c.height = H * DPR; }
    pc.setTransform(DPR, 0, 0, DPR, 0, 0); drawPage(pc, W, H, { bg: ['#0f2730', '#183c47'], ink: '#eef6f8', brand: 'AVTOSTEKLO', links: ['Услуги', 'Цены', 'Гарантия'], font: 'Oswald', title: ['ВАШЕ СТЕКЛО', 'В ТРЕЩИНАХ?'], sub: 'Тараз · замена и ремонт автостёкол', btn: 'rgba(255,255,255,.08)', btnInk: 'rgba(255,255,255,.0)', cta: '', img });
    if (!broken) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(page, 0, 0); } }
  paint(); addEventListener('resize', paint);
  function shatter(cx, cy) {
    const P = [[0, 0], [W, 0], [0, H], [W, H]]; const N = innerWidth < 700 ? 46 : 70;
    for (let i = 0; i < N; i++) { const a = Math.random() * 6.283, r = Math.pow(Math.random(), 1.6) * Math.max(W, H) * .9; P.push([clamp(cx + Math.cos(a) * r, 0, W), clamp(cy + Math.sin(a) * r, 0, H)]); }
    for (let i = 0; i < 6; i++) { P.push([Math.random() * W, 0], [Math.random() * W, H], [0, Math.random() * H], [W, Math.random() * H]); }
    shards = delaunay(P).map(t => { const mx = (t[0][0] + t[1][0] + t[2][0]) / 3, my = (t[0][1] + t[1][1] + t[2][1]) / 3, dx = mx - cx, dy = my - cy, d = Math.hypot(dx, dy) + 1, f = 900 / (d * .02 + 4);
      return { t, mx, my, x: 0, y: 0, vx: dx / d * f * (.6 + Math.random()), vy: dy / d * f * (.6 + Math.random()) - 260, r: 0, vr: (Math.random() - .5) * 9, delay: d / 2400 }; });
    broken = true; t0 = performance.now(); $('#b1').style.display = 'none'; setTimeout(() => $('#r1').style.display = 'inline-flex', 1300);
  }
  $('#b1').onclick = e => { const r = sec.getBoundingClientRect(); RM ? (cv.style.opacity = 0, broken = true, $('#b1').style.display = 'none', $('#r1').style.display = 'inline-flex') : shatter(e.clientX - r.left, e.clientY - r.top); };
  $('#r1').onclick = () => { broken = false; shards = []; cv.style.opacity = 1; $('#r1').style.display = 'none'; $('#b1').style.display = ''; paint(); };
  let last = 0;
  whenVisible(sec, now => { if (!broken || !shards.length) return; const dt = Math.min(.033, (now - (last || now)) / 1000); last = now; const el = (now - t0) / 1000;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    for (const s of shards) { if (el > s.delay) { s.vy += 1600 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.r += s.vr * dt; }
      if (s.my + s.y > H + 400) continue;
      ctx.save(); ctx.translate(s.mx + s.x, s.my + s.y); ctx.rotate(s.r); ctx.beginPath(); s.t.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p[0] - s.mx, p[1] - s.my)); ctx.closePath();
      ctx.save(); ctx.clip(); ctx.drawImage(page, 0, 0, page.width, page.height, -s.mx, -s.my, W, H);
      const g = ctx.createLinearGradient(-40, -40, 40, 40); g.addColorStop(0, 'rgba(255,255,255,.32)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(160,220,255,.18)');
      ctx.fillStyle = g; ctx.fillRect(-300, -300, 600, 600); ctx.restore(); ctx.strokeStyle = 'rgba(230,250,255,.75)'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); } });
}

/* ---------- 2. Silk page: 40×40 cloth that follows the pointer and springs back ---------- */
async function initSilk() {
  const sec = $('#s2'), cv = $('#c2'); const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true }); r.setPixelRatio(DPR);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x2a1220);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10);
  const tc = document.createElement('canvas'); const img = await loadImg('img/f2.jpg');
  const tex = new THREE.CanvasTexture(tc); tex.colorSpace = THREE.SRGBColorSpace;
  const geo = new THREE.PlaneGeometry(2, 2, 40, 40), pos = geo.attributes.position, base = pos.array.slice();
  const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: .45, metalness: .05, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geo, mat); scene.add(mesh);
  scene.add(new THREE.AmbientLight(0xffffff, 1.2)); const L = new THREE.DirectionalLight(0xffffff, 2.2); L.position.set(-.6, .8, 1); scene.add(L);
  let W, H, drag = null, off = new THREE.Vector2(), vel = new THREE.Vector2(), grab = new THREE.Vector2();
  function size() { W = sec.clientWidth; H = sec.clientHeight; r.setSize(W, H, false); tc.width = Math.min(2048, W * DPR); tc.height = Math.min(2048 * H / W, H * DPR);
    const c = tc.getContext('2d'); c.setTransform(tc.width / W, 0, 0, tc.height / H, 0, 0);
    drawPage(c, W, H, { bg: ['#f3e3dc', '#e7c9c4'], ink: '#4a1630', brand: 'SHÁLI', links: ['Платки', 'Камзолы', 'Ателье'], font: 'Lora', title: ['Шёлк, который', 'хочется трогать'], sub: 'Ручная работа · Тараз', btn: '#4a1630', btnInk: '#f3e3dc', cta: 'Смотреть коллекцию', img });
    tex.needsUpdate = true; }
  size(); addEventListener('resize', size);
  const toN = e => { const b = cv.getBoundingClientRect(); return new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1); };
  cv.addEventListener('pointerdown', e => { drag = toN(e); grab.copy(drag); cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (drag) drag = toN(e); });
  addEventListener('pointerup', () => { drag = null; });
  whenVisible(sec, () => {
    if (drag) { const t = drag.clone().sub(grab); off.lerp(t, .25); vel.set(0, 0); }
    else { vel.multiplyScalar(.9).addScaledVector(off, -.12); off.add(vel); }
    const amp = off.length(), dir = amp > 1e-4 ? off.clone().normalize() : new THREE.Vector2(1, 0), per = new THREE.Vector2(-dir.y, dir.x);
    for (let i = 0; i < pos.count; i++) { const bx = base[i * 3], by = base[i * 3 + 1], d2 = (bx - grab.x) ** 2 + (by - grab.y) ** 2, f = Math.exp(-d2 / .35);
      const along = (bx - grab.x) * per.x + (by - grab.y) * per.y;
      pos.array[i * 3] = bx + off.x * f; pos.array[i * 3 + 1] = by + off.y * f;
      pos.array[i * 3 + 2] = Math.sin(along * 14) * .06 * amp * f * 2.2 + f * amp * .25; }
    pos.needsUpdate = true; geo.computeVertexNormals(); r.render(scene, cam);
  });
}

/* ---------- 3. Flashlight: soft radial mask that lags the pointer ---------- */
function initFlash() {
  const sec = $('#s3'), lit = $('#lit3'), warm = $('#warm3'); let tx = innerWidth * .35, ty = innerHeight * .45, x = tx, y = ty;
  sec.addEventListener('pointermove', e => { const b = sec.getBoundingClientRect(); tx = e.clientX - b.left; ty = e.clientY - b.top; });
  whenVisible(sec, t => { if (!sec.matches(':hover') && innerWidth < 900) { tx = sec.clientWidth * (.5 + .32 * Math.sin(t / 1400)); ty = sec.clientHeight * (.5 + .25 * Math.sin(t / 1100)); }
    const k = RM ? 1 : .12; x += (tx - x) * k; y += (ty - y) * k;
    for (const el of [lit, warm]) { el.style.setProperty('--x', x + 'px'); el.style.setProperty('--y', y + 'px'); } });
}

/* ---------- 4. Pour scroll: coffee fills the page, text below the surface turns light ---------- */
function initPour() {
  const sec = $('#s4'), cv = $('#c4'), ctx = cv.getContext('2d'), light = $('#t4b'); const bub = Array.from({ length: 60 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 4, s: .2 + Math.random() * .8 }));
  function size() { cv.width = cv.clientWidth * DPR; cv.height = cv.clientHeight * DPR; } size(); addEventListener('resize', size);
  whenVisible(sec, t => { const W = cv.clientWidth, H = cv.clientHeight, p = sectionProgress(sec), lvl = H * (1 - Math.min(1, p * 1.12)) , tt = t / 1000;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, H);
    const surf = x => lvl + Math.sin(x * .012 + tt * 1.6) * 9 + Math.sin(x * .027 - tt * 2.3) * 5 + Math.sin(x * .005 + tt * .7) * 12;
    ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W + 8; x += 8) ctx.lineTo(x, surf(x)); ctx.lineTo(W, H); ctx.closePath();
    const g = ctx.createLinearGradient(0, lvl - 20, 0, H); g.addColorStop(0, '#c58b5a'); g.addColorStop(.06, '#8a4f2a'); g.addColorStop(.5, '#5a2f17'); g.addColorStop(1, '#2e160a'); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = 'rgba(255,236,210,.55)'; ctx.lineWidth = 3; ctx.beginPath(); for (let x = 0; x <= W + 8; x += 8) ctx[x ? 'lineTo' : 'moveTo'](x, surf(x) + 1); ctx.stroke();
    ctx.fillStyle = 'rgba(255,230,200,.35)'; for (const b of bub) { b.y -= .0012 * b.s * (RM ? 0 : 1); if (b.y < 0) b.y = 1; const by = lvl + (H - lvl) * b.y, bx = b.x * W + Math.sin(tt * 2 + b.y * 9) * 6; if (by > surf(bx) + 6) { ctx.beginPath(); ctx.arc(bx, by, b.r, 0, 7); ctx.fill(); } }
    light.style.clipPath = `inset(${Math.max(0, lvl - 4)}px 0 0 0)`; });
}

/* ---------- 5. Pond ripple: GPU wave equation, content refracts through the water ---------- */
async function initRipple() {
  const sec = $('#s5'), cv = $('#c5'); const r = new THREE.WebGLRenderer({ canvas: cv, antialias: false }); r.setPixelRatio(1);
  const img = await loadImg('img/h1.jpg'); const tc = document.createElement('canvas'); const tex = new THREE.CanvasTexture(tc); tex.colorSpace = THREE.SRGBColorSpace;
  const S = 256, opt = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
  let A = new THREE.WebGLRenderTarget(S, S, opt), B = new THREE.WebGLRenderTarget(S, S, opt), Cc = new THREE.WebGLRenderTarget(S, S, opt);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); const sc = new THREE.Scene(); sc.add(quad);
  const sim = new THREE.ShaderMaterial({ uniforms: { prev: { value: null }, cur: { value: null }, px: { value: 1 / S }, drop: { value: new THREE.Vector3(-1, -1, 0) }, asp: { value: 1 } },
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position,1.);}',
    fragmentShader: `uniform sampler2D prev,cur;uniform float px,asp;uniform vec3 drop;varying vec2 v;
      void main(){float c=texture2D(cur,v).r;float n=texture2D(cur,v+vec2(0,px)).r+texture2D(cur,v-vec2(0,px)).r+texture2D(cur,v+vec2(px,0)).r+texture2D(cur,v-vec2(px,0)).r;
      float h=(n*.5-texture2D(prev,v).r)*.985; vec2 d=(v-drop.xy)*vec2(asp,1.); h+=drop.z*exp(-dot(d,d)*2200.); gl_FragColor=vec4(h,0,0,1);}` });
  const show = new THREE.ShaderMaterial({ uniforms: { hmap: { value: null }, tex: { value: tex }, px: { value: 1 / S } },
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position,1.);}',
    fragmentShader: `uniform sampler2D hmap,tex;uniform float px;varying vec2 v;
      void main(){float hx=texture2D(hmap,v+vec2(px,0)).r-texture2D(hmap,v-vec2(px,0)).r,hy=texture2D(hmap,v+vec2(0,px)).r-texture2D(hmap,v-vec2(0,px)).r;
      vec2 n=vec2(hx,hy);vec3 col=texture2D(tex,v+n*.06).rgb;float spec=pow(clamp(dot(normalize(vec3(-n*8.,1.)),normalize(vec3(.4,.6,1.))),0.,1.),60.);
      col=mix(col,vec3(.75,.9,1.),.08)+spec*.9;gl_FragColor=vec4(col,1.);}` });
  const out = new THREE.Scene(); const q2 = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), show); out.add(q2);
  let W, H; function size() { W = sec.clientWidth; H = sec.clientHeight; r.setSize(W, H, false); sim.uniforms.asp.value = W / H; tc.width = Math.min(1600, W); tc.height = tc.width * H / W;
    const c = tc.getContext('2d'); c.setTransform(tc.width / W, 0, 0, tc.height / H, 0, 0);
    drawPage(c, W, H, { bg: ['#0a3a4f', '#0d5468'], ink: '#e9fbff', brand: 'SU SPA', links: ['Бассейн', 'Хаммам', 'Цены'], font: 'Literata', title: ['Тишина,', 'вода и тепло'], sub: 'Спа-комплекс · Тараз · с 10:00 до 23:00', btn: '#e9fbff', btnInk: '#0a3a4f', cta: 'Забронировать', img }); tex.needsUpdate = true; }
  size(); addEventListener('resize', size);
  let drop = null, auto = 0;
  const pt = e => { const b = cv.getBoundingClientRect(); drop = [(e.clientX - b.left) / b.width, 1 - (e.clientY - b.top) / b.height]; };
  cv.addEventListener('pointermove', pt); cv.addEventListener('pointerdown', e => { pt(e); drop[2] = 1; });
  whenVisible(sec, t => {
    let d = drop ? [drop[0], drop[1], drop[2] || .25] : [-1, -1, 0]; drop = null;
    if (d[2] === 0 && !RM && t - auto > 900) { auto = t; d = [Math.random(), Math.random(), .8]; }
    sim.uniforms.prev.value = A.texture; sim.uniforms.cur.value = B.texture; sim.uniforms.drop.value.set(...d); quad.material = sim;
    r.setRenderTarget(Cc); r.render(sc, cam); r.setRenderTarget(null); [A, B, Cc] = [B, Cc, A];
    show.uniforms.hmap.value = B.texture; r.render(out, cam); });
}

/* ---------- 6. Photo trail: a photo every ~80px, max 12 on screen ---------- */
function initTrail() {
  const sec = $('#s6'), box = $('#trail6'); let lx = -999, ly = -999, k = 0; const live = [];
  IMGS.forEach(s => { const i = new Image(); i.src = s; });
  sec.addEventListener('pointermove', e => { if (RM) return; const b = sec.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
    if (Math.hypot(x - lx, y - ly) < 80) return; lx = x; ly = y;
    const im = document.createElement('img'); im.src = IMGS[k++ % IMGS.length]; im.alt = ''; im.style.left = x + 'px'; im.style.top = y + 'px'; im.style.setProperty('--r', (Math.random() * 20 - 10).toFixed(1) + 'deg');
    box.appendChild(im); live.push(im); requestAnimationFrame(() => im.classList.add('in'));
    setTimeout(() => { im.classList.add('out'); setTimeout(() => im.remove(), 520); }, 1000);
    while (live.length > 12) { const o = live.shift(); o.classList.add('out'); setTimeout(() => o.remove(), 520); } });
}

/* ---------- 7. Sunset scroll: day → sunset → night over the sea ---------- */
function initSunset() {
  const sec = $('#s7'), cv = $('#c7'), ctx = cv.getContext('2d'), m = $('#m7'), tod = $('#tod7');
  const stars = Array.from({ length: 160 }, () => [Math.random(), Math.random() * .55, Math.random()]);
  const houses = Array.from({ length: 16 }, (_, i) => ({ x: i / 16, w: .045 + Math.random() * .03, h: .04 + Math.random() * .08, win: Array.from({ length: 6 }, () => Math.random()) }));
  const mix = (a, b, t) => a.map((v, i) => Math.round(lerp(v, b[i], t)));
  const SKY = [[[120, 190, 240], [200, 230, 250]], [[60, 40, 110], [255, 140, 70]], [[6, 10, 30], [20, 30, 70]]];
  function size() { cv.width = cv.clientWidth * DPR; cv.height = cv.clientHeight * DPR; } size(); addEventListener('resize', size);
  whenVisible(sec, t => { const W = cv.clientWidth, H = cv.clientHeight, p = sectionProgress(sec), hz = H * .66;
    const a = p < .5 ? 0 : 1, f = p < .5 ? p * 2 : (p - .5) * 2; const top = mix(SKY[a][0], SKY[a + 1][0], f), bot = mix(SKY[a][1], SKY[a + 1][1], f);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); const g = ctx.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, `rgb(${top})`); g.addColorStop(1, `rgb(${bot})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, hz);
    const night = clamp((p - .55) / .35, 0, 1); ctx.fillStyle = '#fff'; for (const s of stars) { ctx.globalAlpha = night * (.4 + .6 * Math.abs(Math.sin(t / 900 + s[2] * 9))); ctx.fillRect(s[0] * W, s[1] * H, 1.6, 1.6); } ctx.globalAlpha = 1;
    const sy = lerp(H * .18, hz + H * .1, clamp(p / .75, 0, 1)), sx = W * .7, sr = Math.min(W, H) * .07;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, hz); ctx.clip(); const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr * 4); sg.addColorStop(0, `rgba(255,${Math.round(lerp(250, 150, p))},${Math.round(lerp(210, 80, p))},1)`); sg.addColorStop(.25, 'rgba(255,170,90,.5)'); sg.addColorStop(1, 'rgba(255,140,60,0)');
    ctx.fillStyle = sg; ctx.fillRect(0, 0, W, hz); ctx.fillStyle = `rgb(255,${Math.round(lerp(248, 170, p))},${Math.round(lerp(220, 90, p))})`; ctx.beginPath(); ctx.arc(sx, sy, sr, 0, 7); ctx.fill(); ctx.restore();
    const sea = ctx.createLinearGradient(0, hz, 0, H); sea.addColorStop(0, `rgb(${mix(bot, [10, 20, 40], .45)})`); sea.addColorStop(1, `rgb(${mix(top, [0, 5, 15], .6)})`); ctx.fillStyle = sea; ctx.fillRect(0, hz, W, H - hz);
    const vis = clamp(1 - (sy - hz) / (H * .1), 0, 1); ctx.fillStyle = `rgba(255,190,110,${.55 * vis})`;
    for (let i = 0; i < 26; i++) { const yy = hz + 6 + i * (H - hz) / 26, w = sr * (1.6 - i / 30) * (.6 + .4 * Math.sin(t / 300 + i)); ctx.fillRect(sx - w / 2 + Math.sin(t / 500 + i * 1.7) * 8, yy, w, 2); }
    for (const h of houses) { const x = h.x * W, w = h.w * W, hh = h.h * H; ctx.fillStyle = `rgb(${mix([60, 80, 90], [8, 10, 20], clamp(p * 1.3, 0, 1))})`; ctx.fillRect(x, hz - hh, w, hh);
      h.win.forEach((wv, i) => { const on = wv < (p - .45) * 2.2; if (!on) return; ctx.fillStyle = 'rgba(255,205,120,.95)'; ctx.fillRect(x + w * (.2 + (i % 2) * .4), hz - hh + 8 + Math.floor(i / 2) * hh * .28, w * .2, hh * .12); }); }
    const tc = mix([16, 40, 58], [255, 240, 220], clamp((p - .35) / .3, 0, 1)); m.style.setProperty('--tc', `rgb(${tc})`);
    tod.textContent = p < .3 ? 'день · 15:00' : p < .62 ? 'закат · 19:40' : 'ночь · 22:30'; });
}

/* ---------- 8. Follow text: every letter turns to the pointer, layered depth ---------- */
function initFollow() {
  const sec = $('#s8'), w = $('#w8'), txt = w.textContent; w.textContent = '';
  const L = [...txt].map(ch => { const s = document.createElement('span'); s.textContent = ch; w.appendChild(s); return { el: s, rx: 0, ry: 0 }; });
  const depth = Array.from({ length: 12 }, (_, i) => `${0}px ${i + 1}px 0 hsl(72 ${90 - i * 4}% ${45 - i * 2.6}%)`).join(',');
  L.forEach(l => l.el.style.textShadow = depth + ',0 30px 40px rgba(0,0,0,.45)');
  let px = innerWidth / 2, py = innerHeight / 2;
  sec.addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; });
  whenVisible(sec, t => { if (innerWidth < 900 && !sec.matches(':hover')) { px = innerWidth * (.5 + .35 * Math.sin(t / 1300)); py = innerHeight * (.5 + .3 * Math.cos(t / 1700)); }
    L.forEach(l => { const b = l.el.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      const ty = clamp((px - cx) / 12, -35, 35), tx = clamp(-(py - cy) / 10, -35, 35), k = RM ? 0 : .1; l.rx += (tx * (RM ? 0 : 1) - l.rx) * (k || 1); l.ry += (ty * (RM ? 0 : 1) - l.ry) * (k || 1);
      l.el.style.transform = `rotateX(${l.rx.toFixed(2)}deg) rotateY(${l.ry.toFixed(2)}deg)`; }); });
}

/* ---------- 9. Book flip: scroll turns pages around the spine ---------- */
function initBook() {
  const sec = $('#s9'), book = $('#book9');
  const P = [
    ['<h3>DÁM</h3><p>Ресторан казахской кухни · Тараз</p><img src="img/h2.jpg" alt=""><p style="margin-top:10px">Листайте меню →</p>', '<h3>Холодное</h3><div class="it"><span>Қазы-қарта</span><b>4 900 ₸</b></div><div class="it"><span>Жал-жая</span><b>5 200 ₸</b></div><div class="it"><span>Салат «Дала»</span><b>2 400 ₸</b></div><div class="it"><span>Сырная тарелка</span><b>3 800 ₸</b></div><img src="img/h3.jpg" alt="" style="margin-top:12px">'],
    ['<h3>Горячее</h3><div class="it"><span>Бешбармак</span><b>6 500 ₸</b></div><div class="it"><span>Куырдак</span><b>4 200 ₸</b></div><div class="it"><span>Манты (5 шт)</span><b>2 900 ₸</b></div><div class="it"><span>Плов «Той»</span><b>3 600 ₸</b></div><div class="it"><span>Шашлык из баранины</span><b>3 900 ₸</b></div>', '<img src="img/h1.jpg" alt=""><p style="margin-top:10px">Зал на 120 гостей · банкеты от 12 000 ₸ / гость</p>'],
    ['<h3>Десерты</h3><div class="it"><span>Чак-чак</span><b>1 500 ₸</b></div><div class="it"><span>Баурсаки с каймаком</span><b>1 800 ₸</b></div><div class="it"><span>Торт «Медовый»</span><b>1 900 ₸</b></div><img src="img/f1.jpg" alt="" style="margin-top:12px">', '<h3>Напитки</h3><div class="it"><span>Чай с молоком</span><b>900 ₸</b></div><div class="it"><span>Кумыс 0,5</span><b>1 400 ₸</b></div><div class="it"><span>Шубат 0,5</span><b>1 600 ₸</b></div><div class="it"><span>Лимонад</span><b>1 200 ₸</b></div>'],
    ['<h3>Бронь</h3><p>+7 706 697 97 72</p><p style="margin-top:8px">Ежедневно 11:00–24:00</p><img src="img/h4.jpg" alt="" style="margin-top:12px">', '<h3>Спасибо!</h3><p>Ждём вас в DÁM.</p><p style="margin-top:auto;opacity:.6">Демо Nurbol Dev</p>']];
  $('#bl').innerHTML = '<h3>DÁM</h3><p>Меню</p>'; $('#br').innerHTML = P[P.length - 1][1];
  const leaves = P.slice(0, -1).map((pp, i) => { const lf = document.createElement('div'); lf.className = 'leaf'; lf.style.zIndex = 10 - i;
    lf.innerHTML = `<div class="face pg r">${i === 0 ? P[0][0] : P[i][0].replace(/^/, '')}</div><div class="face back pg l">${P[i][1]}</div><div class="shade"></div>`; book.appendChild(lf); return lf; });
  // front of leaf i shows right page of spread i, back shows left page of spread i+1
  leaves.forEach((lf, i) => { lf.querySelector('.face:not(.back)').innerHTML = i === 0 ? P[0][1] : P[i][1]; lf.querySelector('.face.back').innerHTML = P[i + 1][0]; });
  $('#bl').innerHTML = P[0][0];
  const sh = leaves.map(l => l.querySelector('.shade'));
  whenVisible(sec, () => { const p = sectionProgress(sec) * leaves.length;
    leaves.forEach((lf, i) => { const k = clamp(p - i, 0, 1), e = k * k * (3 - 2 * k), a = -180 * e;
      lf.style.transform = `rotateY(${a}deg) translateZ(${(Math.sin(e * Math.PI) * 30).toFixed(1)}px)`; lf.style.zIndex = e > .5 ? 20 + i : 10 - i;
      sh[i].style.background = `linear-gradient(${e < .5 ? 90 : 270}deg, rgba(0,0,0,${(Math.sin(e * Math.PI) * .35).toFixed(3)}), rgba(255,255,255,${(Math.sin(e * Math.PI) * .18).toFixed(3)}) 60%, rgba(0,0,0,0))`; }); });
}

/* ---------- 10. Liquid glass over a bright scrolling grid ---------- */
function initGlassUI() {
  const sec = $('#s10'), grid = $('#g10'); const HUES = [[330, 30], [200, 270], [40, 10], [160, 200], [280, 320], [10, 50], [190, 130], [300, 250]];
  let html = ''; for (let i = 0; i < 48; i++) { const [a, b] = HUES[i % HUES.length]; html += `<div style="background:linear-gradient(${(i * 47) % 360}deg,hsl(${a} 90% 60%),hsl(${b} 95% 55%))"></div>`; } grid.innerHTML = html;
  let y = 0, play = true; $('#pl10').onclick = e => { play = !play; e.currentTarget.textContent = play ? '❚❚' : '▶'; };
  whenVisible(sec, t => { if (!RM) y = (y + .35) % (grid.scrollHeight / 2); grid.style.transform = `translateY(${-y}px)`; if (play) $('#pb10').style.width = ((t / 300) % 100).toFixed(1) + '%'; });
}

/* ---------- menu highlight ---------- */
const links = [...document.querySelectorAll('#menu a')];
document.querySelectorAll('main > section[id]').forEach(s => new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + s.id)); const a = links.find(a => a.getAttribute('href') === '#' + s.id); if (a) { const n = a.parentElement; n.scrollTo({ left: a.offsetLeft - n.clientWidth / 2 + a.clientWidth / 2, behavior: 'smooth' }); } } }), { rootMargin: '-45% 0px -45% 0px' }).observe(s));

await document.fonts.ready;
const safe = f => { try { const r = f(); if (r && r.catch) r.catch(e => console.warn(e)); } catch (e) { console.warn(e); } };
[initGlass, initSilk, initFlash, initPour, initRipple, initTrail, initSunset, initFollow, initBook, initGlassUI].forEach(safe);
