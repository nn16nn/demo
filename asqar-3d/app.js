import { initScene, FLOORS } from './scene.js';

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOB = () => innerWidth <= 900;
let L = 'kk';
const T = {
  kk: {}, ru: {
    demo: 'Демо-сайт · бренд ASQAR Residence вымышленный · сайт сделал <a href="../uslugi/">Nurbol Dev</a>',
    n1: 'Выбрать квартиру', n2: 'Планировки', n3: 'Ипотека', n4: 'Расположение',
    kick: 'Тараз · вид на Каратау · 2027', h1: 'Дом, который <span>видно издалека</span>',
    lead: 'Жилой комплекс на 18 этажей: двор без машин, из окон видно Каратау. Выбирайте этаж и квартиру прямо на 3D-модели дома.',
    c1: 'Выбрать квартиру →', c2: 'Рассчитать ипотеку', f1: 'этажей', f2: 'квартиры', f3: 'потолки', f4: 'сдача', cue: 'Листайте вниз',
    hint: 'Наведите на этаж · потяните, чтобы повернуть дом', pt: 'Выберите этаж', ps: 'Нажмите на любой этаж дома — свободные квартиры и цены появятся сразу.', fl: 'этаж',
    plh: 'Три планировки без лишних метров', pld: 'В каждой квартире — кухня с окном, гардеробная и широкий балкон. Потолки 3,2 метра.',
    ch: 'Узнайте платёж сразу', cd: 'Двигайте цену квартиры, первый взнос и срок.', k1: 'Цена квартиры', k2: 'Первоначальный взнос', k3: 'Срок', k4: 'Ставка годовых',
    o1: 'Ежемесячный платёж', o2: 'Первый взнос', o3: 'Сумма кредита', o4: 'Переплата', o5: 'Получить одобрение', o6: 'Расчёт примерный. Точные условия определяет банк.',
    lh: 'В городе, но тихо', bh: 'График строительства', fh: 'Бронь квартиры на 3 дня бесплатно', fd: 'Менеджер перезвонит за 15 минут и пришлёт планировки в WhatsApp.',
    i1: 'Имя', i2: 'Телефон', i3: 'Квартира', i4: 'Забронировать', i5: 'Спасибо! Это демо-сайт, заявка никуда не отправляется.', ft: 'демо, бренд вымышленный', m1: 'Школа', m2: 'Парк', m3: 'Детсад', mb: 'Забронировать эту квартиру'
  }
};
const W = {
  kk: { room: n => n + ' бөлмелі', free: n => `${n} пәтер бос`, none: 'Бұл қабатта бос пәтер қалмады — көрші қабатты қараңыз.', sold: 'Сатылды', avail: 'Бос', m2: 'м²', from: 'бастап', yrs: 'жыл', mo: '₸/ай', area: 'Аумағы', price: 'Бағасы', floor: 'Қабат', side: 'Терезелер', per: 'м² бағасы', sides: ['Қаратауға', 'Ауламен', 'Қалаға'],
    near: [['№ 12 мектеп', '4 мин жаяу'], ['«Балапан» бала-бақшасы', '3 мин'], ['Талас өзенінің жағалауы', '7 мин'], ['Қалалық саябақ', '10 мин'], ['Әуежай', '15 мин көлікпен']],
    prog: [['I тоқсан 2026', 'Іргетас'], ['III тоқсан 2026', 'Қаңқа, 1–9 қабат'], ['II тоқсан 2027', 'Қаңқа, 10–18 қабат'], ['IV тоқсан 2027', 'Тапсыру']],
    lay: ['Студия-1', 'Отбасылық-2', 'Панорама-3'] },
  ru: { room: n => n + '-комнатная', free: n => `свободно ${n} кв.`, none: 'На этом этаже свободных квартир нет — посмотрите соседний.', sold: 'Продано', avail: 'Свободна', m2: 'м²', from: 'от', yrs: 'лет', mo: '₸/мес', area: 'Площадь', price: 'Цена', floor: 'Этаж', side: 'Окна', per: 'Цена за м²', sides: ['на Каратау', 'во двор', 'на город'],
    near: [['Школа № 12', '4 мин пешком'], ['Детсад «Балапан»', '3 мин'], ['Набережная Таласа', '7 мин'], ['Городской парк', '10 мин'], ['Аэропорт', '15 мин на машине']],
    prog: [['I квартал 2026', 'Фундамент'], ['III квартал 2026', 'Каркас, 1–9 этажи'], ['II квартал 2027', 'Каркас, 10–18 этажи'], ['IV квартал 2027', 'Сдача']],
    lay: ['Студия-1', 'Семейная-2', 'Панорама-3'] }
};
const kkCache = {};
document.querySelectorAll('[data-t]').forEach(el => kkCache[el.dataset.t] = el.innerHTML);
T.kk = kkCache;
const w = () => W[L];
const fmt = n => Math.round(n).toLocaleString('ru-RU').replace(/,/g, ' ');

