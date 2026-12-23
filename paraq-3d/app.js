import * as THREE from 'three';

const $ = s => document.querySelector(s);
const tg = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₸';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const WA = '77000000000';

/* ---------- data ---------- */
const G = [['all', 'Барлығы'], ['classic', 'Классика'], ['novel', 'Жаңа әдебиет'], ['kids', 'Балаларға'], ['biz', 'Бизнес'], ['self', 'Өзін-өзі дамыту']];
const B = [
  ['classic', 'Қара сөздер', 'Абай Құнанбайұлы', 3900, '#1d3b5c', '#ff7a45'],
  ['classic', 'Әңгімелер', 'Ыбырай Алтынсарин', 3200, '#5a2a2a', '#f3c969'],
  ['classic', 'Шолпан', 'Мағжан Жұмабаев', 3500, '#24433a', '#e9e2c6'],
  ['classic', 'Үш анық', 'Шәкәрім Құдайбердіұлы', 3600, '#3b2d52', '#ffb38a'],
  ['novel', 'Қаладағы жаңбыр', 'Әйгерім Сәрсен', 5400, '#0f5c63', '#ffd7b5'],
  ['novel', 'Соңғы пойыз', 'Ерлан Қасым', 5900, '#2b2b2b', '#ff7a45'],
  ['kids', 'Кішкентай ғарышкер', 'Дана Нұрова', 4200, '#ff7a45', '#13213b'],
  ['kids', 'Ақ қоян мен боран', 'Ләззат Әбіл', 3800, '#7fc8b2', '#13213b'],
  ['biz', 'Бизнес бастау: 30 қадам', 'Арман Жақып', 6900, '#e9e2c6', '#13213b'],
  ['biz', 'Сату өнері', 'Мадина Ораз', 6400, '#8a1c1c', '#f3f3ee'],
  ['self', 'Таңғы 5 сағат', 'Нұрлан Бек', 5200, '#f3c969', '#1a1a1a'],
  ['self', 'Тыныш ой', 'Айым Сейіт', 4900, '#4b5d8a', '#f3f3ee']
].map(([g, t, a, p, c, f], i) => ({ i, g, t, a, p, c, f }));

