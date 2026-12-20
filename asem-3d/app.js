import { initRing, METALS, STONES, TYPES, priceOf } from './ring.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = matchMedia('(max-width: 980px)').matches;
const fine = matchMedia('(pointer: fine)').matches;

/* ---------- i18n ---------- */
const T = { kk: {}, ru: {
  demo: 'Демо-сайт · бренд ÄSEM вымышленный · сайт сделал <a href="../uslugi/">Nurbol Dev</a>',
  n1: 'Конструктор', n2: 'Коллекции', n5: 'Набор', n3: 'Мастерская', n4: 'Бутик', hb: 'Записаться',
  kick: 'Алматы · ювелирные изделия ручной работы',
  h1: 'Момент, который <em>сияет</em> вечно',
  lead: 'Соберите кольцо, серьги, колье или браслет сами: выберите металл, камень и вес — результат сразу виден в 3D.',
  c1: 'Собрать украшение', c2: 'Смотреть коллекции', a1: 'Сертификат на каждый камень', a2: 'Пожизненный уход', a3: 'Готово за 14 дней', cue: 'Листайте вниз',
  hint: 'Потяните, чтобы повернуть', ct: 'Соберите своё украшение', cs: 'Каждое изменение сразу видно на 3D-модели.',
  g0: 'Изделие', g1: 'Металл', g2: 'Камень', g3: 'Общий вес камней', g4: 'Размер', g5: 'Гравировка (до 14 букв)',
  s0: 'Изделие', s1: 'Металл', s2: 'Камни', s3: 'Гравировка', s4: 'Подарочная шкатулка', s4v: 'бесплатно', tt: 'Итого', b1: 'Посмотреть в бутике', b2: 'Отправить в WhatsApp',
  nt: 'Цена ориентировочная. Точную стоимость мастер назовёт после подбора камней.',
  colh: 'Четыре <em>коллекции</em> — одна мастерская', cold: 'Откройте любое изделие в 3D и поменяйте металл и камень.',
  seth: 'В одной шкатулке — <em>весь набор</em>', setd: 'Кольцо, серьги и колье из одного металла и с одним камнем. Кладём в бархатную шкатулку и добавляем письмо от руки.',
  sl1: 'Три изделия в одном стиле', sl2: 'Скидка 12% на набор', sl3: 'Бархатная шкатулка и сертификаты', setb: 'Открыть набор в 3D',
  crh: 'От эскиза до <em>украшения</em>', st1: 'Эскиз', sp1: 'По вашей идее мастер делает эскиз и 3D-модель.',
  st2: 'Литьё и обработка', sp2: 'Золото или платина отливаются вручную и полируются до зеркала.',
  st3: 'Закрепка камня', sp3: 'Проверяем каждый камень под лупой и закрепляем в крапаны.',
  trh: 'Покупка <em>без сомнений</em>', t1: 'Камни с сертификатом', tp1: 'На каждый камень — документ с весом, чистотой и цветом.',
  t2: 'Пожизненный уход', tp2: 'Раз в год бесплатная чистка, полировка и проверка крапанов.',
  t3: 'Готово к подарку', tp3: 'Бархатная шкатулка, письмо от руки и бесплатная подгонка размера.',
  bqh: 'Запишитесь <em>в бутик</em>', bqd: 'Мастер лично покажет вам камни. Встреча длится 40 минут, кофе за нами.',
  d1: 'Адрес', dd1: 'Алматы, бутик ÄSEM', d2: 'Часы работы', dd2: 'Ежедневно 10:00–21:00', d3: 'Связь',
  f1: 'Ваше имя', f2: 'Телефон', f3: 'Дата', f4: 'Выбранное украшение', f5: 'Записаться',
  f6: 'Спасибо! Это демо-сайт, заявка никуда не отправляется.', ft: 'демо, бренд вымышленный',
}};
$$('[data-t]').forEach(el => T.kk[el.dataset.t] = el.innerHTML);
const W = {
  kk: { type: { ring: 'Сақина', earrings: 'Сырға', pendant: 'Алқа', bracelet: 'Білезік', set: 'Жинақ' },
        typeLong: { ring: 'Сақина', earrings: 'Сырға (жұп)', pendant: 'Алқа', bracelet: 'Білезік', set: 'Жинақ қорабы' },
        metal: { gold: 'Сары алтын', white: 'Ақ алтын', rose: 'Қызғылт алтын', plat: 'Платина' },
        stone: { diamond: 'Гауһар', emerald: 'Зүмірет', sapphire: 'Сапфир', ruby: 'Лағыл' },
        none: 'жоқ', open: '3D-де ашу', from: 'бастап', sent: 'Демо: WhatsApp-қа жіберілетін мәтін көшірілді', eng: 'Мәңгі бірге', size: 'өлшем', cm: 'см', setSize: 'сақина өлшемі',
        cols: [['Сәуле', 'Сақина · сары алтын · гауһар 1.2 ct'], ['Көктем', 'Сырға · ақ алтын · зүмірет 1.6 ct'], ['Түнгі аспан', 'Алқа · платина · сапфир 1.5 ct'], ['Анар', 'Білезік · қызғылт алтын · лағыл 2.0 ct']] },
  ru: { type: { ring: 'Кольцо', earrings: 'Серьги', pendant: 'Колье', bracelet: 'Браслет', set: 'Набор' },
        typeLong: { ring: 'Кольцо', earrings: 'Серьги (пара)', pendant: 'Колье', bracelet: 'Браслет', set: 'Набор в шкатулке' },
        metal: { gold: 'Жёлтое золото', white: 'Белое золото', rose: 'Розовое золото', plat: 'Платина' },
        stone: { diamond: 'Бриллиант', emerald: 'Изумруд', sapphire: 'Сапфир', ruby: 'Рубин' },
        none: 'нет', open: 'Открыть в 3D', from: 'от', sent: 'Демо: текст для WhatsApp скопирован', eng: 'Навсегда вместе', size: 'размер', cm: 'см', setSize: 'размер кольца',
        cols: [['Сәуле', 'Кольцо · жёлтое золото · бриллиант 1.2 ct'], ['Көктем', 'Серьги · белое золото · изумруд 1.6 ct'], ['Түнгі аспан', 'Колье · платина · сапфир 1.5 ct'], ['Анар', 'Браслет · розовое золото · рубин 2.0 ct']] },
};
let lang = 'kk';
const PRESETS = [
  { type: 'ring', metal: 'gold', stone: 'diamond', ct: 1.2, eng: '', ry: .7 },
  { type: 'earrings', metal: 'white', stone: 'emerald', ct: 1.6, eng: '', ry: 0 },
  { type: 'pendant', metal: 'plat', stone: 'sapphire', ct: 1.5, eng: '', ry: 0 },
  { type: 'bracelet', metal: 'rose', stone: 'ruby', ct: 2, eng: '', ry: .3 },
];
const SET_PRESET = { type: 'set', metal: 'gold', stone: 'diamond', ct: 1.5, eng: '', ry: -.25 };
const SWC = { gold: 'linear-gradient(135deg,#fbe3a2,#c99a3e)', white: 'linear-gradient(135deg,#ffffff,#b9bec6)', rose: 'linear-gradient(135deg,#ffd6c4,#d48a6c)', plat: 'linear-gradient(135deg,#eef0f2,#8f959c)',
  diamond: 'linear-gradient(135deg,#ffffff,#cfe3f5)', emerald: 'linear-gradient(135deg,#7be3b0,#0d7a48)', sapphire: 'linear-gradient(135deg,#9fb8ff,#1b3fae)', ruby: 'linear-gradient(135deg,#ff9fb2,#a3122f)' };
