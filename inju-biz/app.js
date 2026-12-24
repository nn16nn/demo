import { animate, stagger, splitText } from './anime.esm.min.js';
import { intro, cursor, magnetic, progressBar, revealHeads, reveal, images, tilt, counters, floaters, fxCSS, reduce } from './fx.js';
import { SERVICES, FAQ, ICON, LOGO, U, tg, wa } from './data.js';
const M = window.Motion, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
document.head.insertAdjacentHTML('beforeend', `<style>${fxCSS}</style>`); document.body.classList.add('fx-hide-cursor');
$('#lg').innerHTML = LOGO;
$('#waC').href = wa('Сәлеметсіз бе! Сұрағым бар.');
$('#h').src = U('photo-1777331903190-341a3dd0441b', 1100);
$('#g1').src = U('photo-1704455306251-b4634215d98f', 1400); $('#g2').src = U('photo-1681939282781-341ac4f61996', 900); $('#g3').src = U('photo-1777444969135-caf869407707', 900);
const spring = { type: 'spring', stiffness: 420, damping: 30 };

/* today's free slots (demo) */
const now = new Date(), H = now.getHours();
const free = ['10:30', '12:00', '15:30', '17:00', '18:30'].filter(s => +s.split(':')[0] > H).slice(0, 3);
$('#todaySlots').innerHTML = (free.length ? free : ['ертең 9:00']).map(s => `<span>${s}</span>`).join('');

/* hero */
const { chars } = splitText('#h1', { words: { wrap: 'clip', class: 'w' }, chars: true });
if (!reduce) { chars.forEach(c => c.style.transform = 'translateY(110%)'); $$('.kick,.lead,.cta,.slot').forEach(e => e.style.opacity = 0); $('.a1').style.clipPath = 'inset(100% 0 0 0 round 300px 300px 28px 28px)'; }
intro($('#intro'), () => {
  if (reduce) return;
  animate(chars, { y: ['110%', '0%'], rotate: [8, 0], duration: 1000, delay: stagger(14), ease: 'out(4)' });
  animate('.kick, .lead, .cta', { opacity: [0, 1], y: [18, 0], duration: 800, delay: stagger(110, { start: 380 }), ease: 'out(3)' });
  animate('.a1', { clipPath: ['inset(100% 0 0 0 round 300px 300px 28px 28px)', 'inset(0% 0 0 0 round 300px 300px 28px 28px)'], duration: 1300, ease: 'inOut(4)' });
  animate('.a1 img', { scale: [1.4, 1], duration: 1800, ease: 'out(3)' });
  animate('.slot', { opacity: [0, 1], x: [-40, 0], duration: 900, delay: 900, ease: 'outElastic(1, .7)' });
  animate('.slot .ss span', { scale: [0, 1], duration: 500, delay: stagger(90, { start: 1200 }), ease: 'outBack(2)' });
});
cursor(); progressBar(); revealHeads(); reveal(); images(); counters(); floaters(); magnetic('[data-mag]');

/* price tabs */
const CATS = ['Емдеу', 'Эстетика', 'Хирургия', 'Балалар'];
const tabs = $('#tabs'), pill = $('#pill'); let cur = CATS[0];
CATS.forEach(k => { const b = document.createElement('button'); b.textContent = k; b.dataset.k = k; tabs.append(b); });
function movePill(now) { const b = tabs.querySelector(`[data-k="${cur}"]`); tabs.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); M.animate(pill, { x: b.offsetLeft - 5, y: b.offsetTop - 5, width: b.offsetWidth }, now || reduce ? { duration: 0 } : spring); }
function renderPrices(dir = 1) {
  $('#plist').innerHTML = SERVICES.filter(s => s.cat === cur).map(s => `<div class="pr-row"><span class="ic">${ICON[s.k]}</span><div><b>${s.n}</b><p>${s.d}</p></div><span class="p">${tg(s.p)} <span>бастап</span></span><a target="_blank" rel="noopener" href="${wa(`Сәлеметсіз бе! «${s.n}» қызметіне жазылғым келеді.`)}" data-cursor="Жазылу">Жазылу</a></div>`).join('');
  if (!reduce) animate('#plist .pr-row', { opacity: [0, 1], x: [40 * dir, 0], filter: ['blur(6px)', 'blur(0px)'], duration: 600, delay: stagger(60), ease: 'out(4)' });
}
tabs.onclick = e => { const b = e.target.closest('button'); if (!b || b.dataset.k === cur) return; const d = CATS.indexOf(b.dataset.k) > CATS.indexOf(cur) ? 1 : -1; cur = b.dataset.k; movePill(); renderPrices(d); };
addEventListener('resize', () => movePill(true)); document.fonts.ready.then(() => movePill(true));

