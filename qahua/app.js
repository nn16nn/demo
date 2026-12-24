import { animate, stagger, splitText, createDrawable } from './anime.esm.min.js';
import { intro, cursor, magnetic, progressBar, revealHeads, reveal, images, marquee, tilt, counters, scramble, floaters, fxCSS, reduce } from './fx.js';
const M = window.Motion, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const tg = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₸';
const WA = '77000000000'; // демо: нақты сайтта кафенің нөмірі
document.head.insertAdjacentHTML('beforeend', `<style>${fxCSS}</style>`);
document.body.classList.add('fx-hide-cursor');
$('#band').src = 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=1800&q=80&auto=format&fit=crop';

/* hero after intro */
const { chars } = splitText('#h1', { words: { wrap: 'clip', class: 'w' }, chars: true });
if (!reduce) { chars.forEach(c => c.style.transform = 'translateY(110%)'); $$('.lead,.cta,.kick,.badge').forEach(e => e.style.opacity = 0); }
function heroIn() {
  if (reduce) return;
  animate(chars, { y: ['110%', '0%'], rotate: [8, 0], duration: 1000, delay: stagger(20), ease: 'out(4)' });
  animate('.kick, .lead, .cta', { opacity: [0, 1], y: [18, 0], duration: 800, delay: stagger(110, { start: 450 }), ease: 'out(3)' });
  animate('.cup > svg:last-of-type, .cup svg:not(.fl)', { scale: [.7, 1], rotate: [-12, 0], opacity: [0, 1], duration: 1200, delay: 250, ease: 'outElastic(1, .6)' });
  animate('.fl', { scale: [0, 1], duration: 900, delay: stagger(120, { start: 700 }), ease: 'outBack(2)' });
  animate('.badge', { opacity: [0, 1], x: [-30, 0], duration: 800, delay: 1100, ease: 'outElastic(1, .7)' });
}
intro($('#intro'), heroIn);
createDrawable('.steam').forEach((p, i) => !reduce && animate(p, { draw: ['0 0', '0 1', '1 1'], duration: 2600, delay: i * 420, loop: true, ease: 'inOut(2)' }));
cursor(); progressBar(); revealHeads(); reveal(); images(); marquee(); counters(); floaters();

/* live board: scramble tiles */
const BOARD = [['ETHIOPIA', 'Гуджи · жуылған', 'Жасмин, бергамот, шабдалы', 'Эфиопия'], ['COLOMBIA', 'Уила · табиғи', 'Шоколад, қызыл алма, карамель', 'Колумбия'], ['KENYA AA', 'Ньери · жуылған', 'Қарақат, грейпфрут, бал', 'Кения']];
const LEN = 8, tiles = $('#tiles'); tiles.innerHTML = '<span></span>'.repeat(LEN);
const T = [...tiles.children]; let bi = 0;
async function board() {
  const [n, sub, notes, kz] = BOARD[bi++ % BOARD.length], s = n.padEnd(LEN);
  $('#notes').innerHTML = `<b>${sub}</b>${notes}`; $('.badge b').textContent = kz;
  if (!reduce) animate('#notes', { opacity: [0, 1], x: [16, 0], duration: 500, ease: 'out(3)' });
  await Promise.all(T.map((t, i) => new Promise(r => setTimeout(() => { if (!reduce) animate(t, { rotateX: [90, 0], duration: 500, ease: 'outBack(2)' }); scramble(t, s[i], 500 + i * 90).then(r); }, i * 60))));
  setTimeout(board, 4000);
}
M.inView('#today', () => { board(); return undefined; }, { amount: .4 });

