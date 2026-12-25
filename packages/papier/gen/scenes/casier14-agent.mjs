const n = (x) => +x.toFixed(1), D = 180 / Math.PI;
export const regle = (l, { e = 54, de = 1, sens = 1, pas = 76, debut = 30, i0 = 0, fin = 24, droit = '' } = {}) => { const r = e / 2, y0 = -r + 5, u = pas / 10; let t = '', m = '', f = '';
  for (let i = i0, x = debut + i0 * u; x <= l - fin; i++, x += u) if (i % 10) t += `M${n(x)} ${y0}v${n((i % 5 ? 8 : 13) * e / 54)}`; else { f += `M${n(x)} ${y0}v${n(19 * e / 54)}`; m += `<text x="${n(x)}" y="${n(y0 + 35 * e / 54)}" text-anchor="middle">${de + sens * i / 10}</text>`; }
  const g = droit.includes('g') ? `M0 ${-r}` : `M0 ${-r}`, bd = droit.includes('d') ? `V${r}` : `A${r} ${r} 0 0 1 ${n(l)} ${r}`, bg = droit.includes('g') ? 'Z' : `A${r} ${r} 0 0 1 0 ${-r}Z`, d = `${g}H${n(l)}${bd}H0${bg}`;
  const k = Math.sqrt(r * r - 25), x0 = droit.includes('g') ? 0 : -k, x1 = droit.includes('d') ? l : l + k;
  return `<path class="ag-r" d="${d}"/><path class="ag-r2" d="M${n(x0)} 5H${n(x1)}${droit.includes('d') ? `V${r}` : `A${r} ${r} 0 0 1 ${n(l)} ${r}`}H0${droit.includes('g') ? 'Z' : `A${r} ${r} 0 0 1 ${n(x0)} 5Z`}"/><path class="ag-tr" d="M0 ${-r + 1.5}H${n(l)}"/><path class="ag-t" d="${t}"/><path class="ag-t ag-t1" d="${f}"/><g class="ag-n"${e !== 54 && e !== 58 ? ` style="--fc:${n(17 * e / 54)}px"` : ''}>${m}</g>`; };
export const attache = (x, y, r = 14, a = -12, fente = '') => `<circle class="at-o" cx="${x + 2.5}" cy="${y + 3.5}" r="${r}"/><circle class="at" cx="${x}" cy="${y}" r="${r}"/><circle class="at-i" cx="${x}" cy="${y}" r="${n(r * .7)}"/><g${fente ? ` class="${fente}"` : ''}><path class="at-f" stroke-width="${n(r * .25)}" d="M${n(x - r * .58)} ${y}H${n(x + r * .58)}" transform="rotate(${a} ${x} ${y})"/></g>`;
const anse = 'M-7 2C-8 -12 -23 -21 -23 -41C-23 -64 23 -64 23 -41C23 -21 8 -12 7 2';
const oreille = (c, tr) => `<g transform="${tr}"><g class="ag-o ${c}"><path class="fil" d="${anse}"/><path class="fil-l" d="${anse}"/></g></g>`;
export const oreilles = () => oreille('ag-og', 'translate(-22 -37) rotate(-15)') + oreille('ag-od', 'translate(22 -37) rotate(15)');
export const machoire = () => `<path class="pi" d="M-46 -31Q-45 -43 -33 -43H33Q45 -43 46 -31L60 35H-60Z"/><path class="pi-c" d="M-46 -31Q-45 -43 -33 -43H33Q45 -43 46 -31L47.500 -24H-47.500Z"/><path class="pi-l" d="M-47.500 -24L-60 35H-47L-36 -24Z"/><path class="pi-t" d="M-45.500 -34Q-44 -42 -33 -42H20M-46.500 -28L-58.500 32"/><path class="pi-b" d="M-61 33H61a8.500 8.500 0 0 1 0 17H-61a8.500 8.500 0 0 1 0 -17Z"/><path class="pi-h" d="M-61 37H61"/>`;
export const oeil = () => `<g class="ag-oeil">${attache(0, 0, 16, 0, 'ag-iris')}</g>`;
export const DEVIS = { l: 132, h: 186, y: 42 };
export const devis = () => `<path class="dv-e" d="M96 186L132 150V186Z"/><path class="dv" d="M0 0H132V152L98 186H0Z"/><path class="dv-p" d="M98 186V152H132Z"/><text class="dv-t" x="12" y="45">DEVIS</text><path class="dv-l" d="M13 60H82M13 72H92M13 84H74M106 60H119M106 72H119M106 84H119"/><path class="dv-c" d="M13 120H89V172H13Z"/>`;
export const barre = () => `<g class="barre"><path class="dv-s" d="M9 93H123V109H9Z"/><path class="dv-x" d="M13 101H56M99 101H119"/></g>`;
export const visa = (x = 51, y = 146, a = -9) => `<g class="visa"><g transform="translate(${x} ${y}) rotate(${a})"><path class="vi-c" d="M-39 -18H39V18H-39Z"/><text class="vi-t" x="0" y="-2.500" text-anchor="middle">BON POUR</text><text class="vi-t" x="0" y="12" text-anchor="middle">ACCORD</text></g></g>`;
export const POSE = { S: [1296, 912], E: [1377, 263], W: [1114, 505], phi: -3 };
const ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * D, dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const org = ([x, y]) => `style="transform-origin:${x}px ${y}px"`;
const tenu = () => `<g transform="translate(-66 ${DEVIS.y})">${devis()}${barre()}${visa()}</g>`;
export const agent = (p = POSE) => { const { S, E, W, phi } = p;
  return `<g class="ag"><g class="a1" ${org(S)}><g transform="translate(${S}) rotate(${n(ang(S, E))})">${regle(dist(S, E), { e: 58, de: 1 })}</g><g class="a2" ${org(E)}><g transform="translate(${W}) rotate(${n(ang(W, E))})">${regle(dist(E, W), { e: 54, de: 13, sens: -1 })}</g>${attache(E[0], E[1], 17, 24)}<g class="a3" ${org(W)}><g transform="translate(${W}) rotate(${phi})"><g class="ag-suit">${oreilles()}<g class="tenu">${tenu()}</g>${machoire()}${oeil()}</g></g></g></g></g></g>`; };
