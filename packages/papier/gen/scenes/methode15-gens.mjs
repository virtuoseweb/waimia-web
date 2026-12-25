const n = (x) => +(+x).toFixed(1), R = Math.PI / 180;
const cap = ([x1, y1], a, [x2, y2], b) => { const d = Math.hypot(x2 - x1, y2 - y1) || .01, t = Math.atan2(y2 - y1, x2 - x1), k = Math.acos(Math.max(-1, Math.min(1, (a - b) / d))), p = (x, y, r, q) => `${n(x + r * Math.cos(q))} ${n(y + r * Math.sin(q))}`; return `M${p(x1, y1, a, t - k)}L${p(x2, y2, b, t - k)}A${b} ${b} 0 ${k > Math.PI / 2 ? 1 : 0} 1 ${p(x2, y2, b, t + k)}L${p(x1, y1, a, t + k)}A${a} ${a} 0 ${k > Math.PI / 2 ? 0 : 1} 1 ${p(x1, y1, a, t - k)}Z`; };
const bout = ([x, y], a, l) => [x + l * Math.sin(a * R), y + l * Math.cos(a * R)];
const pose = (pts, [x, y], a) => pts.map(([c, ...q]) => { let s = c; for (let i = 0; i < q.length; i += 2) s += `${n(x + q[i] * Math.cos(a * R) - q[i + 1] * Math.sin(a * R))} ${n(y + q[i] * Math.sin(a * R) + q[i + 1] * Math.cos(a * R))} `; return s; }).join('') + 'Z';
const rond = (x, y, r) => `M${n(x - r)} ${n(y)}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0Z`;
const PIED = [['M', 3, -2.400], ['C', 4.200, -.8, 5.600, .4, 8.600, 1.200], ['C', 11.400, 2, 11.400, 4.400, 9.600, 4.600], ['L', -4.400, 4.600], ['C', -5.200, 4.200, -5.400, 1.600, -4.200, -1]];
const TETE = {
  e: [['M', -3.4, 1], ['C', -3.6, -3, -4.4, -4.6, -5.6, -6.6], ['C', -7.8, -10.600, -6.6, -16.600, -1.4, -18.200], ['C', 3.4, -19.600, 7.4, -17, 7.6, -12.800], ['C', 7.6, -11.800, 7.6, -11.200, 8, -10.400], ['L', 9.700, -7.900], ['C', 10, -7.200, 9.500, -6.900, 8.600, -6.800], ['C', 8.800, -5.800, 8.900, -5, 8.500, -4], ['C', 8, -2.400, 6, -2.200, 3.800, -2.500], ['L', 3.900, 1]],
  l: [['M', -4, 1], ['C', -4, -3, -4.800, -4.800, -5.800, -7], ['C', -7.600, -11.200, -6.600, -16.800, -1.600, -18.400], ['C', 1, -19.400, 4.600, -20.200, 7.200, -18], ['C', 8.800, -16.600, 8.200, -14.600, 8, -13], ['C', 8, -12, 8.100, -11.400, 8.500, -10.500], ['L', 10.300, -7.800], ['C', 10.600, -7.100, 10, -6.800, 9.100, -6.700], ['C', 9.400, -5.600, 9.600, -4.600, 9.100, -3.400], ['C', 8.500, -1.900, 6.400, -1.700, 4.300, -2.100], ['L', 4.400, 1]],
};
const L = { cu: 24.500, ja: 23.500, br: 15.500, av: 13.500, hanche: 52 };
const M = { e: [6.400, 4.400, 2.600, 3, 2.500, 1.700, 7.200, 5.400, 7], l: [6.200, 4.700, 2.900, 3.600, 3, 2, 8.300, 6.800, 6.700] };
export const silhouette = (q, { p = 0, y = 0, a = [0, 0, 0], b = [0, 0, 0], m = [0, 0], w = [0, 0], t = 0, tient = '', bras = 1 } = {}) => {
  const k = M[q], H = [0, -(L.hanche + y)], ep = [H[0] + 29.500 * Math.sin(p * R), H[1] - 29.500 * Math.cos(p * R)], cou = [H[0] + 33.500 * Math.sin(p * R) + 1.200, H[1] - 33.500 * Math.cos(p * R)];
  const jambe = ([c, j, f = 0]) => { const g = bout(H, c, L.cu), ch = bout(g, j, L.ja); return cap(H, k[0], g, k[1]) + cap(g, k[1], ch, k[2]) + pose(PIED, ch, f); };
  const main = ([u, v]) => { const c = bout(ep, u, L.br), h = bout(c, v, L.av); return { h, v, d: cap(ep, k[3], c, k[4]) + cap(c, k[4], h, k[5]) + cap(h, 2.300, bout(h, v, 3.400), 1.700) }; };
  const A = main(m), B = main(w), o = p * R, V = (x, z) => `${n(H[0] + x * Math.cos(o) - z * Math.sin(o))} ${n(H[1] + x * Math.sin(o) + z * Math.cos(o))}`;
  const buste = `M${V(-k[8], 1)}C${V(-k[8] - .6, -8)} ${V(-k[7], -11)} ${V(-k[7], -15)}C${V(-k[7] - .4, -21)} ${V(-k[6], -26)} ${V(-3.800, -33)}L${V(3.600, -33)}C${V(k[6], -28)} ${V(k[6] + .3, -21)} ${V(k[7], -14)}C${V(k[7] - .4, -9)} ${V(k[8], -5)} ${V(k[8] - .3, 1)}Z`;
  const tete = pose(TETE[q], cou, p * .45 + t) + (q === 'e' ? (() => { const g = (p * .45 + t) * R, x = -8.200, z = -14.500; return rond(cou[0] + x * Math.cos(g) - z * Math.sin(g), cou[1] + x * Math.sin(g) + z * Math.cos(g), 3.900); })() : '');
  return { d: tete + buste + jambe(b) + jambe(a) + (bras ? B.d : '') + A.d, m: A.h, w: B.h, mv: A.v, wv: B.v, ep, cou, H };
};
const tige = ([x, y], g, av, ar, r) => cap([x - ar * Math.sin(g * R), y + ar * Math.cos(g * R)], r, [x + av * Math.sin(g * R), y - av * Math.cos(g * R)], r);
export const temoinOmbre = (h, g = 90) => tige(h, g, 11, 4, 1.600);
const drapeau = ([x, y], g) => { const P = (u, v) => `${n(x + u * Math.sin(g * R) + v * Math.cos(g * R))} ${n(y - u * Math.cos(g * R) + v * Math.sin(g * R))}`; return `${tige([x, y], g, 26, 4, .9)}M${P(26, 0)}L${P(23.500, 9)}L${P(25, 17)}L${P(12, 16)}L${P(10.500, 8)}L${P(13, 0)}Z`; };
const chrono = ([x, y]) => `${rond(x + 2.500, y - 3, 4.200)}${tige([x + 2.500, y - 6.500], 0, 3, 0, 1)}`;
const carnet = ([x, y]) => pose([['M', -2, -1], ['L', 11, -8], ['L', 12, -6.200], ['L', -1, .8]], [x, y], 0);
const dossier = ([x, y], a) => pose([['M', -9, -11], ['L', 8, -11], ['L', 8, 9], ['L', -9, 9]], [x, y], a);

