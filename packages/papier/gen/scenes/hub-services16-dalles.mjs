import { CLES } from './hub-services16-texte.mjs';
const f = (d, c) => `<path d="${d}" fill="var(--${c})"/>`, l = (d, c, w = 2) => `<path d="${d}" fill="none" stroke="var(--${c})" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const motif = (k, w, h) => `<pattern id="d6-${k}" width="${w}" height="32" patternUnits="userSpaceOnUse">${h}</pattern>`;
const LETTRES = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', CL = 62;
const carte = (x, a, h, c) => `<g transform="translate(${x} 0) rotate(${a})">${f(`M0 -6H50V${h}H0Z`, 'papier')}${f(`M0 -6H50V6H0Z`, c)}${l(`M8 14H36M8 21H${h > 27 ? 42 : 30}`, 'b76')}</g>`;
export const motifs = `<svg class="d6-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>${[
  motif('ressaisie', 154, `${f('M0 0H154V32H0Z', 'papier')}${l('M0 4.500H154M0 9H154M0 13.500H154', 'b76', 1.4)}${f('M0 18H154V32H0Z', 'b90')}${Array.from({ length: 11 }, (_, i) => `<circle cx="${7 + i * 14}" cy="25" r="3" fill="var(--champ)"/>`).join('')}${l('M0 18V32', 'champ', 2)}`),
  motif('tableur', CL * 26, `${f(`M0 0H${CL * 26}V32H0Z`, 'b52')}${f(`M${CL * 2} 0h${CL}V32h-${CL}Z`, 'lum')}${l(LETTRES.split('').map((_, i) => `M${i * CL} 0V32`).join(''), 'champ', 2)}${LETTRES.split('').map((x, i) => `<text x="${i * CL + CL / 2}" y="22" text-anchor="middle" class="${i === 2 ? 'd6-tn' : 'd6-tb'}">${x}</text>`).join('')}`),
  motif('reponses', 262, `${f('M4 -8H150V14Q150 23 141 23H34L20 32V23H13Q4 23 4 14Z', 'm-agents')}${l('M18 9H112', 's-agents', 3)}${f('M160 -8H256V12Q256 20 248 20H244V29L232 20H168Q160 20 160 12Z', 'papier')}${l('M174 8H234', 'b76', 3)}`),
  motif('prospects', 330, `${f('M0 0H330V5H0Z', 'sol')}${carte(4, 0, 28, 'champ')}${carte(58, 3, 25, 'm-apps')}${carte(112, -2, 30, 'b64')}${l('M176 5v9M204 5v9', 'sol', 3)}${carte(222, 2, 26, 'champ')}${carte(275, -3, 29, 'b64')}`),
  motif('site', 60, `${f('M0 0H30V16A15 15 0 0 1 0 16Z', 'm-sites')}${f('M30 0H60V16A15 15 0 0 1 30 16Z', 'papier')}${f('M0 0H60V3H0Z', 's-sites')}`),
  motif('commencer', 148, `${f('M0 0H74V32L0 22Z', 'menthe')}${f('M74 0H148V22L74 32Z', 'menthe-2')}${l('M8 9q14 -8 24 2t22 4', 's-conseil', 2.6)}${l('M88 15q12 6 22 -4t30 -2', 'champ', 2.6)}<circle cx="122" cy="8" r="4" fill="var(--papier)"/>`),
].join('')}</defs></svg>`;
const loupe = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${l('M10 3a7 7 0 1 0 .1 0Z', 'champ', 3)}${l('M15.500 15.500L21 21', 'champ', 3.6)}</svg>`;
export const dalle = (k, cls = '') => (k === 'visibilite' ? `<span class="d6 d6-v ${cls}" aria-hidden="true">${loupe}<i></i></span>`.replace(/<i><\/i>/, '<span class="d6-cu"></span>') : `<svg class="d6 d6-${k} ${cls}" width="100%" height="32" aria-hidden="true" focusable="false"><rect width="100%" height="32" fill="url(#d6-${k})"/></svg>`);
export const toutes = (cls = '') => CLES.map((k) => dalle(k, cls)).join('');
export const cssDalles = `
.d6-defs{position:absolute}.d6{display:block;width:100%;height:32px;overflow:hidden}.d6-tb,.d6-tn{font:700 17px var(--texte);fill:var(--papier)}.d6-tn{fill:var(--sol)}
.d6-v{display:flex;align-items:center;gap:7px;padding:0 9px;background:var(--papier);border:solid var(--champ);border-width:0 4px 4px;border-radius:0 0 16px 16px}.d6-v svg{flex:none;width:20px;height:20px}.d6-cu{width:2.500px;height:17px;background:var(--champ)}
/* la grille garde ses colonnes entières : ni lettre ni case coupée */
@media (min-width:861px) and (max-width:1150px){:is(.t6-tab,.m6-face) .d6.d6-tableur{flex:0 0 124px}}
`;
