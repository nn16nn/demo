import * as THREE from 'three';

const $ = s => document.querySelector(s);
const tg = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₸';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA = '77059051425'; // DEME, 2GIS-тегі нөмір

/* ---------- ornament (қошқар мүйіз) ---------- */
function horn(c, s) { // one ram-horn curl from origin to the right/up
  c.beginPath(); c.moveTo(0, 0);
  c.bezierCurveTo(s * .35, -s * .05, s * .62, -s * .32, s * .58, -s * .62);
  c.bezierCurveTo(s * .55, -s * .86, s * .3, -s * .9, s * .24, -s * .72);
  c.bezierCurveTo(s * .2, -s * .58, s * .34, -s * .5, s * .42, -s * .6);
  c.stroke();
}
function motif(c, x, y, s, lw) {
  c.save(); c.translate(x, y); c.lineWidth = lw; c.lineCap = 'round';
  for (let i = 0; i < 4; i++) { c.save(); c.rotate(i * Math.PI / 2); horn(c, s); c.scale(1, -1); horn(c, s); c.restore(); }
  c.beginPath(); c.moveTo(0, -s * .22); c.lineTo(s * .22, 0); c.lineTo(0, s * .22); c.lineTo(-s * .22, 0); c.closePath(); c.stroke();
  c.restore();
}
function medalSvg() {
  const c = document.createElement('canvas'); // draw via svg path approximation instead
  let p = '';
  const H = (r, sx, sy) => { const pt = (x, y) => { const a = r; const X = x * Math.cos(a) - y * Math.sin(a), Y = x * Math.sin(a) + y * Math.cos(a); return `${(100 + X * sx).toFixed(1)} ${(100 + Y * sy).toFixed(1)}`; };
    const s = 52; return `M${pt(0, 0)} C${pt(s * .35, -s * .05)} ${pt(s * .62, -s * .32)} ${pt(s * .58, -s * .62)} C${pt(s * .55, -s * .86)} ${pt(s * .3, -s * .9)} ${pt(s * .24, -s * .72)} C${pt(s * .2, -s * .58)} ${pt(s * .34, -s * .5)} ${pt(s * .42, -s * .6)}`; };
  for (let i = 0; i < 4; i++) { const r = i * Math.PI / 2; p += H(r, 1, 1) + ' '; p += `M100 100 ` + H(r, 1, 1).replace(/^M[^C]*/, '') ; }
  let d = '';
  for (let i = 0; i < 4; i++) for (const m of [1, -1]) {
    const r = i * Math.PI / 2, s = 52;
    const pt = (x, y) => { y *= m; const X = x * Math.cos(r) - y * Math.sin(r), Y = x * Math.sin(r) + y * Math.cos(r); return `${(100 + X).toFixed(1)} ${(100 + Y).toFixed(1)}`; };
    d += `M${pt(0, 0)} C${pt(s * .35, -s * .05)} ${pt(s * .62, -s * .32)} ${pt(s * .58, -s * .62)} C${pt(s * .55, -s * .86)} ${pt(s * .3, -s * .9)} ${pt(s * .24, -s * .72)} C${pt(s * .2, -s * .58)} ${pt(s * .34, -s * .5)} ${pt(s * .42, -s * .6)} `;
  }
  return `<circle cx="100" cy="100" r="92" fill="none" stroke="#d4ab63" stroke-width="1" opacity=".5"/><path d="${d}" fill="none" stroke="#d4ab63" stroke-width="3" stroke-linecap="round"/><path d="M100 88 L112 100 L100 112 L88 100Z" fill="#d4ab63"/>`;
}
$('#medal').innerHTML = medalSvg();

