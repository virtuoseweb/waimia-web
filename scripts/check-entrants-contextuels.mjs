#!/usr/bin/env node
/**
 * check-entrants-contextuels.mjs
 * Waimia · garde bloquante (décision Q6, 7 décembre 2026) : toute page indexable
 * doit recevoir au moins 3 liens contextuels entrants, de 3 pages sources distinctes.
 *
 * Usage : node scripts/check-entrants-contextuels.mjs [--dist <dir>]
 *         [--reference <fichier>] [--ecrire-reference]
 *
 * Définition du lien contextuel : celle de check-maillage.mjs (analyserHtml) :
 * dans <main>, hors navigation, gabarit et blocs de maillage répétés.
 * Page indexable : présente au sitemap servi, sans noindex ni refresh.
 * Seules les sources indexables comptent, une source compte une fois, la page
 * ne se compte pas elle-même. Les redirections ne sont pas suivies : un lien vers
 * une URL redirigée ne compte pas pour la cible.
 *
 * Dette existante : scripts/data/entrants-contextuels-reference.json fige les pages
 * sous le seuil avec leur compte. Échec (code 1) si :
 *   - une page indexable hors référence a moins de 3 sources ;
 *   - une page de la référence perd des sources (cliquet) ;
 *   - une page de la référence atteint 3 sources ou n'existe plus (retirer l'entrée).
 * La référence ne peut donc que décroître. Code 2 si dist ou sitemap illisible.
 */

import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { analyserHtml, cheminDePage, cheminInterne, lireSitemap, parcourirHtml } from './check-maillage.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const SEUIL = 3;
const REFERENCE_DEFAUT = join(ROOT, 'scripts', 'data', 'entrants-contextuels-reference.json');
const collator = new Intl.Collator('fr');
const alpha = (a, b) => collator.compare(a, b);

export class ErreurLecture extends Error {}

/** Compte des sources contextuelles distinctes de chaque page indexable. */
export function compter(dist) {
  if (!existsSync(dist) || !statSync(dist).isDirectory()) throw new ErreurLecture(`dist absent : ${dist}`);
  const fichiers = parcourirHtml(dist);
  if (fichiers.length === 0) throw new ErreurLecture(`0 page HTML dans ${dist}`);
  const sitemap = lireSitemap(dist);
  if (!sitemap) throw new ErreurLecture(`aucun sitemap-*.xml dans ${dist}`);
  if (sitemap.size === 0) throw new ErreurLecture(`sitemap vide dans ${dist}`);

  const pages = new Map();
  for (const f of fichiers) {
    const chemin = cheminDePage(dist, f);
    if (chemin === '/404') continue;
    const a = analyserHtml(readFileSync(f, 'utf8'));
    pages.set(chemin, { ...a, indexable: !a.noindex && !a.refresh && sitemap.has(chemin) });
  }
  const sources = new Map();
  for (const [chemin, p] of pages) if (p.indexable) sources.set(chemin, new Set());
  for (const [source, p] of pages) {
    if (!p.indexable) continue;
    for (const l of p.links) {
      if (l.zone !== 'contextuel') continue;
      const cible = cheminInterne(l.href);
      if (!cible || cible === source || !sources.has(cible)) continue;
      sources.get(cible).add(source);
    }
  }
  return sources;
}

/** Compare les comptes à la référence ; rend la liste des échecs. */
export function juger(sources, reference) {
  const echecs = [];
  const liste = (s) => [...s].sort(alpha);
  for (const [page, s] of [...sources].sort((a, b) => alpha(a[0], b[0]))) {
    const n = s.size;
    const ref = Object.hasOwn(reference, page) ? reference[page] : null;
    if (ref === null) {
      if (n < SEUIL) {
        echecs.push({ page, n, sources: liste(s), message: `${n} source(s) contextuelle(s) pour ${SEUIL} requises. Remède : ajouter un lien contextuel depuis une page du même silo.` });
      }
    } else if (n >= SEUIL) {
      echecs.push({ page, n, sources: liste(s), message: `atteint ${n} sources : retirer l'entrée de la référence (node scripts/check-entrants-contextuels.mjs --ecrire-reference après build, ou supprimer la clef).` });
    } else if (n < ref) {
      echecs.push({ page, n, sources: liste(s), message: `a perdu des sources (${ref} dans la référence, ${n} maintenant). Remède : ajouter un lien contextuel depuis une page du même silo.` });
    }
  }
  for (const page of Object.keys(reference).sort(alpha)) {
    if (!sources.has(page)) {
      echecs.push({ page, n: 0, sources: [], message: `n'existe plus ou n'est plus indexable : retirer l'entrée de la référence.` });
    }
  }
  return echecs;
}

export function lireReference(fichier) {
  if (!existsSync(fichier)) throw new ErreurLecture(`référence absente : ${fichier}`);
  try {
    const j = JSON.parse(readFileSync(fichier, 'utf8'));
    if (!j || typeof j.pages !== 'object' || Array.isArray(j.pages)) throw new Error('clef pages absente');
    return j.pages;
  } catch (e) {
    throw new ErreurLecture(`référence illisible (${fichier}) : ${e.message}`);
  }
}

export function construireReference(sources) {
  const pages = {};
  for (const [page, s] of [...sources].sort((a, b) => alpha(a[0], b[0]))) if (s.size < SEUIL) pages[page] = s.size;
  return { seuil: SEUIL, pages };
}

function lireArgs(argv) {
  const o = { ecrire: false };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--ecrire-reference') o.ecrire = true;
    else if (k === '--dist' || k === '--reference') o[k.slice(2)] = argv[++i];
    else throw new ErreurLecture(`option inconnue : ${k}`);
  }
  return o;
}

function main() {
  try {
    const o = lireArgs(process.argv.slice(2));
    const dist = resolve(o.dist || join(ROOT, 'dist', 'client'));
    const fichierRef = resolve(o.reference || REFERENCE_DEFAUT);
    const sources = compter(dist);
    if (o.ecrire) {
      const ref = construireReference(sources);
      writeFileSync(fichierRef, JSON.stringify(ref, null, 2) + '\n');
      const pires = Object.entries(ref.pages).sort((a, b) => a[1] - b[1] || alpha(a[0], b[0]));
      process.stdout.write(`check-entrants : référence écrite (${pires.length} page(s) sous ${SEUIL} sur ${sources.size} indexables) : ${fichierRef}\n`);
      for (const [p, n] of pires.slice(0, 10)) process.stdout.write(`  ${n}  ${p}\n`);
      return;
    }
    const reference = lireReference(fichierRef);
    const echecs = juger(sources, reference);
    if (echecs.length === 0) {
      process.stdout.write(`check-entrants : OK, ${sources.size} pages indexables, ${Object.keys(reference).length} en dette référencée (seuil ${SEUIL}).\n`);
      return;
    }
    process.stderr.write(`check-entrants : ${echecs.length} échec(s), seuil ${SEUIL} liens contextuels entrants.\n`);
    for (const e of echecs) {
      process.stderr.write(`\n  ${e.page} : ${e.message}\n  sources actuelles (${e.n}) : ${e.sources.length ? e.sources.join(', ') : 'aucune'}\n`);
    }
    process.exit(1);
  } catch (err) {
    if (!(err instanceof ErreurLecture)) throw err;
    process.stderr.write(`check-entrants : ${err.message}\n`);
    process.exit(2);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
