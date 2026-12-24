import { animate, stagger, splitText } from './anime.esm.min.js';
import { intro, cursor, magnetic, progressBar, revealHeads, reveal, images, marquee, tilt, counters, fxCSS } from './fx.js';
document.head.insertAdjacentHTML('beforeend', `<style>${fxCSS}</style>`); document.body.classList.add('fx-hide-cursor');
const M = window.Motion, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tg = n => new Intl.NumberFormat('ru-RU').format(Math.round(n)) + ' ₸';
const WA = '77000000000'; // демо: нақты сайтта кафенің нөмірі
const wa = t => `https://wa.me/${WA}?text=` + encodeURIComponent(t);
const U = (id, w = 900) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;
const spring = { type: 'spring', stiffness: 420, damping: 32 };

$('#i1').src = U('photo-1507915135761-41a0a222c709', 1100);
$('#i2').src = U('photo-1447933601403-0c6688de566e', 600);
$('#i3').src = U('photo-1607681034540-2c46cc71896d', 1000);
$('#i4').src = U('photo-1461988366670-48e401bafb0a', 1000);
$('#waCorp').href = wa('Сәлеметсіз бе! Кеңсеге кофе бойынша ұсыныс алғым келеді.');

/* open-now badge */
(() => { const h = new Date().getHours(), o = h >= 8 && h < 22, el = $('#open'); el.classList.toggle('cl', !o); el.querySelector('span').textContent = o ? 'Қазір ашық · 22:00-ге дейін' : 'Қазір жабық · таңғы 8:00-де ашылады'; })();

/* hero (after intro curtain) */
const { chars } = splitText('#h1', { words: { wrap: 'clip', class: 'w' }, chars: true });
if (!reduce) { chars.forEach(c => c.style.transform = 'translateY(110%)'); document.querySelectorAll('.lead,.cta,.open,.pics .p2').forEach(e => e.style.opacity = 0); $('.pics .p1').style.clipPath = 'inset(100% 0 0 0 round 200px 200px 22px 22px)'; }
intro($('#intro'), () => {
  if (reduce) return;
  animate(chars, { y: ['110%', '0%'], rotate: [8, 0], duration: 1000, delay: stagger(18), ease: 'out(4)' });
  animate('.open, .lead, .cta', { opacity: [0, 1], y: [18, 0], duration: 800, delay: stagger(110, { start: 420 }), ease: 'out(3)' });
  animate('.pics .p1', { clipPath: ['inset(100% 0 0 0 round 200px 200px 22px 22px)', 'inset(0% 0 0 0 round 200px 200px 22px 22px)'], duration: 1300, delay: 100, ease: 'inOut(4)' });
  animate('.pics .p1 img', { scale: [1.4, 1], duration: 1800, delay: 100, ease: 'out(3)' });
  animate('.pics .p2', { scale: [.4, 1], rotate: [-90, 0], opacity: [0, 1], duration: 1100, delay: 750, ease: 'outElastic(1, .7)' });
});
if (!reduce) { M.scroll(M.animate('.pics .p2', { y: [0, -120] }, { ease: 'linear' }), { target: $('.hero'), offset: ['start start', 'end start'] }); M.scroll(M.animate('.pics .p1', { y: [0, 60] }, { ease: 'linear' }), { target: $('.hero'), offset: ['start start', 'end start'] }); }
cursor(); progressBar(); revealHeads(); images(); marquee(); counters();
const springify = () => {};

