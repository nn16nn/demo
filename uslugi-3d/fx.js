// Nurbol Dev · fx.js — Anime.js + Motion эффектілер жинағы
import { animate, stagger, splitText, createTimeline } from './anime.esm.min.js';
const M = window.Motion;
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* 1. Intro curtain: logo draws, curtain lifts */
export function intro(el, onDone) {
  if (!el || reduce) { el && el.remove(); onDone && onDone(); return; }
  const tl = createTimeline({ onComplete: () => { el.remove(); } });
  tl.add(el.querySelectorAll('.il'), { opacity: [0, 1], y: ['60%', '0%'], duration: 600, delay: stagger(60), ease: 'out(4)' })
    .add(el.querySelector('.ib'), { scaleX: [0, 1], duration: 650, ease: 'inOut(3)' }, '-=300')
    .add(el, { clipPath: ['inset(0 0 0% 0)', 'inset(0 0 100% 0)'], duration: 800, ease: 'inOut(4)', onBegin: () => onDone && onDone() }, '+=120');
}

/* 2. Custom cursor with label */
export function cursor() {
  if (!fine || reduce) return;
  const c = document.createElement('div'); c.className = 'fx-cur'; c.innerHTML = '<span></span>'; document.body.append(c);
  const dot = document.createElement('div'); dot.className = 'fx-dot'; document.body.append(dot);
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, s = 1, ts = 1;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; dot.style.transform = `translate(${x}px,${y}px)`; c.style.opacity = 1; dot.style.opacity = 1; });
  document.addEventListener('pointerleave', () => { c.style.opacity = 0; dot.style.opacity = 0; });
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('a,button,[data-cursor],.fc,[role=button]');
    const lab = t && t.dataset.cursor; c.querySelector('span').textContent = lab || '';
    ts = t ? (lab ? 3.4 : 1.9) : 1; c.classList.toggle('lab', !!lab); c.classList.toggle('on', !!t);
  });
  (function tick() { cx += (x - cx) * .2; cy += (y - cy) * .2; s += (ts - s) * .18; c.style.transform = `translate(${cx}px,${cy}px) scale(${s})`; c.querySelector('span').style.transform = `scale(${1 / s})`; requestAnimationFrame(tick); })();
}

/* 3. Magnetic buttons + spring press */
export function magnetic(sel = '[data-mag]') {
  $$(sel).forEach(el => {
    M.press(el, () => { M.animate(el, { scale: .94 }, { type: 'spring', stiffness: 600, damping: 22 }); return () => M.animate(el, { scale: 1 }, { type: 'spring', stiffness: 380, damping: 12 }); });
    if (!fine || reduce) return;
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); M.animate(el, { x: (e.clientX - r.left - r.width / 2) * .28, y: (e.clientY - r.top - r.height / 2) * .38 }, { type: 'spring', stiffness: 260, damping: 16 }); });
    el.addEventListener('pointerleave', () => M.animate(el, { x: 0, y: 0 }, { type: 'spring', stiffness: 200, damping: 10 }));
  });
}

/* 4. Scroll progress bar */
export function progressBar() {
  const b = document.createElement('div'); b.className = 'fx-prog'; document.body.append(b);
  M.scroll(p => { b.style.transform = `scaleX(${p})`; });
}

/* 5. Headings: chars rise in when visible */
export function revealHeads(sel = '[data-split]') {
  $$(sel).forEach(h => {
    const { chars } = splitText(h, { words: { wrap: 'clip' }, chars: true });
    if (reduce) return;
    chars.forEach(c => c.style.transform = 'translateY(110%)');
    M.inView(h, () => { animate(chars, { y: ['110%', '0%'], rotate: [6, 0], duration: 900, delay: stagger(16), ease: 'out(4)' }); }, { amount: .5 });
  });
}

/* 6. Generic reveal: fade-up with stagger inside a group */
export function reveal(sel = '[data-rv]') {
  if (reduce) return;
  $$(sel).forEach(el => { el.style.opacity = 0; });
  M.inView(sel, el => { const kids = el.dataset.rv === 'kids' ? [...el.children] : [el]; el.style.opacity = 1; animate(kids, { opacity: [0, 1], y: [36, 0], duration: 800, delay: stagger(80), ease: 'out(4)' }); }, { amount: .2 });
}

