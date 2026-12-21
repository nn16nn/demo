import { icon } from './icons.js';

const $ = (s, r = document) => r.querySelector(s);
const fmt = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₸';
const WA = '77000000000';

document.querySelectorAll('[data-ic]').forEach(e => { e.outerHTML = icon(e.dataset.ic); });

const CATS = [
  { id: 'hair', n: 'Шаш', ic: 'scissors', d: 'Қию, бояу, Airtouch, сәндеу' },
  { id: 'nails', n: 'Тырнақ', ic: 'hand', d: 'Маникюр, педикюр, ұзарту' },
  { id: 'face', n: 'Бет күтімі', ic: 'droplets', d: 'Тазалау, пилинг, массаж' },
  { id: 'brows', n: 'Қас пен кірпік', ic: 'eye', d: 'Ламинация, ұзарту, бояу' },
  { id: 'make', n: 'Макияж', ic: 'palette', d: 'Күндізгі, кешкі, той' },
  { id: 'gift', n: 'Сертификат', ic: 'gift', d: 'Сыйлыққа — кез келген сома', href: '#/gift' }
];
const SV = [
  ['hair', 'Әйел шашын қию', 60, 7000], ['hair', 'Бір түске бояу', 120, 18000], ['hair', 'Airtouch', 270, 45000], ['hair', 'Сәндеу', 45, 6000],
  ['nails', 'Маникюр + гель-лак', 90, 8000], ['nails', 'Педикюр', 120, 10000], ['nails', 'Тырнақ ұзарту', 150, 14000],
  ['face', 'Бет тазалау', 90, 15000], ['face', 'Пилинг', 45, 12000], ['face', 'Бет массажы', 40, 9000],
  ['brows', 'Қас ламинациясы', 60, 7000], ['brows', 'Кірпік ламинациясы', 75, 9000], ['brows', 'Кірпік ұзарту', 120, 12000],
  ['make', 'Күндізгі макияж', 60, 10000], ['make', 'Кешкі және той макияжы', 90, 18000]
].map(([c, n, m, p], i) => ({ i, c, n, m, p }));
const MS = [
  { n: 'Айгерім', r: 'Шаш стилисті', c: ['hair'] },
  { n: 'Дана', r: 'Тырнақ шебері', c: ['nails'] },
  { n: 'Мадина', r: 'Косметолог', c: ['face'] },
  { n: 'Әсел', r: 'Қас пен кірпік шебері', c: ['brows'] },
  { n: 'Жанар', r: 'Визажист, шаш сәндеу', c: ['make', 'hair'] }
];
const dur = m => m >= 60 ? `${Math.floor(m / 60)} сағ${m % 60 ? ' ' + (m % 60) + ' мин' : ''}` : m + ' мин';
const catName = id => CATS.find(c => c.id === id).n;

// deterministic "busy" slots per master/day
const TIMES = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'];
const busy = (mi, day, t) => ((mi * 7 + day * 3 + TIMES.indexOf(t) * 5) % 9) < 3;
const DOW = ['Жс', 'Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб'];
const days = Array.from({ length: 7 }, (_, k) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + k); return d; });
const nowH = () => new Date().getHours();
const freeTimes = (mi, k) => TIMES.filter(t => !busy(mi, days[k].getDate(), t) && !(k === 0 && parseInt(t) <= nowH()));

/* Home */
$('#cats').innerHTML = CATS.map(c => `<a class="cat" href="${c.href || '#/services?c=' + c.id}">${icon(c.ic)}<h3>${c.n}</h3><p>${c.d}</p></a>`).join('');
function today() {
  const list = [];
  MS.forEach((m, mi) => { const f = freeTimes(mi, 0)[0] || freeTimes(mi, 1)[0]; if (f) list.push([m, mi, f, freeTimes(mi, 0).length ? 'бүгін' : 'ертең']); });
  $('#todaySlots').innerHTML = list.slice(0, 4).map(([m, mi, t, w]) => `<div class="slot"><span>${m.n} · ${m.r.split(',')[0]}</span><span><b>${t}</b> <em>${w}</em></span></div>`).join('');
}
today();

/* Services */
let fc = 'all';
$('#filt').innerHTML = [['all', 'Барлығы'], ...CATS.filter(c => !c.href).map(c => [c.id, c.n])].map(([id, n]) => `<button data-c="${id}">${n}</button>`).join('');
$('#filt').onclick = e => { const b = e.target.closest('button'); if (!b) return; fc = b.dataset.c; svc(); };
$('#q').oninput = svc;
function svc() {
  $('#filt').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.c === fc));
  const q = $('#q').value.trim().toLowerCase();
  const rows = SV.filter(s => (fc === 'all' || s.c === fc) && (!q || s.n.toLowerCase().includes(q)));
  $('#svc').innerHTML = rows.length ? rows.map(s => `<tr><td><b style="font-weight:500">${s.n}</b></td><td class="d"><span class="tag">${catName(s.c)}</span></td><td class="d" style="color:var(--mu)">${dur(s.m)}</td><td class="p">${fmt(s.p)}</td><td style="text-align:right"><button data-s="${s.i}">Жазылу</button></td></tr>`).join('')
    : `<tr><td colspan="5" class="empty">Ештеңе табылмады. Басқа сөзбен іздеп көріңіз.</td></tr>`;
}
$('#svc').onclick = e => { const b = e.target.closest('button[data-s]'); if (!b) return; B = { s: +b.dataset.s, m: null, d: 0, t: null, step: 1 }; location.hash = '#/book'; };

