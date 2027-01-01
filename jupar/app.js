import { animate, stagger, splitText } from './anime.esm.min.js';
import { intro, cursor, magnetic, progressBar, revealHeads, reveal, images, marquee, tilt, floaters, fxCSS, reduce } from './fx.js';
import { BOUQUETS, CATS, FLOWERS, WRAPS, ZONES, FAQ, ICON, LOGO, U, tg, wa } from './data.js';
import { setupBouquet, drawBouquet } from './bouquet.js';
const M = window.Motion, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
document.head.insertAdjacentHTML('beforeend', `<style>${fxCSS}.fx-prog{background:#ff2d78}</style>`); document.body.classList.add('fx-hide-cursor');

$('#lg').innerHTML = LOGO; $('#icw1').outerHTML = ICON.wa;
$('#t1').outerHTML = ICON.cam; $('#t2').outerHTML = ICON.truck; $('#t3').outerHTML = ICON.clock;
$('#cd1').innerHTML = ICON.cam; $('#cd2').innerHTML = ICON.truck;
const hi = wa('Сәлеметсіз бе! Гүл тапсырыс бергім келеді.');
['#waTop', '#waC'].forEach(s => $(s).href = hi);
$('#h').src = U('photo-1523693916903-027d144a2b7d', 900);
$('#h2').src = U('photo-1586554978186-deffc54a0a5c', 420);
$('#band').src = U('photo-1639696194673-67b86204b885', 1800);

/* floating petals */
const PC = ['#ff2d78', '#ffd23f', '#c9a4ff', '#ff6a3d', '#ffa3c8'];
const petal = c => `<svg viewBox="0 0 40 40"><path d="M20 2C30 10 32 26 20 38 8 26 10 10 20 2Z" fill="${c}"/><path d="M20 8v26" stroke="#fff" stroke-opacity=".5" stroke-width="1.5"/></svg>`;
const PP = [[6, 14, .6], [44, 8, 1.2], [92, 22, .8], [88, 70, 1.5], [50, 86, .9], [2, 78, 1.1]];
$('#pets').innerHTML = PP.map(([l, t, d], i) => `<div class="pet" data-float="${d}" style="left:${l}%;top:${t}%;width:${24 + d * 16}px">${petal(PC[i % PC.length])}</div>`).join('');

