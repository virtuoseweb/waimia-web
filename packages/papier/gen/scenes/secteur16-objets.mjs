import { figure } from './secteur16-gens.mjs'; import { chemin } from './secteur16-pieces.mjs';
import { mainGauche, manche, silhouette, tientDessous, tientDessus, bordManche } from './rival-mains.mjs';
import { garde } from '../../kit-v15/compteurs.mjs';
export const n = (x) => +(+x).toFixed(1);
export const svg = (vb, c, cl = '', at = '') => `<svg${cl ? ` class="${cl}"` : ''} viewBox="${vb}" aria-hidden="true" focusable="false"${at}>${c}</svg>`;
export const MOTIFS = ['hachure', 'croise', 'ecaille', 'grain'];
const P = (c, d, x = '') => `<path class="${c}" d="${d}"${x}/>`;

const scie = (w, h, N, a) => { const p = w / N; let d = `M0 ${n(a)}`; for (let i = 0; i < N; i++) d += `L${n(p * (i + .5))} 0L${n(p * (i + 1))} ${n(a)}`; d += `V${n(h - a)}`; for (let i = N; i > 0; i--) d += `L${n(p * (i - .5))} ${n(h)}L${n(p * (i - 1))} ${n(h - a)}`; return `${d}Z`; };
export const contour = (forme, w, h, { N = Math.max(5, Math.round(w / 24)), a = Math.min(12, h * .05) } = {}) => (forme === 'ticket' ? scie(w, h, N, a) : chemin(forme, w, h));

const b = (x, y, l, e = 5) => `M${n(x)} ${n(y)}h${n(l)}v${n(e)}h${n(-l)}Z`;
const DESSINS = {
  ticket: () => `${P('gl-pi-t', b(9, 13, 26, 8))}${P('gl-pi-l', b(9, 29, 32) + b(9, 38, 24) + b(9, 47, 34) + b(45, 29, 8) + b(45, 38, 8) + b(45, 47, 8))}${P('gl-pi-t', b(9, 61, 44, 9))}${P('gl-pi-l', b(9, 77, 20))}`,
  fiche: () => `${P('gl-pi-t', b(11, 9, 26, 7))}${P('gl-pi-e', 'M14 56V38H24L30 30H46V56Z')}${P('gl-pi-d', 'M14 62H46M14 59V65M46 59V65M52 30V56M49 30H55M49 56H55M35 43a5 5 0 1 0 .1 0Z')}${P('gl-pi-l', b(14, 74, 34) + b(14, 82, 26) + b(14, 90, 30))}`,
  badge: () => `${P('gl-pi-t', 'M23 7H37V11H23Z')}${P('gl-pi-e', 'M12 26H48V62H12Z')}${P('gl-pi-t', 'M30 32a7.500 7.500 0 1 0 .1 0ZM16 62C16 52 22 49 30 49C38 49 44 52 44 62Z')}${P('gl-pi-l', b(12, 70, 36, 6) + b(12, 80, 24))}`,
  carte: () => `${P('gl-pi-b', 'M0 15H60V30H0Z')}${P('gl-pi-t', b(8, 19, 26, 7))}${P('gl-pi-l', [0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (r === 1 && c === 2 ? '' : b(8 + c * 12, 38 + r * 13, 8, 8))).join('')).join(''))}${P('gl-pi-c', b(31, 49, 10, 11))}${P('gl-pi-l', b(8, 80, 36) + b(8, 89, 24))}`,
  feuille: () => `${P('gl-pi-p', 'M44.400 0V18.200H60Z')}${P('gl-pi-t', b(9, 12, 24, 7))}${P('gl-pi-l', b(9, 27, 40) + b(9, 35, 34) + b(9, 43, 40) + b(9, 51, 28))}${P('gl-pi-e', b(9, 62, 42, 14))}${P('gl-pi-t', b(34, 66, 13, 6))}${P('gl-pi-l', b(9, 84, 22))}`,
};
export const piece = (forme = 'ticket', w = 60, h = 100, { ombre = 5, N, a } = {}) => { const d = contour(forme, w, h, { ...(N ? { N } : {}), ...(a ? { a } : {}) }); return `${ombre ? P('gl-om', d, ` transform="translate(${-ombre} ${n(ombre * 1.2)})"`) : ''}${P('gl-pi', d)}<g transform="scale(${n(w / 60 * 1000) / 1000} ${n(h / 100 * 1000) / 1000})">${(DESSINS[forme] || DESSINS.feuille)()}</g>`; };
export const trombone = (k = 1) => `<g class="gl-tb" stroke-width="${n(4.2 * k)}"><path d="M0 ${n(34 * k)}V${n(8 * k)}a${n(9 * k)} ${n(9 * k)} 0 0 1 ${n(18 * k)} 0V${n(48 * k)}a${n(6.5 * k)} ${n(6.5 * k)} 0 0 1 ${n(-13 * k)} 0V${n(15 * k)}"/></g>`;

