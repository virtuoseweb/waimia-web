export const n = (x) => +(+x).toFixed(1);
const p = (c, d, x = '') => `<path class="tv${c}"${x} d="${d}"/>`;
const rond = (c, x, y, r) => `<circle class="tv${c}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;

export function caisse({ L = 860, E = 190, H = 236, r = 25, pas = 84, rangs = 2, pente = .2, libre = 0 } = {}) {
  const W = L + 2 * E, m = r * 1.5, tete = r * 1.55, q = E * pente, dent = r * .5, x0 = E - m, x1 = E + L + m;
  let d = `M${n(E - dent)} 3`; const nb = Math.round((L + 2 * dent) / (dent * 1.2)), l = (L + 2 * dent) / nb; for (let i = 0; i < nb; i++) d += `l${n(l / 2)} ${n(-dent * .86)}l${n(l / 2)} ${n(dent * .86)}`; d += `V${n(tete * .42)}H${n(E - dent)}Z`;
  const bord = (y) => q * (1 - (y - tete) / Math.max(1, H - tete)), CH = ['7', '8', '9', '', '4', '5', '6', '', '1', '2', '3', '0', '', '€', ''], T = [];
  for (let j = 0; j < rangs; j++) { const y = tete + r * 2 + j * pas * .86, g = bord(y) + r * 2.1, large = W - 2 * g, k = Math.max(3, Math.floor(large / pas)), e = large / (k - 1); for (let i = 0; i < k; i++) { if (g + i * e < libre) continue; const t = CH[(i + j * 5) % CH.length], c = t === '€' ? '7' : t ? 'p' : (i + j) % 3 ? '4' : '7'; T.push([g + i * e, y, t, c]); } }
  const touches = T.map(([x, y, t, c]) => `<g class="tv-tou" transform="translate(${n(x)} ${n(y)})"><ellipse class="tvo2" cx="${n(-r * .42)}" cy="${n(r * .78)}" rx="${n(r * 1.04)}" ry="${n(r * .94)}"/><circle class="tva" cy="${n(r * .34)}" r="${n(r)}"/><g class="tv-to1"><circle class="tv${c}" r="${n(r)}"/>${t ? `<text class="tv-kt" y="${n(r * .37)}" font-size="${n(r * 1.02)}">${t}</text>` : ''}</g></g>`).join('');
  return `${p('o', `M-34 ${H - 26}H${W - 40}V${H}H-34Z`)}${p('c', `M${n(q)} ${n(tete - 4)}H${n(W - q)}L${W} ${H}H0Z`)}${p('n', `M${n(q)} ${n(tete - 4)}H${n(q + r)}L${n(r * 1.4)} ${H}H0Z`)}${p('3', `M${n(W - q - r * .45)} ${n(tete - 4)}H${n(W - q)}L${W} ${H}H${n(W - r * .7)}Z`)}${p('a', `M-8 ${H - 20}H${W + 8}V${H}H-8Z`)}${touches}
