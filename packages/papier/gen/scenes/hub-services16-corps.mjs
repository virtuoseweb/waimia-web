export const n = (x) => +(+x).toFixed(1); const D = Math.PI / 180;
export const P = (c, d, x = '') => `<path class="g6-${c}"${x} d="${d}"/>`;
const pt = ([x, y]) => `${n(x)} ${n(y)}`, vers = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
export const cap = ([x1, y1], a, [x2, y2], b) => { const d = Math.hypot(x2 - x1, y2 - y1) || .01, t = Math.atan2(y2 - y1, x2 - x1), k = Math.acos(Math.max(-1, Math.min(1, (a - b) / d))), p = (x, y, r, q) => `${n(x + r * Math.cos(q))} ${n(y + r * Math.sin(q))}`; return `M${p(x1, y1, a, t + k)}L${p(x2, y2, b, t + k)}A${n(b)} ${n(b)} 0 ${k > Math.PI / 2 ? 1 : 0} 0 ${p(x2, y2, b, t - k)}L${p(x1, y1, a, t - k)}A${n(a)} ${n(a)} 0 ${k > Math.PI / 2 ? 0 : 1} 0 ${p(x1, y1, a, t + k)}Z`; };
const plie = (a, b, l1, l2, s) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || .01, m = Math.max(Math.min(d, l1 + l2 - .4), Math.abs(l1 - l2) + .4), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], x = (l1 * l1 - l2 * l2 + m * m) / (2 * m), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)); return { c: [a[0] + u[0] * x - s * u[1] * h, a[1] + u[1] * x + s * u[0] * h], f: [a[0] + u[0] * m, a[1] + u[1] * m] }; };
const bande = (a, b, t0, t1, w0, w1) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || .01, v = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L], q = (t, w) => pt([a[0] + (b[0] - a[0]) * t + v[0] * w, a[1] + (b[1] - a[1]) * t + v[1] * w]); return `M${q(t0, w0)}L${q(t1, w1)}L${q(t1, -w1)}L${q(t0, -w0)}Z`; };
const raies = (a, b, ra, rb, t0 = 0, t1 = 1) => { let d = ''; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, pas = 11.5 / L, ep = 5 / L; for (let t = t0; t + ep < t1; t += pas) d += bande(a, b, t, t + ep, ra + (rb - ra) * t, ra + (rb - ra) * (t + ep)); return d; };

