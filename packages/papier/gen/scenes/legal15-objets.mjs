const n = (x) => +x.toFixed(1);
const rond = (x, y, r) => `M${n(x - r)} ${n(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const goutte = (cx, cy, rs) => { const N = rs.length, P = rs.map((r, i) => { const a = i / N * 2 * Math.PI; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }), q = (i) => P[(i + N) % N]; let d = `M${n(P[0][0])} ${n(P[0][1])}`;
  for (let i = 0; i < N; i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${n(c[0])} ${n(c[1])}`; } return `${d}Z`; };

const CX = 120, CY = 118, E = 68, BULLES = [[158, 55, 51], [92, 49, 50], [33, 60, 45], [301, 57, 49], [236, 48, 52]], BULLES2 = [[196, 58, 48], [128, 50, 52], [62, 57, 46], [352, 54, 51], [282, 47, 52]];
const bord = (B) => (a) => { const l = B.map(([o, d, r]) => { const t = (a - o) * Math.PI / 180, q = r * r - (d * Math.sin(t)) ** 2; return q > 0 && Math.cos(t) > 0 ? d * Math.cos(t) + Math.sqrt(q) : 0; }), k = 3; return k * Math.log(l.reduce((s, r) => s + Math.exp(r / k), Math.exp(90 / k))); };
const reflet = (f, a, b, w, c) => { const P = Array.from({ length: 7 }, (_, i) => { const t = a + (b - a) * i / 6, r = f(t) - 12, g = t * Math.PI / 180; return `${n(CX + r * Math.cos(g))} ${n(CY + r * Math.sin(g))}`; }); return `<path class="${c}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="M${P.join('L')}"/>`; };
const croissant = (d, dx, dy, c, id) => `<g clip-path="url(#${id})"><path class="${c}" fill-rule="evenodd" d="${d}${d.replace(/([MC])?(-?[\d.]+) (-?[\d.]+)/g, (_, l, x, y) => `${l || ' '}${n(+x + dx)} ${n(+y + dy)}`)}"/></g>`;
const lune = (r, dx, dy, c, id) => `<g clip-path="url(#${id})"><path class="${c}" fill-rule="evenodd" d="${rond(CX, CY, r)}${rond(CX + dx, CY + dy, r)}"/></g>`;
const CROCHET = 'M18.500 -26C17 -35 8 -40.500 -1 -40.500C-12.500 -40.500 -19 -34.500 -19 -27C-19 -18 -9 -14.500 3 -9.500C14 -5 20 0 20 8C20 13.500 17 17.500 12 20';
const COUSSINET = 'M0 1C5.500 1 9 5.500 8.500 9.500C8 13 4 13 0 13C-4 13 -8 13 -8.500 9.500C-9 5.500 -5.500 1 0 1Z', DOIGTS = `${rond(-8.600, -1.500, 3.100)}${rond(-3.300, -5.800, 3.300)}${rond(3.300, -5.800, 3.300)}${rond(8.600, -1.500, 3.100)}`;
const MOTIFS = { article: `<g fill="none" stroke="currentColor" stroke-width="13"><path d="${CROCHET}"/><path d="${CROCHET}" transform="rotate(180)"/></g>`, patte: `<path fill="currentColor" transform="rotate(14) translate(0 -12) scale(3.350)" d="${COUSSINET}${DOIGTS}"/>` };
const relief = (m) => [[-3, 4, 'lg-s0'], [1.5, -2, 'lg-s2'], [0, 0, 'lg-s1']].map(([x, y, c]) => `<g class="${c}" transform="translate(${CX + x} ${CY + y})">${MOTIFS[m]}</g>`).join('');
export const cire = ({ id = 'lg', motif = 'article', bulles = BULLES, eclat = [292, 316, 326] } = {}) => { const f = bord(bulles), C = goutte(CX, CY, Array.from({ length: 60 }, (_, i) => f(i * 6)));
  return `<g id="${id}-sceau"><defs><path id="${id}-c" d="${C}"/><clipPath id="${id}-a"><use href="#${id}-c"/></clipPath><clipPath id="${id}-b"><path d="${rond(CX, CY, E)}"/></clipPath></defs><use href="#${id}-c" class="lg-c0" transform="translate(-8 10)"/>
<use href="#${id}-c" class="lg-c1"/>${croissant(C, 7, -9, 'lg-c2', `${id}-a`)}${croissant(C, -4.5, 6, 'lg-c3', `${id}-a`)}${reflet(f, eclat[0], eclat[1], 5.5, 'lg-g2')}${reflet(f, eclat[2], eclat[2] + 1, 5.5, 'lg-g2')}
<path class="lg-c4" d="${rond(CX, CY, E)}"/>${lune(E, -4, 5.5, 'lg-c2', `${id}-b`)}${lune(E, 3, -4, 'lg-c5', `${id}-b`)}
<g fill="none" stroke-width="4.6" stroke-linecap="round" stroke-dasharray="0 9.36"><circle class="lg-g0" cx="${CX - 1}" cy="${CY + 1.4}" r="56.6"/><circle class="lg-g1" cx="${CX}" cy="${CY}" r="56.6"/></g>
${relief(motif)}</g>`; };
export const bout = () => `<g transform="rotate(-24 ${CX} ${CY})"><path class="lg-b0" d="M98 ${CY}H142V276L120 258L98 276Z" transform="translate(-9 6)"/><path class="lg-b1" d="M98 ${CY}H142V276L120 258L98 276Z"/><path class="lg-b2" d="M102 ${CY}h3.500V268.500l-3.500 2.900ZM134.500 ${CY}h3.500V271.400l-3.500 -2.900Z"/></g>`;

