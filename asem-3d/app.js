import { initRing, METALS, STONES } from './ring.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = matchMedia('(max-width: 980px)').matches;
const fine = matchMedia('(pointer: fine)').matches;

/* ---------- i18n ---------- */
const T = { kk: {}, ru: {
  demo: 'Демо-сайт · бренд ÄSEM вымышленный · сайт сделал <a href="../uslugi/">Nurbol Dev</a>',
  n1: 'Конструктор', n2: 'Коллекции', n3: 'Мастерская', n4: 'Бутик', hb: 'Записаться',
  kick: 'Алматы · ювелирные изделия ручной работы',
  h1: 'Момент, который <em>сияет</em> вечно',
  lead: 'Соберите кольцо сами: выберите металл, камень и гравировку — результат сразу виден в 3D.',
  c1: 'Собрать кольцо', c2: 'Смотреть коллекции', a1: 'Сертификат на каждый камень', a2: 'Пожизненный уход', a3: 'Готово за 14 дней', cue: 'Листайте вниз',
  hint: 'Потяните, чтобы повернуть кольцо', ct: 'Соберите своё кольцо', cs: 'Каждое изменение сразу видно на 3D-модели.',
  g1: 'Металл', g2: 'Камень', g3: 'Вес камня', g4: 'Размер', g5: 'Гравировка (до 14 букв)',
  s1: 'Металл', s2: 'Камень', s3: 'Гравировка', tt: 'Итого', b1: 'Посмотреть в бутике', b2: 'Отправить в WhatsApp',
  nt: 'Цена ориентировочная. Точную стоимость мастер назовёт после подбора камня.',
  colh: 'Четыре <em>коллекции</em> — одна мастерская', cold: 'Откройте любое кольцо в 3D и поменяйте металл и камень.',
  crh: 'От эскиза до <em>кольца</em>', st1: 'Эскиз', sp1: 'По вашей идее мастер делает эскиз и 3D-модель.',
  st2: 'Литьё и обработка', sp2: 'Золото или платина отливаются вручную и полируются до зеркала.',
  st3: 'Закрепка камня', sp3: 'Проверяем камень под лупой и закрепляем в шестизубую крапану.',
  trh: 'Покупка <em>без сомнений</em>', t1: 'Камни с сертификатом', tp1: 'На каждый камень — документ с весом, чистотой и цветом.',
  t2: 'Пожизненный уход', tp2: 'Раз в год бесплатная чистка, полировка и проверка крапанов.',
  t3: 'Готово к подарку', tp3: 'Кожаная шкатулка, письмо от руки и бесплатная подгонка размера.',
  bqh: 'Запишитесь <em>в бутик</em>', bqd: 'Мастер лично покажет вам камни. Встреча длится 40 минут, кофе за нами.',
  d1: 'Адрес', dd1: 'Алматы, бутик ÄSEM', d2: 'Часы работы', dd2: 'Ежедневно 10:00–21:00', d3: 'Связь',
  f1: 'Ваше имя', f2: 'Телефон', f3: 'Дата', f4: 'Выбранное кольцо', f5: 'Записаться',
  f6: 'Спасибо! Это демо-сайт, заявка никуда не отправляется.', ft: 'демо, бренд вымышленный',
}};
$$('[data-t]').forEach(el => T.kk[el.dataset.t] = el.innerHTML);
const W = {
  kk: { metal: { gold: 'Сары алтын', white: 'Ақ алтын', rose: 'Қызғылт алтын', plat: 'Платина' },
        stone: { diamond: 'Гауһар', emerald: 'Зүмірет', sapphire: 'Сапфир', ruby: 'Лағыл' },
        none: 'жоқ', ct: 'ct', open: '3D-де ашу', from: 'бастап', sent: 'Демо: WhatsApp-қа жіберілетін мәтін көшірілді', eng: 'Мәңгі бірге', size: 'өлшем',
        cols: [['Сәуле', 'Сары алтын · гауһар 1.2 ct'], ['Көктем', 'Ақ алтын · зүмірет 1.0 ct'], ['Түнгі аспан', 'Платина · сапфир 1.5 ct'], ['Анар', 'Қызғылт алтын · лағыл 0.8 ct']] },
  ru: { metal: { gold: 'Жёлтое золото', white: 'Белое золото', rose: 'Розовое золото', plat: 'Платина' },
        stone: { diamond: 'Бриллиант', emerald: 'Изумруд', sapphire: 'Сапфир', ruby: 'Рубин' },
        none: 'нет', ct: 'ct', open: 'Открыть в 3D', from: 'от', sent: 'Демо: текст для WhatsApp скопирован', eng: 'Навсегда вместе', size: 'размер',
        cols: [['Сәуле', 'Жёлтое золото · бриллиант 1.2 ct'], ['Көктем', 'Белое золото · изумруд 1.0 ct'], ['Түнгі аспан', 'Платина · сапфир 1.5 ct'], ['Анар', 'Розовое золото · рубин 0.8 ct']] },
};
let lang = 'kk';
const PRESETS = [
  { metal: 'gold', stone: 'diamond', ct: 1.2, eng: '', ry: .7 },
  { metal: 'white', stone: 'emerald', ct: 1, eng: '', ry: .5 },
  { metal: 'plat', stone: 'sapphire', ct: 1.5, eng: '', ry: .9 },
  { metal: 'rose', stone: 'ruby', ct: .8, eng: '', ry: .6 },
];
const SWC = { gold: 'linear-gradient(135deg,#fbe3a2,#c99a3e)', white: 'linear-gradient(135deg,#ffffff,#b9bec6)', rose: 'linear-gradient(135deg,#ffd6c4,#d48a6c)', plat: 'linear-gradient(135deg,#eef0f2,#8f959c)',
  diamond: 'linear-gradient(135deg,#ffffff,#cfe3f5)', emerald: 'linear-gradient(135deg,#7be3b0,#0d7a48)', sapphire: 'linear-gradient(135deg,#9fb8ff,#1b3fae)', ruby: 'linear-gradient(135deg,#ff9fb2,#a3122f)' };
