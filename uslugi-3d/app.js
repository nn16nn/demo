import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { animate, stagger } from './anime.esm.min.js';
import { cursor, magnetic, progressBar, counters, fxCSS, reduce } from './fx.js';
const M = window.Motion, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
document.head.insertAdjacentHTML('beforeend', `<style>${fxCSS}.fx-prog{background:#c8f560}.rv{opacity:0;transform:translateY(24px)}</style>`);
document.body.classList.add('fx-hide-cursor');

/* ================= services data (same as the main price page) ================= */
const WA = '77066979772', TG = 'nurboldev_kz', SITE = 'https://nn16nn.github.io/demo/';
const S = [
  ['start', 'ph-rocket', 'Сайт СТАРТ', 'Одна продающая страница с онлайн-записью и заявками в WhatsApp.', ['Структура, которая продаёт', 'Онлайн-запись и кнопка WhatsApp', 'Адаптив под телефон'], '70 000 ₸', '3-5 дней', 'kafe/'],
  ['biz', 'ph-storefront', 'Сайт БИЗНЕС', 'До 5 страниц: услуги, каталог, цены, отзывы, карта и анимация.', ['Каталог товаров или услуг', 'Анимация и галерея', 'Отзывы, карта, онлайн-запись'], '150 000 ₸', '7-10 дней', 'salon/', 1],
  ['premium', 'ph-crown', 'Сайт ПРЕМИУМ', '3D, кино-анимация и 2 языка. Сайт уровня крупных брендов.', ['3D и киноанимация', 'Два языка RU/KZ', 'Уникальный дизайн'], '350 000 ₸', '2-3 недели', 'aqmaral/'],
  ['qr', 'ph-qr-code', 'QR-меню для кафе', 'Электронное меню на столы в вашем стиле, без рекламы.', ['QR на каждый стол', 'Цены меняются за минуту', 'Макет вкладыша для печати'], '35 000 ₸', '1-2 дня', 'tary-pro/'],
  ['pwa', 'ph-device-mobile', 'PWA-приложение', 'Приложение, которое ставится на телефон с сайта, без Play Market.', ['Иконка на экране телефона', 'Работает быстро, даже офлайн', 'Уведомления'], 'от 150 000 ₸', 'от 2 недель', ''],
  ['tgbot', 'ph-telegram-logo', 'Telegram-бот', 'Запись и заказы прямо в Telegram, заявки приходят вам.', ['Меню кнопками', 'Заявки вам в личку', 'Рассылки клиентам'], 'от 40 000 ₸', 'от 3 дней', ''],
  ['support', 'ph-lifebuoy', 'Обслуживание', 'Обновляю цены, фото, акции, слежу за хостингом и работой сайта.', ['Правки в течение дня', 'Хостинг и домен', 'Всё работает без вашего участия'], '10 000 ₸/мес', 'ежемесячно', '']];
const NY_END = new Date('2027-01-15T23:59:59+05:00'), NY_ON = Date.now() < NY_END;
const NY = { start: '49 000 ₸', biz: '100 000 ₸', premium: '250 000 ₸', qr: '25 000 ₸', pwa: 'от 100 000 ₸', tgbot: 'от 30 000 ₸' };
const num = s => +s.replace(/\D/g, ''); const cur = s => NY_ON && NY[s[0]] ? NY[s[0]] : s[5];
const grid = $('#grid'), sel = new Set();
grid.innerHTML = S.map(([id, ic, t, d, li, p, term, ex, pop]) => `<div class="svc${pop ? ' pop' : ''}" role="checkbox" aria-checked="false" tabindex="0" data-id="${id}" data-cursor="Выбрать"><div class="top"><span class="ic"><i class="ph ${ic}"></i></span><span class="ck"><i class="ph-bold ph-check"></i></span></div><h3>${t}</h3><p>${d}</p><ul>${li.map(x => `<li><i class="ph ph-check"></i>${x}</li>`).join('')}</ul><div class="row"><div><div class="price">${NY_ON && NY[id] ? `<s class="old">${p}</s>${NY[id]}<span class="off">−${Math.round((1 - num(NY[id]) / num(p)) * 100)}%</span>` : p}</div><div class="term">${term}</div></div>${ex ? `<a class="ex" href="${SITE + ex}" target="_blank" rel="noopener">Пример →</a>` : ''}</div></div>`).join('');
let flash = 0;
const toggle = el => { const id = el.dataset.id; sel.has(id) ? sel.delete(id) : sel.add(id); el.classList.toggle('on', sel.has(id)); el.setAttribute('aria-checked', sel.has(id)); upd();
  flash = 1; if (!reduce) { animate(el, { scale: [.97, 1], duration: 500, ease: 'outBack(2.5)' }); if (sel.has(id)) animate(el.querySelector('.ck'), { rotate: [-90, 0], scale: [.4, 1], duration: 500, ease: 'outBack(2)' }); } };
