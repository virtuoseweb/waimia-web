import fs from 'node:fs'; import { affiche } from '../bin/affiche.mjs';
const CADRES = JSON.parse(fs.readFileSync(new URL('./cadrages.json', import.meta.url), 'utf8'));
const T = { bleu: ['#CFDFF1', '#8FB3E0', 'var(--champ)', 'var(--nuit)', '#FFD86E'], agents: ['#CFC0F6', '#A78FE6', 'var(--champ)', 'var(--nuit)', '#FFE7A3'], apps: ['#FFD86E', '#F2B632', 'var(--champ)', 'var(--nuit)', '#FDFDFB'], conseil: ['#BFE2D0', '#7DB79E', '#0F5A47', 'var(--nuit)', '#FFE7A3'], sites: ['#FFB6A6', '#FF8E79', 'var(--champ)', 'var(--nuit)', '#FFE7A3'] };
const N = { bleu: ['var(--champ)', 'var(--nuit)', 'var(--b52)', '#FDFDFB', '#FFE7A3'], agents: ['#4F3B89', '#2C2358', '#8A72CE', '#FDFDFB', '#FFE7A3'], apps: ['#2A50A9', 'var(--nuit)', '#FFD86E', '#FDFDFB', '#FFE7A3'], conseil: ['#0F5A47', '#0A3D30', '#2F8468', '#FDFDFB', '#FFE7A3'], sites: ['#863130', '#5A1F22', '#FF8E79', '#FDFDFB', '#FFE7A3'] };
const BLEUS = { shape: N.bleu[2], soft: 'var(--b64)', pale: 'var(--b76)' }, VERTS = { shape: N.conseil[2], deep: N.conseil[0], mid: N.conseil[0], soft: 'var(--b64)', pale: 'var(--b76)' }, ENCRES = { bleu: { ...BLEUS, mid: 'var(--champ)' }, agents: BLEUS, sites: BLEUS, apps: { shape: BLEUS.shape }, conseil: VERTS };
const SAUF = {
  'pale:': 'claude-skills-bifurcation integration-claude-v2-jetee n8n-vs-make-v3-deux-ponts pack-skills-essais ia-reponse-appel-offres-pme-amarre',
  'shadow:var(--champ)': 'centralisation-donnees-ecluse charte-ia-piscine claude-code-entreprise-sas claude-plugins-tailleur combien-coute-un-agent-ia-pme-barriere comptes-ia-ordinateur-allume finance-comptabilite-v3-double-cle formation-make-v3-passerelle portail-client-porte-cle prospection-linkedin-epreuves refonte-logiciel-metier-grue-module rh-v3-boite-lettres',
  'shadow:var(--b52)': 'claude-code-entreprise-nuit',
  'mid:var(--b58)': 'audit-seo-technique-portes ia-artisan-brouette integration-claude-v2-guichets portail-client-porte-cle refonte-logiciel-metier-grue-module',
  'deep:var(--b45)': 'risques-claude-apiculteur',
  'light:var(--b90)': 'forward-deployed-engineer-passerelle',
  'light:var(--champ)': 'cout-claude-pme-sieges prospection-automatisee-v3-longue-vue rh-v3-entonnoir',
};
const encres = (nom, slug) => { const e = { ...ENCRES[nom] }; if (slug) for (const [cas, l] of Object.entries(SAUF)) if (l.split(' ').includes(slug)) { const [r, v] = cas.split(':'); if (v) e[r] = v; else delete e[r]; } return Object.entries(e).map(([k, v]) => `;--a-${k}:${v}`).join(''); };
const CLAIRS = new Set(['automatiser-veille-lentille-ardente', 'ia-artisan-brouette', 'ia-cabinet-alambic', 'ia-cabinet-classeurs', 'ia-e-studio-photo', 'ia-editeur-semis', 'ia-equipe-boite-fiches', 'ia-esn-damier', 'ia-organisme-bassin', 'ia-pme-cordee', 'ia-pme-volant', 'ia-rh-fauteuils', 'ia-sav-bouee', 'landing-page-piste', 'limova-avis-cabine-essayage', 'logiciel-seo-distributeur', 'questionnaire-securite-cadenas', 'refonte-site-arbre', 'registre-maitrise-toise', 'seo-geo-pigeon', 'tableau-de-station-meteo', 'veille-reglementaire-sismographe', 'webflow-vs-trois-barques']);
export const tirage = (nom = 'bleu', heure = 'jour', slug = '') => { const [f, g, s, u, d] = (heure === 'nuit' ? N : T)[nom]; return `--a-field:${f};--a-ground:${g};--a-shape:${s};--a-subject:${u};--a-detail:${d};--a-blue:var(--b64)${heure === 'nuit' ? ';--a-shadow:var(--b90);--a-deep:var(--b76)' : encres(nom, slug)}`; };
const enfants = (t) => { const r = []; let n = 0, d = 0; for (const m of t.matchAll(/<(\/?)([a-zA-Z]+)((?:[^>"]|"[^"]*")*?)(\/?)>/g)) { if (m[1]) { if (!--n) r.push(t.slice(d, m.index + m[0].length)); } else { if (!n) d = m.index; if (m[4]) { if (!n) r.push(m[0]); } else n++; } } return r; };
export function decoupe(slug, { pfx = slug } = {}) {
  const tout = enfants(affiche(slug, { pfx }).replace(/^<svg[^>]*>|<\/svg>$/g, '')), defs = tout.filter((x) => x.startsWith('<defs')).join(''), l = tout.filter((x) => !x.startsWith('<defs'));
  const plein = /^<rect width="1456" height="624" fill="([^"]+)"/.exec(l[0] || ''), clair = CLAIRS.has(slug), fond = !plein ? 'var(--a-field)' : clair && plein[1] === 'var(--a-light)' ? 'var(--a-field)' : plein[1]; if (plein) l.shift();
  let reste = clair && !plein; for (let k = 0; k < l.length; k++) l[k] = l[k].replace(/<rect[^>]*>/g, (r) => { if (/ (?:height|width)="-/.test(r)) return ''; if (reste && +(/ width="([\d.]+)"/.exec(r)?.[1] || 0) >= 1400 && +(/ height="([\d.]+)"/.exec(r)?.[1] || 0) >= 560) { reste = false; return r.replace('var(--a-light)', 'var(--a-field)'); } return r; });
  const i = l.findIndex((x) => /^<rect (?:x="0" )?y="\d+" width="1456" height="\d+" fill="var\(--a-ground\)"/.test(x)), y = i >= 0 ? +/y="(\d+)"/.exec(l[i])[1] : 0;
  return { defs, fond, y, ciel: i > 0 ? l.slice(0, i).join('') : '', sol: i >= 0 ? `<rect x="-3000" y="${y}" width="7456" height="3000" fill="var(--a-ground)"/>` : '', scene: l.slice(i + 1).join('') };
}
const foyer = (c, f) => { const p = [...(c[5] || '')].map((x) => parseInt(x, 36)); if (!p.length) return Math.max(0, Math.min(1456 - f, (c[0] + c[1] - f) / 2)); let b = 0, m = -1e9; const mil = (c[0] + c[1]) / 2; for (let x = 0; x <= 1456 - f; x += 13) { const i = x / 26, j = (x + f) / 26 - .001; let s = 0; for (let k = Math.floor(i); k <= j; k++) s += p[k]; s -= 1.6 * ((x > 6 ? p[Math.floor(i)] : 0) + (x < 1450 - f ? p[Math.floor(j)] : 0)) + Math.abs(x + f / 2 - mil) / 90; if (s > m) { m = s; b = x; } } return b; };
export function theatre({ slug, pfx = slug, ratio = 1.6, nom = 'bleu', heure = 'jour', zoom = 1.13, id = '', cadre = '' }) {
  const c = CADRES[slug]; if (!c) throw new Error('affiche inconnue : ' + slug); const { defs, fond, y, ciel, sol, scene } = decoupe(slug, { pfx });
  const [x0, x1] = c, large = x1 - x0, fen = Math.min(1456, Math.max(624 * Math.min(ratio, 1456 / 624), Math.min(large + 60, 760))), longe = cadre !== 'foyer' && large > fen + 70, borne = (v) => Math.max(0, Math.min(1456 - fen, v));
  const a = longe ? borne(x0 - 20) : cadre === 'foyer' && large > fen - 40 ? foyer(c, fen) : borne((x0 + x1) / 2 - fen / 2), z = longe ? borne(x1 + 20 - fen) : a, r = longe ? foyer(c, fen) : a, pc = (v) => `${+(-v / 14.56).toFixed(3)}%`, k = longe ? 1.02 : zoom, cx = longe || cadre === 'foyer' ? (z + fen / 2) : (x0 + x1) / 2;
  const plan = (n, t, va, vz, kz) => (t ? `<svg class="ap ap-${n}" viewBox="0 0 1456 624" style="--a:${pc(va)};--z:${pc(vz)};--r:${pc(r)};--k:${kz}" focusable="false">${t}</svg>` : '');
  return `<div class="theatre${longe ? ' th-longe' : ''}"${id ? ` id="${id}"` : ''} style="${tirage(nom, heure, slug)};--fd:${fond};--fen:${+fen.toFixed(1)};--ratio:${ratio};--ox:${+(cx / 14.56).toFixed(2)}%;--oy:${+((y || 470) / 6.24).toFixed(2)}%" aria-hidden="true">${plan(1, defs + ciel, a + (z - a) * .3, z, 1 + (k - 1) * .3)}${plan(2, sol, a, z, 1)}${plan(3, scene, a, z, k)}</div>`;
}
export const cssTheatre = `
.theatre{position:relative;overflow:hidden;overflow:clip;aspect-ratio:var(--ratio);background:var(--fd,var(--a-field));container-type:size}
.ap{position:absolute;bottom:var(--bas,0);left:0;width:calc(1456/var(--fen)*100cqw);height:auto;aspect-ratio:1456/624;overflow:visible;transform-origin:var(--ox) var(--oy);transform:translateX(var(--r))}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){.ap{animation:ap-ouvre linear both;animation-timeline:var(--th-frise,scroll(root block));animation-range:var(--th-de,0) var(--th-a,90vh)}@keyframes ap-ouvre{from{transform:translateX(var(--a)) scale(1)}to{transform:translateX(var(--z)) scale(var(--k))}}}}
`;
