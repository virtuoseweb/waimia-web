import { textes } from '../../kit-v15/textes.mjs'; import EXEMPLE from '../../pdf/textes/exemple-cartographie-audit.mjs';
export const T = await textes('audit');
export const n = (x) => +(+x).toFixed(1);
export const nu = (t) => String(t ?? '').replace(/<[^>]+>/g, '');
export const phrases = (h) => { const p = h.split(/(?<=[.?!])\s+(?=\p{Lu})/u); return p.length > 1 ? p.map((x) => `<span class="ag-ph">${x}</span>`).join(' ') : h; };
export const lie = (h, ...mots) => mots.reduce((a, m) => a.replace(m, m.replaceAll(' ', '&nbsp;')), h);
export const EP = 58;
export const LIGNES = [
  { k: 'co', i: 2, d: 'M400 62L45 417Q24 440 60 440H540', c: 'var(--champ)', t: 'M45 417L400 62', p: 182 },
  { k: 'cp', i: 1, d: 'M400 62V658', c: 'var(--m-conseil)', t: 'M400 658V62', p: 292 },
  { k: 'di', i: 4, d: 'M958 62H652Q620 62 620 94V298Q620 330 652 330H790', c: 'var(--s-agents)', t: 'M620 300V62', p: 34 },
  { k: 'sc', i: 3, d: 'M790 330A164 164 0 0 1 790 658H606', c: 'var(--s-apps)', t: 'M590 658H790A164 164 0 0 0 790 330', p: 22 },
].map((l) => ({ ...l, nom: T.preparer.choix[l.i]?.service || '' }));
const PLACES = [
  { x: 400, y: 440, l: 'co', e: { g: 1.500, h: 68, l: 33, d: 1 } },
  { x: 106, y: 356, l: 'co', e: { g: -13, h: 27, l: 22, d: 1 } },
  { x: 400, y: 640, l: 'cp', e: { g: 4, h: 84.500, l: 31.500, d: 1 } },
  { x: 850, y: 62, l: 'di', e: { g: 64, h: -9, l: 40 } },
  { x: 954, y: 494, l: 'sc', e: { g: 100, h: 58, l: 24 } },
  { x: 705, y: 330, l: 'di', e: { g: 60.500, h: 52.300, l: 26 } },
];
const verdict = (t) => (/^oui/i.test(nu(t)) ? 'o' : /^non/i.test(nu(t)) ? 'n' : 'p');
export const TACHES = T.livrable.table.lignes.map(([nom, volume, temps, oui, pourquoi, rang], i) => ({ i, nom, court: EXEMPLE.index.taches.find((t) => t.nom === nu(nom))?.court || nu(nom), volume, temps, oui, pourquoi, rang, v: verdict(oui), chantier: /^chantier\D*(\d)/i.exec(nu(rang))?.[1] || '', ...PLACES[i] })).filter((t) => t.x);
export const ETAPES = T.deroule.etapes.map((e) => { const [a, b] = (nu(e.quand).match(/\d+/g) || [0, 0]).map(Number); return { ...e, a, b }; });
export const DUREE = ETAPES.at(-1).b;
export const BORNES = [ETAPES[0].a, ...ETAPES.map((e) => e.b)];