grid.onclick = e => { if (e.target.closest('.ex')) return; const c = e.target.closest('.svc'); if (c) toggle(c); };
grid.onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && e.target.classList.contains('svc')) { e.preventDefault(); toggle(e.target); } };
const one = (el, vals) => { el.innerHTML = vals.map(v => `<button type="button" class="chip">${v}</button>`).join(''); el.onclick = e => { const b = e.target.closest('.chip'); if (!b) return; el.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === b && !x.classList.contains('on'))); }; };
one($('#biz'), ['Кафе / ресторан', 'Салон красоты', 'Магазин одежды', 'Стоматология / клиника', 'Услуги', 'Другое']);
one($('#when'), ['Срочно', 'На этой неделе', 'В этом месяце', 'Пока узнаю цену']);
const pick = id => document.querySelector('#' + id + ' .chip.on')?.textContent || '';
function upd() { const n = [...sel].map(id => S.find(s => s[0] === id)[2]); $('#sel').innerHTML = n.length ? `Выбрано: <b>${n.join(', ')}</b>` : 'Отметьте услугу выше';
  if (!reduce && n.length) animate('#bar', { scale: [1.04, 1], x: ['-50%', '-50%'], duration: 450, ease: 'outBack(2)' }); }
function msg() { const n = [...sel].map(id => { const s = S.find(x => x[0] === id); return `• ${s[2]} (${cur(s)})`; });
  const L = ['Здравствуйте, Нурбол! Хочу заказать:', ...(n.length ? n : ['• Пока не решил, нужна консультация'])];
  const b = pick('biz'), w = pick('when'), nm = $('#nm').value.trim(), tx = $('#tx').value.trim();
  if (b) L.push('Сфера: ' + b); if (w) L.push('Когда: ' + w); if (nm) L.push('Я: ' + nm); if (tx) L.push('Важно: ' + tx); return L.join('\n'); }
$('#wa').onclick = () => window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg()), '_blank');
$('#tg').onclick = () => { const t = msg(); try { navigator.clipboard.writeText(t); } catch (e) {} window.open('https://t.me/' + TG + '?text=' + encodeURIComponent(t), '_blank'); };

/* new-year banner countdown */
(() => { const el = $('#ny'), t = $('#nyt'); if (!NY_ON) return; el.hidden = false; const p = n => String(n).padStart(2, '0');
  const tick = () => { const s = Math.max(0, Math.floor((NY_END - Date.now()) / 1000)); if (!s) { location.reload(); return; }
    t.textContent = 'осталось ' + Math.floor(s / 86400) + ' дн ' + p(Math.floor(s % 86400 / 3600)) + ':' + p(Math.floor(s % 3600 / 60)) + ':' + p(s % 60); };
  tick(); setInterval(tick, 1000); })();

/* works rail: drag + arrows */
const rail = $('#rail'); let down = false, sx = 0, sl = 0, moved = 0;
rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = 0; sx = e.clientX; sl = rail.scrollLeft; rail.classList.add('drag'); });
addEventListener('pointermove', e => { if (!down) return; const d = e.clientX - sx; moved = Math.max(moved, Math.abs(d)); rail.scrollLeft = sl - d; });
addEventListener('pointerup', () => { down = false; rail.classList.remove('drag'); });
rail.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); moved = 0; } }, true);
const step = () => rail.querySelector('.work').offsetWidth + 20;
$('#rl').onclick = () => rail.scrollBy({ left: -step(), behavior: 'smooth' }); $('#rr').onclick = () => rail.scrollBy({ left: step(), behavior: 'smooth' });