/* Masters */
$('#ms').innerHTML = MS.map((m, mi) => `<div class="ms"><div class="av">${m.n[0]}</div><h3>${m.n}</h3><p>${m.r}</p><div class="free">${freeTimes(mi, 0).slice(0, 3).map(t => `<span>Бүгін ${t}</span>`).join('') || freeTimes(mi, 1).slice(0, 3).map(t => `<span>Ертең ${t}</span>`).join('')}</div><div style="margin-top:16px"><a class="btn g" href="#/book" data-m="${mi}">Осы шеберге жазылу</a></div></div>`).join('');
$('#ms').onclick = e => { const a = e.target.closest('[data-m]'); if (!a) return; const mi = +a.dataset.m; const s = SV.find(x => MS[mi].c.includes(x.c)); B = { s: s.i, m: mi, d: 0, t: null, step: 3 }; };

/* Booking wizard */
let B = { s: null, m: null, d: 0, t: null, step: 1, name: '', phone: '' };
function wz() {
  $('#steps').innerHTML = [1, 2, 3, 4].map(i => `<span class="${i <= B.step ? 'on' : ''}"></span>`).join('');
  const box = $('#wz'); let h = '';
  if (B.step === 1) {
    h = `<h3>1. Қызметті таңдаңыз</h3><div class="opts">${SV.map(s => `<button class="opt ${B.s === s.i ? 'on' : ''}" data-s="${s.i}"><span>${s.n}<br><small>${catName(s.c)} · ${dur(s.m)}</small></span><b>${fmt(s.p)}</b></button>`).join('')}</div>`;
  } else if (B.step === 2) {
    const s = SV[B.s]; const ok = MS.map((m, mi) => [m, mi]).filter(([m]) => m.c.includes(s.c));
    h = `<h3>2. Шеберді таңдаңыз</h3><div class="opts">${ok.map(([m, mi]) => `<button class="opt ${B.m === mi ? 'on' : ''}" data-m="${mi}"><span>${m.n}<br><small>${m.r}</small></span>${icon('user')}</button>`).join('')}</div>`;
  } else if (B.step === 3) {
    h = `<h3>3. Күн мен уақыт</h3><div class="days">${days.map((d, k) => `<button class="${B.d === k ? 'on' : ''}" data-d="${k}"><small>${k === 0 ? 'Бүгін' : DOW[d.getDay()]}</small>${d.getDate()}</button>`).join('')}</div>
      <div class="times">${TIMES.map(t => { const off = !freeTimes(B.m, B.d).includes(t); return `<button ${off ? 'disabled' : ''} class="${B.t === t ? 'on' : ''}" data-t="${t}">${t}</button>`; }).join('')}</div>
      ${freeTimes(B.m, B.d).length ? '' : '<p class="sub" style="font-size:15px">Бұл күні бос уақыт жоқ — басқа күнді таңдаңыз.</p>'}`;
  } else if (B.step === 4) {
    h = `<h3>4. Байланыс деректері</h3><label>Атыңыз<input id="fn" autocomplete="name" value="${B.name}"></label><label>Телефон<input id="fp" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 7__ ___ __ __" value="${B.phone}"></label><p id="err" style="color:#b3423a;font-size:14px;min-height:20px"></p>`;
  } else {
    const s = SV[B.s], d = days[B.d];
    h = `<div class="done">${icon('check')}<p class="sub" style="margin:0 auto">Жазылу дайын</p><b>${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')} · ${B.t}</b><p class="sub" style="margin:0 auto 22px">${s.n}, шебер ${MS[B.m].n}. Растауды WhatsApp-қа жібереміз.</p><a class="btn p" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent(`Сәлеметсіз бе! NAZIK: ${s.n}, ${MS[B.m].n}, ${d.getDate()}.${d.getMonth() + 1} ${B.t}. Аты: ${B.name}, тел: ${B.phone}`)}">WhatsApp-та растау</a> <button class="btn g" id="again">Тағы жазылу</button></div>`;
  }
  if (B.step <= 4) h += `<div class="nav2">${B.step > 1 ? '<button class="btn g" id="back">Артқа</button>' : '<span></span>'}<button class="btn p" id="next">${B.step === 4 ? 'Жазылуды растау' : 'Келесі'}${icon('arrow-right')}</button></div>`;
  box.innerHTML = h;
  const nx = $('#next'); if (nx) nx.disabled = !canNext(), nx.style.opacity = canNext() ? 1 : .45;
  sum();
}
const canNext = () => B.step === 1 ? B.s !== null : B.step === 2 ? B.m !== null : B.step === 3 ? !!B.t : true;
function sum() {
  const s = B.s !== null ? SV[B.s] : null, d = days[B.d];
  $('#sumdl').innerHTML = `<dt>Қызмет</dt><dd>${s ? s.n : '—'}</dd><dt>Ұзақтығы</dt><dd>${s ? dur(s.m) : '—'}</dd><dt>Шебер</dt><dd>${B.m !== null ? MS[B.m].n : '—'}</dd><dt>Күні</dt><dd>${B.t ? `${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')}, ${B.t}` : '—'}</dd>`;
  $('#sumP').textContent = s ? fmt(s.p) : '0 ₸';
}
$('#wz').addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.s !== undefined) { B.s = +t.dataset.s; if (B.m !== null && !MS[B.m].c.includes(SV[B.s].c)) B.m = null; }
  else if (t.dataset.m !== undefined) { B.m = +t.dataset.m; B.t = null; }
  else if (t.dataset.d !== undefined) { B.d = +t.dataset.d; B.t = null; }
  else if (t.dataset.t !== undefined) B.t = t.dataset.t;
  else if (t.id === 'back') B.step--;
  else if (t.id === 'again') B = { s: null, m: null, d: 0, t: null, step: 1, name: '', phone: '' };
  else if (t.id === 'next') {
    if (B.step === 4) {
      B.name = $('#fn').value.trim(); B.phone = $('#fp').value.trim();
      if (B.name.length < 2) { $('#err').textContent = 'Атыңызды жазыңыз.'; $('#fn').focus(); return; }
      if (B.phone.replace(/\D/g, '').length < 10) { $('#err').textContent = 'Телефонды толық жазыңыз, мысалы +7 701 123 45 67.'; $('#fp').focus(); return; }
    }
    if (!canNext()) return;
    B.step++;
  } else return;
  if (B.step === 2) { const ok = MS.map((m, i) => i).filter(i => MS[i].c.includes(SV[B.s].c)); if (ok.length === 1 && B.m === null) B.m = ok[0]; }
  wz();
});
$('#wz').addEventListener('input', e => { if (e.target.id === 'fn') B.name = e.target.value; if (e.target.id === 'fp') B.phone = e.target.value; });

