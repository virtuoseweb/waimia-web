export const n1 = (x) => +(+x).toFixed(1);
const cap = ([x1, y1], a, [x2, y2], b) => { const d = Math.hypot(x2 - x1, y2 - y1) || .01, t = Math.atan2(y2 - y1, x2 - x1), k = Math.acos(Math.max(-1, Math.min(1, (a - b) / d))), p = (x, y, r, q) => `${n1(x + r * Math.cos(q))} ${n1(y + r * Math.sin(q))}`; return `M${p(x1, y1, a, t + k)}L${p(x2, y2, b, t + k)}A${b} ${b} 0 ${k > Math.PI / 2 ? 1 : 0} 0 ${p(x2, y2, b, t - k)}L${p(x1, y1, a, t - k)}A${a} ${a} 0 ${k > Math.PI / 2 ? 0 : 1} 0 ${p(x1, y1, a, t + k)}Z`; };
const pli = (a, b, l1, l2, s) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || .01, m = Math.min(d, l1 + l2 - .4), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], x = (l1 * l1 - l2 * l2 + m * m) / (2 * m), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)); return { c: [a[0] + u[0] * x - s * u[1] * h, a[1] + u[1] * x + s * u[0] * h], f: [a[0] + u[0] * m, a[1] + u[1] * m] }; };
const COIF = {
  court: 'M20 -92Q22 -112 3 -112Q-20 -112 -18 -88Q-17 -80 -12 -77L-6 -80L-5 -92Q8 -98 20 -92Z',
  carre: 'M21 -94Q18 -114 0 -114Q-22 -113 -20 -86L-19 -66Q-8 -61 1 -67L-3 -84Q-2 -94 7 -95Q15 -95 21 -94Z',
  chignon: 'M20 -94Q19 -113 1 -113Q-19 -112 -18 -88Q-16 -79 -10 -76L-5 -80L-4 -92Q9 -97 20 -94ZM-28 -110A9 9 0 1 1 -10 -110A9 9 0 1 1 -28 -110Z',
  chauve: 'M-17 -88Q-18 -78 -12 -75L-6 -79L-6 -90Q-12 -96 -17 -88Z',
  frise: 'M21 -96Q26 -106 17 -112Q13 -121 2 -118Q-9 -123 -15 -114Q-25 -110 -21 -98Q-26 -88 -18 -82Q-15 -74 -8 -77L-5 -90Q8 -97 21 -96Z',
};
const HAUT = { veste: 'M-13 8L-16 -28Q-19 -61 -5 -66H6Q17 -62 17 -40L15 8Z', manteau: 'M-21 40L-17 -30Q-19 -61 -5 -66H7Q18 -61 18 -38L23 40Z', robe: 'M-24 34L-14 -12L-16 -36Q-18 -61 -5 -66H6Q17 -61 16 -38L13 -12L24 34Z' };
const pied = ([x, y, r = 0]) => `<path class="d-x" transform="translate(${n1(x)} ${n1(y)}) rotate(${r})" d="M-7 -12H6L11 -8Q21 -7 22 -1V0H-8Q-9 -8 -7 -12Z"/>`;
export function qui({ x, y = 250, e = .86, s = 1, t = 1, peau = 1, coif = 'court', haut = 'veste', b = [0, -96], p = 0, pa = [14, 0], pr = [-15, 0], ma = [26, -92], mr = null, tete = 0, dans = '', arriere = '', entre = '', ca = 1, cr = 1, ga = -1, gr = -1 }) {
  const o = p * Math.PI / 180, V = (px, py) => [b[0] + px * Math.cos(o) - py * Math.sin(o), b[1] + px * Math.sin(o) + py * Math.cos(o)];
  const bras = (m, cl, cote, dx, tenu) => { const ep = V(dx, -55), k = pli(ep, m, 33, 31, cote); return `<circle class="d-k" cx="${n1(k.f[0])}" cy="${n1(k.f[1])}" r="7.4"/>${tenu ? `<g transform="translate(${n1(k.f[0])} ${n1(k.f[1])})">${tenu}</g>` : ''}<path class="${cl}" d="${cap(ep, 9, k.c, 7.4)}"/><path class="${cl}" d="${cap(k.c, 7.4, [k.c[0] + (k.f[0] - k.c[0]) * .82, k.c[1] + (k.f[1] - k.c[1]) * .82], 6)}"/>`; };
  const jambe = (f, cl, cote, dx) => { const h = [b[0] + dx, b[1]], ch = [f[0] + 7 * Math.sin((f[2] || 0) * Math.PI / 180), f[1] - 9], k = pli(h, ch, 46, 43, cote); return `${pied(f)}<path class="${cl}" d="${cap(h, 13, k.c, 10)}"/><path class="${cl}" d="${cap(k.c, 10, k.f, 7.4)}"/>`; };
  return `<g class="d-q${t} d-u${peau}" transform="translate(${n1(x)} ${n1(y)}) scale(${n1(e * s * 100) / 100} ${e})">${mr ? bras(mr, 'd-i', cr, 4, arriere) : ''}${jambe(pr, 'd-w', gr, -3)}${jambe(pa, 'd-j', ga, 2)}<g transform="translate(${n1(b[0])} ${n1(b[1])}) rotate(${p})"><path class="d-k" d="M-6 -78H7L8 -60H-7Z"/><path class="d-h" d="${HAUT[haut]}"/><g transform="rotate(${tete} 0 -70)"><path class="d-k" d="M17 -96L25 -85L16 -82Z"/><circle class="d-k" cx="2" cy="-90" r="17.500"/><path class="d-v" d="${COIF[coif]}"/></g></g>${entre}${bras(ma, 'd-i', ca, -1, dans)}</g>`;
}
