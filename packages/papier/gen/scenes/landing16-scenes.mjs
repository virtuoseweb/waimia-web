import { n, feuille, liasses, lampe, chaussetteSvg } from './landing16-meuble.mjs';
import { elle, POSES } from './landing16-elle.mjs';
export const svg = (c, l, h, d, k = '') => `<svg class="${c}" viewBox="0 0 ${l} ${h}" width="${l}" height="${h}" aria-hidden="true" focusable="false"${k}>${d}</svg>`;
const F = (l) => l.map((f) => (f.coche ? feuille(f).replace(/<\/g>$/, '<circle class="lf-ra" cx="89" cy="15.500" r="6.400"/></g>') : feuille(f))).join('');
const nommes = (f, k) => Array.from({ length: k }, (_, i) => f[i] || { type: ['grille', 'bon', 'fiche', 'bulle', 'devis'][i % 5], mot: '' });
const TONS = ['a', 'c', 'd', 'b', 'a'];
export const ton = (i) => TONS[i % 5];
const pris = (i) => `lt-pris lt-pris-${i}`;

const prises = (l, L, H, k) => l.filter(([i]) => i < k).map(([i, x, y, w, r]) => `<label class="lt-hl lt-hl-${i}" for="lt-r${i}" style="left:${n(x / L * 100)}%;top:${n(y / H * 100)}%;width:${n(w / L * 100)}%;height:${n((H - y) / H * 100)}%;rotate:${r}deg"></label>`).join('');
export const tasHeros = (f, k = 0) => {
  const [a, b, c, d, e] = nommes(f, 5).map((x, i) => ({ ...x, ton: ton(i), c: pris(i), coche: i < k }));
  return `<div class="lt-tas lt-tas-b">${svg('', 1240, 430, `<path class="lt-jet" d="M1216 140L1306 206V430H972L1046 156Z"/>
<g class="tas-fond">${F([{ x: -120, y: 316, r: -7, e: 1.5, ton: 'd', type: 'fiche' }, { x: 62, y: 330, r: 9, e: 1.5, ton: 'g' }, { x: 150, y: 318, r: -14, e: 1.5, ton: 'e' }, { x: 330, y: 322, r: 11, e: 1.5, ton: 'h' }, { x: 512, y: 318, r: -9, e: 1.5, ton: 'g' }, { x: 690, y: 314, r: 12, e: 1.5, ton: 'e' }, { x: 862, y: 312, r: -10, e: 1.5, ton: 'h' }, { x: 960, y: 290, r: 13, e: 1.5, ton: 'g' }])}</g>
<g class="tas-pile">${liasses(1010, 430, 218, 17, 9.2)}</g>
<g class="tas-elle">${elle({ x: 1128, y: 274, s: -1, ...POSES.assise })}</g>
<g class="tas-av">${F([{ x: 18, y: 324, r: 5, e: 1.6, ton: 'b' }, { ...a, x: 214, y: 318, r: -6, e: 1.6 }, { ...b, x: 398, y: 326, r: 6, e: 1.6 }, { ...d, x: 570, y: 316, r: -4, e: 1.6 }, { ...c, x: 727, y: 322, r: 7, e: 1.6 }, { ...e, x: 901, y: 306, r: -9, e: 1.55 }, { x: 1156, y: 366, r: 14, e: 1.5, ton: 'd' }])}</g>
<g transform="translate(1086 62)">${lampe().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`)}${prises([[0, 214, 318, 160, -6], [1, 398, 326, 160, 6], [3, 570, 316, 158, -4], [2, 727, 322, 160, 7], [4, 905, 306, 122, -9]], 1240, 430, k)}</div>
<div class="lt-tas lt-tas-m">${svg('', 390, 214, `<path class="lt-jet" d="M356 0H390V214H186L268 8Z"/>
<g>${F([{ x: -40, y: 52, r: -9, e: 1.3, ton: 'g' }, { x: 44, y: 44, r: 8, e: 1.3, ton: 'h' }, { x: 176, y: 66, r: 11, e: 1.2, ton: 'g' }])}</g>
<g class="tas-pile">${liasses(258, 214, 126, 14, 7.4)}</g><g class="tas-elle">${elle({ x: 318, y: 112, s: -1, e: .86, ...POSES.assise })}</g>
<g class="tas-av">${F([{ ...b, x: 100, y: 62, r: 7, e: 1.34 }, { ...a, x: -14, y: 80, r: -6, e: 1.34 }, { ...c, x: 160, y: 104, r: -5, e: 1.18 }])}</g>`)}${prises([[1, 118, 62, 90, 7], [0, 0, 80, 118, -6], [2, 162, 104, 112, -5]], 390, 214, k)}</div>`;
};
export const listing = (k = 5) => Array.from({ length: k }, (_, i) => { const p = i % 2, l = [0, 1, 2, 3].map((j) => { const y = 14 + j * 27; return `${j % 2 ? '' : `<path class="li-b" d="M26 ${y - 7}H244V${y + 20}H26Z"/>`}<path class="li-t" d="M36 ${y}h${[52, 38, 60, 44][(i + j) % 4]}v7h-${[52, 38, 60, 44][(i + j) % 4]}zM118 ${y}h${[34, 46, 28, 40][(i * 2 + j) % 4]}v7h-${[34, 46, 28, 40][(i * 2 + j) % 4]}zM206 ${y}h28v7h-28z"/>`; }).join('');
  return svg(`li-p li-p${i}`, 270, 120, `<path class="li-f${p ? ' li-o' : ''}" d="${p ? 'M7 0H263L270 120H0Z' : 'M0 0H270L263 120H7Z'}"/>${l}${[0, 1, 2, 3, 4].map((j) => `<circle class="li-h" cx="14" cy="${12 + j * 24}" r="3.6"/><circle class="li-h" cx="256" cy="${12 + j * 24}" r="3.6"/>`).join('')}<path class="li-c" d="M${p ? '0' : '7'} 120H${p ? 270 : 263}"/>`, ' preserveAspectRatio="none"'); }).join('');
export const fondTiroir = () => svg('lt-fd', 1440, 300, F(Array.from({ length: 15 }, (_, i) => ({ x: -40 + i * 102, y: [118, 96, 126, 104, 90][i % 5], r: [-6, 5, -11, 9, -3, 12, -8][i % 7], e: 1.7, ton: 'gheg'[i % 4], om: 0 }))), ' preserveAspectRatio="xMidYMax slice"');

export const cartographie = (cellules) => (cellules.length < 3 ? '' : `<div class="lt-ca" data-visuel aria-hidden="true" style="--k:${cellules.length}"><div class="ca-r ca-h">${cellules.map((_, i) => `<span class="ca-b" style="--w:${[62, 44, 52, 58, 40][i % 5]}%"></span>`).join('')}</div><div class="ca-r ca-e">${cellules.map((c) => `<span>${c}</span>`).join('')}</div>${[0, 1, 2].map((r) => `<div class="ca-r">${cellules.map((_, i) => `<span class="ca-b" style="--w:${[78, 50, 64, 70, 46][(i + r * 2) % 5]}%"></span>`).join('')}</div>`).join('')}</div>`);

export const lectrice = () => svg('lt-li', 190, 212, elle({ x: 163, y: 212, s: -1, ...POSES.adosse, devant: '<g transform="translate(38 -128) rotate(17)"><path class="li-pl" d="M-4 -40H52V32H-4Z"/><path class="lf-l2" d="M5 -27h36M5 -14h26M5 -1h33M5 12h20"/></g>' }));

export const enveloppe = () => `<div class="lt-env" aria-hidden="true">${svg('en-d', 460, 280, '<path class="en-o" d="M-12 14H448V294H-12Z"/><path class="en-a" d="M0 0H460V280H0Z"/>')}<div class="en-f"></div>${svg('en-p', 460, 280, '<path class="en-b" d="M0 0L230 158L460 0V280H0Z"/><path class="en-c" d="M0 280L190 128M460 280L270 128"/><path class="en-r" d="M0 0H460L230 170Z"/><path class="en-t" d="M382 206h52v52h-52z"/><path class="en-tl" d="M390 214h36v36h-36z"/>')}</div>`;