/* nav state */
addEventListener('scroll', () => $('#nav').classList.toggle('s', scrollY > 40), { passive: true });

/* ================= headings split into masked words (keeps <em>) ================= */
$$('[data-split]').forEach(h => {
  const parts = h.innerHTML.split(/(<[^>]+>|\s+)/).filter(Boolean);
  h.innerHTML = parts.map(p => /^</.test(p) ? p : /^\s+$/.test(p) ? ' ' : `<span class="sw"><span class="si">${p}</span></span>`).join('');
  if (!reduce) h.querySelectorAll('.si').forEach(s => s.style.transform = 'translateY(110%)');
});
const rise = h => animate(h.querySelectorAll('.si'), { y: ['110%', '0%'], rotate: [5, 0], duration: 1100, delay: stagger(55), ease: 'out(4)' });

/* ================= 3D: the brand mark in glass and lime ================= */
const canvas = $('#gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0e1116); scene.fog = new THREE.Fog(0x0e1116, 9, 22);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
const camera = new THREE.PerspectiveCamera(32, 1, .1, 60);
scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x0e1116, .5));
const key = new THREE.DirectionalLight(0xffffff, 2); key.position.set(-3, 5, 6); scene.add(key);
const limeL = new THREE.PointLight(0xc8f560, 30, 12, 2); limeL.position.set(2.5, 1, -2.5); scene.add(limeL);
const cyanL = new THREE.PointLight(0x5ee6ff, 14, 12, 2); cyanL.position.set(-3, -1.5, 2); scene.add(cyanL);

const rounded = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
const ext = (shape, depth, bev) => { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 6, curveSegments: 18 }); g.center(); g.computeVertexNormals(); return g; };
const tileMat = new THREE.MeshPhysicalMaterial({ color: 0xc8f560, roughness: .28, clearcoat: 1, clearcoatRoughness: .15, emissive: 0xc8f560, emissiveIntensity: .06 });
const barMat = new THREE.MeshPhysicalMaterial({ color: 0x12161c, roughness: .18, metalness: .35, clearcoat: 1, clearcoatRoughness: .08, emissive: 0xc8f560, emissiveIntensity: 0 });
const tile = new THREE.Mesh(ext(rounded(2.1, 2.1, .5), .26, .07), tileMat);
const barG = ext(rounded(.17, .88, .035), .2, .022);
const leanG = barG.clone(); leanG.applyMatrix4(new THREE.Matrix4().set(1, -Math.tan(.1605), 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1));
const bars = [new THREE.Mesh(barG, barMat), new THREE.Mesh(leanG, barMat), new THREE.Mesh(barG, barMat)];
const rig = new THREE.Group(); scene.add(rig); rig.add(tile, ...bars);
// lime dust + dotted floor
const dust = (() => { const n = 420, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) p.set([(Math.random() - .5) * 18, (Math.random() - .5) * 10, -Math.random() * 10 + 2], i * 3);
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  return new THREE.Points(g, new THREE.PointsMaterial({ color: 0xc8f560, size: .028, transparent: true, opacity: .55, depthWrite: false })); })(); scene.add(dust);
const floor = (() => { const g = new THREE.BufferGeometry(), a = []; for (let x = -12; x <= 12; x += .5) for (let z = -12; z <= 4; z += .5) a.push(x, 0, z);
  g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); return new THREE.Points(g, new THREE.PointsMaterial({ color: 0x3a4656, size: .035, transparent: true, opacity: .8 })); })();
floor.position.y = -2.3; scene.add(floor);

/* states per section: [tile, bar0, bar1, bar2] each [x,y,z, rx,ry,rz, sx,sy,sz] */
const P = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1, sy = s, sz = s) => ({ p: new THREE.Vector3(x, y, z), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), s: new THREE.Vector3(s, sy, sz) });
const logo = (ry, sc = 1, ox = 0, oy = 0, oz = 0) => { const e = new THREE.Euler(.12, ry, 0), q = new THREE.Quaternion().setFromEuler(e), o = new THREE.Vector3(ox, oy, oz);
  const at = v => v.applyQuaternion(q).multiplyScalar(sc).add(o);
  return [{ p: o.clone(), q: q.clone(), s: new THREE.Vector3(sc, sc, sc) }, ...[-.357, 0, .35].map(x => ({ p: at(new THREE.Vector3(x, 0, .26)), q: q.clone(), s: new THREE.Vector3(sc, sc, sc) }))]; };
