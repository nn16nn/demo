import { icon } from './icons.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(pointer:fine)').matches;
const N = 140, pad = i => String(i).padStart(3, '0');

/* ---------- i18n ---------- */
const T = { kk: {}, ru: {
  demo: 'Демо-сайт · бренд KÖBIK вымышленный · сайт сделал <a href="../uslugi/">Nurbol Dev</a>',
  n1: 'Цены', n2: 'Запись', n3: 'Абонемент', nb: 'Записаться',
  h1: 'Заехал грязным.<br>Выезжай <span>сияющим.</span>', lead: 'Тоннельная автомойка в Астане: заезжаете прямо с дороги — через 15 минут машина выезжает как новая.',
  c1: 'Записаться', c2: 'Цены', c1b: 'Записаться', m1: 'комплексная мойка', m2: 'круглосуточно', m3: 'боксов',
  s1h: 'Активная пена', s1p: 'Густая pH-нейтральная пена размягчает грязь и дорожную соль, не царапая краску.',
  s2h: 'Мягкие щётки', s2p: 'Щётки из вспененной резины смывают грязь без царапин.',
  s3h: 'Ополаскивание и сушка', s3p: 'Осмос-вода не оставляет пятен, воздушный нож убирает воду за один проход.',
  s4h: 'На дорогу — как новая', s4p: 'Керамический блеск защищает краску и сияет на солнце.',
  dh: 'Как новая.', dp: '15 минут — заехали в тоннель, выехали сияющим.', k1: 'Пена', k2: 'Щётки', k3: 'Вода', k4: 'Блеск',
  t1: 'минут — комплексная мойка', t2: 'боксов работают одновременно', t3: 'этапа: пена, щётки, вода, сушка', t4: 'открыто и в праздники',
  ph: 'Цена под вашу машину', pp: 'Выберите класс — цена пересчитается сразу.',
  bh: 'Без очереди. Вовремя.', bp: 'Выберите день и время — бокс будет готов к вашему приезду.', bd: 'День', bt: 'Время',
  f1: 'Ваше имя', f2: 'Телефон', f3: 'Госномер', f4: 'Подтвердить запись', tk: 'Ваш талон', tkd: 'Демо: заявка никуда не отправляется.',
  ah: 'Один платёж в месяц. Безлимитная мойка.', ap: 'KÖBIK Pass — для тех, кто ездит каждый день. Экспресс-мойка ежедневно, комплексная — раз в неделю.',
  a1: 'Экспресс-мойка каждый день', a2: 'Комплексная мойка раз в неделю', a3: 'Скидка 20% на детейлинг', ab: 'Оформить абонемент', ac: 'Месячный', am: '/ мес', an: 'Безлимит',
  fh: 'Готовы к блеску?', fp: 'Астана, демо-адрес. Круглосуточно, бесплатный кофе в зале ожидания.', fb: 'Записаться',
  x1: '24/7', x2: 'Щётки без царапин', x3: 'Астана', ft: 'демо, бренд вымышленный', cr: '3D-автомобиль', crm: 'цвет изменён', ic: 'иконки',
}};
$$('[data-t]').forEach(el => T.kk[el.dataset.t] = el.innerHTML);
const W = {
  kk: { cls: ['Седан', 'Кроссовер', 'Джип'], days: ['Жс', 'Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб'], today: 'Бүгін', choose: 'Таңдау', chosen: 'Таңдалды', min: 'мин', h: 'сағ', hot: 'Танымал', pick: 'Алдымен уақытты таңдаңыз',
        plans: [['Экспресс', 15, ['Белсенді көбік', 'Осмос сумен шаю', 'Ауамен кептіру']], ['Кешенді', 40, ['Экспресстің бәрі', 'Салонды тазалау', 'Әйнектер мен панель', 'Керамикалық жылтыр']], ['Детейлинг', 240, ['Кешендінің бәрі', 'Бояуды жылтырату', 'Керамикалық жабын', 'Орындықтарды химтазалау']]] },
  ru: { cls: ['Седан', 'Кроссовер', 'Джип'], days: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'], today: 'Сегодня', choose: 'Выбрать', chosen: 'Выбрано', min: 'мин', h: 'ч', hot: 'Популярный', pick: 'Сначала выберите время',
        plans: [['Экспресс', 15, ['Активная пена', 'Ополаскивание осмос-водой', 'Сушка воздухом']], ['Комплекс', 40, ['Всё из экспресса', 'Уборка салона', 'Стёкла и панель', 'Керамический блеск']], ['Детейлинг', 240, ['Всё из комплекса', 'Полировка кузова', 'Керамическое покрытие', 'Химчистка сидений']]] },
};
let lang = 'kk';
const BASE = [3500, 7500, 29000], MUL = [1, 1.25, 1.5], PIC = ['droplets', 'sparkles', 'gauge'];
const st = { cls: 0, plan: 1, day: 0, slot: null };
const fmt = n => new Intl.NumberFormat('ru-RU').format(Math.round(n / 100) * 100) + ' ₸';
const icons = () => $$('[data-ic]').forEach(el => { el.outerHTML = icon(el.dataset.ic); });