/* cart */
let cart = [];
try { cart = JSON.parse(localStorage.getItem('qahua-cart') || '[]'); } catch (e) {}
const save = () => { try { localStorage.setItem('qahua-cart', JSON.stringify(cart)); } catch (e) {} };
function fly(from) {
  if (reduce || !from) return;
  const a = from.getBoundingClientRect(), b = $('#cartB').getBoundingClientRect(), el = document.createElement('div');
  el.innerHTML = '<svg viewBox="0 0 100 100" width="26" height="26"><ellipse cx="50" cy="50" rx="30" ry="42" fill="#e3a64b" transform="rotate(28 50 50)"/></svg>';
  Object.assign(el.style, { position: 'fixed', left: a.left + a.width / 2 - 13 + 'px', top: a.top + a.height / 2 - 13 + 'px', zIndex: 70, pointerEvents: 'none' }); document.body.append(el);
  const dx = b.left + b.width - 26 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
  animate(el, { x: [0, dx], y: [{ to: dy * .5 - 120, ease: 'out(2)' }, { to: dy, ease: 'in(2)' }], rotate: [0, 540], scale: [1, .5], duration: 750, onComplete: () => { el.remove(); M.animate('#cartB', { scale: [1.15, 1] }, { type: 'spring', stiffness: 500, damping: 12 }); } });
}
function addCart(item, from) { fly(from); const f = cart.find(c => c.k === item.k); f ? f.q++ : cart.push({ ...item, q: 1 }); save(); renderCart(); M.animate('#cnt', { scale: [1.45, 1] }, { type: 'spring', stiffness: 500, damping: 14 }); toast(`«${item.n}» себетке қосылды`); }
function renderCart() {
  const n = cart.reduce((a, c) => a + c.q, 0), sum = cart.reduce((a, c) => a + c.q * c.p, 0);
  $('#cnt').textContent = n; $('#total').textContent = tg(sum);
  $('#items').innerHTML = cart.length ? cart.map((c, i) => `<div class="ci"><div><b>${c.n}</b><br><span>${c.d || ''}</span></div><div class="p">${tg(c.p * c.q)}</div><div class="q"><button data-m="${i}" aria-label="Азайту">−</button><span>${c.q}</span><button data-p="${i}" aria-label="Көбейту">+</button></div></div>`).join('') : '<p class="empty">Себет бос</p>';
  $('#send').href = wa('Сәлеметсіз бе! Сайттан тапсырыс:\n' + cart.map((c, i) => `${i + 1}. ${c.n}${c.d ? ' (' + c.d + ')' : ''} × ${c.q} — ${tg(c.p * c.q)}`).join('\n') + `\nБарлығы: ${tg(sum)}`);
  $('#send').style.opacity = cart.length ? '' : '.4'; $('#send').style.pointerEvents = cart.length ? '' : 'none';
}
$('#items').onclick = e => { const m = e.target.closest('[data-m]'), p = e.target.closest('[data-p]'); if (m) { const c = cart[+m.dataset.m]; if (--c.q <= 0) cart.splice(+m.dataset.m, 1); } else if (p) cart[+p.dataset.p].q++; else return; save(); renderCart(); };
const drawer = $('#drawer');
function openCart(v) { document.body.classList.toggle('open', v); drawer.setAttribute('aria-hidden', !v); M.animate(drawer, { x: v ? '0%' : '100%' }, reduce ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 34 }); if (v) $('#close').focus(); }
$('#cartB').onclick = () => openCart(true); $('#close').onclick = () => openCart(false); $('#scrim').onclick = () => openCart(false);
addEventListener('keydown', e => e.key === 'Escape' && openCart(false));
function toast(t) { const el = $('#toast'); el.textContent = t; M.animate(el, { opacity: 1, x: '-50%', y: [12, 0] }, { duration: .25 }); clearTimeout(toast.h); toast.h = setTimeout(() => M.animate(el, { opacity: 0, x: '-50%' }, { duration: .3 }), 1700); }

/* particle burst (Kokonut particle-button) */
function burst(btn) {
  if (reduce) return;
  const r = btn.getBoundingClientRect(), B = 70, c = document.createElement('canvas'), dpr = Math.min(devicePixelRatio, 2);
  c.className = 'burst'; c.width = (r.width + B * 2) * dpr; c.height = (r.height + B * 2) * dpr;
  Object.assign(c.style, { left: r.left - B + 'px', top: r.top - B + 'px', width: r.width + B * 2 + 'px', height: r.height + B * 2 + 'px' });
  document.body.append(c); const x = c.getContext('2d'); x.scale(dpr, dpr);
  const P = Array.from({ length: 18 }, () => { const a = Math.random() * Math.PI * 2, s = .12 + Math.random() * .22; return { x: B + r.width / 2, y: B + r.height / 2, vx: Math.cos(a) * s, vy: Math.sin(a) * s - .12, a: Math.random() * 6, sp: (Math.random() - .5) * .02, w: 3 + Math.random() * 4, h: 6 + Math.random() * 5, col: Math.random() < .6 ? '#e3a64b' : '#efe6d6' }; });
  const t0 = performance.now(); let last = t0;
  (function tick(t) { const dt = t - last; last = t; const k = (t - t0) / 650; x.clearRect(0, 0, c.width, c.height);
    P.forEach(p => { p.vy += .0016 * dt; p.vx *= 1 - .0022 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.sp * dt; x.save(); x.globalAlpha = Math.max(0, 1 - k); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.col; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); });
    k < 1 ? requestAnimationFrame(tick) : c.remove(); })(t0);
}

