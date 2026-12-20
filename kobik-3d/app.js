import { icon } from './icons.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const N = 150, pad = i => String(i).padStart(3, '0');

/* ---------- i18n ---------- */
const T = { kk: {}, ru: {
  demo: 'Демо-сайт · бренд KÖBIK вымышленный · сайт сделал <a href="../uslugi/">Nurbol Dev</a>',
  n1: 'Цены', n2: 'Запись', n3: 'Бонусы', nb: 'Записаться', tag: 'Астана · 24/7 · 15 минут',
  h1: 'Заехал грязным — <span class="shine">выезжай</span> сияющим',
  lead: 'Листайте вниз: машина пройдёт пену, щётки и ополаскивание — и выедет как новая.',
  c1: 'Записаться', c2: 'Смотреть цены', c1b: 'Записаться',
  s1h: 'Активная пена', s1p: 'Густая пена размягчает грязь и соль. Безопасно для краски.',
  s2h: 'Мягкие щётки', s2p: 'Щётки из микрофибры моют без царапин.',
  s3h: 'Ополаскивание', s3p: 'Осмос-вода — без разводов после высыхания.',
  s4h: 'Сушка и блеск', s4p: 'Сушим воздухом и наносим защитный воск.',
  dh: 'Как новая!', dp: 'Всего за 15 минут', k1: 'Пена', k2: 'Щётки', k3: 'Вода', k4: 'Блеск',
  ph: 'Выберите мойку', pp: 'Цена сразу пересчитывается под размер машины.',
  bh: 'Без очереди', bp: 'Выберите день и время — бокс будет ждать вас.', bd: 'День', bt: 'Время',
  f1: 'Ваше имя', f2: 'Телефон', f3: 'Госномер', f4: 'Записаться', tk: 'Ваш талон', tkd: 'Демо: заявка никуда не отправляется.',
  lh: 'Помой пять раз — шестая мойка бесплатно', lp: 'После каждой мойки на карту добавляется пузырёк. Нажмите и проверьте.', lb: 'Добавить пузырёк',
  fh: 'Машина готова к мойке?', fp: 'Астана, демо-адрес. Открыто круглосуточно, 6 боксов, бесплатный кофе в зале ожидания.', fb: 'Записаться',
  x1: '24/7', x2: 'Щётки без царапин', ft: 'демо, бренд вымышленный', ic: 'иконки',
}};
$$('[data-t]').forEach(el => T.kk[el.dataset.t] = el.innerHTML);
const W = {
  kk: { cls: ['Седан', 'Кроссовер', 'Джип'], days: ['Жс', 'Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб'], today: 'Бүгін', choose: 'Таңдау', chosen: 'Таңдалды', min: 'мин', h: 'сағ',
        hot: 'Көбі таңдайды', free: 'тегін!', freeT: 'Алтыншы жуу — тегін!', pick: 'Уақытты таңдаңыз',
        plans: [['Экспресс', 15, ['Сыртын көбікпен жуу', 'Дөңгелек дискілері', 'Ауамен кептіру']], ['Кешенді', 40, ['Экспресстің бәрі', 'Салонды шаңсорғышпен тазалау', 'Әйнектер мен панель', 'Қорғайтын балауыз']], ['Детейлинг', 240, ['Кешендінің бәрі', 'Бояуды жылтырату', 'Керамикалық жабын', 'Орындықтарды химтазалау']]] },
  ru: { cls: ['Седан', 'Кроссовер', 'Джип'], days: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'], today: 'Сегодня', choose: 'Выбрать', chosen: 'Выбрано', min: 'мин', h: 'ч',
        hot: 'Выбирают чаще', free: 'бесплатно!', freeT: 'Шестая мойка — бесплатно!', pick: 'Выберите время',
        plans: [['Экспресс', 15, ['Мойка кузова пеной', 'Колёсные диски', 'Сушка воздухом']], ['Комплекс', 40, ['Всё из экспресса', 'Пылесос салона', 'Стёкла и панель', 'Защитный воск']], ['Детейлинг', 240, ['Всё из комплекса', 'Полировка кузова', 'Керамическое покрытие', 'Химчистка сидений']]] },
};
let lang = 'kk';
const BASE = [3000, 6500, 25000], MUL = [1, 1.25, 1.5], PIC = ['droplets', 'spray-can', 'sparkles'], PCOL = ['var(--sky)', 'var(--paper)', 'var(--pink)'];
const st = { cls: 0, plan: 1, day: 0, slot: null, stamps: 3 };
const fmt = n => new Intl.NumberFormat('ru-RU').format(Math.round(n / 100) * 100) + ' ₸';
function icons() { $$('[data-ic]').forEach(el => { el.outerHTML = icon(el.dataset.ic); }); }

