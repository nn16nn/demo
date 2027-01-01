// JUPAR · live SVG bouquet used by the constructor
import { FLOWERS } from './data.js';
const NS = 'http://www.w3.org/2000/svg';
const GA = Math.PI * (3 - Math.sqrt(5));

const sym = f => {
  const { k, c, c2 } = f;
  if (k === 'rose') return `<circle r="22" fill="${c}"/><circle r="15" fill="${c2}" opacity=".55"/><path d="M-12 2a12 12 0 0 1 22-6M-6 8a9 9 0 0 1 13-11M-2 3a4 4 0 0 1 6-3" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.2" stroke-linecap="round"/>`;
  if (k === 'peony') return [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse rx="11" ry="15" cy="-12" fill="${c}" transform="rotate(${a})"/>`).join('') + `<circle r="14" fill="${c2}"/><path d="M-9-2q4-7 9-3 5-4 9 3M-6 5q6-5 12 0" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>`;
  if (k === 'tulip') return `<path d="M-15-4q0 22 15 22t15-22l-6 6-4-14-5 10-5-10-4 14Z" fill="${c}"/><path d="M-4-10l4 14 4-14" fill="none" stroke="${c2}" stroke-width="2.2" stroke-linejoin="round"/>`;
  if (k === 'ranun') return `<circle r="21" fill="${c}"/><circle r="15.5" fill="none" stroke="${c2}" stroke-width="2"/><circle r="10" fill="none" stroke="${c2}" stroke-width="2"/><circle r="5" fill="${c2}"/>`;
  if (k === 'chry') return Array.from({ length: 16 }, (_, i) => `<ellipse rx="3.6" ry="13" cy="-10" fill="${i % 2 ? c : c2}" transform="rotate(${i * 22.5})"/>`).join('') + `<circle r="6" fill="#ff9d1c"/>`;
  return `<path d="M0 20C-2 6 2-8 0-24" stroke="${c2}" stroke-width="2" fill="none"/>` + [-18, -8, 2, 12].map((y, i) => `<circle cx="${i % 2 ? 7 : -7}" cy="${y}" r="6.5" fill="${c}"/>`).join('');
};

export function setupBouquet(svg) {
  svg.setAttribute('viewBox', '0 0 400 440');
  svg.innerHTML = `<defs>${FLOWERS.map(f => `<g id="fl-${f.k}">${sym(f)}</g>`).join('')}
  <linearGradient id="wrapG" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".5" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>
  <g id="bqStems"></g><g id="bqBack"></g><g id="bqFl"></g>
  <g id="bqWrap"><path id="wp" d=""/><path id="wpS" d="" fill="url(#wrapG)"/><path id="rib" d="" fill="#ff2d78"/></g>`;
  return svg;
}

// deterministic shuffle so flowers stay in place as counts change
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

export function drawBouquet(svg, counts, wrap, onNew) {
  const list = [];
  FLOWERS.forEach(f => { for (let i = 0; i < (counts[f.k] || 0); i++) list.push({ f, key: f.k + i }); });
  const r = rnd(7); const order = list.map(x => [x, r()]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
  const n = order.length, s = Math.max(.5, Math.min(1.15, 1.2 - n * .011)), cx = 200, cy = 170;
  const R = n ? 16 * Math.sqrt(n) * s + 6 : 0, spread = Math.min(150, R);
  const prev = new Set([...svg.querySelectorAll('[data-key]')].map(e => e.dataset.key));
  const fl = svg.querySelector('#bqFl'), back = svg.querySelector('#bqBack'), st = svg.querySelector('#bqStems');
  fl.innerHTML = ''; back.innerHTML = ''; st.innerHTML = '';
  const fresh = [];
  order.forEach((o, i) => {
    const a = i * GA, d = Math.sqrt((i + .5) / Math.max(n, 1)) * spread;
    const x = cx + Math.cos(a) * d * 1.1, y = cy + Math.sin(a) * d * .78 - (1 - d / (spread || 1)) * 16;
    const g = document.createElementNS(NS, 'g'); g.dataset.key = o.key;
    g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)}) rotate(${((r() - .5) * 50).toFixed(0)})`);
    const u = document.createElementNS(NS, 'use'); u.setAttribute('href', `#fl-${o.f.k}`); g.append(u);
    (o.f.green ? back : fl).append(g);
    const ln = document.createElementNS(NS, 'path');
    ln.setAttribute('d', `M${x.toFixed(1)} ${(y + 10).toFixed(1)}Q${((x + cx) / 2).toFixed(1)} ${(y + 90).toFixed(1)} ${cx + (x - cx) * .12} 400`);
    ln.setAttribute('stroke', '#2f8a62'); ln.setAttribute('stroke-width', '2.4'); ln.setAttribute('fill', 'none'); st.append(ln);
    if (!prev.has(o.key)) fresh.push(u);
  });
  // paper cone sized to the bouquet
  const w = Math.max(70, spread * 1.05), top = cy + Math.min(70, spread * .55) + 8, bot = 410;
  const wp = svg.querySelector('#wp'), wps = svg.querySelector('#wpS'), rib = svg.querySelector('#rib');
  const dCone = `M${cx - w} ${top}L${cx - 26} ${bot}H${cx + 26}L${cx + w} ${top}Q${cx} ${top + 34} ${cx - w} ${top}Z`;
  wp.setAttribute('d', n ? dCone : ''); wp.setAttribute('fill', wrap.c); wps.setAttribute('d', n ? dCone : '');
  rib.setAttribute('d', n ? `M${cx - 34} ${bot - 66}h68v14h-68ZM${cx - 6} ${bot - 60}l-22 40 14-2 8 12 8-12 14 2-22-40Z` : '');
  svg.classList.toggle('empty', !n);
  onNew && fresh.length && onNew(fresh);
  return n;
}