/* marquees */
const fs = ['#ff2d78', '#fff', '#ffd23f'];
const flw = c => `<svg viewBox="0 0 40 40"><g fill="${c}">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="20" cy="10" rx="7" ry="10" transform="rotate(${a} 20 20)"/>`).join('')}</g><circle cx="20" cy="20" r="5" fill="#2a0f1f"/></svg>`;
$('#mq1').innerHTML = ['Раушан', 'Пион', 'Қызғалдақ', 'Ранункулюс', 'Хризантема', 'Эвкалипт'].map((w, i) => `<span>${w}${flw(i % 2 ? '#ffd23f' : '#fff')}</span>`).join('');
$('#mq2').innerHTML = ['Туған күн', '8 наурыз', 'Ұсыныс айту', 'Кешірім сұрау', 'Жай ғана'].map(w => `<span>${w}${flw('#ff2d78')}</span>`).join('');

/* catalog with filter */
const card = b => `<article class="bq" data-cat="${b.cat}" data-tilt><div class="ph">${b.tag ? `<span class="tag">${b.tag}</span>` : ''}<img src="${U(b.img, 640)}" alt="${b.n} букеті" loading="lazy"></div>
<div class="bd"><b>${b.n}</b><p>${b.d}</p><div class="rw"><span class="pr">${tg(b.p)}</span><a class="add" data-cursor="Тапсыру" target="_blank" rel="noopener" href="${wa(`Сәлеметсіз бе! «${b.n}» букетін (${tg(b.p)}) тапсырыс бергім келеді.`)}">${ICON.bag}Тапсырыс</a></div></div></article>`;
$('#tabs').innerHTML = CATS.map(([k, n], i) => `<button class="tab" data-k="${k}" aria-pressed="${!i}">${n}</button>`).join('');
const grid = $('#grid');
function renderCat(k, anim) {
  grid.innerHTML = (k === 'all' ? BOUQUETS.slice(0, 9) : BOUQUETS.filter(b => b.cat === k)).map(card).join('');
  tilt('#grid [data-tilt]');
  if (anim && !reduce) animate('#grid .bq', { opacity: [0, 1], y: [40, 0], scale: [.96, 1], duration: 700, delay: stagger(60), ease: 'out(4)' });
}
renderCat('all');
$('#tabs').addEventListener('click', e => { const t = e.target.closest('.tab'); if (!t) return;
  $$('.tab').forEach(x => x.setAttribute('aria-pressed', x === t)); renderCat(t.dataset.k, true); });
if (!reduce) { $$('#grid .bq').forEach(e => e.style.opacity = 0); M.inView('#grid', () => animate('#grid .bq', { opacity: [0, 1], y: [50, 0], duration: 800, delay: stagger(70), ease: 'out(4)' }), { amount: .1 }); }

/* constructor */
const counts = { rose: 7, peony: 0, tulip: 0, ranun: 2, chry: 0, euca: 2 }; let wrap = WRAPS[1];
$('#rows').innerHTML = FLOWERS.map(f => `<div class="fr"><span class="sw" style="background:${f.c}"></span><span><b>${f.n}</b><small>${tg(f.p)} / дана</small></span>
<span class="qty"><button class="qb" data-k="${f.k}" data-d="-1" aria-label="${f.n} азайту">${ICON.minus}</button><span class="qn" id="q-${f.k}">0</span><button class="qb" data-k="${f.k}" data-d="1" aria-label="${f.n} қосу">${ICON.plus}</button></span></div>`).join('');
$('#wraps').innerHTML = WRAPS.map((w, i) => `<button class="wo" data-i="${i}" aria-pressed="${i === 1}"><i style="background:${w.c}"></i>${w.n}${w.p ? ` +${tg(w.p)}` : ''}</button>`).join('');
const svg = setupBouquet($('#bq'));
let shown = 0;
function total() { return FLOWERS.reduce((s, f) => s + f.p * counts[f.k], 0) + (Object.values(counts).some(Boolean) ? wrap.p : 0); }
function update(first) {
  FLOWERS.forEach(f => $('#q-' + f.k).textContent = counts[f.k]);
  const n = drawBouquet(svg, counts, wrap, first || reduce ? null : els => animate(els, { scale: [0, 1], rotate: [-40, 0], duration: 700, ease: 'outBack(2.2)' }));
  $('#hint').style.opacity = n ? 0 : 1;
  const t = total(), o = { v: shown };
  if (reduce || first) { shown = t; $('#sum').textContent = tg(t); } else animate(o, { v: t, duration: 500, ease: 'out(3)', onUpdate: () => { shown = o.v; $('#sum').textContent = tg(o.v); } });
  const parts = FLOWERS.filter(f => counts[f.k]).map(f => `${f.n} × ${counts[f.k]}`).join(', ');
  $('#waB').href = wa(parts ? `Сәлеметсіз бе! Осындай букет құрастырдым: ${parts}. Орауы: ${wrap.n}. Сайттағы баға: ${tg(t)}.` : 'Сәлеметсіз бе! Букет құрастыруға көмек керек.');
}
$('#rows').addEventListener('click', e => { const b = e.target.closest('.qb'); if (!b) return; const f = FLOWERS.find(x => x.k === b.dataset.k);
  counts[f.k] = Math.max(0, Math.min(f.max, counts[f.k] + +b.dataset.d)); update();
  if (!reduce) animate('#q-' + f.k, { scale: [1.5, 1], duration: 400, ease: 'outBack(3)' }); });
$('#wraps').addEventListener('click', e => { const b = e.target.closest('.wo'); if (!b) return; wrap = WRAPS[+b.dataset.i];
  $$('.wo').forEach(x => x.setAttribute('aria-pressed', x === b)); update();
  if (!reduce) animate('#wp', { scaleY: [.92, 1], duration: 500, ease: 'outBack(2)' }); });
update(true);
if (!reduce) M.inView('#build', () => animate('#bqFl use, #bqBack use', { opacity: [0, 1], translateY: [-30, 0], duration: 800, delay: stagger(50), ease: 'out(3)' }), { amount: .3 });

/* zones, faq */
$('#zones').innerHTML = ZONES.map(([n, p]) => `<div class="zn">${n}<span>${tg(p)}</span></div>`).join('');
$('#faqL').innerHTML = FAQ.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('');
$$('#faqL details').forEach(d => d.addEventListener('toggle', () => { if (d.open && !reduce) animate(d.querySelector('p'), { opacity: [0, 1], y: [-8, 0], duration: 400, ease: 'out(3)' }); }));

/* hero entrance */
const { chars } = splitText('#h1', { words: { wrap: 'clip', class: 'w' }, chars: true });
const AR = 'inset(100% 0 0 0 round 220px 220px 30px 30px)', AR2 = 'inset(0% 0 0 0 round 220px 220px 30px 30px)';
if (!reduce) { chars.forEach(c => c.style.transform = 'translateY(110%)'); $$('.kick,.lead,.cta,.trust,.chip,.a2,.seal').forEach(e => e.style.opacity = 0); $('.a1').style.clipPath = AR; }
intro($('#intro'), () => {
  if (reduce) return;
  animate(chars, { y: ['110%', '0%'], rotate: [8, 0], duration: 1000, delay: stagger(16), ease: 'out(4)' });
  animate('.kick, .lead, .cta, .trust', { opacity: [0, 1], y: [18, 0], duration: 800, delay: stagger(110, { start: 380 }), ease: 'out(3)' });
  animate('.a1', { clipPath: [AR, AR2], duration: 1300, ease: 'inOut(4)' });
  animate('.a1 img', { scale: [1.4, 1], duration: 1800, ease: 'out(3)' });
  animate('.a2', { opacity: [0, 1], scale: [.3, 1], rotate: [-30, 0], duration: 1100, delay: 600, ease: 'outElastic(1, .7)' });
  animate('.seal', { opacity: [0, 1], scale: [0, 1], duration: 1000, delay: 900, ease: 'outBack(2)' });
  animate('.chip', { opacity: [0, 1], scale: [.6, 1], duration: 900, delay: stagger(160, { start: 1000 }), ease: 'outElastic(1, .7)' });
});
cursor(); progressBar(); revealHeads(); reveal(); images(); marquee(); floaters(); magnetic('[data-mag]');
if (!reduce) animate('.chip', { y: [-6, 6], duration: 2600, alternate: true, loop: true, ease: 'inOut(2)', delay: stagger(700) });

/* steps: lines fill one after another */
if (!reduce) M.inView('#stp', () => { animate('#stp .line', { scaleX: [0, 1], duration: 700, delay: stagger(350), ease: 'inOut(3)' }); animate('#stp .st i', { scale: [.4, 1], rotate: [-90, 0], duration: 800, delay: stagger(350), ease: 'outBack(2)' }); }, { amount: .4 });
else $$('#stp .line').forEach(l => l.style.transform = 'none');
