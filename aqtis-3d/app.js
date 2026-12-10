import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), cl = x => clamp(x, 0, 1), sm = x => x * x * (3 - 2 * x);
const ease = k => 1 - Math.pow(1 - k, 3);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOB = innerWidth < 860;
const WA = '77066979772';
let LANG = 'ru'; try { LANG = localStorage.getItem('aqtis-lang') || 'ru'; } catch (e) {}
const T = (ru, kk) => LANG === 'kk' ? kk : ru;
const U = (id, w) => `https://images.unsplash.com/photo-${id}?w=${w}&q=70&fm=jpg&fit=crop`;

/* ---------- data ---------- */
const CARE = [
  { id: '1677026010083-78ec7f1b84ed', n: ['Профчистка', 'Кәсіби тазалау'], c: ['гигиена', 'гигиена'], d: ['Ультразвук, Air Flow, полировка', 'Ультрадыбыс, Air Flow, жылтырату'], p: 15000, from: 0,
    t: ['Снимаем камень и налёт, полируем и покрываем фтором. Дёсны перестают кровоточить за 1–2 недели.', 'Тас пен дақты кетіріп, жылтыратып, фтормен жабамыз. Қызыл иек 1–2 аптада қанауын қояды.'],
    l: [['Ультразвук', 'Ультрадыбыс', '—'], ['Air Flow', 'Air Flow', '—'], ['Полировка и фтор', 'Жылтырату және фтор', '—'], ['Время', 'Уақыты', '60 мин']] },
  { id: '1606811856475-5e6fcdc6e509', n: ['Лечение кариеса', 'Кариесті емдеу'], c: ['терапия', 'терапия'], d: ['Пломба в цвет зуба', 'Тіс түсіндегі пломба'], p: 12000, from: 1,
    t: ['С анестезией. Убираем поражённые ткани и ставим светоотверждаемую пломбу в цвет зуба.', 'Жансыздандырумен. Зақымдалған жерді алып, тіс түсіндегі пломба қоямыз.'],
    l: [['Анестезия', 'Жансыздандыру', '2 000 ₸'], ['Пломба', 'Пломба', '10 000 ₸'], ['Гарантия', 'Кепілдік', '1 год|1 жыл']] },
  { id: '1663755489920-5e09f66d011a', n: ['Лечение каналов', 'Өзек емдеу'], c: ['эндодонтия', 'эндодонтия'], d: ['Когда болит ночью', 'Түнде ауырса'], p: 15000, from: 1,
    t: ['Чистим и пломбируем каналы под контролем снимка. Боль снимаем в первый же визит.', 'Өзектерді сурет арқылы тазалап, пломбалаймыз. Ауыруды бірінші келуде басамыз.'],
    l: [['1 канал', '1 өзек', '15 000 ₸'], ['Снимок контроля', 'Бақылау суреті', '2 000 ₸'], ['Визитов', 'Келу саны', '2–3']] },
  { id: '1758273239858-e2090a60b45d', n: ['Отбеливание', 'Ағарту'], c: ['эстетика', 'эстетика'], d: ['+4–8 тонов за визит', 'Бір келуде +4–8 реңк'], p: 45000, from: 0,
    t: ['Сначала чистка, потом отбеливание в клинике. Защищаем дёсны, чувствительность проходит за пару дней.', 'Алдымен тазалау, сосын клиникада ағарту. Қызыл иекті қорғаймыз, сезімталдық бірнеше күнде басылады.'],
    l: [['Профчистка перед', 'Алдын ала тазалау', '15 000 ₸'], ['Отбеливание', 'Ағарту', '30 000 ₸'], ['Время', 'Уақыты', '90 мин']] },
  { id: '1681939282781-341ac4f61996', n: ['Коронки', 'Тәждер'], c: ['ортопедия', 'ортопедия'], d: ['Металлокерамика и цирконий', 'Металлокерамика және цирконий'], p: 45000, from: 1,
    t: ['Если зуб сильно разрушен, закрываем его коронкой. Цвет подбираем по соседним зубам.', 'Тіс қатты бұзылса, тәжбен жабамыз. Түсін көрші тістерге қарай таңдаймыз.'],
    l: [['Металлокерамика', 'Металлокерамика', '45 000 ₸'], ['Цирконий', 'Цирконий', '90 000 ₸'], ['Гарантия', 'Кепілдік', '3 года|3 жыл']] },
  { id: '1770321119305-f191c09c5801', n: ['Имплантация', 'Имплантация'], c: ['хирургия', 'хирургия'], d: ['Под ключ, с коронкой', 'Толық, тәжімен'], p: 180000, from: 1,
    t: ['Титановый винт вместо корня, сверху абатмент и коронка. Покажем по снимку, хватает ли кости.', 'Түбірдің орнына титан бұранда, үстіне абатмент пен тәж. Сүйек жеткілікті ме — суреттен көрсетеміз.'],
    l: [['Имплант + установка', 'Имплант + орнату', '110 000 ₸'], ['Абатмент + коронка', 'Абатмент + тәж', '70 000 ₸'], ['Рассрочка, 12 мес', 'Бөліп төлеу, 12 ай', '15 000 ₸/мес|айына 15 000 ₸']] },
];
const RING = ['1629909613654-28e377c37b09', '1728342057953-94bfad8f0e7e', '1643660526741-094639fbe53a', '1770321119162-05c18fbcfdb9', '1722586663955-2f96a4c1f255', '1777331903190-341a3dd0441b', '1643916800611-1302e8d27c38', '1704455306251-b4634215d98f', '1681939282781-341ac4f61996', '1606811856475-5e6fcdc6e509', '1663755489920-5e09f66d011a', '1785860817740-c95735ba03b1'];
const fmt = n => n.toLocaleString('ru-RU').replace(/ |,/g, ' ') + ' ₸';
const price = c => c.from ? T('от ' + fmt(c.p), fmt(c.p) + ' бастап') : fmt(c.p);
const pick = s => s.includes('|') ? T(...s.split('|')) : s;

