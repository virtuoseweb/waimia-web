import { garde } from '../../kit-v15/compteurs.mjs';
const n = (x) => +(+x).toFixed(1);
let no = 0; const neuf = (p) => `${p}${++no}`; garde(() => no, (v) => { no = v; });
const D = Math.PI / 180;
const cap = ([x1, y1], a, [x2, y2], b) => { const d = Math.hypot(x2 - x1, y2 - y1) || .01, t = Math.atan2(y2 - y1, x2 - x1), k = Math.acos(Math.max(-1, Math.min(1, (a - b) / d))), p = (x, y, r, q) => `${n(x + r * Math.cos(q))} ${n(y + r * Math.sin(q))}`; return `M${p(x1, y1, a, t + k)}L${p(x2, y2, b, t + k)}A${n(b)} ${n(b)} 0 ${k > Math.PI / 2 ? 1 : 0} 0 ${p(x2, y2, b, t - k)}L${p(x1, y1, a, t - k)}A${n(a)} ${n(a)} 0 ${k > Math.PI / 2 ? 0 : 1} 0 ${p(x1, y1, a, t + k)}Z`; };
const plie = (a, b, l1, l2, s) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || .01, m = Math.max(Math.min(d, l1 + l2 - .4), Math.abs(l1 - l2) + .4), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], x = (l1 * l1 - l2 * l2 + m * m) / (2 * m), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)); return { c: [a[0] + u[0] * x - s * u[1] * h, a[1] + u[1] * x + s * u[0] * h], f: [a[0] + u[0] * m, a[1] + u[1] * m] }; };
const raies = (a, b, ra, rb, { pas = 11, ep = 5, de = 4, fin = 2 } = {}) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || .01, u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], v = [-u[1], u[0]]; let d = ''; for (let q = de; q + ep < L - fin; q += pas) { const w1 = ra + (rb - ra) * q / L, w2 = ra + (rb - ra) * (q + ep) / L, p = (t, w) => `${n(a[0] + u[0] * t + v[0] * w)} ${n(a[1] + u[1] * t + v[1] * w)}`; d += `M${p(q, w1)}L${p(q + ep, w2)}L${p(q + ep, -w2)}L${p(q, -w1)}Z`; } return d; };