${p('o2', `M${n(x0 - 10)} ${n(tete * .5)}H${n(x1 - 14)}V${n(tete + 12)}H${n(x0 - 10)}Z`)}${p('4', `M${n(x0 + 9)} 2H${n(x1 - 9)}Q${n(x1)} 2 ${n(x1)} 11V${n(tete)}H${n(x0)}V11Q${n(x0)} 2 ${n(x0 + 9)} 2Z`)}${p('n', `M${n(x0)} ${n(tete * .72)}H${n(x1)}V${n(tete)}H${n(x0)}Z`)}${p('7', d)}${p('9', `M${n(E - dent)} ${n(tete * .3)}H${n(E + L + dent)}V${n(tete * .42)}H${n(E - dent)}Z`)}`;
}

export const ciseaux = (a = 14) => { const lame = 'M-8 -7L96 -4Q106 0 96 4L-8 7Z', anneau = 'M-8 -6C-34 -8 -44 -26 -68 -28A27 27 0 1 0 -58 22C-42 18 -30 8 -8 7Z', trou = 'M-68 -14A13 13 0 1 0 -62 11A13 13 0 0 0 -68 -14Z';
  return `<g class="tv-cis">${p('o', 'M-90 34L90 26L70 40L-80 52Z')}<g class="tv-ci2" style="--a:${a}deg">${p('5', lame)}${p('c', anneau)}${p('mu', trou)}</g><g class="tv-ci1" style="--a:${-a}deg"><g transform="scale(1 -1)">${p('7', lame)}${p('3', anneau)}${p('mu', trou)}</g></g>${rond('n', 0, 0, 5)}</g>`; };
const SUR = (l) => `M0 6L20 -8L34 -13V-16L60 -22H${l - 48}V-26H${l - 6}Q${l + 6} -26 ${l + 6} -14V16Q${l + 6} 28 ${l - 6} 28H${l - 48}V26H60L34 18V14L6 14Z`;
export const surligneur = (l = 250) => `<g class="tv-sur">${p('l', 'M0 6L20 -8L34 -12V14L6 14Z')}${p('n', 'M30 -16L62 -22V24L30 18Z')}${p('l', `M60 -24H${l - 46}V26H60Z`)}${p('d', `M60 10H${l - 46}V26H60Z`)}${p('n', `M${l - 48} -26H${l - 6}Q${l + 6} -26 ${l + 6} -14V16Q${l + 6} 28 ${l - 6} 28H${l - 48}Z`)}${p('p', `M92 -14H${l - 78}V8H92Z`)}</g>`;
export const surligneurOmbre = (l = 250) => p('o', SUR(l));

export const roue = (r = 46) => `<g class="tv-ro"><circle class="tv-ro1" r="${r}"/><path class="tv-ro2" d="M0 0V${-r}M0 0L${n(r * .866)} ${n(r * .5)}M0 0L${n(-r * .866)} ${n(r * .5)}"/>${rond('n', 0, 0, 13)}${rond('7', 0, 0, 5)}${rond('n', 0, -r, 11)}</g>`;

export const montre = () => `<svg class="tv-mon" viewBox="0 0 180 330" aria-hidden="true" focusable="false">${p('o', 'M36 14H112V318H36Z')}${p('n', 'M56 4H124L130 110H50ZM50 220H130L124 326H56Z')}${p('3', 'M112 4H124L130 110H118ZM118 220H130L124 326H112Z')}<path class="tv-cou" d="M66 14L62 104M114 14L118 104M62 226L66 316M118 226L114 316"/>${rond('mu', 90, 262, 4)}${rond('mu', 90, 284, 4)}${rond('mu', 90, 306, 4)}${rond('o', 82, 176, 76)}${rond('6', 90, 165, 76)}${rond('n', 90, 165, 66)}${rond('p', 90, 165, 58)}${Array.from({ length: 12 }, (_, i) => `<path class="tv-tic" d="M90 ${i % 3 ? 116 : 113}V${i % 3 ? 122 : 126}" transform="rotate(${i * 30} 90 165)"/>`).join('')}${p('l', 'M90 165L90 111A54 54 0 0 1 136.800 138Z')}<path class="tv-aig" d="M90 165V126"/><path class="tv-aig2" d="M90 165L134 140"/>${rond('n', 90, 165, 6)}${p('6', 'M166 156H176V174H166Z')}</svg>`;

const VL = 860, VH = 240, VN = 13;
export const vrille = (t) => { const M = VL / 2, tour = (y) => Math.PI * t * y / VH, l = (y) => M * Math.abs(Math.cos(tour(y))), k = (y) => 1 - .93 * Math.abs(Math.sin(tour(y))) ** 5, yc = t > .5 ? VH / (2 * t) : VH;
  const bande = (a, b, g, d) => { const Y = Array.from({ length: VN + 1 }, (_, i) => a + (b - a) * i / VN); return `M${Y.map((y) => `${n(M + g(y))} ${n(y)}`).join('L')}L${Y.reverse().map((y) => `${n(M + d(y))} ${n(y)}`).join('L')}Z`; };
  const plein = (a, b) => bande(a, b, (y) => -l(y), l), creux = (a, b) => bande(a, b, (y) => -l(y), (y) => -l(y) * k(y)); return [plein(0, yc), plein(yc, VH), creux(0, yc), creux(yc, VH)]; };
export const tour = ({ sens = 1, ombre = 37 } = {}) => { const [a, b, c, d] = vrille(1); return `<svg class="tv-to${sens < 0 ? ' tv-to2' : ''}" viewBox="0 0 ${VL} ${VH}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><g class="tv-tom" transform="translate(-${ombre} 0)"><path class="tv-v1" d="${a}"/><path class="tv-v2" d="${b}"/></g><path class="tv-to-a tv-v1" d="${a}"/><path class="tv-to-b tv-v2" d="${b}"/><path class="tv-to-o tv-v3" d="${c}"/><path class="tv-to-o tv-v4" d="${d}"/><path class="tv-to-a" d="M0-4H${VL}V2H0Z"/></svg>`; };

export const trombone = `<svg class="tv-tro" viewBox="0 0 46 120" aria-hidden="true" focusable="false"><path class="tv-tr0" d="M14 40V92A10 10 0 0 0 34 92V22A14 14 0 0 0 6 22V96"/><path class="tv-tr1" d="M14 36V88A10 10 0 0 0 34 88V18A14 14 0 0 0 6 18V92"/></svg>`;
export const agrafe = `<svg class="tv-ag" viewBox="0 0 64 16" aria-hidden="true" focusable="false"><path class="tv-ag0" d="M4 12V6H56V12"/><path class="tv-ag1" d="M8 9V3H60V9"/></svg>`;
