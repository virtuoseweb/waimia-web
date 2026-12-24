import { garde } from '../../kit-v15/compteurs.mjs';
export const n = (x) => +(+x).toFixed(1);
let no = 0; const neuf = (p) => `${p}${++no}`; garde(() => no, (v) => { no = v; });
const D = Math.PI / 180;
export const cap = ([x1, y1], a, [x2, y2], b) => { const d = Math.hypot(x2 - x1, y2 - y1) || .01, t = Math.atan2(y2 - y1, x2 - x1), k = Math.acos(Math.max(-1, Math.min(1, (a - b) / d))), p = (x, y, r, q) => `${n(x + r * Math.cos(q))} ${n(y + r * Math.sin(q))}`; return `M${p(x1, y1, a, t + k)}L${p(x2, y2, b, t + k)}A${n(b)} ${n(b)} 0 ${k > Math.PI / 2 ? 1 : 0} 0 ${p(x2, y2, b, t - k)}L${p(x1, y1, a, t - k)}A${n(a)} ${n(a)} 0 ${k > Math.PI / 2 ? 0 : 1} 0 ${p(x1, y1, a, t + k)}Z`; };
export const plie = (a, b, l1, l2, s) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || .01, m = Math.max(Math.min(d, l1 + l2 - .4), Math.abs(l1 - l2) + .4), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], x = (l1 * l1 - l2 * l2 + m * m) / (2 * m), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)); return { c: [a[0] + u[0] * x - s * u[1] * h, a[1] + u[1] * x + s * u[0] * h], f: [a[0] + u[0] * m, a[1] + u[1] * m] }; };
export const raies = (a, b, ra, rb, { pas = 11, ep = 5, de = 4, fin = 2 } = {}) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || .01, u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], v = [-u[1], u[0]]; let d = ''; for (let q = de; q + ep < L - fin; q += pas) { const w1 = ra + (rb - ra) * q / L, w2 = ra + (rb - ra) * (q + ep) / L, p = (t, w) => `${n(a[0] + u[0] * t + v[0] * w)} ${n(a[1] + u[1] * t + v[1] * w)}`; d += `M${p(q, w1)}L${p(q + ep, w2)}L${p(q + ep, -w2)}L${p(q, -w1)}Z`; } return d; };

