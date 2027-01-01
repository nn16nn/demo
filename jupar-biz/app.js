import { animate, stagger, splitText } from './anime.esm.min.js';
import { intro, cursor, magnetic, progressBar, revealHeads, reveal, images, tilt, floaters, counters, fxCSS, reduce } from './fx.js';
import { BOUQUETS, CATS, ZONES, FREE_FROM, FAQ, ICON, LOGO, U, tg, wa } from './data.js';
const M = window.Motion, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
document.head.insertAdjacentHTML('beforeend', `<style>${fxCSS}.fx-prog{background:#ff2d78}</style>`); document.body.classList.add('fx-hide-cursor');
$('#lg').innerHTML = LOGO; $('#icb').outerHTML = ICON.bag; $('#dx').innerHTML = ICON.x;
$('#waTop').href = wa('Сәлеметсіз бе! Гүл тапсырыс бойынша сұрағым бар.');
$('#p1').src = U('photo-1579664872746-55e2a805d705', 700);
$('#p2').src = U('photo-1567696153798-9111f9cd3d0d', 700);
$('#p3').src = U('photo-1487070183336-b863922373d4', 1100);
$('.deco g').innerHTML = [0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="100" cy="48" rx="26" ry="44" transform="rotate(${a} 100 100)"/>`).join('');

/* live delivery slots for today */
const now = new Date(), H = now.getHours() + now.getMinutes() / 60;
const SL = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00', '20:30', '21:00'].slice(0, 9);
let firstOn = false;
$('#slots').innerHTML = SL.map(t => { const h = +t.split(':')[0] + +t.split(':')[1] / 60; const off = h < H + 1.5; let c = off ? 'off' : '';
  if (!off && !firstOn) { c = 'on'; firstOn = true; } return `<span class="${c}">${t}</span>`; }).join('');
if (!firstOn) $('.slots p').textContent = 'Бүгінге орын қалмады. Ертеңгі таңғы уақытқа жазылыңыз.';

/* cart state */
let cart = {}; try { cart = JSON.parse(localStorage.getItem('jupar-cart') || '{}'); } catch (e) {}
const save = () => { try { localStorage.setItem('jupar-cart', JSON.stringify(cart)); } catch (e) {} };
const byId = id => BOUQUETS.find(b => b.id === id);
const sub = () => Object.entries(cart).reduce((s, [id, q]) => s + (byId(id)?.p || 0) * q, 0);
const cnt = () => Object.values(cart).reduce((a, b) => a + b, 0);

/* catalog */
let cat = 'all', sort = 'pop';
$('#tabs').insertAdjacentHTML('beforeend', CATS.map(([k, n], i) => `<button class="tab" data-k="${k}" aria-pressed="${!i}">${n}</button>`).join(''));
const pill = (wrapSel, pillSel) => { const a = $(wrapSel + ' [aria-pressed=true]'), p = $(pillSel); if (!a) return;
  const o = { left: a.offsetLeft + 'px', width: a.offsetWidth + 'px' }; reduce ? Object.assign(p.style, o) : M.animate(p, o, { type: 'spring', stiffness: 380, damping: 32 }); };
function render(anim) {
  let L = BOUQUETS.filter(b => cat === 'all' || b.cat === cat);
  if (sort === 'lo') L = [...L].sort((a, b) => a.p - b.p); if (sort === 'hi') L = [...L].sort((a, b) => b.p - a.p);
  $('#grid').innerHTML = L.map(b => `<article class="bq" data-tilt><div class="ph">${b.tag ? `<span class="tag">${b.tag}</span>` : ''}<img src="${U(b.img, 560)}" alt="${b.n} букеті" loading="lazy"></div>
  <div class="bd"><b>${b.n}</b><p>${b.d}</p><div class="rw"><span class="pr">${tg(b.p)}</span><button class="add" data-id="${b.id}" aria-label="${b.n} себетке салу" data-cursor="Себетке">${ICON.plus}</button></div></div></article>`).join('');
  tilt('#grid [data-tilt]');
  if (anim && !reduce) animate('#grid .bq', { opacity: [0, 1], y: [40, 0], scale: [.95, 1], duration: 650, delay: stagger(50), ease: 'out(4)' });
}
render();
$('#tabs').addEventListener('click', e => { const t = e.target.closest('.tab'); if (!t) return; cat = t.dataset.k; $$('.tab').forEach(x => x.setAttribute('aria-pressed', x === t)); pill('#tabs', '#pill'); render(true); });
$('#sort').onchange = e => { sort = e.target.value; render(true); };
addEventListener('resize', () => { pill('#tabs', '#pill'); pill('#tog', '#tpill'); });
if (!reduce) { $$('#grid .bq').forEach(e => e.style.opacity = 0); M.inView('#grid', () => animate('#grid .bq', { opacity: [0, 1], y: [50, 0], duration: 800, delay: stagger(60), ease: 'out(4)' }), { amount: .1 }); }

const toast = t => { $('#tt').textContent = t; if (reduce) return;
  animate('#toast', { y: ['300%', '0%'], x: ['-50%', '-50%'], duration: 500, ease: 'outBack(1.6)' });
  clearTimeout(toast.h); toast.h = setTimeout(() => animate('#toast', { y: '300%', x: ['-50%', '-50%'], duration: 400, ease: 'in(3)' }), 1800); };
function badge(bump) { $('#cn').textContent = cnt() || ''; if (bump && !reduce) animate('#cartB', { scale: [1.3, 1], rotate: [-12, 0], duration: 600, ease: 'outElastic(1, .5)' }); }
badge();
$('#grid').addEventListener('click', e => { const b = e.target.closest('.add'); if (!b) return;
  cart[b.dataset.id] = (cart[b.dataset.id] || 0) + 1; save();
  if (reduce) { badge(); toast('Себетке қосылды'); return; }
  const r = b.getBoundingClientRect(), c = $('#cartB').getBoundingClientRect();
  const f = document.createElement('div'); f.className = 'fly'; f.innerHTML = ICON.heart; document.body.append(f);
  f.style.left = r.left + r.width / 2 - 13 + 'px'; f.style.top = r.top + r.height / 2 - 13 + 'px';
  const dx = c.left + c.width / 2 - r.left - r.width / 2, dy = c.top + c.height / 2 - r.top - r.height / 2;
  animate(f, { x: [0, dx], y: [0, dy - 80, dy], scale: [1, 1.4, .4], duration: 800, ease: 'inOut(3)', onComplete: () => { f.remove(); badge(true); } });
  animate(b, { rotate: [0, 180], duration: 500, ease: 'outBack(2)' }); toast(`«${byId(b.dataset.id).n}» себетке қосылды`); });

/* occasions -> filter catalog */
const OCC = [['Туған күн', 'Жарқын аралас букеттер', 'mix', '#ffd23f', ICON.gift], ['Махаббат', 'Қызыл және қызғылт раушан', 'rose', '#ffa3c8', ICON.heart], ['8 наурыз', 'Көктемгі қызғалдақтар', 'tulip', '#d6f5e6', ICON.leaf],
  ['Анаға', 'Жұмсақ пиондар', 'peony', '#efe4ff', ICON.heart], ['Кешірім', 'Қораптағы гүлдер', 'box', '#ffc9b3', ICON.gift]];
$('#occL').innerHTML = OCC.map(([n, d, k, c, ic]) => `<button class="oc" data-k="${k}" style="background:${c};text-align:left" data-cursor="Көру">${ic}<span><b>${n}</b><p>${d}</p></span></button>`).join('');
$('#occL').addEventListener('click', e => { const o = e.target.closest('.oc'); if (!o) return; const t = $(`.tab[data-k="${o.dataset.k}"]`); t.click();
  $('#cat').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); });

/* subscription */
const PL = [['Мини', 8900, ['5–7 маусымдық гүл', 'Шағын вазаға лайық', 'Кесте бойынша жеткізу']], ['Орта', 14900, ['11–15 гүл, аралас композиция', 'Күтім карточкасы', 'Жеткізу тегін'], 1], ['Үлкен', 22900, ['25+ гүл, мерекелік көлем', 'Ваза бірінші жеткізуде сыйға', 'Жеткізу тегін']]];
let freq = 1;
function plans(anim) {
  $('#plans').innerHTML = PL.map(([n, p, L, hot]) => { const per = freq === 1 ? 4 : 2; return `<div class="pl${hot ? ' hot' : ''}" data-tilt>${hot ? '<span class="bdg">Ең көп таңдалады</span>' : ''}<b>${n}</b>
  <span class="pp" data-v="${p * per}">${tg(p * per)} <small>/ ай</small></span><span style="opacity:.8;font-size:14.5px">${per} жеткізу · әрқайсысы ${tg(p)}</span>
  <ul>${L.map(x => `<li>${x}</li>`).join('')}</ul><a class="btn" data-mag target="_blank" rel="noopener" href="${wa(`Сәлеметсіз бе! «${n}» гүл жазылымы керек, ${freq === 1 ? 'апта сайын' : '2 аптада бір'}.`)}">Жазылу</a></div>`; }).join('');
  tilt('#plans [data-tilt]'); magnetic('#plans [data-mag]');
  if (anim && !reduce) $$('#plans .pp').forEach(el => { const to = +el.dataset.v, o = { v: to * (freq === 1 ? .5 : 2) }; animate(o, { v: to, duration: 700, ease: 'out(3)', onUpdate: () => el.firstChild.textContent = tg(o.v) + ' ' }); });
}
plans();
$('#tog').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; freq = +b.dataset.f; $$('#tog button').forEach(x => x.setAttribute('aria-pressed', x === b)); pill('#tog', '#tpill'); plans(true); });

/* corporate form */
const shake = el => !reduce && animate(el, { x: [0, -10, 10, -6, 6, 0], duration: 450, ease: 'inOut(2)' });
$('#cf').addEventListener('submit', e => { e.preventDefault(); const co = $('#fco'), ph = $('#fph'), m = $('#fmsg'); let bad = null;
  [co, ph, m].forEach(x => x.classList.remove('bad'));
  if (!co.value.trim()) bad = [co, 'Компания атауын жазыңыз'];
  else if (ph.value.replace(/\D/g, '').length < 10) bad = [ph, 'Телефон нөмірін толық жазыңыз, 10 саннан кем емес'];
  else if (!m.value.trim()) bad = [m, 'Не керек екенін қысқаша жазыңыз'];
  if (bad) { bad[0].classList.add('bad'); bad[0].focus(); $('#ferr').textContent = bad[1]; shake(bad[0]); return; }
  $('#ferr').textContent = '';
  window.open(wa(`Сәлеметсіз бе! Корпоративтік тапсырыс.\nКомпания: ${co.value.trim()}\nТелефон: ${ph.value.trim()}\n${m.value.trim()}`), '_blank', 'noopener'); });
$$('#cf .in').forEach(i => i.addEventListener('input', () => { i.classList.remove('bad'); $('#ferr').textContent = ''; }));

/* drawer + checkout wizard */
let step = 0, zone = 0, day = 0, time = null;
const dr = $('#dr'), scrim = $('#scrim');
function openDr() { step = 0; paint(); document.body.classList.add('lock'); scrim.classList.add('on'); dr.setAttribute('aria-hidden', 'false');
  reduce ? dr.style.transform = 'none' : animate(dr, { x: ['105%', '0%'], duration: 600, ease: 'out(4)' });
  if (!reduce) animate('#items .it', { opacity: [0, 1], x: [40, 0], duration: 500, delay: stagger(60, { start: 200 }), ease: 'out(3)' }); }
function closeDr() { document.body.classList.remove('lock'); scrim.classList.remove('on'); dr.setAttribute('aria-hidden', 'true');
  reduce ? dr.style.transform = 'translateX(105%)' : animate(dr, { x: '105%', duration: 450, ease: 'in(3)' }); }
$('#cartB').onclick = openDr; $('#dx').onclick = closeDr; scrim.onclick = closeDr;
addEventListener('keydown', e => { if (e.key === 'Escape' && scrim.classList.contains('on')) closeDr(); });

const MON = ['қаң', 'ақп', 'нау', 'сәу', 'мам', 'мау', 'шіл', 'там', 'қыр', 'қаз', 'қар', 'жел'];
const DAYS = Array.from({ length: 4 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return i === 0 ? 'Бүгін' : i === 1 ? 'Ертең' : `${d.getDate()} ${MON[d.getMonth()]}`; });
const TIMES = [['10–12', 12], ['12–14', 14], ['14–16', 16], ['16–18', 18], ['18–21', 21]];
function chips() {
  $('#zn').innerHTML = ZONES.map(([n, p], i) => `<button class="ch" data-i="${i}" aria-pressed="${i === zone}">${n} · ${tg(p)}</button>`).join('');
  $('#dy').innerHTML = DAYS.map((n, i) => `<button class="ch" data-i="${i}" aria-pressed="${i === day}">${n}</button>`).join('');
  $('#tm').innerHTML = TIMES.map(([n, end], i) => { const dis = day === 0 && end - 1.5 < H; if (dis && time === i) time = null; return `<button class="ch" data-i="${i}" aria-pressed="${i === time}"${dis ? ' disabled' : ''}>${n}</button>`; }).join('');
}
$('#zn').onclick = e => { const b = e.target.closest('.ch'); if (b) { zone = +b.dataset.i; chips(); totals(); } };
$('#dy').onclick = e => { const b = e.target.closest('.ch'); if (b) { day = +b.dataset.i; chips(); } };
$('#tm').onclick = e => { const b = e.target.closest('.ch'); if (b && !b.disabled) { time = +b.dataset.i; chips(); $('#derr').textContent = ''; } };
function fee() { return sub() >= FREE_FROM ? 0 : ZONES[zone][1]; }
function totals() {
  const s = sub(); $('#s1').textContent = tg(s);
  $('#s2').innerHTML = step === 0 ? 'келесі қадамда' : fee() ? tg(fee()) : '<span class="fr">тегін</span>';
  $('#s3').textContent = tg(s + (step ? fee() : 0));
  const left = Math.max(0, FREE_FROM - s); $('#fp').hidden = !s;
  $('#fpl').textContent = left ? tg(left) + ' қалды' : 'жеттіңіз, жеткізу тегін'; $('#fpb').style.transform = `scaleX(${Math.min(1, s / FREE_FROM)})`;
}
function items() {
  const E = Object.entries(cart).filter(([id, q]) => q > 0 && byId(id));
  $('#items').innerHTML = E.length ? E.map(([id, q]) => { const b = byId(id); return `<div class="it"><img src="${U(b.img, 160)}" alt=""><span><b>${b.n}</b><small>${tg(b.p)}</small></span>
  <span class="qty"><button class="qb" data-id="${id}" data-d="-1" aria-label="Азайту">${ICON.minus}</button><span class="qn">${q}</span><button class="qb" data-id="${id}" data-d="1" aria-label="Көбейту">${ICON.plus}</button></span></div>`; }).join('')
    : `<div class="empty">${ICON.bag}<p>Себет бос. Каталогтан букет таңдаңыз.</p></div>`;
  $('#nx').disabled = !E.length;
}
$('#items').onclick = e => { const b = e.target.closest('.qb'); if (!b) return; const id = b.dataset.id; cart[id] = Math.max(0, (cart[id] || 0) + +b.dataset.d); if (!cart[id]) delete cart[id]; save(); badge(); items(); totals(); };
const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
function summary() {
  const L = Object.entries(cart).map(([id, q]) => `${byId(id).n} × ${q}`);
  $('#sumL').innerHTML = [['Букеттер', L.join('<br>')], ['Аудан', ZONES[zone][0]], ['Күні, уақыты', `${DAYS[day]}, ${TIMES[time][0]}`], ['Мекенжай', $('#adr').value.trim()], ['Ашықхат', $('#note').value.trim() || 'жоқ']]
    .map(([a, b], i) => `<div><span>${a}</span><b style="text-align:right">${i ? esc(b) : b}</b></div>`).join('');
  const msg = `Сәлеметсіз бе! Сайттан тапсырыс:\n${L.join('\n')}\nАудан: ${ZONES[zone][0]}\nКүні: ${DAYS[day]}, ${TIMES[time][0]}\nМекенжай: ${$('#adr').value.trim()}\nАлушы: ${$('#rph').value.trim() || '—'}\nАшықхат: ${$('#note').value.trim() || 'жоқ'}\nБарлығы: ${tg(sub() + fee())}`;
  $('#go').href = wa(msg);
}
function paint() {
  $$('.pane').forEach(p => p.classList.toggle('on', +p.dataset.p === step));
  $$('#stepper span').forEach((s, i) => s.classList.toggle('on', i <= step));
  $('#dt').textContent = ['Себет', 'Жеткізу', 'Тексеру'][step];
  $('#bk').hidden = !step; $('#nx').hidden = step === 2; $('#go').hidden = step !== 2;
  $('#nx').textContent = step ? 'Жалғастыру' : 'Рәсімдеу';
  if (step === 0) items(); if (step === 1) chips(); if (step === 2) summary(); totals();
  if (!reduce) animate(`.pane[data-p="${step}"]`, { opacity: [0, 1], x: [30, 0], duration: 450, ease: 'out(3)' });
}
$('#nx').onclick = () => {
  if (step === 1) { const a = $('#adr'); a.classList.remove('bad');
    if (time === null) { $('#derr').textContent = 'Жеткізу уақытын таңдаңыз'; shake($('#tm')); return; }
    if (a.value.trim().length < 5) { a.classList.add('bad'); a.focus(); $('#derr').textContent = 'Мекенжайды толық жазыңыз'; shake(a); return; }
    $('#derr').textContent = ''; }
  step++; paint(); };
$('#bk').onclick = () => { step--; paint(); };
$('#adr').oninput = () => { $('#adr').classList.remove('bad'); $('#derr').textContent = ''; };

$('#faqL').innerHTML = FAQ.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('');

/* hero entrance */
const { chars } = splitText('#h1', { words: { wrap: 'clip', class: 'w' }, chars: true });
if (!reduce) { chars.forEach(c => c.style.transform = 'translateY(110%)'); $$('.hx p,.hx .cta,.tile,.slots,.fc').forEach(e => e.style.opacity = 0); }
intro($('#intro'), () => {
  pill('#tabs', '#pill'); pill('#tog', '#tpill');
  if (reduce) return;
  animate(chars, { y: ['110%', '0%'], rotate: [8, 0], duration: 1000, delay: stagger(14), ease: 'out(4)' });
  animate('.hx', { scale: [.92, 1], duration: 1200, ease: 'out(4)' });
  animate('.hx p, .hx .cta', { opacity: [0, 1], y: [18, 0], duration: 800, delay: stagger(120, { start: 450 }), ease: 'out(3)' });
  animate('.tile, .slots', { opacity: [0, 1], scale: [.85, 1], y: [40, 0], duration: 1000, delay: stagger(120, { start: 250 }), ease: 'out(4)' });
  animate('.fc', { opacity: [0, 1], y: [30, 0], duration: 800, delay: stagger(90, { start: 700 }), ease: 'out(3)' });
  animate('#slots span.on', { scale: [1, 1.08], duration: 900, alternate: true, loop: true, ease: 'inOut(2)', delay: 1600 });
});
cursor(); progressBar(); revealHeads(); reveal(); images(); floaters(); tilt('.tile[data-tilt]'); counters(); magnetic('[data-mag]');