const FACE = 'M34 -52C45 -47 51 -39 51 -28C51 -24 49 -21 50 -17L66 4C69 9 66 13 57 13C56 17 58 19 61 22C64 26 61 28 57 29C61 31 63 34 60 37C57 39 55 41 56 46C58 57 53 65 43 66C31 67 17 63 7 55L12 124L-50 124L-40 0Z';
const CRANE = 'M37 -51C31 -71 8 -84 -19 -80C-51 -75 -71 -50 -69 -16C-67 10 -56 30 -41 42C-39 31 -34 23 -24 19C-31 4 -25 -10 -11 -12C1 -13 8 -6 10 3C13 -16 23 -34 37 -51Z';
const COIF = {
  chignon: { d: CRANE, plus: '<circle class="gp-n" cx="-62" cy="-72" r="29"/>', r: 'M-80 -84C-72 -94 -56 -96 -46 -88M-84 -70C-78 -78 -66 -80 -58 -76M-50 -58C-38 -68 -14 -72 6 -64M-56 -38C-44 -50 -20 -56 0 -48' },
  court: { d: 'M42 -46C44 -58 38 -72 24 -80C8 -92 -28 -90 -48 -74C-68 -58 -74 -30 -68 -4C-66 8 -60 18 -50 24C-46 14 -38 6 -28 2C-28 -8 -20 -14 -10 -13C0 -12 7 -6 9 2C13 -12 14 -26 22 -36C28 -42 36 -44 42 -46Z', r: 'M-44 -58C-30 -70 -4 -74 14 -66M-54 -36C-42 -48 -20 -54 0 -50' },
  carre: { d: 'M40 -50C34 -74 8 -88 -22 -83C-58 -77 -80 -48 -80 -8C-80 22 -80 44 -74 64C-52 74 -22 74 0 62C-8 44 -10 24 -4 6C2 -14 16 -34 40 -50Z', r: 'M-58 -40C-44 -58 -16 -66 8 -60M-64 -8C-60 -28 -46 -40 -28 -46M-62 26C-62 14 -58 2 -50 -8', cache: 1 },
  casquette: { d: 'M-66 -20C-68 2 -62 16 -52 23C-46 13 -38 6 -28 2C-28 -8 -20 -14 -10 -13C0 -12 7 -6 9 2C12 -8 14 -16 18 -24Z', plus: '<path class="gp-b52" d="M-70 -20C-74 -62 -44 -90 -12 -90C22 -90 42 -66 44 -40L42 -30C6 -36 -34 -32 -70 -20Z"/><path class="gp-n" d="M40 -44C58 -48 84 -44 92 -32C80 -30 58 -30 40 -30Z"/><path class="gp-t" d="M-12 -90C-20 -72 -22 -50 -20 -33"/>', r: '' },
  casque: { d: 'M-62 -14C-64 4 -60 16 -50 22C-46 13 -38 6 -28 2C-28 -8 -20 -14 -10 -13C0 -12 7 -6 9 2C12 -8 14 -16 18 -24Z', plus: '<path class="gp-o" d="M-72 -28C-72 -70 -44 -96 -10 -96C26 -96 48 -72 50 -40Z"/><path class="gp-p" d="M-22 -99C-14 -104 2 -104 10 -99L16 -36L-24 -33Z"/><path class="gp-b52" d="M-78 -34C-30 -46 24 -48 70 -42L72 -31C26 -36 -30 -34 -77 -22Z"/>', r: '' },
  queue: { d: CRANE, plus: '<path class="gp-n" d="M-56 -52C-84 -66 -112 -44 -106 -6C-103 14 -112 26 -122 32C-98 40 -80 24 -78 2C-77 -16 -70 -24 -58 -28Z"/><path class="gp-b64" d="M-66 -54L-54 -60L-48 -32L-60 -28Z"/>', r: 'M-50 -58C-38 -68 -14 -72 6 -64M-56 -38C-44 -50 -20 -56 0 -48' },
  degarni: { d: 'M-34 -46C-54 -44 -68 -30 -68 -10C-68 6 -62 18 -52 24C-46 14 -38 6 -28 2C-28 -8 -20 -14 -10 -13C-2 -12 4 -8 7 -4C6 -14 2 -22 -6 -26C-18 -28 -28 -34 -34 -46Z', crane: 'M36 -50C30 -72 6 -82 -20 -77C-44 -72 -62 -52 -64 -26L-30 0L10 -10Z', r: 'M-54 -18C-50 -28 -42 -32 -34 -30' },
};
const AIR = {
  calme: '<ellipse class="gp-n" cx="38" cy="-12" rx="3.800" ry="5.400"/><path class="gp-l gp-s" d="M25 -31Q36 -37 48 -30"/><path class="gp-l" d="M57 29Q50 31 46 27"/>',
  souris: '<ellipse class="gp-n" cx="38" cy="-13" rx="3.800" ry="5.400"/><path class="gp-l gp-s" d="M25 -33Q36 -40 48 -33"/><path class="gp-l" d="M58 29Q48 38 38 28"/>',
  lit: '<path class="gp-l gp-g" d="M27 -10Q35 -2 45 -9"/><path class="gp-l gp-s" d="M24 -31Q35 -38 47 -31"/><path class="gp-l" d="M57 29Q50 31 46 27"/>',
  leve: '<ellipse class="gp-n" cx="39" cy="-17" rx="3.800" ry="5.400"/><path class="gp-l gp-s" d="M25 -36Q36 -44 48 -38"/><path class="gp-l" d="M57 29Q51 31 47 29"/>',
  las: '<path class="gp-l gp-g" d="M28 -11Q36 -6 46 -11"/><path class="gp-l gp-s" d="M24 -29Q34 -38 48 -34"/><path class="gp-l" d="M57 31Q50 28 44 33"/>',
};
const MOUSTACHE = '<path class="gp-n" d="M62 13C54 9 44 13 38 21C34 27 34 34 38 38C44 30 54 27 62 26C66 24 66 16 62 13Z"/>';
export const tete = ({ coif = 'court', air = 'calme', air2 = '', moustache = 0, tel = '' } = {}) => { const c = COIF[coif] || COIF.court;
  return `<path class="gp-p" d="${FACE}"/>${c.crane ? `<path class="gp-p" d="${c.crane}"/>` : ''}<path class="gp-o" d="M7 55C-2 48 -8 40 -11 30L-20 124H12Z"/><path class="${c.ton || 'gp-n'}" d="${c.d}"/>${c.cache ? '' : '<path class="gp-p" d="M-20 4C-21 -5 -13 -9 -6 -6C2 -3 3 7 -2 14C-6 20 -15 20 -18 13Z"/><path class="gp-l gp-f" d="M-13 1C-7 -1 -4 4 -7 9"/>'}${c.r ? `<path class="gp-r" d="${c.r}"/>` : ''}${c.plus || ''}${air2 ? `<g class="gp-a1">${AIR[air]}</g><g class="gp-a2">${AIR[air2]}</g>` : AIR[air] || AIR.calme}${moustache ? MOUSTACHE : ''}${tel}`; };