/* ---------- split headings ---------- */
const I18N = $$('[data-kk]'); I18N.forEach(e => { e.dataset.ru = e.innerHTML; });
function splitAll() { $$('[data-split]').forEach(el => {
  let i = 0;
  const walk = n => [...n.childNodes].forEach(c => {
    if (c.nodeType === 3) {
      const f = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(t => {
        if (!t) return;
        if (/^\s+$/.test(t)) { f.append(' '); return; }
        const w = document.createElement('span'); w.className = 'w';
        const x = document.createElement('i'); x.style.setProperty('--i', i++); x.textContent = t;
        w.append(x); f.append(w);
      });
      c.replaceWith(f);
    } else walk(c);
  });
  walk(el);
}); }
/* ---------- render DOM ---------- */
let rendered = false;
function render() {
  $('#tilts').innerHTML = CARE.map((c, k) => `<article class="tc rv${rendered ? ' in' : ''}" data-k="${k}" tabindex="0" role="button" aria-label="${T(c.n[0], c.n[1])}"><div class="face"><img loading="lazy" src="${U(c.id, MOB ? 520 : 700)}" alt=""><div class="grad"></div><div class="shine"></div></div><span class="cat">${T(c.c[0], c.c[1])}</span><div class="info"><div><b>${T(c.n[0], c.n[1])}</b><small>${T(c.d[0], c.d[1])}</small></div><span class="price">${price(c)}</span></div></article>`).join('');
  if (!rendered) $('#ring').innerHTML = RING.map((id, k) => `<div style="--k:${k}"><img loading="lazy" src="${U(id, 320)}" alt=""></div>`).join('');
  $$('.wa').forEach(a => a.href = `https://wa.me/${WA}?text=${encodeURIComponent(T('Здравствуйте! AQTIS (3D демо): хочу записаться на осмотр.', 'Сәлеметсіз бе! AQTIS (3D демо): тексеруге жазылғым келеді.'))}`);
  $('#dX').setAttribute('aria-label', T('Закрыть', 'Жабу'));
  if (curK >= 0) fillDlg(curK);
  rendered = true;
}
/* ---------- dialog ---------- */
let curK = -1;
const dlg = $('#dlg');
function fillDlg(k) {
  const c = CARE[k];
  $('#dT').textContent = T(c.n[0], c.n[1]); $('#dP').textContent = T(c.t[0], c.t[1]);
  $('#dL').innerHTML = c.l.map(r => `<li><span>${T(r[0], r[1])}</span><b>${pick(r[2])}</b></li>`).join('');
  $('#dPr').textContent = price(c);
  const w = $('#dW'); w.textContent = T('Записаться', 'Жазылу');
  w.href = `https://wa.me/${WA}?text=${encodeURIComponent(T('Здравствуйте! AQTIS (3D демо): интересует ', 'Сәлеметсіз бе! AQTIS (3D демо): қызықтырады — ') + T(c.n[0], c.n[1]).toLowerCase() + '.')}`;
}
let lastFocus = null;
function openDlg(k) {
  curK = k; const im = $('#dI'); im.style.opacity = 0; im.removeAttribute('src');
  fillDlg(k);
  im.onload = () => { im.style.opacity = 1; }; im.src = U(CARE[k].id, 900);
  lastFocus = document.activeElement; dlg.classList.add('on'); $('#dX').focus();
}
function closeDlg() { dlg.classList.remove('on'); curK = -1; if (lastFocus) lastFocus.focus(); }
$('#dX').onclick = closeDlg; dlg.addEventListener('click', e => { if (e.target === dlg) closeDlg(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && dlg.classList.contains('on')) closeDlg(); });
function bindCards() { $$('.tc').forEach(c => {
  c.onclick = () => openDlg(+c.dataset.k); c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDlg(+c.dataset.k); } };
  if (MOB) return;
  c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.classList.add('live');
    c.style.setProperty('--ry', ((x - .5) * 18).toFixed(2) + 'deg'); c.style.setProperty('--rx', ((.5 - y) * 14).toFixed(2) + 'deg');
    c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
  });
  c.addEventListener('pointerleave', () => { c.classList.remove('live'); c.style.setProperty('--ry', '0deg'); c.style.setProperty('--rx', '0deg'); });
  io.observe(c);
}); }
/* ---------- reveal + counters ---------- */
const io = new IntersectionObserver(es => es.forEach(x => {
  if (!x.isIntersecting) return; x.target.classList.add('in'); io.unobserve(x.target);
  x.target.querySelectorAll('[data-count]').forEach(c => { const n = +c.dataset.count; if (RM || !n) { c.textContent = n; return; } const s = performance.now(); const f = t => { const k = cl((t - s) / 1400); c.textContent = Math.round(n * ease(k)); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); });
}), { threshold: .15 });
/* ---------- language ---------- */
function setLang(l) {
  LANG = l; document.documentElement.lang = l === 'kk' ? 'kk' : 'ru';
  try { localStorage.setItem('aqtis-lang', l); } catch (e) {}
  I18N.forEach(e => { e.innerHTML = l === 'kk' ? e.dataset.kk : e.dataset.ru; });
  splitAll(); render(); bindCards();
  $$('.lsw button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
  $$('.rv').forEach(el => { if (!el.classList.contains('in')) io.observe(el); });
}
$$('.lsw button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.l)));
setLang(LANG);

/* ---------- preloader ---------- */
let opened = false;
function setP(p) { $('#num').textContent = String(p).padStart(3, '0'); $('#plogo').style.setProperty('--p', p); }
function reveal() { if (opened) return; opened = true; setP(100); $('#pre').classList.add('out'); document.body.classList.remove('lock'); setTimeout(() => { $('#pre').style.display = 'none'; }, 1500); }
const preStart = performance.now();
let ready = false;
(function tickPre() { if (opened) return; const k = cl((performance.now() - preStart) / 1500); const p = Math.round((ready ? 1 : .9) * ease(k) * 100); setP(p); if (ready && k >= 1) setTimeout(reveal, 250); else requestAnimationFrame(tickPre); })();
setTimeout(() => { ready = true; }, 6000);

/* ---------- scroll ---------- */
const story = $('#story'), beats = $$('.beat'), bars = $$('.prog b'), nav = $('#nav'), hint = $('#hint'), canvas = $('#gl');
const NB = beats.length - 1;
function storyP() { const r = story.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight), 0, 1); }
let lastBeat = 0, target = 0, active = true;
function onScroll() {
  const p = storyP(); target = p * NB;
  const b = Math.min(NB, Math.floor(target + .5));
  if (b !== lastBeat) { beats.forEach((el, i) => el.classList.toggle('on', i === b)); lastBeat = b; }
  bars.forEach((el, i) => el.style.setProperty('--f', cl(target - i + 1)));
  nav.classList.toggle('s', scrollY > 30);
  hint.style.opacity = p > .02 ? 0 : 1;
  const r = story.getBoundingClientRect();
  const out = cl((innerHeight - r.bottom) / innerHeight);
  canvas.style.opacity = 1 - out; $('#veil').style.opacity = 1 - out;
  active = out < 1;
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------- three ---------- */
let renderer;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); }
catch (e) { $('#fallback').style.display = 'block'; canvas.style.display = 'none'; ready = true; }
if (renderer) {
renderer.setPixelRatio(Math.min(devicePixelRatio, MOB ? 1.6 : 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
renderer.localClippingEnabled = true;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x081012);
scene.fog = new THREE.Fog(0x081012, 8, 20);
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = .85;
const cam = new THREE.PerspectiveCamera(MOB ? 44 : 30, 1, .05, 60);
const key = new THREE.DirectionalLight(0xffffff, 2.1); key.position.set(-3, 5, 4); scene.add(key);
const rim = new THREE.DirectionalLight(0x7fe3cc, 2.6); rim.position.set(4, 2, -4); scene.add(rim);
const fill = new THREE.DirectionalLight(0xbfd8ff, .5); fill.position.set(1, -1, 3); scene.add(fill);
/* materials */
const cut = new THREE.Plane(new THREE.Vector3(0, 0, -1), 3), clean = new THREE.Plane(new THREE.Vector3(0, -1, 0), 2), CP = [cut];
const M = {
  enamel: new THREE.MeshPhysicalMaterial({ color: 0xf4f2ec, roughness: .2, clearcoat: .8, clearcoatRoughness: .15, sheen: .25, sheenColor: new THREE.Color(0xcff5ec), clippingPlanes: CP }),
  cement: new THREE.MeshPhysicalMaterial({ color: 0xeee3c9, roughness: .42, clearcoat: .2, clippingPlanes: CP }),
  inside: new THREE.MeshStandardMaterial({ color: 0xe9cb92, roughness: .7, side: THREE.BackSide, clippingPlanes: CP }),
  pulp: new THREE.MeshStandardMaterial({ color: 0xf06a7a, roughness: .5, emissive: 0x6a1420, emissiveIntensity: .5, side: THREE.DoubleSide, clippingPlanes: CP }),
  plaque: new THREE.MeshStandardMaterial({ color: 0xd2ad48, roughness: .95, transparent: true, opacity: 0, depthWrite: false, clippingPlanes: [cut, clean] }),
  decay: new THREE.MeshStandardMaterial({ color: 0x3b2817, roughness: .8, clippingPlanes: CP }),
  zirc: new THREE.MeshPhysicalMaterial({ color: 0xf9faf7, roughness: .1, clearcoat: 1, clearcoatRoughness: .06, transparent: true, opacity: 0 }),
  ti: new THREE.MeshStandardMaterial({ color: 0xbac4cc, metalness: 1, roughness: .26 }),
  tiDark: new THREE.MeshStandardMaterial({ color: 0x8c97a0, metalness: 1, roughness: .34 }),
};
const V2 = (x, y) => new THREE.Vector2(x, y);
function crownGeo(sx = 1, sy = 1, seg = MOB ? 72 : 110) {
  const prof = [V2(.40, 0), V2(.46, .1), V2(.53, .28), V2(.555, .46), V2(.53, .62), V2(.47, .73), V2(.37, .8), V2(.25, .79), V2(.13, .73), V2(.001, .7)];
  const g = new THREE.LatheGeometry(prof, seg), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i); let y = p.getY(i);
    const th = Math.atan2(z, x), r = Math.hypot(x, z), tf = sm(cl((y - .55) / .25));
    y += tf * (.045 + .06 * Math.cos(4 * th + Math.PI / 4)) * Math.min(1, r / .3);
    p.setXYZ(i, x * 1.1 * sx, y * sy, z * sx);
  }
  g.computeVertexNormals(); return g;
}
function rootGeo(len = 1.25, r0 = .2) {
  const prof = []; for (let i = 0; i <= 16; i++) { const t = i / 16; prof.push(V2(Math.max(.004, r0 * Math.pow(1 - t, .55) * (1 - .25 * t)), -t * len)); }
  return new THREE.LatheGeometry(prof.reverse(), 40);
}
const part = (geo, mat) => { const g = new THREE.Group(); g.add(new THREE.Mesh(geo, mat)); g.add(new THREE.Mesh(geo, M.inside)); return g; };
const root = new THREE.Group(); scene.add(root);
const tooth = new THREE.Group(); root.add(tooth);
tooth.add(part(crownGeo(), M.enamel));
const neck = part(new THREE.CylinderGeometry(.40, .34, .32, 48, 1, true), M.cement); neck.position.y = -.16; tooth.add(neck);
for (const [x, tilt] of [[-.19, -.12], [.19, .12]]) { const r = part(rootGeo(), M.cement); r.position.set(x, -.24, 0); r.rotation.z = tilt; tooth.add(r); }
const pulp = new THREE.Group(); tooth.add(pulp);
{ const ch = new THREE.Mesh(crownGeo(.42, .5), M.pulp); ch.position.y = .12; pulp.add(ch);
  const n = new THREE.Mesh(new THREE.CylinderGeometry(.17, .12, .5, 24), M.pulp); n.position.y = -.05; pulp.add(n);
  for (const [x, tilt] of [[-.19, -.12], [.19, .12]]) { const c = new THREE.Mesh(rootGeo(1.1, .055), M.pulp); c.position.set(x, -.26, 0); c.rotation.z = tilt; pulp.add(c); } }
