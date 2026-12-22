#!/usr/bin/env node
/**
 * check-lead-magnet-silo.mjs · Chaque silo a sa ressource, chaque contenu pointe une ressource qui existe.
 *
 * Source unique : `SILOS[silo].leadMagnet` (src/data/taxonomies.ts), clé de `LEAD_MAGNETS`
 * (src/data/conversion.ts). Échoue si :
 *   1. le `leadMagnet` d'un silo est absent ou n'est pas une clé de LEAD_MAGNETS ;
 *   2. un contenu de src/content/{blog,guides,comparatifs} dont la `category` est un silo porte un
 *      `lead_magnet` qui n'est pas une clé de LEAD_MAGNETS ;
 *   3. un contenu publié à partir du 14 décembre 2026 n'a pas de `lead_magnet` ;
 *   4. un contenu sans `lead_magnet` ne figure pas dans la liste déclarée
 *      scripts/data/lead-magnet-silo-sans-champ.json (dette existante figée) ;
 *   5. la liste déclarée cite un contenu qui a désormais son champ (ou qui n'existe plus) : la liste
 *      ne fait que diminuer, on retire la ligne dans le même commit.
 *
 * Remède : poser `lead_magnet` (clé du silo, `SILOS[category].leadMagnet`) dans le JSON du contenu.
 * Usage : node scripts/check-lead-magnet-silo.mjs · Exit 1 si écart.
 * Test : node --test scripts/tests/check-lead-magnet-silo.test.mjs (racine : variable LEAD_MAGNET_SILO_ROOT).
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.env.LEAD_MAGNET_SILO_ROOT || process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
export const DEPUIS = '2026-12-14';
const COLLECTIONS = ['blog', 'guides', 'comparatifs'];

const taxo = read('src/data/taxonomies.ts');
const silosBlock = taxo.match(/export const SILOS = \{([\s\S]*?)\n\} as const/);
if (!silosBlock) throw new Error('SILOS introuvable dans src/data/taxonomies.ts');
const silos = {};
for (const m of silosBlock[1].matchAll(/^ {2}'?([a-z-]+)'?: \{([\s\S]*?)\n {2}\},?$/gm)) {
  const lm = m[2].match(/^ {4}leadMagnet: '([^']*)'/m);
  silos[m[1]] = lm ? lm[1] : null;
}
if (Object.keys(silos).length === 0) throw new Error('Lecture vide : aucun silo dans SILOS (motif cassé ?).');

const conv = read('src/data/conversion.ts');
const lmBlock = conv.match(/export const LEAD_MAGNETS = \{([\s\S]*?)\n\} as const satisfies/);
if (!lmBlock) throw new Error('LEAD_MAGNETS introuvable dans src/data/conversion.ts');
const keys = new Set([...lmBlock[1].matchAll(/^ {2}['"]([a-z0-9-]+)['"]: \{/gm)].map((m) => m[1]));
if (keys.size === 0) throw new Error('Lecture vide : aucune clé dans LEAD_MAGNETS (motif cassé ?).');

const errors = [];
for (const [silo, key] of Object.entries(silos)) {
  if (!key) errors.push(`Silo « ${silo} » : champ leadMagnet absent de SILOS.`);
  else if (!keys.has(key)) errors.push(`Silo « ${silo} » : leadMagnet « ${key} » n'est pas une clé de LEAD_MAGNETS.`);
}

const declared = JSON.parse(read('scripts/data/lead-magnet-silo-sans-champ.json'));
const declaredSet = new Set(declared.contenus);
if (declaredSet.size !== declared.contenus.length) errors.push('Liste déclarée : doublon.');
const missing = new Set();
let checked = 0;
for (const coll of COLLECTIONS) {
  const dir = path.join(root, 'src/content', coll);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json')).sort()) {
    const id = `${coll}/${f.replace(/\.json$/, '')}`;
    const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (!(j.category in silos)) continue; // check-silos contrôle la category
    checked++;
    if (j.lead_magnet) {
      if (!keys.has(j.lead_magnet)) errors.push(`${id} : lead_magnet « ${j.lead_magnet} » n'est pas une clé de LEAD_MAGNETS.`);
      continue;
    }
    missing.add(id);
    const date = String(j.publishedAt || '').slice(0, 10);
    if (!date || date >= DEPUIS) errors.push(`${id} : publié le ${date || '(date absente)'}, sans lead_magnet (obligatoire depuis le ${DEPUIS} : SILOS[${j.category}].leadMagnet = « ${silos[j.category]} »).`);
    else if (!declaredSet.has(id)) errors.push(`${id} : sans lead_magnet et absent de scripts/data/lead-magnet-silo-sans-champ.json.`);
  }
}
for (const id of declared.contenus) {
  if (!missing.has(id)) errors.push(`Liste déclarée : ${id} a désormais son lead_magnet (ou n'existe plus) : retirez la ligne.`);
}
if (checked === 0) errors.push('Aucun contenu lu (motif cassé ?).');

if (errors.length) {
  console.error(`check-lead-magnet-silo : ${errors.length} écart(s)`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`check-lead-magnet-silo : OK (${Object.keys(silos).length} silos, ${keys.size} ressources, ${checked} contenus, ${declared.contenus.length} sans champ déclarés).`);
