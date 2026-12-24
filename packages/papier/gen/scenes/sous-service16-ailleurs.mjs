import { teinte } from '../../kit-v15/teintes.mjs';
import { figure, viser, auTel, KARIM, COLLEGUE, n } from './sous-service16-gens.mjs'; import { svg, tamis, chaine, papier, arbre, caisse, peniche, ondes, rive, bande } from './sous-service16-outils.mjs';
import { garde } from '../../kit-v15/compteurs.mjs';
export const ailleurs = {}; garde(ailleurs);
const cadre = (x, { W = 640, H = 427, eau = 250 } = {}) => svg(`0 0 ${W} ${H}`, `<defs><clipPath id="tm-vq"><path d="M0 0H${W}V${H}H0Z"/></clipPath></defs><g clip-path="url(#tm-vq)"><path style="fill:var(--fond)" d="M0 0H${W}V${H}H0Z"/>${x}</g>`, 'tm-svg tm-vu', '');
const fond = (eau, W = 640, H = 427) => `<circle style="fill:var(--h2)" cx="${W * .72}" cy="${eau - 20}" r="86"/><circle style="fill:var(--papier)" cx="${W * .72}" cy="${eau - 20}" r="52"/><g transform="translate(-300 ${eau - 620 * .8}) scale(.8)">${rive({ x0: 360, x1: 1900, y: 620, g: 17, fleche: 520, pont: [0, 0] })}</g><path style="fill:var(--h3)" d="M0 ${eau}H${W}V${H}H0Z"/>${ondes(20, W, eau + 24, 5)}${bande(-40, eau - 14, 220, 20, 'papier')}`;
const quai = (y, W = 640, H = 427) => `<path style="fill:var(--sol-s)" d="M-10 ${y}H${W + 10}V${H + 10}H-10Z"/><path class="tm-lisq" d="M-10 ${y}H${W + 10}v5H-10Z"/>`;
const VUES = [
  () => { const T = tamis({ cx: 330, cy: 150, rx: 230, ry: 40, h: 34 }); return cadre(`${fond(262)}${chaine(118, -40, 112, .8, 118)}${chaine(542, -40, 112, .8, 542)}${T.derriere}${papier('demande', { x: 396, y: 96, e: .72, r: -6 })}${papier('enveloppe', { x: 236, y: 118, e: .7, r: 11 })}${T.devant}${papier('pub', { x: 218, y: 262, e: .74, r: -14 })}${papier('facture', { x: 344, y: 304, e: .72, r: 12 })}${papier('cv', { x: 470, y: 264, e: .7, r: -8 })}${quai(388)}`); },
  () => { const K = { x: 418, y: 386, e: 1.02, s: -1, p: 6 }; const c = caisse('', { x: 96, y: 300, l: 190, h: 88, dedans: papier('feuille', { x: 148, y: 284, e: .72, r: -8, om: 0 }) + papier('enveloppe', { x: 222, y: 290, e: .74, r: 7, om: 0 }) }); return cadre(`${fond(240)}${quai(384)}${c.derriere}${c.devant}${figure({ ...KARIM, ...K, air: 'lit', incline: 8, ma: viser(K, [318, 214]), ga1: 'pince', aa: -8, mr: [18, -128], pa: [24, 0], pr: [-24, 0], ta: `<g transform="scale(-1 1)">${papier('demande', { x: -34, y: -30, e: .66, r: -7, om: 0 })}</g>` })}`); },
  () => cadre(`${fond(262)}${arbre({ x: 236, y: 392, e: .96, g: 14 })}${quai(388)}${papier('mot', { x: 446, y: 320, e: .72, r: -12 })}`),
  () => cadre(`${fond(238)}<g transform="translate(-150 -388) scale(.94)">${[0, 1, 2].map((i) => { const c = caisse('', { x: 330 + i * 142, y: 676, l: 130, h: 68, dedans: papier(['cv', 'facture', 'enveloppe'][i], { x: 380 + i * 142, y: 664, e: .62, r: -9 + i * 8, om: 0 }) }); return c.derriere + c.devant; }).join('')}${peniche({ x0: 220, x1: 1000, y: 744 })}</g>${ondes(20, 640, 398, 9)}`),
  () => { const K = { x: 226, y: 386, e: 1.02, s: 1 }; return cadre(`${fond(240)}${quai(384)}${auTel(K, { mr: viser(K, [292, 262], 5), gr1: 'tient', tr: papier('demande', { x: 28, y: -28, e: .6, r: 9, om: 0 }) })}`); },
];
export const vignettes = ({ section, ou, rang } = {}) => { vues.n = (vues.n || 0); const i = vues.n++ % VUES.length; return `<div class="tm-ail tm-ail-${ou || 'part'}">${VUES[i]()}</div>`; };
const vues = {}; garde(vues);
export const cssAilleurs = `
.tm-ail{display:block;width:100%}.tm-ail svg{display:block;width:100%;height:auto}.tm-ail-bas{max-width:640px;margin-inline:auto}
`;
