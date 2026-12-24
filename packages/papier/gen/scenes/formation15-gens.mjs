import { cap, plie, raies, laMain, tete as laTete, simon } from './formation15-corps.mjs';
import { garde } from '../../kit-v15/compteurs.mjs';
export const n = (x) => +(+x).toFixed(1); const D = Math.PI / 180; let no = 0; garde(() => no, (v) => { no = v; });
export const F = (c, d, x = '') => `<path class="ve-${c}"${x} d="${d}"/>`;
export const T = (c, d, e, x = '') => `<path class="ve-t ve-t${c}" style="stroke-width:${e}"${x} d="${d}"/>`;
const rond = (c, x, y, r) => `<circle class="ve-${c}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
const Q = (a, k) => a.replace(/class="cu-([\w-]+)( [^"]*)?"/g, (_, c, s = '') => `class="${k(c, s)}"`);
const joint = (a, b, l1, l2, s, quoi) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d > l1 + l2 - .3) throw new Error(`${quoi} trop court : ${n(d)} pour ${l1 + l2}`); return plie(a, b, l1, l2, s); };

export const GENS = {
  elle: { coif: 'chignon', pe: 'k1', po: 'k1o', ch: 'n', ha: 'p', raye: 1, ba: 'g1', bo: 'g2', so: 'n' },
  lui: { simon: 1, pe: 'k1', po: 'k1o', ch: 'n', ha: 'p', ba: 'ch', bo: 'c1', so: 'n', col: 1 },
  compta: { coif: 'gris', pe: 'k1', po: 'k1o', ch: 'b76', ha: 'b52', ba: 'n', bo: 'a', so: 'p', casque: 1, genou: 1 },
  dev: { coif: 'frise', pe: 'k3', po: 'k3o', ch: 'a', ha: 'vi', ba: 'n', bo: 'a', so: 'p', sac: 1 },
  chef: { coif: 'degarni', pe: 'k2', po: 'k2o', ch: 'b45', moustache: 1, ha: 'b76', ba: 'c1', bo: 'n', so: 'n', col: 1 },
};
const peint = (q) => (c, s) => ({ p: `ve-${q.pe}`, o: `ve-${q.po}`, h: `ve-${q.ch}`, n: 've-n', r: 've-t ve-tb52 ve-fin', verre: 've-t ve-tn', l: `ve-t ve-tn${s.includes('cu-s') ? ' ve-sou' : ''}` }[c]);
const CASQUE = `${F('p', 'M-74 -30C-82 -84 -40 -112 6 -106C40 -100 56 -74 54 -50C20 -58 -30 -52 -74 -30Z')}${F('b76', 'M-74 -30C-79 -62 -68 -86 -50 -98C-52 -78 -56 -58 -52 -40Z')}${T('n', 'M-44 -62Q-10 -82 34 -76M-34 -44Q0 -62 50 -58', 5)}${T('n', 'M-30 -30L-14 44M-14 44Q4 58 24 60', 4)}`;
export const teteDe = (q, air = 'calme') => Q(q.simon ? simon : laTete({ coif: q.coif, air, moustache: q.moustache }), peint(q)) + (q.casque ? CASQUE : '');
export const mainDe = (q, genre, o = {}) => Q(laMain(genre, o), (c, s) => (c === 'p' ? `ve-${q.pe}` : 've-t ve-tn ve-pli'));

const HAUT = 'M-23 10L-27 -44C-30 -86 -22 -108 -6 -112H8C24 -108 29 -88 28 -60L26 -16L24 10Z', OMBRE = 'M-40 30L-29 -40C-32 -84 -22 -108 -6 -112C-15 -94 -17 -66 -13 -40L-10 30Z';
const buste = (q, b, p, tour = 0, air) => { const id = `ve-b${++no}`; let r = ''; for (let y = -98; y < 12; y += 12.5) r += `M-40 ${n(y)}Q0 ${n(y + 7)} 40 ${n(y - 1)}v5.800Q0 ${n(y + 12.8)} -40 ${n(y + 5.8)}Z`;
  return `<g transform="translate(${n(b[0])} ${n(b[1])}) rotate(${n(p)})">${q.sac ? `${F('c3', 'M-62 -92C-66 -104 -56 -110 -46 -108L-24 -104V-22L-50 -20C-60 -20 -64 -28 -63 -38Z')}${F('b52', 'M-60 -56L-26 -58V-24L-50 -22C-58 -22 -62 -28 -61 -36Z')}` : ''}<g transform="translate(6 -139) rotate(${n(tour - p * .72)} -8 30) scale(.37)">${teteDe(q, air)}</g>${F(q.ha, HAUT)}<clipPath id="${id}"><path d="${HAUT}"/></clipPath><g clip-path="url(#${id})">${q.raye ? F('n', r) : ''}${F('om', OMBRE)}</g>${q.col ? T('n', 'M-6 -111Q3 -98 10 -110M4 -100L10 8', 1.8, ' opacity=".5"') : ''}${q.sac ? T('c3', 'M-14 -106C-2 -92 0 -60 -18 -34', 6) : ''}</g>`; };
const chausse = ([x, y, r = 0], c) => `<path class="ve-${c}" transform="translate(${n(x)} ${n(y)})${r ? ` rotate(${n(r)})` : ''}" d="M-10 -17H8L14 -11Q29 -10 31 -2V0H-11Q-13 -11 -10 -17Z"/>`;
const jambe = (q, h, f, cote, fond) => { const r = (f[2] || 0) * D, ch = [f[0] + 13 * Math.sin(r), f[1] - 13 * Math.cos(r)], k = joint(h, ch, 68, 64, cote, 'jambe'), c = fond ? q.bo : q.ba; return `${chausse(f, q.so === 'p' && fond ? 'b90' : q.so)}${F(c, cap(h, 17.5, k.c, 12.5) + cap(k.c, 12.5, k.f, 9))}${q.genou && !fond ? `<g transform="translate(${n(k.c[0])} ${n(k.c[1])}) rotate(${n(Math.atan2(k.f[1] - h[1], k.f[0] - h[0]) / D - 90)})">${F('b76', 'M0 -16C12 -16 17 -8 17 2C17 12 11 19 2 19Z')}</g>` : ''}`; };
const epaule = (b, p, dx) => [b[0] + dx * Math.cos(p * D) + 92 * Math.sin(p * D), b[1] + dx * Math.sin(p * D) - 92 * Math.cos(p * D)];
const bras = (q, S, m, { cote = 1, genre = 'poing', a = null, fond = 0, tenu = '', k = .54 } = {}) => { const j = joint(S, m, 54, 50, cote, 'bras'), w = [j.c[0] + (j.f[0] - j.c[0]) * .84, j.c[1] + (j.f[1] - j.c[1]) * .84], o1 = cap(S, 13.5, j.c, 10.5), o2 = cap(j.c, 10.5, w, 8.6), an = a ?? Math.atan2(j.f[1] - j.c[1], j.f[0] - j.c[0]) / D;
  return `<g transform="translate(${n(w[0])} ${n(w[1])})">${mainDe(q, genre, { a: an, tenu, k })}</g>${F(fond && q.ha === 'p' ? 'b90' : q.ha, o1 + o2)}${q.raye ? F('n', raies(S, j.c, 13.5, 10.5, { de: 2, pas: 12, ep: 5.4 }) + raies(j.c, w, 10.5, 8.6, { de: 3, pas: 12, ep: 5.4 })) : ''}${fond ? F('om', o1 + o2) : F('om', cap([S[0] - 5, S[1] + 5], 8, [j.c[0] - 4, j.c[1] + 4], 6))}`; };

export const V = { A: [-90, -60], V: [102, -60], P: [-14, -47], S: [-46, -143], G: [38, -188], R: 60, m: 26 };
const rayons = (x, y, r, k) => { let d = ''; for (let i = 0; i < k; i++) { const a = i / k * Math.PI; d += `M${n(x - r * Math.cos(a))} ${n(y - r * Math.sin(a))}L${n(x + r * Math.cos(a))} ${n(y + r * Math.sin(a))}`; } return d; };
export const roue = (x, y, r, { k = 6, clair = 'p', ep = r * .13 } = {}) => `<circle class="ve-t ve-tn" style="stroke-width:${n(ep)}" cx="${x}" cy="${y}" r="${n(r - ep / 2)}"/><g class="ve-ro">${T(clair, rayons(x, y, r - ep * 1.2, k), n(r * .035))}<circle class="ve-t ve-t${clair}" style="stroke-width:${n(r * .05)}" cx="${x}" cy="${y}" r="${n(r - ep * 1.35)}"/><path class="ve-b76" transform="rotate(-52 ${x} ${y})" d="M${n(x + r * .6)} ${n(y - r * .045)}h${n(r * .17)}v${n(r * .09)}h${n(-r * .17)}Z"/></g>${rond('n', x, y, r * .1)}`;
export const petiteRoue = (x, y, r = 22, bequille = 1) => `${bequille ? T('n', `M-90 -60L${n((x - 90) / 2 - 4)} ${n(y - 34)}L${x} ${y}`, 6) : ''}<circle class="ve-n" cx="${x}" cy="${y}" r="${r}"/><circle class="ve-de" cx="${x}" cy="${y}" r="${n(r * .7)}"/><circle class="ve-n" cx="${x}" cy="${y}" r="${n(r * .22)}"/>`;
const CADRES = {
  ecole: (c) => T(c, 'M68 -138C54 -84 18 -52 -14 -47', 9) + T(c, 'M62 -158C46 -112 4 -92 -30 -92', 7) + T(c, 'M-14 -47L-43 -138', 9) + T(c, 'M-14 -47L-90 -60M-34 -112L-90 -60', 5.5),
  droit: (c) => T(c, 'M66 -136L-14 -47', 9) + T(c, 'M60 -154L-40 -128', 8) + T(c, 'M-14 -47L-43 -138', 9) + T(c, 'M-14 -47L-90 -60M-40 -128L-90 -60', 5.5),
};
export const velo = ({ cadre = 'ecole', c = 'b45', petites = 0, porte = '', plaque = 0, garde = 1 } = {}) => {
  const dos = `${petites ? petiteRoue(-58, -25, 19) : ''}`, roues = roue(...V.A, V.R) + roue(...V.V, V.R);
  const corps = `${CADRES[cadre](c)}${T(c, 'M58 -170L72 -128', 10)}${T(c, 'M72 -130C80 -104 88 -84 102 -60', 7)}${garde ? T('b90', 'M-146 -84A61 61 0 0 1 -44 -106M60 -116A66 66 0 0 1 158 -96', 5) : ''}${T('n', 'M56 -170L52 -190C50 -200 38 -198 26 -190', 6)}${T('n', 'M34 -195L22 -188', 10)}${F('n', 'M-72 -146C-60 -154 -40 -150 -18 -145C-22 -138 -40 -138 -50 -134C-60 -132 -72 -136 -72 -146Z')}${T('n', 'M-44 -140L-42 -132', 6)}`;
  const devant = `${petites ? petiteRoue(-104, -22, 22) : ''}`;
  return { dos, roues, corps, devant, porte, plaque: plaque ? `${T('n', 'M54 -178L76 -172', 5)}<g transform="translate(74 -172) rotate(-5)">${F('n', 'M-2 -24H42V22H-2Z')}${F('p', 'M2 -20H38V18H2Z')}${plaque > 1 ? T('b52', `M8 -11H32${plaque > 2 ? 'M8 -1H32' : ''}${plaque > 3 ? 'M8 9H26' : ''}`, 4) : ''}</g>` : '' };
};
const pedale = (t) => [V.P[0] + V.m * Math.cos(t * D), V.P[1] + V.m * Math.sin(t * D)], pied = ([x, y], t) => { const r = 6 + 12 * Math.sin((t - 50) * D); return [x - 14 * Math.cos(r * D), y - 3 - 14 * Math.sin(r * D), r]; };
const manivelle = (t, fond) => { const [x, y] = pedale(t); return `${T(fond ? 'c1' : 'n', `M${V.P[0]} ${V.P[1]}L${n(x)} ${n(y)}`, 5)}${T('n', `M${n(x - 9)} ${n(y)}H${n(x + 9)}`, 5)}`; };
export const IMAGES = 8;
const tours = (q, h, fond, depart, anime) => [...Array(anime ? IMAGES : 1)].map((_, k) => { const t = depart + k * 360 / IMAGES + (fond ? 180 : 0); return `<g class="ve-f ve-f${k}">${manivelle(t, fond)}${jambe(q, h, pied(pedale(t), t), -1, fond)}</g>`; }).join('');
export const cycliste = (q, { velo: vo = {}, p = 15, tour = 0, air = 'calme', t = 30, anime = 1, main = null, main2 = null, cl = '', dessus = '' } = {}) => {
  const b = [-43, -154], v = velo(vo), S = epaule(b, p, 0), S2 = epaule(b, p, 6), G = main?.m || [30, -187], G2 = main2?.m || [36, -190];
  return `<g class="ve-cy ${cl}">${bras(q, S2, G2, { fond: 1, genre: main2?.genre || 'poing', a: main2?.a ?? 18, cote: main2?.cote ?? 1 })}${v.dos}${tours(q, [b[0] + 4, b[1] - 1], 1, t, anime)}${v.roues}${v.porte}${v.corps}${rond('n', ...V.P, 11)}${rond('b76', ...V.P, 5)}${tours(q, b, 0, t, anime)}${v.devant}${buste(q, b, p, tour, air)}${dessus}${v.plaque}${bras(q, S, G, { genre: main?.genre || 'poing', a: main?.a ?? 18, cote: main?.cote ?? 1 })}</g>`; };
export const veloSeul = (o = {}) => { const v = velo(o); return `<g class="ve-cy">${v.dos}${manivelle(200, 1)}${v.roues}${v.porte}${v.corps}${rond('n', ...V.P, 11)}${rond('b76', ...V.P, 5)}${manivelle(20)}${v.devant}${v.plaque}</g>`; };

export const marcheJambes = (q, b, { av = 38, pas = 19.5 } = {}) => [...Array(8)].map((_, k) => { const pi = (j) => { j %= 8; const x = b[0] + av; return j < 4 ? [x - j * pas, 0, j > 2 ? 12 : 0] : [[x - 3.7 * pas, -10, 30], [x - 2.5 * pas, -20, 26], [x - 1.1 * pas, -17, 8], [x - .2 * pas, -6, -8]][j - 4]; }; return `<g class="ve-f ve-f${k}">${jambe(q, [b[0] - 3, b[1]], pi(k + 4), -1, 1)}${jambe(q, [b[0] + 3, b[1]], pi(k), -1, 0)}</g>`; }).join('');

export const debout = (q, { b = [0, -140], p = 0, tour = 0, air = 'calme', pa = [20, 0], pr = [-18, 0], ga = -1, gr = -1, ma = { m: [20, -140], genre: 'repos' }, mr = { m: [-4, -142], genre: 'repos' }, dessus = '', jambes = 1, devant = 1 } = {}) => `<g class="ve-pi">${mr ? bras(q, epaule(b, p, 5), mr.m, { fond: 1, ...mr }) : ''}${jambes === 'marche' ? marcheJambes(q, b) : jambes ? jambe(q, [b[0] - 3, b[1]], pr, gr, 1) + jambe(q, [b[0] + 3, b[1]], pa, ga, 0) : ''}${buste(q, b, p, tour, air)}${dessus}${ma && devant ? bras(q, epaule(b, p, 0), ma.m, ma) : ''}</g>`;
export const brasDevant = (q, b, p, ma) => `<g class="ve-pi">${bras(q, epaule(b, p, 0), ma.m, ma)}</g>`;
const PAS = [[32, 8, -8], [10, -8, 0], [-12, -26, 14], [-28, -42, 40], [-18, -84, 62], [14, -90, 56], [46, -40, 14], [50, 6, -10]], SAUT = [-2, -6, -2, 6, 7, 3, 0, 1];
const jambeA = (q, h, [c, j, r], fond) => { const g = [h[0] + 68 * Math.sin(c * D), h[1] + 68 * Math.cos(c * D)], f = [g[0] + 64 * Math.sin(j * D), g[1] + 64 * Math.cos(j * D)], a = fond ? q.bo : q.ba; return `${chausse([f[0] - 13 * Math.sin(r * D), f[1] + 13 * Math.cos(r * D), r], q.so)}${F(a, cap(h, 17.5, g, 12.5) + cap(g, 12.5, f, 9))}`; };
export const court = (q, { p = 14, tour = 0, air = 'leve', ma, mr, amp = 1, devant = 1 } = {}) => { const b = [0, -142]; return `<g class="ve-pi">${mr ? bras(q, epaule(b, p, 5), mr.m, { fond: 1, ...mr }) : ''}${PAS.map((x, k) => { const y = PAS[(k + 4) % 8], z = (v) => [v[0] * amp, v[1] * amp, v[2] * amp], s = SAUT[k] * amp; return `<g class="ve-f ve-f${k}">${jambeA(q, [b[0] - 3, b[1] - s + 2], z(y), 1)}${jambeA(q, [b[0] + 3, b[1] - s + 2], z(x), 0)}</g>`; }).join('')}${buste(q, b, p, tour, air)}${devant ? bras(q, epaule(b, p, 0), ma.m, ma) : ''}</g>`; };

const mix = (a, k, b) => `color-mix(in oklab,var(--${a}) ${k}%,var(--${b}))`;
export const PAPIERS = { p: 'var(--papier)', n: 'var(--nuit)', a: 'var(--sol)', c1: 'var(--c1)', ch: 'var(--champ)', c3: 'var(--c3)', b45: 'var(--b45)', b52: 'var(--b52)', b64: 'var(--b64)', b76: 'var(--b76)', b90: 'var(--b90)', g1: 'var(--m-conseil)', g2: 'var(--s-conseil)', mi: 'var(--mi)', lo: 'var(--loin)', so: 'var(--sol-s)', fo: 'var(--fond)', h1: 'var(--h1)', h2: 'var(--h2)', h3: 'var(--h3)', de: 'var(--detail)', vi: 'var(--m-agents)', vi2: 'var(--s-agents)', k1: mix('m-sites', 34, 'papier'), k1o: mix('m-sites', 62, 'papier'), k2: mix('m-sites', 55, 'm-apps'), k2o: mix('s-sites', 26, 'm-sites'), k3: mix('s-apps', 66, 'm-sites'), k3o: mix('s-apps', 92, 's-sites') };
export const cssPapiers = `${Object.entries(PAPIERS).map(([k, v]) => `.ve-${k}{fill:${v}}`).join('')}.ve-om{fill:var(--nuit);fill-opacity:.15}.ve-t{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-width:4}${['p', 'n', 'c1', 'c3', 'b45', 'b52', 'b76', 'b90', 'g1', 'mi', 'so', 'vi'].map((k) => `.ve-t${k}{stroke:${PAPIERS[k]}}`).join('')}.ve-sou{stroke-width:6}.ve-cil{stroke-width:5}.ve-pli{stroke-width:2.4;stroke-opacity:.45}.ve-fin{stroke-width:4}
.ve-f{visibility:hidden}.ve-f0{visibility:visible}.ve-ro{transform-box:fill-box;transform-origin:50% 50%}
`;
