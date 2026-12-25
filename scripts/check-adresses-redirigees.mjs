#!/usr/bin/env node
/**
 * check-adresses-redirigees.mjs : aucune adresse redirigée n'est citée là d'où le site se construit, SANS build.
 *
 * Une page retirée garde sa 301, donc rien ne casse quand un lien la vise encore : le visiteur fait un saut de trop, et un pilier
 * de silo ou un guide qui la nomme est ignoré sans erreur. Lit les redirections de src/data/depublished.ts et d'astro.config.mjs,
 * puis les pages en ligne (src/content), les textes et les dessins (packages/papier), les menus, registres et données structurées
 * (src), les documents envoyés par e-mail (private/lead-magnets-src), les fichiers publics et les cibles de la routine SEO.
 * Une adresse composée (`S + 'agents-ia'`) est recomposée. Les commentaires et le contenu des pages retirées ne comptent pas.
 *
 * Usage : node scripts/check-adresses-redirigees.mjs [--racine <dossier>]
 * Exit  : 0 propre · 1 adresse redirigée citée · 2 redirections introuvables.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';

const i = process.argv.indexOf('--racine');
const DEPOT = resolve(import.meta.dirname, '..'), ROOT = i < 0 ? DEPOT : resolve(process.argv[i + 1]);
const ts = createRequire(join(DEPOT, 'package.json'))('typescript');
const K = ts.SyntaxKind;
const lire = (rel) => readFileSync(join(ROOT, rel), 'utf8');
const sous = (dossier, forme) => (existsSync(join(ROOT, dossier)) ? readdirSync(join(ROOT, dossier), { recursive: true }).map((f) => `${dossier}/${f}`).filter((f) => forme.test(f) && !/\/(?:node_modules|\.tmp)\//.test(f)).sort() : []);
const enfants = (n) => { const l = []; ts.forEachChild(n, (x) => { l.push(x); }); return l; };
const arbre = (rel, code) => ts.createSourceFile(rel, code, ts.ScriptTarget.Latest, false, /x$/.test(rel) ? ts.ScriptKind.TSX : /ts$/.test(rel) ? ts.ScriptKind.TS : ts.ScriptKind.JS);
const estTexte = (n) => n && (n.kind === K.StringLiteral || n.kind === K.NoSubstitutionTemplateLiteral);

// ─── Les redirections ───
const VERS = new Map();
/** Les paires d'un objet nommé (constante, ou propriété de l'export par défaut). `prefixe` : les services s'y nomment par leur slug. */
function paires(rel, nom, prefixe = '') {
  if (!existsSync(join(ROOT, rel))) return;
  const va = (n) => {
    if ((n.kind === K.VariableDeclaration || n.kind === K.PropertyAssignment) && n.name.text === nom) {
      let o = n.initializer; while (o?.expression) o = o.expression;
      for (const p of o?.properties || []) {
        const but = p.initializer?.properties ? p.initializer.properties.find((x) => x.name.text === 'destination')?.initializer : p.initializer;
        if (estTexte(but) && !p.name.text.includes('[')) VERS.set(prefixe + p.name.text, prefixe + but.text);
      }
    } else enfants(n).forEach(va);
  };
  va(arbre(rel, lire(rel)));
}
paires('src/data/depublished.ts', 'DEPUBLISHED_SERVICES', '/services/');
paires('src/data/depublished.ts', 'REDIRECTED_PATHS');
paires('astro.config.mjs', 'redirects');
if (!VERS.size) { console.error('✗ aucune redirection lue : src/data/depublished.ts et astro.config.mjs ont-ils changé de forme ?'); process.exit(2); }
const ADRESSE = new RegExp(`(?<![\\w/.-])(?:https://(?:www\\.)?waimia\\.com)?(${[...VERS.keys()].sort((a, b) => b.length - a.length).map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})/?(?![\\w/<-]|\\.\\w)`, 'g');

// ─── Ce qu'on lit ───
// Des listes d'adresses à écarter, les redirections elles-mêmes, et la date de chaque fichier gardé : les nommer est leur métier
const HORS = new Set(['src/data/depublished.ts', 'src/data/sitemap-noindex-exclude.ts', 'src/lib/i18n.ts', 'src/data/lastmod.generated.json']);
const ADMISES = { 'src/data/page-recipes.json': '/offres' /* une note du gabarit */, 'src/lib/internal-mesh.ts': '/formations/formations' /* une route calculée, corrigée aussitôt */ };
const trouvees = new Map();
const note = (rel, code, pos, adresse) => { if (ADMISES[rel] === adresse) return; const ligne = code.slice(0, pos).split('\n').length; trouvees.set(`${rel}:${ligne} ${adresse}`, `${rel}:${ligne}  ${adresse} → ${VERS.get(adresse)}`); };
const cherche = (rel, code, texte, pos = 0) => { for (const m of texte.matchAll(ADRESSE)) if (VERS.has(m[1])) note(rel, code, pos + m.index, m[1]); };