const FACE = 'M34 -52C45 -47 51 -39 51 -28C51 -24 49 -21 50 -17L66 4C69 9 66 13 57 13C56 17 58 19 61 22C64 26 61 28 57 29C61 31 63 34 60 37C57 39 55 41 56 46C58 57 53 65 43 66C31 67 17 63 7 55L12 128L-50 128L-40 0Z';
const CRIE = 'M34 -52C45 -47 51 -39 51 -28C51 -24 49 -21 50 -17L66 4C69 9 66 13 57 13C56 16 58 18 61 20C64 23 61 26 56 26L40 32L55 44C59 45 60 49 57 52C55 54 54 56 54 60C56 70 50 77 40 77C28 77 15 68 6 56L12 128L-50 128L-40 0Z';
const OREILLE = `${P('pe', 'M-20 4C-21 -5 -13 -9 -6 -6C2 -3 3 7 -2 14C-6 20 -15 20 -18 13Z')}${P('lp', 'M-13 1C-7 -1 -4 4 -7 9')}`;
const COIF = {
  chignon: { d: 'M37 -51C31 -71 8 -84 -19 -80C-51 -75 -71 -50 -69 -16C-67 10 -56 30 -41 42C-39 31 -34 23 -24 19C-31 4 -25 -10 -11 -12C1 -13 8 -6 10 3C13 -16 23 -34 37 -51Z', av: '<circle class="g6-ch" cx="-60" cy="-76" r="30"/>', r: 'M-80 -90C-72 -100 -56 -101 -46 -93M-84 -74C-78 -83 -66 -85 -58 -81M-50 -58C-38 -68 -14 -72 6 -64M-56 -38C-44 -50 -20 -56 0 -48M-34 -14C-30 -26 -18 -32 -4 -32' },
  court: { d: 'M40 -48C42 -60 34 -74 20 -80C2 -90 -30 -88 -50 -72C-68 -56 -74 -30 -68 -4C-66 8 -60 18 -50 24C-46 14 -38 6 -28 2C-28 -8 -20 -14 -10 -13C-2 -12 4 -8 7 0L8 -16C14 -20 16 -30 22 -38C28 -43 34 -45 40 -48Z', r: 'M-46 -56C-32 -70 -8 -74 12 -68M-56 -34C-44 -48 -22 -54 0 -52' },
  meche: { d: 'M38 -42C50 -48 56 -62 48 -74C40 -88 18 -96 -6 -92C-20 -98 -44 -88 -54 -72C-70 -56 -74 -30 -68 -4C-66 8 -60 18 -50 24C-46 14 -38 6 -28 2C-28 -8 -20 -14 -10 -13C0 -12 7 -6 9 2C12 -12 14 -24 20 -34C26 -40 32 -40 38 -42Z', r: 'M-44 -58C-28 -74 -2 -80 26 -76M-54 -36C-42 -50 -14 -58 24 -56' },
  carre: { d: 'M40 -50C34 -74 8 -88 -22 -83C-58 -77 -80 -48 -80 -8C-80 22 -80 44 -74 64C-52 74 -22 74 0 62C-8 44 -10 24 -4 6C2 -14 16 -34 40 -50Z', r: 'M-58 -40C-44 -58 -16 -66 8 -60M-64 -8C-60 -28 -46 -40 -28 -46M-62 26C-62 14 -58 2 -50 -8M-40 54C-46 40 -46 26 -42 12', cache: 1 },
  afro: { d: 'M42 -42C54 -50 56 -66 46 -76C44 -94 24 -104 8 -98C-6 -112 -32 -110 -42 -98C-60 -102 -78 -88 -76 -70C-92 -62 -94 -40 -84 -30C-92 -16 -84 4 -70 8C-68 22 -52 28 -40 20C-34 16 -30 8 -28 2C-28 -8 -20 -14 -10 -13C0 -12 7 -6 9 2C12 -10 14 -20 20 -28C28 -30 36 -34 42 -42Z', r: 'M-56 -70C-50 -82 -36 -84 -28 -78M-18 -86C-10 -94 6 -94 14 -86M-66 -36C-64 -48 -52 -54 -42 -52M-34 -54C-24 -64 -6 -64 4 -56M-56 -8C-56 -18 -46 -24 -38 -22M22 -62C28 -68 36 -66 38 -60' },
  casquette: { d: 'M-66 -22C-64 0 -58 12 -50 20C-46 12 -38 6 -28 2C-28 -8 -20 -14 -10 -13C0 -12 7 -6 9 2C12 -8 13 -16 17 -26Z', ap: `${P('ca', 'M48 -38C46 -72 20 -92 -16 -88C-54 -83 -76 -56 -72 -22C-34 -32 8 -38 48 -38Z')}${P('cb', 'M38 -52C58 -54 82 -46 90 -34C90 -28 84 -26 76 -28C62 -33 48 -36 30 -35Z')}${P('cbl', 'M-66 -30C-32 -42 4 -47 40 -47')}<circle class="g6-cb" cx="-14" cy="-89" r="5"/>` },
  chauve: { d: 'M-42 -38C-58 -34 -70 -20 -69 -2C-68 12 -62 22 -52 26C-46 14 -38 6 -28 2C-28 -8 -20 -14 -10 -13C-4 -12 0 -10 3 -8C2 -16 -4 -22 -12 -24C-26 -26 -36 -30 -42 -38Z', crane: 'M36 -50C30 -74 6 -85 -20 -80C-46 -75 -66 -54 -68 -26L-30 4L12 -8Z', r: 'M-58 -10C-54 -20 -46 -25 -36 -24' },
};
const AIR = {
  effort: `${P('l', 'M29 -17L43 -10L30 -3')}${P('s', 'M22 -36L51 -24')}${P('dent', 'M41 25L60 22L60 36L43 38Z')}${P('ld', 'M41 31L60 29M47 25V37M53 24V37')}${P('lp', 'M31 18Q36 26 32 38')}`,
  gonfle: `<circle class="g6-po" cx="36" cy="24" r="13"/><ellipse class="g6-n" cx="39" cy="-13" rx="4.600" ry="7"/>${P('s', 'M23 -36Q36 -46 50 -37')}<ellipse class="g6-n" cx="58" cy="30" rx="4" ry="4.600"/>`,
  crie: `<ellipse class="g6-n" cx="39" cy="-13" rx="4.600" ry="7"/>${P('s', 'M22 -32Q35 -45 50 -39')}`,
  souci: `<ellipse class="g6-n" cx="40" cy="-15" rx="4.600" ry="6.400"/>${P('s', 'M21 -33Q32 -48 50 -47')}${P('l', 'M58 34Q50 26 42 34')}`,
  las: `${P('l', 'M28 -12H46')}<ellipse class="g6-n" cx="39" cy="-8" rx="4.200" ry="3.800"/>${P('s', 'M24 -30Q36 -36 49 -33')}${P('l', 'M57 31H43')}`,
  calme: `<ellipse class="g6-n" cx="39" cy="-12" rx="4.600" ry="6.600"/>${P('s', 'M24 -32Q36 -39 49 -32')}${P('l', 'M57 29Q50 32 44 27')}`,
  souris: `<ellipse class="g6-n" cx="39" cy="-13" rx="4.600" ry="6.600"/>${P('s', 'M24 -34Q36 -42 49 -35')}${P('l', 'M58 28Q47 40 35 27')}<circle class="g6-jo" cx="26" cy="20" r="9"/>`,
  ferme: `${P('l', 'M28 -10Q37 -20 47 -11')}${P('s', 'M24 -33Q36 -41 49 -34')}${P('l', 'M58 28Q47 40 35 27')}<circle class="g6-jo" cx="26" cy="20" r="9"/>`,
  lit: `${P('l', 'M27 -11Q36 -3 46 -10')}${P('s', 'M24 -31Q36 -38 48 -31')}${P('l', 'M58 28Q50 34 43 27')}`,
  rit: `${P('l', 'M28 -10Q37 -20 47 -11')}${P('s', 'M24 -36Q36 -44 49 -37')}<circle class="g6-jo" cx="25" cy="18" r="9"/>`,
};
const BARBE = P('ch', 'M8 -2C5 12 0 24 -5 34C-2 52 10 68 26 74C42 79 57 73 60 58C62 50 60 43 60 38L46 33C42 31 42 28 45 26L60 24C62 20 60 15 55 13C44 11 34 15 27 25C20 22 12 12 8 -2Z') + P('ld', 'M46 29Q53 32 60 30');
const MOUSTACHE = P('mo', 'M61 13C52 9 42 13 36 22C33 28 34 34 38 37C44 30 53 27 61 26C65 23 65 16 61 13Z');
const LUNETTES = `<circle class="g6-ve" cx="41" cy="-11" r="15"/>${P('lu', 'M26 -13L-4 -5M55 -15L60 -14')}`;
const GOUTTE = P('go', 'M72 -58q11 17 0 21q-11 -4 0 -21Z') + P('go', 'M88 -30q9 13 0 17q-9 -4 0 -17Z');
export const tete = ({ coif, barbe, moustache, lunettes }, { air = 'calme', goutte = 0, bouche = '', surTete = '', sansCoif = 0 } = {}) => { const c = COIF[coif], ouvre = air === 'crie' || air === 'rit';
  return `${c.av || ''}${ouvre ? P('n', 'M34 22H58V50H34Z') + P('la', 'M38 46Q48 36 56 47L48 54Z') : ''}${P('pe', ouvre ? CRIE : FACE)}${c.crane ? P('pe', c.crane) : ''}${P('po', 'M7 55C-2 48 -8 40 -11 30L-20 128H12Z')}${barbe ? BARBE : ''}${P('ch', c.d)}${c.cache ? '' : OREILLE}${c.r ? P('r', c.r) : ''}${AIR[air]}${moustache ? MOUSTACHE : ''}${lunettes ? LUNETTES : ''}${sansCoif ? '' : c.ap || ''}${goutte ? GOUTTE : ''}${bouche}${surTete}`; };