export const POCHE = { x: -5, y: 15, l: 34, h: 37, r: -4, pw: 30, ph: 50, sort: 35 };
export const laPoche = (c = 'gl-poche') => P(c, `M-17 0H17L16 27L0 37L-16 27Z`);
const devant = (forme, { rr = -16, vide = 0, rabat = 0, sort = POCHE.sort } = {}) => `<g transform="translate(${POCHE.x} ${POCHE.y}) rotate(${POCHE.r})">${vide ? '' : `<g class="gl-fact"><g transform="rotate(${rr}) translate(${-POCHE.pw / 2} ${-sort})">${piece(forme, POCHE.pw, POCHE.ph, { ombre: 0, N: 7, a: 2.2 })}</g></g>`}${laPoche()}${P('gl-poche-l', 'M-14.500 4H14.500')}${rabat ? P('gl-poche-r', 'M-18 -2H18L15 11L0 15L-15 11Z') : ''}</g>`;
const sac = `<path class="gp-c1" d="M-20 -100C-52 -104 -62 -84 -60 -44C-60 -14 -56 -4 -40 -2H-18Z"/><path class="gp-b64" d="M-56 -52H-24V-18Q-24 -12 -30 -12H-48Q-56 -12 -56 -22Z"/><path class="gp-t" d="M-56 -44H-24"/>`, sangle = '<path class="gp-c1" d="M2 -110C16 -98 20 -76 12 -46L-14 -22L-20 -30L4 -52C8 -74 6 -90 -6 -106Z"/>';
const cartable = '<g transform="translate(-2 9)"><path class="gp-t" style="stroke-width:4;stroke-opacity:1" d="M-7 4V-5H9V4"/><path class="gp-b64" d="M-24 4H26V42H-24Z"/><path class="gp-t" d="M-24 17H26M-2 14v7h6v-7"/></g>';
const HABITS = {
  client: { coif: 'degarni', moustache: 1, haut: 'pull', c: 'gp-b64', m: 'gp-b64', bas: 'gp-n' },
  partant: { coif: 'queue', haut: 'veste', c: 'gp-b52', m: 'gp-b52', bas: 'gp-n', dos: sac, sur: sangle },
  patient: { coif: 'carre', haut: 'pull', c: 'gp-b52', m: 'gp-b52', bas: 'gp-n', sur: '<path class="gp-tr" d="M-15 -114C-4 -104 12 -104 20 -112L22 -98C10 -90 -8 -90 -17 -100Z"/>' },
  atelier: { coif: 'casquette', haut: 'bleu', c: 'gp-b52', m: 'gp-b52', bas: 'gp-b52' },
  chantier: { coif: 'casque', haut: 'pull', c: 'gp-b64', m: 'gp-b64', bas: 'gp-n' },
  candidat: { coif: 'court', haut: 'veste', c: 'gp-b52', m: 'gp-b52', bas: 'gp-n', tr: cartable, mr: [52, -148], gr1: 'tient', ar: 74 },
};
const mobile = '<g transform="translate(12 14) rotate(-42)"><path class="gl-tel3" d="M-21 -66Q-21 -76 -11 -76H11Q21 -76 21 -66V54Q21 64 11 64H-11Q-21 64 -21 54Z"/><path class="gl-tel4" d="M-13 -66h10v16h-10Z"/></g>';
export const habit = (qui) => (HABITS[qui] || HABITS.client).haut;
export const porteur = (qui = 'client', forme = 'ticket', o = {}) => { const { sur = '', tr, dos = '', ...h } = HABITS[qui] || HABITS.client, { rr, vide, sort, pres = '', ...p } = o; return figure({ rh: 23, rk: 15, air: 'leve', p: 2, incline: -5, b: [0, -140], pa: [30, 0], pr: [-16, 0], tel: mobile, ma: [19, -240], ca: 1, ga1: 'combine', aa: -112, mr: [66, -196], cr: 1, gr1: 'ouverte', ar: -24, ...(tr ? { tr } : {}), dos, ...h, devant: `${sur}${pres}${devant(forme, { rr, vide, sort })}`, ...p }); };
const cale = '<g transform="translate(8 34) rotate(-28)"><path class="gl-tel3" d="M-21 -66Q-21 -76 -11 -76H11Q21 -76 21 -66V54Q21 64 11 64H-11Q-21 64 -21 54Z"/><path class="gl-tel4" d="M-13 -66h10v16h-10Z"/></g>';
export const porteurSort = (qui, forme, o = {}) => porteur(qui, forme, { air: 'souris', incline: 8, tel: cale, rr: -5, sort: 43, ma: [-13, -192], ga1: 'pince', aa: 60, mr: [58, -258], gr1: 'doigt', ar: -78, ...o });
export const porteurTrouve = (qui, forme, { tenue = 1, ...o } = {}) => porteur(qui, forme, { air: 'souris', incline: -10, vide: 1, mr: [58, -262], gr1: 'pince', ar: -52, tenr: tenue ? `<g transform="translate(56 6) rotate(60) scale(1.700)"><g transform="translate(-15 -64)">${piece(forme, 34, 66, { ombre: 0, N: 7, a: 2.4 })}</g></g>` : '', ...o });
export const ombre = (g, dx, dy) => `<g class="gl-ombre-lui" transform="translate(${dx} ${dy})">${g}</g>`;

