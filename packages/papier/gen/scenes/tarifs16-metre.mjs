import { n } from './tarifs16-objets.mjs';
const p = (c, d, x = '') => `<path class="tv${c}"${x} d="${d}"/>`, r = (c, x, y, w, h, q = 0) => `<rect class="tv${c}" x="${x}" y="${y}" width="${w}" height="${h}"${q ? ` rx="${q}"` : ''}/>`, o = (c, x, y, k) => `<circle class="tv${c}" cx="${x}" cy="${y}" r="${k}"/>`;
const suivi = (y, fait) => `${r('9', 34, y - 2, 122, 5)}${r('n', 34, y - 2, fait * 61, 5)}${[0, 1, 2].map((i) => o(i <= fait ? 'n' : '7', 34 + i * 61, y, 9) + (i <= fait ? `<path class="tv-coc" d="M${29 + i * 61} ${y}l4 4l7 -8"/>` : o('p', 34 + i * 61, y, 4.5))).join('')}`;
const DEDANS = [
  `${p('7', 'M18 40H40L46 47H72V76H18Z')}${p('9', 'M18 52H72V76H18Z')}${r('7', 86, 44, 82, 7)}${r('9', 86, 58, 60, 7)}${suivi(98, 1)}`,
  `${o('7', 26, 42, 9)}${r('9', 42, 39, 60, 7)}${suivi(60, 2)}${o('7', 26, 82, 9)}${r('9', 42, 79, 44, 7)}${suivi(100, 1)}`,
  `${[0, 1, 2, 3].map((i) => r(i ? '9' : 'l', 12 + i * 43, 28, 37, 24, 3)).join('')}${`<path class="tv-coc tv-con" d="M22 40l5 5l9 -10"/>`}${p('p', 'M66 33H76L80 37V47H66Z')}${r('n', 112, 34, 13, 3)}${r('n', 112, 40, 13, 3)}${r('n', 112, 46, 8, 3)}${p('p', 'M150 33H170V44H160L154 49V44H150Z')}${o('7', 26, 72, 9)}${r('9', 42, 69, 96, 7)}${suivi(98, 2)}`,
]; DEDANS.push(DEDANS[2]);
const fenetre = (i, y) => `<g transform="translate(0 ${y})">${r('o', -10, 10, 190, 124, 6)}${r('n', 0, 0, 190, 124, 6)}${r('p', 6, 22, 178, 96)}${o('7', 15, 11, 3.6)}${o('7', 27, 11, 3.6)}${o('7', 39, 11, 3.6)}${DEDANS[i]}</g>`;
const prise = (x, y) => `<g transform="translate(${x} ${y})">${r('o', -49, -31, 82, 82, 12)}${r('p', -41, -41, 82, 82, 12)}${r('9', -34, -34, 68, 68, 8)}${o('7', 0, 0, 27)}${o('n', -10, 2, 4.6)}${o('n', 10, 2, 4.6)}${o('p', 0, -14, 4.6)}</g>`;
const fiche = `${o('o', -6, 8, 25)}${o('n', 0, 0, 25)}${o('5', 0, 0, 17)}${r('n', -7, 18, 14, 22, 5)}`;
const vis = (x, y) => `${o('7', x, y, 6)}<path class="tv-visse" d="M${x - 3.5} ${y + 3.5}l7 -7"/>`;
const lourde = (x, y) => `<g transform="translate(${x} ${y})">${r('o', -106, -72, 182, 182, 20)}${r('p', -91, -91, 182, 182, 20)}${r('9', -70, -70, 140, 140, 12)}${[[-80, -80], [80, -80], [-80, 80], [80, 80]].map(([a, b]) => vis(a, b)).join('')}${o('7', 0, 0, 62)}${o('n', -20, 4, 9)}${o('n', 20, 4, 9)}${o('p', 0, -28, 9)}</g>`;
const ficheLourde = `${o('o', -10, 14, 56)}${r('n', -21, 40, 42, 50, 8)}${r('5', -21, 60, 42, 6)}${r('5', -21, 72, 42, 6)}${o('n', 0, 0, 56)}${o('5', 0, 0, 42)}${r('n', -11, -34, 22, 68, 11)}${r('7', 4, -28, 4, 50, 2)}`;
const bez = ([p0, p1, p2, p3], t) => [0, 1].map((i) => (1 - t) ** 3 * p0[i] + 3 * (1 - t) ** 2 * t * p1[i] + 3 * (1 - t) * t * t * p2[i] + t ** 3 * p3[i]);
const course = (morceaux, N) => { const z = morceaux.at(-1)[3], S = []; for (const s of morceaux) for (let i = S.length ? 1 : 0; i <= 60; i++) S.push(bez(s, i / 60)); const L = [0]; for (let i = 1; i < S.length; i++) L.push(L[i - 1] + Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]));
  return Array.from({ length: N + 1 }, (_, i) => { const but = L.at(-1) * i / N; let j = L.findIndex((x) => x >= but - .001); if (j < 0) j = S.length - 1; return [n(S[j][0] - z[0]), n(S[j][1] - z[1])]; }); };