const mkST = m => [
  logo(-.5, 1),
  [P(0, 0, 0, 0, 0, 0, .001), P(-1.5, .55, -.6, .2, 0, .5, 2), P(.05, -.15, .5, -.1, 0, -.35, 2.1), P(1.55, .45, -.5, .1, 0, .3, 2)],
  [P(0, -1.12, 0, -Math.PI / 2, 0, 0, .95), P(-.62, -1.1 + .42, 0, 0, -.5, 0, 1.6, .95, 1.6), P(0, -1.1 + .66, .0, 0, -.5, 0, 1.6, 1.5, 1.6), P(.62, -1.1 + 1.02, 0, 0, -.5, 0, 1.6, 2.3, 1.6)],
  [P(0, -1.6, 0, -Math.PI / 2, 0, 0, .001), P(-.75, -.75, 0, .1, -.4, Math.PI / 2, 1.6), P(0, -.05, 0, .1, -.4, Math.PI / 2, 1.6), P(.75, .65, 0, .1, -.4, Math.PI / 2, 1.6)],
  m ? logo(.55, .7, 0, -.2, -1.5) : logo(.55, .6, .95, -1.75, -1),
  m ? logo(0, .001) : logo(0, .45, -2.25, 2.35, -1)
];
let ST = mkST(false);
const cur3 = ST[0].map(s => ({ p: s.p.clone(), q: s.q.clone(), s: s.s.clone() }));
const secs = $$('[data-st]');
const sm = t => t * t * (3 - 2 * t);
function stateAt() {
  const c = scrollY + innerHeight * .5; const cs = secs.map(s => s.offsetTop + s.offsetHeight * .5);
  if (c <= cs[0]) return [0, 0, 0]; if (c >= cs[cs.length - 1]) return [cs.length - 1, cs.length - 1, 0];
  for (let i = 0; i < cs.length - 1; i++) if (c < cs[i + 1]) { const t = (c - cs[i]) / (cs[i + 1] - cs[i]); return [i, i + 1, sm(Math.min(1, Math.max(0, (t - .2) / .6)))]; }
  return [0, 0, 0];
}
let mobile = false;
function layout() { const w = innerWidth, h = innerHeight; const wasM = mobile; mobile = w < 760; if (mobile !== wasM || !ST) ST = mkST(mobile); renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = mobile ? 46 : 32; camera.updateProjectionMatrix(); }
addEventListener('resize', layout); layout();
let mx = 0, my = 0, last = 0, introT = reduce ? 1 : 0, started = false, chap = -1;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
const tmpP = new THREE.Vector3(), tmpQ = new THREE.Quaternion(), tmpS = new THREE.Vector3();
function frame(t) {
  const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; const tt = reduce ? 0 : t / 1000;
  const [a, b, k] = stateAt(); const A = ST[a], B = ST[b];
  const ci = Math.min(4, Math.round(a + k)); if (ci !== chap) { chap = ci; $$('#chap span').forEach((s, i) => s.classList.toggle('on', i === ci)); }
  if (started && introT < 1) introT = Math.min(1, introT + dt / 1.8);
  const objs = [tile, ...bars], f = reduce ? 1 : Math.min(1, dt * 5);
  objs.forEach((o, i) => {
    tmpP.lerpVectors(A[i].p, B[i].p, k); tmpQ.slerpQuaternions(A[i].q, B[i].q, k); tmpS.lerpVectors(A[i].s, B[i].s, k);
    const c = cur3[i]; c.p.lerp(tmpP, f); c.q.slerp(tmpQ, f); c.s.lerp(tmpS, f);
    // intro: parts fall in one after another
    const ip = Math.max(0, Math.min(1, introT * 1.6 - i * .18)), e = 1 - Math.pow(1 - ip, 3);
    o.position.copy(c.p); o.position.y += (1 - e) * (i ? 4 : -3); o.quaternion.copy(c.q);
    if (i && a === 1 && b <= 2) o.rotateY(tt * .5 * (1 - (b === 2 ? k : 0)) + i);
    o.scale.copy(c.s).multiplyScalar(Math.max(.001, e));
    o.visible = o.scale.x > .01;
  });
  flash *= Math.pow(.02, dt); barMat.emissiveIntensity = flash * .9 + (a === 2 || b === 2 ? .04 : 0);
  rig.position.set(mobile ? 0 : 2.25, mobile ? 2.35 : 0, 0); rig.scale.setScalar(mobile ? .62 : 1);
  rig.rotation.y = mx * .5 + Math.sin(tt * .4) * .08; rig.rotation.x = my * .25; rig.position.y += Math.sin(tt * .9) * .06;
  dust.rotation.y = tt * .02; dust.position.y = -scrollY * .0015 % 4;
  limeL.intensity = 30 + flash * 60;
  camera.position.set(mx * .6, .3 - my * .3, 9.5); camera.lookAt(mobile ? 0 : .9, 0, 0);
  renderer.render(scene, camera);
}
let run = true; function loop(t) { if (run) frame(t); requestAnimationFrame(loop); }
document.addEventListener('visibilitychange', () => { run = !document.hidden; });
window.__c = { frame, stop() { run = false; } };

