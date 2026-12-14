/* KÖSHE — lookbook demo (Nurbol Dev). Fictional brand. */
(() => {
const IMG = n => `../ai-img/${n}.jpg`;
const fmt = n => n.toLocaleString('ru-RU').replace(/ /g, ' ') + ' ₸';
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
let L = 'ru';
const T = {
  ru: { h1: 'Примерьте образ.', sub: 'Шесть образов с головы до ног. Нажмите на точку — увидите вещь.', tap: 'НАЖМИТЕ НА ТОЧКУ, ЧТОБЫ УВИДЕТЬ ВЕЩЬ', inLook: 'В этом образе', bag: 'Корзина', nLooks: 'Образы', nCat: 'Каталог', nInfo: 'Доставка', n3d: '3D примерочная', cat: 'Каталог', info: 'Как покупать',
    i1h: 'Примерка дома', i1: 'По Таразу привезём 2 размера — оплатите тот, что подошёл.', i2h: 'Доставка по Казахстану', i2: 'Казпочта и СДЭК, 2–5 дней. Бесплатно от 40 000 ₸.', i3h: 'Kaspi рассрочка', i3: '0-0-12 на весь образ. Оформление за минуту.', i4h: 'Обмен 14 дней', i4: 'Не подошло — поменяем на другой размер или вещь.',
    foot: 'Тараз · ул. Толе би, 52 (демо) · +7 706 697 97 72', foot2: 'Демо-сайт · бренд вымышленный · сделано в Nurbol Dev',
    rib: 'Демо-сайт · бренд KÖSHE вымышленный · фото сгенерированы ИИ · сделано в <a href="https://nn16nn.github.io/demo/uslugi/">Nurbol Dev</a>',
    look: 'ОБРАЗ', items: n => `${n} вещи`, complete: 'Возьмите весь образ', save: 'Скидка 15% на комплект', sub2: 'Сумма', disc: 'Скидка 15%', total: 'Итого',
    addLook: 'Весь образ в корзину →', added: 'Образ в корзине', pick: 'Выберите размер', toBag: 'В корзину', inBag: 'Добавлено ✓', size: 'Размер', sizeHint: 'Сидит по размеру',
    empty: 'Корзина пуста. Начните с образа выше.', checkout: 'Оформить в WhatsApp', rm: 'Убрать', all: 'Все', inLookTag: 'Из образа', quick: 'Смотреть', onModel: 'НА МОДЕЛИ', bundleNote: 'Скидка на комплект из образа', sz: 'размер',
    cats: { top: 'Верх', bottom: 'Низ', shoes: 'Обувь', acc: 'Аксессуары' } },
  kk: { h1: 'Образды киіп көріңіз.', sub: 'Бастан аяққа дейін алты образ. Нүктені басыңыз — затты көресіз.', tap: 'ЗАТТЫ КӨРУ ҮШІН НҮКТЕНІ БАСЫҢЫЗ', inLook: 'Осы образда', bag: 'Себет', nLooks: 'Образдар', nCat: 'Каталог', nInfo: 'Жеткізу', n3d: '3D киіну бөлмесі', cat: 'Каталог', info: 'Қалай сатып алуға болады',
    i1h: 'Үйде киіп көру', i1: 'Тараз бойынша 2 өлшем әкелеміз — сәйкес келгенін төлейсіз.', i2h: 'Қазақстан бойынша жеткізу', i2: 'Қазпошта және СДЭК, 2–5 күн. 40 000 ₸-ден тегін.', i3h: 'Kaspi бөліп төлеу', i3: 'Бүкіл образға 0-0-12. Рәсімдеу бір минут.', i4h: '14 күн ішінде айырбас', i4: 'Сәйкес келмесе — басқа өлшемге не затқа ауыстырамыз.',
    foot: 'Тараз · Төле би к-сі, 52 (демо) · +7 706 697 97 72', foot2: 'Демо-сайт · бренд ойдан шығарылған · Nurbol Dev жасаған',
    rib: 'Демо-сайт · KÖSHE бренді ойдан шығарылған · суреттер ЖИ-мен жасалған · <a href="https://nn16nn.github.io/demo/uslugi/">Nurbol Dev</a> жасаған',
    look: 'ОБРАЗ', items: n => `${n} зат`, complete: 'Бүкіл образды алыңыз', save: 'Жиынтыққа 15% жеңілдік', sub2: 'Сомасы', disc: 'Жеңілдік 15%', total: 'Барлығы',
    addLook: 'Бүкіл образ себетке →', added: 'Образ себетте', pick: 'Өлшемді таңдаңыз', toBag: 'Себетке', inBag: 'Қосылды ✓', size: 'Өлшем', sizeHint: 'Өлшеміне сай отырады',
    empty: 'Себет бос. Жоғарыдағы образдан бастаңыз.', checkout: 'WhatsApp арқылы рәсімдеу', rm: 'Алып тастау', all: 'Барлығы', inLookTag: 'Образдан', quick: 'Көру', onModel: 'МОДЕЛЬДЕ', bundleNote: 'Образдағы жиынтыққа жеңілдік', sz: 'өлшем',
    cats: { top: 'Үсті', bottom: 'Асты', shoes: 'Аяқ киім', acc: 'Аксессуарлар' } },
};
const t = k => T[L][k];
const CL = ['XS', 'S', 'M', 'L', 'XL', 'XXL'], SH = ['40', '41', '42', '43', '44', '45'], ONE = ['ONE SIZE'];
const P = {
  bomber:  { ru: 'Бомбер «Тұран»', kk: '«Тұран» бомбері', c: 'top', p: 34900, img: 'ks-p-bomber', s: CL, d: { ru: 'Плотный нейлон, утеплитель 80 г, трикотажные манжеты. Цвет хаки.', kk: 'Тығыз нейлон, 80 г жылытқыш, трикотаж жеңше. Хаки түсі.' } },
  tee:     { ru: 'Футболка Heavy 280', kk: 'Heavy 280 футболкасы', c: 'top', p: 9900, img: 'ks-p-tee', s: CL, d: { ru: 'Хлопок 280 г/м², не садится после стирки. Свободный крой.', kk: 'Мақта 280 г/м², жуғаннан кейін кішіреймейді. Еркін пішім.' } },
  jeans:   { ru: 'Джинсы прямые «Қара»', kk: '«Қара» түзу джинсы', c: 'bottom', p: 21900, img: 'ks-p-jeans', s: ['28', '30', '32', '34', '36', '38'], d: { ru: 'Чёрный деним 13 oz, прямой крой, средняя посадка.', kk: 'Қара деним 13 oz, түзу пішім, орташа отырғызу.' } },
  sneakers:{ ru: 'Кеды «Ақ»', kk: '«Ақ» кедтері', c: 'shoes', p: 32900, img: 'ks-p-sneakers', s: SH, d: { ru: 'Гладкая кожа, мягкая стелька, подошва не желтеет.', kk: 'Тегіс былғары, жұмсақ ұлтарақ, табаны сарғаймайды.' } },
  blazer:  { ru: 'Блейзер оверсайз', kk: 'Оверсайз блейзер', c: 'top', p: 39900, img: 'ks-p-blazer', s: CL, d: { ru: 'Шерстяная смесь, широкие плечи, подкладка из вискозы.', kk: 'Жүн қоспасы, кең иық, вискоза астар.' } },
  knit:    { ru: 'Джемпер «Сүт»', kk: '«Сүт» джемпері', c: 'top', p: 18900, img: 'ks-p-knit', s: CL, d: { ru: 'Мягкая вязка с шерстью мериноса. Молочный цвет.', kk: 'Меринос жүні қосылған жұмсақ тоқыма. Сүт түсі.' } },
  trousers:{ ru: 'Брюки широкие', kk: 'Кең шалбар', c: 'bottom', p: 24900, img: 'ks-p-trousers', s: CL, d: { ru: 'Высокая посадка, стрелки, ткань не мнётся.', kk: 'Биік отырғызу, қырлы, мата мыжылмайды.' } },
  hoodie:  { ru: 'Худи «Құм»', kk: '«Құм» худиі', c: 'top', p: 22900, img: 'ks-p-hoodie', s: CL, d: { ru: 'Футер с начёсом 420 г, двойной капюшон, песочный цвет.', kk: 'Түкті футер 420 г, қос капюшон, құм түсі.' } },
  cargo:   { ru: 'Карго «Дала»', kk: '«Дала» карго шалбары', c: 'bottom', p: 23900, img: 'ks-p-cargo', s: CL, d: { ru: 'Рипстоп, 6 карманов, утяжки по низу.', kk: 'Рипстоп, 6 қалта, балағы тартпалы.' } },
  denim:   { ru: 'Джинсовка «Көк»', kk: '«Көк» джинс куртка', c: 'top', p: 27900, img: 'ks-p-denimjacket', s: CL, d: { ru: 'Светлый деним, свободный крой, металлические пуговицы.', kk: 'Ашық деним, еркін пішім, металл түймелер.' } },
  baggy:   { ru: 'Джинсы baggy', kk: 'Baggy джинсы', c: 'bottom', p: 22900, img: 'ks-p-baggy', s: ['26', '28', '30', '32', '34', '36'], d: { ru: 'Широкие, классический голубой деним, высокая посадка.', kk: 'Кең, классикалық көгілдір деним, биік отырғызу.' } },
  shapan:  { ru: 'Куртка-шапан «Ою»', kk: '«Ою» шапан-куртка', c: 'top', p: 49900, img: 'ks-p-shapan', s: CL, d: { ru: 'Стёганый бархат, вышивка-ою на воротнике и манжетах. Наша фирменная вещь.', kk: 'Сырылған барқыт, жағасы мен жеңшесінде ою кестесі. Біздің фирмалық зат.' } },
  puffer:  { ru: 'Пуховик «Түйе»', kk: '«Түйе» пуховигі', c: 'top', p: 59900, img: 'ks-p-puffer', s: CL, d: { ru: 'Длинный, до −30°, цвет верблюжьей шерсти.', kk: 'Ұзын, −30°-қа дейін, түйе жүнінің түсі.' } },
  beanie:  { ru: 'Шапка рубчик', kk: 'Рубчик бөрік', c: 'acc', p: 6900, img: 'ks-p-beanie', s: ONE, d: { ru: 'Мериносовая шерсть, не колется.', kk: 'Меринос жүні, шаншымайды.' } },
};
const KEYS = Object.keys(P);
// pins: [productKey, x, y] in % of the 9:16 model frame
const LOOKS = [
  { ru: 'Городской вечер', kk: 'Қала кеші', img: 'ks-look1', pins: [['bomber', 31, 36], ['tee', 50, 29], ['jeans', 41, 64], ['sneakers', 40, 92]] },
  { ru: 'Открытие галереи', kk: 'Галерея ашылуы', img: 'ks-look2', pins: [['blazer', 37, 34], ['knit', 50, 24], ['trousers', 47, 66]] },
  { ru: 'Базар выходного дня', kk: 'Демалыс базары', img: 'ks-look3', pins: [['beanie', 50, 6], ['hoodie', 39, 32], ['cargo', 36, 62]] },
  { ru: 'День в студии', kk: 'Студия күні', img: 'ks-look4', pins: [['denim', 37, 35], ['tee', 50, 21], ['baggy', 42, 68], ['sneakers', 44, 92]] },
  { ru: 'Вечерний той', kk: 'Кешкі той', img: 'ks-look5', pins: [['shapan', 38, 32], ['jeans', 44, 70]] },
  { ru: 'Зима в Таразе', kk: 'Тараздағы қыс', img: 'ks-look6', pins: [['beanie', 50, 6], ['puffer', 38, 42], ['sneakers', 44, 93]] },
];
const $ = s => document.querySelector(s);
const track = $('#track'), stage = $('#stage');
let cur = 0, selPin = null, flt = 'all';
const bag = (() => { try { return JSON.parse(localStorage.getItem('koshe-bag') || '[]'); } catch (e) { return []; } })();
const saveBag = () => { try { localStorage.setItem('koshe-bag', JSON.stringify(bag)); } catch (e) {} };

/* ---------- lookbook stage ---------- */
const models = LOOKS.map((lk, i) => {
  const m = document.createElement('div'); m.className = 'model'; m.dataset.i = i;
  m.innerHTML = `<img src="${IMG(lk.img)}" alt="" draggable="false"><div class="pins"></div>`;
  const pins = m.querySelector('.pins');
  lk.pins.forEach(([k, x, y], j) => {
    const b = document.createElement('button'); b.className = 'pin' + (x > 60 ? ' l' : ''); b.style.left = x + '%'; b.style.top = y + '%';
    b.dataset.k = k; b.dataset.j = j; b.innerHTML = `<span></span>`;
    b.addEventListener('click', e => { e.stopPropagation(); selectPin(j); if (innerWidth < 1100) $('#items').children[j]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
    pins.appendChild(b);
  });
  m.addEventListener('click', () => { if (i !== cur) go(i); });
  track.appendChild(m); return m;
});
function layout() {
  const H = stage.clientHeight, W = stage.clientWidth, mw = H * 9 / 16, gap = Math.min(mw * .62, W * .3);
  models.forEach((m, i) => {
    let d = i - cur; if (d > 3) d -= LOOKS.length; if (d < -3) d += LOOKS.length;
    const a = Math.abs(d), s = d === 0 ? 1 : .74 - (a - 1) * .1;
    m.style.width = mw + 'px'; m.style.marginLeft = -mw / 2 + 'px';
    m.style.transform = `translateX(${d * gap}px) scale(${s})`;
    m.style.zIndex = 10 - a; m.style.opacity = a > 2 ? 0 : d === 0 ? 1 : .55 - (a - 1) * .2;
    m.style.filter = d === 0 ? 'none' : `blur(${a * 2}px) grayscale(.4)`;
    m.classList.toggle('on', d === 0); m.setAttribute('aria-hidden', d !== 0);
  });
}
function go(i) { cur = (i + LOOKS.length) % LOOKS.length; selPin = null; layout(); renderSide(); renderNav(); }
function selectPin(j) {
  selPin = selPin === j ? null : j;
  models[cur].querySelectorAll('.pin').forEach((p, k) => p.classList.toggle('sel', k === selPin));
  [...$('#items').children].forEach((c, k) => c.classList.toggle('sel', k === selPin));
}
$('#prev').onclick = () => go(cur - 1); $('#next').onclick = () => go(cur + 1);
addEventListener('keydown', e => { if (document.querySelector('.drawer.on')) { if (e.key === 'Escape') closeAll(); return; }
  const r = stage.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
  if (e.key === 'ArrowLeft') go(cur - 1); if (e.key === 'ArrowRight') go(cur + 1); });
let sx = null; stage.addEventListener('pointerdown', e => { sx = e.clientX; });
stage.addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 50) go(cur + (e.clientX < sx ? 1 : -1)); sx = null; });
addEventListener('resize', layout);

/* ---------- side panel ---------- */
function lookItems() { return LOOKS[cur].pins.map(p => p[0]).filter((k, i, a) => a.indexOf(k) === i); }
function renderSide() {
  const lk = LOOKS[cur], ks = lookItems();
  $('#lookNo').textContent = `${t('look')} ${String(cur + 1).padStart(2, '0')} / ${String(LOOKS.length).padStart(2, '0')}`;
  $('#lookName').textContent = lk[L]; $('#cnt').textContent = t('items')(ks.length);
  $('#items').innerHTML = ks.map((k, j) => `<button class="it" data-k="${k}"><img src="${IMG(P[k].img + '-s')}" alt=""><span><b>${P[k][L]}</b><small>${t('cats')[P[k].c]}</small></span><span class="pr">${fmt(P[k].p)}</span></button>`).join('');
  [...$('#items').children].forEach((b, j) => {
    b.addEventListener('mouseenter', () => { models[cur].querySelectorAll('.pin').forEach(p => p.classList.toggle('sel', p.dataset.k === b.dataset.k)); });
    b.addEventListener('mouseleave', () => { models[cur].querySelectorAll('.pin').forEach((p, k) => p.classList.toggle('sel', k === selPin)); });
    b.addEventListener('click', () => openPdp(b.dataset.k));
  });
  models[cur].querySelectorAll('.pin').forEach(p => { p.querySelector('span').textContent = `${P[p.dataset.k][L]} · ${fmt(P[p.dataset.k].p)}`; p.setAttribute('aria-label', P[p.dataset.k][L]); p.classList.remove('sel'); });
  const sum = ks.reduce((a, k) => a + P[k].p, 0), disc = Math.round(sum * .15 / 100) * 100;
  $('#bundle').innerHTML = `<p>${t('complete')}</p><div class="row m"><span>${t('save')}</span></div><div class="row"><span>${t('sub2')}</span><span>${fmt(sum)}</span></div><div class="row s"><span>${t('disc')}</span><span>−${fmt(disc)}</span></div><div class="row t"><span>${t('total')}</span><span>${fmt(sum - disc)}</span></div>`;
  const b = $('#addLook'); b.classList.remove('ok'); b.textContent = t('addLook');
}
$('#addLook').onclick = () => {
  const ks = lookItems();
  ks.forEach(k => bag.push({ k, s: P[k].s[Math.min(2, P[k].s.length - 1)], look: cur }));
  saveBag(); renderBag(); [...$('#items').querySelectorAll('img')].forEach((im, i) => fly(im, i * 90)); const b = $('#addLook'); b.classList.add('ok'); b.textContent = t('added') + ' ✓'; toast(t('added'));
  setTimeout(() => { b.classList.remove('ok'); b.textContent = t('addLook'); }, 1800);
};
function renderNav() {
  $('#lookNav').innerHTML = LOOKS.map((lk, i) => `<button role="tab" aria-selected="${i === cur}" class="${i === cur ? 'on' : ''}" data-i="${i}"><img src="${IMG(lk.img + '-s')}" alt=""><i>${String(i + 1).padStart(2, '0')}</i>${lk[L]}</button>`).join('');
  [...$('#lookNav').children].forEach(b => b.onclick = () => go(+b.dataset.i));
  const on = $('#lookNav .on'); if (on) { const n = $('#lookNav'); n.scrollTo({ left: on.offsetLeft - n.clientWidth / 2 + on.clientWidth / 2, behavior: RM ? 'auto' : 'smooth' }); }
}

/* ---------- catalog ---------- */
function renderFilters() {
  const F = [['all', t('all')], ...Object.entries(t('cats'))];
  $('#filters').innerHTML = F.map(([k, n]) => `<button class="${k === flt ? 'on' : ''}" data-f="${k}">${n}</button>`).join('');
  [...$('#filters').children].forEach(b => b.onclick = () => { flt = b.dataset.f; renderFilters(); renderGrid(); });
}
function renderGrid() {
  $('#grid').innerHTML = KEYS.filter(k => flt === 'all' || P[k].c === flt).map(k => {
    const li = LOOKS.findIndex(l => l.pins.some(p => p[0] === k));
    const pin = li >= 0 ? LOOKS[li].pins.find(p => p[0] === k) : null;
    const om = pin ? `<span class="om" style="background-image:url(${IMG(LOOKS[li].img)});background-position:${pin[1]}% ${pin[2]}%"></span><span class="omt">${t('onModel')}</span>` : '';
    return `<button class="pc rv" data-k="${k}"><div class="ph"><img src="${IMG(P[k].img + '-s')}" alt="${P[k][L]}" loading="lazy">${om}<span class="q">${t('quick')}</span></div><div class="nm">${P[k][L]}<span>${fmt(P[k].p)}</span></div><small>${t('cats')[P[k].c]}</small>${li >= 0 ? `<br><span class="lk">${t('inLookTag')} ${String(li + 1).padStart(2, '0')}</span>` : ''}</button>`;
  }).join('');
  [...$('#grid').children].forEach(c => {
    c.onclick = () => openPdp(c.dataset.k);
    if (RM) return; const ph = c.querySelector('.ph');
    c.addEventListener('pointermove', e => { const r = ph.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; ph.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(0)`; });
    c.addEventListener('pointerleave', () => { ph.style.transform = ''; });
  });
  [...$('#grid').children].forEach(c => c.addEventListener('pointermove', e => { const r = c.querySelector('.ph').getBoundingClientRect(); c.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%'); c.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%'); }));
  reveal();
}

/* ---------- PDP drawer ---------- */
let pk = null, psz = null;
function openPdp(k) {
  pk = k; psz = null; const p = P[k];
  $('#pdpIdx').textContent = `${String(KEYS.indexOf(k) + 1).padStart(2, '0')} / ${KEYS.length}`;
  $('#pdpImg').src = IMG(p.img); $('#pdpImg').alt = p[L];
  $('#pdpName').textContent = p[L]; $('#pdpPrice').textContent = fmt(p.p); $('#pdpDesc').textContent = p.d[L];
  $('#sizes').style.gridTemplateColumns = p.s.length === 1 ? '1fr' : 'repeat(3,1fr)';
  $('#sizes').innerHTML = p.s.map(s => `<button>${s}</button>`).join('');
  [...$('#sizes').children].forEach(b => b.onclick = () => { psz = b.textContent; [...$('#sizes').children].forEach(x => x.classList.toggle('on', x === b)); updPdp(); });
  if (p.s.length === 1) { psz = p.s[0]; $('#sizes').children[0].classList.add('on'); }
  updPdp(); open('#pdp');
}
function updPdp() { const b = $('#pdpAdd'); b.disabled = !psz; b.classList.remove('ok'); b.textContent = psz ? `${t('toBag')} · ${fmt(P[pk].p)}` : t('pick'); }
$('#pdpAdd').onclick = () => { if (!psz) return; bag.push({ k: pk, s: psz }); saveBag(); renderBag(); fly($('#pdpImg'), 0); const b = $('#pdpAdd'); b.classList.add('ok'); b.textContent = t('inBag'); toast(t('inBag')); };
const ph = $('#pdpPh');
ph.addEventListener('pointermove', e => { if (RM) return; const r = ph.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; $('#pdpImg').style.transform = `scale(1.12) translate(${-x * 6}%,${-y * 6}%)`; });
ph.addEventListener('pointerleave', () => { $('#pdpImg').style.transform = ''; });

/* ---------- bag ---------- */
function bagTotals() {
  const sum = bag.reduce((a, b) => a + P[b.k].p, 0);
  // 15% off items that were added as a full look (2+ items from the same look)
  const byLook = {}; bag.forEach(b => { if (b.look !== undefined) (byLook[b.look] = byLook[b.look] || []).push(b); });
  let disc = 0; Object.values(byLook).forEach(g => { if (g.length >= 2) disc += g.reduce((a, b) => a + P[b.k].p, 0) * .15; });
  disc = Math.round(disc / 100) * 100; return { sum, disc, total: sum - disc };
}
function renderBag() {
  $('#bagN').textContent = bag.length;
  if (!bag.length) { $('#bagList').innerHTML = `<p class="empty">${t('empty')}</p>`; $('#bagF').innerHTML = ''; return; }
  $('#bagList').innerHTML = bag.map((b, i) => `<div class="bi"><img src="${IMG(P[b.k].img + '-s')}" alt=""><div><b>${P[b.k][L]}</b><small>${t('sz')}: ${b.s}${b.look !== undefined ? ' · ' + t('look').toLowerCase() + ' ' + String(b.look + 1).padStart(2, '0') : ''}</small><br><button class="rm" data-i="${i}">${t('rm')}</button></div><span>${fmt(P[b.k].p)}</span></div>`).join('');
  [...$('#bagList').querySelectorAll('.rm')].forEach(r => r.onclick = () => { bag.splice(+r.dataset.i, 1); saveBag(); renderBag(); });
  const { sum, disc, total } = bagTotals();
  const msg = encodeURIComponent((L === 'kk' ? 'Сәлеметсіз бе! KÖSHE (демо) тапсырысы:\n' : 'Здравствуйте! Заказ KÖSHE (демо):\n') + bag.map(b => `• ${P[b.k][L]} — ${b.s} — ${fmt(P[b.k].p)}`).join('\n') + `\n${t('total')}: ${fmt(total)}`);
  $('#bagF').innerHTML = `<div class="bundle" style="border:0;padding:0"><div class="row"><span>${t('sub2')}</span><span>${fmt(sum)}</span></div>${disc ? `<div class="row s"><span>${t('bundleNote')}</span><span>−${fmt(disc)}</span></div>` : ''}<div class="row t"><span>${t('total')}</span><span>${fmt(total)}</span></div></div><a class="cta" href="https://wa.me/77066979772?text=${msg}" target="_blank" rel="noopener">${t('checkout')}</a>`;
}
$('#bagBtn').onclick = () => { renderBag(); open('#bag'); };

/* ---------- drawers / toast / i18n ---------- */
let lastFocus = null;
function open(sel) { closeAll(true); lastFocus = document.activeElement; const d = $(sel); d.classList.add('on'); d.setAttribute('aria-hidden', 'false'); $('#scrim').classList.add('on'); document.body.style.overflow = 'hidden'; setTimeout(() => d.querySelector('[data-close]').focus(), 50); }
function closeAll(silent) { document.querySelectorAll('.drawer.on').forEach(d => { d.classList.remove('on'); d.setAttribute('aria-hidden', 'true'); }); $('#scrim').classList.remove('on'); document.body.style.overflow = ''; if (!silent && lastFocus) lastFocus.focus(); }
$('#scrim').onclick = () => closeAll(); document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => closeAll());
let tt; function toast(s) { const e = $('#toast'); e.textContent = s; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 1600); }
function setLang(l) {
  L = l; document.documentElement.lang = l === 'kk' ? 'kk' : 'ru';
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === l));
  document.querySelectorAll('[data-t]').forEach(e => { const v = T[l][e.dataset.t]; if (typeof v === 'string') e.innerHTML = v; });
  renderSide(); renderNav(); renderFilters(); renderGrid(); renderBag();
  if (pk && $('#pdp').classList.contains('on')) { const p = P[pk]; $('#pdpName').textContent = p[L]; $('#pdpDesc').textContent = p.d[L]; updPdp(); }
}
document.querySelectorAll('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));

/* ---------- effects: fly-to-bag, reveal, marquee, progress ---------- */
function fly(src, delay) {
  if (RM || !src) return; const r = src.getBoundingClientRect(), tgt = $('#bagBtn').getBoundingClientRect();
  const im = document.createElement('img'); im.src = src.currentSrc || src.src; im.className = 'fly'; im.alt = '';
  const sz = Math.min(110, Math.max(56, r.width * .5)); Object.assign(im.style, { left: (r.left + r.width / 2 - sz / 2) + 'px', top: (r.top + r.height / 2 - sz / 2) + 'px', width: sz + 'px', height: sz + 'px' });
  document.body.appendChild(im);
  const dx = tgt.left + tgt.width / 2 - (r.left + r.width / 2), dy = tgt.top + tgt.height / 2 - (r.top + r.height / 2);
  const an = im.animate([{ transform: 'translate(0,0) scale(1) rotate(0)', opacity: 1 }, { transform: `translate(${dx * .5}px,${dy * .5 - 120}px) scale(.7) rotate(-8deg)`, opacity: 1, offset: .55 }, { transform: `translate(${dx}px,${dy}px) scale(.15) rotate(6deg)`, opacity: .2 }], { duration: 800, delay, easing: 'cubic-bezier(.3,.1,.3,1)', fill: 'both' });
  an.onfinish = () => { im.remove(); const b = $('#bagBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); };
}
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
function reveal() { document.querySelectorAll('.rv:not(.in)').forEach((el, i) => { el.style.setProperty('--d', (i % 4) * .07 + 's'); io ? io.observe(el) : el.classList.add('in'); }); }
document.querySelectorAll('#infoGrid > div').forEach(d => d.classList.add('rv'));
{
  const words = ['KÖSHE', 'ТАРАЗ', 'STREETWEAR', 'ОЮ', 'KÖSHE', 'ОБРАЗЫ', 'ДАЛА'];
  const unit = words.map((w, i) => i % 3 === 1 ? `<b>${w}</b>` : i % 3 === 2 ? `<i>✦</i><span>${w}</span>` : `<span>${w}</span>`).join('');
  const mq = $('#mq'); mq.innerHTML = unit + unit;
  let x = 0, v = 0, lastY = scrollY;
  const tick = () => { const y = scrollY; v += (y - lastY) * .08; lastY = y; v *= .9; x -= .6 + Math.abs(v); const w = mq.scrollWidth / 2; if (-x > w) x += w; mq.style.transform = `translateX(${x}px) skewX(${Math.max(-12, Math.min(12, -v * 1.5))}deg)`;
    $('#prog').style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`; requestAnimationFrame(tick); };
  if (!RM) requestAnimationFrame(tick);
}
reveal();

layout(); setLang('ru');
})();
