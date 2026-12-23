import { icon } from './icons.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tg = n => new Intl.NumberFormat('ru-RU').format(Math.round(n)) + ' ₸';
const num = n => new Intl.NumberFormat('ru-RU').format(n);
let L = 'ru';
try { L = localStorage.getItem('wa_lang') || 'ru'; } catch (e) {}

const T = {
  ru: { chats: 'Чаты', managers: 'Менеджеры', analytics: 'Аналитика', finance: 'Финансы', botset: 'Настройки бота', aion: 'ИИ отвечает', demo: 'Демо-панель с тестовыми данными. Сделано', online: 'WhatsApp подключён',
    search: 'Поиск по имени или номеру', all: 'Все', unread: 'Непрочитанные', aiT: 'ИИ', mgT: 'Менеджер', ordT: 'Заказ',
    pick: 'Выберите чат слева', pickSub: 'ИИ отвечает клиентам 24/7, а менеджер подключается, когда нужно',
    write: 'Напишите сообщение…', aiOn: 'ИИ ведёт этот диалог', aiOff: 'Диалог ведёт менеджер', takeOver: 'Взять на себя', giveAi: 'Вернуть ИИ', order: 'Оформить заказ',
    today: 'Сегодня', bot: 'ИИ-ассистент', you: 'Менеджер', subChats: n => `${n} диалогов · ${num(Math.round(n * .82))} закрыто ИИ`,
    subMg: 'Кто на смене и сколько закрыл', subAn: 'Последние 7 дней', subFin: 'Декабрь 2026', subBot: 'Чему учить ассистента',
    k1: 'Диалогов', k2: 'Ответил ИИ', k3: 'Конверсия в заказ', k4: 'Ср. время ответа', vs: 'к прошлой неделе',
    msgDay: 'Сообщения по дням', top: 'Частые вопросы', funnel: 'Воронка', f1: 'Написали', f2: 'Получили ответ', f3: 'Выбрали товар', f4: 'Оформили заказ',
    rev: 'Выручка', pays: n => `${n} оплат`, aiCost: 'Расход на ИИ', aiCostD: (a, b) => `${a} ответов бота · ${b}`, bal: 'Баланс API', balD: 'хватит ~на 40 дней', avg: 'Средний чек',
    trx: 'Последние оплаты', client: 'Клиент', item: 'Товар', sum: 'Сумма', when: 'Когда',
    addMg: 'Добавить менеджера', name: 'Имя', phone: 'Телефон', role: 'Роль', save: 'Сохранить', cancel: 'Отмена', onShift: 'На смене', off: 'Не в сети',
    dChats: 'Чатов', dClosed: 'Закрыл', dTime: 'Ответ', added: 'Менеджер добавлен',
    prompt: 'Инструкция для ИИ', kb: 'База знаний', hours: 'Часы работы', model: 'Модель', saved: 'Сохранено', test: 'Проверить ассистента', testQ: 'Вопрос клиента', ask: 'Спросить',
    took: 'Вы ведёте диалог — ИИ на паузе', back2: 'ИИ снова отвечает', ordDone: 'Заказ оформлен', newMsg: 'Новое сообщение',
    roles: ['Продавец', 'Старший менеджер', 'Оператор'],
    promptV: 'Ты — вежливый консультант магазина одежды Demo Store. Отвечай коротко, на языке клиента (казахский или русский). Помогай выбрать размер, называй цену и наличие, предлагай оформить заказ. Если клиент злится или просит человека — передай менеджеру.',
    kbV: 'Доставка по городу — 1 000 ₸, бесплатно от 30 000 ₸. По Казахстану — Казпочта / СДЭК, 2–5 дней.\nОплата: Kaspi перевод, Kaspi QR, наличными.\nВозврат: 14 дней, бирки на месте.\nРазмеры: S (44–46), M (48), L (50), XL (52–54).'
  },
  kk: { chats: 'Чаттар', managers: 'Менеджерлер', analytics: 'Аналитика', finance: 'Қаржы', botset: 'Бот баптаулары', aion: 'ИИ жауап береді', demo: 'Тест деректері бар демо-панель. Жасаған', online: 'WhatsApp қосулы',
    search: 'Аты немесе нөмір бойынша іздеу', all: 'Барлығы', unread: 'Оқылмаған', aiT: 'ИИ', mgT: 'Менеджер', ordT: 'Тапсырыс',
    pick: 'Сол жақтан чатты таңдаңыз', pickSub: 'ИИ клиенттерге 24/7 жауап береді, қажет кезде менеджер қосылады',
    write: 'Хабарлама жазыңыз…', aiOn: 'Бұл диалогты ИИ жүргізіп жатыр', aiOff: 'Диалогты менеджер жүргізіп жатыр', takeOver: 'Өзім жауап беремін', giveAi: 'ИИ-ге қайтару', order: 'Тапсырыс рәсімдеу',
    today: 'Бүгін', bot: 'ИИ-көмекші', you: 'Менеджер', subChats: n => `${n} диалог · ${num(Math.round(n * .82))} ИИ жапты`,
    subMg: 'Кім ауысымда және қанша жапты', subAn: 'Соңғы 7 күн', subFin: 'Желтоқсан 2026', subBot: 'Көмекшіні неге үйрету керек',
    k1: 'Диалог', k2: 'ИИ жауап берді', k3: 'Тапсырысқа айналды', k4: 'Орташа жауап уақыты', vs: 'өткен аптамен',
    msgDay: 'Күндер бойынша хабарламалар', top: 'Жиі сұрақтар', funnel: 'Воронка', f1: 'Жазды', f2: 'Жауап алды', f3: 'Тауар таңдады', f4: 'Тапсырыс берді',
    rev: 'Түсім', pays: n => `${n} төлем`, aiCost: 'ИИ шығыны', aiCostD: (a, b) => `${a} бот жауабы · ${b}`, bal: 'API балансы', balD: '~40 күнге жетеді', avg: 'Орташа чек',
    trx: 'Соңғы төлемдер', client: 'Клиент', item: 'Тауар', sum: 'Сома', when: 'Қашан',
    addMg: 'Менеджер қосу', name: 'Аты', phone: 'Телефон', role: 'Рөлі', save: 'Сақтау', cancel: 'Бас тарту', onShift: 'Ауысымда', off: 'Желіде емес',
    dChats: 'Чат', dClosed: 'Жапты', dTime: 'Жауап', added: 'Менеджер қосылды',
    prompt: 'ИИ-ге нұсқаулық', kb: 'Білім базасы', hours: 'Жұмыс уақыты', model: 'Модель', saved: 'Сақталды', test: 'Көмекшіні тексеру', testQ: 'Клиент сұрағы', ask: 'Сұрау',
    took: 'Диалогты сіз жүргізесіз — ИИ кідірісте', back2: 'ИИ қайта жауап береді', ordDone: 'Тапсырыс рәсімделді', newMsg: 'Жаңа хабарлама',
    roles: ['Сатушы', 'Аға менеджер', 'Оператор'],
    promptV: 'Сен — Demo Store киім дүкенінің сыпайы кеңесшісісің. Қысқа, клиент тілінде (қазақша не орысша) жауап бер. Өлшем таңдауға көмектес, баға мен бар-жоғын айт, тапсырыс беруді ұсын. Клиент ашуланса не адамды сұраса — менеджерге бер.',
    kbV: 'Қала ішінде жеткізу — 1 000 ₸, 30 000 ₸-ден бастап тегін. Қазақстан бойынша — Қазпочта / СДЭК, 2–5 күн.\nТөлем: Kaspi аударым, Kaspi QR, қолма-қол.\nҚайтару: 14 күн, биркасы тұруы керек.\nӨлшемдер: S (44–46), M (48), L (50), XL (52–54).'
  }
};
const t = k => T[L][k];