const FACE = 'M34 -52C45 -47 51 -39 51 -28C51 -24 49 -21 50 -17L66 4C69 9 66 13 57 13C56 17 58 19 61 22C64 26 61 28 57 29C61 31 63 34 60 37C57 39 55 41 56 46C58 57 53 65 43 66C31 67 17 63 7 55L12 124L-50 124L-40 0Z';
const CRIE = 'M34 -52C45 -47 51 -39 51 -28C51 -24 49 -21 50 -17L66 4C69 9 66 13 57 13C56 16 58 18 61 20C64 23 61 26 56 26L40 32L55 44C59 45 60 49 57 52C55 54 54 56 54 60C56 70 50 77 40 77C28 77 15 68 6 56L12 124L-50 124L-40 0Z';
const CRANE = 'M37 -51C31 -71 8 -84 -19 -80C-51 -75 -71 -50 -69 -16C-67 10 -56 30 -41 42C-39 31 -34 23 -24 19C-31 4 -25 -10 -11 -12C1 -13 8 -6 10 3C13 -16 23 -34 37 -51Z';
const COIF = {
  chignon: { d: CRANE, plus: '<circle class="tm-n" cx="-62" cy="-72" r="29"/>', r: 'M-80 -84C-72 -94 -56 -96 -46 -88M-84 -70C-78 -78 -66 -80 -58 -76M-50 -58C-38 -68 -14 -72 6 -64M-56 -38C-44 -50 -20 -56 0 -48' },
  court: { d: 'M42 -46C44 -58 38 -72 24 -80C8 -92 -28 -90 -48 -74C-68 -58 -74 -30 -68 -4C-66 8 -60 18 -50 24C-46 14 -38 6 -28 2C-28 -8 -20 -14 -10 -13C0 -12 7 -6 9 2C13 -12 14 -26 22 -36C28 -42 36 -44 42 -46Z', r: 'M-44 -58C-30 -70 -4 -74 14 -66M-54 -36C-42 -48 -20 -54 0 -50' },
  carre: { d: 'M40 -50C34 -74 8 -88 -22 -83C-58 -77 -80 -48 -80 -8C-80 22 -80 44 -74 64C-52 74 -22 74 0 62C-8 44 -10 24 -4 6C2 -14 16 -34 40 -50Z', r: 'M-58 -40C-44 -58 -16 -66 8 -60M-64 -8C-60 -28 -46 -40 -28 -46M-62 26C-62 14 -58 2 -50 -8', cache: 1 },
  frise: { d: 'M44 -44C52 -56 44 -70 32 -72C28 -86 10 -92 -2 -86C-14 -98 -36 -94 -42 -82C-58 -84 -72 -70 -68 -56C-82 -48 -82 -28 -72 -20C-80 -8 -72 8 -60 10C-60 22 -46 28 -36 20C-32 16 -30 8 -28 2C-28 -8 -20 -14 -10 -13C0 -12 7 -6 9 2C12 -10 14 -20 20 -28C28 -30 38 -34 44 -44Z', r: 'M-52 -58C-46 -68 -34 -70 -26 -64M-18 -72C-10 -80 4 -80 12 -72M-58 -28C-56 -38 -46 -44 -36 -42M-28 -46C-20 -54 -6 -54 2 -48' },
  degarni: { d: 'M-34 -46C-54 -44 -68 -30 -68 -10C-68 6 -62 18 -52 24C-46 14 -38 6 -28 2C-28 -8 -20 -14 -10 -13C-2 -12 4 -8 7 -4C6 -14 2 -22 -6 -26C-18 -28 -28 -34 -34 -46Z', crane: 'M36 -50C30 -72 6 -82 -20 -77C-44 -72 -62 -52 -64 -26L-30 0L10 -10Z', r: 'M-54 -18C-50 -28 -42 -32 -34 -30' },
  bonnet: { d: 'M-66 -20C-62 0 -56 12 -48 20C-44 12 -38 6 -28 2C-28 -8 -20 -14 -10 -13C0 -12 7 -6 9 2C12 -8 13 -16 17 -24Z', plus: '<path class="tm-c3" d="M46 -44C44 -78 16 -98 -20 -92C-58 -86 -78 -56 -74 -24C-36 -34 6 -42 46 -44Z"/><path class="tm-c1" d="M50 -34C52 -44 50 -52 46 -56C6 -56 -40 -46 -78 -32C-82 -24 -80 -14 -74 -8C-34 -22 8 -32 50 -34Z"/><circle class="tm-c1" cx="-22" cy="-100" r="15"/>' },
  gris: { d: 'M39 -49C36 -72 10 -86 -20 -80C-54 -74 -76 -48 -72 -14C-70 10 -58 26 -44 30C-40 20 -36 12 -26 8C-30 -4 -24 -12 -11 -12C1 -13 8 -6 10 3C12 -14 22 -34 39 -49Z', ton: 'tm-gris', plus: '<path class="tm-l" d="M54 -14H28M14 -8L-8 -4"/><circle class="tm-verre" cx="40" cy="-9" r="14"/>', r: 'M-52 -50C-42 -62 -18 -70 4 -64M-60 -26C-52 -40 -34 -48 -14 -46M-62 0C-58 -12 -50 -20 -40 -22' },
};
const AIR = {
  calme: '<ellipse class="tm-n" cx="38" cy="-12" rx="3.800" ry="5.400"/><path class="tm-l tm-s" d="M25 -31Q36 -37 48 -30"/><path class="tm-l" d="M57 29Q50 31 46 27"/>',
  souris: '<ellipse class="tm-n" cx="38" cy="-13" rx="3.800" ry="5.400"/><path class="tm-l tm-s" d="M25 -33Q36 -40 48 -33"/><path class="tm-l" d="M58 29Q48 38 38 28"/>',
  lit: '<path class="tm-l tm-g" d="M27 -10Q35 -2 45 -9"/><path class="tm-l tm-s" d="M24 -31Q35 -38 47 -31"/><path class="tm-l" d="M57 29Q50 31 46 27"/>',
  leve: '<ellipse class="tm-n" cx="39" cy="-17" rx="3.800" ry="5.400"/><path class="tm-l tm-s" d="M25 -36Q36 -44 48 -38"/><path class="tm-l" d="M57 29Q51 31 47 29"/>',
  fache: '<ellipse class="tm-n" cx="40" cy="-11" rx="4.200" ry="5"/><path class="tm-l tm-s" d="M20 -37L50 -23"/><path class="tm-l" d="M57 30Q50 26 43 32M22 6Q28 12 26 20"/>',
  crie: '<ellipse class="tm-n" cx="40" cy="-11" rx="4.200" ry="5"/><path class="tm-l tm-s" d="M20 -38L51 -23"/><path class="tm-l" d="M24 4Q31 12 28 24"/>',
  las: '<path class="tm-l tm-g" d="M28 -11Q36 -6 46 -11"/><path class="tm-l tm-s" d="M24 -29Q34 -38 48 -34"/><path class="tm-l" d="M57 31Q50 28 44 33"/>',
};
const BARBE = '<path class="tm-n" d="M-6 12C-4 30 2 44 12 54C24 64 40 70 50 65C58 61 59 50 56 42C55 39 57 37 59 36C52 38 44 36 38 33C30 31 24 26 20 18C14 14 4 8 -6 12Z"/><path class="tm-n" d="M61 13C53 10 44 14 38 21C40 25 52 23 62 21C65 19 65 15 61 13Z"/><path class="tm-l tm-blanc" d="M56 29Q50 31 45 28"/>';
const MOUSTACHE = '<path class="tm-n" d="M62 13C54 9 44 13 38 21C34 27 34 34 38 38C44 30 54 27 62 26C66 24 66 16 62 13Z"/>';
export const tete = ({ coif = 'court', air = 'calme', air2 = '', moustache = 0, barbe = 0 } = {}) => { const c = COIF[coif] || COIF.court, crie = air === 'crie';
  return `${crie ? '<path class="tm-n" d="M36 24H58V48H36Z"/>' : ''}<path class="tm-p" d="${crie ? CRIE : FACE}"/>${c.crane ? `<path class="tm-p" d="${c.crane}"/>` : ''}<path class="tm-o" d="M7 55C-2 48 -8 40 -11 30L-20 124H12Z"/><path class="${c.ton || 'tm-n'}" d="${c.d}"/>${c.cache ? '' : '<path class="tm-p" d="M-20 4C-21 -5 -13 -9 -6 -6C2 -3 3 7 -2 14C-6 20 -15 20 -18 13Z"/><path class="tm-l tm-f" d="M-13 1C-7 -1 -4 4 -7 9"/>'}${c.r ? `<path class="tm-r" d="${c.r}"/>` : ''}${c.plus || ''}${air2 ? `<g class="tm-a1">${AIR[air]}</g><g class="tm-a2">${AIR[air2]}</g>` : AIR[air] || AIR.calme}${barbe ? BARBE : ''}${moustache ? MOUSTACHE : ''}`; };