const decay = new THREE.Mesh(new THREE.SphereGeometry(.1, 24, 16), M.decay); decay.position.set(.25, .78, .22); decay.scale.set(1, .55, 1); tooth.add(decay);
const plaque = new THREE.Mesh(crownGeo(1.035, 1.03), M.plaque); plaque.position.y = -.01; tooth.add(plaque);
const plaqueNeck = new THREE.Mesh(new THREE.CylinderGeometry(.42, .37, .2, 48, 1, true), M.plaque); plaqueNeck.position.y = -.05; tooth.add(plaqueNeck);
/* gum line: thin ring + soft disc */
const gumC = 0xf08a9a;
const gum = new THREE.Mesh(new THREE.TorusGeometry(.6, .009, 10, 120), new THREE.MeshBasicMaterial({ color: gumC })); gum.rotation.x = Math.PI / 2; gum.scale.set(1.1, 1, 1); gum.position.y = -.14; root.add(gum);
const gum2 = new THREE.Mesh(new THREE.RingGeometry(.4, .6, 120), new THREE.MeshBasicMaterial({ color: gumC, transparent: true, opacity: .1, side: THREE.DoubleSide, depthWrite: false })); gum2.rotation.x = -Math.PI / 2; gum2.scale.set(1.1, 1, 1); gum2.position.y = -.14; root.add(gum2);
/* orbit lines (signature: instrument tracing) */
const orbitM = new THREE.LineBasicMaterial({ color: 0x7fe3cc, transparent: true, opacity: .22 });
const orbits = [];
for (let k = 0; k < 3; k++) { const pts = []; for (let i = 0; i <= 160; i++) { const a = i / 160 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * (1.3 + k * .32), 0, Math.sin(a) * (1.3 + k * .32))); } const l = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), orbitM); l.rotation.set(.35 + k * .25, 0, .2 - k * .3); l.position.y = -.15; root.add(l); orbits.push(l); }
const cap = new THREE.Mesh(crownGeo(1.06, 1.04), M.zirc); root.add(cap);
const implant = new THREE.Group(); root.add(implant);
const screw = new THREE.Group(); implant.add(screw);
{ const prof = [V2(.001, -1.25), V2(.06, -1.24), V2(.1, -1.18), V2(.13, -.9), V2(.155, -.4), V2(.165, -.02), V2(.15, 0)];
  screw.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 40), M.ti));
  const pts = [], turns = 9, H = 1.12;
  for (let i = 0; i <= 360; i++) { const t = i / 360, y = -1.17 + t * H, rr = .125 + .055 * cl((y + 1.17) / .4) + .01 * t; pts.push(new THREE.Vector3(Math.cos(t * turns * Math.PI * 2) * rr, y, Math.sin(t * turns * Math.PI * 2) * rr)); }
  screw.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), MOB ? 300 : 500, .022, 8), M.tiDark)); }