/* ---------- data ---------- */
const COL = ['#c8f560', '#7fd6c2', '#f2c14e', '#f0a6ca', '#9ec5ff', '#ffb38a'];
const mk = (id, name, ph, st, un, time, msgs) => ({ id, name, ph, st, un, time, ai: st !== 'mg', msgs });
const now = new Date();
const hm = (m) => { const d = new Date(now - m * 60000); return d.toTimeString().slice(0, 5); };
let CH = [
  mk(1, 'Айбек', '+7 701 245 18 90', 'ai', 2, hm(2), [['in', 'Сәлеметсіз бе, қара пальто бар ма?', 6], ['ai', 'Сәлеметсіз бе! Иә, қара классикалық пальто бар — 54 900 ₸. Өлшеміңіз қандай?', 6], ['in', 'L болса, бойым 182', 3], ['in', 'Жеткізу Таразға қанша?', 2]]),
  mk(2, 'Дмитрий', '+7 705 330 41 27', 'ord', 0, hm(14), [['in', 'Здравствуйте, свитер серый в M есть?', 40], ['ai', 'Здравствуйте! Да, серый свитер из мериноса в M есть — 18 500 ₸. Оформить?', 40], ['in', 'Да, давайте. Доставка завтра?', 20], ['ai', 'Отлично! Доставим завтра с 12:00 до 18:00. Адрес и удобное время подскажете?', 19], ['in', 'Абая 15, после 15:00', 15], ['ai', 'Заказ оформлен ✅ Сумма 19 500 ₸ с доставкой. Оплата Kaspi при получении.', 14]]),
  mk(3, 'Жансая', '+7 777 912 05 66', 'mg', 1, hm(25), [['in', 'Күйеуіме сыйлыққа көйлек алғым келеді, бірақ өлшемін білмеймін', 60], ['ai', 'Тамаша таңдау! Бойы мен салмағын айтсаңыз, өлшемін таңдап беремін.', 59], ['in', 'Адаммен сөйлессем болады ма?', 26]]),
  mk(4, 'Тимур', '+7 702 664 73 10', 'ai', 0, hm(48), [['in', 'Возврат возможен если не подойдет?', 50], ['ai', 'Да, в течение 14 дней, если бирки на месте. Деньги вернём на Kaspi в тот же день.', 48]]),
  mk(5, 'Арман', '+7 747 118 32 54', 'ord', 0, hm(95), [['in', 'Кроссовки 43 размер ақ түсті бар ма?', 120], ['ai', 'Иә, ақ кроссовкалар 43 өлшемде бар — 32 000 ₸. Сізге жеткізейік пе?', 119], ['in', 'Иә, Kaspi QR арқылы төлеймін', 100], ['ai', 'Тапсырыс рәсімделді ✅ Kaspi QR сілтемесін жібердім.', 95]]),
  mk(6, 'Ерлан', '+7 708 403 22 19', 'ai', 3, hm(130), [['in', 'Добрый день', 135], ['in', 'Есть ли джинсы прямого кроя?', 134], ['ai', 'Добрый день! Да, прямые джинсы в синем и чёрном — 24 900 ₸. Какой размер?', 133], ['in', '32/32', 130]]),
  mk(7, 'Нұрлан', '+7 771 509 88 03', 'ai', 0, hm(240), [['in', 'Дүкен нешеге дейін ашық?', 241], ['ai', 'Күн сайын 10:00–21:00 ашықпыз. Келіңіз!', 240]]),
  mk(8, 'Сергей', '+7 700 207 61 45', 'ord', 0, hm(400), [['in', 'Мне нужен костюм на свадьбу', 420], ['ai', 'Поздравляем! Есть классические костюмы от 79 000 ₸. Подскажите рост и размер пиджака?', 419], ['in', '178, 50 размер', 410], ['ai', 'Подойдёт тёмно-синий костюм, 50R — 89 000 ₸. Забронировать примерку?', 409], ['in', 'Да', 401], ['ai', 'Забронировал примерку на завтра 18:00 ✅', 400]])
];
let MG = [
  { n: 'Асель', r: 0, on: 1, c: 12, d: 9, s: '2 мин' },
  { n: 'Марат', r: 1, on: 1, c: 8, d: 7, s: '4 мин' },
  { n: 'Дана', r: 2, on: 0, c: 5, d: 3, s: '6 мин' }
];
const DAYS = { ru: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'], kk: ['Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб', 'Жс'] };
const MSG7 = [184, 212, 196, 238, 267, 312, 254], AI7 = [151, 176, 165, 199, 221, 262, 207];
const TOPQ = { ru: [['Цена и наличие', 38], ['Размер', 27], ['Доставка', 19], ['Оплата Kaspi', 11], ['Возврат', 5]], kk: [['Баға мен бар-жоғы', 38], ['Өлшем', 27], ['Жеткізу', 19], ['Kaspi төлем', 11], ['Қайтару', 5]] };
const TRX = [['Дмитрий', 'Свитер меринос', 19500, hm(14)], ['Арман', 'Кроссовки белые', 32000, hm(95)], ['Сергей', 'Костюм 50R', 89000, hm(400)], ['Әлия', 'Рубашка оксфорд', 14900, 'вчера'], ['Олжас', 'Пальто чёрное', 54900, 'вчера']];

/* ---------- AI rules ---------- */
function aiReply(q) {
  const s = q.toLowerCase(), kk = /[әғқңөұүһі]/.test(s) || /бар ма|қанша|сәлем|рахмет|керек/.test(s);
  const R = (ru, k) => kk ? k : ru;
  if (/(достав|жеткіз|тараз|алмат|астан)/.test(s)) return R('Доставка по городу — 1 000 ₸, от 30 000 ₸ бесплатно. По Казахстану СДЭК, 2–5 дней. Оформим?', 'Қала ішінде жеткізу — 1 000 ₸, 30 000 ₸-ден бастап тегін. Қазақстан бойынша СДЭК, 2–5 күн. Рәсімдейік пе?');
  if (/(размер|өлшем|рост|бой|\b[smlx]{1,3}\b|\d{2,3})/.test(s)) return R('По вашим данным подойдёт размер L. Есть в наличии — отложить для вас?', 'Айтқаныңызға қарай L өлшемі келеді. Қоймада бар — сізге сақтап қояйын ба?');
  if (/(цена|сколько|стоит|баға|қанша)/.test(s)) return R('Цены: рубашки от 14 900 ₸, джинсы 24 900 ₸, пальто 54 900 ₸. Что вас интересует?', 'Бағалар: жейделер 14 900 ₸-ден, джинсы 24 900 ₸, пальто 54 900 ₸. Сізге не қызық?');
  if (/(kaspi|каспи|оплат|төле)/.test(s)) return R('Оплатить можно Kaspi переводом, Kaspi QR или при получении 👍', 'Kaspi аударым, Kaspi QR немесе алған кезде төлеуге болады 👍');
  if (/(возврат|қайтар|обмен|ауыстыр)/.test(s)) return R('Возврат и обмен — 14 дней, если бирки на месте.', 'Қайтару және ауыстыру — 14 күн ішінде, биркасы тұрса болды.');
  if (/(человек|менеджер|адам|оператор)/.test(s)) return null;
  if (/(привет|здравств|сәлем|салам|добрый)/.test(s)) return R('Здравствуйте! Я ИИ-консультант Demo Store 😊 Подсказать по размеру, цене или доставке?', 'Сәлеметсіз бе! Мен Demo Store ИИ-кеңесшісімін 😊 Өлшем, баға не жеткізу бойынша көмектесейін бе?');
  return R('Понял вас! Уточню детали и сразу подскажу. Можно фото или название товара?', 'Түсіндім! Нақтылап, бірден айтамын. Тауардың фотосын не атауын жібересіз бе?');
}

/* ---------- shell ---------- */
let V = 'chats', sel = null, filt = 'all', aiGlobal = true;
function paintIcons(r = document) { r.querySelectorAll('[data-ic]').forEach(e => { e.outerHTML = icon(e.dataset.ic); }); }
function i18n() {
  document.documentElement.lang = L === 'kk' ? 'kk' : 'ru';
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === L));
  $('#q').placeholder = t('search');
}
function toast(m) { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2200); }
function unread() { const n = CH.reduce((a, c) => a + c.un, 0); ['#unC', '#unM'].forEach(s => { const e = $(s); e.textContent = n || ''; e.style.display = n ? '' : 'none'; }); }
function go(v) {
  V = v;
  document.querySelectorAll('.view').forEach(s => s.classList.toggle('on', s.id === 'v-' + v));
  document.querySelectorAll('[data-v]').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  const sub = { chats: t('subChats')(1284), managers: t('subMg'), analytics: t('subAn'), finance: t('subFin'), bot: t('subBot') }[v];
  $('#ttl').textContent = t(v === 'bot' ? 'botset' : v); $('#sub').textContent = sub;
  ({ chats: renderChats, managers: renderMg, analytics: renderAn, finance: renderFin, bot: renderBot })[v]();
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-v]'); if (b) { go(b.dataset.v); return; }
  const l = e.target.closest('[data-l]'); if (l) { L = l.dataset.l; try { localStorage.setItem('wa_lang', L); } catch (er) {} i18n(); go(V); }
});
$('#mSet').onclick = () => go('bot');
$('#aiSw').onclick = () => { aiGlobal = !aiGlobal; $('#aiSw').setAttribute('aria-checked', aiGlobal); toast(aiGlobal ? t('back2') : t('aiOff')); };

