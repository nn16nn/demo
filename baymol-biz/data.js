export const WA = '77025643221';
export const U = (id, w = 900) => (location.search.includes('local') ? `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 3 4'%3E%3Crect width='3' height='4' fill='%23d9b8c2'/%3E%3C/svg%3E` : `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`);
export const P = [
  { n: 'Күзгі топтама', d: 'Пиджак пен шалбар, жұмсақ мата', p: 45000, s: ['S', 'M', 'L'], c: 'set', img: 'photo-1616847220575-31b062a4cd05', isNew: true },
  { n: 'Пальто «Дала»', d: 'Жүнді, белбеуі бар', p: 38000, s: ['42', '44', '46', '48'], c: 'coat', img: 'photo-1539533113208-f6df8cc8b543', isNew: true },
  { n: 'Тренч «Жетісу»', d: 'Жеңіл, күз бен көктемге', p: 32000, s: ['S', 'M', 'L'], c: 'coat', img: 'photo-1618244972963-dbee1a7edc95' },
  { n: 'Кешкі көйлек', d: 'Қара, ұзын етек', p: 22000, s: ['S', 'M'], c: 'dress', img: 'photo-1619794724492-651397287d94' },
  { n: 'Терракота көйлек', d: 'Мақта, күнделікті', p: 15000, s: ['S', 'M'], c: 'dress', img: 'photo-1789110853833-bc1a883da2d6' },
  { n: 'Кашемир свитер', d: 'Сұр және бежевый түсте', p: 25000, s: ['S', 'M', 'L'], c: 'knit', img: 'photo-1773747310674-b42a55d72003', isNew: true },
  { n: 'Жылы свитер', d: 'Көк, кең пішім', p: 12000, s: ['S', 'M', 'L'], c: 'knit', img: 'photo-1580331451062-99ff652288d7' },
  { n: 'Пиджак «Көкжиек»', d: 'Классикалық пішім', p: 28000, s: ['42', '44', '46', '48'], c: 'set', img: 'photo-1620235227811-3f1361163d14' }
];
export const CATS = [['all', 'Барлығы'], ['set', 'Топтамалар'], ['coat', 'Пальто'], ['dress', 'Көйлек'], ['knit', 'Свитер']];
export const tg = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₸';
export const wa = t => `https://wa.me/${WA}?text=` + encodeURIComponent(t);
export const LOGO = `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#d63d6f"/><path d="M20 12.5a2.6 2.6 0 1 1 2.6 2.6c-1.3.4-2.6 1.2-2.6 2.6M20 17.7 9.5 25.2c-.8.6-.4 1.8.6 1.8h19.8c1 0 1.4-1.2.6-1.8Z" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