const abut = new THREE.Group(); implant.add(abut);
{ const hex = new THREE.Mesh(new THREE.CylinderGeometry(.13, .15, .16, 6), M.ti); hex.position.y = .08; abut.add(hex);
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(.11, .19, .38, 32), M.ti); cone.position.y = .35; abut.add(cone); }
implant.visible = false;
/* mint dust */
const PN = MOB ? 240 : 560, pg = new THREE.BufferGeometry(), pos = new Float32Array(PN * 3), sp = new Float32Array(PN);
for (let i = 0; i < PN; i++) { pos[i * 3] = (Math.random() - .5) * 16; pos[i * 3 + 1] = (Math.random() - .5) * 14; pos[i * 3 + 2] = (Math.random() - .5) * 10 - 1; sp[i] = .2 + Math.random() * .8; }
pg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); pg.setAttribute('sp', new THREE.BufferAttribute(sp, 1));
const pmat = new THREE.ShaderMaterial({
  uniforms: { uT: { value: 0 }, uPR: { value: renderer.getPixelRatio() } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  vertexShader: `attribute float sp;uniform float uT,uPR;varying float vA;void main(){vec3 p=position;p.y=mod(p.y+uT*sp*.25+7.,14.)-7.;p.x+=sin(uT*.3*sp+p.y)*.25;
  vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(1.5+sp*2.5)*uPR*(8./-mv.z);vA=sp*smoothstep(18.,4.,-mv.z);gl_Position=projectionMatrix*mv;}`,
  fragmentShader: `varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.6,.95,.86,(1.-smoothstep(.1,.5,d))*vA*.5);}`
});
scene.add(new THREE.Points(pg, pmat));
/* choreography: one keyframe per beat */
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const K = [
  { p: V(0, .6, 7.4), t: V(0, -.2, 0), o: 0, y: 0 },
  { p: V(.35, .12, 5.6), t: V(0, -.3, 0), o: -1, y: 0 },
  { p: V(1.8, 2.6, 4.4), t: V(0, .35, 0), o: 1, y: 0 },
  { p: V(1.45, 2.4, 3.7), t: V(.1, .45, .1), o: -1, y: 0 },
  { p: V(-2.7, 1.7, 5.0), t: V(0, .3, 0), o: 1, y: 0 },
  { p: V(3.6, 1.2, 8.0), t: V(0, .35, 0), o: -1, y: 0 },
  { p: V(-2.6, 1.0, 7.4), t: V(0, -.15, 0), o: 0, y: .13 },
];
if (MOB) K.forEach((k, i) => { const d = k.p.clone().sub(k.t); k.p.copy(k.t).add(d.multiplyScalar(i === 0 || i === 6 ? 1.45 : i === 5 ? 1.4 : 1.3)); if (i === 6) k.y = .12; });
let prog = 0, mx = 0, my = 0;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
let W = 1, H = 1;
function size() { W = innerWidth; H = innerHeight; renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); }
size(); addEventListener('resize', size);
const tP = new THREE.Vector3(), tT = new THREE.Vector3(), clock = new THREE.Clock();
const cBrown = new THREE.Color(0x3b2817), cMint = new THREE.Color(0x7fe3cc), cEnamel = new THREE.Color(0xf1ede4), cTmp = new THREE.Color();
function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), .05), now = clock.elapsedTime;
  if (!active) return;
  prog += (target - prog) * (RM ? 1 : 1 - Math.pow(.0012, dt));
  const i = Math.min(K.length - 2, Math.floor(prog)), f = sm(cl(prog - i));
  tP.lerpVectors(K[i].p, K[i + 1].p, f); tT.lerpVectors(K[i].t, K[i + 1].t, f);
  tP.x += mx * .35; tP.y -= my * .25;
  cam.position.copy(tP); cam.lookAt(tT);
  const o = K[i].o + (K[i + 1].o - K[i].o) * f;
  const oy = K[i].y + (K[i + 1].y - K[i].y) * f;
  if (W >= 860) cam.setViewOffset(W, H, o * W * .21, oy * H, W, H); else cam.setViewOffset(W, H, 0, (Math.abs(o) * .2 + oy) * H, W, H);
  /* intro rise after preloader */
  const intro = opened ? 1 : 0;
  root.position.y += ((intro ? 0 : -.6) - root.position.y) * .05;
  const idle = 1 - cl(prog * 2) + sm(cl(prog - 5.5));
  root.rotation.y = RM ? 0 : idle * Math.sin(now * .4) * .8;
  orbits.forEach((l, k) => { l.rotation.y = now * (.08 + k * .05) * (RM ? 0 : 1); });
  orbitM.opacity = .22 * (1 - sm(cl((prog - .5) / .5)) * .7);
  pmat.uniforms.uT.value = RM ? 0 : now;
  /* beat 1: cutaway */
  const cutK = sm(cl((prog - .45) / .5)) * (1 - sm(cl((prog - 1.45) / .4)));
  cut.constant = 3 - cutK * 3;
  /* beat 2: plaque then clean */
  const pIn = sm(cl((prog - 1.5) / .35)), pClean = sm(cl((prog - 2.0) / .5));
  M.plaque.opacity = .62 * pIn; clean.constant = 1.05 - pClean * 1.3;
  /* beat 3: decay → filling */
  const fk = sm(cl((prog - 2.6) / .55));
  if (fk < .5) cTmp.copy(cBrown).lerp(cMint, fk * 2); else cTmp.copy(cMint).lerp(cEnamel, (fk - .5) * 2);
  M.decay.color.copy(cTmp); M.decay.emissive.copy(cMint).multiplyScalar(.7 * Math.sin(Math.PI * fk));
  decay.scale.set(1 + .15 * fk, .55 - .25 * fk, 1 + .15 * fk);
  /* beat 4: crown */
  const capIn = sm(cl((prog - 3.45) / .6));
  /* beat 5-6: implant */
  const swap = sm(cl((prog - 4.4) / .55)), expl = swap * (1 - sm(cl((prog - 5.45) / .5)));
  tooth.position.y = -swap * 3.4; tooth.visible = swap < .98;
  implant.visible = swap > .02;
  screw.position.y = -2.6 * (1 - swap) - .02;
  abut.position.y = .02 + expl * .5;
  cap.position.y = (1 - capIn) * 1.7 + expl * 1.05;
  M.zirc.opacity = capIn; cap.visible = capIn > .01;
  renderer.render(scene, cam);
}
renderer.compile(scene, cam);
ready = true;
requestAnimationFrame(frame);
}
