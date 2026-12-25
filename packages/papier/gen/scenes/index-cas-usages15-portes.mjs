import { teinte } from '../../kit-v15/teintes.mjs';
import { figure, laMain, cap } from './index-cas-clients15-gens.mjs';
export const n1 = (x) => +(+x).toFixed(1);
export const cache = 'aria-hidden="true" focusable="false"';
export const P = (l) => `${l.map(([x, y], i) => `${i ? 'L' : 'M'}${n1(x)} ${n1(y)}`).join('')}Z`;
export const ELLE = { coif: 'chignon', haut: 'veste', c: 'kcg-b64', bas: 'kcg-n' };
const alea = (g) => () => (g = (g * 9301 + 49297) % 233280) / 233280;
export const pile = (x, y, l, k, { p = 0, h = 6, g = 7, d = 6, ec = 9 } = {}) => { const r = alea(g); let o = ''; for (let i = 0; i < k; i++) { const e = (r() - .5) * ec + p * (i / k) ** 1.6, w = l * (.9 + r() * .16), c = i % d === d - 2 ? 'kup-do' : i % 2 ? 'kup-f1' : 'kup-f2'; o += `<path class="${c}" d="M${n1(x + e - w / 2)} ${n1(y - (i + 1) * h)}h${n1(w)}v${n1(h + .4)}h${n1(-w)}Z"/>`; } return o; };
export const feuille = (x, y, r = 0, e = 1, c = '') => `<g${c ? ` class="${c}"` : ''} transform="translate(${n1(x)} ${n1(y)}) rotate(${r}) scale(${e})"><path class="kup-f1" d="M-17 -22H8L17 -13V22H-17Z"/><path class="kup-f3" d="M8 -22L17 -13H8Z"/><path class="kup-tr" d="M-10 -9H7M-10 0H9M-10 9H3"/></g>`;
export const lettre = (x = 0, y = 0, r = 0, e = 1) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${r}) scale(${e})"><path class="kup-om" d="M-34 -16H24V26H-34Z"/><path class="kup-f1" d="M-28 -21H30V21H-28Z"/><path class="kup-pl" d="M-28 -21L1 4L30 -21"/></g>`;

const classeurs = (x, y, l) => l.map((c, i) => `<path class="kup-c${c}" d="M${x + i * 15} ${y - (i % 3 === 1 ? 44 : 50)}h13V${y}h-13Z"/>`).join('');
const plein = `<svg class="kup-s" viewBox="0 0 300 600" preserveAspectRatio="xMidYMax slice" style="${teinte('apps', 'jour')}" ${cache}><path class="kup-m1" d="M0 0H300V600H0Z"/><path class="kup-m2" d="M0 0L36 40V446L0 600ZM300 0L268 40V446L300 600Z"/><path class="kup-m0" d="M0 0H300L268 40H36Z"/><path class="kup-m3" d="M0 600L36 446H268L300 600Z"/>
<path class="kup-m4" d="M36 150H268V159H36ZM36 246H268V255H36Z"/>${classeurs(128, 150, [0, 1, 2, 0, 1, 2, 0, 1])}${classeurs(60, 246, [2, 0, 1])}${classeurs(186, 246, [1, 2, 0, 1, 2])}
<path class="kup-n" d="M150 0h4v70h-4Z"/><path class="kup-c2" d="M128 96L141 68H163L176 96Z"/><path class="kup-m5" d="M128 96H176L262 446H46Z"/>
${pile(232, 456, 64, 21, { p: 12, g: 4 })}${feuille(236, 120, 26, .9)}
<path class="kup-om" d="M64 566H232L206 584H30Z"/>${figure({ ...ELLE, x: 126, y: 574, e: 1.34, p: -7, incline: -10, air: 'las', b: [-3, -140], pa: [24, 0], pr: [-22, 0], ma: [54, -116], ga1: 'ouverte', ca: 1, mr: [70, -122], gr1: 'ouverte', cr: 1, aa: -4, ar: -4, tr: `<g transform="translate(-4 -7)">${pile(0, 0, 60, 27, { p: -6, g: 21, h: 6 })}</g>` })}
${pile(44, 600, 84, 25, { p: -10, g: 3 })}${pile(268, 604, 78, 15, { p: 8, g: 12 })}${feuille(150, 590, 82, 1)}</svg>`;

