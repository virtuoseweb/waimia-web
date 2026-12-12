#!/usr/bin/env node
/**
 * gen-section-aggregate.mjs
 * Waimia · Co-location DS (Wave #38, T5) · agrégateur de modules de section
 *
 * MODE « REPLACE ». Chaque type de section vit en module co-localisé `src/sections/<type>/`
 * (`index.ts` + `Component.astro`, schema dans `packages/ds-kernel/src/sections/<type>/schema.ts`).
 * Ce générateur SCANNE ces modules et (re)génère 2 fichiers COMMITÉS, lus par le rendu :
 *
 *   - packages/ds-kernel/src/schemas/sections.generated.ts
 *       réexporte chaque `<camel>Schema` + le discriminatedUnion('type', [...]) en ordre ALPHA
 *       déterministe + les types dérivés (SectionData/SectionType/SectionByType) + l'anchor
 *       wrapper + sectionsArraySchema (API publique de sections.ts préservée).
 *   - src/lib/section-loaders.generated.ts : chargeurs propagés (rendu public, CSS par page).
 *
 * Les démos, métadonnées de catalogue et registres d'outillage ont été retirés le 12/12/2026
 * (décision de Simon : le design se fait en artefact).
 *
 * Méthode : génération PUREMENT TEXTUELLE par scan du système de fichiers (0 import() runtime :
 * les modules importent astro:content + .astro). Déterministe, idempotent, tri alphabétique,
 * 0 timestamp, 0 U+2014 (rule 58). Le gate `check:section-aggregate` régénère en mémoire et
 * compare au commité (clone de check-token-lock).
 *
 * Lancement : `node scripts/gen-section-aggregate.mjs` (ou `npm run gen:section-aggregate`).
 */

import fs from 'node:fs';
import path from 'node:path';

const repoRoot = process.cwd();
// #40 T3 etape 2 : le CONTRAT (schemas/sections.generated.ts + schema.ts co-localises +
// _shared) vit dans le package @waimia/ds-kernel ; les chargeurs de rendu restent cote app.
const KERNEL_DIR = path.join(repoRoot, 'packages/ds-kernel/src');
// Les MODULES co-localises (index.ts + Component.astro) restent cote app ;
// seul leur schema.ts a ete deplace dans le kernel (packages/ds-kernel/src/sections/<id>/schema.ts).
const MODULES_DIR = path.join(repoRoot, 'src/sections');
const ORDER_FILE = path.join(repoRoot, 'scripts/section-order.json');
const IGNORED_DIRS = new Set(['_shared']);

const camel = (kebab) => kebab.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());

// Ordre CANONIQUE des chargeurs = ordre historique d'insertion, fige dans
// scripts/section-order.json (T5) : la sortie generee reste stable d'un lot a l'autre.
// L'union de schema reste alpha (set, ordre non observable). Tout module hors de cet ordre (ajout/suppression futur) fait echouer le gate
// avec un message clair → on met a jour section-order.json sciemment.
function canonicalOrder(discovered) {
  const order = JSON.parse(fs.readFileSync(ORDER_FILE, 'utf8'));
  const orderSet = new Set(order);
  const discSet = new Set(discovered);
  const missingFromOrder = discovered.filter((id) => !orderSet.has(id));
  const missingFromDisc = order.filter((id) => !discSet.has(id));
  if (missingFromOrder.length || missingFromDisc.length) {
    let msg = 'gen-section-aggregate : desync entre les modules et scripts/section-order.json.\n';
    if (missingFromOrder.length) msg += `  modules SANS entree dans section-order.json : ${missingFromOrder.join(', ')}\n`;
    if (missingFromDisc.length) msg += `  entrees section-order.json SANS module : ${missingFromDisc.join(', ')}\n`;
    msg += '  → ajoute/retire l\'id dans scripts/section-order.json (a la position voulue), puis regenere.';
    throw new Error(msg);
  }
  return order; // ordre figé, tous les modules présents
}

// ─── Découverte des modules co-localisés (alpha-déterministe) ───
function discoverModules() {
  if (!fs.existsSync(MODULES_DIR)) return [];
  const out = [];
  for (const entry of fs.readdirSync(MODULES_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory() || IGNORED_DIRS.has(entry.name)) continue;
    if (!fs.existsSync(path.join(MODULES_DIR, entry.name, 'index.ts'))) continue;
    out.push(entry.name);
  }
  out.sort((a, b) => a.localeCompare(b, 'en'));
  return out;
}