const rond = (t, r = 19) => `<g class="ag-st ag-s${t.i} ag-v${t.v}" transform="translate(${t.x} ${t.y})"><circle class="ag-s-b" r="${r}"/>${t.v === 'p' ? `<path class="ag-s-p" d="M0 ${-(r - 7)}A${r - 7} ${r - 7} 0 0 0 0 ${r - 7}Z"/>` : t.v === 'n' ? `<path class="ag-s-n" d="M${n(-r * .62)} ${n(r * .62)}L${n(r * .62)} ${n(-r * .62)}"/>` : `<circle class="ag-s-p" r="${r - 8}"/>`}</g>`;
let serie = 0;
export const ligne = (l, nom = 1) => { const id = `ag-t${++serie}`; return `<g class="ag-li ag-${l.k}" style="--c:${l.c}"><path class="ag-l" pathLength="1" d="${l.d}"/>${nom ? `<path id="${id}" class="ag-lt" d="${l.t}"/><text class="ag-ln" dy=".34em"><textPath href="#${id}" startOffset="${l.p}">${l.nom}</textPath></text>` : ''}</g>`; };
export const reseau = ({ stations = TACHES, verdicts = 1, noms = 1, classe = '', dessous = '', dessus = '' } = {}) => `<svg class="ag-rs ${classe}" viewBox="0 0 1000 720" aria-hidden="true" focusable="false">${dessous}<g class="ag-oms ag-om">${LIGNES.map((l) => `<path pathLength="1" d="${l.d}"/>`).join('')}</g>${LIGNES.map((l) => ligne(l, noms)).join('')}<g class="ag-dep" transform="translate(400 62)"><circle class="ag-dep1" r="25"/><circle class="ag-dep2" r="11"/></g>${stations.map((t) => rond(verdicts ? t : { ...t, v: 'x' }, t.i === 0 ? 23 : 19)).join('')}${dessus}</svg>`;
export const gares = () => `<svg class="ag-rs" viewBox="0 0 1000 720" aria-hidden="true" focusable="false">${TACHES.map((t) => rond(t, t.i === 0 ? 23 : 19)).join('')}</svg>`;
export const etiquette = (t, { quoi = ['nom', 'temps', 'oui'], c = '' } = {}) => `<span class="ag-et ag-e${t.i}${t.e.d ? ' ag-ed' : ''} ${c}" style="left:${t.e.g}%;top:${t.e.h}%;width:${t.e.l}%">${quoi.includes('nom') ? `<b data-n="${nu(t.nom)}"></b>` : ''}${quoi.includes('volume') ? `<span data-n="${nu(t.volume)}"></span>` : ''}${quoi.includes('temps') || quoi.includes('oui') ? `<span class="ag-er">${quoi.includes('temps') ? `<s data-n="${nu(t.temps)}"></s>` : ''}${quoi.includes('oui') ? `<u class="ag-u${t.v}" data-n="${nu(t.oui)}"></u>` : ''}</span>` : ''}</span>`;
export const rame = (c = '') => `<g class="ag-rame ${c}"><g transform="scale(.84)"><path class="ag-r0" d="M-62 -17H56Q66 -17 66 -7V7Q66 17 56 17H-62Q-66 17 -66 13V-13Q-66 -17 -62 -17Z"/><path class="ag-r1" d="M-60 -10H-46V10H-60ZM-40 -10H-26V10H-40ZM-20 -10H-6V10H-20ZM6 -10H20V10H6ZM26 -10H40V10H26Z"/><path class="ag-r2" d="M-3 -17H3V17H-3Z"/><path class="ag-r3" d="M48 -10H54Q59 -10 59 -5V5Q59 10 54 10H48Z"/></g></g>`;
export const echelle = (c = '', u = '') => `<span class="ag-ech ${c}" aria-hidden="true">${ETAPES.map((e, i) => `<span class="ag-ec ag-ec${i % 2}" style="flex-grow:${e.b - e.a}" data-n="${e.a}"></span>`).join('')}<span class="ag-ecf" data-n="${DUREE}${u}"></span></span>`;
const alea = (() => { let g = 7; return () => (g = (g * 16807) % 2147483647) / 2147483647; })();
const ILOTS = (() => { const pris = new Set(), out = [], C = 16, L = 10, u = 92, r = 13; for (let y = 0; y < L; y++) for (let x = 0; x < C; x++) { if (pris.has(`${x},${y}`)) continue; const q = alea(), l = q > .72 ? 2 : 1, h = q < .34 ? 2 : 1; if (l > 1 && (x + 1 >= C || pris.has(`${x + 1},${y}`))) continue; for (let i = 0; i < l; i++) for (let j = 0; j < h; j++) pris.add(`${x + i},${y + j}`); const X = x * u + 6, Y = y * u - 4, w = l * u - r, v = h * u - r, k = 26; out.push(q > .5 && q < .62 ? `M${X} ${Y}h${w - k}l${k} ${k}v${v - k}h${-w}Z` : q > .9 ? `M${X} ${Y}h${w}v${v}h${-(w - k)}l${-k} ${-k}Z` : `M${X} ${Y}h${w}v${v}h${-w}Z`); } return out.join(''); })();
export const sol = () => `<svg class="ag-sol" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><path class="ag-il" d="${ILOTS}"/></svg><span class="ag-pli ag-pli1"></span><span class="ag-pli ag-pli2"></span><span class="ag-pli ag-pli3"></span>`;
export const solLarge = () => `<svg class="ag-sol2" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="ag-il" d="${ILOTS}"/></svg>`;
export const cssReseau = `
.ag-sol{position:absolute;inset:0;width:100%;height:100%;display:block}.ag-il{fill:var(--ag-il,color-mix(in oklab,var(--h2) 62%,var(--h3)))}
.ag-sol2{position:absolute;left:calc(-900*var(--u));top:calc(-560*var(--u));width:calc(3000*var(--u));height:calc(1875*var(--u))}
.ag-pli{position:absolute;background:var(--ag-pl,var(--h1))}.ag-pli1,.ag-pli2{top:0;bottom:0;width:2px;left:33.33%}.ag-pli2{left:66.66%}.ag-pli3{left:0;right:0;top:50%;height:2px}
.ag-ph{display:block;text-wrap:balance}.ag-rs{display:block;width:100%;height:auto;overflow:visible}
.ag-l,.ag-oms path{fill:none;stroke-linejoin:round;stroke-linecap:round}
.ag-l{stroke:var(--c);stroke-width:${EP}}.ag-lt{fill:none}.ag-ln{fill:var(--papier);font-family:var(--titre);font-weight:700;font-size:var(--ln,28px);letter-spacing:.005em}.ag-oms path{stroke:var(--ag-om);stroke-width:${EP};translate:-11px 14px}.ag-om{opacity:var(--ag-oo,.34)}
.ag-dep1{fill:var(--lum);stroke:var(--encre);stroke-width:7}.ag-dep2{fill:var(--encre)}
.ag-s-b{fill:var(--papier);stroke:var(--encre);stroke-width:7}.ag-s-p{fill:var(--encre)}.ag-s-n{fill:none;stroke:var(--encre);stroke-width:7;stroke-linecap:round}.ag-vx .ag-s-p{display:none}
.ag-rame{offset-path:path('M400 62L45 417Q24 440 60 440H540');offset-distance:var(--rd,94px)}.ag-r0{fill:var(--papier);stroke:var(--encre);stroke-width:4}.ag-r1{fill:var(--encre)}.ag-r2{fill:var(--encre)}.ag-r3{fill:var(--lum)}
.ag-et{position:absolute;display:flex;flex-direction:column;align-items:flex-start;color:var(--encre);font-size:17px;line-height:1.16;font-weight:600}.ag-ed{align-items:flex-end;text-align:right}
.ag-er{display:flex;align-items:baseline;gap:9px;margin-top:2px}.ag-et [data-n]{text-decoration:none}.ag-et [data-n]::after{content:attr(data-n)}.ag-et b{font-weight:700;text-wrap:balance}.ag-et s{font-family:var(--titre);font-weight:var(--gr);font-size:30px;letter-spacing:-.02em;line-height:1.1}
.ag-ech{display:flex;position:relative;height:16px;border:3px solid var(--encre);margin-bottom:30px;font-weight:700;font-size:17px;line-height:1}
.ag-ec{position:relative;flex-basis:0}.ag-ec0{background:var(--encre)}.ag-ec1{background:var(--papier)}.ag-ec::after,.ag-ecf::after{content:attr(data-n);position:absolute;top:21px;left:0;translate:-50% 0}.ag-ec:first-child::after{translate:-3px 0}.ag-ecf{position:relative;width:0}
`;