const HAUT = {
  veste: 'M-25 12L-28 -44C-31 -86 -22 -108 -6 -112H8C25 -108 31 -88 30 -58L27 12Z',
  manteau: 'M-33 70L-29 -36C-32 -84 -22 -108 -6 -112H8C25 -108 32 -88 31 -56L37 70Z',
  robe: 'M-38 66L-21 -20L-26 -56C-29 -92 -20 -108 -6 -112H8C23 -108 29 -90 28 -60L21 -20L40 66Z',
  pull: 'M-24 6L-27 -46C-30 -86 -21 -108 -6 -112H8C24 -108 29 -88 28 -60L25 6Z',
};
const DETAIL = {
  veste: '<path class="tm-t" d="M10 -110L20 -72L14 10M-6 -112Q2 -98 10 -110"/><path class="tm-t" d="M-18 -8H-2"/>',
  manteau: '<path class="tm-t" d="M10 -110L22 -70L17 68M-6 -112Q2 -96 10 -110"/><path class="tm-t" d="M-20 2H0"/><circle class="tm-bt" cx="25" cy="-50" r="2.600"/><circle class="tm-bt" cx="25" cy="-26" r="2.600"/><circle class="tm-bt" cx="25" cy="-2" r="2.600"/>',
  robe: '<path class="tm-t" d="M-21 -20Q0 -12 21 -20M-6 60L-2 -8M16 60L10 -10"/>',
  pull: '<path class="tm-t" d="M-25 -4Q0 2 26 -4M-8 -110Q2 -102 11 -110"/>',
};
const chaussure = ([x, y, r = 0], c = 'tm-n') => `<path class="${c}" transform="translate(${n(x)} ${n(y)}) rotate(${r})" d="M-10 -17H8L14 -11Q29 -10 31 -2V0H-11Q-13 -11 -10 -17Z"/>`;
const MAINS = {
  repos: ['M-8 -15C8 -19 22 -20 34 -15C48 -10 60 -2 68 8C72 14 68 19 62 17C62 24 55 27 50 24C48 30 40 31 36 27C22 26 6 22 -8 15Z', 'M62 17C56 12 50 8 44 6M50 24C45 20 40 16 34 14', 'M18 -14C30 -14 40 -6 46 4C49 11 43 15 37 11C30 5 22 0 14 -2Z'],
  ouverte: ['M-8 -14C10 -17 26 -16 42 -14C58 -15 76 -14 90 -9C95 -7 94 -1 88 -1C90 4 86 8 79 7C70 10 62 13 54 14C44 21 20 22 -8 16Z', 'M88 -1C74 -3 60 -4 47 -4M79 7C68 5 58 4 46 4', 'M28 -12C38 -25 52 -32 61 -30C67 -28 66 -21 59 -18C52 -14 47 -7 42 0C36 2 30 -2 28 -12Z'],
  poing: ['M-8 -15C4 -24 20 -30 36 -27C48 -24 54 -14 53 -4C57 2 55 10 49 12C49 19 41 24 35 22C29 27 16 26 8 21L-8 16Z', 'M53 -4C46 -5 40 -6 34 -8M49 12C42 10 36 8 30 5M35 22C29 20 25 18 21 15', 'M12 -6C22 -14 36 -14 42 -7C45 -1 40 4 33 2C26 0 20 2 14 6Z'],
  pince: ['M-8 -16C8 -20 22 -27 38 -24C54 -21 66 -8 76 8C80 14 78 19 73 19C69 19 66 17 63 13C64 20 60 25 54 25C54 31 48 35 42 33C40 38 33 40 27 37C14 36 2 26 -8 18Z', 'M63 13C58 8 52 5 46 4M54 25C49 21 44 18 38 17M42 33C37 30 32 27 27 26', 'M20 6C32 -1 46 0 58 9C67 15 74 21 71 26C67 30 60 27 53 22C45 17 37 18 28 21Z'],
  tient: ['M-8 -15C6 -20 20 -24 34 -20C46 -16 54 -6 58 4C60 12 54 16 48 13C50 20 43 25 37 22C35 28 27 29 22 26C12 25 2 21 -8 16Z', 'M48 13C43 9 38 7 33 6M37 22C32 18 28 15 23 14', 'M14 -14C26 -24 42 -28 52 -24C58 -21 56 -14 49 -13C40 -12 32 -8 26 -1Z'],
  doigt: ['M-8 -15C6 -22 22 -25 36 -22L86 -24C94 -23 94 -13 86 -12L52 -8C56 -2 54 5 49 7C50 14 43 19 37 17C33 23 22 22 14 19L-8 16Z', 'M52 -8C46 -8 40 -8 35 -10M49 7C43 5 37 4 32 1M37 17C31 15 27 13 23 10', 'M12 -4C22 -12 34 -12 40 -6C43 0 38 5 31 3C24 1 20 4 14 8Z'],
};
export const laMain = (genre = 'repos', { tenu = '', k = .54, a = 0 } = {}) => { const [m, l, p] = MAINS[genre] || MAINS.repos; return `<g transform="rotate(${n(a)}) scale(${k})"><path class="tm-p tm-hc" d="${m}"/><path class="tm-l tm-pl" d="${l}"/>${tenu ? `<g class="tm-tenu">${tenu}</g>` : ''}<path class="tm-p" d="${p}"/><path class="tm-l tm-pl" d="${p.replace(/Z$/, '')}" fill="none"/></g>`; };
const main = ([x, y], a, tient = '', genre = 'repos', tenu = '') => `<g transform="translate(${n(x)} ${n(y)})">${tient ? `<g class="tm-tenu">${tient}</g>` : ''}${laMain(genre, { a, tenu })}</g>`;
export const figure = ({ x = 0, y = 0, e = 1, s = 1, coif = 'court', air = 'calme', air2 = '', moustache = 0, barbe = 0, haut = 'veste', c = 'tm-b52', m = '', bas = 'tm-n', raye = 0, b = [0, -140], p = 0, pa = [20, 0], pr = [-18, 0], ga = -1, gr = -1, ma = [44, -150], mr = null, ca = 1, cr = 1, ta = '', tr = '', dos = '', devant = '', incline = 0, classe = '', brasDevant = 1, ga1 = 'repos', gr1 = 'repos', tena = '', tenr = '', aa = null, ar = null }) => {
  const o = p * D, V = (px, py) => [b[0] + px * Math.cos(o) - py * Math.sin(o), b[1] + px * Math.sin(o) + py * Math.cos(o)], cm = m || c;
  const pasR = raye === 2 ? 7.4 : 12.5, epR = raye === 2 ? 3.4 : 5.4, bras = (mm, cote, dx, tenu, k0, fond, genre, dedans, ang) => { const S = V(dx, -92), k = plie(S, mm, 54, 50, cote), f = [k.c[0] + (k.f[0] - k.c[0]) * .86, k.c[1] + (k.f[1] - k.c[1]) * .86], a = Math.atan2(k.f[1] - k.c[1], k.f[0] - k.c[0]) / D; const o1 = cap(S, 13.5, k.c, 10.500), o2 = cap(k.c, 10.500, f, 8.600), poignet = [k.c[0] + (k.f[0] - k.c[0]) * .84, k.c[1] + (k.f[1] - k.c[1]) * .84]; return `<g class="tm-br${fond ? ' tm-br2' : ''}">${fond ? '' : `<path class="tm-om2" transform="translate(-4 4)" d="${o1}${o2}"/>`}${main(poignet, ang ?? a, tenu ? `<g transform="translate(${n(k.f[0] - poignet[0])} ${n(k.f[1] - poignet[1])})">${tenu}</g>` : '', genre, dedans)}<path class="${cm}" d="${o1}"/><path class="${cm}" d="${o2}"/>${raye ? `<path class="tm-n" d="${raies(S, k.c, 13.500, 10.500, { de: raye === 2 ? -9 : -4, pas: pasR, ep: epR })}${raies(k.c, f, 10.500, 8.600, { pas: pasR, ep: epR })}"/>` : ''}</g>`; };
  const jambe = (f, cote, dx, fond) => { const h = V(dx, 0), ch = [f[0] + 10 * Math.sin((f[2] || 0) * D), f[1] - 13], k = plie(h, ch, 68, 64, cote); return `<g class="${fond ? 'tm-br2' : ''}">${chaussure(f, bas === 'tm-n' ? 'tm-c1' : 'tm-n')}<path class="${bas}" d="${cap(h, 18, k.c, 13)}"/><path class="${bas}" d="${cap(k.c, 13, k.f, 9.500)}"/></g>`; };
  const id = neuf('tm-g'); let r = ''; for (let q = -100; q < 14; q += pasR) r += `M-40 ${n(q)}Q0 ${n(q + 7)} 40 ${n(q - 1)}v${epR + .4}Q0 ${n(q + 7.4 + epR)} -40 ${n(q + epR + .4)}Z`;
  const buste = `<g transform="translate(${n(b[0])} ${n(b[1])}) rotate(${p})">${dos}<g transform="translate(6 -139) rotate(${n(incline - p * .6)} -8 30) scale(.37)">${tete({ coif, air, air2, moustache, barbe })}</g><path class="${c}" d="${HAUT[haut]}"/>${raye ? `<clipPath id="${id}"><path d="${HAUT[haut]}"/></clipPath><path class="tm-n" clip-path="url(#${id})" d="${r}"/>` : DETAIL[haut]}<path class="tm-om2" d="M-40 80L-29 -40C-32 -84 -22 -108 -6 -112C-16 -96 -19 -70 -16 -40L-14 80Z" clip-path="url(#${id}b)"/><clipPath id="${id}b"><path d="${HAUT[haut]}"/></clipPath>${devant}</g>`;
  return `<g class="tm-fg ${classe}" transform="translate(${n(x)} ${n(y)}) scale(${n(e * s * 1000) / 1000} ${e})">${mr ? bras(mr, cr, 5, tr, 0, 1, gr1, tenr, ar) : ''}${jambe(pr, gr, -4, 1)}${jambe(pa, ga, 4, 0)}${buste}${ma && brasDevant ? bras(ma, ca, 0, ta, 0, 0, ga1, tena, aa) : ''}</g>`;
};

