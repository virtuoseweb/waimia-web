import { cap, raies, laMain, elle, simon } from './methode16-corps.mjs';
export const n = (x) => +(+x).toFixed(1); const D = Math.PI / 180, sin = (a) => Math.sin(a * D), cos = (a) => Math.cos(a * D); let no = 0;
const F = (c, d, x = '') => `<path class="ge-${c}"${x} d="${d}"/>`, L = (c, d, e, x = '') => `<path class="ge-t ge-t${c}" style="stroke-width:${e}"${x} d="${d}"/>`;
const Q = (a) => a.replace(/class="cu-([\w-]+)( [^"]*)?"/g, (_, c, s = '') => `class="${{ p: 'ge-k', o: 'ge-ko', h: 'ge-n', n: 'ge-n', r: 'ge-t ge-tb52', l: `ge-t ge-tn${s.includes('cu-s') ? ' ge-sou' : ''}` }[c]}"`);
const main = (genre, o) => laMain(genre, o).replace(/class="cu-([\w-]+)( [^"]*)?"/g, (_, c) => `class="${c === 'p' ? 'ge-k' : 'ge-t ge-tn ge-pli'}"`);
const QUI = { vous: { tete: elle, ba: 'p', bo: 'b90', ha: 'p', raye: 1, mot: 'VOUS', so: 'n' }, nous: { tete: () => simon, ba: 'n', bo: 'c3', ha: 'p', mot: 'NOUS', so: 'n', col: 1 } };

export const temoin = (l = 62, e = 13) => `<g class="ge-tem"><path class="ge-de" d="M${-l / 2} ${-e / 2}H${l / 2}V${e / 2}H${-l / 2}Z"/><path class="ge-p" d="M${-l / 2} ${-e / 2}h9v${e}h-9ZM${l / 2 - 9} ${-e / 2}h9v${e}h-9Z"/><path class="ge-t ge-tn" style="stroke-width:1.6" d="M${-l / 2} ${-e / 2}H${l / 2}V${e / 2}H${-l / 2}Z"/></g>`;

const HAUT = 'M-23 10L-27 -44C-30 -86 -22 -108 -6 -112H8C24 -108 29 -88 28 -60L26 -16L24 10Z', OMBRE = 'M-40 30L-29 -40C-32 -84 -22 -108 -6 -112C-15 -94 -17 -66 -13 -40L-10 30Z';
const dossard = (mot, mi) => `<g class="ge-dos"><path class="ge-p" d="M-31 -78L31 -80L32 -34L-30 -32Z"/><path class="ge-t ge-tn" style="stroke-width:2.6" d="M-31 -78L31 -80L32 -34L-30 -32Z"/><text class="ge-mot" x="0" y="-48.500"${mi ? ' transform="scale(-1 1)"' : ''} textLength="53" lengthAdjust="spacingAndGlyphs">${mot}</text></g>`;
const buste = (q, b, p, tour, air, mi, dos) => { const id = `ge-b${++no}`; let r = ''; for (let y = -98; y < 12; y += 12.5) r += `M-40 ${n(y)}Q0 ${n(y + 7)} 40 ${n(y - 1)}v5.800Q0 ${n(y + 12.8)} -40 ${n(y + 5.8)}Z`;
  return `<g transform="translate(${n(b[0])} ${n(b[1])}) rotate(${n(p)})"><g transform="translate(6 -139) rotate(${n(tour - p * .72)} -8 30) scale(.37)">${Q(q.tete(air))}</g>${F(q.ha, HAUT)}<clipPath id="${id}"><path d="${HAUT}"/></clipPath><g clip-path="url(#${id})">${q.raye ? F('n', r) : ''}${F('om', OMBRE)}</g>${q.col ? L('n', 'M-6 -111Q3 -98 10 -110', 1.8, ' opacity=".5"') : ''}${dos ? dossard(q.mot, mi) : ''}</g>`; };