const HAUT = {
  veste: 'M-25 12L-28 -44C-31 -86 -22 -108 -6 -112H8C25 -108 31 -88 30 -58L27 12Z',
  pull: 'M-26 6L-28 -46C-30 -86 -21 -108 -6 -112H8C24 -108 29 -88 28 -60L27 6Z',
  bleu: 'M-26 10L-27 -46C-30 -86 -21 -108 -6 -112H8C24 -108 29 -88 28 -60L27 10Z',
  manteau: 'M-31 76L-28 -46C-31 -86 -22 -108 -6 -112H8C25 -108 31 -88 30 -58L36 74Q2 82 -31 76Z',
};
const DETAIL = {
  veste: '<path class="gp-t" d="M10 -110L20 -72L14 10M-6 -112Q2 -98 10 -110"/><path class="gp-t" d="M-18 -8H-2"/>',
  pull: '<path class="gp-t" d="M-25 -3.600Q0 2 26 -3.600M-8 -110Q2 -102 11 -110"/>',
  bleu: '<path class="gp-t" d="M-8 -110Q2 -102 11 -110M-26 2Q0 8 27 2M-10 -108L-14 2"/>',
  manteau: '<path class="gp-t" d="M9 -110L21 -72L15 -24L18 76M-6 -112Q2 -98 9 -110"/>',
};
const chaussure = ([x, y, r = 0], c = 'gp-n') => `<path class="${c}" transform="translate(${n(x)} ${n(y)}) rotate(${r})" d="M-10 -17H8L14 -11Q29 -10 31 -2V0H-11Q-13 -11 -10 -17Z"/>`;
const MAINS = {
  repos: ['M-8 -15C8 -19 22 -20 34 -15C48 -10 60 -2 68 8C72 14 68 19 62 17C62 24 55 27 50 24C48 30 40 31 36 27C22 26 6 22 -8 15Z', 'M62 17C56 12 50 8 44 6M50 24C45 20 40 16 34 14', 'M18 -14C30 -14 40 -6 46 4C49 11 43 15 37 11C30 5 22 0 14 -2Z'],
  ouverte: ['M-8 -14C10 -17 26 -16 42 -14C58 -15 76 -14 90 -9C95 -7 94 -1 88 -1C90 4 86 8 79 7C70 10 62 13 54 14C44 21 20 22 -8 16Z', 'M88 -1C74 -3 60 -4 47 -4M79 7C68 5 58 4 46 4', 'M28 -12C38 -25 52 -32 61 -30C67 -28 66 -21 59 -18C52 -14 47 -7 42 0C36 2 30 -2 28 -12Z'],
  pince: ['M-8 -16C8 -20 22 -27 38 -24C54 -21 66 -8 76 8C80 14 78 19 73 19C69 19 66 17 63 13C64 20 60 25 54 25C54 31 48 35 42 33C40 38 33 40 27 37C14 36 2 26 -8 18Z', 'M63 13C58 8 52 5 46 4M54 25C49 21 44 18 38 17M42 33C37 30 32 27 27 26', 'M20 6C32 -1 46 0 58 9C67 15 74 21 71 26C67 30 60 27 53 22C45 17 37 18 28 21Z'],
  tient: ['M-8 -15C6 -20 20 -24 34 -20C46 -16 54 -6 58 4C60 12 54 16 48 13C50 20 43 25 37 22C35 28 27 29 22 26C12 25 2 21 -8 16Z', 'M48 13C43 9 38 7 33 6M37 22C32 18 28 15 23 14', 'M14 -14C26 -24 42 -28 52 -24C58 -21 56 -14 49 -13C40 -12 32 -8 26 -1Z'],
  combine: ['M-8 -15C4 -21 16 -26 30 -27C44 -28 58 -22 64 -12C70 -2 68 12 60 20C52 28 34 30 18 26C8 24 0 20 -8 16Z', 'M34 -26C40 -18 42 -10 41 -2M48 -24C54 -16 56 -6 54 4M41 -2C44 8 42 18 36 28M54 4C56 10 55 16 52 24', 'M14 22C22 30 38 36 50 34C56 32 56 25 49 23C40 22 30 18 24 12Z'],
  doigt: ['M-8 -15C6 -22 22 -25 36 -22L86 -24C94 -23 94 -13 86 -12L52 -8C56 -2 54 5 49 7C50 14 43 19 37 17C33 23 22 22 14 19L-8 16Z', 'M52 -8C46 -8 40 -8 35 -10M49 7C43 5 37 4 32 1M37 17C31 15 27 13 23 10', 'M12 -4C22 -12 34 -12 40 -6C43 0 38 5 31 3C24 1 20 4 14 8Z'],
};
export const laMain = (genre = 'repos', { tenu = '', k = .54, a = 0 } = {}) => { const [m, l, p] = MAINS[genre] || MAINS.repos; return `<g transform="rotate(${n(a)}) scale(${k})"><path class="gp-p gp-hc" d="${m}"/><path class="gp-l gp-pl" d="${l}"/>${tenu}<path class="gp-p" d="${p}"/><path class="gp-l gp-pl" d="${p.replace(/Z$/, '')}" fill="none"/></g>`; };
const main = ([x, y], a, tient = '', genre = 'repos', tenu = '') => `<g transform="translate(${n(x)} ${n(y)})">${tient}${laMain(genre, { a, tenu })}</g>`;
export const figure = ({ x = 0, y = 0, e = 1, s = 1, coif = 'court', air = 'calme', air2 = '', moustache = 0, haut = 'veste', c = 'gp-b52', m = '', bas = 'gp-n', raye = 0, b = [0, -140], p = 0, pa = [20, 0], pr = [-18, 0], ga = -1, gr = -1, ma = [44, -150], mr = null, ca = 1, cr = 1, ta = '', tr = '', dos = '', devant = '', incline = 0, classe = '', brasDevant = 1, rh = 18, rk = 13, tel = '', ga1 = 'repos', gr1 = 'repos', tena = '', tenr = '', aa = null, ar = null }) => {
  const o = p * D, V = (px, py) => [b[0] + px * Math.cos(o) - py * Math.sin(o), b[1] + px * Math.sin(o) + py * Math.cos(o)], cm = m || c;
  const pasR = raye === 2 ? 7.4 : 12.5, epR = raye === 2 ? 3.4 : 5.4, bras = (mm, cote, dx, tenu, k0, fond, genre, dedans, ang) => { const S = V(dx, -92), k = plie(S, mm, 54, 50, cote), f = [k.c[0] + (k.f[0] - k.c[0]) * .86, k.c[1] + (k.f[1] - k.c[1]) * .86], a = Math.atan2(k.f[1] - k.c[1], k.f[0] - k.c[0]) / D; const o1 = cap(S, 13.5, k.c, 10.500), o2 = cap(k.c, 10.500, f, 8.600), poignet = [k.c[0] + (k.f[0] - k.c[0]) * .84, k.c[1] + (k.f[1] - k.c[1]) * .84]; return `<g class="gp-br${fond ? ' gp-br2' : ''}">${fond ? '' : `<path class="gp-om2" transform="translate(-4 4)" d="${o1}${o2}"/>`}${main(poignet, ang ?? a, tenu ? `<g transform="translate(${n(k.f[0] - poignet[0])} ${n(k.f[1] - poignet[1])})">${tenu}</g>` : '', genre, dedans)}<path class="${cm}" d="${o1}"/><path class="${cm}" d="${o2}"/>${raye ? `<path class="gp-n" d="${raies(S, k.c, 13.500, 10.500, { de: raye === 2 ? -9 : -4, pas: pasR, ep: epR, fin: 12 })}${raies(k.c, f, 10.500, 8.600, { pas: pasR, ep: epR })}"/>` : ''}</g>`; };
  const jambe = (f, cote, dx, fond) => { const h = V(dx, 0), ch = [f[0] + 10 * Math.sin((f[2] || 0) * D), f[1] - 13], k = plie(h, ch, 68, 64, cote); return `<g class="${fond ? 'gp-br2' : ''}">${chaussure(f, bas === 'gp-n' ? 'gp-c1' : 'gp-n')}<path class="${bas}" d="${cap(h, rh, k.c, rk)}"/><path class="${bas}" d="${cap(k.c, rk, k.f, rk * .74)}"/></g>`; };
  const id = neuf('gp-g'); let r = ''; for (let q = -100; q < 14; q += pasR) r += `M-40 ${n(q)}Q0 ${n(q + 7)} 40 ${n(q - 1)}v${epR + .4}Q0 ${n(q + 7.4 + epR)} -40 ${n(q + epR + .4)}Z`;
  const buste = `<g transform="translate(${n(b[0])} ${n(b[1])}) rotate(${p})">${dos}<g transform="translate(6 -139) rotate(${n(incline - p * .6)} -8 30) scale(.37)">${tete({ coif, air, air2, moustache, tel })}</g><path class="${c}" d="${HAUT[haut]}"/>${raye ? `<clipPath id="${id}"><path d="${HAUT[haut]}"/></clipPath><path class="gp-n" clip-path="url(#${id})" d="${r}"/>` : DETAIL[haut]}<path class="gp-om2" d="M-40 80L-29 -40C-32 -84 -22 -108 -6 -112C-16 -96 -19 -70 -16 -40L-14 80Z" clip-path="url(#${id}b)"/><clipPath id="${id}b"><path d="${HAUT[haut]}"/></clipPath>${devant}</g>`;
  return `<g class="gp-fg ${classe}" transform="translate(${n(x)} ${n(y)}) scale(${n(e * s * 1000) / 1000} ${e})">${mr ? bras(mr, cr, 5, tr, 0, 1, gr1, tenr, ar) : ''}${jambe(pr, gr, -4, 1)}${jambe(pa, ga, 4, 0)}${buste}${ma && brasDevant ? bras(ma, ca, 0, ta, 0, 0, ga1, tena, aa) : ''}</g>`;
};

