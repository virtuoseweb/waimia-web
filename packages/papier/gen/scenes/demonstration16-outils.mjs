import { lignesDe } from '../../kit-v15/lignes.mjs';
import { garde } from '../../kit-v15/compteurs.mjs';
export const n = (x) => +x.toFixed(2);
const AN = 'M48.99 10A50 50 0 1 1 48.99 -10L28.28 -10A30 30 0 1 0 28.28 10Z';
export const anneau = (o = 0, c = '') => `<svg class="oc-an${c ? ` ${c}` : ''}" viewBox="-50 -50 100 100" aria-hidden="true" focusable="false"><circle class="f" r="32"/><path style="--o:${o}deg" d="${AN}"/></svg>`;
export const anneauG = (x, y, d, o = 0, c = '') => `<g class="oc-ag ${c}" transform="translate(${n(x)} ${n(y)}) scale(${n(d / 100)})"><circle class="f" r="32"/><path style="--o:${o}deg" d="${AN}"/></g>`;
export const TOURS = [0, 90, 180, 270, 45, 225, 135, 315];
const FORMES = { ronde: '<circle cx="-31" r="21"/><circle cx="31" r="21"/><path d="M-10 -4Q0 -13 10 -4M-52 -4L-60 -10M52 -4L60 -10"/>', carree: '<rect x="-54" y="-18" width="44" height="35" rx="8"/><rect x="10" y="-18" width="44" height="35" rx="8"/><path d="M-10 -8H10M-54 -10L-61 -13M54 -10L61 -13"/>', papillon: '<path d="M-60 -20Q-34 -22 -10 -13Q-6 16 -31 18Q-54 18 -60 -20ZM60 -20Q34 -22 10 -13Q6 16 31 18Q54 18 60 -20ZM-10 -9Q0 -14 10 -9"/>' };
export const monture = (f, x, y, e = 1, c = '') => `<g class="oc-mo ${c}" transform="translate(${n(x)} ${n(y)}) scale(${e})">${FORMES[f]}</g>`;
const vues = new Map(), T0 = 60.6; garde(vues);
export const largeEm = (t) => { if (!vues.has(t)) { const s = `I ${t}`; let a = 0, b = 90 * (s.length + 3); while (b - a > .4) { const c = (a + b) / 2; if (lignesDe(s, 100, c, 800) > 1) a = c; else b = c; } vues.set(t, (b - T0) / 100); } return vues.get(t); };
const FAIBLE = /^(?:à|a|de|du|des|le|la|les|un|une|en|et|ou|où|au|aux|se|sa|son|ses|ce|sur|par|pour|dans|avec|sans|qui|que|dont|votre|vos|notre|nos|leur|leurs|mon|ma|mes|cet|cette|ces|chaque|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|\d+|[ldcsnmj]’)$/i;
const faible = (x) => { const m = x.split(' ').at(-1); return FAIBLE.test(m) && m !== 'qui'; };
export function coupes(mots, k) {
  let mieux = null; const va = (i, l) => { if (l.length === k - 1) { const L = [...l, mots.slice(i).join(' ')], w = L.map(largeEm), cout = Math.max(...w) + L.slice(0, -1).reduce((s, x) => s + (faible(x) ? 1.6 : 0), 0) + (w[0] > Math.max(...w) - .4 && k > 1 ? .3 : 0) + (w.at(-1) < Math.max(...w) * .42 ? 1.2 : 0); if (!mieux || cout < mieux.cout) mieux = { L, w, cout, faible: L.slice(0, -1).some(faible) }; return; }
    for (let j = i + 1; j <= mots.length - (k - 1 - l.length); j++) va(j, [...l, mots.slice(i, j).join(' ')]); };
  if (mots.length >= k) va(0, []); return mieux;
}
export function grandTitre(texte, l, h, { max = 132, il = .95, kmax = 4 } = {}) { const mots = texte.split(' ').filter(Boolean); let r = null; for (let k = 1; k <= Math.min(kmax, mots.length); k++) { const c = coupes(mots, k); if (!c) continue; const t = Math.min(max, (l / Math.max(...c.w)) * .985, h / (k * il)), v = t * (c.faible ? .6 : 1); if (!r || v > r.v * 1.1) r = { L: c.L, em: c.w, t, v }; } return r; }
export const cssOutils = `
.oc-an{display:block;flex:none;overflow:visible}.oc-an .f,.oc-ag .f{fill:var(--an-f,transparent)}.oc-an path,.oc-ag path{fill:var(--an,var(--nuit));rotate:var(--o,0deg)}
.oc-mo{fill:none;stroke:var(--mon,var(--loin));stroke-width:7;stroke-linecap:round;stroke-linejoin:round}
`;
