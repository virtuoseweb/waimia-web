import { corps, mains, tabouret } from './technologies16-gens.mjs';
const n = (x) => +x.toFixed(1), R = Math.PI / 180, pol = (r, a) => [n(r * Math.cos(a * R)), n(r * Math.sin(a * R))];
export const NIVEAUX = ['R', '1', '2', '3', '4'];
export const svg = (vb, corps, c = '', plus = '') => `<svg${c ? ` class="${c}"` : ''} viewBox="${vb}" aria-hidden="true" focusable="false"${plus}>${corps}</svg>`;

export const cadran = (c = '') => { const an = (i) => 180 + 18 + i * 36, t = [], s = [];
  NIVEAUX.forEach((k, i) => { const [x, y] = pol(101, an(i)); t.push(`<text class="tq-ch" x="${x}" y="${n(y + 11)}" text-anchor="middle">${k}</text>`); });
  for (let i = 0; i <= 20; i++) { const a = 180 + 18 + i * 7.2, g = i % 5 === 0, [x0, y0] = pol(g ? 122 : 127, a), [x1, y1] = pol(136, a); s.push(`<path class="tq-ti${g ? ' tq-tg' : ''}" d="M${x0} ${y0}L${x1} ${y1}"/>`); }
  return svg('-170 -164 340 172', `<path class="tq-ca3" d="M-164 0A164 164 0 0 1 164 0Z"/><path class="tq-ca0" d="M-152 0A152 152 0 0 1 152 0Z"/><path class="tq-ca1" d="M-142 0A142 142 0 0 1 142 0Z"/>${s.join('')}${t.join('')}<path class="tq-ca2" d="M-46 0A46 46 0 0 1 46 0Z"/><g class="tq-aig"><path class="tq-ai" d="M-7 4L-2.800 -74L0 -82L2.800 -74L7 4Z"/><circle class="tq-ai" cy="-48" r="7"/><circle class="tq-ai0" cy="-48" r="3"/></g><circle class="tq-ai" r="17"/><circle class="tq-ai1" r="6"/>`, `tq-cad${c ? ` ${c}` : ''}`); };

const RAIS = [0, 5, 11, 18, 26, 35, 45, 56, 68, 80, 90];
export const vantail = (g) => { const s = g ? -1 : 1, pt = (r, a) => { const [x, y] = pol(r, 90 - a); return `${n(s * x)} ${y}`; }, L = 2400; let d = '';
  for (let i = 0; i < RAIS.length - 1; i += 2) d += `M0 0L${pt(L, RAIS[i])}L${pt(L, RAIS[i + 1])}Z`;
  const arc = (r) => `M${pt(r, 0)}A${r} ${r} 0 0 ${g ? 1 : 0} ${pt(r, 90)}`;
  return svg(`${g ? -700 : 0} 0 700 1000`, `<path class="tq-ra" d="${d}"/><path class="tq-ar" d="${[236, 248, 1180, 1192, 1204].map(arc).join('')}"/>`, 'tq-ma', ` preserveAspectRatio="${g ? 'xMaxYMin' : 'xMinYMin'} slice"`); };

export const croisillons = () => '<span class="tq-mx"></span><span class="tq-mx"></span>';
export const attente = (m) => [0, 1, 2, 3].map((i) => `<span class="tq-f${i}" style="--i:${i}">${corps(i)}${m ? mains(i) : ''}</span>`).join('');
export const siege = () => svg('-100 -350 200 350', `<path class="tq-om2" transform="translate(-14 12)" d="M-82 -330C-60 -342 60 -342 82 -330C92 -324 92 -308 86 -304V-292C60 -284 -60 -284 -86 -292V-304C-92 -308 -92 -324 -82 -330Z"/>${tabouret()}`, 'tq-ta');

export const grille = () => { let d = ''; for (let y = -40; y < 1700; y += 74) d += `M8 ${y}L36 ${y + 37}L8 ${y + 74}M36 ${y}L8 ${y + 37}L36 ${y + 74}M36 ${y}L64 ${y + 37}L36 ${y + 74}M64 ${y}L36 ${y + 37}L64 ${y + 74}`; let r = ''; for (let y = -40; y < 1700; y += 37) for (const x of [8, 36, 64]) r += `M${x - 4} ${y}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z`;
  return svg('0 0 72 1600', `<path class="tq-g0" d="M3 0h10v1600H3ZM31 0h10v1600H31ZM59 0h10v1600H59Z"/><path class="tq-g1" d="${d}"/><path class="tq-g2" d="${r}"/>`, 'tq-gr', ' preserveAspectRatio="xMaxYMin slice"'); };

const LARG = Object.fromEntries('a61 b64 c60 d64 e61 f38 g59 h62 i30 j31 k63 l31 m93 n63 o62 p64 q64 r48 s56 t40 u63 v62 w91 x63 y63 z56 é61 è61 ê61 à61 ç60 ô62 ù63 î30 A75 B69 C72 D75 E61 F59 G74 H77 I46 J61 K75 L59 M96 N78 O77 P70 Q77 R71 S66 T71 U74 V73 W104 X77 Y67 Z65 .31 ,30 :31 ;31 ?58 !30 ’30 -45'.split(' ').map((x) => [x[0], +x.slice(1)]));
export const nu = (h) => h.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, '\u00a0');
export const larg = (t) => [...nu(t)].reduce((s, c) => s + (LARG[c] ?? (/\s/.test(c) ? 19 : 62)) - 2.2, 0) / 100;

export const bouton = (k) => `<span class="tq-b" aria-hidden="true">${NIVEAUX[k]}</span>`;
