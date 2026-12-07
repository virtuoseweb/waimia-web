#!/usr/bin/env node
/**
 * check-page-gabarit.mjs : chaque page publiée déclare son gabarit (tâche O1, pack SEO/GEO).
 *
 * Source unique : les entrées de src/data/page-recipes.json qui portent un champ `gabarit`
 * (G1 à G11). Leur `route` est un motif (`/blog/<slug>` : un segment) ou une liste de routes
 * exactes (hubs G9). Chaque URL doit correspondre à exactement UN gabarit.
 *
 * Source des URL :
 *   1. `dist/client/**\/index.html` (ou le dossier donné par --dist) : le parc réellement publié ;
 *   2. à défaut de dist, repli APPROXIMATIF sur les collections : un fichier
 *      src/content/<collection>/**\/<nom>.(json|md|mdx) donne `<préfixe de route>/<nom>` ; les hubs
 *      viennent de leurs routes exactes. Les pages hors collection (légales, contact…) n'y sont pas.
 *      Le mode utilisé est imprimé en tête.
 *
 * Sortie : 0 toutes les URL ont un gabarit unique · 1 au moins une URL sans gabarit ou ambiguë ·
 * 2 recettes ou source d'URL inutilisables. Aucune page n'est modifiée.
 * Usage : node scripts/check-page-gabarit.mjs [--dist <dossier>]
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

/** Gabarits déclarés (entrées de recettes avec `gabarit`), motif de route compilé. */
export function loadGabarits(recipes) {
  return recipes.filter((r) => r.gabarit).map((r) => ({ ...r, motifs: [].concat(r.route).map(compile) }));
}

function compile(route) {
  const source = route
    .replace(/\/$/, '')
    .split('/')
    .map((seg) => (seg === '<slug>' ? '[^/]+' : seg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
    .join('/');
  return new RegExp(`^${source || '/'}$`);
}

/** Normalise une URL en chemin sans barre finale (« / » reste « / »). */
export const normalise = (url) => {
  const path = url.split(/[?#]/)[0];
  return path.length > 1 ? path.replace(/\/+$/, '') : path || '/';
};

/** Gabarits (codes) auxquels une URL se rattache : 0 = sans gabarit, 2 ou plus = ambiguë. */
export function matchGabarits(url, gabarits) {
  const path = normalise(url);
  return gabarits.filter((g) => g.motifs.some((re) => re.test(path))).map((g) => g.gabarit);
}

/** Classe des URL : rattachées, sans gabarit, ambiguës. */
export function classify(urls, gabarits) {
  const rattachees = [];
  const sans = [];
  const ambigues = [];
  for (const url of urls) {
    const found = matchGabarits(url, gabarits);
    if (found.length === 1) rattachees.push([url, found[0]]);
    else if (found.length === 0) sans.push(url);
    else ambigues.push([url, found]);
  }
  return { rattachees, sans, ambigues };
}

function walk(dir, keep, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, keep, out);
    else if (keep(f)) out.push(p);
  }
  return out;
}

/** URL publiées lues dans un dossier de build (index.html de chaque route). */
export function urlsFromDist(dist) {
  return walk(dist, (f) => f === 'index.html')
    .map((p) => '/' + relative(dist, dirname(p)).split('\\').join('/'))
    .map((u) => (u === '/.' ? '/' : u))
    .sort();
}

/** Repli : URL déduites des collections et des routes exactes des hubs (approximatif). */
export function urlsFromCollections(gabarits, contentRoot) {
  const urls = new Set();
  for (const g of gabarits) {
    for (const route of [].concat(g.route)) {
      if (!route.includes('<slug>')) { urls.add(route); continue; }
      const dir = join(contentRoot, g.collection || '');
      if (!g.collection || !existsSync(dir)) continue;
      for (const file of walk(dir, (f) => /\.(json|mdx?)$/.test(f))) {
        const name = file.replace(/^.*\//, '').replace(/\.(json|mdx?)$/, '');
        if (name.startsWith('_') || name.startsWith('template-') || name === 'hub') continue;
        urls.add(route.replace('<slug>', name));
      }
    }
  }
  return [...urls].sort();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const i = process.argv.indexOf('--dist');
  const dist = i > -1 ? process.argv[i + 1] : join(ROOT, 'dist/client');
  const recipes = JSON.parse(readFileSync(join(ROOT, 'src/data/page-recipes.json'), 'utf8')).recipes;
  const gabarits = loadGabarits(recipes);
  if (gabarits.length === 0) { console.error('aucun gabarit (champ `gabarit`) dans src/data/page-recipes.json'); process.exit(2); }

  let urls;
  let mode;
  if (dist && existsSync(dist)) {
    urls = urlsFromDist(dist);
    mode = `dist : ${dist}`;
  } else {
    urls = urlsFromCollections(gabarits, join(ROOT, 'src/content'));
    mode = 'collections (repli approximatif : dist absent)';
  }
  if (urls.length === 0) { console.error(`aucune URL lue (${mode})`); process.exit(2); }

  const { rattachees, sans, ambigues } = classify(urls, gabarits);
  console.log(`Source des URL : ${mode}`);
  console.log(`${urls.length} URL · ${rattachees.length} rattachée(s) · ${sans.length} sans gabarit · ${ambigues.length} ambiguë(s)`);
  const parGabarit = {};
  for (const [, g] of rattachees) parGabarit[g] = (parGabarit[g] || 0) + 1;
  console.log(Object.entries(parGabarit).sort((a, b) => a[0].localeCompare(b[0], 'fr', { numeric: true })).map(([g, n]) => `${g}: ${n}`).join(' · '));
  for (const u of sans) console.log(`SANS GABARIT  ${u}`);
  for (const [u, g] of ambigues) console.log(`AMBIGUË       ${u} : ${g.join(', ')}`);
  process.exit(sans.length || ambigues.length ? 1 : 0);
}
