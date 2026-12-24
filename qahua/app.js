import { animate, stagger, splitText, createDrawable, createTimeline } from './anime.esm.min.js';
const M = window.Motion;
const $ = s => document.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tg = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₸';
const WA = '77000000000'; // демо: нақты сайтта кафенің нөмірі

/* 1. Headline reveal — Anime.js splitText */
const { chars } = splitText('#h1', { words: { wrap: 'clip', class: 'w' }, chars: true });
if (!reduce) {
  animate(chars, { y: ['110%', '0%'], duration: 900, delay: stagger(18, { start: 120 }), ease: 'out(4)' });
  animate('.lead, .cta, .kick', { opacity: [0, 1], y: [14, 0], duration: 700, delay: stagger(90, { start: 520 }), ease: 'out(3)' });
  animate('.badge', { opacity: [0, 1], scale: [.92, 1], duration: 700, delay: 900, ease: 'outElastic(1, .7)' });
}
/* 2. Steam — Anime.js createDrawable */
if (!reduce) {
  createDrawable('.steam').forEach((p, i) => animate(p, { draw: ['0 0', '0 1', '1 1'], duration: 2600, delay: i * 420, loop: true, ease: 'inOut(2)' }));
}
/* 3. Spring press — Motion */
document.querySelectorAll('[data-spring]').forEach(el => {
  M.press(el, () => { M.animate(el, { scale: .95 }, { type: 'spring', stiffness: 600, damping: 22 }); return () => M.animate(el, { scale: 1 }, { type: 'spring', stiffness: 380, damping: 14 }); });
});

/* 4. Split-flap board (Kokonut UI split-flap, vanilla) */
const CHARSET = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-';
const BOARD = [['ETHIOPIA', 'Гуджи · жуылған', 'Жасмин, бергамот, шабдалы'], ['COLOMBIA', 'Уила · табиғи', 'Шоколад, қызыл алма, карамель'], ['KENYA AA', 'Ньери · жуылған', 'Қарақат, грейпфрут, бал']];
const LEN = 9, flaps = $('#flaps');
flaps.innerHTML = Array.from({ length: LEN }, () => `<div class="flap"><div class="h t"><span> </span></div><div class="h b"><span> </span></div></div>`).join('');
const tiles = [...flaps.children].map(el => ({ el, c: ' ' }));
function setTile(t, ch) {
  t.el.querySelector('.t span').textContent = ch; t.el.querySelector('.b span').textContent = ch;
}
async function flipTo(t, target) {
  while (t.c !== target) {
    const nx = CHARSET[(CHARSET.indexOf(t.c) + 1) % CHARSET.length];
    if (reduce) { t.c = target; setTile(t, target); break; }
    const ft = document.createElement('div'); ft.className = 'h t ft'; ft.innerHTML = `<span>${t.c}</span>`;
    const fb = document.createElement('div'); fb.className = 'h b fb'; fb.innerHTML = `<span>${nx}</span>`;
    t.el.querySelector('.t span').textContent = nx;
    t.el.append(ft, fb);
    await M.animate(ft, { rotateX: [0, -90] }, { duration: .045, ease: 'easeIn' });
    await M.animate(fb, { rotateX: [90, 0] }, { duration: .045, ease: 'easeOut' });
    t.el.querySelector('.b span').textContent = nx; ft.remove(); fb.remove(); t.c = nx;
  }
}
let bi = 0;
async function showBoard() {
  const [name, sub, notes] = BOARD[bi % BOARD.length];
  $('#notes').innerHTML = `<b>${sub}</b>${notes}`;
  $('.badge b').textContent = ['Эфиопия', 'Колумбия', 'Кения'][bi % 3];
  const s = name.padEnd(LEN).slice(0, LEN);
  await Promise.all(tiles.map((t, i) => new Promise(r => setTimeout(() => flipTo(t, s[i]).then(r), i * 40))));
  bi++; setTimeout(showBoard, 4200);
}
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); showBoard(); } }, { threshold: .4 }).observe($('#today'));