/* ---------- chats ---------- */
const tagOf = c => c.st === 'ord' ? `<span class="tag ord">${t('ordT')}</span>` : c.ai ? `<span class="tag ai">${t('aiT')}</span>` : `<span class="tag mg">${t('mgT')}</span>`;
const avOf = (c, cls = '') => `<div class="av ${cls}" style="background:${COL[c.id % COL.length]}">${esc(c.name[0])}</div>`;
const last = c => c.msgs[c.msgs.length - 1];
function renderChats() {
  $('#flt').innerHTML = [['all', t('all')], ['un', t('unread')], ['ai', t('aiT')], ['mg', t('mgT')], ['ord', t('ordT')]].map(([k, n]) => `<button data-f="${k}" class="${filt === k ? 'on' : ''}">${n}</button>`).join('');
  const q = $('#q').value.trim().toLowerCase().replace(/\s/g, '');
  const rows = CH.filter(c => (!q || (c.name + c.ph).toLowerCase().replace(/\s/g, '').includes(q)) &&
    (filt === 'all' || (filt === 'un' && c.un) || (filt === 'ai' && c.ai && c.st !== 'ord') || (filt === 'mg' && !c.ai) || (filt === 'ord' && c.st === 'ord')));
  $('#items').innerHTML = rows.map(c => `<button class="it ${sel === c.id ? 'on' : ''}" data-c="${c.id}">${avOf(c)}<div style="min-width:0"><b>${esc(c.name)} <span style="color:var(--mu);font-weight:400;font-size:12.5px">${c.ph.slice(0, 7)}…</span></b><p>${last(c)[0] === 'in' ? '' : '✓ '}${esc(last(c)[1])}</p></div><div class="m"><span>${c.time}</span>${c.un ? `<span class="badge">${c.un}</span>` : tagOf(c)}</div></button>`).join('') || `<div class="empty" style="padding:40px 20px">${t('search')}: 0</div>`;
  renderConv(); unread();
}
$('#flt').onclick = e => { const b = e.target.closest('[data-f]'); if (b) { filt = b.dataset.f; renderChats(); } };
$('#q').oninput = renderChats;
$('#items').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; sel = +b.dataset.c; const c = CH.find(x => x.id === sel); c.un = 0; $('#v-chats').classList.add('open'); renderChats();
  if (aiGlobal && c.ai && last(c)[0] === 'in' && !c.pending) { c.pending = 1; const q = last(c)[1]; const ms = $('#msgs'); ms.insertAdjacentHTML('beforeend', '<div class="typing"><i></i><i></i><i></i></div>'); ms.scrollTop = ms.scrollHeight;
    setTimeout(() => { c.pending = 0; c.msgs.push(['ai', aiReply(q) || (L === 'kk' ? 'Қазір менеджерді қосамын 🙏' : 'Сейчас подключу менеджера 🙏'), hm(0)]); c.time = hm(0); renderIfChats(); }, 1500); } };
