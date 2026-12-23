import * as THREE from 'three';

const $ = s => document.querySelector(s);
const tg = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₸';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA = '77000000000'; // демо: нақты сайтта DEME нөмірі қойылады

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
  coat: (c, g) => `<path d="M60 20 L82 14 Q100 30 118 14 L140 20 L170 70 L156 78 L142 56 L146 214 L54 214 L58 56 L44 78 L30 70Z" fill="${c}"/><path d="M100 30 L100 214" stroke="${g}" stroke-width="2"/><path d="M82 14 Q100 30 118 14 M58 56 L58 214 M142 56 L142 214 M54 206 L146 206" stroke="${g}" stroke-width="2.4" fill="none"/>`,
  vest: (c, g) => `<path d="M68 22 L86 16 Q100 40 114 16 L132 22 Q130 52 146 70 L146 190 L54 190 L54 70 Q70 52 68 22Z" fill="${c}"/><path d="M86 16 Q100 40 114 16 M100 40 L100 190 M54 182 L146 182" stroke="${g}" stroke-width="2.4" fill="none"/><circle cx="100" cy="70" r="3" fill="${g}"/><circle cx="100" cy="100" r="3" fill="${g}"/><circle cx="100" cy="130" r="3" fill="${g}"/>`,
  dress: (c, g) => `<path d="M78 18 L90 14 Q100 26 110 14 L122 18 L128 44 L150 50 L156 60 L132 66 L126 92 L164 214 L36 214 L74 92 L68 66 L44 60 L50 50 L72 44Z" fill="${c}"/><path d="M90 14 Q100 26 110 14 M74 92 L126 92 M46 196 L154 196 M40 206 L160 206" stroke="${g}" stroke-width="2.4" fill="none"/>`,
  gown: (c, g) => `<path d="M84 16 Q100 28 116 16 L120 40 L118 90 L170 216 L30 216 L82 90 L80 40Z" fill="${c}"/><path d="M84 16 Q100 28 116 16 M82 90 L118 90" stroke="${g}" stroke-width="2.4" fill="none"/><path d="M100 96 L100 214" stroke="${g}" stroke-width="1" opacity=".5"/>`
};
const P = [
  ['coat', 'Бешпент', 'Ерлерге, шұғадан, алтын оюмен', 95000, '#3a1420', '#d4ab63', '#5b1a2b'],
  ['vest', 'Кажекей', 'Әйелдерге, бархат, қолмен тігілген ою', 45000, '#0f3b3a', '#d4ab63', '#174d4b'],
  ['dress', 'Ұлттық көйлек', 'Атлас, кең етек, жеңі кестемен', 65000, '#f1e6d6', '#a8803c', '#d9c6ab'],
  ['gown', 'Кешкі көйлек', 'Жібек, ұзын, той мен кешке', 75000, '#1e2a4a', '#cfd6e6', '#2c3b63'],
  ['coat', 'Шапан', 'Сыйлыққа, күміс оюмен', 85000, '#18202e', '#cfd6e6', '#263248'],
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
  setFabric(COLS[S.c][1], ORNS[S.o][1], FABS[S.f][1]);
}