const JAMBE = [[30, 6, 0], [5, -15, 2], [-14, -32, 26], [-28, -46, 58], [-20, -92, 92], [14, -98, 82], [55, -42, 26], [60, 4, -6]], BRAS = [-46, -28, 2, 30, 44, 30, 0, -34], SAUT = [0, -2.500, -1, 2.500, 3, -2.500, -1, 2.500];
export const foulee = (q) => JAMBE.map((a, i) => { const j = (i + 4) % 8, m = [BRAS[i], BRAS[i] + 92], w = [BRAS[j], BRAS[j] + 92], s = silhouette(q, { p: 11, y: SAUT[i], a, b: JAMBE[j], m, w }); return s.d + temoinOmbre(s.m, 100 - BRAS[i] * .6); });
const P = {
  tend: { p: 15, y: -4, a: [40, 4, 0], b: [-26, -42, 38], m: [74, 82], w: [-34, 26] },
  prend: { p: 13, y: -5, a: [36, -16, 0], b: [-22, -46, 42], m: [-64, -76], w: [34, 122] },
  repos: { p: 2, a: [3, -2, 0], b: [15, -12, 0], m: [-6, 12], w: [-40, 58], t: 4 },
  souffle: { p: 62, y: -8, a: [38, -20, 0], b: [27, -30, 4], m: [-14, -19], w: [-9, -13], t: 14 },
  attend: { p: 1, a: [4, -1, 0], b: [-9, -9, 0], m: [-5, 7], w: [10, 74], t: 3 },
  question: { p: -2, a: [-2, -3, 0], b: [12, -6, 0], m: [152, 170], w: [-14, 42], t: -8 },
  juge: { p: 0, a: [4, 0, 0], b: [-7, -6, 0], m: [166, 176], w: [-7, 8], t: -3 },
  compte: { p: 4, a: [-3, -4, 0], b: [14, -8, 0], m: [22, 104], w: [4, 86], t: 22 },
  marche: { p: 4, a: [22, 2, -6], b: [-18, -34, 30], m: [-20, 18], w: [22, 46], t: -2 },
  assis: { p: 24, y: -28, a: [86, 4, 0], b: [80, -8, 0], m: [38, 78], w: [30, 70], t: 6 },
  invite: { p: 9, a: [17, 3, 0], b: [-15, -22, 18], m: [70, 84], w: [-14, 8], t: 5 },
};
const AVEC = { tend: (s) => temoinOmbre(s.m, 92), repos: (s) => temoinOmbre(s.m, 172), question: (s) => `${tige(s.m, 4, 7, 0, 1.200)}${dossier(s.w, -8)}`, juge: (s) => drapeau(s.m, -6), compte: (s) => chrono(s.m) + carnet(s.w), marche: (s) => temoinOmbre(s.m, 150), invite: ({ m: [x, y] }) => [[7.500, -3.200], [8.800, -.8], [8.400, 1.700], [6.800, 3.800], [2, -5.200]].map(([u, v]) => cap([x + 1.500, y], 1.500, [x + 1.500 + u, y + v], .85)).join('') };
const MAIN = { question: '<path class="gt-b" d="M9.500 -9.500L16.500 -8.500L14.500 10.500L7.500 9.500Z"/><path class="gt-l" d="M11.300 -9L9.400 9.600"/>', juge: '<path class="gt-dg" d="M-11.500 15L-13.500 34"/><path class="gt-b" d="M-12.900 24L-1.500 26L-2.500 36L-13.900 34Z"/><path class="gt-j" d="M-13.400 29L-2 31L-2.500 36L-13.900 34Z"/>', compte: '<circle class="gt-b" cx="-6.500" cy="27.500" r="5"/><path class="gt-l" d="M-6.500 27.500V24.500M-6.500 27.500L-4.700 28.600"/><path class="gt-b" d="M1.500 20L10.500 18.500L12.500 30L3.500 31.500Z"/><path class="gt-l" d="M4 23.500L10.500 22.400M4.600 26.500L11 25.400"/>' };
export const ombre = (q, nom) => { const s = silhouette(q, P[nom]); return s.d + (AVEC[nom]?.(s) || ''); };