function bubble(m) {
  const [k, txt, ago] = m; const time = typeof ago === 'number' ? hm(ago) : ago;
  if (k === 'in') return `<div class="b in">${esc(txt)}<div class="meta">${time}</div></div>`;
  const ai = k === 'ai';
  return `<div class="b out ${ai ? 'ai' : ''}"><div class="who ${ai ? '' : 'mg'}">${icon(ai ? 'bot' : 'headset')}${ai ? t('bot') : t('you')}</div>${esc(txt)}<div class="meta">${time}${icon('check-check')}</div></div>`;
}
function renderConv() {
  const box = $('#conv'), c = CH.find(x => x.id === sel);
  if (!c) { box.innerHTML = `<div class="empty"><div>${icon('message-circle')}<p style="color:var(--ink);font-weight:500;margin-bottom:4px">${t('pick')}</p><p style="max-width:34ch">${t('pickSub')}</p></div></div>`; return; }
  box.innerHTML = `<div class="ch"><button class="back" id="bk" aria-label="Назад">${icon('arrow-left')}</button>${avOf(c)}<div><b>${esc(c.name)}</b><small>${c.ph}</small></div><div class="r">
    <button class="btn" id="tk">${icon(c.ai ? 'headset' : 'bot')}<span>${c.ai ? t('takeOver') : t('giveAi')}</span></button>
    <button class="btn p" id="ordB">${icon('shopping-bag')}<span>${t('order')}</span></button></div></div>
    <div class="aibar">${icon(c.ai ? 'sparkles' : 'headset')}${c.ai ? t('aiOn') : t('aiOff')}</div>
    <div class="msgs" id="msgs"><div class="day">${t('today')}</div>${c.msgs.map(bubble).join('')}</div>
    <form class="comp" id="cf"><input id="ci" placeholder="${t('write')}" autocomplete="off" aria-label="${t('write')}"><button aria-label="Send">${icon('send')}</button></form>`;
  const ms = $('#msgs'); ms.scrollTop = ms.scrollHeight;
  $('#bk').onclick = () => { $('#v-chats').classList.remove('open'); sel = null; renderChats(); };
  $('#tk').onclick = () => { c.ai = !c.ai; if (c.st !== 'ord') c.st = c.ai ? 'ai' : 'mg'; toast(c.ai ? t('back2') : t('took')); renderChats(); };
  $('#ordB').onclick = () => { c.st = 'ord'; c.msgs.push(['mg', L === 'kk' ? 'Тапсырысыңыз рәсімделді ✅ Kaspi сілтемесін жібердім.' : 'Ваш заказ оформлен ✅ Отправил ссылку на оплату Kaspi.', hm(0)]); c.time = hm(0); toast(t('ordDone')); renderChats(); };
  $('#cf').onsubmit = e => { e.preventDefault(); const v = $('#ci').value.trim(); if (!v) return; c.msgs.push(['mg', v, hm(0)]); c.time = hm(0); c.ai = false; if (c.st !== 'ord') c.st = 'mg'; renderChats(); };
}
function incoming(c, text) {
  c.msgs.push(['in', text, hm(0)]); c.time = hm(0);
  CH = [c, ...CH.filter(x => x !== c)];
  if (sel !== c.id) c.un++;
  renderIfChats();
  if (!(aiGlobal && c.ai)) return;
  const r = aiReply(text);
  if (r === null) { c.ai = false; c.st = 'mg'; c.msgs.push(['ai', L === 'kk' ? 'Қазір менеджерді қосамын, бір минут 🙏' : 'Сейчас подключу менеджера, одну минуту 🙏', hm(0)]); renderIfChats(); return; }
  if (sel === c.id) { const ms = $('#msgs'); if (ms) { ms.insertAdjacentHTML('beforeend', '<div class="typing" id="typ"><i></i><i></i><i></i></div>'); ms.scrollTop = ms.scrollHeight; } }
  setTimeout(() => { c.msgs.push(['ai', r, hm(0)]); renderIfChats(); }, 1600);
}
const renderIfChats = () => { if (V === 'chats') renderChats(); else unread(); };
const FEED = [['Гүлназ', '+7 776 300 14 88', 'Сәлеметсіз бе! Ақ жейде M өлшемі бар ма?'], ['Виктор', '+7 701 880 52 17', 'Сколько стоит доставка в Алматы?'], ['Айбек', null, 'Kaspi QR арқылы төлеуге бола ма?'], ['Ербол', '+7 707 455 09 61', 'Здравствуйте, есть зимние куртки?'], ['Мадина', '+7 778 641 27 30', 'Возврат возможен?']];
let fi = 0;
function tick() {
  const [n, ph, txt] = FEED[fi++ % FEED.length];
  let c = ph ? CH.find(x => x.ph === ph) : CH.find(x => x.name === n);
  if (!c) { c = mk(100 + fi, n, ph, 'ai', 0, hm(0), []); CH.unshift(c); }
  incoming(c, txt);
}
setTimeout(() => { tick(); setInterval(tick, 22000); }, 6000);