export const index = (id = 'gl-ig', L = 760) => `${mainGauche()}${manche(id, L)}`;
export const ombreIndex = () => silhouette(1);

export const crayon = (L = 420, e = 30) => { const a = L - e * 2.3; return `${P('gl-om', `M0 0H${a}L${L} ${n(e / 2)}L${a} ${e}H0Z`, ' transform="translate(-9 12)"')}${P('gl-cr-g', `M0 0H${n(e * .8)}V${e}H0Q${n(-e * .35)} ${n(e / 2)} 0 0Z`)}${P('gl-cr-b', `M${n(e * .8)} 0H${n(e * 1.7)}V${e}H${n(e * .8)}Z`)}${P('gl-cr-1', `M${n(e * 1.7)} 0H${a}V${n(e * .34)}H${n(e * 1.7)}Z`)}${P('gl-cr-2', `M${n(e * 1.7)} ${n(e * .34)}H${a}V${n(e * .7)}H${n(e * 1.7)}Z`)}${P('gl-cr-3', `M${n(e * 1.7)} ${n(e * .7)}H${a}V${e}H${n(e * 1.7)}Z`)}${P('gl-cr-p', `M${a} 0L${L} ${n(e / 2)}L${a} ${e}Q${n(a - e * .35)} ${n(e * .84)} ${a} ${n(e * .7)}Q${n(a - e * .4)} ${n(e / 2)} ${a} ${n(e * .34)}Q${n(a - e * .35)} ${n(e * .16)} ${a} 0Z`)}${P('gl-cr-m', `M${n(L - e * .72)} ${n(e * .34)}L${L} ${n(e / 2)}L${n(L - e * .72)} ${n(e * .66)}Z`)}`; };