/* ---------- frames ---------- */
const cv = $('#cv'), ctx = cv.getContext('2d'), imgs = new Array(N);
let loaded = 0, cur = 0, target = 0, prog = 0, lastDrawn = -1;
function loadFrames() {
  const order = []; for (let s = 16; s >= 1; s >>= 1) for (let i = 0; i < N; i += s) if (!order.includes(i)) order.push(i);
  let k = 0; const next = () => { if (k >= order.length) return; const i = order[k++], im = new Image(); im.decoding = 'async';
    im.onload = () => { imgs[i] = im; loaded++; $('#load').textContent = Math.round(loaded / N * 100) + '%'; if (loaded === N) $('#load').style.opacity = 0; if (Math.abs(i - Math.round(cur)) < 8) draw(true); next(); };
    im.onerror = next; im.src = `frames/f_${pad(i + 1)}.jpg`; };
  for (let c = 0; c < 4; c++) next();
}
function nearest(i) { for (let d = 0; d < N; d++) { if (imgs[i - d]) return imgs[i - d]; if (imgs[i + d]) return imgs[i + d]; } return null; }
function size() { const d = Math.min(devicePixelRatio || 1, 1.75); cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; draw(true); }
function draw(force) {
  const i = Math.round(cur); if (!force && i === lastDrawn) return; const im = nearest(i); if (!im) return; lastDrawn = i;
  const cw = cv.width, ch = cv.height, fw = im.naturalWidth, fh = im.naturalHeight;
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cw, ch);
  if (cw / ch < 1) { const s = cw / fw * 1.55, y = ch * .34 - fh * s / 2; ctx.drawImage(im, (cw - fw * s) / 2, y, fw * s, fh * s);
    let g = ctx.createLinearGradient(0, y, 0, y + ch * .1); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, y - 1, cw, ch * .1); }
  else { const s = Math.max(cw / fw, ch / fh) * (1.04 - .04 * prog); ctx.drawImage(im, (cw - fw * s) / 2, (ch - fh * s) / 2, fw * s, fh * s); }
}
const story = $('#story'), sts = $$('.st'), rail = $$('#rail span');
function onScroll() {
  const r = story.getBoundingClientRect(), total = story.offsetHeight - innerHeight;
  prog = Math.min(1, Math.max(0, -r.top / total)); target = prog * (N - 1);
  const a = Math.max(0, 1 - prog / .12), h = $('#hero');
  h.style.opacity = a; h.style.filter = `blur(${(1 - a) * 8}px)`; h.style.transform = `translateY(${(1 - a) * -30}px)`; h.style.pointerEvents = a > .5 ? '' : 'none';
  sts.forEach(s => { const on = prog >= +s.dataset.a && prog < +s.dataset.b; s.classList.toggle('on', on); s.style.pointerEvents = on ? 'auto' : 'none'; });
  rail.forEach((s, k) => s.classList.toggle('on', prog >= +sts[k].dataset.a));
  $('#rail').style.opacity = prog > .2 && prog < .9 ? 1 : 0; $('#bar').style.width = prog * 100 + '%';
  $('#hdr').classList.toggle('sc', scrollY > 30);
}
(function loop() { cur += (target - cur) * (reduced ? 1 : .16); if (Math.abs(target - cur) < .01) cur = target; draw(); requestAnimationFrame(loop); })();
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', () => { size(); onScroll(); });

/* ---------- prices ---------- */
let prev = 0;
function prices() {
  const w = W[lang];
  $('#cls').innerHTML = w.cls.map((c, i) => `<button type="button" role="tab" aria-selected="${st.cls === i}" class="${st.cls === i ? 'on' : ''}" data-i="${i}">${c}</button>`).join('');
  $$('#cls button').forEach(b => b.onclick = () => { st.cls = +b.dataset.i; prices(); bookSum(); });
  $('#cards').innerHTML = w.plans.map(([n, mins, list], i) => `<article class="pl ${i === 1 ? 'hot' : ''}">${i === 1 ? `<span class="tg">${w.hot}</span>` : ''}
    <div class="ico">${icon(PIC[i])}</div><h3>${n}</h3><div class="t">${icon('clock')}${mins >= 60 ? mins / 60 + ' ' + w.h : mins + ' ' + w.min}</div>
    <div class="pr" data-v="${BASE[i] * MUL[st.cls]}" data-o="${BASE[i] * MUL[prev]}">${fmt(BASE[i] * MUL[st.cls])}</div>
    <ul>${list.map(x => `<li>${icon('check')}${x}</li>`).join('')}</ul>
    <button class="btn ${i === 1 ? 'p' : 'g'}" type="button" data-p="${i}">${st.plan === i ? w.chosen : w.choose}</button></article>`).join('');
  $$('#cards [data-p]').forEach(b => b.onclick = () => { st.plan = +b.dataset.p; prices(); bookSum(); go('#book'); });
  $$('.pl').forEach(c => c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); }));
  if (!reduced && window.gsap && prev !== st.cls) $$('#cards .pr').forEach(el => { const o = { v: +el.dataset.o }; gsap.to(o, { v: +el.dataset.v, duration: .6, ease: 'power3.out', onUpdate: () => el.textContent = fmt(o.v) }); });
  prev = st.cls;
}