// Bandeau d'avertissement « fichier généré » (identique sur les 2 sorties).
function banner(rel) {
  return (
    `// ⚠️ FICHIER GENERE - NE PAS EDITER A LA MAIN.\n` +
    `// Source : scripts/gen-section-aggregate.mjs (Wave #38 T5, mode REPLACE).\n` +
    `// Régénérer : \`npm run gen:section-aggregate\`. Gate : \`npm run check:section-aggregate\`.\n` +
    `// (${rel})\n\n`
  );
}

// ─── 1. sections.generated.ts ───
function genSchemas(ids) {
  let out = banner('packages/ds-kernel/src/schemas/sections.generated.ts');
  out += `import { z } from 'zod';\n\n`;
  // Réexport des schemas de chaque module sous le nom historique `<camel>Schema`.
  for (const id of ids) {
    out += `import { schema as ${camel(id)}Schema } from '../sections/${id}/schema';\n`;
  }
  out += `\nexport {\n`;
  for (const id of ids) out += `  ${camel(id)}Schema,\n`;
  out += `};\n\n`;
  // discriminatedUnion (ordre alpha déterministe).
  out += `export const sectionSchema = z.discriminatedUnion('type', [\n`;
  for (const id of ids) out += `  ${camel(id)}Schema,\n`;
  out += `]);\n\n`;
  out += `export type SectionData = (typeof sectionSchema)['_output'];\n\n`;
  // anchor wrapper + sectionsArraySchema (préserve l'API publique de sections.ts).
  out += `const sectionWithAnchorSchema = z.intersection(\n`;
  out += `  sectionSchema,\n`;
  out += `  z.object({\n`;
  out += `    anchor: z\n`;
  out += `      .string()\n`;
  out += `      .regex(/^[a-z0-9-]+$/, 'anchor doit etre un slug kebab-case (a-z, 0-9, tirets)')\n`;
  out += `      .optional(),\n`;
  out += `    expand: z.boolean().optional(),\n`;
  out += `  }),\n`;
  out += `);\n\n`;
  out += `export const sectionsArraySchema = z.array(sectionWithAnchorSchema).default([]);\n\n`;
  out += `export type SectionType = SectionData['type'];\n`;
  out += `export type SectionByType<T extends SectionType> = Extract<SectionData, { type: T }>;\n`;
  return out;
}

// ─── 2bis. section-loaders.generated.ts ───
// Chargeurs `index.ts?astroPropagatedAssets` (cf src/lib/lazy-section.ts) : frontière CSS
// d'Astro, les styles d'une section ne sont injectés que sur les pages qui la rendent. Le
// drapeau va sur index.ts et JAMAIS sur Component.astro : le plugin Astro recompilerait le
// module synthétique comme un composant (scripts cassés, cache de compilation pollué).
function genLoaders(ids) {
  let out = banner('src/lib/section-loaders.generated.ts');
  out += `import type { SectionType } from '@waimia/ds-kernel';\n`;
  out += `import type { SectionLoader } from './lazy-section';\n`;
  out += `\nexport const SECTION_LOADERS: Record<SectionType, SectionLoader> = {\n`;
  for (const id of ids) {
    out += `  '${id}': () => import('../sections/${id}/index.ts?astroPropagatedAssets'),\n`;
  }
  out += `};\n`;
  return out;
}

export function buildGenerated() {
  const alphaIds = discoverModules(); // ordre alpha déterministe (union de schema)
  if (alphaIds.length === 0) throw new Error('gen-section-aggregate (REPLACE) : 0 module trouvé dans src/sections/<type>/.');
  const orderedIds = canonicalOrder(alphaIds); // ordre historique des chargeurs (sortie stable)
  // Le contrat (union Zod) vit dans le KERNEL ; les chargeurs de rendu, côté APP.
  return {
    'packages/ds-kernel/src/schemas/sections.generated.ts': genSchemas(alphaIds),
    'src/lib/section-loaders.generated.ts': genLoaders(orderedIds),
    ids: alphaIds,
  };
}

function main() {
  const built = buildGenerated();
  const { ids, ...files } = built;
  for (const [rel, content] of Object.entries(files)) {
    fs.writeFileSync(path.join(repoRoot, rel), content);
  }
  console.log(`gen-section-aggregate (REPLACE) : ${ids.length} modules agrégés.`);
  for (const rel of Object.keys(files)) console.log('  écrit ' + rel);
}

// Exécuté en CLI (pas seulement importé par le gate).
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