/* 5. Menu with sliding tab pill (Kokonut smooth-tab) */
const MENU = {
  'Кофе': [['Эспрессо', 'Бүгінгі дәннен, 30 мл', 900], ['Капучино', 'Сүт көбігімен, 250 мл', 1500], ['Флэт уайт', 'Қос эспрессо, аз сүт', 1700], ['Раф «Жусан»', 'Кілегей, жусан сиропы', 1900], ['Фильтр V60', 'Дәнді өзіңіз таңдайсыз', 1600], ['Колд брю', '18 сағат тұнған', 1800]],
  'Шай': [['Қара шай', 'Сүтпен немесе лимонмен', 700], ['Шырғанақ шайы', 'Бал, апельсин', 1400], ['Матча латте', 'Жапон матчасы, сүт', 1900], ['Шөп шайы', 'Жалбыз, мелисса', 1000]],
  'Тәтті': [['Бауырсақ', 'Үйдегідей, 5 дана', 800], ['Медовик', 'Бір кесек', 1600], ['Круассан', 'Сары маймен', 1200], ['Чизкейк', 'Классикалық', 1800]]
};
const tabs = $('#tabs'), pill = $('#pill');
Object.keys(MENU).forEach((k, i) => { const b = document.createElement('button'); b.textContent = k; b.role = 'tab'; b.dataset.k = k; tabs.append(b); });
let curTab = 'Кофе';
function movePill(instant) {
  const b = tabs.querySelector(`[data-k="${curTab}"]`); tabs.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
  const o = { x: b.offsetLeft - 5, width: b.offsetWidth };
  if (instant || reduce) M.animate(pill, o, { duration: 0 }); else M.animate(pill, o, { type: 'spring', stiffness: 420, damping: 32 });
}
const order = [];
function renderList() {
  $('#list').innerHTML = MENU[curTab].map(([n, d, p], i) => `<div class="it"><div><b>${n}</b><p>${d}</p></div><span class="pr">${tg(p)}</span><button class="add" data-i="${i}" aria-label="${n} тапсырысқа қосу"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div>`).join('');
  if (!reduce) animate('#list .it', { opacity: [0, 1], x: [-12, 0], duration: 500, delay: stagger(45), ease: 'out(3)' });
}
tabs.onclick = e => { const b = e.target.closest('button'); if (!b || b.dataset.k === curTab) return; curTab = b.dataset.k; movePill(); renderList(); };
addEventListener('resize', () => movePill(true));
document.fonts.ready.then(() => movePill(true));