/* menu */
const CUP = '<svg viewBox="0 0 24 24" fill="none" stroke="#a9bfb3" stroke-width="1.6"><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/></svg>';
const MENU = {
  'Кофе': [['Эспрессо', 'Бүгінгі дәннен, 30 мл', 900, 'photo-1503240778100-fd245e17a273'], ['Капучино', 'Сүт көбігімен, 250 мл', 1500, 'photo-1563311977-d285756282dc'], ['Латте', 'Жұмсақ, 350 мл', 1600, 'photo-1559001724-fbad036dbc9e'], ['Флэт уайт', 'Қос эспрессо, аз сүт', 1700, 'photo-1676277571294-f0bcdb8dc7c8'], ['Фильтр V60', 'Дәнді өзіңіз таңдайсыз', 1600, 'photo-1527578306329-62bf0453581e'], ['Колд брю', '18 сағат тұнған', 1800, 'photo-1598146635303-dd566d5e3ac2']],
  'Шай': [['Қара шай', 'Сүтпен немесе лимонмен', 700], ['Шырғанақ шайы', 'Бал, апельсин', 1400], ['Матча латте', 'Жапон матчасы, сүт', 1900], ['Шөп шайы', 'Жалбыз, мелисса', 1000]],
  'Тәтті': [['Бауырсақ', 'Үйдегідей, 5 дана', 800], ['Медовик', 'Бір кесек', 1600], ['Круассан', 'Сары маймен', 1200], ['Чизкейк', 'Классикалық', 1800]]
};
const tabs = $('#tabs'), pill = $('#pill'); let cur = 'Кофе';
Object.keys(MENU).forEach(k => { const b = document.createElement('button'); b.textContent = k; b.dataset.k = k; b.role = 'tab'; tabs.append(b); });
function movePill(now) { const b = tabs.querySelector(`[data-k="${cur}"]`); tabs.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); M.animate(pill, { x: b.offsetLeft - 5, width: b.offsetWidth }, now || reduce ? { duration: 0 } : spring); }
function renderMenu() {
  $('#list').innerHTML = MENU[cur].map(([n, d, p, img], i) => `<div class="it"><div class="th${img ? '' : ' no'}">${img ? `<img loading="lazy" src="${U(img, 160)}" alt="">` : CUP}</div><div><b>${n}</b><p>${d}</p></div><span class="pr">${tg(p)}</span><button class="add" data-i="${i}" aria-label="${n} себетке"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div>`).join('');
  if (!reduce) animate('#list .it', { opacity: [0, 1], x: [36, 0], filter: ['blur(6px)', 'blur(0px)'], duration: 650, delay: stagger(50), ease: 'out(4)' });
}
tabs.onclick = e => { const b = e.target.closest('button'); if (b && b.dataset.k !== cur) { cur = b.dataset.k; movePill(); renderMenu(); } };
$('#list').onclick = e => { const b = e.target.closest('.add'); if (!b) return; const [n, d, p] = MENU[cur][+b.dataset.i]; burst(b); addCart({ k: 'm-' + n, n, d: '', p }, b); b.classList.add('ok'); M.animate(b, { scale: [.8, 1] }, { type: 'spring', stiffness: 500, damping: 12 }); setTimeout(() => b.classList.remove('ok'), 900); };
addEventListener('resize', () => { movePill(true); $$('.seg').forEach(s => segPill(s, true)); });