/* ---------- catalog ---------- */
const shape = {
  set: (c, g) => `<path d="M70 40 L52 60 L40 150 L52 154 L64 78 Z M130 40 L148 60 L160 150 L148 154 L136 78 Z" fill="#f3ede4"/><path d="M42 148 h12 v8 h-12z M146 148 h12 v8 h-12z" fill="#f3ede4" stroke="${g}" stroke-width="1"/>${[0,1,2,3].map(k=>{const y=118+k*26,w=44+k*9;return `<path d="M${100-w} ${y+26} Q${100-w+6} ${y+18} ${100-w+12} ${y+26} ${Array.from({length:Math.round(w/6)},(_,j)=>`T${100-w+12+(j+1)*12} ${y+26}`).join(' ')} L${100+w-4} ${y} L${100-w+4} ${y}Z" fill="#f6f1ea" stroke="#d9cfc0" stroke-width=".8"/>`}).join('')}<path d="M88 22 Q100 30 112 22 L114 30 Q100 36 86 30Z" fill="#f6f1ea" stroke="#d9cfc0" stroke-width=".8"/><path d="M70 36 L88 30 L100 64 L112 30 L130 36 Q128 60 136 74 L136 124 L64 124 L64 74 Q72 60 70 36Z" fill="${c}"/><path d="M100 64 L100 124" stroke="#00000055" stroke-width="1.5"/><path d="M90 32 L98 64 L98 122 M110 32 L102 64 L102 122" stroke="${g}" stroke-width="3" fill="none"/>${[0,1,2,3,4].map(k=>`<path d="M${92-k*.4} ${74+k*10} l-4 -4 l-4 4 l4 4z M${108+k*.4} ${74+k*10} l4 -4 l4 4 l-4 4z" fill="${g}"/>`).join('')}<path d="M66 120 L134 120" stroke="${g}" stroke-width="2.4" stroke-dasharray="3 3"/><circle cx="100" cy="44" r="2.6" fill="${g}"/>`,
  coat: (c, g) => `<path d="M60 20 L82 14 Q100 30 118 14 L140 20 L170 70 L156 78 L142 56 L146 214 L54 214 L58 56 L44 78 L30 70Z" fill="${c}"/><path d="M100 30 L100 214" stroke="${g}" stroke-width="2"/><path d="M82 14 Q100 30 118 14 M58 56 L58 214 M142 56 L142 214 M54 206 L146 206" stroke="${g}" stroke-width="2.4" fill="none"/>`,
  vest: (c, g) => `<path d="M68 22 L86 16 Q100 40 114 16 L132 22 Q130 52 146 70 L146 190 L54 190 L54 70 Q70 52 68 22Z" fill="${c}"/><path d="M86 16 Q100 40 114 16 M100 40 L100 190 M54 182 L146 182" stroke="${g}" stroke-width="2.4" fill="none"/><circle cx="100" cy="70" r="3" fill="${g}"/><circle cx="100" cy="100" r="3" fill="${g}"/><circle cx="100" cy="130" r="3" fill="${g}"/>`,
  dress: (c, g) => `<path d="M78 18 L90 14 Q100 26 110 14 L122 18 L128 44 L150 50 L156 60 L132 66 L126 92 L164 214 L36 214 L74 92 L68 66 L44 60 L50 50 L72 44Z" fill="${c}"/><path d="M90 14 Q100 26 110 14 M74 92 L126 92 M46 196 L154 196 M40 206 L160 206" stroke="${g}" stroke-width="2.4" fill="none"/>`,
  gown: (c, g) => `<path d="M84 16 Q100 28 116 16 L120 40 L118 90 L170 216 L30 216 L82 90 L80 40Z" fill="${c}"/><path d="M84 16 Q100 28 116 16 M82 90 L118 90" stroke="${g}" stroke-width="2.4" fill="none"/><path d="M100 96 L100 214" stroke="${g}" stroke-width="1" opacity=".5"/>`
};
const P = [
  ['coat', 'Бешпент', 'Ерлерге, шұғадан, алтын оюмен', 95000, '#3a1420', '#d4ab63', '#5b1a2b'],
  ['set', 'Кажекей · жасыл', 'Бархат, алтын жіппен кесте, ақ шифон көйлекпен', 45000, '#4c6440', '#d4ab63', '#3a4d30'],
  ['set', 'Кажекей · шие', 'Бархат, моншақпен тігілген ою, ақ көйлекпен', 45000, '#7a1d18', '#d9b25e', '#5b1a1a'],
  ['dress', 'Ұлттық көйлек', 'Атлас, кең етек, жеңі кестемен', 65000, '#f1e6d6', '#a8803c', '#d9c6ab'],
  ['gown', 'Кешкі көйлек', 'Жібек, ұзын, той мен кешке', 75000, '#1e2a4a', '#cfd6e6', '#2c3b63'],
  ['coat', 'Барқыт шапан', 'Қызыл бархат, алтын кесте, той мен сыйлыққа', 85000, '#8a1626', '#d9b25e', '#5e1020'],
  ['gown', 'Шифон көйлек', 'Жеңіл шифон, бүрмелі етек, жалбыр жең', 55000, '#a9c4bd', '#eef3ef', '#3f5a55'],
  ['coat', 'Барқыт пальто', 'Жылы бархат, белбеумен, күміс кесте', 90000, '#5a4a40', '#cfd6e6', '#3b302a'],
  ['vest', 'Ерлер қамзолы', 'Бархат, күнделікті және мерекелік', 42000, '#4a3018', '#d4ab63', '#6b4724']
];
$('#grid').innerHTML = P.map(([s, n, d, p, c, g, bg], i) => `<div class="card"><div class="ph" style="background:radial-gradient(circle at 50% 40%, ${bg}, #160409)"><svg class="g" viewBox="0 0 200 230" aria-hidden="true">${shape[s](c, g)}</svg><span class="note">DEME фотосы осында болады</span></div>
 <div class="cb"><b>${n}</b><span>${d}</span><div class="row"><span class="pr">${tg(p)}-ден</span><div class="sz"><i>46</i><i>48</i><i>50</i></div></div><a class="ask" href="https://wa.me/${WA}?text=${encodeURIComponent(`Сәлеметсіз бе! «${n}» үлгісі қызықтырады. Бар ма?`)}" target="_blank" rel="noopener">Сұрау →</a></div></div>`).join('');

