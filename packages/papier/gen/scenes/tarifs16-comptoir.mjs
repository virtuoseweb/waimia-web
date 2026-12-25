import * as O from './tarifs16-objets.mjs'; import { figure, viser } from './tarifs16-gens.mjs';
const n = O.n, rad = Math.PI / 180, p = (c, d) => `<path class="tv${c}" d="${d}"/>`;

const AXE = [92, -164], RAYON = 44, PAS = 300;
const tour = (k) => { const t = (-90 + k * 45) * rad, c = Math.cos(t), s = Math.sin(t), K = [AXE[0] + RAYON * c, AXE[1] + RAYON * s], o = { b: [-2 + 7 * c, -138 + 7 * s], p: 15 + 8 * c + 13 * s }; return figure({ qui: 'simon', air: k > 1 && k < 5 ? 'effort' : 'calme', ...o, pa: [34, 0], pr: [-34, 0], ma: viser(o, [K[0] - 15, K[1] - 1], 0), mr: viser(o, [K[0] - 11, K[1] + 3], 5, 1), aa: 6, ar: 6 }); };
const support = `${p('o', 'M44 8H108L100 -14H60Z')}${p('n', 'M58 2L74 -22H110L126 2Z')}${p('c', 'M82 -20H102V-164H82Z')}${p('3', 'M96 -20H102V-164H96Z')}${p('4', `M92 ${AXE[1] - 8}H146V${AXE[1] + 8}H92Z`)}${p('o', `M126 ${AXE[1] - 12}H156V${AXE[1] + 28}H126Z`)}${p('n', `M134 ${AXE[1] - 20}Q134 ${AXE[1] - 26} 140 ${AXE[1] - 26}H158Q164 ${AXE[1] - 26} 164 ${AXE[1] - 20}V${AXE[1] + 20}Q164 ${AXE[1] + 26} 158 ${AXE[1] + 26}H140Q134 ${AXE[1] + 26} 134 ${AXE[1] + 20}Z`)}${p('5', `M156 ${AXE[1] - 18}H160V${AXE[1] + 18}H156Z`)}`;

export const TRAIT = -297; const LONG = 240;
export const avecSurligneur = (T, A, k1, k2, o, x = {}, sens = 1) => { const d = (k) => [T[0] + k * Math.cos(A * rad), T[1] + k * Math.sin(A * rad)]; return `<g transform="translate(${n(T[0] + 12 * sens)} ${T[1] + 14}) rotate(${A})">${O.surligneurOmbre(LONG)}</g>${figure({ qui: 'cliente', ...o, ma: viser(o, d(k1), 0), mr: viser(o, d(k2), 5, 1), objet: `<g transform="translate(${T}) rotate(${A})">${O.surligneur(LONG)}</g>`, ...x })}`; };
const POSES = [
  avecSurligneur([62, -334], 97, 118, 172, { b: [0, -140], p: 0, pa: [24, 0], pr: [-20, 0], air: 'leve' }, { incline: -4 }),
  avecSurligneur([94, -322], 114, 104, 168, { b: [4, -140], p: 3, pa: [30, 0], pr: [-24, 0], air: 'calme' }),
  avecSurligneur([118, TRAIT], 126, 92, 164, { b: [16, -137], p: 10, pa: [44, 0], pr: [-30, -4, 12], air: 'effort' }),
  avecSurligneur([118, TRAIT], 130, 92, 164, { b: [0, -140], p: 1, pa: [30, 0], pr: [-26, 0], air: 'calme' }),
];
export const reserve = () => `<svg class="tv-res" width="0" height="0" aria-hidden="true" focusable="false"><defs>${Array.from({ length: 8 }, (_, k) => `<g id="tv-t${k}">${tour(k)}</g>`).join('')}${POSES.map((x, i) => `<g id="tv-s${i}">${x}</g>`).join('')}</defs></svg>`;
export const bobine = '<div class="tv-cyl" aria-hidden="true"><b></b></div>';
const u = (id, x = '') => `<use href="#${id}"${x}/>`;
const bande = Array.from({ length: 9 }, (_, k) => u(`tv-t${k % 8}`, ` x="${k * PAS}"`)).join('');
const ROUE = `${support}<circle class="tvo2" cx="${AXE[0] - 9}" cy="${AXE[1] + 11}" r="${RAYON + 7}"/><g transform="translate(${AXE})"><g class="tv-rou">${O.roue(RAYON)}</g></g>`;
const manivelle = `${ROUE}<svg class="tv-fen" x="-120" y="-350" width="${PAS}" height="358" viewBox="-120 -350 ${PAS} 358"><g class="tv-bob">${bande}</g></svg>`;
const OS = { b: [-6, -139], p: 1 }, bonsoir = (k) => figure({ qui: 'simon', ...OS, air: 'leve', pa: [26, 0], pr: [-30, 0], ma: viser(OS, [AXE[0] - 14, AXE[1] - RAYON + 2], 0), aa: 6, mr: [[64, -314], [82, -298]][k], cr: -1, gr1: 'ouverte', ar: [-72, -48][k] }), salut = `${ROUE}<g class="tv-sa0">${bonsoir(0)}</g><g class="tv-sa1">${bonsoir(1)}</g>`;
const trait = POSES.map((_, i) => u(`tv-s${i}`, ` class="tv-po tv-po${i}"`)).join('');
const svg = (c, vb, l, h, d) => `<svg class="${c}" viewBox="${vb}" width="${l}" height="${h}" aria-hidden="true" focusable="false">${d}</svg>`;

export const caisse = ({ classe = '', id = '', simon = 1, cliente = 1, dedans = '', plus = '', tel: { h = 112, e = .34, x1 = 40, x2 = 348, fond = '', mobile = '' } = {} } = {}) => `<div class="tv-cs${classe ? ` ${classe}` : ''}"${id ? ` id="${id}"` : simon === 1 ? ' data-visuel' : ''}><div class="tv-gens" aria-hidden="true">${simon ? svg('tv-gg tv-gr', '-150 -330 330 340', 330, 340, simon === 2 ? salut : manivelle) : ''}${cliente ? svg('tv-gd tv-gr', '-360 -370 460 380', 460, 380, `<g transform="scale(-1 1)">${trait}</g>`) : ''}${plus}</div>
<div class="tv-corps"${id || simon === 2 ? ' data-visuel' : ''}><svg class="tv-gm tv-pt" viewBox="0 0 390 ${h}" aria-hidden="true" focusable="false">${fond}<g transform="translate(${x1} ${h}) scale(${e})">${simon === 2 ? salut : manivelle}</g>${cliente ? `<g transform="translate(${x2} ${h}) scale(${-e} ${e})">${trait}</g>` : ''}${mobile}</svg>${dedans}</div><span class="tv-lame" aria-hidden="true"></span><span class="tv-socle" aria-hidden="true"></span></div>`;
