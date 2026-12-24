import { animate, stagger, splitText } from './anime.esm.min.js';
import { intro, cursor, magnetic, progressBar, revealHeads, reveal, images, marquee, tilt, floaters, fxCSS, reduce } from './fx.js';
import { SERVICES, FAQ, ICON, LOGO, U, tg, wa } from './data.js';
const M = window.Motion, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
document.head.insertAdjacentHTML('beforeend', `<style>${fxCSS}</style>`); document.body.classList.add('fx-hide-cursor');
$('#lg').innerHTML = LOGO; $('#ic1').innerHTML = ICON.check; $('#ic2').innerHTML = ICON.white; $('#ic3').innerHTML = ICON.implant;
const hi = wa('Сәлеметсіз бе! Қабылдауға жазылғым келеді.');
['#waTop', '#waHero', '#waC'].forEach(s => $(s).href = hi);
$('#h').src = U('photo-1617812191081-2a24e3f30e45', 1100);
$('#band').src = U('photo-1704455306251-b4634215d98f', 1800);

/* services */
$('#grid').innerHTML = SERVICES.map(s => `<a class="svc" data-tilt target="_blank" rel="noopener" data-cursor="Жазылу" href="${wa(`Сәлеметсіз бе! «${s.n}» қызметіне жазылғым келеді.`)}"><span class="ic">${ICON[s.k]}</span><b>${s.n}</b><p>${s.d}</p><span class="pr">${tg(s.p)} <span>бастап</span></span></a>`).join('');
$('#faqL').innerHTML = FAQ.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('');
$$('.faq details').forEach(d => d.addEventListener('toggle', () => { if (d.open && !reduce) animate(d.querySelector('p'), { opacity: [0, 1], y: [-8, 0], duration: 400, ease: 'out(3)' }); }));

/* hero */
const { chars } = splitText('#h1', { words: { wrap: 'clip', class: 'w' }, chars: true });
if (!reduce) { chars.forEach(c => c.style.transform = 'translateY(110%)'); $$('.kick,.lead,.cta,.chip').forEach(e => e.style.opacity = 0); $('.a1').style.clipPath = 'inset(100% 0 0 0 round 300px 300px 28px 28px)'; }
intro($('#intro'), () => {
  if (reduce) return;
  animate(chars, { y: ['110%', '0%'], rotate: [8, 0], duration: 1000, delay: stagger(18), ease: 'out(4)' });
  animate('.kick, .lead, .cta', { opacity: [0, 1], y: [18, 0], duration: 800, delay: stagger(110, { start: 380 }), ease: 'out(3)' });
  animate('.a1', { clipPath: ['inset(100% 0 0 0 round 300px 300px 28px 28px)', 'inset(0% 0 0 0 round 300px 300px 28px 28px)'], duration: 1300, ease: 'inOut(4)' });
  animate('.a1 img', { scale: [1.4, 1], duration: 1800, ease: 'out(3)' });
  animate('.chip', { opacity: [0, 1], scale: [.6, 1], duration: 900, delay: stagger(140, { start: 800 }), ease: 'outElastic(1, .7)' });
});
cursor(); progressBar(); revealHeads(); reveal(); images(); marquee(); floaters(); tilt(); magnetic('[data-mag]');

/* steps: line fills one after another */
if (!reduce) M.inView('#stp', () => { animate('#stp .line', { scaleX: [0, 1], duration: 700, delay: stagger(350), ease: 'inOut(3)' }); animate('#stp .st i', { scale: [.5, 1], opacity: [0, 1], duration: 700, delay: stagger(350), ease: 'outBack(2)' }); }, { amount: .4 });
else $$('#stp .line').forEach(l => l.style.transform = 'none');

/* shade slider: VITA-like scale A3 -> BL1 */
const SH = [['A3', [232, 214, 170]], ['A2', [236, 222, 186]], ['A1', [240, 230, 204]], ['B1', [245, 239, 222]], ['BL2', [249, 246, 236]], ['BL1', [253, 252, 248]]];
const svg = $('#tsvg'), TW = [62, 72, 82, 72, 62], X0 = 260 - TW.reduce((a, b) => a + b + 6, -6) / 2;
let x = X0, teeth = '';
TW.forEach((w, i) => { const h = 120 - Math.abs(i - 2) * 12, y = 40 + Math.abs(i - 2) * 6;
  teeth += `<path class="tt" d="M${x} ${y + 14}q0-14 14-14h${w - 28}q14 0 14 14v${h - 44}q0 30-${w / 2} 30q-${w / 2} 0-${w / 2}-30Z"/>`; x += w + 6; });
svg.innerHTML = `<defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<path d="M30 30q230-40 460 0v24q-230-30-460 0Z" fill="#d9626b"/><g id="tg">${teeth}</g><g fill="url(#gl)">${teeth}</g>
<g id="spark" opacity="0"><path d="M410 40l5 14 14 5-14 5-5 14-5-14-14-5 14-5Z" fill="#fff"/><path d="M120 150l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" fill="#fff"/></g>`;
const lerp = (a, b, t) => a + (b - a) * t;
function setShade(v) {
  const f = v / 100 * (SH.length - 1), i = Math.min(SH.length - 2, Math.floor(f)), t = f - i;
  const c = SH[i][1].map((k, j) => Math.round(lerp(k, SH[i + 1][1][j], t)));
  $$('#tg .tt').forEach(p => p.setAttribute('fill', `rgb(${c})`));
  $('#code').textContent = SH[Math.round(f)][0]; $('#spark').setAttribute('opacity', Math.max(0, (v - 70) / 30));
}
const rg = $('#rg'); rg.oninput = () => setShade(+rg.value); setShade(0);
if (!reduce) M.inView('#shade', () => { const o = { v: 0 }; animate(o, { v: [0, 100], duration: 2400, delay: 300, ease: 'inOut(3)', onUpdate: () => { rg.value = o.v; setShade(o.v); } }); }, { amount: .5 });
if (!reduce) animate('#spark path', { scale: [.6, 1.2], rotate: [0, 45], duration: 900, alternate: true, loop: true, ease: 'inOut(2)', delay: stagger(300) });
