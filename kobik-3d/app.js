import { icon } from './icons.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(pointer:fine)').matches;
const N = 172, pad = i => String(i).padStart(3, '0');

/* ---------- i18n ---------- */
const T = { kk: {}, ru: {
  demo: 'Демо-сайт · бренд KÖBIK вымышленный · сайт сделал <a href="../uslugi/">Nurbol Dev</a>',
  n0: 'Как мыть', n1: 'Программы', n2: 'Расчёт', n3: 'Свободные боксы', nb: 'Маршрут',
  h1: 'Мой сам.<br><span>Экономь</span> сам.', lead: 'Мойка самообслуживания в Астане: круглосуточно, без очереди, платите только за минуты мойки.',
  c1: 'Как мыть?', c2: 'Рассчитать цену', c1b: 'Рассчитать цену', m1: 'круглосуточно', m2: 'за минуту', m3: 'программ',
  p0n: 'ОПЛАТА', p0h: 'Оплатите на терминале', p0p: 'Наличные, банковская карта, Kaspi QR или клиентская карта KÖBIK. Деньги превращаются в минуты на табло.',
  p1h: 'Удаление насекомых', p1p: 'Растворяет налипших насекомых на бампере и стекле. Дайте подействовать 1–2 минуты.', p1t: 'Дистанция — 30 см',
  p2h: 'Мытьё колёс', p2p: 'Средство против тормозной пыли. Нанесите на диски и смойте через 2 минуты.', p2t: 'Дистанция — 30 см',
  p3h: 'Мойка под высоким давлением', p3p: 'Горячая вода с шампунем смывает основную грязь. Мойте сверху вниз.', p3t: 'Дистанция — 50 см',
  p4h: 'Мытьё с пеной', p4p: 'Щётка с активной пеной мягко снимает остатки грязи. После высокого давления.', p4t: 'Не давите щёткой на краску',
  p5h: 'Ополаскивание', p5p: 'Полностью смывает пену и шампунь.', p5t: 'Дистанция — 50 см',
  p6h: 'Горячий воск', p6p: 'Создаёт защитный слой — вода скатывается каплями.', p6t: 'Дистанция — 80 см',
  p7h: 'Полировка', p7p: 'Осмос-вода без солей — без разводов, вытирать не нужно.', p7t: 'Обязательно в конце',
  dh: 'Чисто. Своими руками.', dp: 'Средняя мойка — 8–10 минут и 1 500–2 000 ₸.',
  k1: 'Насекомые', k2: 'Колёса', k3: 'Давление', k4: 'Пена', k5: 'Ополаск.', k6: 'Воск', k7: 'Полировка',
  t1: 'круглосуточно, и в праздники', t2: 'тёплых бокса, без очереди', t3: 'программ на одном терминале', t4: 'за минуту',
  hh: 'Как мыть? 5 шагов', hp: 'Даже в первый раз не запутаетесь — терминал подсказывает каждый шаг.',
  h1t: 'Заезжайте в бокс', h1p: 'Свободный бокс отмечен зелёным светом.', h2t: 'Оплатите', h2p: 'Наличные, карта, Kaspi QR или клиентская карта.',
  h3t: 'Выберите программу', h3p: 'Нажмите цветную кнопку — пистолет готов.', h4t: 'Мойте', h4p: 'Программу можно сменить в любой момент.', h5t: 'Нажмите STOP', h5p: 'Остаток зачислится бонусом на карту.',
  ph2: 'Платите как удобно', pp2: 'Терминал превращает деньги в минуты, табло показывает остаток.',
  y1: 'Наличные', y1p: 'Купюры и монеты, сдача — бонусом', y2: 'Банковская карта', y2p: 'Visa, Mastercard, оплата телефоном', y3p: 'Отсканируйте QR на терминале', y4: 'Клиентская карта', y4p: '+10% бонуса к каждому пополнению', y5: 'Приложение', y5p: 'Выберите бокс и запустите с телефона',
  gh: 'Программы и цены', gp: 'Платите только за использованное время — с точностью до секунды.',
  ch: 'Сколько стоит мойка?', cp: 'Выберите, сколько минут на каждую программу.', ct: 'Примерно', cb: 'С картой KÖBIK на 10% дешевле.',
  bh: 'Свободные боксы сейчас', bp: 'Проверьте перед приездом — свободный бокс отмечен зелёным.',
  fh: 'Приезжайте в любое время', fp: 'Астана, демо-адрес. 3 тёплых бокса, пылесос и мойка ковриков — бесплатно.', fb: 'Построить маршрут',
  x2: 'Бесплатный пылесос', x3: 'Астана', ft: 'демо, бренд вымышленный', cr: '3D-автомобиль', crm: 'цвет изменён', ic: 'иконки',
}};
$$('[data-t]').forEach(el => T.kk[el.dataset.t] = el.innerHTML);
const PG = [ // key colour = terminal button colour, ₸/min, default minutes
  { c: '#ff5a6b', p: 200, m: 1 }, { c: '#ffb02e', p: 200, m: 1 }, { c: '#39d47a', p: 150, m: 3 }, { c: '#46d9ff', p: 250, m: 2 },
  { c: '#b07bff', p: 150, m: 2 }, { c: '#ffffff', p: 250, m: 1 }, { c: '#ff8a3d', p: 200, m: 1 }];