/* ---------- 3D fabric ---------- */
const canvas = $('#gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.setClearColor(0x1d060d, 1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, .1, 100); camera.position.set(0, 0, 8);
scene.add(new THREE.HemisphereLight(0xffeedd, 0x200810, .9));
const key = new THREE.DirectionalLight(0xfff1dd, 2.6); key.position.set(-3, 4, 5); scene.add(key);
const rim = new THREE.DirectionalLight(0xd4ab63, 1.6); rim.position.set(4, -1, -2); scene.add(rim);

const TW = 1024, TH = 768, tc = document.createElement('canvas'); tc.width = TW; tc.height = TH;
const tex = new THREE.CanvasTexture(tc); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
function paint(base, orn) {
  const c = tc.getContext('2d'); c.fillStyle = base; c.fillRect(0, 0, TW, TH);
  // subtle weave
  c.globalAlpha = .05; c.fillStyle = '#000'; for (let y = 0; y < TH; y += 3) c.fillRect(0, y, TW, 1); c.globalAlpha = 1;
  if (!orn) return;
  c.strokeStyle = orn;
  // border band at bottom and sides
  c.lineWidth = 3; c.strokeRect(24, 24, TW - 48, TH - 48); c.strokeRect(40, 40, TW - 80, TH - 80);
  for (let x = 90; x < TW - 40; x += 100) motif(c, x, TH - 90, 34, 3.2);
  for (let y = 120; y < TH - 160; y += 110) { motif(c, 90, y, 26, 2.6); motif(c, TW - 90, y, 26, 2.6); }
  motif(c, TW / 2, TH * .42, 96, 5);
  c.globalAlpha = .35; [[300, 200], [724, 200], [300, 470], [724, 470]].forEach(([x, y]) => motif(c, x, y, 30, 2.4)); c.globalAlpha = 1;
}
const mat = new THREE.MeshPhysicalMaterial({ map: tex, roughness: .7, sheen: 1, sheenRoughness: .4, sheenColor: new THREE.Color(0xffd9b8), side: THREE.DoubleSide });
const geo = new THREE.PlaneGeometry(5.2, 3.9, 110, 82);
const base = geo.attributes.position.array.slice();
const cloth = new THREE.Mesh(geo, mat); scene.add(cloth);
let fold = 1;
function setFabric(col, orn, sheen) { paint(col, orn); tex.needsUpdate = true; mat.sheen = sheen; mat.roughness = sheen > .5 ? .75 : .32; mat.sheenColor.set(orn || '#ffd9b8'); }

let mobile = false, ST = [];
function layout() {
  const w = innerWidth, h = innerHeight; mobile = w < 820;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = mobile ? 50 : 35; camera.updateProjectionMatrix();
  ST = mobile ? [
    { x: 0, y: 1.6, s: .62, ry: -.15, rz: .04, a: 1 }, { x: 0, y: 1.5, s: .66, ry: .25, rz: -.05, a: 1.6 },
    { x: 0, y: 1.5, s: .66, ry: .25, rz: -.05, a: 1.6 }, { x: 0, y: 1.2, s: .6, ry: 0, rz: 0, a: .7 }
  ] : [
    { x: 2.1, y: 0, s: .82, ry: -.35, rz: .05, a: 1 }, { x: -1.7, y: 0, s: 1, ry: .3, rz: -.04, a: 1.7 },
    { x: 2.35, y: -.2, s: .72, ry: -.3, rz: .03, a: 1.2 }, { x: 2.35, y: -.2, s: .72, ry: -.3, rz: .03, a: 1.2 }
  ];
}
addEventListener('resize', layout); layout();
const anchors = [...document.querySelectorAll('[data-s]')];
// section map: hero(0) → fabric(1) → catalog (solid, keep 1) → tailor(2)
function stateAt() {
  const y = scrollY + innerHeight / 2, A = anchors.map(a => a.offsetTop + Math.min(a.offsetHeight, innerHeight) / 2);
  if (y <= A[0]) return 0;
  for (let i = 0; i < A.length - 1; i++) if (y < A[i + 1]) return i + (y - A[i]) / (A[i + 1] - A[i]);
  return A.length - 1;
}
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const cur = { x: 0, y: 0, s: 1, ry: 0, rz: 0, a: 1 }; let first = true, mx = 0, my = 0;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
function frame(t) {
  const f = stateAt(), i0 = Math.floor(f), i1 = Math.min(ST.length - 1, i0 + 1), k = ease(f - i0), A = ST[i0], B = ST[i1];
  for (const q in cur) { const g = A[q] + (B[q] - A[q]) * k; cur[q] = first ? g : cur[q] + (g - cur[q]) * .08; } first = false;
  const tt = reduce ? 0 : t / 1000, p = geo.attributes.position.array;
  for (let i = 0; i < p.length; i += 3) {
    const x = base[i], y = base[i + 1], hang = (1.95 - y) / 3.9; // 0 top → 1 bottom
    p[i + 2] = cur.a * hang * (.28 * Math.sin(x * 2.1 + tt * 1.1) + .12 * Math.sin(x * 5.3 - tt * 1.7 + y)) + .06 * Math.sin(y * 3 + tt * .8);
    p[i] = x + cur.a * hang * hang * .08 * Math.sin(y * 2 + tt);
  }
  geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
  cloth.position.set(cur.x, cur.y, 0); cloth.scale.setScalar(cur.s);
  cloth.rotation.set(-.08 + my * .1, cur.ry + mx * .25, cur.rz);
  renderer.render(scene, camera);
}
let run = true;
function loop(t) { if (run) frame(t); requestAnimationFrame(loop); }
document.addEventListener('visibilitychange', () => { run = !document.hidden; });
ui();
requestAnimationFrame(t => { frame(t); $('#load').classList.add('off'); requestAnimationFrame(loop); });
window.__d = { frame, stop() { run = false; }, reset() { first = true; } };