export const viser = ({ x = 0, y = 0, e = 1, s = 1, b = [0, -140], p = 0, ca = 1 }, W, dx = 0) => { const o = p * D, S = [b[0] + dx * Math.cos(o) + 92 * Math.sin(o), b[1] + dx * Math.sin(o) - 92 * Math.cos(o)], w = [(W[0] - x) / (e * s), (W[1] - y) / e]; let f = [...w]; for (let i = 0; i < 40; i++) { const k = plie(S, f, 54, 50, ca), q = [k.c[0] + (k.f[0] - k.c[0]) * .84, k.c[1] + (k.f[1] - k.c[1]) * .84]; f = [f[0] + (w[0] - q[0]) * .7, f[1] + (w[1] - q[1]) * .7]; } return f.map(n); };

export const cssGens = `
.tm-p{fill:var(--papier)}.tm-n{fill:var(--nuit)}.tm-o{fill:var(--b90)}.tm-c1{fill:var(--c1)}.tm-c3{fill:var(--c3)}.tm-b45{fill:var(--b45)}.tm-b52{fill:var(--b52)}.tm-b64{fill:var(--b64)}.tm-b76{fill:var(--b76)}.tm-b90{fill:var(--b90)}.tm-pale{fill:var(--pale)}.tm-gris{fill:var(--trait)}.tm-lila{fill:var(--sol-s)}.tm-lum{fill:var(--detail)}.tm-champ{fill:var(--champ)}
.tm-blanc{stroke:var(--papier)!important;stroke-width:3.4!important}.tm-l{fill:none;stroke:var(--nuit);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}.tm-g{stroke-width:5}.tm-s{stroke-width:6}.tm-f{stroke-width:3}.tm-pl{stroke:var(--b64);stroke-width:2.4}.tm-hc{stroke:var(--b64);stroke-width:2.4;stroke-linejoin:round}.tm-silh *{fill:var(--si,var(--mi))!important;stroke:none!important}.tm-r{fill:none;stroke:var(--b52);stroke-width:4;stroke-linecap:round}.tm-verre{fill:none;stroke:var(--nuit);stroke-width:4}
.tm-tenu{stroke:none;stroke-width:0}.tm-t{fill:none;stroke:var(--nuit);stroke-opacity:.45;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.tm-bt{fill:var(--nuit);fill-opacity:.5}.tm-om2{fill:var(--nuit);fill-opacity:.16}
`;

export const KARIM = { coif: 'court', barbe: 1, haut: 'veste', c: 'tm-c3', bas: 'tm-n' };
export const CLAIRE = { coif: 'carre', haut: 'manteau', c: 'tm-p', bas: 'tm-c1' };
export const COLLEGUE = { coif: 'gris', haut: 'robe', c: 'tm-b90', bas: 'tm-c3' };
export const TEL = '<g transform="translate(-8 -14) rotate(20)"><path class="tm-b76" d="M-7 -30H7Q10 -30 10 -27V9Q10 12 7 12H-7Q-10 12 -10 9V-27Q-10 -30 -7 -30Z"/><circle class="tm-n" cx="0" cy="-23" r="2.600"/></g>';
export const auTel = (P, plus = {}) => figure({ ...KARIM, ...P, air: 'souris', ma: [14, -246], ca: 1, ga1: 'poing', aa: -88, ta: TEL, ...plus });
