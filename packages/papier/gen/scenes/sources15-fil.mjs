export const n = (x) => +(+x).toFixed(1);
export const p = (c, d, x = '') => `<path class="tf-${c}"${x} d="${d}"/>`;
export const g = (x, y, h, { a = 0, e = 1, s = 1, c = '' } = {}) => `<g${c ? ` class="${c}"` : ''} transform="translate(${n(x)} ${n(y)})${a ? ` rotate(${a})` : ''}${e !== 1 || s !== 1 ? ` scale(${Math.round(e * s * 1000) / 1000} ${e})` : ''}">${h}</g>`;
export const cache = 'aria-hidden="true" focusable="false"';
export const svg = (vb, h, c = '', x = '') => `<svg class="${c}" viewBox="${vb}" ${cache}${x}>${h}</svg>`;
let no = 0; export const neuf = (q = 'tf') => `${q}${++no}`;

export const points = (d, pas) => {
  const J = [...d.matchAll(/([MLCQ])([^MLCQ]*)/g)].map(([, c, r]) => [c, (r.match(/-?\d*\.?\d+/g) || []).map(Number)]), B = []; let o = [0, 0]; if (/[a-z]|[HVSTAZ]/.test(d)) throw new Error('fil : seulement M L C Q en majuscules : ' + d);
  for (const [c, v] of J) { const k = { M: 2, L: 2, Q: 4, C: 6 }[c]; for (let i = 0; i < v.length; i += k) { const w = v.slice(i, i + k); if (c === 'M' && !i) { o = w; B.push(o); continue; } const N = c === 'M' || c === 'L' ? 1 : 26, a = o, z = w.slice(-2);
    for (let q = 1; q <= N; q++) { const t = q / N, u = 1 - t; B.push(N === 1 ? z : c === 'Q' ? [0, 1].map((j) => u * u * a[j] + 2 * u * t * w[j] + t * t * w[2 + j]) : [0, 1].map((j) => u ** 3 * a[j] + 3 * u * u * t * w[j] + 3 * u * t * t * w[2 + j] + t ** 3 * w[4 + j])); } o = z; } }
  const R = []; let reste = 0; for (let i = 1; i < B.length; i++) { const [a, b] = [B[i - 1], B[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!L) continue; const t = Math.atan2(b[1] - a[1], b[0] - a[0]); let s = reste; for (; s < L; s += pas) R.push([a[0] + (b[0] - a[0]) * s / L, a[1] + (b[1] - a[1]) * s / L, t]); reste = s - L; }
  return R; };
export const brins = (d, e) => points(d, e * .86).map(([x, y, t]) => { const c = Math.cos(t), s = Math.sin(t), l = e * .4, k = e * .36; return `M${n(x - c * k - s * l)} ${n(y - s * k + c * l)}L${n(x + c * k + s * l)} ${n(y + s * k - c * l)}`; }).join('');
export const fil = (d, { e = 9, o = 5, c = '', x = '' } = {}) => `<g class="tf-fil${c ? ` ${c}` : ''}"${x}>${o ? p('f0', d, ` stroke-width="${e}" transform="translate(${-o} ${n(o * 1.15)})"`) : ''}${p('f1', d, ` stroke-width="${n(e + 2.6)}"`)}${p('f2', d, ` stroke-width="${e}"`)}${p('f3', brins(d, e), ` stroke-width="${n(e * .27)}"`)}</g>`;

export const tendu = ([x1, y1], [x2, y2], f) => `M${n(x1)} ${n(y1)}C${n(x1 + (x2 - x1) / 3)} ${n(y1 + (y2 - y1) / 3 + f * 1.333)} ${n(x1 + (x2 - x1) * 2 / 3)} ${n(y1 + (y2 - y1) * 2 / 3 + f * 1.333)} ${n(x2)} ${n(y2)}`;
export const corde = (a, b, f, { e = 9, c = '' } = {}) => `<g class="tf-corde${c ? ` ${c}` : ''}" data-fil="${[...a, ...b, f].map(n).join(' ')}">${fil(tendu(a, b, f), { e, o: 0 })}${p('prise', tendu(a, b, f), ` stroke-width="${e * 5}"`)}</g>`;

export const noeud = (x, y, { a = 0, e = 1 } = {}) => g(x, y, `${p('f0', 'M-14 5C-6 -15 14 -15 16 1S-3 21 -14 5Z', ' stroke-width="12" transform="translate(-5 6)"')}${fil('M-17 9C-10 -13 8 -18 15 -7', { e: 9, o: 0 })}${fil('M-15 -9C-7 11 9 17 17 6', { e: 9, o: 0 })}${fil('M-4 -15C5 -7 5 7 -3 15', { e: 9, o: 0 })}`, { a, e });
export const boutNet = (x, y, { a = 0, e = 9 } = {}) => g(x, y, `<ellipse class="tf-coupe" cx="0" cy="0" rx="${n(e * .3)}" ry="${n(e * .62)}"/>${p('coupe2', `M${n(-e * .02)} ${n(-e * .3)}v.1M${n(e * .06)} 0v.1M${n(-e * .02)} ${n(e * .3)}v.1`, ` stroke-width="${n(e * .22)}"`)}`, { a });
export const boutUse = (x, y, { a = 0, e = 1 } = {}) => g(x, y, `${p('use', 'M-4 0C8 -2 16 -10 30 -22M-4 0C10 0 20 -4 38 -9M-4 0C10 1 22 3 41 2M-4 0C9 2 19 8 36 15M-4 0C7 3 13 11 25 26M-4 0C6 4 8 14 11 30')}${p('use2', 'M-4 0C8 -2 16 -10 30 -22M-4 0C10 1 22 3 41 2M-4 0C7 3 13 11 25 26')}`, { a, e });
export const oeillet = (x, y, r = 15) => ({ fond: g(x, y, `<circle class="tf-oe0" cx="-3" cy="4" r="${r}"/><circle class="tf-oe1" r="${r}"/><circle class="tf-oe2" r="${n(r * .56)}"/>`), dessus: g(x, y, p('oe3', `M${-r} 0A${r} ${r} 0 0 0 ${r} 0L${n(r * .56)} 0A${n(r * .56)} ${n(r * .56)} 0 0 1 ${n(-r * .56)} 0Z`) + p('oe4', `M${n(-r * .8)} ${n(r * .1)}A${n(r * .8)} ${n(r * .8)} 0 0 0 ${n(r * .1)} ${n(r * .8)}`)) });
export const aiguille = (x, y, { a = 0, e = 1 } = {}) => g(x, y, `${p('om', 'M-14 5C-4 -3 12 -3 26 1L118 9L26 13C10 16 -6 16 -14 5Z', ' transform="translate(-6 7)"')}${p('ai1', 'M-13 0C-6 -8 10 -8 24 -5L122 0L24 5C10 8 -6 8 -13 0Z')}${p('ai2', 'M-13 0C-6 -8 10 -8 24 -5L122 0L20 -1C8 -4 -2 -3 -13 0Z')}<ellipse class="tf-ai3" cx="2" cy="0" rx="8" ry="2.800"/>`, { a, e });
export const punaise = (x, y, e = 1) => g(x, y, `<circle class="tf-om" cx="-7" cy="9" r="13"/><circle class="tf-pu1" r="14"/><circle class="tf-pu2" cx="2" cy="-2" r="8.500"/>`, { e });

export const bobine = (plein = 1) => { const l = 62 + 72 * plein, H = 208, id = neuf('tf-bo'), y0 = -H - 26, corps = `M${-l} ${y0 + 8}Q0 ${y0 + 44} ${l} ${y0 + 8}C${n(l + 13 * plein)} ${n(y0 + H * .3)} ${n(l + 13 * plein)} ${n(y0 + H * .7)} ${l} ${-34}Q0 2 ${-l} ${-34}C${n(-l - 13 * plein)} ${n(y0 + H * .7)} ${n(-l - 13 * plein)} ${n(y0 + H * .3)} ${-l} ${y0 + 8}Z`;
  let r = '', r2 = ''; for (let y = y0 + 6; y < 6; y += 11) { r += `M${n(-l - 16)} ${n(y)}Q0 ${n(y + 42)} ${n(l + 16)} ${n(y - 5)}`; r2 += `M${n(l * .16)} ${n(y + 24)}Q${n(l * .62)} ${n(y + 18)} ${n(l + 14)} ${n(y - 1)}`; }
  const disque = (y, k) => `${p(`bo${k}b`, `M-150 ${y}V${y + 18}C-150 ${y + 50} 150 ${y + 50} 150 ${y + 18}V${y}Z`)}<ellipse class="tf-bo${k}h" cx="0" cy="${y}" rx="150" ry="25"/>`;
  return `<ellipse class="tf-om" cx="-26" cy="-4" rx="168" ry="30"/>${disque(-32, 1)}<clipPath id="${id}"><path d="${corps}"/></clipPath>${p(plein > .3 ? 'bo2' : 'bo3', corps)}${plein > .3 ? `<g clip-path="url(#${id})">${p('bo4', r)}${p('bo5', r2)}</g>` : [0, 1, 2, 3].map((q) => { const y = y0 + 104 + q * 15; return p('bo7', `M${-l - 3} ${y}Q0 ${y + 40} ${l + 3} ${y - 4}`) + p('bo8', `M${-l - 1} ${y}Q0 ${y + 40} ${l + 1} ${y - 4}`); }).join('') + p('bo7', `M${l + 2} ${y0 + 146}C${l + 40} ${y0 + 160} ${l + 6} ${y0 + 190} ${l + 48} ${y0 + 204}`) + p('bo8', `M${l + 2} ${y0 + 146}C${l + 40} ${y0 + 160} ${l + 6} ${y0 + 190} ${l + 48} ${y0 + 204}`)}${disque(y0 - 12, 1)}<ellipse class="tf-bo6" cx="0" cy="${y0 - 14}" rx="38" ry="7"/>`; };

export const cssFil = `
.tf-f0,.tf-f1,.tf-f2,.tf-f3{fill:none;stroke-linecap:round;stroke-linejoin:round}.tf-f0{stroke:var(--nuit);stroke-opacity:.16}.tf-f1{stroke:var(--nuit)}.tf-f2{stroke:var(--champ)}.tf-f3{stroke:var(--b64)}
.tf-prise{fill:none;stroke:transparent;stroke-linecap:round;pointer-events:stroke;cursor:grab;touch-action:pan-y}.tf-prise:active{cursor:grabbing}
.tf-pal .tf-f1{stroke:var(--b52)}.tf-pal .tf-f2{stroke:var(--b90)}.tf-pal .tf-f3{stroke:var(--b64)}
.tf-coupe{fill:var(--b90);stroke:var(--nuit);stroke-width:1.300}.tf-coupe2{fill:none;stroke:var(--champ);stroke-linecap:round}
.tf-use{fill:none;stroke:var(--nuit);stroke-width:4.600;stroke-linecap:round}.tf-use2{fill:none;stroke:var(--b52);stroke-width:2.400;stroke-linecap:round}
.tf-oe0{fill:var(--nuit);fill-opacity:.18}.tf-oe1,.tf-oe3{fill:var(--trait)}.tf-oe2{fill:var(--nuit)}.tf-oe4{fill:none;stroke:var(--papier);stroke-width:2.400;stroke-linecap:round}
.tf-om{fill:var(--nuit);fill-opacity:.16}.tf-ai1{fill:var(--trait);stroke:var(--nuit);stroke-width:1.600;stroke-linejoin:round}.tf-ai2{fill:var(--papier)}.tf-ai3{fill:var(--nuit)}
.tf-pu1{fill:var(--champ)}.tf-pu2{fill:var(--b58)}
.tf-bo1b{fill:var(--nuit)}.tf-bo1h{fill:var(--c3)}.tf-bo2{fill:var(--champ)}.tf-bo3{fill:var(--b76)}.tf-bo4{fill:none;stroke:var(--nuit);stroke-width:2.600;stroke-opacity:.6}.tf-bo5{fill:none;stroke:var(--b58);stroke-width:3.400;stroke-linecap:round}.tf-bo6{fill:var(--sol)}.tf-bo7{fill:none;stroke:var(--nuit);stroke-width:14;stroke-linecap:round}.tf-bo8{fill:none;stroke:var(--b52);stroke-width:10.500;stroke-linecap:round}
`;
export const rond = (x, y, a, b = a, t = 0) => { const k = .5523, c = Math.cos(t), s = Math.sin(t), q = (u, v) => `${n(x + u * a * c - v * b * s)} ${n(y + u * a * s + v * b * c)}`; return `M${q(-1, 0)}C${q(-1, -k)} ${q(-k, -1)} ${q(0, -1)}C${q(k, -1)} ${q(1, -k)} ${q(1, 0)}C${q(1, k)} ${q(k, 1)} ${q(0, 1)}C${q(-k, 1)} ${q(-1, k)} ${q(-1, 0)}`; };