const MAINS = {
  repos: ['M-8 -15C8 -19 22 -20 34 -15C48 -10 60 -2 68 8C72 14 68 19 62 17C62 24 55 27 50 24C48 30 40 31 36 27C22 26 6 22 -8 15Z', 'M62 17C56 12 50 8 44 6M50 24C45 20 40 16 34 14', 'M18 -14C30 -14 40 -6 46 4C49 11 43 15 37 11C30 5 22 0 14 -2Z'],
  ouverte: ['M-8 -14C10 -17 26 -16 42 -14C58 -15 76 -14 90 -9C95 -7 94 -1 88 -1C90 4 86 8 79 7C70 10 62 13 54 14C44 21 20 22 -8 16Z', 'M88 -1C74 -3 60 -4 47 -4M79 7C68 5 58 4 46 4', 'M28 -12C38 -25 52 -32 61 -30C67 -28 66 -21 59 -18C52 -14 47 -7 42 0C36 2 30 -2 28 -12Z'],
  poing: ['M-8 -15C4 -24 20 -30 36 -27C48 -24 54 -14 53 -4C57 2 55 10 49 12C49 19 41 24 35 22C29 27 16 26 8 21L-8 16Z', 'M53 -4C46 -5 40 -6 34 -8M49 12C42 10 36 8 30 5M35 22C29 20 25 18 21 15', 'M12 -6C22 -14 36 -14 42 -7C45 -1 40 4 33 2C26 0 20 2 14 6Z'],
  pince: ['M-8 -16C8 -20 22 -27 38 -24C54 -21 66 -8 76 8C80 14 78 19 73 19C69 19 66 17 63 13C64 20 60 25 54 25C54 31 48 35 42 33C40 38 33 40 27 37C14 36 2 26 -8 18Z', 'M63 13C58 8 52 5 46 4M54 25C49 21 44 18 38 17M42 33C37 30 32 27 27 26', 'M20 6C32 -1 46 0 58 9C67 15 74 21 71 26C67 30 60 27 53 22C45 17 37 18 28 21Z'],
  tient: ['M-8 -15C6 -20 20 -24 34 -20C46 -16 54 -6 58 4C60 12 54 16 48 13C50 20 43 25 37 22C35 28 27 29 22 26C12 25 2 21 -8 16Z', 'M48 13C43 9 38 7 33 6M37 22C32 18 28 15 23 14', 'M14 -14C26 -24 42 -28 52 -24C58 -21 56 -14 49 -13C40 -12 32 -8 26 -1Z'],
  doigt: ['M-8 -15C6 -22 22 -25 36 -22L86 -24C94 -23 94 -13 86 -12L52 -8C56 -2 54 5 49 7C50 14 43 19 37 17C33 23 22 22 14 19L-8 16Z', 'M52 -8C46 -8 40 -8 35 -10M49 7C43 5 37 4 32 1M37 17C31 15 27 13 23 10', 'M12 -4C22 -12 34 -12 40 -6C43 0 38 5 31 3C24 1 20 4 14 8Z'],
  plate: ['M-16 16C-18 0 -16 -14 -4 -20C10 -25 30 -25 48 -25H78C86 -25 87 -16 79 -15C84 -13 82 -6 75 -7C76 -1 69 2 63 0C50 4 32 4 20 8C16 10 15 14 15 18Z', 'M79 -15H52M75 -7H48M63 0H42', 'M-12 -8C-22 -14 -32 -22 -36 -26C-33 -29 -26 -28 -22 -25C-14 -24 -4 -20 4 -12C2 -4 -4 -2 -12 -8Z'],
  cale: ['M-8 -15C6 -22 24 -26 40 -22C52 -18 60 -8 60 2C60 9 54 11 50 7C50 15 43 19 37 15C35 22 27 24 22 20C12 22 2 20 -8 16Z', 'M50 7C46 3 42 1 38 0M37 15C33 11 30 9 26 8', 'M6 -16C10 -28 20 -36 28 -36C34 -35 34 -28 29 -25C24 -21 22 -14 22 -8Z'],
};
const laMain = (genre, a, dedans = '', mi = 0, k = .54) => { const [m, l, p] = MAINS[genre] || MAINS.repos; return `<g transform="rotate(${n(a)}) scale(${mi ? -k : k} ${k})">${P('pe g6-ct', m)}${P('lp', l)}${dedans}${P('pe g6-ct', p)}</g>`; };

