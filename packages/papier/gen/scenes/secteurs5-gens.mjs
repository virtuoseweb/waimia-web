import { figure, cap } from './index-cas-clients15-gens.mjs';
const P = (c, d) => `<path class="${c}" d="${d}"/>`;
const CASQUE = `${P('kcg-p', 'M-27 -146C-28 -182 40 -184 40 -149H50V-143H-29Z')}${P('kcg-b76', 'M-27 -146C-28 -166 -18 -174 -6 -176C-14 -166 -16 -156 -15 -146ZM-29 -147H50V-143H-29Z')}`;
const CASQUETTE = `${P('kcg-b90', 'M-25 -146C-27 -176 28 -180 31 -152L52 -148C54 -144 52 -142 46 -142L-24 -143Z')}${P('kcg-b76', 'M-25 -146C-26 -162 -18 -170 -8 -173C-14 -162 -15 -152 -14 -143H-24Z')}`;
const SALOPETTE = P('kcg-b90', 'M-20 12L-16 -52H20L23 12ZM-16 -52L-10 -106H-3L-6 -52ZM11 -52L10 -106H16L19 -52Z') + P('kcg-b76', 'M-8 -40H12V-20H-8Z') + '<path class="mt-tache" d="M10 -10a5 4 0 1 0 .1 0ZM-10 0a3 3 0 1 0 .1 0Z"/>';
const RABAT = P('kcg-p', 'M2 -110L12 -110L16 -74L8 -70L0 -74Z'), CRAVATE = P('kcg-n', 'M6 -108L12 -108L13 -100L18 -58L12 -50L6 -58L6 -100Z'), COL = P('kcg-p', 'M-6 -112L8 -112L15 -94L6 -100L-2 -92Z');
const MICRO = '<path class="kcg-l" d="M-14 -150C-14 -178 26 -180 24 -152M-13 -132Q0 -118 20 -122"/>' + P('kcg-c3', 'M-20 -150h10v18h-10Z') + P('kcg-n', 'M17 -126h9v7h-9Z'), LUNETTES = '';
const BADGE = P('kcg-p', 'M-4 -60H12V-38H-4Z') + '<path class="kcg-t" d="M0 -108L4 -60M10 -108L4 -60"/>', GILET = P('kcg-p', 'M-27 -44L-24 -92L-10 -110L2 -40L0 10L-24 10ZM12 -40L12 -108L24 -92L29 -58L26 10L10 10Z');
const METIERS = {
  batiment: { coif: 'court', haut: 'pull', c: 'kcg-b45', devant: SALOPETTE + CASQUETTE, moustache: 1 },
  'e-commerce': { coif: 'chignon', haut: 'pull', c: 'kcg-b58', raye: 1 },
  'industrie-logistique': { coif: 'court', haut: 'veste', c: 'kcg-c1', devant: GILET + CASQUE },
  formation: { coif: 'carre', haut: 'robe', c: 'kcg-b52' },
  therapeutes: { coif: 'chignon', haut: 'veste', c: 'kcg-p' },
  comptabilite: { coif: 'gris', haut: 'veste', c: 'kcg-b45', devant: CRAVATE },
  conseil: { coif: 'court', haut: 'veste', c: 'kcg-c1', devant: COL },
  esn: { coif: 'frise', haut: 'pull', c: 'kcg-b76', devant: BADGE },
  immobilier: { coif: 'carre', haut: 'manteau', c: 'kcg-c3', devant: COL },
  juridique: { coif: 'degarni', haut: 'robe', c: 'kcg-n', devant: RABAT },
  'liberal-independant': { coif: 'gris', haut: 'pull', c: 'kcg-b58' },
  'rh-recrutement': { coif: 'chignon', haut: 'veste', c: 'kcg-b52', devant: COL },
  'services-b2b': { coif: 'degarni', haut: 'veste', c: 'kcg-b45', moustache: 1 },
  'startup-logiciel': { coif: 'frise', haut: 'pull', c: 'kcg-c3', devant: MICRO },
  passant: { coif: 'court', haut: 'pull', c: 'kcg-b52' },
};
export const tenue = (slug) => METIERS[slug] || METIERS.passant;
const AIRS = ['lit', 'calme', 'las'];
export const attable = (slug, k = 0) => figure({ ...tenue(slug), x: k % 2 ? 122 : 78, y: 300, e: .96, s: k % 2 ? -1 : 1, air: AIRS[k % 3], b: [0, -128], p: 9 + (k % 3) * 2, incline: 8, pa: [40, 0], pr: [20, 0], ma: [84, -178], mr: [98, -176], ga1: 'repos', gr1: 'repos' });
export const debout = (slug, o = {}) => figure({ ...tenue(slug), ...o });
export { cap };