/* ---------- catalog + cart ---------- */
let gf = 'all';
const cart = new Map();
$('#filt').innerHTML = G.map(([k, n]) => `<button data-g="${k}">${n}</button>`).join('');
$('#genres').innerHTML = G.slice(1).map(([k, n]) => `<button data-g="${k}">${n}</button>`).join('');
function cover(b, cls = 'cv') { return `<div class="${cls}" style="background:${b.c};color:${b.f}">${cls === 'cv' ? `<span class="ca">${b.a.toUpperCase()}</span><span class="ct">${b.t}</span><span class="cm" style="background:${b.f}"></span>` : ''}</div>`; }
function renderCat() {
  $('#filt').querySelectorAll('button').forEach(x => x.classList.toggle('on', x.dataset.g === gf));
  $('#genres').querySelectorAll('button').forEach(x => x.classList.toggle('on', x.dataset.g === gf));
  $('#cat').innerHTML = B.filter(b => gf === 'all' || b.g === gf).map(b => `<div class="bk">${cover(b)}<b>${b.t}</b><span>${b.a}</span><div class="row"><span class="pr">${tg(b.p)}</span><button class="add ${cart.has(b.i) ? 'in' : ''}" data-b="${b.i}">${cart.has(b.i) ? 'Себетте' : 'Себетке'}</button></div></div>`).join('');
}
function setGenre(g) { gf = g; renderCat(); shelfFocus(g); }
$('#filt').onclick = e => { const b = e.target.closest('[data-g]'); if (b) setGenre(b.dataset.g); };
$('#genres').onclick = e => { const b = e.target.closest('[data-g]'); if (b) setGenre(gf === b.dataset.g ? 'all' : b.dataset.g); };
$('#cat').onclick = e => { const b = e.target.closest('[data-b]'); if (!b) return; const i = +b.dataset.b; cart.set(i, (cart.get(i) || 0) + 1); renderCat(); renderCart(); bump(); };
function bump() { const c = $('#cnt'); c.animate?.([{ transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 300 }); }
function renderCart() {
  let n = 0, sum = 0; cart.forEach((q, i) => { n += q; sum += q * B[i].p; });
  $('#cnt').textContent = n; $('#tot').textContent = tg(sum);
  $('#dl').innerHTML = n ? [...cart].map(([i, q]) => `<div class="ci">${cover(B[i], 'mini')}<div><b>${B[i].t}</b><span>${B[i].a} · ${tg(B[i].p)}</span></div><div class="qty"><button data-d="${i}" aria-label="Азайту">−</button>${q}<button data-u="${i}" aria-label="Көбейту">+</button></div></div>`).join('') : '<div class="empty">Себет бос. Каталогтан кітап таңдаңыз.</div>';
  const lines = [...cart].map(([i, q]) => `• ${B[i].t} — ${q} дана`).join('\n');
  $('#order').href = `https://wa.me/${WA}?text=` + encodeURIComponent(`Сәлеметсіз бе! PARAQ-тан тапсырыс:\n${lines}\nЖалпы: ${tg(sum)}\nМекенжай: `);
  $('#order').style.pointerEvents = n ? '' : 'none'; $('#order').style.opacity = n ? 1 : .45;
}
$('#dl').onclick = e => { const u = e.target.closest('[data-u]'), d = e.target.closest('[data-d]'); if (u) cart.set(+u.dataset.u, cart.get(+u.dataset.u) + 1); if (d) { const i = +d.dataset.d, q = cart.get(i) - 1; q ? cart.set(i, q) : cart.delete(i); } renderCart(); renderCat(); };
const openCart = o => { $('#drawer').classList.toggle('on', o); $('#shade').classList.toggle('on', o); };
$('#cartB').onclick = () => openCart(true); $('#dx').onclick = () => openCart(false); $('#shade').onclick = () => openCart(false);
addEventListener('keydown', e => { if (e.key === 'Escape') openCart(false); });
renderCat(); renderCart();

/* ---------- 3D ---------- */
const canvas = $('#gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.setClearColor(0x0f1424, 1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(34, 1, .1, 100);
camera.position.set(0, 0, 7.5);
scene.add(new THREE.HemisphereLight(0xdfe6ff, 0x1a1020, 1.1));
const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 4, 6); scene.add(key);
const warm = new THREE.PointLight(0xff7a45, 18, 14); warm.position.set(-3, -1, 3); scene.add(warm);

function tex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function wrap(ctx, text, x, y, maxW, lh) { const words = text.split(' '); let line = ''; for (const w of words) { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { ctx.fillText(line, x, y); line = w; y += lh; } else line = t; } ctx.fillText(line, x, y); return y; }

const book = new THREE.Group(), coverPivot = new THREE.Group(), shelf = new THREE.Group();
let firstPage;
async function build() {
  try { await Promise.all([document.fonts.load('80px P'), document.fonts.load('600 30px O'), document.fonts.load('30px O')]); } catch (e) {}
  const W = 1.4, H = 2.06, T = .34;
  const coverTex = tex(700, 1030, (c, w, h) => {
    c.fillStyle = '#1d3b5c'; c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgba(255,122,69,.9)'; c.lineWidth = 3;
    for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(w * .5, h * .58, 60 + i * 34, 0, Math.PI * 2); c.globalAlpha = .9 - i * .09; c.stroke(); }
    c.globalAlpha = 1; c.fillStyle = '#ff7a45'; c.beginPath(); c.arc(w * .5, h * .58, 46, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#f3f3ee'; c.font = '600 30px O'; c.fillText('АБАЙ ҚҰНАНБАЙҰЛЫ', 60, 110);
    c.font = '96px P'; c.fillText('Қара', 56, 230); c.fillText('сөздер', 56, 330);
    c.font = '26px O'; c.globalAlpha = .7; c.fillText('PARAQ · классика', 60, h - 60);
  });
  const spineTex = tex(120, 1030, (c, w, h) => { c.fillStyle = '#16304c'; c.fillRect(0, 0, w, h); c.save(); c.translate(w / 2 + 12, h - 60); c.rotate(-Math.PI / 2); c.fillStyle = '#f3f3ee'; c.font = '44px P'; c.fillText('Қара сөздер', 0, 0); c.restore(); });
  const pageEdge = tex(64, 512, (c, w, h) => { c.fillStyle = '#ecebe3'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 2) { c.fillStyle = `rgba(120,110,95,${.05 + Math.random() * .12})`; c.fillRect(x, 0, 1, h); } });
  pageEdge.wrapS = THREE.RepeatWrapping;
  const coverMat = new THREE.MeshPhysicalMaterial({ map: coverTex, roughness: .55, clearcoat: .35 });
  const plain = new THREE.MeshPhysicalMaterial({ color: 0x1d3b5c, roughness: .6 });
  const inside = new THREE.MeshStandardMaterial({ color: 0x2a4a70, roughness: .85 });
  const spineMat = new THREE.MeshPhysicalMaterial({ map: spineTex, roughness: .55 });
  const edgeMat = new THREE.MeshStandardMaterial({ map: pageEdge, roughness: .9 });
  const pageMat = new THREE.MeshStandardMaterial({ color: 0xf1efe6, roughness: .95 });
  // back cover
  const back = new THREE.Mesh(new THREE.BoxGeometry(W, H, .05), [plain, plain, plain, plain, plain, plain]); back.position.z = -T / 2; book.add(back);
  // pages block
  const pages = new THREE.Mesh(new THREE.BoxGeometry(W - .06, H - .08, T - .06), [edgeMat, edgeMat, edgeMat, edgeMat, pageMat, pageMat]); pages.position.x = .02; book.add(pages);
  // spine
  const spine = new THREE.Mesh(new THREE.BoxGeometry(.05, H, T + .05), [spineMat, spineMat, plain, plain, plain, spineMat]); spine.position.x = -W / 2; book.add(spine);
  // first page text
  const pageTex = tex(700, 1030, (c, w, h) => {
    c.fillStyle = '#f1efe6'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#ff7a45'; c.font = '600 26px O'; c.fillText('ОТЫЗ ЕКІНШІ СӨЗ', 70, 130);
    c.fillStyle = '#1b2033'; c.font = '40px P';
    let y = wrap(c, 'Білім-ғылым үйренемін деген кісіге біраз шарттар бар. Оларды білмей үйренген білімнен пайда жоқ.', 70, 220, 560, 58);
    c.font = '28px O'; c.fillStyle = '#5b6177'; wrap(c, 'Әр кітаптың алғашқы беттерін PARAQ сайтында тегін оқи аласыз.', 70, y + 110, 560, 42);
    c.fillStyle = '#9aa2b8'; c.font = '24px O'; c.fillText('— 1 —', w / 2 - 34, h - 70);
  });
  firstPage = new THREE.Mesh(new THREE.PlaneGeometry(W - .1, H - .12), new THREE.MeshStandardMaterial({ map: pageTex, roughness: .95 }));
  firstPage.position.set(.02, 0, T / 2 - .029); book.add(firstPage);
  // front cover on hinge
  coverPivot.position.set(-W / 2, 0, T / 2); book.add(coverPivot);
  const front = new THREE.Mesh(new THREE.BoxGeometry(W, H, .05), [plain, plain, plain, plain, coverMat, inside]);
  front.position.x = W / 2; coverPivot.add(front);
  scene.add(book);
  // shelf of books
  const plank = new THREE.Mesh(new THREE.BoxGeometry(5.6, .08, 1.1), new THREE.MeshStandardMaterial({ color: 0x2a3150, roughness: .7 }));
  plank.position.y = -1.08; shelf.add(plank);
  let x = -2.6;
  B.forEach((b, i) => {
    const th = .26 + (i * 37 % 7) * .03, hh = 1.6 + (i * 53 % 5) * .1;
    const st = tex(96, 768, (c, w, h) => { c.fillStyle = b.c; c.fillRect(0, 0, w, h); c.fillStyle = b.f; c.fillRect(0, 40, w, 6); c.fillRect(0, h - 46, w, 6); c.save(); c.translate(w / 2 + 11, h - 80); c.rotate(-Math.PI / 2); c.font = '34px P'; c.fillText(b.t.length > 20 ? b.t.slice(0, 19) + '…' : b.t, 0, 0); c.restore(); });
    const m = new THREE.MeshPhysicalMaterial({ map: st, roughness: .6, clearcoat: .2 });
    const side = new THREE.MeshPhysicalMaterial({ color: b.c, roughness: .6 });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(th, hh, 1), [side, side, edgeMat, edgeMat, m, side]);
    mesh.position.set(x + th / 2, -1.04 + hh / 2, 0); mesh.userData = { g: b.g, y0: mesh.position.y, ty: 0, tilt: (i % 5 === 3) ? -.12 : 0 };
    mesh.rotation.z = mesh.userData.tilt;
    x += th + .03; shelf.add(mesh);
  });
  shelf.children.slice(1).forEach(m => m.position.x -= (x - .03 - 2.6) / 2 - 0);
  scene.add(shelf);
  layout(); requestAnimationFrame(t => { frame(t); $('#load').classList.add('off'); requestAnimationFrame(loop); });
}
function shelfFocus(g) { shelf.children.slice(1).forEach(m => { m.userData.ty = (g !== 'all' && m.userData.g === g) ? .22 : 0; }); }