const ROUTES = { services: '/services', blog: '/blog', cases: '/cas-clients', 'cas-usages': '/cas-usages', comparatifs: '/ressources/comparatifs', diagnostics: '/ressources/diagnostics', guides: '/ressources/guides', outils: '/ressources/outils', demonstrations: '/demonstrations', implantations: '/implantations', secteurs: '/secteurs', authors: '/equipe', formations: '/formations' };
const PAR_SLUG = { relatedPosts: '/blog/', relatedCases: '/cas-clients/' };
/** L'adresse d'un contenu ; son `slug` l'emporte sur son nom de fichier, comme dans src/pages. */
function route(rel, d) {
  const [, , collection, ...reste] = rel.split('/'), nom = reste.join('/').replace(/\.json$/, '');
  if (collection === 'audits' || !ROUTES[collection]) return `/${nom}`;
  return `${ROUTES[collection]}/${(collection !== 'formations' && d.slug) || nom}`;
}
function contenu(rel) {
  const code = lire(rel), d = JSON.parse(code);
  if (VERS.has(route(rel, d))) return;
  cherche(rel, code, code);
  const va = (o) => { for (const [cle, v] of Object.entries(o)) {
    if (PAR_SLUG[cle]) { for (const s of v || []) if (VERS.has(PAR_SLUG[cle] + s)) note(rel, code, code.indexOf(`"${s}"`, code.indexOf(`"${cle}"`)), PAR_SLUG[cle] + s); }
    else if (cle === 'ref' && /^cases\//.test(v)) { const a = v.replace('cases', '/cas-clients'); if (VERS.has(a)) note(rel, code, code.indexOf(`"${v}"`), a); }
    else if (v && typeof v === 'object') va(v);
  } };
  va(d);
}
/** Du code : ses chaînes, celles qu'il compose avec une constante du fichier, et les textes de ses balises. */
function programme(rel, code) {
  const sf = arbre(rel, code), constantes = new Map();
  const valeur = (n) => {
    if (estTexte(n)) return n.text;
    if (n.kind === K.Identifier) return constantes.get(n.text);
    if (n.kind === K.BinaryExpression && n.operatorToken.kind === K.PlusToken) { const a = valeur(n.left), b = valeur(n.right); return a === undefined || b === undefined ? undefined : a + b; }
    if (n.kind === K.TemplateExpression) { let r = n.head.text; for (const s of n.templateSpans) { const v = valeur(s.expression); if (v === undefined) return undefined; r += v + s.literal.text; } return r; }
    return undefined;
  };
  const retient = (n) => { if (n.kind === K.VariableDeclaration && n.name.kind === K.Identifier && n.initializer) { const v = valeur(n.initializer); if (v !== undefined) constantes.set(n.name.text, v); } enfants(n).forEach(retient); };
  retient(sf);
  const va = (n) => {
    const compose = n.kind === K.BinaryExpression || n.kind === K.TemplateExpression ? valeur(n) : undefined, d = n.pos < 0 ? 0 : n.getStart(sf);
    if (compose !== undefined) { for (const m of compose.matchAll(ADRESSE)) if (VERS.has(m[1])) note(rel, code, d, m[1]); return; }
    if (estTexte(n) || n.kind === K.JsxText) cherche(rel, code, code.slice(d, n.end), d);
    else if (n.kind === K.TemplateExpression) for (const x of [n.head, ...n.templateSpans.map((s) => s.literal)]) cherche(rel, code, code.slice(x.getStart(sf), x.end), x.getStart(sf));
    enfants(n).forEach(va);
  };
  va(sf);
}
const blanc = (x) => x.replace(/[^\n]/g, ' ');
const sansCommentaires = (code) => code.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|(?<![:"'`\w])\/\/[^\n]*/g, blanc);

const CONTENUS = sous('src/content', /\.json$/);
for (const rel of CONTENUS) contenu(rel);
// Un hub retiré dont les pages vivent encore (/equipe, /demonstrations) : dans le code, son adresse sert à composer les leurs
const vivantes = CONTENUS.map((rel) => route(rel, JSON.parse(lire(rel)))).filter((a) => !VERS.has(a));
for (const a of [...VERS.keys()]) if (vivantes.some((v) => v.startsWith(`${a}/`))) VERS.delete(a);
for (const rel of [...sous('src', /\.(?:tsx?|mjs|js)$/), ...sous('packages/papier', /\.mjs$/), ...sous('private/lead-magnets-src', /\.mjs$/)]) if (!HORS.has(rel)) programme(rel, lire(rel));
for (const rel of sous('src', /\.astro$/)) if (!/\/pages\/(?:.*\/)?_/.test(rel)) { const code = lire(rel); cherche(rel, code, sansCommentaires(code)); }
for (const rel of [...sous('src/data', /\.json$/), ...sous('packages/papier', /\.json$/), ...sous('public', /\.(?:json|txt|xml|svg|html)$/), ...sous('private/lead-magnets-src', /\.(?:txt|md)$/)]) if (!HORS.has(rel)) { const code = lire(rel); cherche(rel, code, code); }
// La routine SEO : la page visée par chaque requête, et par chaque sujet
for (const [rel, liste, cle] of [['docs/seo/keywords.json', 'keywords', 'target'], ['docs/seo/calendrier-editorial.json', 'entries', 'urlCible']]) if (existsSync(join(ROOT, rel))) { const code = lire(rel); for (const x of JSON.parse(code)[liste] || []) if (VERS.has(x[cle])) note(rel, code, code.indexOf(`"${cle}": "${x[cle]}"`), x[cle]); }

const lues = VERS.size;
if (trouvees.size) {
  console.error(`✗ ${trouvees.size} adresse(s) redirigée(s) encore citée(s) : écrire l'adresse d'arrivée, ou retirer le lien.`);
  for (const x of trouvees.values()) console.error(`  ${x}`);
  process.exit(1);
}
console.log(`✓ aucune des ${lues} adresses redirigées n'est citée`);