const CABLES = [];
const branche = (P, l, c, [fx, fy], dessin) => { const [a, b, k, m, q, z] = P, r1 = [2 * m[0] - k[0], 2 * m[1] - k[1]], d = `M${a}C${b} ${k} ${m}S${q} ${z}`, id = CABLES.push(course([[a, b, k, m], [m, r1, q, z]], 12)) - 1;
  return `<g class="tv-br tv-br${id}"><path class="tv-cab" pathLength="1" d="${d}" transform="translate(-7 9)" stroke-width="${l}"/><path class="tv-cab tv-ca${c}" pathLength="1" d="${d}" stroke-width="${l}"/><g class="tv-fic"><g transform="translate(${fx} ${fy})">${dessin}</g></g></g>`; };
const ETAGES = [
  [200, 58, prise(452, 96), ''],
  [200, 58, prise(452, 96), branche([[150, 120], [250, 120], [300, 176], [380, 176], [452, 168], [452, 128]], 8, '4', [452, 96], fiche)],
  [300, 158, `${prise(452, 70)}${prise(452, 164)}`, branche([[150, 200], [260, 200], [300, 150], [372, 150], [452, 140], [452, 104]], 12, '4', [452, 70], fiche) + branche([[150, 230], [270, 230], [330, 264], [390, 264], [452, 250], [452, 198]], 12, '4', [452, 164], fiche)],
  [300, 158, `<g transform="translate(432 118) scale(.84)">${lourde(0, 0)}</g>`, branche([[80, 262], [220, 262], [280, 284], [352, 284], [432, 276], [432, 190]], 28, '3', [432, 118], `<g transform="scale(.84)">${ficheLourde}</g>`)],
];
export const courses = () => [['tv-fi', CABLES], ['tv-ft', FILS]].flatMap(([nom, L]) => L.map((P, i) => `@keyframes ${nom}${i}{${P.map(([x, y], k) => `${n(k / (P.length - 1) * 100)}%{translate:${x}px ${y}px}`).join('')}}`)).join('');
export const nbCables = CABLES.length, nbFils = () => FILS.length;
export const etage = (i) => { const [h, y, mur, tire] = ETAGES[Math.min(i, ETAGES.length - 1)]; return `<svg class="tv-eta" viewBox="0 0 540 ${h}" style="--h:${h}" aria-hidden="true" focusable="false">${mur}${tire ? `<clipPath id="tv-k${i}"><path d="M190 -300H1200V700H-200V${y}H190Z"/></clipPath><g clip-path="url(#tv-k${i})">${tire}</g>` : ''}${fenetre(Math.min(i, 3), y)}</svg>`; };

const petite = (i) => `<g transform="translate(34 14) scale(.62)">${fenetre(Math.min(i, 3), 0)}</g>`, socle = (x, y) => `<g transform="translate(${x} ${y}) scale(.52) translate(${-x} ${-y})">${prise(x, y)}</g>`;
const FILS = [], couchee = (x, y, k, d, i) => `<g class="tv-fic tv-fm${i}"><g transform="translate(${x} ${y}) scale(${k}) rotate(90)">${d}</g></g>`;
const fil = ([a, b, k, z], l, c, [x, y, e], dessin) => { const d = `M${a}C${b} ${k} ${z}`, i = FILS.push(course([[a, b, k, z]], 8)) - 1; return `<path class="tv-cab" pathLength="1" d="${d}" transform="translate(-4 5)" stroke-width="${l}"/><path class="tv-cab tv-ca${c}" pathLength="1" d="${d}" stroke-width="${l}"/>${couchee(x, y, e, dessin, i)}`; };
const TEL = [
  [156, socle(128, 124), ''],
  [156, socle(128, 124), fil([[62, 84], [62, 112], [72, 124], [110, 124]], 5, '4', [128, 124, .52], fiche)],
  [234, socle(128, 130) + socle(128, 184), fil([[66, 84], [66, 116], [78, 130], [110, 130]], 7, '4', [128, 130, .52], fiche) + fil([[48, 84], [40, 140], [58, 184], [110, 184]], 7, '4', [128, 184, .52], fiche)],
  [234, `<g transform="translate(104 154) scale(.56)">${lourde(0, 0)}</g>`, fil([[60, 80], [30, 100], [24, 154], [62, 154]], 16, '3', [104, 154, .56], ficheLourde)],
];
export const etageTel = (i) => { const [h, mur, tire] = TEL[Math.min(i, TEL.length - 1)]; return `<svg class="tv-etm" viewBox="0 0 158 ${h}" width="158" height="${h}" aria-hidden="true" focusable="false">${mur}${tire}${petite(i)}</svg>`; };
