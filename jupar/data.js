export const WA = '77000000000'; // демо: нақты сайтта дүкеннің нөмірі
export const wa = t => `https://wa.me/${WA}?text=` + encodeURIComponent(t);
export const tg = n => new Intl.NumberFormat('ru-RU').format(Math.round(n)) + ' ₸';
export const U = (id, w = 1000) => `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;

export const LOGO = `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#ff2d78"/><path d="M20 30V19" stroke="#fff5ef" stroke-width="2" stroke-linecap="round"/><path d="M20 26c-3.5 0-6-2-6.5-4.5 3 .2 5.3 1.6 6.5 4.5Z" fill="#ffd23f"/><path d="M13 11.5c2.2 1 3.8 2.6 4.6 4.6 1-2.6 1.6-5 2.4-7.6.8 2.6 1.4 5 2.4 7.6.8-2 2.4-3.6 4.6-4.6.4 5.2-2.2 8.9-7 9.5-4.8-.6-7.4-4.3-7-9.5Z" fill="#fff5ef"/></svg>`;

const I = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICON = {
  cam: I('<path d="M4 8h3l2-2.5h6L17 8h3v11H4Z"/><circle cx="12" cy="13" r="3.5"/>'),
  truck: I('<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
  clock: I('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  wa: I('<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7Z"/><path d="M9 9.5c.3 2.6 2.4 4.9 5.2 5.4l1.2-1.3-1.7-1-1 .7a4 4 0 0 1-2-2l.6-1-1-1.7Z"/>'),
  plus: I('<path d="M12 5v14M5 12h14"/>'),
  minus: I('<path d="M5 12h14"/>'),
  bag: I('<path d="M5 8h14l-1 12H6Z"/><path d="M9 8a3 3 0 0 1 6 0"/>'),
  x: I('<path d="M6 6l12 12M18 6 6 18"/>'),
  heart: I('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>'),
  arrow: I('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  leaf: I('<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z"/><path d="M5 19 13 11"/>'),
  gift: I('<path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13"/><path d="M12 7c-1.5-3-5-3-5-1s3 1 5 1c2 0 5 1 5-1s-3.5-2-5 1Z"/>')
};

export const BOUQUETS = [
  { id: 'tan', n: 'Таңғы шық', d: '15 ақ және қызғылт раушан, эвкалипт', p: 18900, cat: 'rose', img: 'photo-1523693916903-027d144a2b7d', tag: 'Хит' },
  { id: 'pion', n: 'Пион бұлты', d: '9 пион, жұмсақ қағаз орамы', p: 32000, cat: 'peony', img: 'photo-1579664872746-55e2a805d705', tag: 'Маусымдық' },
  { id: 'kok', n: 'Көктем', d: '25 қызғылт қызғалдақ, лента', p: 14500, cat: 'tulip', img: 'photo-1586554978186-deffc54a0a5c' },
  { id: 'jalyn', n: 'Қызыл жалын', d: '51 қызыл раушан, 60 см', p: 45000, cat: 'rose', img: 'photo-1518709779341-56cf4535e94b', tag: 'Ұсыныс айту' },
  { id: 'shab', n: 'Шабдалы', d: 'Ранункулюс пен бұтақты раушан', p: 22000, cat: 'mix', img: 'photo-1767552659473-9a541393de94' },
  { id: 'qorap', n: 'Гүл қорабы', d: 'Қораптағы раушандар, су губкасы ішінде', p: 26000, cat: 'box', img: 'photo-1560583035-79c3e11ae176' },
  { id: 'kun', n: 'Күн шуағы', d: 'Гербера, раушан және ақ гүлдер', p: 16500, cat: 'mix', img: 'photo-1589100534833-475e31a17b4e' },
  { id: 'qyz', n: 'Қызғылт сыр', d: '21 қызғылт раушан, қағаз орамы', p: 21000, cat: 'rose', img: 'photo-1680563094046-5d846e2c59d1' },
  { id: 'vaza', n: 'Вазадағы кеш', d: 'Аралас композиция, вазамен бірге', p: 24000, cat: 'mix', img: 'photo-1572454591674-2739f30d8c40' },
  { id: 'apel', n: 'Апельсин кеші', d: 'Қызғылт сары раушан мен бұтақтар', p: 17000, cat: 'mix', img: 'photo-1603178455924-ef33372953bb' },
  { id: 'sebet', n: 'Гүл себеті', d: 'Үлкен аралас композиция, себетпен', p: 29000, cat: 'box', img: 'photo-1589244159943-460088ed5c92' },
  { id: 'qyzg2', n: 'Ақ қызғалдақ', d: '31 қызғалдақ, ақ-қызыл аралас', p: 17900, cat: 'tulip', img: 'photo-1619962992057-be492a5816f6' }
];
export const CATS = [['all', 'Барлығы'], ['rose', 'Раушан'], ['peony', 'Пион'], ['tulip', 'Қызғалдақ'], ['mix', 'Аралас'], ['box', 'Қорапта']];

/* constructor: flower types with price per stem and colours for the SVG/3D preview */
export const FLOWERS = [
  { k: 'rose', n: 'Раушан', p: 900, c: '#ff2d78', c2: '#c8105a', max: 51 },
  { k: 'peony', n: 'Пион', p: 3200, c: '#ffa3c8', c2: '#ff6fa8', max: 25 },
  { k: 'tulip', n: 'Қызғалдақ', p: 550, c: '#ff5a2e', c2: '#d63a12', max: 51 },
  { k: 'ranun', n: 'Ранункулюс', p: 1400, c: '#ffb347', c2: '#f08a1c', max: 31 },
  { k: 'chry', n: 'Хризантема', p: 700, c: '#fff08a', c2: '#f5c518', max: 31 },
  { k: 'euca', n: 'Эвкалипт', p: 400, c: '#5fbf8f', c2: '#2f8a62', max: 15, green: true }
];
export const WRAPS = [
  { k: 'kraft', n: 'Крафт', c: '#d9a86c', p: 0 },
  { k: 'pink', n: 'Қызғылт', c: '#ffc2d9', p: 1000 },
  { k: 'black', n: 'Қара', c: '#2a0f1f', p: 1000 },
  { k: 'lilac', n: 'Лаванда', c: '#c9a4ff', p: 1000 }
];

export const ZONES = [
  ['Қала орталығы', 1000], ['Шағын аудандар', 1500], ['Көктал, Асса, Бектөбе', 3000]
];
export const FREE_FROM = 25000;

export const FAQ = [
  ['Букет суретте көрсетілгендей бола ма?', 'Иә, стилі мен түс гаммасы сақталады. Кейбір гүл маусымға қарай ұқсасымен ауысуы мүмкін, ол жағдайда алдын ала жазамыз. Жолға шығар алдында дайын букеттің суретін WhatsApp-қа жібереміз.'],
  ['Қанша уақытта жеткізесіздер?', 'Қала ішінде тапсырыс расталған соң 90 минут ішінде. Нақты уақытқа, мысалы сағат 18:00-ге, алдын ала тапсыруға болады.'],
  ['Алушыға сыр сақтап жеткізесіздер ме?', 'Иә. Курьер кімнен екенін айтпайды, тек ашықхатта сіз жазған сөз болады. Қаласаңыз, алушыға алдын ала қоңырау шалмаймыз.'],
  ['Төлем қалай жасалады?', 'Kaspi аударымы, Kaspi QR немесе курьерге қолма-қол. Тапсырыс WhatsApp арқылы расталады.'],
  ['Гүлді қалай ұзақ сақтаймын?', 'Сабағын 2 см қиғаш кесіп, салқын суға салыңыз, суды күнде ауыстырыңыз. Букетпен бірге күтім карточкасын береміз.']
];
