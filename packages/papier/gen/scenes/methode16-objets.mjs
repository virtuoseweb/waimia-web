import { n, gens, court, temoin, cssGens } from './methode16-gens.mjs';
const c3 = (x) => +(+x).toFixed(3);
export const boite = (x, y, [a, b, l, h], d, cl = '', at = '') => `<svg class="me-g${cl ? ` ${cl}` : ''}" viewBox="${a} ${b} ${l} ${h}" style="left:calc(${x} + ${c3(a / 96)}*var(--L));top:calc(${y} + ${c3(b / 96)}*var(--L));width:calc(${c3(l / 96)}*var(--L));height:calc(${c3(h / 96)}*var(--L))"${at} aria-hidden="true" focusable="false">${d}</svg>`;
export const pied = (x = 0, r = 62) => `<ellipse class="ob-pi" cx="${x - 14}" cy="2" rx="${r}" ry="8"/>`;
export const qui = (q, pose, { x = 0, mi = 0, o = {}, s = 62 } = {}) => `<g transform="translate(${x} 0)">${s ? pied(0, s) : ''}<g${mi ? ' transform="scale(-1 1)"' : ''}>${gens(q, pose, { mi, ...o })}</g></g>`;
export const seul = (q, pose, x, y, cl = '', o = {}) => boite(x, y, [-150, -345, 320, 365], qui(q, pose, o), cl);

const PAS = 440, noms = new Map();
export const coureur = (q, x, y, cl = '', tem = 0) => { const k = `me-c${q[0]}${tem}`; noms.set(k, [q, tem]); return `<div class="me-cr ${cl}" style="left:${x};top:${y}" aria-hidden="true"><svg viewBox="-220 -345 440 365" focusable="false"><g class="me-bd">${Array.from({ length: 8 }, (_, i) => `<use href="#${k}-${i}" x="${i * PAS}"/>`).join('')}</g></svg></div>`; };
export const reserve = (de) => `<svg class="me-res" width="0" height="0" aria-hidden="true" focusable="false"><defs>${[...noms].map(([k, [q, tem]]) => court(q, { tem }).replace(/<g class="ge-f ge-f(\d)">/g, (_, i) => `<g id="${k}-${i}">`)).join('')}${Object.entries(de).map(([k, v]) => `<g id="${k}">${v}</g>`).join('')}</defs></svg>`;
export const reprend = (k, x, y, cl = '', cadre = [-150, -345, 320, 365]) => boite(x, y, cadre, `<use href="#${k}"/>`, cl);

const ALEA = [2, -1, 1, -2, 0, 1.6, -1.2, .6, -.6];
export const jours = (J, C = [], fait = 0) => { let k = fait, r = ''; J.forEach((rang, j) => rang.forEach((q, i) => { const x0 = 2 + i * 80, y0 = 2 + j * 92; r += `<path class="ob-ca" d="M${x0} ${y0}h72v80h-72Z"/>`; const c = C[j]?.[i] || 0, tot = q + c;
  for (let t = 0; t < tot; t++) { const g = Math.floor(t / 5), u = t % 5, a = ALEA[(k * 5 + t) % 9], rouge = t >= q, X = x0 + 13 + g * 52 + u * 9.5; r += `<path class="ob-tt${rouge ? ' ob-tc' : ''}" style="--i:${k++}" d="${u === 4 ? `M${n(x0 + 7 + g * 52)} ${n(y0 + 58 + a)}L${n(x0 + 48 + g * 52)} ${n(y0 + 22 - a)}` : `M${n(X + a * .7)} ${n(y0 + 18 + a)}L${n(X - a * .5)} ${n(y0 + 62 - a)}`}"/>`; } })); return [`<svg class="me-jo" viewBox="0 0 396 178" aria-hidden="true" focusable="false">${r}</svg>`, k]; };

export const fanion = () => `${pied(0, 26)}<path class="ge-t ge-tn" style="stroke-width:8" d="M0 0V-262"/><path class="ge-p" d="M4 -262H118L96 -224L118 -186H4Z"/><path class="ge-t ge-tn" style="stroke-width:3.4" d="M4 -262H118L96 -224L118 -186H4Z"/>`;
export { temoin };
export const cssObjets = `${cssGens}.me-res{position:absolute;width:0;height:0;overflow:hidden}
.ob-pi{fill:var(--po);fill-opacity:.55}.ob-ca{fill:none;stroke:var(--b76);stroke-width:2.4}.ob-tt{fill:none;stroke:var(--encre);stroke-width:4.4;stroke-linecap:round}.ob-tc{stroke:var(--b58)}
`;