/* 6. Particle burst (Kokonut particle-button, vanilla canvas) */
function burst(btn) {
  if (reduce) return;
  const r = btn.getBoundingClientRect(), B = 70, c = document.createElement('canvas');
  c.className = 'burst'; const dpr = Math.min(devicePixelRatio, 2);
  c.width = (r.width + B * 2) * dpr; c.height = (r.height + B * 2) * dpr;
  Object.assign(c.style, { left: r.left - B + 'px', top: r.top - B + 'px', width: r.width + B * 2 + 'px', height: r.height + B * 2 + 'px' });
  document.body.append(c); const x = c.getContext('2d'); x.scale(dpr, dpr);
  const P = Array.from({ length: 18 }, () => { const a = Math.random() * Math.PI * 2, s = .12 + Math.random() * .22; return { x: B + r.width / 2, y: B + r.height / 2, vx: Math.cos(a) * s, vy: Math.sin(a) * s - .12, a: Math.random() * 6, sp: (Math.random() - .5) * .02, w: 3 + Math.random() * 4, h: 6 + Math.random() * 5, col: Math.random() < .6 ? '#e3a64b' : '#efe6d6' }; });
  const t0 = performance.now(); let last = t0;
  (function tick(t) {
    const dt = t - last; last = t; const k = (t - t0) / 650;
    x.clearRect(0, 0, c.width, c.height);
    P.forEach(p => { p.vy += .0016 * dt; p.vx *= 1 - .0022 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.sp * dt; x.save(); x.globalAlpha = Math.max(0, 1 - k); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.col; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); });
    k < 1 ? requestAnimationFrame(tick) : c.remove();
  })(t0);
}
function renderBar() {
  const sum = order.reduce((a, o) => a + o[2], 0);
  $('#cnt').textContent = order.length; $('#sum').textContent = `${order.length} зат · ${tg(sum)}`;
  $('#send').href = `https://wa.me/${WA}?text=` + encodeURIComponent('Сәлеметсіз бе! Тапсырыс:\n' + order.map((o, i) => `${i + 1}. ${o[0]} — ${tg(o[2])}`).join('\n') + `\nБарлығы: ${tg(sum)}`);
  M.animate('#bar', { y: order.length ? '0%' : '140%', x: '-50%' }, { type: 'spring', stiffness: 300, damping: 26 });
}
$('#list').onclick = e => {
  const b = e.target.closest('.add'); if (!b) return;
  order.push(MENU[curTab][+b.dataset.i]); burst(b); renderBar();
  b.classList.add('ok'); M.animate(b, { scale: [.8, 1] }, { type: 'spring', stiffness: 500, damping: 12 });
  setTimeout(() => b.classList.remove('ok'), 900);
  M.animate('#cnt', { scale: [1.4, 1] }, { type: 'spring', stiffness: 500, damping: 14 });
};
$('#cartB').onclick = () => { if (order.length) $('#send').click(); else $('#menu').scrollIntoView(); };

/* 7. Bean cards flip (Kokonut card-flip) */
const BEANS = [['Эфиопия', 'Гуджи', [['Дәмі', 'жасмин, шабдалы'], ['Қышқылдығы', 'жоғары'], ['Қуыруы', 'ашық']], 6500, '#e3a64b'], ['Колумбия', 'Уила', [['Дәмі', 'шоколад, алма'], ['Қышқылдығы', 'орташа'], ['Қуыруы', 'орташа']], 5900, '#c98a5a'], ['Кения', 'Ньери AA', [['Дәмі', 'қарақат, бал'], ['Қышқылдығы', 'жоғары'], ['Қуыруы', 'ашық']], 7200, '#b5655a']];
const bean = c => `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="30" ry="42" fill="${c}" transform="rotate(28 50 50)"/><path d="M36 18c18 16 10 46 28 64" stroke="#13322a" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
$('#beanList').innerHTML = BEANS.map(([n, r, rows, p, c]) => `<div class="fc" tabindex="0" role="button" aria-label="${n}: дәмін көру"><div class="fi"><div class="face front"><span class="o">${r} · 250 г</span><b>${n}</b>${bean(c)}<span class="hint">Басыңыз — дәмі артында</span></div><div class="face back"><b>${n}, ${r}</b><ul>${rows.map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join('')}</ul><div class="pr">${tg(p)}</div></div></div></div>`).join('');
document.querySelectorAll('.fc').forEach(fc => {
  let open = false; const fi = fc.querySelector('.fi');
  const go = () => { open = !open; M.animate(fi, { rotateY: open ? 180 : 0 }, reduce ? { duration: 0 } : { type: 'spring', stiffness: 140, damping: 18 }); };
  fc.onclick = go; fc.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
  M.hover(fc, () => { if (!reduce) M.animate(fc, { y: -6 }, { type: 'spring', stiffness: 300, damping: 20 }); return () => M.animate(fc, { y: 0 }, { type: 'spring', stiffness: 300, damping: 20 }); });
});
/* 8. Section reveals on scroll — Motion inView */
if (!reduce) M.inView('.sh, .visit', el => { M.animate(el, { opacity: [0, 1], y: [24, 0] }, { duration: .7, ease: [.22, 1, .36, 1] }); }, { amount: .3 });
renderList(); renderBar();