/* ---------- data ---------- */
const TYPES = [
  { r: 1, a: 42.6, key: 0 }, { r: 2, a: 64.1, key: 1 }, { r: 3, a: 88.4, key: 2 }
];
const BASE = 480000; // ₸ per m², demo
function flatsOf(f) {
  let s = f * 9301 + 49297; const rnd = () => (s = (s * 233280 + 49297) % 2147483647) / 2147483647;
  const list = [];
  const layout = [1, 2, 0, 1, 2, 0].slice(0, f % 3 === 0 ? 5 : 6);
  layout.forEach((t, i) => {
    const T0 = TYPES[t]; const per = BASE + (f - 2) * 6500 + (i === 0 ? 15000 : 0);
    const sold = rnd() < (f < 6 ? .62 : f > 14 ? .3 : .45);
    list.push({ id: `${f}-${i + 1}`, no: (f - 1) * 6 + i + 1, ...T0, per, price: Math.round(T0.a * per / 10000) * 10000, sold, side: i % 3 });
  });
  return list;
}

/* ---------- plan SVG ---------- */
function plan(r, big) {
  const st = 'fill="none" stroke="#e9e2d6" stroke-width="2.2"';
  const lab = (x, y, t) => `<text x="${x}" y="${y}" fill="#9aa3b2" font-family="G" font-size="11" text-anchor="middle">${t}</text>`;
  const kk = L === 'kk';
  const n = { k: kk ? 'Ас үй' : 'Кухня', l: kk ? 'Қонақ бөлме' : 'Гостиная', b: kk ? 'Жатын' : 'Спальня', c: kk ? 'Балалар' : 'Детская', w: kk ? 'Жуыну' : 'С/у', h: kk ? 'Дәліз' : 'Холл', bl: kk ? 'Балкон' : 'Балкон', g: kk ? 'Киім' : 'Гардероб' };
  let body = '';
  if (r === 1) body = `<rect x="20" y="20" width="260" height="170" ${st}/><line x1="150" y1="20" x2="150" y2="110" ${st}/><line x1="20" y1="110" x2="110" y2="110" ${st}/><line x1="110" y1="110" x2="110" y2="190" ${st}/>
    <rect x="20" y="190" width="260" height="22" fill="#f2b45a22" stroke="#f2b45a" stroke-width="1.5"/>${lab(85, 70, n.k)}${lab(215, 110, n.l)}${lab(65, 155, n.w)}${lab(195, 165, n.h)}${lab(150, 205, n.bl)}`;
  if (r === 2) body = `<rect x="20" y="20" width="260" height="170" ${st}/><line x1="120" y1="20" x2="120" y2="120" ${st}/><line x1="200" y1="20" x2="200" y2="120" ${st}/><line x1="20" y1="120" x2="280" y2="120" ${st}/><line x1="90" y1="120" x2="90" y2="190" ${st}/>
    <rect x="20" y="190" width="180" height="22" fill="#f2b45a22" stroke="#f2b45a" stroke-width="1.5"/>${lab(70, 72, n.l)}${lab(160, 72, n.b)}${lab(240, 72, n.k)}${lab(55, 158, n.w)}${lab(185, 158, n.h)}${lab(110, 205, n.bl)}`;
  if (r === 3) body = `<rect x="20" y="20" width="260" height="170" ${st}/><line x1="100" y1="20" x2="100" y2="110" ${st}/><line x1="190" y1="20" x2="190" y2="110" ${st}/><line x1="20" y1="110" x2="280" y2="110" ${st}/><line x1="80" y1="110" x2="80" y2="190" ${st}/><line x1="200" y1="110" x2="200" y2="190" ${st}/><line x1="140" y1="110" x2="140" y2="150" ${st}/>
    <rect x="20" y="190" width="260" height="22" fill="#f2b45a22" stroke="#f2b45a" stroke-width="1.5"/>${lab(60, 68, n.b)}${lab(145, 68, n.c)}${lab(235, 68, n.l)}${lab(50, 155, n.w)}${lab(110, 135, n.g)}${lab(140, 175, n.h)}${lab(240, 155, n.k)}${lab(150, 205, n.bl)}`;
  return `<svg viewBox="0 0 300 225" role="img" aria-label="${w().room(r)}">${body}</svg>`;
}