/* ---------- scroll frames ---------- */
const cv = $('#cv'), ctx = cv.getContext('2d'), imgs = new Array(N);
let loaded = 0, cur = 0, target = 0, prog = 0;
function loadFrames() {
  const order = []; for (let s = 16; s >= 1; s = s >> 1) for (let i = 0; i < N; i += s) if (!order.includes(i)) order.push(i);
  for (let i = 0; i < N; i++) if (!order.includes(i)) order.push(i);
  let k = 0; const next = () => { if (k >= order.length) return; const i = order[k++], im = new Image(); im.decoding = 'async';
    im.onload = () => { imgs[i] = im; loaded++; $('#load').textContent = Math.round(loaded / N * 100) + '%'; if (loaded === N) $('#load').style.opacity = 0; if (i === 0) draw(true); next(); };
    im.onerror = next; im.src = `frames/f_${pad(i + 1)}.jpg`; };
  for (let c = 0; c < 4; c++) next();
}
function nearest(i) { for (let d = 0; d < N; d++) { if (imgs[i - d]) return imgs[i - d]; if (imgs[i + d]) return imgs[i + d]; } return null; }
function size() { const d = Math.min(devicePixelRatio || 1, 1.6); cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; draw(true); }
let lastDrawn = -1;
function draw(force) {
  const i = Math.round(cur); if (!force && i === lastDrawn) return; const im = nearest(i); if (!im) return; lastDrawn = i;
  const cw = cv.width, ch = cv.height, fw = im.naturalWidth, fh = im.naturalHeight, port = cw / ch < 1;
  let s, x, y;
  if (port) { s = cw / fw * 1.6; x = (cw - fw * s) / 2; y = ch * .36 - fh * s / 2; }
  else { s = Math.max(cw / fw, ch / fh); const shift = cw * .14 * Math.max(0, 1 - prog / .14); x = (cw - fw * s) / 2 + shift; y = (ch - fh * s) / 2; }
  ctx.fillStyle = '#c9ecf8'; ctx.fillRect(0, 0, cw, ch);
  ctx.drawImage(im, x, y, fw * s, fh * s);
  if (port) { // soften the frame edges into the page sky
    let g = ctx.createLinearGradient(0, y, 0, y + ch * .08); g.addColorStop(0, '#cdeefa'); g.addColorStop(1, 'rgba(205,238,250,0)'); ctx.fillStyle = g; ctx.fillRect(0, y - 2, cw, ch * .08);
    const yb = y + fh * s; g = ctx.createLinearGradient(0, yb - ch * .1, 0, yb); g.addColorStop(0, 'rgba(196,233,245,0)'); g.addColorStop(1, '#c4e9f5'); ctx.fillStyle = g; ctx.fillRect(0, yb - ch * .1, cw, ch * .1 + 2); ctx.fillStyle = '#c4e9f5'; ctx.fillRect(0, yb, cw, ch - yb);
  } else if (prog < .14) { const g = ctx.createLinearGradient(0, 0, cw * .55, 0); g.addColorStop(0, `rgba(205,238,250,${.85 * (1 - prog / .14)})`); g.addColorStop(1, 'rgba(205,238,250,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, cw * .55, ch); }
}
const story = $('#story'), steps = $$('.step'), trackS = $$('#track span');
function onScroll() {
  const r = story.getBoundingClientRect(), total = story.offsetHeight - innerHeight;
  prog = Math.min(1, Math.max(0, -r.top / total)); target = prog * (N - 1);
  const hx = $('#heroTx'), a = Math.max(0, 1 - prog / .1);
  hx.style.opacity = a; hx.style.transform = (matchMedia('(max-width:900px)').matches ? '' : 'translateY(-50%) ') + `translateY(${-(1 - a) * 40}px)`; hx.style.pointerEvents = a > .5 ? '' : 'none';
  steps.forEach((s, k) => { const on = prog >= +s.dataset.a && prog < +s.dataset.b; s.classList.toggle('on', on); trackS[k].classList.toggle('on', prog >= +s.dataset.a); });
  $('#done').classList.toggle('on', prog >= .87);
  $('#track').style.opacity = prog > .12 && prog < .87 ? 1 : 0;
}
(function loop() { cur += (target - cur) * (reduced ? 1 : .18); if (Math.abs(target - cur) < .01) cur = target; draw(); requestAnimationFrame(loop); })();
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', () => { size(); onScroll(); });

/* ---------- prices ---------- */
function prices() {
  const w = W[lang];
  $('#cls').innerHTML = w.cls.map((c, i) => `<button type="button" role="tab" aria-selected="${st.cls === i}" class="${st.cls === i ? 'on' : ''}" data-i="${i}">${icon('car')}${c}</button>`).join('');
  $$('#cls button').forEach(b => b.onclick = () => { st.cls = +b.dataset.i; prices(); bookSum(); });
  $('#cards').innerHTML = w.plans.map(([n, mins, list], i) => `<article class="pc rv in ${i === 1 ? 'hot' : ''}">${i === 1 ? `<span class="badge">${w.hot}</span>` : ''}
    <div class="ico" style="background:${PCOL[i]}">${icon(PIC[i])}</div><h3>${n}</h3>
    <div class="t">${icon('clock')}${mins >= 60 ? mins / 60 + ' ' + w.h : mins + ' ' + w.min}</div>
    <div class="p" data-v="${BASE[i] * MUL[st.cls]}">${fmt(BASE[i] * MUL[st.cls])}</div>
    <ul>${list.map(x => `<li>${icon('check')}${x}</li>`).join('')}</ul>
    <button class="btn ${i === 1 ? 'w' : ''}" type="button" data-p="${i}">${st.plan === i ? w.chosen : w.choose}</button></article>`).join('');
  $$('#cards [data-p]').forEach(b => b.onclick = () => { st.plan = +b.dataset.p; prices(); bookSum(); document.getElementById('book').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); });
  if (!reduced && window.gsap) $$('#cards .p').forEach(el => { const o = { v: +el.dataset.v / MUL[st.cls] * (MUL[prevCls] || 1) }; gsap.to(o, { v: +el.dataset.v, duration: .5, ease: 'power2.out', onUpdate: () => el.textContent = fmt(o.v) }); });
  prevCls = st.cls;
}
let prevCls = 0;

/* ---------- booking ---------- */
const hash = (a, b) => ((a * 9301 + b * 49297 + 233280) % 233280) / 233280;
function days() {
  const w = W[lang], now = new Date(), box = $('#days'); box.innerHTML = '';
  for (let d = 0; d < 5; d++) { const t = new Date(now); t.setDate(now.getDate() + d);
    const b = document.createElement('button'); b.type = 'button'; b.className = st.day === d ? 'on' : '';
    b.innerHTML = `${d === 0 ? w.today : w.days[t.getDay()]}<small>${String(t.getDate()).padStart(2, '0')}.${String(t.getMonth() + 1).padStart(2, '0')}</small>`;
    b.dataset.label = `${String(t.getDate()).padStart(2, '0')}.${String(t.getMonth() + 1).padStart(2, '0')}`;
    b.onclick = () => { st.day = d; st.slot = null; days(); slots(); bookSum(); }; box.append(b); }
}
function slots() {
  const box = $('#slots'); box.innerHTML = ''; const nowH = new Date().getHours();
  for (let h = 8; h <= 22; h++) { const b = document.createElement('button'); b.type = 'button'; b.textContent = `${h}:00`;
    b.disabled = hash(st.day + 3, h) < .3 || (st.day === 0 && h <= nowH); b.className = st.slot === h ? 'on' : '';
    b.onclick = () => { st.slot = h; slots(); bookSum(); }; box.append(b); }
}
function bookSum() {
  const w = W[lang], day = $$('#days button')[st.day]?.dataset.label || '';
  $('#sumL').textContent = `${w.plans[st.plan][0]} · ${w.cls[st.cls]} · ${day}${st.slot != null ? ' ' + st.slot + ':00' : ''}`;
  $('#sumP').textContent = fmt(BASE[st.plan] * MUL[st.cls]);
}
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  if (st.slot == null) { toastSlot(); return; }
  $('#tkn').textContent = 'A-' + String(10 + Math.floor(hash(st.day, st.slot) * 89));
  $('#tkw').textContent = $('#sumL').textContent; $('#form').style.display = 'none'; $('#ticket').style.display = 'block';
});
function toastSlot() { const s = $('#slots'); s.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 300 }); $('#sumL').textContent = W[lang].pick; }

