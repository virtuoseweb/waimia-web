import { chat } from '../../kit-v15/scenes/chat.mjs';
const n = (v) => +v.toFixed(1);
export const TABLE = { x: 1130, y: 639, k: .3, theta: 72, P: 5200, r: 950, oy: 558 };
export const proj = (x, y) => { const { k, theta, P, oy } = TABLE, a = theta * Math.PI / 180, X = x - 720, Y = y - oy, f = P / (P - Y * Math.sin(a)); return [TABLE.x + k * X * f, TABLE.y + k * Y * Math.cos(a) * f]; };
const trace = (pts) => `M${pts.map(([x, y]) => proj(x, y).map(n).join(' ')).join('L')}Z`;
export const rectP = (x, y, l, h) => trace([[x, y], [x + l, y], [x + l, y + h], [x, y + h]]);
const disque = (r, dy = 0) => { const p = []; for (let i = 0; i < 72; i++) { const a = i / 36 * Math.PI, [X, Y] = proj(720 + r * Math.cos(a), TABLE.oy + r * Math.sin(a)); p.push(`${n(X)} ${n(Y + dy)}`); } return `M${p.join('L')}Z`; };

export const calque = (c, classe = '') => `<svg class="ct-c${classe ? ` ${classe}` : ''}" viewBox="0 0 1440 900" aria-hidden="true" focusable="false">${c}</svg>`;

const LARGE = 58, DEB = 818, NB = 24;
const store = () => { const haut = 104, bas = 186, f = 26; let blanc = '', bleu = '', ombre = '';
  for (let i = 0; i < NB; i++) { const x = DEB + i * LARGE, xh = 846 + i * (LARGE - 1.1), p = `M${n(xh)} ${haut}H${n(xh + LARGE - 1.1)}L${x + LARGE} ${bas}V${bas + 14}a${LARGE / 2} ${f} 0 0 1 -${LARGE} 0V${bas}Z`; if (i % 2) bleu += p; else blanc += p; ombre += `M${x - 14} ${bas + 4}h${LARGE}v22a${LARGE / 2} ${f} 0 0 1 -${LARGE} 0Z`; }
  return `<path class="dv-om" d="${ombre}"/><path fill="var(--papier)" d="${blanc}"/><path fill="var(--b58)" d="${bleu}"/><path class="dv-pli" d="M${DEB} ${bas}H${DEB + NB * LARGE}"/><path fill="var(--nuit)" d="M838 92H2300V106H838Z"/>`; };
const cadre = (x, y, l, h, t) => `<g><path fill="var(--b76)" d="M${x - 7} ${y + 7}h${l}v${h}h-${l}z"/><path fill="var(--papier)" d="M${x} ${y}h${l}v${h}h-${l}z"/>${t}</g>`;
export const devanture = (heure = 'jour') => { const N = heure === 'nuit', v1 = N ? 'var(--lum)' : 'var(--b76)', v2 = N ? 'var(--detail)' : 'var(--b64)'; return `<g class="dv">
<path fill="var(--champ)" d="M846 104H2300V812H846Z"/><path fill="var(--c3)" d="M846 104H886V812H846Z"/><path fill="var(--c1)" d="M886 104H896V812H886Z"/>
<g class="dv-verre"><path class="dv-v1" fill="${v1}" d="M906 150H1384V640H906ZM1412 150H1900V640H1412Z"/><path class="dv-v2" fill="${v2}" d="M906 560H1384V640H906ZM1412 560H1900V640H1412Z"/></g>
${N ? '' : '<path fill="var(--fond)" d="M1030 150H1170L906 648V384ZM1226 150H1272L1012 640H966ZM1620 150H1760L1500 640H1412V542Z"/>'}
${cadre(926, 290, 92, 122, '<path fill="var(--b76)" d="M936 300h72v34h-72z"/><path fill="var(--b90)" d="M936 342h72v6h-72zM936 356h50v6h-50z"/><path fill="var(--b64)" d="M936 374h30v26h-30z"/>')}
${cadre(1272, 258, 92, 122, '<path fill="var(--b90)" d="M1282 268h32v44h-32zM1322 320h32v44h-32z"/><path fill="var(--b64)" d="M1322 268h32v44h-32z"/><path fill="var(--b76)" d="M1282 320h32v44h-32z"/>')}
<path fill="var(--champ)" d="M1240 150h5v52h-5z"/><path fill="var(--champ)" d="M1216 226q0 -26 26.500 -26t26.500 26z"/><path fill="var(--lum)" d="M1229 226h27a13.500 13.500 0 0 1 -27 0z"/>
<path fill="var(--c1)" d="M906 640H1384V652H906ZM1412 640H1900V652H1412Z"/><path fill="var(--c3)" d="M922 676H1368V790H922ZM1428 676H1884V790H1428Z"/><path fill="var(--champ)" d="M934 688H1356V778H934ZM1440 688H1872V778H1440Z"/>
</g>`; };
export const leStore = () => `<g class="dv-store">${store()}</g>`;
export const trottoir = () => `<path fill="var(--sol-s)" d="M-1600 812H3000V1500H-1600Z"/><path fill="none" stroke="var(--mi)" stroke-width="3" d="M700 846H1010M1180 834H1420M860 888H1300M1010 846L996 888M1180 812L1174 834M1300 888L1306 912"/>`;