const L = (k, f, a = 0) => Array.from({ length: k }, (_, i) => f(i + a)).join('');
const feuille = (x, y, l, h, m = '') => `<path class="mt-om" d="M${x - 4} ${y + 5}h${l}v${h}h${-l}Z"/><path class="kcg-p" d="M${x} ${y}h${l}v${h}h${-l}Z"/>${m}`;
export const TACHES = [
  { devant: `<path class="kcg-b90" d="M-160 134H360V143H-160Z"/><path class="kcg-p" d="M-160 143H360V187H-160Z"/>${L(9, (i) => `<path class="kcg-b76" d="M${i * 58} 151h28v4h-28ZM${i * 58} 162h22v4h-22ZM${i * 58} 173h26v4h-26Z"/><path class="kcg-c3" d="M${i * 58 + 36} 151h11v4h-11ZM${i * 58 + 36} 162h11v4h-11ZM${i * 58 + 36} 173h11v4h-11Z"/>`, -3)}` },
  { devant: `<path class="mt-fil" d="M-160 166H360"/><path class="kcg-n" d="M136 140L142 122H178L184 140Z"/><path class="kcg-c3" d="M144 138L148 126H172L176 138Z"/><path class="kcg-n" d="M130 112C140 104 180 104 190 112V122H176L172 115H148L144 122H130Z"/><path class="mt-fil2" d="M136 138C120 142 116 156 118 166"/>` },
  { fond: `<path class="kcg-l" d="M-200 30H400"/>${L(3, (i) => feuille(i * 200 + 2, 36, 44, 58, `<path class="kcg-b76" d="M${i * 200 + 10} 48h28v4h-28ZM${i * 200 + 10} 58h20v4h-20ZM${i * 200 + 10} 68h26v4h-26Z"/>`) + `<path class="mt-vide" d="M${i * 200 + 136} 37h42v56h-42Z"/><path class="kcg-c3" d="M${i * 200 + 20} 25h7v16h-7ZM${i * 200 + 153} 25h7v16h-7Z"/>`, -1)}`, devant: '<path class="kcg-c3" d="M128 128L190 128L186 141H124Z"/><path class="kcg-b76" d="M132 124H156L160 128H190V132H128Z"/>' },
  { devant: `${L(13, (i) => { const x = i * 44 - 8, p = i % 2 ? 1 : 0, h = p ? 128 : 136, q = p ? 136 : 128; return `<path class="${p ? 'kcg-b90' : 'kcg-p'}" d="M${x} ${h + 4}L${x + 44} ${q + 4}V${p ? 180 : 188}L${x} ${p ? 188 : 180}Z"/><path class="${p ? 'kcg-b58' : 'kcg-b76'}" d="M${x + 7} ${h + 13 + (p ? 1 : -1)}l20 ${p ? 3.6 : -3.6}v4l-20 ${p ? -3.6 : 3.6}ZM${x + 7} ${h + 25 + (p ? 1 : -1)}l30 ${p ? 5.4 : -5.4}v4l-30 ${p ? -5.4 : 5.4}ZM${x + 7} ${h + 37 + (p ? 1 : -1)}l24 ${p ? 4.4 : -4.4}v4l-24 ${p ? -4.4 : 4.4}Z"/>`; }, -4)}` },
  { fond: L(9, (i) => feuille(i * 58 - 160, 16, 44, 60, `<path class="kcg-b76" d="M${i * 58 - 152} 26h28v4h-28ZM${i * 58 - 152} 34h22v4h-22ZM${i * 58 - 152} 58h26v4h-26Z"/><path class="kcg-c3" d="M${i * 58 - 152} 43h28v8h-28Z"/>`)), devant: feuille(120, 126, 62, 15, '<path class="kcg-c3" d="M128 131h30v5h-30Z"/>') },
];
export const symbolesTaches = () => `<svg class="mt-res" width="0" height="0" aria-hidden="true" focusable="false"><defs>${TACHES.map((t, i) => `${t.fond ? `<symbol id="mt-tf-${i}" viewBox="0 0 200 200" overflow="visible">${t.fond}</symbol>` : ''}<symbol id="mt-td-${i}" viewBox="0 0 200 200" overflow="visible">${t.devant}</symbol>`).join('')}</defs></svg>`;
const use = (id, c, m) => `<use class="${c}" href="#${id}" width="200" height="200"${m ? ' transform="translate(200 0) scale(-1 1)"' : ''}/>`;
export const dedans = (slug, k) => `<svg class="mt-de" viewBox="0 0 200 200" aria-hidden="true" focusable="false"><path class="mt-lam" d="M98 -40h4V-6h-4ZM84 -6h32l12 18h-56Z"/>${TACHES.map((t, i) => (t.fond ? use(`mt-tf-${i}`, `mt-t mt-t${i}`, k % 2) : '')).join('')}${slug ? attable(slug, k) : '<path class="kcg-b45" d="M66 60h9v90h-9ZM125 60h9v90h-9Z"/><path class="kcg-b52" d="M64 62C82 54 118 54 136 62V82C118 75 82 75 64 82ZM68 96C84 90 116 90 132 96V112C116 106 84 106 68 112Z"/>'}<path class="mt-ta" d="M-160 140H360V150H-160Z"/><path class="mt-ta2" d="M-160 150H360V240H-160Z"/>${TACHES.map((_, i) => use(`mt-td-${i}`, `mt-t mt-t${i}`, k % 2)).join('')}</svg>`;
export const cssAttable = `
.mt-de{display:block;overflow:visible}.mt-lam{fill:var(--nuit)}.mt-ta{fill:var(--c3)}.mt-ta2{fill:var(--champ)}.mt-om{fill:var(--nuit);fill-opacity:.18}.mt-tache{fill:var(--b52)}
.mt-fil{fill:none;stroke:var(--b76);stroke-width:11;stroke-linecap:round;stroke-dasharray:2 7.6}.mt-fil2{fill:none;stroke:var(--b76);stroke-width:6;stroke-linecap:round;stroke-dasharray:1 6}.mt-vide{fill:none;stroke:var(--c3);stroke-width:3;stroke-dasharray:7 6}
.mt-t{visibility:hidden}
`;