export const ombreAgent = (p = POSE) => { const { S, E, W, phi } = p, os = (a, b) => `M${a}L${b}`;
  return `<g class="ag-om" transform="translate(20 16)"><g class="a1" ${org(S)}><path stroke-width="58" d="${os(S, E)}"/><g class="a2" ${org(E)}><path stroke-width="54" d="${os(E, W)}"/><g class="a3" ${org(W)}><path class="pl-om" transform="translate(${W}) rotate(${phi})" d="M-46 -43H46L62 50H-61V50Z"/><path class="pl-om tenu" transform="translate(${W}) rotate(${phi})" d="M-66 50H66V${DEVIS.y + 152}L32 ${DEVIS.y + 186}H-66Z"/></g></g></g></g>`; };
const COURBE = { vif: (x) => 1 - (1 - x) ** 3, doux: (x) => x * x * (3 - 2 * x), tombe: (x) => x * x, tient: () => 1 };
export const acte = (nom, p, depart, seq, fps = 12) => { const { S, E, W, phi } = p, L1 = dist(S, E), L2 = dist(E, W), a10 = ang(S, E), a20 = ang(E, W);
  const plie = ([x, y]) => { const d = Math.min(dist(S, [x, y]), L1 + L2 - 1), a = ang(S, [x, y]) + Math.acos(Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))) * D, C = [S[0] + L1 * Math.cos(a / D), S[1] + L1 * Math.sin(a / D)]; return [a, ang(C, [x, y])]; };
  const T = seq.reduce((a, x) => a + x[0], 0), im = []; let t0 = 0, av = { w: depart[0], f: depart[1] };
  for (const [d, w, f, c = 'doux'] of seq) { for (let k = 0; k < Math.round(d * fps); k++) { const x = COURBE[c](Math.min(1, (k + 1) / (d * fps))); im.push([(t0 + k / fps) / T * 100, [av.w[0] + (w[0] - av.w[0]) * x, av.w[1] + (w[1] - av.w[1]) * x], av.f + (f - av.f) * x]); } t0 += d; av = { w, f }; }
  const mod = (a) => ((a + 540) % 360) - 180, r = im.map(([t, w, f]) => { const [a1, a2] = plie(w), d1 = mod(a1 - a10), d2 = mod(a2 - a20) - d1; return [t, d1, d2, (f - phi) - d1 - d2]; });
  const cles = [1, 2, 3].map((k) => { let v = null; return `@keyframes ${nom}${k}{${r.map((x) => { const a = n(x[k]); if (a === v) return ''; v = a; return `${n(x[0])}%{transform:rotate(${a}deg)}`; }).join('')}to{transform:none}}`; }).join('\n');
  return { T, cles, css: [1, 2, 3].map((k) => `.a${k}{animation:${nom}${k} ${T.toFixed(2)}s var(--t0) step-end both}`).join('') }; };
export const cssAgent = `
.ag-iris{transform:rotate(-14deg)}
.ag-r{fill:#D9D2F5}.ag-r2{fill:#B5AAE6}.ag-tr{fill:none;stroke:#FFF7DC;stroke-width:3}.ag-t{fill:none;stroke:#331E65;stroke-width:1.7}.ag-t1{stroke-width:2.4}.ag-n text{font:800 var(--fc,17px) var(--titre);fill:#331E65}
.at-o{fill:#0A031F;fill-opacity:.4}.at{fill:#FDFDFB}.at-i{fill:#CFC0F6}.at-f{fill:none;stroke:#1C0B40;stroke-linecap:round}
.fil,.fil-l{fill:none;stroke-linejoin:round;stroke-linecap:round}.fil{stroke:#1E419B;stroke-width:9.500}.fil-l{stroke:#F1EEFC;stroke-width:4.800;transform:translate(-1.4px,-1.2px)}
.pi{fill:#2A50A9}.pi-c{fill:#8FB3E0}.pi-l{fill:#4E77CB}.pi-t{fill:none;stroke:#FFF7DC;stroke-width:2.6;stroke-linecap:round}.pi-b{fill:#0B194F}.pi-h{fill:none;stroke:#628BD5;stroke-width:2.600}
.dv{fill:#FDFDFB}.dv-e{fill:#C9BEF0}.dv-p{fill:#FFE7A3}.dv-t{font:800 30px var(--titre);letter-spacing:-.01em;fill:#0B194F}.dv-l{fill:none;stroke:#B5AAE6;stroke-width:4}.dv-s{fill:#D2EE4A}.dv-x{fill:none;stroke:#0B194F;stroke-width:4}.dv-c{fill:none;stroke:#B5AAE6;stroke-width:1.500}
.vi-c{fill:none;stroke:#5D4A9D;stroke-width:2.600}.vi-t{font:800 13px var(--titre);fill:#5D4A9D}
.ag-om path{fill:none;stroke:#0A031F;stroke-linecap:round;stroke-opacity:1}.ag-om .pl-om{fill:#0A031F;stroke:none}.ag-om{opacity:.5}
`;