const W = {
  kk: { min: 'мин', pm: '/мин', names: ['Жәндіктерді кетіру', 'Дөңгелек жуу', 'Жоғары қысым', 'Көбікпен жуу', 'Шаю', 'Ыстық балауыз', 'Жылтырату'],
        desc: ['Бампер мен әйнектегі жәндіктер', 'Тежегіш шаңы мен жол лайы', 'Ыстық су + шампунь', 'Белсенді көбік щеткасы', 'Көбік пен шампунь қалдығы', 'Қорғаныш қабат, су домалайды', 'Осмос су, дақсыз кебеді'],
        dist: ['30 см', '30 см', '50 см', 'щетка', '50 см', '80 см', '80 см'], stop: ['STOP', 'Үзіліс — уақыт тоқтамайды'],
        presets: [['Экспресс', [0, 0, 3, 0, 2, 0, 1]], ['Стандарт', [1, 1, 3, 2, 2, 0, 1]], ['Толық', [1, 1, 3, 3, 2, 1, 1]]],
        total: m => `${m} минут · бір бокс`, free: 'Бос', busy: m => `Бос емес · ~${m} мин`, bay: 'Бокс' },
  ru: { min: 'мин', pm: '/мин', names: ['Удаление насекомых', 'Мытьё колёс', 'Высокое давление', 'Мытьё с пеной', 'Ополаскивание', 'Горячий воск', 'Полировка'],
        desc: ['Насекомые на бампере и стекле', 'Тормозная пыль и дорожная грязь', 'Горячая вода + шампунь', 'Щётка с активной пеной', 'Остатки пены и шампуня', 'Защитный слой, вода скатывается', 'Осмос-вода, сохнет без пятен'],
        dist: ['30 см', '30 см', '50 см', 'щётка', '50 см', '80 см', '80 см'], stop: ['STOP', 'Пауза — время не останавливается'],
        presets: [['Экспресс', [0, 0, 3, 0, 2, 0, 1]], ['Стандарт', [1, 1, 3, 2, 2, 0, 1]], ['Полная', [1, 1, 3, 3, 2, 1, 1]]],
        total: m => `${m} минут · один бокс`, free: 'Свободен', busy: m => `Занят · ~${m} мин`, bay: 'Бокс' },
};
let lang = 'kk';
const mins = PG.map(p => p.m);
const fmt = n => new Intl.NumberFormat('ru-RU').format(Math.round(n / 10) * 10) + ' ₸';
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
  const a = Math.max(0, 1 - prog / .15), h = $('#hero');
  h.style.opacity = a; h.style.filter = `blur(${(1 - a) * 8}px)`; h.style.transform = `translateY(${(1 - a) * -30}px)`; h.style.pointerEvents = a > .5 ? '' : 'none';
  sts.forEach(s => { const on = prog >= +s.dataset.a && prog < +s.dataset.b; s.classList.toggle('on', on); s.style.pointerEvents = on ? 'auto' : 'none'; });
  rail.forEach((s, k) => s.classList.toggle('on', prog >= +sts[k + 1].dataset.a));
  $('#rail').style.opacity = prog > .27 && prog < .87 ? 1 : 0; $('#bar').style.width = prog * 100 + '%';
  $('#hdr').classList.toggle('sc', scrollY > 30);
}
(function loop() { cur += (target - cur) * (reduced ? 1 : .16); if (Math.abs(target - cur) < .01) cur = target; draw(); requestAnimationFrame(loop); })();
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', () => { size(); onScroll(); });

