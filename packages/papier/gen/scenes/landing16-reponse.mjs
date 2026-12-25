import { riche } from '../../kit-v15/textes.mjs';
import { n, feuille, poignee, chaussette } from './landing16-meuble.mjs';
import { elle, POSES } from './landing16-elle.mjs';
const svg = (c, l, h, d, k = '') => `<svg class="${c}" viewBox="0 0 ${l} ${h}" width="${l}" height="${h}" aria-hidden="true" focusable="false"${k}>${d}</svg>`;

const TRI = /^([\s\S]+?,\s+c['’]est\s+[^,]+?)\s((?:un|une|le|la|les|des|vos|votre)\s[^,]+,)\s+([^,]{4,32},)\s+([^,.]{4,32}\.)\s+([\s\S]+)$/;
export const enTrois = (t) => { const m = TRI.exec(String(t || '').trim()); return m ? { amorce: m[1], trois: [m[2], m[3], m[4]], reste: m[5] } : null; };

const trous = (id) => `<svg class="li-tr" width="100%" height="100%" aria-hidden="true" focusable="false"><defs><pattern id="lt-tr-${id}" width="24" height="24" patternUnits="userSpaceOnUse"><circle class="li-h" cx="12" cy="13" r="3.4"/></pattern></defs><rect width="24" height="100%" fill="url(#lt-tr-${id})"/><svg x="100%" width="24" height="100%" overflow="visible"><rect x="-24" width="24" height="100%" fill="url(#lt-tr-${id})"/></svg></svg>`;
export const extrait = (c) => `<div class="lt-ex" data-visuel>${trous('e')}<p class="lt-ex-h">${riche(c.titre)}</p><table><thead><tr>${c.tetes.map((t) => `<th scope="col">${riche(t)}</th>`).join('')}</tr></thead><tbody>${c.lignes.map((l) => `<tr>${l.map((x, i) => (i ? `<td>${riche(x)}</td>` : `<th scope="row">${riche(x)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

const GRIFFE = ['M2 13c5 -12 9 -11 8 -2s6 5 9 -2 5 6 9 1 5 -9 9 -1 6 5 10 0 7 4 13 1 9 -3 18 -1', 'M3 5l6 11 5 -12M20 4v12M27 5h9l-9 11h10M44 4v12M51 5c9 -3 9 6 0 5M51 10c11 0 9 8 -1 6M68 11h10', 'M4 6c4 -4 9 -1 6 3l-7 7h11M22 5c-6 0 -6 11 0 11s6 -11 0 -11M38 9l5 5M43 9l-5 5'];
const griffe = (i) => `<svg class="do-g" viewBox="0 0 84 20" width="84" height="20" aria-hidden="true" focusable="false"><path d="${GRIFFE[i % 3]}"/></svg>`;
const champs = (e, f) => e.champs.map((c, i) => `<p class="do-l" style="--j:${i}"><span>${riche(c)}</span>${f(i)}</p>`).join('');
const PARAPHE = '<div class="do-si"><svg class="do-s" viewBox="0 0 150 66" width="150" height="66" aria-hidden="true" focusable="false"><path class="do-li" d="M2 58H148"/></svg><svg class="do-s do-s2" viewBox="0 0 150 66" width="150" height="66" aria-hidden="true" focusable="false"><path class="do-pa" d="M12 42C26 0 40 2 36 32C34 54 20 56 24 38C30 16 56 18 52 38C50 50 60 48 66 36C72 22 80 24 76 38C74 48 86 46 94 34C100 26 108 28 104 38C102 46 116 44 138 20"/></svg></div>';
export const passages = (e) => `<div class="lt-do lt-do1"><div class="do-f do-b">${trous('a')}<p class="do-t">${riche(e.papier)}</p>${champs(e, (i) => `<span class="do-v">${griffe(i)}</span>`)}<svg class="do-cb" viewBox="0 0 96 26" width="96" height="26" aria-hidden="true" focusable="false"><path d="M0 0h3v26h-3zM6 0h2v26h-2zM11 0h5v26h-5zM19 0h2v26h-2zM24 0h3v26h-3zM31 0h6v26h-6zM40 0h2v26h-2zM45 0h4v26h-4zM52 0h2v26h-2zM58 0h5v26h-5zM66 0h3v26h-3zM72 0h2v26h-2zM78 0h6v26h-6zM87 0h2v26h-2zM92 0h4v26h-4z"/></svg></div></div>
<div class="lt-do lt-do2"><div class="do-f do-e"><p class="do-t">${riche(e.logiciel)}</p>${champs(e, (i) => `<span class="do-v"><span class="do-x" style="--w:${[74, 56, 34][i % 3]}%"></span></span>`)}</div></div>
<div class="lt-do lt-do3"><div class="do-f do-fond"></div>${faisceau()}<div class="do-f do-c">${trous('c')}<p class="do-t">${riche(e.attente)}</p>${PARAPHE}</div></div>`;

const MONTANT = (y) => 26 + 26 * (y + 660) / 1180, barreau = (y) => `<path class="ec-b" d="M${n(MONTANT(y))} ${y}H${n(MONTANT(y) + 66)}"/>`;
const SUR = { x: 60, y: 250, s: -1, e: 1.16, ...POSES.signe, devant: '<g transform="translate(62 -131) rotate(24)"><path class="st-a" d="M-13 -2.600H9L16 0L9 2.600H-13Z"/><path class="st-b" d="M9 -2.600L16 0L9 2.600Z"/></g>' };
export const faisceau = () => svg('lt-ec lt-ec-j', 240, 600, '<path class="lt-jet" d="M150 -92L200 -40L186 520H-170L-120 40Z"/>');
export const echelle = () => svg('lt-ec', 240, 600, `<g class="ec-g"><path class="ec-o" d="M36.100 -200L52 520M102.100 -200L118 520"/>${Array.from({ length: 17 }, (_, i) => barreau(-178 + i * 43)).join('')}<path class="ec-m" d="M36.100 -200L52 520M102.100 -200L118 520"/>
<path class="ec-p" d="M104 -84L154 -98"/><g class="ec-la"><g transform="translate(160 -92) rotate(38)"><path class="la-o" d="M-20 -4H20L42 46H-42Z" transform="translate(-7 4)"/><path class="la-a" d="M-19 -8H19L42 46H-42Z"/><path class="la-c" d="M-19 -8H-4L-14 46H-42Z"/><path class="la-l" d="M-42 46H42V54H-42Z"/><path class="la-n" d="M-10 -18H10V-8H-10Z"/></g></g>
${elle({ ...SUR, part: 'corps' })}<g class="ec-br">${elle({ ...SUR, part: 'bras' })}</g></g>`);
const DEDANS = { x: 160, y: 232, e: 1.02, ...POSES.signe, p: 13, md: [66, -72], mg: [-24, -104], rd: 44, devant: '<g transform="translate(65 -76) rotate(54)"><path class="st-a" d="M-26 -2.800H9L16 0L9 2.800H-26Z"/><path class="st-b" d="M9 -2.600L16 0L9 2.600Z"/></g>' };
export const dansLeTiroir = (part = 'corps') => svg(`lt-ed lt-ed-${part}`, 240, 110, part === 'bras' ? elle({ ...DEDANS, part }) : `<g>${[{ x: 34, y: 30, r: -8, e: 1.1, ton: 'c', om: 0 }, { x: 116, y: 18, r: 5, e: 1.1, ton: 'c', om: 0 }].map((f) => feuille(f)).join('')}</g>${elle({ ...DEDANS, part })}`);

export const dedans = (k) => svg('lt-rp-d', 900, 66, Array.from({ length: 9 }, (_, i) => feuille({ x: -30 + i * 104, y: [14, 4, 20, 9, 24, 2, 16, 8, 18][(i + k * 2) % 9], r: n([-9, 7, -5, 11, -8, 5, -11, 8, -4][(i + k) % 9] * [1, .4, 0][k]), e: 1.3, ton: 'geghe'[(i + k) % 5], om: 0 })).join(''), ' preserveAspectRatio="xMinYMin slice"');

export const troisTiroirs = (T, taille) => `<div class="lt-rp" style="--sv:${n(taille.b / 14.4)}vw;--sm:${n(taille.m / 3.9)}vw">
<div class="lt-f rp-0"></div>${[0, 1, 2].map((k) => `<div class="rp-tr rp-tr${k + 1}" aria-hidden="true">${dedans(k)}${k === 2 ? dansLeTiroir() : ''}</div><div class="lt-f rp-f rp-f${k + 1}">${poignee()}</div>`).join('')}<div class="lt-f rp-z">${chaussette()}</div>
<p class="rp-t"><span class="rp-a">${riche(T.amorce)}</span> ${T.trois.map((x, i) => `<span class="rp-s rp-s${i + 1}">${riche(x)}</span>`).join(' ')} <span class="rp-p">${riche(T.reste)}</span></p>
<div class="rp-b0" aria-hidden="true"><!--plis--></div><div class="rp-b" aria-hidden="true"><!--exemple--></div>${faisceau()}${echelle()}${dansLeTiroir('bras')}<span class="rp-pli" aria-hidden="true"></span></div>`;
