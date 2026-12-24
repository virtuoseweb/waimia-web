import fs from 'node:fs'; import { P } from '../../kit-v15/couleurs.mjs'; import { tirage, decoupe } from '../../kit-v15/theatre.mjs';
const DE = (t) => Object.fromEntries(t.split(';').map((x) => x.split(/:(.*)/s).slice(0, 2)).filter(([k]) => k.startsWith('--')));
const PAGE = DE(P.vars), faites = new Map(), CADRES = JSON.parse(fs.readFileSync(new URL('../../kit-v15/cadrages.json', import.meta.url), 'utf8'));
export const pose15 = (slug, nom) => `${nom}${slug && (CADRES[slug]?.[2] ?? 99) <= 6 ? ' haut' : ''}`;
const encre = (v, L, n = 0) => { const m = /^var\((--[\w-]+)\)$/.exec(v.trim()); if (!m) return v.trim(); const w = L[m[1]] ?? PAGE[m[1]]; if (w === undefined || n > 8) throw new Error(`affiche15 : encre inconnue ${v}`); return encre(w, L, n + 1); };
export function affiche15(slug, nom = 'bleu', heure = 'jour') {
  const cle = `${slug}|${nom}|${heure}`; if (faites.has(cle)) return faites.get(cle);
  const L = { ...DE(tirage(nom, heure, slug)) }, d = decoupe(slug, { pfx: 'a' }), pris = d.ciel + d.sol + d.scene;
  const defs = d.defs.replace(/<g id="([\w-]+)">[\s\S]*?<\/g>/g, (x, id) => (pris.includes(`#${id}"`) || pris.includes(`#${id})`) || d.defs.replace(x, '').includes(`#${id}"`) ? x : '')).replace(/<defs>\s*<\/defs>/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1456" height="624" viewBox="0 0 1456 624"><path fill="${d.fond}" d="M0 0H1456V624H0Z"/>${defs}${d.ciel}${d.sol.replace('x="-3000"', 'x="0"').replace('width="7456" height="3000"', 'width="1456" height="624"')}${d.scene}</svg>`
    .replace(/var\(--[\w-]+\)/g, (v) => encre(v, L)).replace(/<!--[\s\S]*?-->/g, '').replace(/>\s+</g, '><').replace(/\s{2,}/g, ' ').replace(/(\d\.\d{1,2})\d+/g, '$1');
  if (/var\(/.test(svg)) throw new Error(`affiche15 : une variable reste dans ${slug}`);
  const r = { src: `data:image/svg+xml,${svg.replace(/%/g, '%25').replace(/"/g, "'").replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E').replace(/&(?!\w+;)/g, '%26')}`, fond: encre(d.fond, L), sol: encre('var(--a-ground)', L) };
  faites.set(cle, r); return r; }