const dossardSur = (q, b, p, mi) => `<g transform="translate(${n(b[0])} ${n(b[1])}) rotate(${n(p)})">${dossard(q.mot, mi)}</g>`;
const chausse = ([x, y, r = 0], c) => `<path class="ge-${c}" transform="translate(${n(x)} ${n(y)})${r ? ` rotate(${n(r)})` : ''}" d="M-10 -17H8L14 -11Q29 -10 31 -2V0H-11Q-13 -11 -10 -17Z"/>`;
const os = (h, [c, j]) => { const g = [h[0] + 68 * sin(c), h[1] + 68 * cos(c)]; return [g, [g[0] + 64 * sin(j), g[1] + 64 * cos(j)]]; };
const jambe = (q, h, [c, j, r = 0], fond) => { const [g, f] = os(h, [c, j]), a = fond ? q.bo : q.ba; return `${chausse([f[0] - 13 * sin(r), f[1] + 13 * cos(r), r], q.so)}${F(a, cap(h, 17.5, g, 12.5) + cap(g, 12.5, f, 9))}`; };
const bas = (h, [c, j, r = 0]) => { const [, f] = os(h, [c, j]), x = f[0] - 13 * sin(r), y = f[1] + 13 * cos(r); return Math.max(y, y + 31 * sin(r), y - 11 * sin(r)); };
const epaule = (b, p, dx) => [b[0] + dx * cos(p) + 92 * sin(p), b[1] + dx * sin(p) - 92 * cos(p)];
const bras = (q, S, [e, f, genre = 'poing', o = {}], fond) => { const c = [S[0] + 54 * sin(e), S[1] + 54 * cos(e)], w = [c[0] + 42 * sin(f), c[1] + 42 * cos(f)], o1 = cap(S, 13.5, c, 10.5), o2 = cap(c, 10.5, w, 8.6), a = o.a ?? 90 - f;
  return `<g transform="translate(${n(w[0])} ${n(w[1])})">${main(genre, { a, tenu: o.tenu || '', k: .54 })}</g>${F(fond ? 'b90' : q.ha, o1 + o2)}${q.raye ? F('n', raies(S, c, 13.5, 10.5, { de: 2, pas: 12, ep: 5.4 }) + raies(c, w, 10.5, 8.6, { de: 3, pas: 12, ep: 5.4 })) : ''}${F('om', fond ? o1 + o2 : cap([S[0] - 5, S[1] + 5], 8, [c[0] - 4, c[1] + 4], 6))}`; };
const vise = (S, [x, y], pli = 1) => { const dx = x - S[0], dy = y - S[1], d = Math.min(95.4, Math.hypot(dx, dy)), k = Math.atan2(dx, dy) / D, a = Math.acos((2916 + d * d - 1764) / (108 * d)) / D, b = Math.acos((1764 + d * d - 2916) / (84 * d)) / D; return [k - pli * a, k + pli * b]; };
export const enMain = (svg, { x = 30, y = 4, r = 0, k = 1 } = {}) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${n(k / .54 * 100) / 100})">${svg}</g>`;

export const pose = (qui, { p = 0, tour = 0, air, av = [6, -2], ar = [-7, -12], ma = [4, 12, 'repos'], mr = [-2, 8, 'repos'], vol = 0, mi = 0, dos = 1, dr = 0, sur = 0, dessus = '', dessous = '' } = {}) => { const q = QUI[qui], h = -Math.max(bas([0, 0], av), bas([0, 0], ar)) - vol, b = [0, h], G = { av: os([3, h], av), ar: os([-3, h], ar), h };
  const br = (m, dx, fond) => { if (!m) return ''; const S = epaule(b, p, dx); return bras(q, S, m.but ? [...vise(S, m.but(G), m.pli), m.main || 'poing', m.o || {}] : m, fond); }, devant = br(ma, 0, 0);
  return `${dessous}${br(mr, 5, 1)}${jambe(q, [-3, h], ar, 1)}${dr ? devant : ''}${jambe(q, [3, h], av, 0)}${buste(q, b, p, tour, air, mi, dos && !sur)}${dessus}${dr ? '' : devant}${sur ? dossardSur(q, b, p, mi) : ''}`; };

const PAS = [[32, 8, -8], [10, -8, 0], [-12, -26, 14], [-28, -42, 40], [-18, -84, 62], [14, -90, 56], [46, -40, 14], [50, 6, -10]], SAUT = [0, -3, 0, 7, 9, 5, 1, 2], BR = [-44, -20, 10, 34, 40, 18, -18, -42];
export const court = (qui, { tem = 0, mi = 0, p = 11, air } = {}) => PAS.map((x, k) => { const e = BR[k], g = BR[(k + 4) % 8]; return `<g class="ge-f ge-f${k}">${pose(qui, { p, air, mi, sur: 1, av: x, ar: PAS[(k + 4) % 8], vol: Math.max(0, SAUT[k]), ma: [e, e + 92, tem ? 'tient' : 'poing', tem ? { tenu: enMain(temoin(), { x: 28, y: 2, r: 62 }) } : {}], mr: [g, g + 92, 'poing'] })}</g>`; }).join('');