/* menu with sliding pill */
const MENU = {
  'Кофе': [['Эспрессо', 'Бүгінгі дәннен, 30 мл', 900], ['Капучино', 'Сүт көбігімен, 250 мл', 1500], ['Флэт уайт', 'Қос эспрессо, аз сүт', 1700], ['Раф «Жусан»', 'Кілегей, жусан сиропы', 1900], ['Фильтр V60', 'Дәнді өзіңіз таңдайсыз', 1600], ['Колд брю', '18 сағат тұнған', 1800]],
  'Шай': [['Қара шай', 'Сүтпен немесе лимонмен', 700], ['Шырғанақ шайы', 'Бал, апельсин', 1400], ['Матча латте', 'Жапон матчасы, сүт', 1900], ['Шөп шайы', 'Жалбыз, мелисса', 1000]],
  'Тәтті': [['Бауырсақ', 'Үйдегідей, 5 дана', 800], ['Медовик', 'Бір кесек', 1600], ['Круассан', 'Сары маймен', 1200], ['Чизкейк', 'Классикалық', 1800]]
};
const tabs = $('#tabs'), pill = $('#pill'); let cur = 'Кофе';
Object.keys(MENU).forEach(k => { const b = document.createElement('button'); b.textContent = k; b.role = 'tab'; b.dataset.k = k; tabs.append(b); });
function movePill(now) { const b = tabs.querySelector(`[data-k="${cur}"]`); tabs.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); M.animate(pill, { x: b.offsetLeft - 5, width: b.offsetWidth }, now || reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 30 }); }
function renderList(dir = 1) {
  $('#list').innerHTML = MENU[cur].map(([n, d, p], i) => `<div class="it"><div><b>${n}</b><p>${d}</p></div><span class="pr">${tg(p)}</span><button class="add" data-i="${i}" aria-label="${n} тапсырысқа қосу" data-cursor="Қосу"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div>`).join('');
  if (!reduce) animate('#list .it', { opacity: [0, 1], x: [40 * dir, 0], filter: ['blur(6px)', 'blur(0px)'], duration: 650, delay: stagger(50), ease: 'out(4)' });
}
tabs.onclick = e => { const b = e.target.closest('button'); if (!b || b.dataset.k === cur) return; const keys = Object.keys(MENU), d = keys.indexOf(b.dataset.k) > keys.indexOf(cur) ? 1 : -1; cur = b.dataset.k; movePill(); renderList(d); };
addEventListener('resize', () => movePill(true)); document.fonts.ready.then(() => movePill(true));

/* particle burst */
function burst(btn) {
  if (reduce) return;
  const r = btn.getBoundingClientRect(), B = 80, c = document.createElement('canvas'), dpr = Math.min(devicePixelRatio, 2);
  c.className = 'burst'; c.width = (r.width + B * 2) * dpr; c.height = (r.height + B * 2) * dpr;
  Object.assign(c.style, { left: r.left - B + 'px', top: r.top - B + 'px', width: r.width + B * 2 + 'px', height: r.height + B * 2 + 'px' });
  document.body.append(c); const x = c.getContext('2d'); x.scale(dpr, dpr);
  const P = Array.from({ length: 22 }, () => { const a = Math.random() * Math.PI * 2, s = .14 + Math.random() * .24; return { x: B + r.width / 2, y: B + r.height / 2, vx: Math.cos(a) * s, vy: Math.sin(a) * s - .14, a: Math.random() * 6, sp: (Math.random() - .5) * .02, w: 3 + Math.random() * 4, h: 6 + Math.random() * 5, col: Math.random() < .6 ? '#e3a64b' : '#efe6d6' }; });
  const t0 = performance.now(); let last = t0;
  (function tick(t) { const dt = t - last; last = t; const k = (t - t0) / 700; x.clearRect(0, 0, c.width, c.height);
    P.forEach(p => { p.vy += .0016 * dt; p.vx *= 1 - .0022 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.sp * dt; x.save(); x.globalAlpha = Math.max(0, 1 - k); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.col; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); });
    k < 1 ? requestAnimationFrame(tick) : c.remove(); })(t0);
}
/* fly-to-cart: a bean flies from the button to the header badge */
function fly(from) {
  if (reduce) return;
  const a = from.getBoundingClientRect(), b = $('#cartB').getBoundingClientRect(), el = document.createElement('div');
  el.innerHTML = '<svg viewBox="0 0 100 100" width="26" height="26"><ellipse cx="50" cy="50" rx="30" ry="42" fill="#e3a64b" transform="rotate(28 50 50)"/></svg>';
  Object.assign(el.style, { position: 'fixed', left: a.left + a.width / 2 - 13 + 'px', top: a.top + a.height / 2 - 13 + 'px', zIndex: 70, pointerEvents: 'none' }); document.body.append(el);
  const dx = b.left + b.width - 26 - a.left - a.width / 2, dy = b.top + b.height / 2 - 13 - a.top - a.height / 2 + 13;
  animate(el, { x: [0, dx], y: [{ to: dy * .5 - 120, ease: 'out(2)' }, { to: dy, ease: 'in(2)' }], rotate: [0, 540], scale: [1, .5], duration: 750, onComplete: () => { el.remove(); M.animate('#cartB', { scale: [1.15, 1] }, { type: 'spring', stiffness: 500, damping: 12 }); } });
}
const order = [];
function renderBar() {
  const sum = order.reduce((a, o) => a + o[2], 0);
  $('#cnt').textContent = order.length; $('#sum').textContent = `${order.length} зат · ${tg(sum)}`;
  $('#send').href = `https://wa.me/${WA}?text=` + encodeURIComponent('Сәлеметсіз бе! Тапсырыс:\n' + order.map((o, i) => `${i + 1}. ${o[0]} — ${tg(o[2])}`).join('\n') + `\nБарлығы: ${tg(sum)}`);
  $('#bar').classList.toggle('show', order.length > 0);
}
$('#list').onclick = e => {
  const b = e.target.closest('.add'); if (!b) return;
  order.push(MENU[cur][+b.dataset.i]); burst(b); fly(b); renderBar();
  b.classList.add('ok'); M.animate(b, { scale: [.7, 1], rotate: [90, 0] }, { type: 'spring', stiffness: 500, damping: 12 });
  setTimeout(() => b.classList.remove('ok'), 900);
  M.animate('#cnt', { scale: [1.5, 1] }, { type: 'spring', stiffness: 500, damping: 14 });
};
$('#cartB').onclick = () => { if (order.length) $('#send').click(); else $('#menu').scrollIntoView(); };