const fmt = n => new Intl.NumberFormat('ru-RU').format(Math.round(n / 1000) * 1000) + ' ₸';
const priceOf = s => METALS[s.metal].price + STONES[s.stone].price * s.ct + (s.eng ? 15000 : 0);

/* ---------- 3D ---------- */
let ring = null;
try { ring = initRing($('#c3d'), { mobile, reduced }); } catch (e) { console.warn('WebGL unavailable', e); $('#c3d').style.background = 'radial-gradient(circle at 60% 40%,#1a302b,#0b1513 70%)'; }
const state = { metal: 'gold', stone: 'diamond', ct: 1, size: 17, eng: '' };

/* ---------- configurator ---------- */
function swatches(box, kind) {
  box.innerHTML = '';
  for (const k of Object.keys(kind === 'metal' ? METALS : STONES)) {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k;
    b.innerHTML = `<i style="background:${SWC[k]}"></i><span>${W[lang][kind][k]}</span>`;
    b.setAttribute('aria-pressed', state[kind] === k); b.classList.toggle('on', state[kind] === k);
    b.onclick = () => { state[kind] = k; update(); };
    box.append(b);
  }
}
const sizesBox = $('#sizes');
for (let s = 15; s <= 21; s++) { const b = document.createElement('button'); b.type = 'button'; b.textContent = s; b.onclick = () => { state.size = s; update(); }; sizesBox.append(b); }
const rCt = $('#rCt'), eng = $('#eng');
rCt.oninput = () => { state.ct = +rCt.value; update(); };
eng.oninput = () => { state.eng = eng.value.trim().slice(0, 14); update(); };
let shown = 0;
function rollTo(v) {
  const el = $('#pTotal');
  if (reduced || !window.gsap) { el.textContent = fmt(v); shown = v; return; }
  const o = { v: shown }; gsap.to(o, { v, duration: .7, ease: 'power3.out', onUpdate: () => el.textContent = fmt(o.v) }); shown = v;
}
function update() {
  swatches($('#swMetal'), 'metal'); swatches($('#swStone'), 'stone');
  $$('#sizes button').forEach(b => b.classList.toggle('on', +b.textContent === state.size));
  rCt.value = state.ct; rCt.style.setProperty('--p', ((state.ct - .5) / 2.5 * 100) + '%');
  $('#vMetal').textContent = W[lang].metal[state.metal]; $('#vStone').textContent = W[lang].stone[state.stone];
  $('#vCt').textContent = state.ct.toFixed(1) + ' ct';
  $('#pMetal').textContent = fmt(METALS[state.metal].price);
  $('#pStone').textContent = fmt(STONES[state.stone].price * state.ct);
  $('#pEng').textContent = state.eng ? '15 000 ₸' : W[lang].none;
  rollTo(priceOf(state));
  ring?.set({ metal: state.metal, stone: state.stone, ct: state.ct, eng: state.eng });
  $('#fRing').value = `${W[lang].metal[state.metal]}, ${W[lang].stone[state.stone]} ${state.ct.toFixed(1)} ct, ${W[lang].size} ${state.size}${state.eng ? ', «' + state.eng + '»' : ''}`;
}
$('#bWa').onclick = () => {
  const txt = `ÄSEM: ${$('#fRing').value} — ${fmt(priceOf(state))}`;
  try { navigator.clipboard?.writeText(txt); } catch {}
  toast(W[lang].sent);
};

/* ---------- collection ---------- */
function cards() {
  const box = $('#cards'); box.innerHTML = '';
  PRESETS.forEach((p, i) => {
    const [n, m] = W[lang].cols[i];
    const a = document.createElement('article'); a.className = 'card rv';
    a.innerHTML = `<div class="im"><img alt="${n}" data-i="${i}" width="600" height="600"></div><div class="tx"><h3>${n}</h3><p class="m">${m}</p><div class="pr"><span>${W[lang].from} ${fmt(priceOf(p))}</span><button type="button">${W[lang].open}</button></div></div>`;
    a.querySelector('button').onclick = () => { Object.assign(state, { metal: p.metal, stone: p.stone, ct: p.ct }); update(); go('#conf'); };
    box.append(a);
  });
  if (thumbs.length) $$('#cards img').forEach(im => im.src = thumbs[im.dataset.i]);
  tilt(); reveal();
}
let thumbs = [];
function makeThumbs() {
  if (!ring) { thumbs = PRESETS.map(() => ''); return; }
  thumbs = PRESETS.map(p => ring.thumb(p, 640, 640));
  $$('#cards img').forEach(im => im.src = thumbs[im.dataset.i]);
}