const ICON = {
  ring: '<circle cx="12" cy="15" r="6"/><path d="M9.5 6.5 12 3l2.5 3.5L12 9z"/>',
  earrings: '<path d="M7 3c-2 0-2 3 0 3M17 3c2 0 2 3 0 3M7 6v4M17 6v4"/><path d="M7 10l-2.2 3.2L7 17l2.2-3.8zM17 10l-2.2 3.2L17 17l2.2-3.8z"/>',
  pendant: '<path d="M4 3c1 6 4.5 9 8 9s7-3 8-9"/><circle cx="12" cy="16.5" r="3.6"/><path d="M12 12v1"/>',
  bracelet: '<ellipse cx="12" cy="13" rx="8.5" ry="4.5"/><path d="M5 10.5v1M8 9v1M12 8.5v1M16 9v1M19 10.5v1"/>',
  set: '<path d="M3 11h18v8H3zM4 11 6.5 5h11L20 11"/><circle cx="9" cy="14.5" r="1.6"/><path d="M14 13.5l1.5 2 1.5-2"/>',
};
const fmt = n => new Intl.NumberFormat('ru-RU').format(Math.round(n / 1000) * 1000) + ' ₸';

/* ---------- 3D ---------- */
let ring = null;
try { ring = initRing($('#c3d'), { mobile, reduced }); } catch (e) { console.warn('WebGL unavailable', e); $('#c3d').style.background = 'radial-gradient(circle at 60% 40%,#1a302b,#0b1513 70%)'; }
const state = { type: 'ring', metal: 'gold', stone: 'diamond', ct: 1, size: 17, bsize: 17, eng: '' };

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
function typeChips() {
  const box = $('#swType'); box.innerHTML = '';
  for (const k of Object.keys(TYPES)) {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.k = k; b.setAttribute('role', 'tab');
    b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg><span>${W[lang].type[k]}</span>`;
    b.classList.toggle('on', state.type === k); b.setAttribute('aria-selected', state.type === k);
    b.onclick = () => { state.type = k; update(); };
    box.append(b);
  }
}
function sizes() {
  const box = $('#sizes'), rng = TYPES[state.type].size, key = state.type === 'bracelet' ? 'bsize' : 'size';
  $('#gSize').classList.toggle('off', !rng); box.innerHTML = ''; if (!rng) return;
  if (state[key] < rng[0] || state[key] > rng[1]) state[key] = Math.round((rng[0] + rng[1]) / 2);
  for (let s = rng[0]; s <= rng[1]; s++) { const b = document.createElement('button'); b.type = 'button'; b.textContent = s; b.classList.toggle('on', state[key] === s); b.onclick = () => { state[key] = s; update(); }; box.append(b); }
  $('#vSize').textContent = state.type === 'bracelet' ? `${state.bsize} ${W[lang].cm}` : state.type === 'set' ? W[lang].setSize : '';
}
const rCt = $('#rCt'), eng = $('#eng');
rCt.oninput = () => { state.ct = +rCt.value; update(); };
eng.oninput = () => { state.eng = eng.value.trim().slice(0, 14); update(); };
let shown = 0;
function rollTo(v) {
  const el = $('#pTotal');
  if (reduced || !window.gsap) { el.textContent = fmt(v); shown = v; return; }
  const o = { v: shown }; gsap.to(o, { v, duration: .7, ease: 'power3.out', onUpdate: () => el.textContent = fmt(o.v) }); shown = v;
}
function summary() {
  const w = W[lang], t = state.type;
  let s = `${w.typeLong[t]}: ${w.metal[state.metal]}, ${w.stone[state.stone]} ${state.ct.toFixed(1)} ct`;
  if (t === 'bracelet') s += `, ${state.bsize} ${w.cm}`; else if (TYPES[t].size) s += `, ${w.size} ${state.size}`;
  if (TYPES[t].eng && state.eng) s += `, «${state.eng}»`;
  return s;
}
function update() {
  const T0 = TYPES[state.type], w = W[lang];
  typeChips(); swatches($('#swMetal'), 'metal'); swatches($('#swStone'), 'stone'); sizes();
  $('#gEng').classList.toggle('off', !T0.eng); $('#tEng').style.display = $('#pEng').style.display = T0.eng ? '' : 'none';
  rCt.value = state.ct; rCt.style.setProperty('--p', ((state.ct - .5) / 2.5 * 100) + '%');
  $('#vType').textContent = w.typeLong[state.type];
  $('#vMetal').textContent = w.metal[state.metal]; $('#vStone').textContent = w.stone[state.stone];
  $('#vCt').textContent = state.ct.toFixed(1) + ' ct';
  const total = priceOf(state), disc = T0.disc || 1;
  $('#pType').textContent = w.typeLong[state.type];
  $('#pMetal').textContent = fmt(METALS[state.metal].price * T0.m * disc + T0.x * disc);
  $('#pStone').textContent = fmt(STONES[state.stone].price * state.ct * T0.s * disc);
  $('#pEng').textContent = state.eng ? '15 000 ₸' : w.none;
  rollTo(total);
  ring?.set({ type: state.type, metal: state.metal, stone: state.stone, ct: state.ct, eng: state.eng });
  $('#fRing').value = summary();
}
$('#bWa').onclick = () => {
  const txt = `ÄSEM — ${summary()} — ${fmt(priceOf(state))}`;
  try { navigator.clipboard?.writeText(txt); } catch {}
  toast(W[lang].sent);
};

/* ---------- collection + set ---------- */
let thumbs = [], setThumb = '';
function cards() {
  const box = $('#cards'); box.innerHTML = '';
  PRESETS.forEach((p, i) => {
    const [n, m] = W[lang].cols[i];
    const a = document.createElement('article'); a.className = 'card rv';
    a.innerHTML = `<div class="im"><img alt="${n}" data-i="${i}" width="600" height="600"></div><div class="tx"><h3>${n}</h3><p class="m">${m}</p><div class="pr"><span>${W[lang].from} ${fmt(priceOf(p))}</span><button type="button">${W[lang].open}</button></div></div>`;
    a.querySelector('button').onclick = () => openPreset(p);
    box.append(a);
  });
  if (thumbs.length) $$('#cards img').forEach(im => im.src = thumbs[im.dataset.i]);
  $('#setPrice').textContent = `${W[lang].from} ${fmt(priceOf(SET_PRESET))}`;
  tilt(); reveal();
}
function openPreset(p) { Object.assign(state, { type: p.type, metal: p.metal, stone: p.stone, ct: p.ct }); update(); go('#conf'); }
$('#bSet').onclick = () => openPreset(SET_PRESET);
function makeThumbs() {
  if (!ring) return;
  thumbs = PRESETS.map(p => ring.thumb(p, 640, 640));
  $$('#cards img').forEach(im => im.src = thumbs[im.dataset.i]);
  setThumb = ring.thumb(SET_PRESET, 900, 640); $('#setImg').src = setThumb;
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
function reveal() { $$('.rv:not(.in)').forEach(el => { el.style.transitionDelay = (el.closest('.col,.steps,.trust') ? ([...el.parentNode.children].indexOf(el) * .08) : 0) + 's'; io.observe(el); }); }

/* ---------- cursor / magnet / tilt ---------- */
const cur = $('#cur');
if (fine && !reduced) {
  let x = -50, y = -50, cx = x, cy = y;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; });
  (function loop() { cx += (x - cx) * .22; cy += (y - cy) * .22; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
  document.addEventListener('pointerover', e => cur.classList.toggle('big', !!e.target.closest('a,button,.card')));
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
    gsap.from('.kick,.lead,.hero .cta,.assure', { y: 24, opacity: 0, duration: 1, ease: 'power3.out', stagger: .1, delay: .55 });
    gsap.from('header', { y: -20, opacity: 0, duration: .9, delay: .3 });
  };
  if (reduced || !window.gsap) { bar.style.setProperty('--p', 1); setTimeout(done, 150); return; }
  const o = { p: 0 };
  document.fonts.ready.then(() => gsap.to(o, { p: 1, duration: 1.3, ease: 'power2.inOut', onUpdate: () => bar.style.setProperty('--p', o.p), onComplete: done }));
}
ring?.cine({ x: 0, y: 1.2, z: 14, tx: 0, ty: .4, rotX: .9 });
intro();
window.__asem = { ring, state, setLang, update };