/* ---------- loyalty ---------- */
function stamps() {
  const box = $('#stamps'); box.innerHTML = '';
  for (let i = 0; i < 6; i++) { const d = document.createElement('div');
    if (i === 5) { d.className = 'stamp free'; d.innerHTML = icon('gift'); if (st.stamps >= 5) d.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18) rotate(-8deg)' }, { transform: 'scale(1)' }], { duration: 600, iterations: 2 }); }
    else { d.className = 'stamp' + (i < st.stamps ? ' on' : ''); d.textContent = i < st.stamps ? '' : i + 1; }
    box.append(d); }
  $('#stampBtn').textContent = st.stamps >= 5 ? W[lang].freeT : T[lang].lb ?? T.kk.lb;
}
$('#stampBtn').onclick = () => { st.stamps = st.stamps >= 5 ? 0 : st.stamps + 1; stamps(); };

/* ---------- soap bubbles background (canvas 2D) ---------- */
function bubbles() {
  const c = $('#bub'), g = c.getContext('2d'); let w, h, B = [], vis = false;
  const rs = () => { const d = Math.min(devicePixelRatio || 1, 1.5); w = c.width = c.clientWidth * d; h = c.height = c.clientHeight * d; B = Array.from({ length: Math.round(w * h / 26000) }, () => mk(true)); };
  const mk = init => ({ x: Math.random() * w, y: init ? Math.random() * h : h + 60, r: (10 + Math.random() * 38) * (w / 1200 + .5), v: .3 + Math.random() * .8, ph: Math.random() * 6.28, hue: Math.random() * 360 });
  new IntersectionObserver(e => vis = e[0].isIntersecting).observe(c);
  c.parentElement.addEventListener('pointerdown', e => { const r = c.getBoundingClientRect(), d = w / r.width, px = (e.clientX - r.left) * d, py = (e.clientY - r.top) * d;
    B.forEach((b, i) => { if (Math.hypot(b.x - px, b.y - py) < b.r * 1.2) B[i] = mk(false); }); });
  let t = 0;
  (function f() { requestAnimationFrame(f); if (!vis) return; t += .016; g.clearRect(0, 0, w, h);
    for (const b of B) { if (!reduced) { b.y -= b.v; b.x += Math.sin(t + b.ph) * .4; } if (b.y < -60) Object.assign(b, mk(false));
      const gr = g.createRadialGradient(b.x - b.r * .3, b.y - b.r * .35, b.r * .1, b.x, b.y, b.r);
      gr.addColorStop(0, 'rgba(255,255,255,.08)'); gr.addColorStop(.8, `hsla(${(b.hue + t * 40) % 360},90%,80%,.16)`); gr.addColorStop(1, 'rgba(255,255,255,.6)');
      g.fillStyle = gr; g.beginPath(); g.arc(b.x, b.y, b.r, 0, 6.283); g.fill();
      g.strokeStyle = 'rgba(29,43,74,.55)'; g.lineWidth = 2; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(b.x - b.r * .38, b.y - b.r * .4, b.r * .16, b.r * .09, -.7, 0, 6.283); g.fill(); } })();
  rs(); addEventListener('resize', rs);
}

/* ---------- reveal + lang ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
function reveal() { $$('.rv:not(.in)').forEach(el => io.observe(el)); }
function setLang(l) {
  lang = l; document.documentElement.lang = l; $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === l));
  $$('[data-t]').forEach(el => { const v = T[l][el.dataset.t]; if (v != null) el.innerHTML = v; });
  icons(); prices(); days(); slots(); bookSum(); stamps();
}
$$('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis ? lenis.scrollTo(t, { duration: 1.4 }) : t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); } }));
let lenis = null;
if (!reduced && window.Lenis && matchMedia('(pointer:fine)').matches) { lenis = new Lenis({ lerp: .1 }); const r = t => { lenis.raf(t); requestAnimationFrame(r); }; requestAnimationFrame(r); }

icons(); prices(); days(); slots(); bookSum(); stamps(); reveal(); bubbles(); size(); onScroll(); loadFrames();
window.__kobik = { st, setLang };