/* ---------- booking ---------- */
const hash = (a, b) => ((a * 9301 + b * 49297 + 233280) % 233280) / 233280;
const dd = t => `${String(t.getDate()).padStart(2, '0')}.${String(t.getMonth() + 1).padStart(2, '0')}`;
function days() {
  const w = W[lang], now = new Date(), box = $('#days'); box.innerHTML = '';
  for (let d = 0; d < 5; d++) { const t = new Date(now); t.setDate(now.getDate() + d); const b = document.createElement('button'); b.type = 'button';
    b.className = st.day === d ? 'on' : ''; b.dataset.label = dd(t); b.innerHTML = `${d === 0 ? w.today : w.days[t.getDay()]}<small>${dd(t)}</small>`;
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
  $('#sumL').textContent = `${w.plans[st.plan][0]} · ${w.cls[st.cls]} · ${day}${st.slot != null ? ', ' + st.slot + ':00' : ''}`;
  $('#sumP').textContent = fmt(BASE[st.plan] * MUL[st.cls]);
}
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  if (st.slot == null) { $('#slots').animate([{ transform: 'none' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], { duration: 280 }); $('#sumL').textContent = W[lang].pick; return; }
  $('#tkn').textContent = 'K-' + String(100 + Math.floor(hash(st.day, st.slot) * 899)); $('#tkw').textContent = $('#sumL').textContent;
  $('#form').style.display = 'none'; $('#ticket').style.display = 'block';
});

/* ---------- pass card tilt ---------- */
const pc = $('#pcard');
if (fine && !reduced) {
  pc.parentElement.addEventListener('pointermove', e => { const r = pc.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    pc.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 12}deg)`; pc.style.setProperty('--gx', (50 - x * 120) + '%'); });
  pc.parentElement.addEventListener('pointerleave', () => { pc.style.transform = ''; pc.style.setProperty('--gx', '100%'); });
}

/* ---------- LED tunnel background (canvas 2D) ---------- */
function tunnel() {
  const c = $('#tun'), g = c.getContext('2d'); let w, h, vis = false, t = 0;
  const rs = () => { const d = Math.min(devicePixelRatio || 1, 1.5); w = c.width = c.clientWidth * d; h = c.height = c.clientHeight * d; };
  new IntersectionObserver(e => vis = e[0].isIntersecting).observe(c); rs(); addEventListener('resize', rs);
  (function f() { requestAnimationFrame(f); if (!vis) return; t += reduced ? 0 : .006; g.fillStyle = '#05070a'; g.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h * .5;
    for (let k = 0; k < 14; k++) { const z = ((k / 14 + t) % 1), s = Math.pow(z, 2.2), rw = w * .06 + s * w * 1.1, rh = h * .06 + s * h * 1.4, a = Math.min(1, z * 1.6) * (1 - Math.max(0, z - .8) * 5);
      g.strokeStyle = k % 3 ? `rgba(70,217,255,${a * .5})` : `rgba(240,248,255,${a * .55})`; g.lineWidth = 1 + s * 3; g.shadowColor = '#46d9ff'; g.shadowBlur = 12 * s;
      g.strokeRect(cx - rw / 2, cy - rh / 2, rw, rh); }
    g.shadowBlur = 0; const gr = g.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * .5); gr.addColorStop(0, 'rgba(5,7,10,.75)'); gr.addColorStop(1, 'rgba(5,7,10,.2)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); })();
}

/* ---------- misc ---------- */
let lenis = null;
if (!reduced && window.Lenis && fine) { lenis = new Lenis({ lerp: .1 }); const r = t => { lenis.raf(t); requestAnimationFrame(r); }; requestAnimationFrame(r); }
function go(sel) { const t = $(sel); if (!t) return; lenis ? lenis.scrollTo(t, { offset: -60, duration: 1.3 }) : t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); }
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && $(a.getAttribute('href'))) { e.preventDefault(); go(a.getAttribute('href')); } });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.rv').forEach(el => io.observe(el));
function setLang(l) {
  lang = l; document.documentElement.lang = l; $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === l));
  $$('[data-t]').forEach(el => { const v = T[l][el.dataset.t]; if (v != null) el.innerHTML = v; });
  icons(); prices(); days(); slots(); bookSum();
}
$$('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));
icons(); prices(); days(); slots(); bookSum(); tunnel(); size(); onScroll(); loadFrames();
window.__kobik = { st, setLang };