/* Gift */
const AM = [10000, 20000, 30000, 50000], SW = ['#3f5b4c', '#151816', '#9a6b3c', '#7b3f55'];
let G = { a: 20000, c: 0 };
function gift() {
  $('#amts').innerHTML = AM.map(a => `<button class="${G.a === a ? 'on' : ''}" data-a="${a}">${fmt(a)}</button>`).join('');
  $('#sw').innerHTML = SW.map((c, i) => `<button aria-label="Түс ${i + 1}" style="background:${c}" class="${G.c === i ? 'on' : ''}" data-c="${i}"></button>`).join('');
  $('#gc').style.background = `linear-gradient(140deg, ${SW[G.c]}, ${SW[G.c]}dd)`;
  $('#gAmt').textContent = fmt(G.a);
  const to = $('#gName').value.trim(), msg = $('#gMsg').value.trim();
  $('#gTo').textContent = [to && 'Кімге: ' + to, msg].filter(Boolean).join(' · ') || 'Кімге: жақын адамыңызға';
  $('#gBuy').href = `https://wa.me/${WA}?text=${encodeURIComponent(`Сәлеметсіз бе! NAZIK сертификаты: ${fmt(G.a)}. ${to ? 'Кімге: ' + to + '. ' : ''}${msg}`)}`;
}
$('#amts').onclick = e => { const b = e.target.closest('[data-a]'); if (b) { G.a = +b.dataset.a; gift(); } };
$('#sw').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { G.c = +b.dataset.c; gift(); } };
$('#gName').oninput = gift; $('#gMsg').oninput = gift;
gift();

/* Contact */
const DN = ['Дүйсенбі', 'Сейсенбі', 'Сәрсенбі', 'Бейсенбі', 'Жұма', 'Сенбі', 'Жексенбі'];
const wd = (new Date().getDay() + 6) % 7;
$('#hrs').innerHTML = DN.map((d, i) => `<div class="${i === wd ? 'now' : ''}"><span>${d}</span><span>${i === 6 ? '11:00–19:00' : '10:00–21:00'}</span></div>`).join('');
const h = new Date().getHours(), open = wd === 6 ? h >= 11 && h < 19 : h >= 10 && h < 21;
$('#st').classList.toggle('c', !open); $('#st span').textContent = open ? 'Қазір ашық' : 'Қазір жабық';

/* Router */
const nav = $('#nav'), bur = $('#burger');
bur.onclick = () => { const o = nav.classList.toggle('open'); bur.setAttribute('aria-expanded', o); };
function route() {
  const raw = location.hash.slice(1) || '/'; const [p, qs] = raw.split('?');
  const path = document.querySelector(`.page[data-r="${p}"]`) ? p : '/';
  document.querySelectorAll('.page').forEach(s => s.classList.toggle('on', s.dataset.r === path));
  nav.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + path));
  nav.classList.remove('open'); bur.setAttribute('aria-expanded', 'false');
  if (path === '/services') { const c = new URLSearchParams(qs || '').get('c'); if (c) fc = c; svc(); }
  if (path === '/book') wz();
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route); route();