/* bean shop */
const BEANS = [['Эфиопия', 'Гуджи · жуылған', ['жасмин', 'шабдалы', 'бергамот'], 6500, '#e3a64b'], ['Колумбия', 'Уила · табиғи', ['шоколад', 'алма', 'карамель'], 5900, '#c98a5a'], ['Кения', 'Ньери AA · жуылған', ['қарақат', 'грейпфрут', 'бал'], 7200, '#b5655a']];
const W = [['250 г', 1], ['1 кг', 3.6]], G = ['Дән', 'Эспрессо', 'Фильтр'];
const beanSvg = c => `<svg class="bean" viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="30" ry="42" fill="${c}" transform="rotate(28 50 50)"/><path d="M36 18c18 16 10 46 28 64" stroke="#13322a" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
const sel = BEANS.map(() => ({ w: 0, g: 0, shown: 0 }));
$('#shopList').innerHTML = BEANS.map(([n, o, notes, p, c], i) => `<article class="bag" data-i="${i}"><div class="top"><div><span class="o">${o}</span><b>${n}</b></div>${beanSvg(c)}</div>
<div class="notes">${notes.map(x => `<span>${x}</span>`).join('')}</div>
<div class="lbl">Салмағы</div><div class="seg" data-t="w"><span class="sp"></span>${W.map((w, k) => `<button type="button" data-v="${k}">${w[0]}</button>`).join('')}</div>
<div class="lbl">Ұнтақтау</div><div class="seg" data-t="g"><span class="sp"></span>${G.map((g, k) => `<button type="button" data-v="${k}">${g}</button>`).join('')}</div>
<div class="row"><span class="pr">${tg(p)}</span><button class="btn d" data-buy="${i}" data-spring>Себетке</button></div></article>`).join('');
$$('.bag').forEach(b => b.setAttribute('data-tilt', '')); $('#shopList').setAttribute('data-rv', 'kids');
const price = i => BEANS[i][3] * W[sel[i].w][1];
function segPill(seg, now) { const i = +seg.closest('.bag').dataset.i, v = sel[i][seg.dataset.t], b = seg.querySelectorAll('button')[v]; seg.querySelectorAll('button').forEach((x, k) => x.classList.toggle('on', k === v)); M.animate(seg.querySelector('.sp'), { x: b.offsetLeft - 4, width: b.offsetWidth }, now || reduce ? { duration: 0 } : spring); }
function updPrice(i) {
  const el = $$('.bag')[i].querySelector('.pr'), o = { v: sel[i].shown }, to = price(i); sel[i].shown = to;
  if (reduce) { el.textContent = tg(to); return; }
  animate(o, { v: to, duration: 600, ease: 'out(3)', onUpdate: () => el.textContent = tg(o.v) }); // Anime.js number tween
}
$$('.bag').forEach((bag, i) => { sel[i].shown = price(i); bag.querySelectorAll('.seg').forEach(s => segPill(s, true)); });
$('#shopList').onclick = e => {
  const b = e.target.closest('.seg button');
  if (b) { const seg = b.parentNode, i = +seg.closest('.bag').dataset.i; sel[i][seg.dataset.t] = +b.dataset.v; segPill(seg); if (seg.dataset.t === 'w') updPrice(i); return; }
  const buy = e.target.closest('[data-buy]'); if (!buy) return; const i = +buy.dataset.buy, s = sel[i];
  burst(buy); addCart({ k: `b-${i}-${s.w}-${s.g}`, n: `${BEANS[i][0]} дәні`, d: `${W[s.w][0]}, ${G[s.g].toLowerCase()}`, p: price(i) }, buy);
};
document.fonts.ready.then(() => { movePill(true); $$('.seg').forEach(s => segPill(s, true)); });

/* booking */
const SLOTS = ['9:00', '11:00', '13:00', '15:00', '17:00', '19:00', '20:30'];
let slot = '', guests = 2;
$('#slots').innerHTML = SLOTS.map(s => `<button type="button" data-s="${s}">${s}</button>`).join('');
const bd = $('#bd'), today = new Date(); bd.min = today.toISOString().slice(0, 10); bd.value = bd.min;
$('#slots').onclick = e => { const b = e.target.closest('button'); if (!b) return; slot = b.dataset.s; $$('#slots button').forEach(x => x.classList.toggle('on', x === b)); $('#se').textContent = ''; M.animate(b, { scale: [.92, 1] }, { type: 'spring', stiffness: 500, damping: 15 }); };
const setG = d => { guests = Math.min(12, Math.max(1, guests + d)); $('#gn').textContent = guests; M.animate('#gn', { y: [d > 0 ? 8 : -8, 0], opacity: [.3, 1] }, { duration: .25 }); };
$('#gm').onclick = () => setG(-1); $('#gp').onclick = () => setG(1);
const check = el => { const f = el.closest('.f'), e = f.querySelector('.e'); let msg = '';
  if (el.id === 'nm' && el.value.trim().length < 2) msg = 'Атыңызды жазыңыз';
  if (el.id === 'ph' && el.value.replace(/\D/g, '').length < 11) msg = 'Нөмірді толық жазыңыз, мысалы +7 701 123 45 67';
  f.classList.toggle('err', !!msg); if (e) e.textContent = msg; return !msg; };
['nm', 'ph'].forEach(id => { const el = $('#' + id); el.addEventListener('blur', () => check(el)); el.addEventListener('input', () => el.closest('.f').classList.contains('err') && check(el)); });
$('#form').onsubmit = e => {
  e.preventDefault(); let ok = check($('#nm')) & check($('#ph'));
  if (!slot) { $('#se').textContent = 'Уақытты таңдаңыз'; ok = false; }
  if (!ok) { M.animate('#form', { x: [0, -6, 6, -3, 3, 0] }, { duration: .4 }); return; }
  const d = new Date(bd.value).toLocaleDateString('kk-KZ', { day: 'numeric', month: 'long' });
  open(wa(`Сәлеметсіз бе! Үстел брондағым келеді:\nКүні: ${d}\nУақыты: ${slot}\nАдам саны: ${guests}\nАтым: ${$('#nm').value.trim()}\nТелефон: ${$('#ph').value.trim()}`), '_blank', 'noopener');
};
/* reveals */
reveal(); tilt(); magnetic('[data-mag]');
renderMenu(); renderCart();