/* beans: flip + tilt */
const BEANS = [['Эфиопия', 'Гуджи', [['Дәмі', 'жасмин, шабдалы'], ['Қышқылдығы', 'жоғары'], ['Қуыруы', 'ашық']], 6500, '#e3a64b'], ['Колумбия', 'Уила', [['Дәмі', 'шоколад, алма'], ['Қышқылдығы', 'орташа'], ['Қуыруы', 'орташа']], 5900, '#c98a5a'], ['Кения', 'Ньери AA', [['Дәмі', 'қарақат, бал'], ['Қышқылдығы', 'жоғары'], ['Қуыруы', 'ашық']], 7200, '#b5655a']];
const bean = c => `<svg class="bsv" viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="30" ry="42" fill="${c}" transform="rotate(28 50 50)"/><path d="M36 18c18 16 10 46 28 64" stroke="#13322a" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
$('#beanList').innerHTML = BEANS.map(([n, r, rows, p, c]) => `<div class="tw" data-tilt><div class="fc" tabindex="0" role="button" aria-label="${n}: дәмін көру" data-cursor="Аудару"><div class="fi"><div class="face front"><span class="o">${r} · 250 г</span><b>${n}</b>${bean(c)}<span class="hint">Басыңыз — дәмі артында</span></div><div class="face back"><b>${n}, ${r}</b><ul>${rows.map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join('')}</ul><div class="pr">${tg(p)}</div></div></div></div></div>`).join('');
$('#beanList').setAttribute('data-rv', 'kids'); reveal('#beanList');
$$('.fc').forEach(fc => {
  let open = false; const fi = fc.querySelector('.fi'), sv = fc.querySelector('.bsv');
  if (!reduce) animate(sv, { rotate: [-8, 8], y: [-6, 6], duration: 2400, alternate: true, loop: true, ease: 'inOut(2)' });
  const go = () => { open = !open; M.animate(fi, { rotateY: open ? 180 : 0 }, reduce ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 14 }); };
  fc.onclick = go; fc.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
});
tilt(); magnetic('[data-mag]');
renderList(); renderBar();