/* calculator */
const CALC = [['check', 1, 0], ['clean', 1, 0], ['fill', 1, 1], ['white', 1, 0], ['veneer', 1, 1], ['implant', 1, 1], ['braces', 1, 0], ['kids', 1, 1]];
const st = CALC.map(([k]) => ({ k, on: false, q: 1 }));
const S = k => SERVICES.find(s => s.k === k);
const CHK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12l4 4 10-10"/></svg>';
$('#cl').innerHTML = CALC.map(([k, , multi], i) => `<div class="ci" data-i="${i}"><button class="ck" data-t="${i}" aria-label="${S(k).n}" aria-pressed="false">${CHK}</button><div><b>${S(k).n}</b><span>${tg(S(k).p)}${multi ? ' · бір тіс' : ''}</span></div>${multi ? `<div class="qty"><button data-m="${i}" aria-label="Азайту">−</button><output>1</output><button data-p="${i}" aria-label="Көбейту">+</button></div>` : '<span></span>'}</div>`).join('');
let shown = 0, shownM = 0;
function calc() {
  const total = st.reduce((a, s) => a + (s.on ? S(s.k).p * s.q : 0), 0), n = st.filter(s => s.on).length;
  const o = { v: shown, m: shownM }; shown = total; shownM = total / 12;
  if (reduce) { $('#tot').textContent = tg(total); $('#mon').textContent = tg(total / 12) + ' / ай'; }
  else animate(o, { v: total, m: total / 12, duration: 700, ease: 'out(3)', onUpdate: () => { $('#tot').textContent = tg(o.v); $('#mon').textContent = tg(o.m) + ' / ай'; } });
  $('#cntS').textContent = n;
  const lines = st.filter(s => s.on).map(s => `• ${S(s.k).n}${s.q > 1 ? ' × ' + s.q : ''}`).join('\n');
  $('#calcSend').href = wa(`Сәлеметсіз бе! Сайттағы есеп бойынша жазылғым келеді:\n${lines || '• Тексеру'}\nАлдын ала құны: ${tg(total)}`);
}
$('#cl').onclick = e => {
  const t = e.target.closest('[data-t]'), m = e.target.closest('[data-m]'), p = e.target.closest('[data-p]');
  if (t) { const i = +t.dataset.t, s = st[i]; s.on = !s.on; t.setAttribute('aria-pressed', s.on); t.closest('.ci').classList.toggle('on', s.on); if (!reduce) M.animate(t, { scale: [.7, 1] }, { type: 'spring', stiffness: 500, damping: 12 }); }
  else if (m || p) { const i = +(m || p).dataset[m ? 'm' : 'p'], s = st[i]; s.q = Math.max(1, Math.min(16, s.q + (m ? -1 : 1))); const out = (m || p).parentNode.querySelector('output'); out.textContent = s.q; if (!reduce) M.animate(out, { y: [m ? -8 : 8, 0], opacity: [.3, 1] }, { duration: .25 }); }
  else return;
  calc(); if (!reduce) M.animate('#tot', { scale: [1.06, 1] }, { type: 'spring', stiffness: 400, damping: 12 });
};
calc();