/* layout per section */
let mobile = false, S = [];
function layout() {
  const w = innerWidth, h = innerHeight; mobile = w < 820;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = mobile ? 46 : 34; camera.updateProjectionMatrix();
  S = mobile ? [
    { bx: 0, by: 1.25, bs: .78, ry: -.45, rx: .08, open: 0, sx: 0, sy: 9, ss: .55 },
    { bx: .35, by: 1.2, bs: .7, ry: .1, rx: 0, open: 2.75, sx: 0, sy: 9, ss: .55 },
    { bx: 0, by: 6, bs: .6, ry: 0, rx: 0, open: 2.75, sx: 0, sy: 1.25, ss: .6 },
    { bx: 0, by: 6, bs: .6, ry: 0, rx: 0, open: 2.75, sx: 0, sy: 6, ss: .6 }
  ] : [
    { bx: 1.85, by: 0, bs: 1.12, ry: -.55, rx: .1, open: 0, sx: 3, sy: -7, ss: .9 },
    { bx: -.55, by: 0, bs: 1, ry: .32, rx: 0, open: 2.75, sx: 3, sy: -7, ss: .9 },
    { bx: -1.6, by: 5, bs: .8, ry: 0, rx: 0, open: 2.75, sx: 1.55, sy: .1, ss: .62 },
    { bx: -1.6, by: 6, bs: .8, ry: 0, rx: 0, open: 2.75, sx: 1.55, sy: 6, ss: .62 }
  ];
}
addEventListener('resize', layout);
const secs = [...document.querySelectorAll('.sec'), $('#catalog')];
function pos() {
  const y = scrollY + innerHeight / 2;
  for (let i = 0; i < secs.length - 1; i++) {
    const a = secs[i].offsetTop + secs[i].offsetHeight / 2, b = secs[i + 1].offsetTop + Math.min(secs[i + 1].offsetHeight, innerHeight) / 2;
    if (y < b) return i + Math.max(0, (y - a) / (b - a));
  }
  return secs.length - 1;
}
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const cur = { bx: 0, by: 0, bs: 1, ry: 0, rx: 0, open: 0, sx: 0, sy: 0, ss: 1 };
let mx = 0, my = 0, snapped = false;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
function frame(t) {
  const f = pos(), i0 = Math.floor(f), i1 = Math.min(S.length - 1, i0 + 1), k = ease(Math.min(1, f - i0));
  const tt = reduce ? 0 : t / 1000, a = S[i0], b = S[i1];
  for (const key in cur) { const g = a[key] + (b[key] - a[key]) * k; cur[key] = snapped ? cur[key] + (g - cur[key]) * .1 : g; }
  snapped = true;
  book.position.set(cur.bx, cur.by + Math.sin(tt * .8) * .05, 0); book.scale.setScalar(cur.bs);
  book.rotation.set(cur.rx + my * .15, cur.ry + mx * .35 + Math.sin(tt * .5) * .04, 0);
  coverPivot.rotation.y = -cur.open;
  shelf.position.set(cur.sx, cur.sy, 0); shelf.scale.setScalar(cur.ss); shelf.rotation.y = -.22 + mx * .2; shelf.rotation.x = .08;
  shelf.children.slice(1).forEach(m => { const u = m.userData; m.position.y += (u.y0 + u.ty - m.position.y) * .12; });
  canvas.style.opacity = f > secs.length - 1.6 ? Math.max(0, (secs.length - 1 - f) / .6) : 1;
  renderer.render(scene, camera);
}
let run = true;
function loop(t) { if (run) frame(t); requestAnimationFrame(loop); }
document.addEventListener('visibilitychange', () => { run = !document.hidden; });
build();
window.__p = { frame, stop() { run = false; }, reset() { snapped = false; } };