export const chaise = (x, sol = 850, sens = 1, coul = 'var(--c3)', assise = 'var(--b58)') => `<g class="ct-chaise"><g transform="translate(${x} ${sol}) scale(${sens} 1)"><path fill="none" stroke="${coul}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" d="M-46 -4L-52 -132C-58 -176 -66 -214 -60 -246M-46 -4M44 -4L36 -128M-49 -66L41 -62"/><path fill="none" stroke="${coul}" stroke-width="7" stroke-linecap="round" d="M-50 -140C-40 -176 -46 -206 -54 -232"/><path fill="${assise}" d="M-64 -140H54Q62 -140 62 -132T54 -124H-60Q-68 -124 -68 -132T-64 -140Z"/></g></g>`;
export const pied = () => `<path fill="var(--mi)" d="M870 858a210 16 0 1 0 420 0a210 16 0 1 0 -420 0z"/><path fill="var(--nuit)" d="M1119 690H1141L1145 800H1115Z"/><path fill="none" stroke="var(--nuit)" stroke-width="13" stroke-linecap="round" d="M1130 798C1090 800 1062 822 1040 850M1130 798C1170 800 1198 822 1220 850M1130 798V856"/><path fill="var(--nuit)" d="M1104 742h52v13h-52z"/>`;
export const dessus = (objets = '') => `<g class="ct-dessus-f"><path fill="var(--nuit)" d="${disque(950, 11)}"/><path fill="var(--champ)" d="${disque(950)}"/><path fill="var(--papier)" d="${disque(922)}"/>${objets}</g>`;
export const objetsRdv = () => `<path fill="var(--trait)" d="${rectP(50, 266, 660, 540)}"/><path fill="var(--champ)" d="${rectP(64, 250, 660, 540)}"/><path fill="var(--papier)" d="${rectP(110, 270, 560, 40)}"/>${[0, 1, 2, 3, 4].map((l) => [0, 1, 2, 3, 4].map((c) => `<path fill="var(--${l === 1 && c === 1 ? 'lum' : 'c1'})" d="${rectP(92 + c * 122, 372 + l * 80, 112, 68)}"/>`).join('')).join('')}${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path fill="var(--champ)" d="${rectP(724, 300 + i * 68, 110, 60)}"/>`).join('')}<path fill="var(--trait)" d="${rectP(868, 266, 494, 540)}"/><path fill="var(--b90)" d="${rectP(882, 250, 494, 540)}"/><path fill="var(--nuit)" d="${rectP(882, 250, 494, 62)}"/><path fill="var(--papier)" d="${rectP(1010, 334, 340, 60)}"/>`;
export const objetsMessage = () => `<path fill="var(--trait)" d="${trace([[816, 575], [816, 893], [1364, 893], [1364, 575]])}"/><path fill="var(--sol)" d="${trace([[828, 563], [1102, 452], [1376, 563], [1376, 700], [828, 700]])}"/><path fill="var(--b90)" d="${rectP(866, 104, 472, 600)}"/>${[[161, 54], [262, 54], [364, 108]].map(([y, h]) => `<path fill="var(--papier)" d="${rectP(892, y, 420, h)}"/>`).join('')}${[128, 229, 331].map((y, i) => `<path fill="var(--encre)" d="${rectP(892, y, [170, 190, 214][i], 13)}"/>`).join('')}<path fill="var(--champ)" d="${trace([[828, 563], [1080, 664], [1124, 664], [1376, 563], [1376, 881], [828, 881]])}"/><path fill="var(--papier)" d="${rectP(866, 688, 472, 56)}"/>`;
export const leChat = ({ x, y, sol, e = 1.35 }) => `<g class="ct-chat"><g class="ct-ch1">${chat({ x, y, e, sens: 1, pose: 'assis' })}</g><g class="ct-ch2">${chat({ x: x - 56, y: (y + sol) / 2 + 6, e, sens: -1, pose: 'saut' })}</g><g class="ct-ch3">${chat({ x: x - 98, y: sol, e, sens: 1, pose: 'assis' })}</g></g>`;

export const cssDecor = `
.reserve{position:absolute}
.ct-c{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.dv-om{fill:var(--c1)}.dv-pli{fill:none;stroke:var(--nuit);stroke-opacity:.28;stroke-width:3}
/* sans script ni mouvement, la chaise est libre et le chat est à côté */
.ct-ch1,.ct-ch2{visibility:hidden}.ct-chat[data-p] g[class^=ct-ch]{visibility:hidden}.ct-chat[data-p="1"] .ct-ch1,.ct-chat[data-p="2"] .ct-ch2,.ct-chat[data-p="3"] .ct-ch3{visibility:visible!important}
`;