/* ---------- programs ---------- */
function progList() {
  const w = W[lang];
  $('#progList').innerHTML = PG.map((p, i) => `<div class="pr-row"><span class="k" style="background:${p.c}">${i + 1}</span><h3>${w.names[i]}</h3><p>${w.desc[i]}</p><span class="d">${icon('gauge')}${w.dist[i]}</span><span class="pz">${p.p} ₸<small>${w.pm}</small></span></div>`).join('')
    + `<div class="pr-row"><span class="k" style="background:#2a333f;color:#fff">■</span><h3>${w.stop[0]}</h3><p>${w.stop[1]}</p><span class="d"></span><span class="pz" style="font-size:15px;color:var(--mu)">—</span></div>`;
}
/* ---------- calculator ---------- */
let shown = 0;
function calc() {
  const w = W[lang];
  $('#presets').innerHTML = w.presets.map(([n], k) => `<button type="button" data-k="${k}">${n}</button>`).join('');
  $$('#presets button').forEach(b => b.onclick = () => { const k = +b.dataset.k; w.presets[k][1].forEach((v, i) => mins[i] = v); calc(); $$('#presets button')[k].classList.add('on'); });
  $('#calcList').innerHTML = PG.map((p, i) => `<div class="cl-row"><i style="background:${p.c}"></i><span>${w.names[i]}</span><input type="range" min="0" max="6" step="1" value="${mins[i]}" data-i="${i}" aria-label="${w.names[i]}"><output>${mins[i]} ${w.min}</output></div>`).join('');
  $$('#calcList input').forEach(r => { r.style.setProperty('--p', r.value / 6 * 100 + '%');
    r.oninput = () => { mins[+r.dataset.i] = +r.value; r.style.setProperty('--p', r.value / 6 * 100 + '%'); r.nextElementSibling.textContent = r.value + ' ' + w.min; total(); $$('#presets button').forEach(b => b.classList.remove('on')); }; });
  total();
}
function total() {
  const sum = mins.reduce((a, m, i) => a + m * PG[i].p, 0), mm = mins.reduce((a, b) => a + b, 0);
  $('#mins').textContent = W[lang].total(mm);
  if (reduced || !window.gsap) { $('#sum').textContent = fmt(sum); shown = sum; return; }
  const o = { v: shown }; gsap.to(o, { v: sum, duration: .5, ease: 'power3.out', onUpdate: () => $('#sum').textContent = fmt(o.v) }); shown = sum;
}
/* ---------- bays (demo status) ---------- */
const bayS = [{ busy: false, m: 0 }, { busy: true, m: 6 }, { busy: false, m: 0 }];
function bays() {
  const w = W[lang];
  $('#bayList').innerHTML = bayS.map((b, i) => `<div class="bay ${b.busy ? 'busy' : 'free'}"><b>${w.bay} ${i + 1}</b><span><i></i>${b.busy ? w.busy(b.m) : w.free}</span></div>`).join('');
}
setInterval(() => { const b = bayS[Math.floor(Math.random() * 3)]; if (b.busy) { b.m--; if (b.m <= 0) b.busy = false; } else if (Math.random() < .35) { b.busy = true; b.m = 6 + Math.floor(Math.random() * 6); } bays(); }, 7000);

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
  icons(); progList(); calc(); bays();
}
$$('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));
icons(); progList(); calc(); bays(); tunnel(); size(); onScroll(); loadFrames();
window.__kobik = { mins, setLang };