/* ---------- configurator ---------- */
const TYPES = ['Бешпент', 'Кажекей', 'Ұлттық көйлек', 'Кешкі көйлек', 'Шапан'];
const FABS = [['Бархат', 1], ['Атлас', .2], ['Жібек', .35], ['Шұға', .6]];
const COLS = [['Шие', '#5b0f22'], ['Көк', '#12305e'], ['Жасыл', '#0f4a44'], ['Сүт', '#efe4d2'], ['Қара', '#141016'], ['Алтын құм', '#8a6a3a']];
const ORNS = [['Алтын ою', '#d4ab63'], ['Күміс ою', '#cfd6e6'], ['Оюсыз', null]];
const SIZES = ['44', '46', '48', '50', '52', 'Жеке өлшем'];
const S = { t: 1, f: 0, c: 0, o: 0, z: 2 };
const chips = (el, arr, key, lab = x => x) => { el.innerHTML = arr.map((x, i) => `<button class="${S[key] === i ? 'on' : ''}" data-i="${i}">${lab(x)}</button>`).join(''); el.onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; S[key] = +b.dataset.i; ui(); }; };
function ui() {
  chips($('#cType'), TYPES, 't'); chips($('#cFab'), FABS, 'f', x => x[0]); chips($('#cOrn'), ORNS, 'o', x => x[0]); chips($('#cSize'), SIZES, 'z');
  const sw = $('#cCol'); sw.innerHTML = COLS.map(([n, c], i) => `<button class="${S.c === i ? 'on' : ''}" data-i="${i}" style="background:${c}" aria-label="${n}"><span>${n}</span></button>`).join('');
  sw.onclick = e => { const b = e.target.closest('[data-i]'); if (b) { S.c = +b.dataset.i; ui(); } };
  const rows = [['Үлгі', TYPES[S.t]], ['Мата', FABS[S.f][0]], ['Түс', COLS[S.c][0]], ['Ою', ORNS[S.o][0]], ['Өлшем', SIZES[S.z]]];
  $('#sumdl').innerHTML = rows.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('');
  $('#send').href = `https://wa.me/${WA}?text=` + encodeURIComponent(`Сәлеметсіз бе! DEME-ге жеке тапсырыс:\n${rows.map(r => r.join(': ')).join('\n')}`);
  if (typeof setFabric === 'function' && custom) setFabric(COLS[S.c][1], ORNS[S.o][1]);
}