/* booking wizard */
let step = 0; const B = { s: null, d: null, t: null };
$('#opts').innerHTML = SERVICES.map((s, i) => `<button class="opt" type="button" data-o="${i}"><span class="ic">${ICON[s.k]}</span><b>${s.n}</b></button>`).join('');
const DN = ['Жс', 'Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб'], MN = ['қаң', 'ақп', 'нау', 'сәу', 'мам', 'мау', 'шіл', 'там', 'қыр', 'қаз', 'қар', 'жел'];
const days = Array.from({ length: 10 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return d; });
$('#days').innerHTML = days.map((d, i) => `<button class="day" type="button" data-d="${i}" ${d.getDay() === 0 ? 'disabled' : ''}><small>${i === 0 ? 'Бүгін' : DN[d.getDay()]}</small><b>${d.getDate()}</b><small>${MN[d.getMonth()]}</small></button>`).join('');
const SL = ['9:00', '10:30', '12:00', '14:00', '15:30', '17:00', '18:30'];
function slotsFor(i) { const d = days[i]; return SL.filter(s => i > 0 || +s.split(':')[0] > new Date().getHours()); }
function renderSlots() { const L = B.d == null ? [] : slotsFor(B.d); $('#slots').innerHTML = B.d == null ? '<span style="color:var(--mu);font-size:14px">Алдымен күнді таңдаңыз</span>' : L.length ? L.map(s => `<button type="button" data-s="${s}" class="${B.t === s ? 'on' : ''}">${s}</button>`).join('') : '<span style="color:var(--mu);font-size:14px">Бүгін бос уақыт қалмады, басқа күнді таңдаңыз</span>'; if (!reduce) animate('#slots button', { opacity: [0, 1], y: [10, 0], duration: 400, delay: stagger(40), ease: 'out(3)' }); }
renderSlots();
$('#opts').onclick = e => { const o = e.target.closest('[data-o]'); if (!o) return; B.s = +o.dataset.o; $$('.opt').forEach(x => x.classList.toggle('on', x === o)); $('#em').textContent = ''; if (!reduce) M.animate(o, { scale: [.96, 1] }, { type: 'spring', stiffness: 500, damping: 14 }); };
$('#days').onclick = e => { const d = e.target.closest('[data-d]'); if (!d || d.disabled) return; B.d = +d.dataset.d; B.t = null; $$('.day').forEach(x => x.classList.toggle('on', x === d)); renderSlots(); $('#em').textContent = ''; };
$('#slots').onclick = e => { const s = e.target.closest('[data-s]'); if (!s) return; B.t = s.dataset.s; $$('#slots button').forEach(x => x.classList.toggle('on', x === s)); $('#em').textContent = ''; };
const dateTxt = () => { const d = days[B.d]; return `${d.getDate()} ${MN[d.getMonth()]}`; };
function check(el) { const f = el.closest('.f'), e = f.querySelector('.e'); let msg = '';
  if (el.id === 'nm' && el.value.trim().length < 2) msg = 'Атыңызды жазыңыз';
  if (el.id === 'ph' && el.value.replace(/\D/g, '').length < 11) msg = 'Нөмірді толық жазыңыз, мысалы +7 701 123 45 67';
  f.classList.toggle('err', !!msg); e.textContent = msg; return !msg; }
['nm', 'ph'].forEach(id => { const el = $('#' + id); el.addEventListener('blur', () => check(el)); el.addEventListener('input', () => el.closest('.f').classList.contains('err') && check(el)); });
function go(n) {
  const prev = $$('.pane')[step], next = $$('.pane')[n], dir = n > step ? 1 : -1; step = n;
  prev.classList.remove('on'); next.classList.add('on');
  if (!reduce) animate(next, { opacity: [0, 1], x: [40 * dir, 0], duration: 450, ease: 'out(3)' });
  animate('#pb', { width: `${(n + 1) / 3 * 100}%`, duration: reduce ? 0 : 600, ease: 'inOut(3)' });
  $$('#lbls span').forEach((s, i) => s.classList.toggle('on', i <= n));
  $('#back').style.visibility = n ? 'visible' : 'hidden'; $('#next').textContent = n === 2 ? 'WhatsApp-қа жіберу' : 'Келесі';
  if (n === 2) $('#sumTxt').innerHTML = `<b>${SERVICES[B.s].n}</b> · ${dateTxt()}, ${B.t}`;
}
$('#next').onclick = () => {
  const em = $('#em'); em.textContent = '';
  const shake = () => !reduce && M.animate('.wiz', { x: [0, -8, 8, -4, 4, 0] }, { duration: .4 });
  if (step === 0) { if (B.s == null) { em.textContent = 'Қызметті таңдаңыз'; shake(); return; } go(1); }
  else if (step === 1) { if (B.d == null || !B.t) { em.textContent = B.d == null ? 'Күнді таңдаңыз' : 'Уақытты таңдаңыз'; shake(); return; } go(2); }
  else { const ok = check($('#nm')) & check($('#ph')); if (!ok) { shake(); return; }
    open(wa(`Сәлеметсіз бе! Қабылдауға жазылғым келеді:\nҚызмет: ${SERVICES[B.s].n}\nКүні: ${dateTxt()}\nУақыты: ${B.t}\nАтым: ${$('#nm').value.trim()}\nТелефон: ${$('#ph').value.trim()}`), '_blank', 'noopener'); }
};
$('#back').onclick = () => go(Math.max(0, step - 1));

$('#faqL').innerHTML = FAQ.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('');
$$('.faq details').forEach(d => d.addEventListener('toggle', () => { if (d.open && !reduce) animate(d.querySelector('p'), { opacity: [0, 1], y: [-8, 0], duration: 400, ease: 'out(3)' }); }));
renderPrices(); tilt();
