#!/usr/bin/env node
/**
 * check-page-similarity.mjs : similarité de texte entre pages commerciales (tâche R8, pack SEO/GEO).
 *
 * Pages commerciales = /services/<slug>, /offres/<slug>, /lp/<slug> dans `dist/client`.
 * Texte = contenu de <main> (sinon <body>), sans script, style, svg, noscript ; balises retirées.
 * Mesure = indice de Jaccard entre les ensembles de « shingles » de TAILLE_SHINGLE mots consécutifs
 * (minuscules, ponctuation retirée).
 *
 * AVERTISSEMENT SEULEMENT (avertissement avant blocage) : sortie 0 même si des paires dépassent
 * le seuil ; sortie 2 seulement si le dossier de build est absent ou sans page commerciale.
 * Usage : node scripts/check-page-similarity.mjs [--dist <dossier>] [--seuil 0.35]
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
/** Mots par shingle : 5 est assez long pour ignorer le vocabulaire commun, assez court pour les phrases proches. */
export const TAILLE_SHINGLE = 5;
/** Seuil de Jaccard au-dessus duquel une paire est signalée (0,35 : plus d'un tiers des suites de 5 mots en commun). */
export const SEUIL = 0.35;
export const COMMERCIALE = /^\/(services|offres|lp)\/[^/]+$/;

export function texteDeHtml(html) {
  const main = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? html.match(/<body\b[\s\S]*<\/body>/i)?.[0] ?? html;
  return main
    .replace(/<(script|style|svg|noscript)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

export function shingles(texte, n = TAILLE_SHINGLE) {
  const mots = texte.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  const out = new Set();
  for (let i = 0; i + n <= mots.length; i += 1) out.add(mots.slice(i, i + n).join(' '));
  return out;
}

export function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let commun = 0;
  for (const s of a.size < b.size ? a : b) if ((a.size < b.size ? b : a).has(s)) commun += 1;
  return commun / (a.size + b.size - commun);
}

/** Paires de pages `{url: texte}` dont la similarité atteint le seuil, de la plus proche à la moins proche. */
export function pairesSimilaires(pages, seuil = SEUIL) {
  const noms = Object.keys(pages);
  const sh = Object.fromEntries(noms.map((u) => [u, shingles(pages[u])]));
  const paires = [];
  for (let i = 0; i < noms.length; i += 1) {
    for (let j = i + 1; j < noms.length; j += 1) {
      const s = jaccard(sh[noms[i]], sh[noms[j]]);
      if (s >= seuil) paires.push([noms[i], noms[j], s]);
    }
  }
  return paires.sort((x, y) => y[2] - x[2]);
}

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (f === 'index.html') out.push(p);
  }
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const arg = (nom) => { const i = process.argv.indexOf(nom); return i > -1 ? process.argv[i + 1] : undefined; };
  const dist = arg('--dist') ?? join(ROOT, 'dist/client');
  const seuil = Number(arg('--seuil') ?? SEUIL);
  if (!existsSync(dist)) { console.error(`dossier de build absent : ${dist}`); process.exit(2); }
  const pages = {};
  for (const p of walk(dist)) {
    const url = '/' + relative(dist, dirname(p)).split('\\').join('/');
    if (COMMERCIALE.test(url)) pages[url] = texteDeHtml(readFileSync(p, 'utf8'));
  }
  const n = Object.keys(pages).length;
  if (n === 0) { console.error(`aucune page commerciale (services, offres, lp) dans ${dist}`); process.exit(2); }
  const paires = pairesSimilaires(pages, seuil);
  console.log(`${n} page(s) commerciale(s) · shingles de ${TAILLE_SHINGLE} mots · seuil ${seuil} · ${paires.length} paire(s) au-dessus (avertissement, non bloquant)`);
  for (const [a, b, s] of paires) console.log(`AVERTISSEMENT  ${s.toFixed(2)}  ${a}  ~  ${b}`);
  process.exit(0);
}