const TEM = (r = 0, x = 30) => ({ tenu: enMain(temoin(), { x, y: 3, r }) });
const DOS = [-24, -12, 'repos'], HANCHE = [-48, 40, 'poing', { a: 60 }];
export const drapeau = () => `<g class="ge-dra"><path class="ge-t ge-tn" style="stroke-width:5" d="M0 14V-96"/><path class="ge-p" d="M3 -96H66L54 -76L66 -56H3Z"/><path class="ge-t ge-tn" style="stroke-width:2.200" d="M3 -96H66L54 -76L66 -56H3Z"/></g>`;
export const boitier = () => `<g class="ge-boi"><path class="ge-n" d="M-22 -20H12Q26 -20 26 -6V20H-22Z"/><circle class="ge-de" cx="2" cy="0" r="9"/></g>`;
export const chrono = () => `<g class="ge-chr"><path class="ge-n" d="M-5 -30h10v10h-10Z"/><circle class="ge-n" r="21"/><circle class="ge-p" r="15.500"/><path class="ge-t ge-tn" style="stroke-width:3" d="M0 0L7 -9"/></g>`;
export const POSES = {
  tend: (o) => ({ p: 13, av: [34, 6, -6], ar: [-30, -52, 34], ma: [80, 88, 'tient', TEM(0, 46)], mr: [-34, 40, 'poing'], ...o }),
  donne: (o) => ({ p: 13, av: [34, 6, -6], ar: [-30, -52, 34], ma: [80, 88, 'ouverte'], mr: [-34, 40, 'poing'], ...o }),
  prend: (o) => ({ sur: 1, p: 16, av: [40, 4, -4], ar: [-24, -50, 32], ma: [-74, -82, 'ouverte', { a: 176 }], mr: [38, 112, 'poing'], ...o }),
  part: (o) => ({ sur: 1, p: 16, av: [40, 4, -4], ar: [-24, -50, 32], ma: [-62, -70, 'tient', { a: 164, ...TEM(0, 40) }], mr: [38, 112, 'poing'], ...o }),
  attend: (o) => ({ p: 0, av: [10, 3], ar: [-10, -13], ma: DOS, mr: null, dr: 1, ...o }),
  tient: (o) => ({ p: 0, av: [10, 3], ar: [-10, -13], ma: DOS, mr: [30, 78, 'tient', TEM(58, 28)], dr: 1, ...o }),
  leve: (o) => ({ p: -3, av: [8, 1], ar: [-8, -12], ma: DOS, mr: [166, 176, 'ouverte', { a: -86 }], tour: -6, dr: 1, ...o }),
  stoppe: (o) => ({ sur: 1, p: -11, tour: -4, av: [34, 20, -18], ar: [-4, -16, 0], ma: [-62, -28, 'tient', TEM(74, 30)], mr: [66, 84, 'ouverte', { a: -70 }], ...o }),
  accord: (o) => ({ p: -2, av: [8, 1], ar: [-10, -13], ma: DOS, mr: [150, 168, 'tient', { a: -80, tenu: enMain(drapeau(), { x: 30, y: 4, r: 80 }) }], dr: 1, ...o }),
  barre: (o) => ({ p: 2, av: [8, 1], ar: [-10, -13], ma: DOS, mr: [80, 90, 'tient', { a: 0, tenu: enMain(drapeau(), { x: 34, y: 4, r: 0 }) }], dr: 1, ...o }),
  compte: (o) => ({ p: 4, av: [9, 2], ar: [-10, -13], tour: 14, ma: DOS, mr: [30, 112, 'tient', { a: -22, tenu: enMain(chrono(), { x: 52, y: -4, r: 22 }) }], dr: 1, ...o }),
  souffle: (o) => ({ dr: 1, p: 58, tour: 16, av: [46, -10, 0], ar: [20, -34, 0], ma: { but: (g) => [g.av[0][0] + 4, g.av[0][1] - 14], pli: 1, main: 'repos', o: { a: 66 } }, mr: { but: (g) => [g.ar[0][0] + 10, g.ar[0][1] - 14], pli: 1, main: 'repos', o: { a: 66 } }, ...o }),
  gagne: (o) => ({ p: -4, av: [12, 3], ar: [-12, -15], ma: HANCHE, mr: [158, 170, 'tient', { a: -84, ...TEM(86, 30) }], tour: -8, dr: 1, ...o }),
  regarde: (o) => ({ p: -2, av: [9, 2], ar: [-9, -12], ma: HANCHE, mr: null, tour: -10, dr: 1, ...o }),
  main: (o) => ({ sur: 1, p: 16, av: [40, 4, -4], ar: [-24, -50, 32], ma: [-74, -82, 'ouverte', { a: 176 }], mr: [38, 112, 'poing'], ...o }),
  assis: (o) => ({ dr: 1, p: 14, tour: 6, av: [86, 6, 0], ar: [80, -10, 0], ma: { but: (g) => [g.av[0][0] - 12, g.av[0][1] - 20], pli: 1, main: 'repos', o: { a: 14 } }, mr: { but: (g) => [g.av[0][0] + 6, g.av[0][1] - 22], pli: 1, main: 'repos', o: { a: 14 } }, ...o }),
  moi: (o) => ({ dr: 1, p: 6, tour: -4, av: [86, 6, 0], ar: [80, -10, 0], ma: { but: (g) => [g.av[0][0] - 12, g.av[0][1] - 20], pli: 1, main: 'repos', o: { a: 14 } }, mr: [164, 178, 'ouverte', { a: -88 }], ...o }),
  metre: (o) => ({ sur: 1, p: 40, tour: 0, av: [98, -14, 0], ar: [52, -72, 50], ma: { but: (g) => [g.av[1][0] + 44, -34], pli: 1, main: 'tient', o: { a: 40, tenu: enMain(boitier(), { x: 34, y: 14, r: -40 }) } }, mr: { but: (g) => [g.av[0][0] - 4, g.av[0][1] - 18], pli: 1, main: 'repos', o: { a: 30 } }, ...o }),
  elan: (o) => ({ dr: 1, p: 10, av: [50, -30, 6], ar: [-28, -44, 40], ma: [-46, 44, 'poing'], mr: [44, 128, 'poing'], ...o }),
  cloche: (o) => ({ dr: 1, p: 6, av: [74, -14, 4], ar: [-12, -92, 60], ma: [-50, 30, 'poing'], mr: [70, 150, 'poing'], ...o }),
  foulee: (o) => ({ dr: 1, p: 8, av: [82, 30, -20], ar: [-52, -92, 70], ma: [-58, 10, 'poing'], mr: [84, 130, 'poing'], ...o }),
  saut: (o) => ({ p: 26, av: [92, 58, -28], ar: [78, 44, -24], ma: [104, 96, 'ouverte'], mr: [118, 108, 'ouverte'], ...o }),
  receptionne: (o) => ({ p: 44, tour: -6, av: [96, -18, 0], ar: [80, -34, 0], ma: [66, 84, 'ouverte'], mr: [80, 96, 'ouverte'], ...o }),
};
export const gens = (qui, nom, o = {}) => pose(qui, POSES[nom](o));

const mix = (a, k, b) => `color-mix(in oklab,var(--${a}) ${k}%,var(--${b}))`;
const PAP = { p: 'var(--papier)', n: 'var(--nuit)', c3: 'var(--c3)', b52: 'var(--b52)', b76: 'var(--b76)', b90: 'var(--b90)', de: 'var(--lum)', k: mix('m-sites', 34, 'papier'), ko: mix('m-sites', 62, 'papier') };
export const cssGens = `${Object.entries(PAP).map(([k, v]) => `.ge-${k}{fill:${v}}`).join('')}.ge-om{fill:var(--nuit);fill-opacity:.15}.ge-t{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-width:4}${['p', 'n', 'b52', 'b76'].map((k) => `.ge-t${k}{stroke:${PAP[k]}}`).join('')}.ge-sou{stroke-width:6}.ge-pli{stroke-width:2.4;stroke-opacity:.45}.ge-mot{font-family:var(--titre);font-weight:800;font-size:21px;text-anchor:middle;fill:var(--nuit)}.ge-f{visibility:hidden}.ge-f0{visibility:visible}
`;