const F = [150, 246], L = 300, H = 600, T = [1, .735, .54, .4, .3, .225], pt = (u, v, s) => [F[0] + (u * L - F[0]) * s, F[1] + (v * H - F[1]) * s], entre = (a, b, t) => 1 / (1 / a + (1 / b - 1 / a) * t);
const rect = (s) => P([pt(0, 0, s), pt(1, 0, s), pt(1, 1, s), pt(0, 1, s)]);
const auSol = (k, u, t, r, l = .085, p = .085) => { const c = Math.cos(r), s = Math.sin(r), z = 1 / entre(T[k], T[k + 1], t); return P([[-l, -p], [l, -p], [l, p], [-l, p]].map(([x, y]) => { const du = x * c * .9 - y * s, dz = (x * s * .9 + y * c) * 1.15; return pt(u + du, 1, 1 / (z + dz)); })); };
const FEUILLES = [[[.2, .55, .4], [.72, .3, 1.1], [.88, .76, .2]], [[.26, .36, .9], [.8, .2, .3]], [[.34, .3, .5], [.7, .56, 1.1], [.2, .8, .3]], [[.28, .4, .6], [.62, .6, .1]], [[.5, .5, .3]]];
const travee = (k) => { const a = T[k], b = T[k + 1], e1 = entre(a, b, .22), e2 = entre(a, b, .7), l1 = entre(a, b, .3), l2 = entre(a, b, .66), pte = (u) => P([pt(u, .16, e1), pt(u, .16, e2), pt(u, 1, e2), pt(u, 1, e1)]);
  return `${k % 2 ? `<path class="kup-po" d="${pte(0)}${pte(1)}"/>` : ''}<path class="kup-lu" d="${P([pt(.3, 0, l1), pt(.7, 0, l1), pt(.7, 0, l2), pt(.3, 0, l2)])}"/><path class="kup-fe" d="${FEUILLES[k].map((f) => auSol(k, ...f)).join('')}"/><path class="kup-nu kup-nu${k}" fill-rule="evenodd" d="${rect(a)}${rect(b)}"/>`; };