const HAUT = {
  droit: 'M-25 10L-28 -44C-31 -86 -22 -108 -6 -112H9C25 -108 32 -88 30 -58L27 10Z',
  cintre: 'M-24 10L-20 -20C-27 -44 -30 -84 -20 -103C-16 -110 -11 -112 -6 -112H8C23 -108 31 -90 30 -68C29 -50 22 -36 21 -20L26 10Z',
  robe: 'M-40 70L-20 -18C-27 -44 -30 -84 -20 -103C-16 -110 -11 -112 -6 -112H8C23 -108 31 -90 30 -68C29 -50 22 -36 21 -18L42 70Q2 78 -40 70Z',
  veste: 'M-29 26L-28 -44C-31 -86 -22 -108 -6 -112H9C25 -108 32 -88 31 -58L32 26Q2 32 -29 26Z',
};
const DOS = 'M-44 84L-40 -60C-36 -100 -22 -112 -8 -113C-17 -94 -19 -66 -16 -40L-14 84Z';
let no = 0;
export function corps(q, { b = [0, -140], p = 0, f = [[18, 0], [-18, 0]], g = [-1, -1], t = [0, 0, 0], ep = 0, m = [{ w: [16, -138] }, { w: [30, -140] }], dos = '', devant = '', avant = '', ...o }) {
  const o1 = p * D, V = (x, y) => [b[0] + x * Math.cos(o1) - y * Math.sin(o1), b[1] + x * Math.sin(o1) + y * Math.cos(o1)], id = `g6c${++no}`, forme = HAUT[q.haut], robe = q.haut === 'robe';
  const bras = (k) => { const x = m[k]; if (!x) return ''; const S = V(k ? 5 : 0, -93 - ep), j = plie(S, x.w, 55, 45, x.s ?? 1), w = j.f, a = x.a ?? Math.atan2(w[1] - j.c[1], w[0] - j.c[0]) / D, bout = vers(j.c, w, .9), h = k ? 'hb' : 'ha', nu = q.manches === 'courtes', mil = vers(S, j.c, .62);
    const main = `<g transform="translate(${pt(w)})">${x.ob || ''}${laMain(x.g || 'repos', a, x.de || '', x.mi)}${x.sur || ''}</g>`;
    const manche = nu ? `${P('pe', cap(S, 11, j.c, 9))}${P('pe', cap(j.c, 9, w, 7))}${P(h, cap(S, 14, mil, 13))}${P('hc', bande(S, mil, .84, 1.12, 13.6, 13.4))}` : `${P(h, cap(S, 14, j.c, 11))}${P(h, cap(j.c, 11, bout, 9))}${q.raies ? P('n', raies(S, j.c, 14, 11, .1) + raies(j.c, bout, 11, 9, .06)) : ''}${P('hc', bande(j.c, w, .8, .97, 9.6, 9.8))}`;
    return `<g>${k ? '' : P('ob', cap(S, 14, j.c, 11), ' transform="translate(-4 5)"')}${nu ? manche + main : main + manche}</g>`; };
  const jambe = (k) => { const z = f[k], h = V(k ? -5 : 5, -2), r = (z[2] || 0) * D, ch = [z[0] + 14 * Math.sin(r), z[1] - 14 * Math.cos(r)], j = plie(h, ch, 69, 60, g[k]), c = k ? 'bb' : 'ba', nu = robe || q.jambes === 'nues';
    return `<g>${P(robe ? 'co' : 'pe', cap(j.c, 8, ch, 6))}<g transform="translate(${pt(z)}) rotate(${n(z[2] || 0)})">${P('so', 'M-12 -4C-14 -14 -12 -20 -8 -22C-2 -25 6 -24 9 -21C13 -15 20 -13 27 -11C33 -9 35 -6 35 -3Z')}${P('se', 'M-13 -4.500H35.500V0H-13Z')}${P('ls', 'M9 -17L14 -21M14 -14L19 -18')}</g>${robe ? P('co', cap(h, 14, j.c, 10)) + P('co', cap(j.c, 10, ch, 6)) : P(c, cap(h, 19, j.c, 13.5)) + P(c, cap(j.c, 13.5, vers(j.c, ch, .86), 10)) + P(k ? 'bb' : 'bo', bande(j.c, ch, .78, .98, 11, 11.4))}</g>`; };
  const hanche = robe ? '' : `<g transform="translate(${pt(b)}) rotate(${n(p * .5)})">${P('ba', 'M-24 -16H25C30 0 28 14 22 22C12 28 -10 28 -20 20C-28 10 -28 -4 -24 -16Z')}</g>`;
  const buste = `<g transform="translate(${pt(b)}) rotate(${p})">${dos}<g transform="translate(${n(6 + t[0])} ${n(-143 + t[1] - ep * .4)}) rotate(${n((t[2] || 0) - p * .7)} -6 34) scale(.42)">${tete(o.coif ? { ...q, coif: o.coif } : q, o)}</g>${P('ha', forme)}<clipPath id="${id}"><path d="${forme}"/></clipPath><g clip-path="url(#${id})">${q.raies ? P('n', Array.from({ length: 10 }, (_, i) => { const y = -100 + i * 11.8; return `M-40 ${n(y)}Q0 ${n(y + 6)} 40 ${n(y - 1)}v5.4Q0 ${n(y + 11.6)} -40 ${n(y + 5.4)}Z`; }).join('')) : ''}${q.dessous || ''}${P(q.raies ? 'ob' : 'hb', DOS)}</g>${q.dessus || ''}${devant}</g>`;
  return `${m[1]?.der ? '' : bras(1)}${jambe(1)}${m[0]?.der ? bras(0) : ''}${jambe(0)}${hanche}${buste}${m[1]?.der ? bras(1) : ''}${m[0]?.der ? '' : bras(0)}${avant}`;
}
export const cssCorps = `
${['pe', 'po', 'ch', 'ha', 'hb', 'ba', 'bb', 'so', 'co'].map((k) => `.g6-${k}{fill:var(--${k})}`).join('')}.g6-hc{fill:var(--hc,var(--hb))}.g6-bo{fill:var(--bo,var(--bb))}.g6-se{fill:var(--se,var(--papier))}
.g6-n{fill:var(--sol)}.g6-cr{fill:var(--cr)}.g6-dent,.g6-pa{fill:var(--papier)}.g6-la{fill:var(--m-sites)}.g6-ta{fill:var(--m-sites)}.g6-ca{fill:var(--champ)}.g6-cb{fill:var(--sol)}.g6-mo{fill:var(--ch)}.g6-jo{fill:var(--po);opacity:.5}.g6-go{fill:var(--b64)}.g6-ob{fill:var(--sol);opacity:.2}
.g6-l,.g6-s,.g6-lp,.g6-ls,.g6-ld,.g6-lu,.g6-ve,.g6-r,.g6-cbl,.g6-t{fill:none;stroke-linecap:round;stroke-linejoin:round}.g6-l{stroke:var(--sol);stroke-width:5}.g6-s{stroke:var(--sourcil,var(--sol));stroke-width:7}.g6-lp{stroke:var(--po);stroke-width:3.4}.g6-ct{stroke:var(--po);stroke-width:2.6;stroke-linejoin:round}.g6-ls{stroke:var(--papier);stroke-width:2.2}.g6-ld{stroke:var(--sol);stroke-width:2.6}.g6-lu,.g6-ve{stroke:var(--sol);stroke-width:4.6}.g6-ve{fill:var(--papier);fill-opacity:.35}.g6-r{stroke:var(--cr);stroke-width:4}.g6-cbl{stroke:var(--b64);stroke-width:4}.g6-t{stroke:var(--sol);stroke-opacity:.42;stroke-width:1.9}
`;