/* ---------- picker ---------- */
let floor = 7, sel = null;
const $ = id => document.getElementById(id);
function renderFloor(f) {
  floor = f; $('fNum').textContent = f;
  const fl = flatsOf(f), free = fl.filter(x => !x.sold);
  $('fFree').textContent = w().free(free.length);
  $('flats').innerHTML = free.length ? fl.map(x => `<button class="flat${x.sold ? ' sold' : ''}" data-id="${x.id}">
      <span class="rm">${x.r}</span><span class="m"><b>${x.a} ${w().m2}</b>№ ${x.no} · ${w().sides[x.side]}</span>
      <span class="p">${x.sold ? `<span class="tag no">${w().sold}</span>` : fmt(x.price) + ' ₸'}<small>${x.sold ? '' : fmt(x.per) + ' ₸/' + w().m2}</small></span></button>`).join('')
    : `<p class="empty">${w().none}</p>`;
  $('flats').querySelectorAll('.flat:not(.sold)').forEach(b => b.onclick = () => openFlat(fl.find(x => x.id === b.dataset.id)));
  scene && scene.select(f);
}
$('fUp').onclick = () => renderFloor(Math.min(FLOORS + 1, floor + 1));
$('fDown').onclick = () => renderFloor(Math.max(2, floor - 1));

/* ---------- modal ---------- */
const modal = $('modal'); let lastFocus = null;
function openFlat(x) {
  sel = x; lastFocus = document.activeElement;
  $('mPlan').innerHTML = plan(x.r, true);
  $('mT').textContent = `${w().room(x.r)}, № ${x.no}`;
  $('mS').textContent = `${w().floor} ${x.id.split('-')[0]} · ${w().avail}`;
  $('mD').innerHTML = `<dt>${w().area}</dt><dd>${x.a} ${w().m2}</dd><dt>${w().per}</dt><dd>${fmt(x.per)} ₸</dd><dt>${w().side}</dt><dd>${w().sides[x.side]}</dd><dt>${w().price}</dt><dd style="color:var(--amber);font-size:18px">${fmt(x.price)} ₸</dd>`;
  modal.classList.add('on'); $('mx').focus();
  if (window.gsap && !RM) gsap.fromTo('#modal .box', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .45, ease: 'power3.out' });
}
function closeModal() { modal.classList.remove('on'); lastFocus && lastFocus.focus(); }
$('mx').onclick = closeModal; modal.onclick = e => { if (e.target === modal) closeModal(); };
addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('on')) closeModal(); });
$('mB').onclick = () => { closeModal(); if (sel) { fillSel(); $('selFlat').value = sel.id; } };