const BANDE = `M62 92V15${Array.from({ length: 8 }, (_, i) => `L${68 + i * 12} 9L${74 + i * 12} 15`).join('')}V92Z`, CORPS = 'M26 76H214Q226 76 226 88V142H14V88Q14 76 26 76Z';
export const laMachine = (fantome = 0) => svg('0 0 240 150', `<g class="ma">${fantome ? P('ma-c', CORPS) + P('ma-c', BANDE.replace(/V92Z$/, 'V76').replace(/^M62 92/, 'M62 76')) : `${P('ma-o', 'M4 86H210V150H4Z')}${P('ma-p', BANDE)}${P('ma-t', b(74, 25, 40, 6))}${P('ma-l', [0, 1, 2].map((i) => b(88, 38 + i * 12, 30, 5) + b(130, 38 + i * 12, 16, 5)).join(''))}${P('ma-h', [0, 1, 2].map((i) => b(74, 36.500 + i * 12, 7, 8)).join(''))}${P('ma-c', CORPS)}${P('ma-c2', 'M26 76H214Q226 76 226 88V90H14V88Q14 76 26 76Z')}${P('ma-f', 'M52 80H168V87H52Z')}${P('ma-k', [0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => `M${32 + c * 20} ${100 + r * 13}h14v8h-14Z`).join('')).join(''))}${P('ma-e', 'M146 99H212V130H146Z')}${P('ma-h', b(154, 105, 13, 19))}`}</g>`, 'gl-mac');

let nt = 0; garde(() => nt, (v) => { nt = v; });
export const trou = (w, h, contenu = '', { forme = 'ticket', N, a, z = [.93, .86, .8], cx = w / 2, cy = h / 2, levre = 5, fond = 'gl-tf' } = {}) => { const id = `gl-tr${++nt}`, d = contour(forme, w, h, { ...(N ? { N } : {}), ...(a ? { a } : {}) }), G = `M${-w} ${-h}H${2 * w}V${2 * h}H${-w}Z`;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>${levre ? `<path class="gl-lv" d="${d}" stroke-width="${levre * 2}"/>` : ''}<g clip-path="url(#${id})">${P(fond, `M0 0H${w}V${h}H0Z`)}${contenu}${z.map((e, i) => `<g transform="translate(${n(cx)} ${n(cy)}) scale(${e}) translate(${n(-cx)} ${n(-cy)})">${`<path class="gl-f${i + 1}" fill-rule="evenodd" d="${G}${d}"/>`}${P(`gl-f${i + 1}o`, `M${-w} ${-h}H${2 * w}L${w} 0H0ZM${2 * w} ${-h}V${2 * h}L${w} ${h}V0Z`, ` clip-path="url(#${id}h)"`)}</g>`).reverse().join('')}</g><clipPath id="${id}h"><path clip-rule="evenodd" d="${G}${d}"/></clipPath>`; };

let nm = 0; garde(() => nm, (v) => { nm = v; });
const mancheSombre = (L) => { const d = bordManche(L, { de: 34 }); return `<path class="gl-ms" d="${d}"/><path class="gl-ms2" d="M-49 60Q0 52 49 60L52 92Q0 84 -50 92Z"/><path class="gl-mp" d="M-47 34Q0 25 47 34L49 66Q0 57 -49 66Z"/><circle class="gl-mb" cx="30" cy="48" r="4"/>`; };
export const ecrit = ({ L = 330, e = 21, angle = 226, qui = 'raye', bras = 1000 } = {}) => { const px = -36, py = -66, r = angle * Math.PI / 180, av = 92, tx = px + Math.cos(r) * av, ty = py + Math.sin(r) * av, id = `gl-ec${++nm}`;
  const dessous = tientDessous().replace(/^<g class="ri-om" transform="[^"]*">([\s\S]*?)<\/g>/, (_, x) => `<g class="gl-omb" transform="translate(-20 17) scale(-1 1)">${x}</g>`), haut = tientDessus(), i = haut.indexOf('<g transform="translate(-50 112) rotate(7)">'), pouce = haut.slice(0, i);
  const m = qui === 'raye' ? manche(id, bras, { de: 34, pose: 8 }) : mancheSombre(bras), M = `<g transform="translate(-50 112) rotate(7)">${m}</g></g>`;
  return `<g transform="translate(${n(-tx)} ${n(-ty)})">${dessous}<g transform="translate(${n(tx)} ${n(ty)}) rotate(${angle}) translate(${-L} ${-e / 2})">${crayon(L, e).replace(/<path class="gl-om"[^>]*>/, '')}</g>${pouce.replace(/ri-mp/g, `${id}p`)}${M}</g>`; };
