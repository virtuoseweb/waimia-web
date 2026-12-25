import { lisse } from './rival-mains.mjs';
const p = (c, d, x = '') => `<path class="nq-${c}"${x} d="${d}"/>`;
const DOS = lisse([[200, -42], [150, -46], [110, -54], [76, -58], [44, -54], [16, -40], [-6, -22], [-19, -6], [-20, 8], [-9, 17], [6, 17], [14, 18], [7, 27], [5, 38], [12, 48], [23, 51], [20, 60], [25, 71], [37, 77], [47, 77], [49, 87], [60, 96], [78, 98], [100, 92], [122, 78], [142, 64], [166, 54], [200, 50]]);
const POUCE = lisse([[210, 26], [172, 28], [138, 23], [106, 15], [72, 9], [44, 5], [20, 3], [0, 0], [-12, -5], [-17, -13], [-12, -22], [2, -26], [26, -26], [54, -28], [84, -31], [116, -34], [150, -26], [210, -12]]);
const doigt = (x1, y1, r1, x2, y2, r2) => { const a = Math.atan2(y2 - y1, x2 - x1), s = Math.sin(a), c = Math.cos(a), f = (x) => +x.toFixed(1); return `M${f(x1 + r1 * s)} ${f(y1 - r1 * c)}L${f(x2 + r2 * s)} ${f(y2 - r2 * c)}A${r2} ${r2} 0 0 1 ${f(x2 - r2 * s)} ${f(y2 + r2 * c)}L${f(x1 - r1 * s)} ${f(y1 + r1 * c)}Z`; };
const PAUME = lisse([[200, -42], [160, -46], [126, -54], [96, -56], [72, -44], [58, -20], [54, 8], [62, 38], [80, 62], [104, 72], [134, 66], [166, 54], [200, 50]]);
const pinceDos = `${p('ma2', DOS)}${p('mal', 'M14 18C34 17 58 24 76 35M23 51C40 46 62 50 80 60M47 77C60 70 78 72 92 79')}`;
const pinceDevant = `${p('ma1', POUCE)}${p('mao', 'M-13 -13C-12 -20 -2 -23 6 -22C8 -17 7 -11 3 -8C-4 -6 -12 -8 -13 -13Z')}${p('mal', 'M44 -9Q50 -13 58 -12')}`;
const ouverte = `${p('ma2', doigt(84, 50, 17, -8, 74, 11))}${p('ma2', doigt(80, 26, 18, -44, 38, 12))}${p('ma2', doigt(78, 0, 18, -60, 0, 12.5))}${p('ma2', doigt(86, -28, 19, -42, -40, 12.5))}${p('ma2', PAUME)}${p('mal', 'M70 38Q52 40 36 43M64 13Q44 15 26 17M68 -13Q48 -15 30 -17')}${p('ma1', doigt(132, -20, 24, 40, -84, 13))}${p('ma1', lisse([[212, 26], [172, 30], [140, 24], [116, 8], [106, -14], [114, -36], [140, -44], [170, -30], [212, -14]]))}`;
const MAN = (L) => `M184 -60Q190 4 184 70L${L} 92V-82Z`;
const blanche = (L) => `${p('mb', MAN(L))}${p('mb2', `M184 70L${L} 92V52L226 40Q226 58 224 71Z`)}${p('mbp', `M226 -63Q234 4 226 72M300 -20L470 -34M330 34L540 26M560 -44L760 -52`)}<circle class="nq-mbb" cx="205" cy="34" r="6"/>`;
const raies = (L) => { let r = ''; for (let x = 194; x < L; x += 44) { const h = 62 + (x - 184) * 22 / (L - 184), b = 71 + (x - 184) * 21 / (L - 184); r += `M${x} ${-h.toFixed(1)}Q${x + 9} 4 ${x} ${b.toFixed(1)}H${x + 20}Q${x + 29} 4 ${x + 20} ${-h.toFixed(1)}Z`; } return `${p('mb', MAN(L))}${p('mr', r)}${p('mb2', `M184 70L${L} 92V66L226 48Q226 60 224 71Z`, ' opacity=".55"')}`; };
export const manche = (qui, L = 900) => (qui === 'vous' ? raies(L) : blanche(L));
export const derriere = (qui, L) => `<g class="nq-tient">${pinceDos}</g><g class="nq-lache">${ouverte}</g>${manche(qui, L)}`;
export const devant = () => `<g class="nq-tient">${pinceDevant}</g>`;
const FR = lisse([[204, -42], [156, -48], [114, -57], [80, -59], [54, -48], [36, -26], [25, 4], [18, 32], [21, 44], [33, 46], [42, 34], [52, 12], [66, -2], [84, 4], [100, 24], [128, 42], [166, 51], [204, 50]]);
const FR2 = lisse([[96, -56], [66, -58], [36, -44], [16, -20], [4, 8], [-4, 33], [0, 46], [13, 46], [22, 32], [34, 8], [52, -8], [84, -10]]);
const FR3 = lisse([[84, -52], [50, -52], [20, -38], [-2, -12], [-14, 14], [-24, 36], [-19, 48], [-7, 47], [2, 34], [16, 10], [36, -8], [70, -12]]);
const FRP = lisse([[212, 26], [172, 30], [138, 27], [108, 24], [82, 30], [60, 42], [50, 52], [55, 62], [70, 62], [92, 53], [120, 48], [160, 54], [212, 50]]);
export const frappe = (qui, L = 700) => `${p('ma3', FR3)}${p('ma2', FR2)}${p('mal', 'M58 -34Q38 -18 30 8')}${p('ma2', FR)}${p('mal', 'M92 -44Q66 -38 56 -8')}${p('ma1', FRP)}${manche(qui, L)}`;
export const cssMains = `.nq-ma1{fill:var(--ma1,var(--b90))}.nq-ma2{fill:var(--ma2,var(--b76))}.nq-ma3{fill:var(--ma3,var(--b64))}.nq-mal{fill:none;stroke:var(--mal,var(--b58));stroke-width:3.500;stroke-linecap:round}.nq-mao{fill:var(--papier)}
.nq-mb{fill:var(--papier)}.nq-mb2{fill:var(--b90)}.nq-mbp{fill:none;stroke:var(--b76);stroke-width:3;stroke-linecap:round}.nq-mbb{fill:var(--b76)}.nq-mr{fill:var(--mr,var(--b45))}
.nq-lache{visibility:hidden}`;