/* ================= preloader -> intro ================= */
const pre = $('#pre'), pb = $$('#pre .mk .br'), pn = $('#pnum'), mk = $('#pre .mk');
function setP(v) { pn.textContent = String(Math.round(v)).padStart(3, '0'); mk.style.setProperty('--ts', v > 2 ? 1 : .6); mk.style.setProperty('--to', v > 2 ? 1 : 0);
  pb.forEach((b, i) => b.style.setProperty('--p', Math.max(0, Math.min(1, (v - 10 - i * 22) / 45)))); }
const go = () => {
  pre.classList.add('out'); started = true; document.body.classList.remove('lock');
  if (reduce) { $$('.rv').forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; }); return; }
  rise($('#h1'));
  animate('.hero .rv', { opacity: [0, 1], y: [24, 0], duration: 900, delay: stagger(120, { start: 500 }), ease: 'out(3)' });
  animate('#ny', { opacity: [0, 1], y: [-10, 0], duration: 700, delay: 300, ease: 'out(3)' });
};
requestAnimationFrame(t => { frame(t); requestAnimationFrame(loop); });
if (reduce) { setP(100); pre.style.display = 'none'; go(); }
else { document.body.classList.add('lock'); const o = { v: 0 }; document.fonts.ready.then(() => animate(o, { v: 100, duration: 1300, ease: 'inOut(2)', onUpdate: () => setP(o.v), onComplete: () => setTimeout(go, 180) })); }

/* ================= scroll reveals ================= */
$$('[data-split]').forEach(h => { if (h.id !== 'h1' && !reduce) M.inView(h, () => rise(h), { amount: .4 }); });
const kids = (sel, opt = {}) => { if (reduce) return; $$(sel).forEach(e => e.style.opacity = 0);
  M.inView(sel.split(' ')[0], () => animate(sel, { opacity: [0, 1], y: [50, 0], rotateX: [-14, 0], duration: 900, delay: stagger(80), ease: 'out(4)', ...opt }), { amount: .15 }); };
kids('#rail .work', { x: [120, 0], y: [0, 0] }); kids('#grid .svc'); kids('#steps > div'); kids('.brief'); kids('#faq details');
if (!reduce) M.inView('#steps', () => animate('#steps .ln', { scaleX: [0, 1], duration: 700, delay: stagger(300, { start: 500 }), ease: 'inOut(3)' }), { amount: .3 });
else $$('#steps .ln').forEach(l => l.style.transform = 'none');
$$('#faq details').forEach(d => d.addEventListener('toggle', () => { if (d.open && !reduce) animate(d.querySelector('p'), { opacity: [0, 1], y: [-8, 0], duration: 400, ease: 'out(3)' }); }));
cursor(); progressBar(); counters(); magnetic('[data-mag]');
