import * as O from './agence16-objets.mjs'; import * as M from './agence16-mains.mjs';
const p = (c, d, x = '') => `<path class="nq-${c}"${x} d="${d}"/>`, n = O.n;
export const COURSE = 160;
const XG = [0, 1, 2, 3, 4, 5].map((j) => O.X0 + O.PAS * j + O.PAS / 2);
const LIGNE = 52, SOCLE = 106;
const profil = (i) => { const c = O.CRANS[i], P = [[0, 8], [O.X0 - O.CH, 8], [O.X0 + O.CH, 8 + c[0]]]; for (let j = 1; j < 6; j++) P.push([O.X0 + j * O.PAS - O.CH, 8 + c[j - 1]], [O.X0 + j * O.PAS + O.CH, 8 + c[j]]); P.push([O.X0 + 6 * O.PAS, 8 + c[5]], [O.BOUT, 0], [O.BOUT + .6, -5]); return P; };
const Y = (P, s) => { if (s >= P[P.length - 1][0]) return P[P.length - 1][1]; for (let k = 1; k < P.length; k++) if (s <= P[k][0]) { const [a, u] = P[k - 1], [b, v] = P[k]; return u + (v - u) * (s - a) / (b - a); } return 8; };
export const D = 5, F = 47, T0 = 51, T1 = 70;
const images = (i, j) => { const P = profil(i), x = XG[j], fin = 8 + O.CRANS[i][j], a = [[0, -5 - fin]]; for (const [s, y] of [...P].reverse()) { if (s <= x || s > x + COURSE) continue; a.push([D + (F - D) * (x + COURSE - s) / COURSE, y - fin]); } a.push([F, 0], [100, 0]); return a.map(([t, q]) => `${n(t)}%{--nqg:${n(q)}}`).join(''); };
const cles = [0, 1, 2, 3];
export const imagesCles = `@property --nqg{syntax:'<number>';inherits:true;initial-value:0}${cles.map((i) => XG.map((_, j) => `@keyframes nq-g${i}${j}{${images(i, j)}}`).join('')).join('')}
@keyframes nq-avance{0%,${D}%{transform:translateX(-${COURSE}px)}${F}%,100%{transform:none}}
@keyframes nq-tour{0%,${T0}%{transform:none}${(T0 + T1) / 2}%{transform:scaleY(.1)}${T1}%,100%{transform:none}}
@keyframes nq-poigne{0%,${F}%{rotate:0deg}${(T0 + T1) / 2}%{rotate:7deg}${T1}%{rotate:-1.200deg}${T1 + 8}%,100%{rotate:0deg}}
@keyframes nq-penh{0%,${T0 + 4}%{transform:translateX(74px)}${T1}%,100%{transform:none}}@keyframes nq-penv{0%,${T0 + 4}%{transform:translateY(50px)}${T1}%,100%{transform:none}}
@keyframes nq-tinte{0%{rotate:0deg}${D + 4}%{rotate:9deg}${F}%{rotate:5deg}${F + 4}%{rotate:-7deg}${T0 + 6}%{rotate:4deg}${T1}%{rotate:-6deg}${T1 + 8}%{rotate:4deg}${T1 + 15}%{rotate:-2deg}${T1 + 22}%,100%{rotate:0deg}}`;
const ressort = (x) => `<path class="nq-res" d="M${x - 5} ${LIGNE + 26}L${x + 5} ${LIGNE + 31}L${x - 5} ${LIGNE + 36}L${x + 5} ${LIGNE + 41}L${x - 5} ${LIGNE + 46}L${x + 5} ${LIGNE + 51}"/>`;
export const serrure = (i, anneau = []) => { const c = O.CRANS[i], B = O.BORD[i], demi = [56, 60, 46, 66][i], px = -(B[0] + demi) + 15;
  const pente = [[0], [13, -13], [20, 0, -20]][Math.max(0, anneau.length - 1)] || [];
  const main = (corps) => `<g class="nq-av"><g class="nq-poi2" transform="translate(${px} 4) scale(-1.18 1.18)"><g class="nq-poi3">${corps}</g></g></g>`;
  return `<svg class="nq-srr nq-srr${i}" viewBox="-420 -92 760 312" aria-hidden="true" focusable="false">
${p('se0', 'M34 -72H212V122H34Z')}${p('se4', 'M34 -72H212V-64H34ZM204 -72H212V122H204Z')}${p('se2', `M34 -${LIGNE}H196V${LIGNE}H34Z`)}
${p('se3', XG.map((x) => `M${x - 8} ${LIGNE}H${x + 8}V${SOCLE + 4}H${x - 8}Z`).join(''))}${p('se3', 'M212 -27H340V27H212Z', ' data-pen="h"')}${p('se3', 'M212 -27H270V170H212Z', ' data-pen="v"')}
${XG.map((x, j) => `<g class="nq-gou nq-go${i}${j}" style="--j:${j}"><g class="nq-res1">${ressort(x)}</g><g class="nq-gob">${p('gb', `M${x - 6} ${LIGNE}H${x + 6}V${LIGNE + 25}H${x - 6}Z`)}</g></g>`).join('')}
${main(M.derriere('vous', 1300))}<g class="nq-av"><g transform="translate(${px + 3} 46)"><g class="nq-tin">${O.trousseau({ r: 40, e: .53, angles: pente, cles: anneau })}</g></g></g>
<g class="nq-tour"><g class="nq-tou2">${p('se3', `M20 -11H190V11H20Z${XG.map((x) => `M${x - 8} 0H${x + 8}V${LIGNE}H${x - 8}Z`).join('')}`)}${p('came', 'M190 -36H206V-10H190Z')}
${XG.map((x, j) => `<g class="nq-gou nq-go${i}${j}"><g class="nq-gob">${p('gh', `M${x - 6} ${LIGNE}V${14 + c[j]}A6 6 0 0 1 ${x + 6} ${14 + c[j]}V${LIGNE}Z`)}</g></g>`).join('')}<g class="nq-av"><g transform="translate(${-B[0]} -44)">${O.cle(i, 'h')}</g></g></g></g>
${p('se5', 'M20 -84H34V-13H20ZM20 13H34V134H20Z')}${p('se6', 'M28 -84H34V-13H28ZM28 13H34V134H28Z')}
${main(M.devant())}
<g class="nq-penh">${p('pe1', 'M222 -20H296V20H222Z')}${p('pe2', 'M222 -20H296V-12H222Z')}${p('pe3', 'M232 -5H250V13H232Z')}</g><g class="nq-penv">${p('pe1', 'M219 -20H263V112H219Z')}${p('pe2', 'M255 -20H263V112H255Z')}${p('pe3', 'M228 -10H246V8H228Z')}</g></svg>`; };
export const cssSerrure = `
.nq-srr{display:block;overflow:visible;--kc:var(--nuit);--kd:var(--b58)}
.nq-se0{fill:var(--trait)}.nq-se4{fill:var(--b90)}.nq-se2{fill:var(--papier)}.nq-se3{fill:var(--b58)}.nq-se5{fill:var(--b76)}.nq-se6{fill:var(--b45)}.nq-came{fill:var(--b45)}
.nq-gh{fill:var(--m-apps)}.nq-gb{fill:var(--nuit)}.nq-res{fill:none;stroke:var(--nuit);stroke-width:3;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.nq-gob{transform:translateY(calc(var(--nqg)*1px))}.nq-res1{transform-origin:0 ${SOCLE}px;transform:scaleY(calc((29 - var(--nqg))/29))}
.nq-pe1{fill:var(--b76)}.nq-pe2{fill:var(--papier)}.nq-pe3{fill:var(--b52)}.nq-penv,[data-pen=v]{display:none}
.nq-tour,.nq-tou2{transform-origin:0 0}.nq-poi3{transform-origin:0 0}.nq-tin{transform-origin:0 -40px}
${imagesCles}`;
export const joueSerrure = (tl) => `
.nq-srr :is(.nq-av,.nq-tour,.nq-poi3,.nq-penh,.nq-penv,.nq-tin,.nq-gou){animation:linear both;${tl}}
.nq-srr .nq-av{animation-name:nq-avance}.nq-srr .nq-tour{animation-name:nq-tour}.nq-srr .nq-poi3{animation-name:nq-poigne}.nq-srr .nq-penh{animation-name:nq-penh}.nq-srr .nq-penv{animation-name:nq-penv}.nq-srr .nq-tin{animation-name:nq-tinte}
${cles.map((i) => XG.map((_, j) => `.nq-srr .nq-go${i}${j}{animation-name:nq-g${i}${j}}`).join('')).join('')}`;