/* 7. Image clip reveal (Anime.js) + scroll parallax (Motion) */
export function images(sel = '[data-img]') {
  $$(sel).forEach(w => {
    const img = w.querySelector('img'); if (!img) return;
    img.style.transform = 'scale(1.14)';
    if (reduce) return;
    w.style.clipPath = 'inset(100% 0 0 0)';
    M.inView(w.parentElement, () => { animate(w, { clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'], duration: 1200, ease: 'inOut(4)' }); }, { amount: .2 });
    M.scroll(p => { img.style.transform = `translateY(${(p - .5) * 12}%) scale(1.14)`; }, { target: w, offset: ['start end', 'end start'] });
  });
}
/* 8. Marquee with scroll-velocity boost */
export function marquee(sel = '[data-marquee]') {
  $$(sel).forEach(m => {
    const track = m.querySelector('.mq-t'); track.innerHTML += track.innerHTML;
    if (reduce) return;
    let x = 0, v = 0, lastY = scrollY, dir = m.dataset.marquee === 'rev' ? 1 : -1;
    (function tick() { const dy = scrollY - lastY; lastY = scrollY; v += (Math.abs(dy) * .25 - v) * .1; x += dir * (.6 + v); const w = track.scrollWidth / 2; if (x <= -w) x += w; if (x > 0) x -= w; track.style.transform = `translateX(${x}px) skewX(${-dir * Math.min(v, 8) * .8}deg)`; requestAnimationFrame(tick); })();
  });
}

/* 9. 3D tilt + glare on cards */
export function tilt(sel = '[data-tilt]') {
  if (!fine || reduce) return;
  $$(sel).forEach(el => {
    const g = document.createElement('i'); g.className = 'fx-glare'; el.append(g);
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      M.animate(el, { rotateY: px * 12, rotateX: -py * 12, transformPerspective: 900 }, { type: 'spring', stiffness: 220, damping: 18 });
      g.style.background = `radial-gradient(circle at ${(px + .5) * 100}% ${(py + .5) * 100}%, rgba(255,255,255,.22), transparent 55%)`; g.style.opacity = 1; });
    el.addEventListener('pointerleave', () => { M.animate(el, { rotateY: 0, rotateX: 0 }, { type: 'spring', stiffness: 160, damping: 14 }); g.style.opacity = 0; });
  });
}

/* 10. Count-up numbers */
export function counters(sel = '[data-count]') {
  $$(sel).forEach(el => {
    const to = +el.dataset.count, suf = el.dataset.suf || '', fmt = n => new Intl.NumberFormat('ru-RU').format(Math.round(n)) + suf;
    if (reduce) { el.textContent = fmt(to); return; }
    el.textContent = fmt(0);
    M.inView(el, () => { const o = { v: 0 }; animate(o, { v: to, duration: 1600, ease: 'out(4)', onUpdate: () => el.textContent = fmt(o.v) }); }, { amount: .6 });
  });
}

/* 11. Text scramble (for live boards) */
const GL = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
export function scramble(el, to, dur = 900) {
  if (reduce) { el.textContent = to; return Promise.resolve(); }
  const from = el.textContent, len = Math.max(from.length, to.length), t0 = performance.now();
  return new Promise(res => { (function tick(t) { const k = Math.min(1, (t - t0) / dur); let s = '';
    for (let i = 0; i < len; i++) { const lock = k > i / len * .7 + .3; s += lock ? (to[i] || '') : (to[i] === ' ' ? ' ' : GL[(Math.random() * GL.length) | 0]); }
    el.textContent = s; k < 1 ? requestAnimationFrame(tick) : (el.textContent = to, res()); })(t0); });
}

/* 12. Floating parallax decor driven by scroll + pointer */
export function floaters(sel = '[data-float]') {
  if (reduce) return;
  const els = $$(sel); let mx = 0, my = 0;
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  (function tick(t) { els.forEach((el, i) => { const d = +el.dataset.float || 1; el.style.transform = `translate(${mx * 40 * d}px, ${my * 30 * d - scrollY * .15 * d}px) rotate(${el.dataset.spin === "0" ? 0 : Math.sin(t / 1600 + i) * 12 + scrollY * .05 * d}deg)`; }); requestAnimationFrame(tick); })(0);
}
export const fxCSS = `
.fx-cur{position:fixed;left:0;top:0;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:1.5px solid currentColor;pointer-events:none;z-index:200;opacity:0;transition:opacity .2s,background .25s,border-color .25s;display:grid;place-items:center;mix-blend-mode:difference;color:#fff}
.fx-cur.on{background:rgba(255,255,255,.12)}.fx-cur.lab{background:#fff;border-color:#fff}
.fx-cur span{font:700 8px/1 inherit;color:#000;letter-spacing:.04em;white-space:nowrap}
.fx-dot{position:fixed;left:-3px;top:-3px;width:6px;height:6px;border-radius:50%;background:#fff;pointer-events:none;z-index:201;mix-blend-mode:difference;opacity:0}
@media (hover:hover) and (pointer:fine){body.fx-hide-cursor,body.fx-hide-cursor a,body.fx-hide-cursor button{cursor:none}}
.fx-prog{position:fixed;left:0;top:0;right:0;height:3px;transform-origin:0 50%;transform:scaleX(0);z-index:100}
[data-split] .w,[data-split] > span{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em}
[data-img]{overflow:hidden}[data-img] img{will-change:transform}
[data-marquee]{overflow:hidden;white-space:nowrap}.mq-t{display:inline-flex;will-change:transform}
[data-tilt]{position:relative;transform-style:preserve-3d;will-change:transform}
.fx-glare{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .3s;z-index:3}
.shimmer{background:linear-gradient(110deg,currentColor 35%,rgba(255,255,255,.95) 50%,currentColor 65%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:shim 3.2s linear infinite}
@keyframes shim{from{background-position:120% 0}to{background-position:-120% 0}}
@media (prefers-reduced-motion:reduce){.shimmer{animation:none;-webkit-text-fill-color:currentColor}}
`;