export const K = 2.050, KH = 2.800;
const EPAULE = { e: 10.300, l: 11.400 };
const raie = ([a, b], [c, d], t, r) => { const l = Math.hypot(c - a, d - b); if (l < 4) return ''; const u = -(d - b) / l * r, v = (c - a) / l * r, x = a + (c - a) * t, y = b + (d - b) * t; return `M${n(x - u)} ${n(y - v)}L${n(x + u)} ${n(y + v)}`; };
const capB = (p1, a, p2, b, c) => `<path class="${c}" d="${cap(p1, a, p2, b)}"/>`;
export const roule = (x, y, a, l = 19, r = 3) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(a)})"><path class="gt-b" d="M${-r} ${n(-l / 2)}H${r}V${n(l / 2)}H${-r}Z"/><path class="gt-c" d="M${-r} ${n(-l / 2)}h${2 * r}v${n(l * .3)}L${-r} ${n(-l / 2 + l * .16)}Z"/><path class="gt-l" d="M${n(-r * .15)} ${n(-l / 2 + l * .32)}V${n(l / 2)}"/></g>`;
export const dessus = (q, po, { temoin = 0, objet = '' } = {}) => {
  const { p = 0, a = [0, 0, 0], b = [0, 0, 0], m = [0, 0], w = [0, 0], t = 0 } = po, k = M[q], e = EPAULE[q], S = (g, l) => l * Math.sin(g * R), av = 29.500 * Math.sin(p * R), tete = 36 * Math.sin(p * R) + 1.500 + 8 * Math.sin((p * .45 + t) * R);
  const jambe = ([c, j, f = 0], s) => { const g = S(c, L.cu), h = g + S(j, L.ja), x = s * 4.600; return `<path class="gt-x" transform="translate(${x} ${n(h)})" d="M-2.700 -4.500C-2.700 -6 2.700 -6 2.700 -4.500L3 5C3 ${f > 40 ? 7 : 10.500} -3 ${f > 40 ? 7 : 10.500} -3 5Z"/>${capB([x, 0], k[0], [x, g], k[1] + .3, 'gt-j')}${capB([x, g], k[1] + .3, [x, h], k[2] + .8, 'gt-j')}`; };
  const haut = (s) => { const x0 = s * e, x1 = s * (e + 3.400), y1 = av + 5, x2 = s * (e + 1.200), y2 = av + 14.500, d = [-2.900, -1, 1, 2.900].map((k) => `M${n(x2 + k)} ${n(y2 + 1.500)}L${n(x2 + k * 1.350)} ${n(y2 + 6 - Math.abs(k) * .35)}`).join(''); return `${capB([x0, av], k[3] + .4, [x1, y1], k[4] + .8, `gt-m gt-m${q}`)}${capB([x1, y1], k[4] + .8, [x2, y2 - 3], k[5] + 1.500, `gt-m gt-m${q}`)}${q === 'e' ? `<path class="gt-r" d="${raie([x0, av], [x1, y1], .7, 3)}${raie([x1, y1], [x2, y2 - 3], .42, 2.900)}"/>` : ''}<path class="gt-dg" d="${d}M${n(x2 - s * 2.500)} ${n(y2)}L${n(x2 - s * 5.600)} ${n(y2 + 1.800)}"/><path class="gt-df" d="${d}M${n(x2 - s * 2.500)} ${n(y2)}L${n(x2 - s * 5.600)} ${n(y2 + 1.800)}"/><circle class="gt-p" cx="${n(x2)}" cy="${n(y2)}" r="3.700"/>`; };
  const bras = ([u, v], s, tient) => { if (u > 120) return haut(s); const c = av + S(u, L.br), h = c + S(v, L.av), x0 = s * e, x1 = s * (e + 1.800), x2 = s * (e - 1.500 - Math.abs(Math.sin(v * R)) * 2.500), hh = h + S(v, 3); return `${tient ? roule(x2, hh + Math.sign(S(v, 1) || 1) * 5, S(v, 1) < 0 ? 0 : 180) : ''}<circle class="gt-p" cx="${n(x2)}" cy="${n(hh)}" r="2.900"/>${capB([x0, av], k[3] + .4, [x1, c], k[4] + .3, `gt-m gt-m${q}`)}${capB([x1, c], k[4] + .3, [x2, h], k[5] + .7, `gt-m gt-m${q}`)}${q === 'e' ? `<path class="gt-r" d="${raie([x0, av], [x1, c], .55, 2.900)}${raie([x1, c], [x2, h], .3, 2.600)}${raie([x1, c], [x2, h], .72, 2.200)}"/>` : ''}`; };
  const g = 5.200, torse = `M${-e} ${n(av - 3.600)}C${-e * .6} ${n(av - 6)} ${e * .6} ${n(av - 6)} ${e} ${n(av - 3.600)}C${e + 2.600} ${n(av - 1.500)} ${e + 2.200} ${n(av + 3)} ${e - 1} ${n(av + 3.800)}C${e * .5} ${n(av + 5.800)} ${-e * .5} ${n(av + 5.800)} ${1 - e} ${n(av + 3.800)}C${-e - 2.200} ${n(av + 3)} ${-e - 2.600} ${n(av - 1.500)} ${-e} ${n(av - 3.600)}Z`, dos = Math.abs(av) > 9 ? `<path class="gt-m gt-m${q}" d="M-6.500 0C-7.500 ${n(av * .5)} -9 ${n(av * .8)} ${-e} ${n(av)}H${e}C9 ${n(av * .8)} 7.500 ${n(av * .5)} 6.500 0Z"/>` : '';
  return `${jambe(b, 1)}${jambe(a, -1)}${objet}${bras(w, 1, 0)}${bras(m, -1, temoin)}${dos}<path class="gt-m gt-m${q}" d="${torse}"/>${q === 'e' ? `<path class="gt-r" d="M${n(-e * .98)} ${n(av - 3.900)}V${n(av + 3.700)}M${n(-e * .62)} ${n(av - 5)}V${n(av + 4.900)}M${n(e * .62)} ${n(av - 5)}V${n(av + 4.900)}M${n(e * .98)} ${n(av - 3.900)}V${n(av + 3.700)}"/>` : ''}
<ellipse class="gt-p" cx="0" cy="${n(tete + 1.800)}" rx="4.800" ry="${n(g + .6)}"/><path class="gt-p" d="M-1.300 ${n(tete + 6.400)}L0 ${n(tete + 9)}L1.300 ${n(tete + 6.400)}Z"/><path class="gt-h" d="M-5.900 ${n(tete - .5)}C-6.400 ${n(tete - 5.500)} -3.600 ${n(tete - 8.200)} 0 ${n(tete - 8.200)}C3.600 ${n(tete - 8.200)} 6.400 ${n(tete - 5.500)} 5.900 ${n(tete - .5)}C5.600 ${n(tete + 3.600)} 2.800 ${n(tete + 4.300)} 0 ${n(tete + (q === 'e' ? 3 : 4))}C-2.800 ${n(tete + 4.300)} -5.600 ${n(tete + 3.600)} -5.900 ${n(tete - .5)}Z"/>${q === 'e' ? `<circle class="gt-h gt-g" cx="0" cy="${n(tete - 10)}" r="3.700"/>` : `<path class="gt-q" d="M-3 ${n(tete - 5.500)}C-1 ${n(tete - 3.500)} 1.500 ${n(tete - 3)} 3.600 ${n(tete - 3.600)}"/>`}`;
};
export const corps = (q, nom, o = {}) => dessus(q, P[nom], { ...o, objet: o.objet || MAIN[nom] || '' });
export const coursDessus = (q) => JAMBE.map((a, i) => { const j = (i + 4) % 8; return dessus(q, { p: 11, a, b: JAMBE[j], m: [BRAS[i], BRAS[i] + 92], w: [BRAS[j], BRAS[j] + 92] }, { temoin: 1 }); });
const DIR = { s: [-1, 0], n: [1, 180], o: [1, 90], e: [-1, -90] }, n3 = (x) => +x.toFixed(3);
export const pers = (q, nom, { x = 0, y = 0, dir = 's', ang = -105, serre = 1, e = 1, temoin = 0, objet = '', cl = '', role = '' } = {}) => { const [sens, r] = DIR[dir]; return `<g transform="translate(${x} ${y})${e === 1 ? '' : ` scale(${e})`}"${cl ? ` class="${cl}"` : ''}${role ? ` data-r="${role}"` : ''}><path class="gt-o" transform="rotate(${ang}) scale(${n3(sens * K * serre)} ${KH})" d="${ombre(q, nom)}"/><g transform="rotate(${r}) scale(${K})">${corps(q, nom, { temoin, objet })}</g></g>`; };
export const boite = (x, y, [a, b, l, h], dedans, cl = '') => `<svg class="me-g${cl ? ` ${cl}` : ''}" viewBox="${a} ${b} ${l} ${h}" style="left:calc(${x} + ${n3(a / 80)}*var(--L));top:calc(${y} + ${n3(b / 80)}*var(--L));width:calc(${n3(l / 80)}*var(--L))" aria-hidden="true" focusable="false">${dedans}</svg>`;

export const acteur = (q) => { const pa = q === 'l' ? 'tend' : 'prend', om = [...foulee(q), ombre(q, q === 'l' ? 'repos' : 'marche'), ombre(q, pa)], co = [...coursDessus(q), corps(q, q === 'l' ? 'repos' : 'marche', { temoin: 1 }), corps(q, pa, { temoin: q === 'l' })];
  return `<div class="me-ac" data-q="${q}" data-i="8" aria-hidden="true"><div class="ac-o"><svg viewBox="-60 -130 120 140" preserveAspectRatio="none">${om.map((d, i) => `<path class="f${i}" transform="scale(-1 1)" d="${d}"/>`).join('')}</svg></div><div class="ac-k"><svg viewBox="-40 -40 80 80">${co.map((d, i) => `<g class="f${i}">${d}</g>`).join('')}</svg></div></div>`; };