/* ---------- static blocks ---------- */
function renderStatic() {
  $('lay').innerHTML = TYPES.map((t, i) => `<article class="rv in">${plan(t.r)}<h3>${w().lay[i]}</h3>
    <div class="row"><span>${w().area}</span><b>${t.a} ${w().m2}</b></div><div class="row"><span>${w().price}</span><b>${w().from} ${fmt(Math.round(t.a * BASE / 100000) * 100000)} ₸</b></div></article>`).join('');
  $('near').innerHTML = w().near.map(([a, b]) => `<li>${a}<span>${b}</span></li>`).join('');
  $('prog').innerHTML = w().prog.map(([a, b], i) => `<div class="${i < 2 ? 'done' : i === 2 ? 'now' : ''}"><b>${a}</b><span>${b}</span></div>`).join('');
  fillSel();
}
function fillSel() {
  const opts = [];
  for (let f = 2; f <= FLOORS + 1; f++) flatsOf(f).filter(x => !x.sold).slice(0, 2).forEach(x => opts.push(`<option value="${x.id}">${w().floor} ${f} · ${w().room(x.r)} · ${x.a} ${w().m2}</option>`));
  $('selFlat').innerHTML = opts.join('');
}

/* ---------- calc ---------- */
const R = { p: $('rPrice'), d: $('rDown'), t: $('rTerm'), r: $('rRate') };
function calc() {
  const P = +R.p.value, dp = +R.d.value / 100, n = +R.t.value * 12, i = +R.r.value / 100 / 12;
  const loan = P * (1 - dp), pay = loan * i / (1 - Math.pow(1 + i, -n));
  $('vPrice').textContent = fmt(P) + ' ₸'; $('vDown').textContent = R.d.value + '%'; $('vTerm').textContent = R.t.value + ' ' + w().yrs; $('vRate').textContent = R.r.value + '%';
  $('oPay').textContent = fmt(pay) + ' ₸'; $('oDown').textContent = fmt(P * dp) + ' ₸'; $('oLoan').textContent = fmt(loan) + ' ₸'; $('oOver').textContent = fmt(pay * n - loan) + ' ₸';
  Object.values(R).forEach(el => el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min) * 100) + '%'));
}
Object.values(R).forEach(el => el.addEventListener('input', calc));

/* ---------- form ---------- */
$('form').onsubmit = e => { e.preventDefault(); $('ok').style.display = 'block'; e.target.querySelector('button').disabled = true; };

/* ---------- language ---------- */
function setLang(l) {
  L = l; document.documentElement.lang = l === 'kk' ? 'kk' : 'ru';
  document.querySelectorAll('[data-t]').forEach(el => { const v = T[l][el.dataset.t]; if (v != null) el.innerHTML = v; });
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === l));
  renderStatic(); renderFloor(floor); calc();
}
document.querySelectorAll('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));

/* ---------- reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

/* ---------- 3D ---------- */
let scene = null;
try {
  scene = initScene($('c3d'), { reduced: RM, mobile: MOB(), onHover: f => { if (f) { $('fNum').textContent = f; } else $('fNum').textContent = floor; }, onPick: f => renderFloor(f) });
} catch (err) { console.warn('3D unavailable', err); $('c3d').style.display = 'none'; document.body.style.background = 'radial-gradient(ellipse at 70% 40%,#2a3550,#0d1420 60%)'; }
if (scene) {
  scene.view('hero');
  const pickEl = $('pick');
  new IntersectionObserver(es => es.forEach(e => scene.view(e.isIntersecting && e.intersectionRatio > .35 ? 'pick' : 'hero')), { threshold: [0, .35, .6] }).observe(pickEl);
  // fade canvas once solid sections cover it (saves GPU)
  const solid = document.querySelector('.solid');
  new IntersectionObserver(es => es.forEach(e => { $('c3d').style.visibility = e.boundingClientRect.top <= 0 ? 'hidden' : 'visible'; }), { threshold: [0, 1] }).observe(solid);
  addEventListener('scroll', () => { const t = solid.getBoundingClientRect().top; $('c3d').style.visibility = t < -innerHeight * .1 ? 'hidden' : 'visible'; }, { passive: true });
}
if (window.gsap && !RM) {
  gsap.from('.hero .kick, .hero h1, .hero .lead, .hero .cta, .hero .facts', { y: 30, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', delay: .2 });
}
renderStatic(); renderFloor(7); calc();
window.__asq = { scene, renderFloor, setLang };