const MANCHE = 'M-44 -20.500C-54 -19 -63 -17 -76 -17C-102 -17 -126 -25 -152 -34C-166 -39 -178 -41 -190 -41C-216 -41 -238 -24 -238 0C-238 24 -216 41 -190 41C-178 41 -166 39 -152 34C-126 25 -102 17 -76 17C-63 17 -54 19 -44 20.500Z';
const VIROLE = 'M-8 -50H-14C-22 -50 -26 -30 -44 -25V25C-26 30 -22 50 -14 50H-8Z';
const PLAQUE = 'M-9 -65a4 4 0 0 1 4 -4H5a4 4 0 0 1 4 4V65a4 4 0 0 1 -4 4H-5a-4 4 0 0 1 -4 -4Z';
const corps = (o) => { const c = (x) => (o ? 'lg-t0' : x), si = (x) => (o ? '' : x); return `<path class="lg-sb ${c('lg-p3')}" d="${rond(0, 0, 69)}"/>
<path class="lg-sd ${c('lg-p1')}" d="${PLAQUE}"/>${si('<path class="lg-sd lg-p2" d="M-9 -65a4 4 0 0 1 4 -4H5a4 4 0 0 1 4 4V-44H-9Z"/><path class="lg-sd lg-p3" d="M5 -69a4 4 0 0 1 4 4V65a4 4 0 0 1 -4 4Z"/>')}
<g class="lg-so"><path class="${c('lg-p1')}" d="${rond(0, 0, 69)}"/>${si(`<path class="lg-p2" fill-rule="evenodd" d="${rond(0, 0, 69)}${rond(-3, 4, 66)}"/><path class="lg-v1" d="${rond(0, 0, 50)}"/>`)}</g>
<g class="lg-sm"><path class="${c('lg-v1')}" d="${VIROLE}"/>${si('<path class="lg-sv lg-v2" d="M-8 -50H-14C-22 -50 -26 -30 -44 -25V-14C-26 -18 -20 -34 -8 -35Z"/><path class="lg-sv lg-v3" d="M-8 50H-14C-22 50 -26 30 -44 25V16C-26 19 -20 36 -8 37Z"/>')}</g>
${si(`<path class="lg-so lg-v2" fill-rule="evenodd" d="${rond(0, 0, 50)}${rond(-4, 5, 45)}"/><path class="lg-sc lg-t1" d="${rond(0, 0, 21)}"/>`)}
<g class="lg-sm"><path class="${c('lg-t1')}" d="${MANCHE}"/>${si('<path class="lg-t2" d="M-44 -15.500C-56 -14.500 -64 -12 -77 -12C-103 -12 -127 -20 -153 -29C-167 -34 -178 -36 -190 -36C-209 -36 -225 -26 -231 -10C-221 -21 -207 -26 -190 -26C-178 -26 -166 -24 -152 -19C-127 -10 -103 -4 -77 -4C-64 -4 -56 -5.500 -44 -6.500Z"/><path class="lg-t3" d="M-222 -17C-216 -26 -205 -32 -190 -32C-180 -32 -171 -30.500 -162 -27.500C-172 -29 -181 -29.500 -190 -29C-203 -28 -213 -24 -222 -17Z"/><path class="lg-v1" d="M-110 -20.500H-101V19.500H-110Z"/><path class="lg-v2" d="M-110 -20.500H-101V-9H-110Z"/><path class="lg-v3" d="M-110 11H-101V19.500H-110Z"/>')}</g>
<g class="lg-sk"><path class="${c('lg-t1')}" d="${rond(0, 0, 41)}"/>${si(`<path class="lg-t2" d="${rond(7, -9, 27)}"/><path class="lg-t3" d="${rond(13, -17, 9)}"/>`)}</g>`; };
export const tampon = () => `<g class="lg-st0">${corps(1)}</g><g class="lg-st">${corps(0)}</g>`;
export const scelle = () => `<svg class="lg-scelle" viewBox="0 0 240 240" aria-hidden="true" focusable="false">${bout()}${cire()}${tampon()}</svg>`;
export const cachet = `<svg class="lg-kt" viewBox="8 6 224 224" aria-hidden="true" focusable="false"><use href="#lg-sceau"/></svg>`;

const patte = (x, y, a) => `<path transform="translate(${n(x)} ${n(y)}) rotate(${a})" d="${COUSSINET}${DOIGTS}"/>`;
const suivre = (pas) => pas.map(([x, y, a], i) => { const k = (i % 2 ? 1 : -1) * 10, r = a * Math.PI / 180; return patte(x + k * Math.cos(r), y + k * Math.sin(r), a + (i % 2 ? 6 : -6)); }).join('');
export const contresigne = (pas) => `<svg class="lg-pattes" aria-hidden="true" focusable="false"><g transform="translate(0 22) scale(.66)">${cire({ id: 'lgp', motif: 'patte', bulles: BULLES2, eclat: [300, 322, 333] })}</g>${suivre(pas)}</svg>`;
