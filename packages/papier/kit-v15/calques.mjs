const n1 = (x) => +x.toFixed(1);
export const halo = (cx, cy, rayons = [380, 330, 283]) => rayons.map((r, i) => `<circle class="hl${i + 1}" cx="${cx}" cy="${cy}" r="${r}"/>`).join('');
export const toits = ({ de = -1500, a = 3000, sol = 822, h = [36, 84], graine = 7, pas = [44, 96] } = {}) => {
  let g = graine >>> 0; const al = () => ((g = (g * 1664525 + 1013904223) >>> 0) / 4294967296); let x = de, d = `M${de} ${sol + 60}`;
  while (x < a) { const w = Math.round(pas[0] + al() * (pas[1] - pas[0])), y = Math.round(sol - h[0] - al() * (h[1] - h[0])), t = al(); d += `V${y}`;
    if (t < .3) d += `L${x + w / 2} ${n1(y - w * .3)}L${x + w} ${y}`;
    else if (t < .55) d += `L${x + 9} ${y - 17}H${x + w - 9}L${x + w} ${y}`;
    else if (t < .8) d += `H${x + w * .24}V${y - 17}H${n1(x + w * .24 + 11)}V${y}H${x + w}`;
    else d += `H${x + w}`; x += w; }
  return `${d}V${sol + 60}Z`; };
export const pontLevant = (x, s = 822, e = 1) => `<path d="M${x - 260 * e} ${s - 30 * e}H${x + 560 * e}V${s - 22 * e}H${x - 260 * e}ZM${x} ${s}V${s - 104 * e}h${13 * e}V${s}ZM${x + 26 * e} ${s}V${s - 104 * e}h${13 * e}V${s}ZM${x + 236 * e} ${s}V${s - 104 * e}h${13 * e}V${s}ZM${x + 262 * e} ${s}V${s - 104 * e}h${13 * e}V${s}ZM${x - 4 * e} ${s - 104 * e}h${47 * e}v${-7 * e}h${-47 * e}ZM${x + 232 * e} ${s - 104 * e}h${47 * e}v${-7 * e}h${-47 * e}Z"/>`;
export const fleche = (x, s = 822, e = 1) => `<path d="M${x} ${s}V${s - 92 * e}h${5 * e}v${-18 * e}l${5 * e} ${-12 * e}l${5 * e} ${12 * e}h${3 * e}L${x + 27 * e} ${s - 214 * e}L${x + 36 * e} ${s - 110 * e}h${3 * e}l${5 * e} ${-12 * e}l${5 * e} ${12 * e}v${18 * e}h${5 * e}V${s}Z"/>`;
export const glycine = (x, h = 330, y0 = -240, e = 1) => { const F = 'M0 0C13 -13 14 -36 0 -58C-14 -36 -13 -13 0 0Z', tige = (x1, l, s, k) => { let t = '', y = l - 6, i = 0; while (y > y0 + 40) { const c = i % 2 ? 1 : -1, u = (l - y) / 110, r = k * Math.min(1.12, .7 + .13 * i); t += `<path d="${F}" transform="translate(${n1(x1 + Math.sin(y / 74) * s)} ${n1(y)}) rotate(${n1(180 - c * (i ? 52 + (i * 37) % 23 : 8))}) scale(${n1(r * 10) / 10})"/>`; y -= 46 * Math.min(1.1, .8 + .1 * u); i++; } let d = ''; for (let q = y0; q <= l; q += 24) d += `${d ? 'L' : 'M'}${n1(x1 + Math.sin(q / 74) * s)} ${q}`; return `<path d="${d}" fill="none" stroke-width="4.5" stroke-linecap="round" style="stroke:var(--tige,var(--avant));fill:none"/>${t}`; };
  return `<g transform="translate(${x} 0) scale(${e})">${tige(0, h, 9, 1)}${tige(58, h - 104, 7, 1.06)}</g>`; };
export const plan = (n, contenu, { classe = 'scene-nuit', vb = '0 0 1440 900', ajust = 'xMaxYMax meet', id = '' } = {}) => `<svg class="${classe} pl pl-${n}" viewBox="${vb}" preserveAspectRatio="${ajust}" aria-hidden="true" focusable="false"><g${id ? ` id="${id}"` : ''}>${contenu}</g></svg>`;
export const cssCalques = `
.hl1{fill:var(--ciel-1)}.hl2{fill:var(--ciel-2)}.hl3{fill:var(--ciel-3)}
.pl{pointer-events:none}.pl-1 g{fill:var(--loin)}.pl-2 g{fill:var(--mi)}.pl-4 g{fill:var(--avant)}
.page{overflow-x:clip}.page>section:not(.nuit),.page>footer{position:relative;z-index:1}
.recouvre{isolation:isolate;--feuille-fond:var(--papier)}.recouvre::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--feuille-fond)}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
.recouvre{margin-top:-100vh}.recouvre::before{inset:0 -8%;transform-origin:50% 0;box-shadow:0 -12px 0 var(--sol);animation:pose-feuille linear both;animation-timeline:view(block);animation-range:entry 0% entry 96%}@keyframes pose-feuille{from{transform:rotate(3deg)}to{transform:none}}}
@media (max-width:900px) and (max-height:1600px) and (prefers-reduced-motion:no-preference){.recouvre{margin-top:-100svh}}}
`;