/* ---------- analytics ---------- */
function barsSvg() {
  const W = 640, H = 220, p = 28, max = 340, bw = (W - p * 2) / 7;
  let g = '';
  for (let i = 0; i <= 3; i++) { const y = H - 24 - (H - 44) * i / 3; g += `<line x1="${p}" x2="${W}" y1="${y}" y2="${y}" stroke="rgba(255,255,255,.06)"/><text x="0" y="${y + 4}">${Math.round(max * i / 3)}</text>`; }
  MSG7.forEach((v, i) => {
    const x = p + i * bw + bw * .2, w = bw * .6, h = (H - 44) * v / max, h2 = (H - 44) * AI7[i] / max;
    g += `<rect x="${x}" y="${H - 24 - h}" width="${w}" height="${h}" rx="6" fill="#252c37"/><rect x="${x}" y="${H - 24 - h2}" width="${w}" height="${h2}" rx="6" fill="#c8f560"/><text x="${x + w / 2}" y="${H - 6}" text-anchor="middle">${DAYS[L][i]}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('msgDay')}">${g}</svg>`;
}
function renderAn() {
  const tot = MSG7.reduce((a, b) => a + b), ai = AI7.reduce((a, b) => a + b);
  $('#v-analytics').innerHTML = `<div class="grid">
   <div class="card"><div class="l">${icon('message-circle')}${t('k1')}</div><div class="v">${num(1284)}</div><div class="d"><span class="up">+18%</span> ${t('vs')}</div></div>
   <div class="card"><div class="l">${icon('bot')}${t('k2')}</div><div class="v">${Math.round(ai / tot * 100)}%</div><div class="d"><span class="up">+4%</span> ${t('vs')}</div></div>
   <div class="card"><div class="l">${icon('shopping-bag')}${t('k3')}</div><div class="v">11,4%</div><div class="d"><span class="up">+2,1%</span> ${t('vs')}</div></div>
   <div class="card"><div class="l">${icon('clock')}${t('k4')}</div><div class="v">8 ${L === 'kk' ? 'сек' : 'сек'}</div><div class="d">${L === 'kk' ? 'бұрын менеджер — 14 мин' : 'раньше менеджер — 14 мин'}</div></div></div>
   <div class="row2"><div class="card"><h3>${t('msgDay')}<small><span class="dot" style="background:#c8f560"></span> ${t('aiT')} &nbsp;<span class="dot" style="background:#252c37"></span> ${t('all')}</small></h3>${barsSvg()}</div>
   <div class="card"><h3>${t('top')}</h3><div class="bars">${TOPQ[L].map(([n, p]) => `<div class="lbl">${n}<span>${p}%</span></div><div class="tr"><i style="width:${p * 2.4}%"></i></div>`).join('')}</div></div></div>
   <div class="row2"><div class="card"><h3>${t('funnel')}</h3><div class="fun">${[[t('f1'), 1284], [t('f2'), 1262], [t('f3'), 431], [t('f4'), 146]].map(([n, v]) => `<div style="--w:${v / 1284 * 100}%"><span>${n}</span><b>${num(v)}</b></div>`).join('')}</div></div>
   <div class="card"><h3>${L === 'kk' ? 'Тілдер' : 'Языки клиентов'}</h3><div class="bars"><div class="lbl">${L === 'kk' ? 'Қазақша' : 'Казахский'}<span>54%</span></div><div class="tr"><i style="width:54%"></i></div><div class="lbl">${L === 'kk' ? 'Орысша' : 'Русский'}<span>46%</span></div><div class="tr"><i style="width:46%"></i></div></div></div></div>`;
}

/* ---------- finance ---------- */
function renderFin() {
  const rev = TRX.reduce((a, x) => a + x[2], 0) + 1240000;
  $('#v-finance').innerHTML = `<div class="grid">
   <div class="card"><div class="l">${icon('wallet')}${t('rev')}</div><div class="v">${tg(rev)}</div><div class="d"><span class="tag ord">${t('pays')(146)}</span></div></div>
   <div class="card"><div class="l">${icon('trending-up')}${t('avg')}</div><div class="v">${tg(rev / 146)}</div><div class="d"><span class="up">+6%</span> ${t('vs')}</div></div>
   <div class="card"><div class="l">${icon('sparkles')}${t('aiCost')}</div><div class="v">$4,82</div><div class="d">${t('aiCostD')(num(1053), 'gemini-flash')}</div></div>
   <div class="card"><div class="l">${icon('circle-dot')}${t('bal')}</div><div class="v">$18,40</div><div class="d">${t('balD')}</div></div></div>
   <div class="card" style="margin-top:14px"><h3>${t('trx')}<small>Kaspi</small></h3><div style="overflow-x:auto"><table><thead><tr><th>${t('client')}</th><th>${t('item')}</th><th>${t('when')}</th><th style="text-align:right">${t('sum')}</th></tr></thead><tbody>
   ${TRX.map(([c, i, s, w]) => `<tr><td>${c}</td><td style="color:var(--mu)">${i}</td><td style="color:var(--mu)">${w === 'вчера' && L === 'kk' ? 'кеше' : w}</td><td class="n">${tg(s)}</td></tr>`).join('')}</tbody></table></div></div>
   <p style="color:var(--mu);font-size:13px;margin-top:14px">${L === 'kk' ? 'ИИ шығыны түсімнің 0,1%-інен де аз: бір жауап ≈ 2 ₸.' : 'Расход на ИИ — меньше 0,1% выручки: один ответ ≈ 2 ₸.'}</p>`;
}

/* ---------- managers ---------- */
function renderMg() {
  $('#v-managers').innerHTML = `<div style="display:flex;justify-content:flex-end;margin-bottom:14px"><button class="btn p" id="addM">${icon('plus')}${t('addMg')}</button></div>
   <div class="mgs">${MG.map((m, i) => `<div class="mg"><div class="h"><div class="av" style="background:${COL[(i + 2) % COL.length]}">${esc(m.n[0])}</div><div><b>${esc(m.n)}</b><small><span class="dot" style="background:${m.on ? 'var(--wa)' : 'var(--mu)'}"></span>${t('roles')[m.r]} · ${m.on ? t('onShift') : t('off')}</small></div>
   <button class="sw" style="margin-left:auto" role="switch" aria-checked="${!!m.on}" aria-label="${t('onShift')}" data-m="${i}"></button></div>
   <dl><div><dt>${t('dChats')}</dt><dd>${m.c}</dd></div><div><dt>${t('dClosed')}</dt><dd>${m.d}</dd></div><div><dt>${t('dTime')}</dt><dd style="font-size:15px;line-height:1.6">${m.s}</dd></div></dl></div>`).join('')}</div>`;
  $('#addM').onclick = () => dialog(`<h3>${t('addMg')}<button id="dx" aria-label="${t('cancel')}">${icon('x')}</button></h3>
   <form id="mf"><label>${t('name')}<input id="mn" required minlength="2"></label><label>${t('phone')}<input id="mp" type="tel" placeholder="+7 7__ ___ __ __"></label>
   <label>${t('role')}<select id="mr">${t('roles').map((r, i) => `<option value="${i}">${r}</option>`).join('')}</select></label>
   <div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="btn" id="dc">${t('cancel')}</button><button class="btn p">${t('save')}</button></div></form>`, () => {
    $('#mf').onsubmit = e => { e.preventDefault(); MG.push({ n: $('#mn').value.trim(), r: +$('#mr').value, on: 1, c: 0, d: 0, s: '—' }); closeDlg(); toast(t('added')); renderMg(); };
  });
  $('#v-managers').querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const m = MG[+b.dataset.m]; m.on = m.on ? 0 : 1; renderMg(); });
}
function dialog(html, after) { $('#dlgBox').innerHTML = html; $('#dlg').classList.add('on'); after && after(); $('#dlgBox').querySelector('input,select,button')?.focus(); const x = () => closeDlg(); $('#dx') && ($('#dx').onclick = x); $('#dc') && ($('#dc').onclick = x); }
function closeDlg() { $('#dlg').classList.remove('on'); }
$('#dlg').onclick = e => { if (e.target.id === 'dlg') closeDlg(); };
addEventListener('keydown', e => { if (e.key === 'Escape') closeDlg(); });