const boite = `<path class="kup-g" d="M0 0H300V600H0Z"/><path class="kup-d" d="${P([[150, 246], [300, 0], [300, 600]])}"/><path class="kup-p" d="${P([[0, 0], [300, 0], [150, 246]])}"/><path class="kup-so" d="${P([[0, 600], [300, 600], [150, 246]])}"/><path class="kup-g" d="${rect(T[5])}"/>`;
const bout = `<path class="kup-po" d="${P([pt(.26, .2, T[5]), pt(.74, .2, T[5]), pt(.74, 1, T[5]), pt(.26, 1, T[5])])}"/><path class="kup-nu kup-nu4" d="${rect(T[5])}"/>`;
const bras = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s} 1)"><svg x="0" y="-60" width="170" height="120" viewBox="0 -60 170 120"><g transform="translate(74 -6)">${laMain('doigt', { k: .62, a: -3 })}</g><path class="${c}" d="${cap([-24, 8], 22, [62, -5], 14)}"/><path class="kup-om" d="M0 -40H9V40H0Z"/></svg></g>`;
const vide = `<svg class="kup-s" viewBox="0 0 300 600" preserveAspectRatio="xMidYMax slice" style="${teinte('agents', 'nuit')}" ${cache}>${boite}${bout}${[4, 3, 2, 1, 0].map(travee).join('')}<g class="kup-qui"><path class="kup-om" d="${auSol(1, .52, .42, .2, .2, .17)}"/><path class="kup-dos" d="${auSol(1, .5, .46, .2, .19, .17)}"/><path class="kup-fe" d="${auSol(1, .52, .44, .34, .13, .12)}"/>${bras(54, 236, 1, 'kcg-b76')}${bras(246, 274, -1, 'kcg-papier')}</g></svg>`;
const battant = (d) => `<svg class="kup-v" viewBox="0 0 300 600" preserveAspectRatio="none" ${cache}><g${d ? ' transform="matrix(-1 0 0 1 300 0)"' : ''}><path class="kup-v1" d="M0 0H300V600H0Z"/><path class="kup-v2" d="M34 36H138V318H34ZM162 36H266V318H162ZM34 356H138V560H34ZM162 356H266V560H162Z"/><path class="kup-v3" d="M34 36H138V46H34ZM162 36H266V46H162ZM34 356H138V366H34ZM162 356H266V366H162ZM128 46H138V318H128ZM256 46H266V318H256ZM128 366H138V560H128ZM256 366H266V560H256Z"/><path class="kup-v4" d="M291 0H300V600H291Z"/><circle class="kup-v5" cx="276" cy="338" r="13"/><path class="kup-v6" d="M280 332H226Q220 332 220 338Q220 344 226 344H280Z"/><path class="kup-v5" d="M272 362h8v18h-8Z"/></g></svg>`;
export const porte = (k, dedans = '') => `<span class="kup kup-${k}"><span class="kup-o">${dedans || (k ? vide : plein)}${battant(k)}</span></span>`;
export const cssPortes = `
.kup{position:relative;display:block;height:100%;box-shadow:0 0 0 var(--ca,14px) var(--h3),calc(var(--ca,14px)*-.8) var(--ca,14px) 0 var(--ca,14px) var(--mi);clip-path:inset(-40px -40px 0 -40px)}.kup-o{position:absolute;inset:0;overflow:hidden;display:block}.kup-s,.kup-v{position:absolute;inset:0;width:100%;height:100%;display:block}
.kup-v{transform-origin:0 46%;transform:perspective(1500px) rotateY(var(--o,78deg))}.kup-1 .kup-v{transform-origin:100% 46%;transform:perspective(1500px) rotateY(calc(var(--o,78deg)*-1))}
.kup-m0{fill:var(--h3)}.kup-m1{fill:var(--h1)}.kup-m2{fill:var(--loin)}.kup-m3{fill:var(--sol-s)}.kup-m4{fill:var(--mi)}.kup-m5{fill:var(--h3);opacity:.75}.kup-n{fill:var(--nuit)}.kup-c0{fill:var(--b52)}.kup-c1{fill:var(--b76)}.kup-c2{fill:var(--c1)}
.kup-f1{fill:var(--papier)}.kup-f2{fill:var(--b90)}.kup-f3{fill:var(--b76)}.kup-do{fill:var(--b64)}.kup-tr,.kup-pl{fill:none;stroke:var(--b64);stroke-width:3}.kup-pl{stroke-linejoin:round}.kup-om{fill:var(--nuit);fill-opacity:.24}
.kup-g{fill:var(--bord)}.kup-d{fill:var(--objet)}.kup-p{fill:var(--h3)}.kup-so{fill:var(--objet-2)}.kup-po{fill:var(--loin)}.kup-lu{fill:var(--lum)}.kup-fe{fill:var(--papier)}.kup-dos{fill:var(--lum)}.kcg-papier{fill:var(--papier)}.kup-nu{fill:var(--avant);opacity:0}
.kup-v1{fill:var(--b58)}.kup-v2{fill:var(--b52)}.kup-v3{fill:var(--b45)}.kup-v4{fill:var(--b76)}.kup-v5{fill:var(--c1)}.kup-v6{fill:var(--b90)}
`;
export { plein, vide, battant };