/* ---------- language ---------- */
function setLang(l) {
  lang = l; document.documentElement.lang = l;
  $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === l));
  $$('[data-t]').forEach(el => { const v = T[l][el.dataset.t]; if (v != null) el.innerHTML = v; });
  eng.placeholder = W[l].eng;
  splitH1(); update(); cards();
}
$$('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));

/* ---------- h1 split ---------- */
function splitH1() {
  const h = $('h1');
  const walk = (node, out) => {
    for (const c of [...node.childNodes]) {
      if (c.nodeType === 3) c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) out.append(' '); else { const s = document.createElement('span'); s.className = 'w'; s.innerHTML = `<i>${t}</i>`; out.append(s); } });
      else { const e = c.cloneNode(false); out.append(e); walk(c, e); }
    }
  };
  const tmp = document.createElement('div'); walk(h, tmp); h.innerHTML = tmp.innerHTML;
}

/* ---------- scroll / views ---------- */
let lenis = null;
function go(sel) { const t = $(sel); if (!t) return; if (lenis) lenis.scrollTo(t, { offset: 0, duration: 1.4 }); else t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); }
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'); if (h.length > 1 && $(h)) { e.preventDefault(); go(h); } }));
if (!reduced && window.Lenis && !mobile) { lenis = new Lenis({ lerp: .09 }); const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }

const conf = $('#conf'), solid = $('.solid');
let view = '';
function onScroll() {
  const y = scrollY, vh = innerHeight;
  const cTop = conf.getBoundingClientRect().top, sTop = solid.getBoundingClientRect().top;
  const v = cTop < vh * .5 ? 'conf' : 'hero';
  if (v !== view) { view = v; ring?.view(v); }
  ring?.scroll(view === 'hero' ? Math.min(1, y / vh) : 0);
  ring?.pause(sTop < -10);
  $('#c3d').style.visibility = sTop < -10 ? 'hidden' : 'visible';
}
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);

/* ---------- reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
function reveal() { $$('.rv:not(.in)').forEach((el, i) => { el.style.transitionDelay = (el.closest('.col,.steps,.trust') ? ([...el.parentNode.children].indexOf(el) * .08) : 0) + 's'; io.observe(el); }); }

/* ---------- cursor / magnet / tilt ---------- */
const cur = $('#cur');
if (fine && !reduced) {
  let x = -50, y = -50, cx = x, cy = y;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; });
  (function loop() { cx += (x - cx) * .22; cy += (y - cy) * .22; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
  document.addEventListener('pointerover', e => cur.classList.toggle('big', !!e.target.closest('a,button,#c3d.grab,.card')));
  $$('.btn').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
    b.addEventListener('pointerleave', () => b.style.transform = '');
  });
} else cur.style.display = 'none';
function tilt() {
  if (!fine || reduced) return;
  $$('.card').forEach(c => {
    c.onpointermove = e => { const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(900px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg)`; };
    c.onpointerleave = () => c.style.transform = '';
  });
}

/* ---------- form / toast ---------- */
let tt;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); }
$('#form').addEventListener('submit', e => { e.preventDefault(); $('#ok').style.display = 'block'; e.target.querySelector('button').disabled = true; });
const d = $('input[type=date]'); if (d) { const t = new Date(); t.setDate(t.getDate() + 1); d.min = t.toISOString().slice(0, 10); }

/* ---------- intro ---------- */
splitH1(); update(); cards();
function intro() {
  const pre = $('#pre'), bar = $('#pre .l i');
  const done = () => {
    makeThumbs(); pre.classList.add('out'); ring?.view('hero'); view = ''; onScroll();
    if (reduced || !window.gsap) return;
    gsap.from('h1 .w>i', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .07, delay: .25 });
    gsap.from('.kick,.lead,.cta,.assure', { y: 24, opacity: 0, duration: 1, ease: 'power3.out', stagger: .1, delay: .55 });
    gsap.from('header', { y: -20, opacity: 0, duration: .9, delay: .3 });
  };
  if (reduced || !window.gsap) { bar.style.setProperty('--p', 1); setTimeout(done, 150); return; }
  const o = { p: 0 };
  document.fonts.ready.then(() => gsap.to(o, { p: 1, duration: 1.3, ease: 'power2.inOut', onUpdate: () => bar.style.setProperty('--p', o.p), onComplete: done }));
}
ring?.cine({ x: 0, y: 1.2, z: 14, tx: 0, ty: .4, rotX: .9 });
intro();
window.__asem = { ring, state, setLang, update };