/* ---------- bot settings ---------- */
function renderBot() {
  $('#v-bot').innerHTML = `<div class="lang mob-only" style="margin-bottom:14px;width:160px"><button data-l="ru" class="${L === 'ru' ? 'on' : ''}">RU</button><button data-l="kk" class="${L === 'kk' ? 'on' : ''}">KZ</button></div><div class="bot"><div class="card"><label>${t('prompt')}<textarea id="bp">${esc(t('promptV'))}</textarea></label><label>${t('kb')}<textarea id="bk2" style="min-height:150px">${esc(t('kbV'))}</textarea></label>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label>${t('hours')}<select><option>24/7</option><option>10:00–21:00</option></select></label><label>${t('model')}<select><option>Gemini Flash</option><option>GPT-4o mini</option><option>Claude Haiku</option></select></label></div>
   <button class="btn p" id="bs">${icon('check')}${t('save')}</button></div>
   <div class="card"><h3>${t('test')}</h3><form id="tf" style="display:flex;gap:8px;margin-bottom:14px"><input id="tq" style="flex:1;background:var(--s2);border:0;border-radius:12px;padding:11px 12px;outline:0" placeholder="${t('testQ')}" value="${L === 'kk' ? 'Таразға жеткізу бар ма?' : 'Есть доставка в Тараз?'}"><button class="btn p">${t('ask')}</button></form><div id="ta" class="msgs" style="padding:0;min-height:120px"></div></div></div>`;
  $('#bs').onclick = () => toast(t('saved'));
  $('#tf').onsubmit = e => { e.preventDefault(); const q = $('#tq').value.trim(); if (!q) return; const a = $('#ta');
    a.insertAdjacentHTML('beforeend', `<div class="b in">${esc(q)}</div><div class="typing"><i></i><i></i><i></i></div>`);
    setTimeout(() => { a.querySelector('.typing')?.remove(); a.insertAdjacentHTML('beforeend', bubble(['ai', aiReply(q) || (L === 'kk' ? 'Менеджерге беремін 🙏' : 'Передаю менеджеру 🙏'), hm(0)])); }, 1100); };
}

paintIcons(); i18n(); go('chats');
window.__wa = { tick, go };