/* ---------- 3D tunnel of garments ---------- */
const canvas = $('#gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.setClearColor(0x1d060d, 1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0x1d060d, 4, 17);
const camera = new THREE.PerspectiveCamera(38, 1, .1, 100);
const bg = new THREE.Mesh(new THREE.PlaneGeometry(44, 24), new THREE.ShaderMaterial({ depthWrite: false, uniforms: { t: { value: 0 } },
  vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: 'varying vec2 v;uniform float t;void main(){vec2 p=v-.5;float g=exp(-dot(p*vec2(1.6,2.4),p*vec2(1.6,2.4))*8.);vec3 c=mix(vec3(.114,.024,.051),vec3(.45,.08,.16),g*.8);c+=vec3(.83,.67,.39)*exp(-dot(p,p)*120.)*.18;gl_FragColor=vec4(c,1.);}' }));
scene.add(bg);
function cardTex(svg, bgc, gold, title, sub) {
  const W = 540, H = 720, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const draw = imgEl => {
    const gr = x.createRadialGradient(W / 2, H * .38, 20, W / 2, H * .45, W * .8); gr.addColorStop(0, bgc); gr.addColorStop(1, '#160409');
    x.fillStyle = gr; x.fillRect(0, 0, W, H);
    x.strokeStyle = gold; x.lineWidth = 3; x.strokeRect(18, 18, W - 36, H - 36); x.lineWidth = 1.2; x.strokeRect(30, 30, W - 60, H - 60);
    [[48, 48], [W - 48, 48], [48, H - 48], [W - 48, H - 48]].forEach(([a, b]) => motif(x, a, b, 16, 2));
    if (imgEl) x.drawImage(imgEl, W * .16, 60, W * .68, W * .68 * 230 / 200);
    x.fillStyle = '#f6efe4'; x.font = '44px P'; x.textAlign = 'center'; x.fillText(title, W / 2, H - 112);
    x.fillStyle = gold; x.font = '600 20px O'; x.fillText(sub, W / 2, H - 74);
    tex.needsUpdate = true;
  };
  draw(null);
  const im = new Image(); im.onload = () => draw(im);
  im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 230">${svg}</svg>`);
  return { tex, redraw: (s2, b2, g2, t2, u2) => { const i2 = new Image(); i2.onload = () => { svg = s2; bgc = b2; gold = g2; title = t2; sub = u2; draw(i2); }; i2.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 230">${s2}</svg>`); } };
}
const tunnel = new THREE.Group(); scene.add(tunnel);
const GAP = 2.7, NC = P.length + 1;
const hoops = [];
for (let k = 0; k <= NC + 1; k++) {
  const h = new THREE.Mesh(new THREE.TorusGeometry(3.2, .014, 6, 120), new THREE.MeshBasicMaterial({ color: k % 2 ? 0xd4ab63 : 0x8a5a2a, transparent: true, opacity: .6 }));
  h.position.z = -k * GAP + GAP / 2; tunnel.add(h); hoops.push(h);
  for (let j = 0; j < 8; j++) { const a = j / 8 * Math.PI * 2 + k * .4; const d = new THREE.Mesh(new THREE.OctahedronGeometry(.05), h.material); d.position.set(Math.cos(a) * 3.2, Math.sin(a) * 3.2, h.position.z); tunnel.add(d); }
}
let custom;
const cards = [];
const addCard = (texObj, i) => {
  const a = i * 2.2 + .6, r = 1.7;
  const g = new THREE.Group(); g.position.set(Math.cos(a) * r, Math.sin(a) * r * .55, -i * GAP); g.rotation.set(0, -Math.cos(a) * .3, Math.sin(a) * .06);
  const m = new THREE.MeshBasicMaterial({ map: texObj.tex, transparent: true, side: THREE.DoubleSide });
  g.add(new THREE.Mesh(new THREE.PlaneGeometry(1.35, 1.8), m));
  g.userData = { i, m, y0: g.position.y }; (i === P.length ? scene : tunnel).add(g); cards.push(g);
};
P.forEach(([s, n, d, p, c, gld, bgc], i) => addCard(cardTex(shape[s](c, gld), bgc, gld, n, tg(p) + '-ден'), i));
custom = cardTex(shape.vest('#5b0f22', '#d4ab63'), '#5b1a2b', '#d4ab63', 'Сіздің киіміңіз', 'жеке тапсырыс');
addCard(custom, P.length);
// gold dust
const DN = 260, dg = new THREE.BufferGeometry(), dp = new Float32Array(DN * 3);
for (let i = 0; i < DN; i++) { const a = Math.random() * Math.PI * 2, r = 2.4 + Math.random() * 3.5; dp.set([Math.cos(a) * r, Math.sin(a) * r * .7, 6 - Math.random() * (NC * GAP + 10)], i * 3); }
dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
tunnel.add(new THREE.Points(dg, new THREE.PointsMaterial({ color: 0xe8c27a, size: .035, transparent: true, opacity: .8 })));
const TYPE_SHAPE = ['coat', 'vest', 'dress', 'gown', 'coat'];
let lastKey = '';
function setFabric(col, orn) {
  const k = col + orn + S.t; if (k === lastKey || !custom) return; lastKey = k;
  custom.redraw(shape[TYPE_SHAPE[S.t]](col, orn || 'rgba(0,0,0,0)'), col, orn || '#c9b4a8', TYPES[S.t], 'сіздің таңдауыңыз');
}

let mobile = false;
function layout() { const w = innerWidth, h = innerHeight; mobile = w < 820; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = mobile ? 56 : 38; camera.updateProjectionMatrix(); }
addEventListener('resize', layout); layout();
let mx = 0, my = 0; addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
const tailor = $('#tailor');
let camZ = 6, first = true;
function frame(t) {
  const tt = reduce ? 0 : t / 1000;
  const end = tailor.offsetTop - innerHeight * .15, p = Math.min(1, Math.max(0, scrollY / Math.max(1, end)));
  const tz = 6.2 - p * ((NC - 1) * GAP + 1.4);
  camZ = first ? tz : camZ + (tz - camZ) * .08; first = false;
  tunnel.position.set(mobile ? 0 : 2.0, mobile ? 1.35 : 0, 0);
  camera.position.set(mx * .5 + (mobile ? 0 : .4), -my * .3 + (mobile ? 1.35 : 0), camZ);
  camera.lookAt(mobile ? 0 : .3, mobile ? 1.35 : 0, camZ - 8);
  tunnel.rotation.z = tt * .04 + p * 1.1;
  const cc = cards[P.length]; cc.position.x = mobile ? 0 : 2.05; cc.userData.y0 = mobile ? 2.2 : -.1; cc.rotation.set(0, mobile ? 0 : -.18, 0); cc.scale.setScalar(mobile ? 1 : .82);
  cards.forEach((g, i) => { g.position.y = g.userData.y0 + Math.sin(tt * .9 + i) * .05; g.userData.m.opacity = THREE.MathUtils.clamp((camZ - g.position.z) / 1.6, 0, 1) * (mobile && p > .97 ? .45 : 1); });
  hoops.forEach((h, k) => { h.rotation.z = tt * .15 * (k % 2 ? 1 : -1); });
  bg.position.z = camZ - 15;
  renderer.render(scene, camera);
}
let run = true;
function loop(t) { if (run) frame(t); requestAnimationFrame(loop); }
document.addEventListener('visibilitychange', () => { run = !document.hidden; });
document.fonts.ready.then(() => { lastKey = ''; ui(); cards.forEach(() => {}); });
ui();
requestAnimationFrame(t => { frame(t); $('#load').classList.add('off'); requestAnimationFrame(loop); });
window.__d = { frame, stop() { run = false; }, reset() { first = true; } };
