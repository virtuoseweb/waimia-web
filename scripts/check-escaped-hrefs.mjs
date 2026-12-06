#!/usr/bin/env node
/**
 * check-escaped-hrefs.mjs · refuse les liens dont l'attribut href est échappé deux fois.
 *
 * Une chaîne HTML collée dans un JSON avec ses antislashs (`href=\"…\"` une fois décodée)
 * donne au navigateur une URL relative du type `/page/%22https://…%22` : lien cassé, 404
 * remontée par les outils d'audit. Le JSON reste valide, aucun autre contrôle ne le voit.
 *
 * Usage : node scripts/check-escaped-hrefs.mjs   (exit 1 si un href fautif est trouvé)
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const DIRS = ['src/content', 'src/data'];
const BAD = /href=(\\"|%22|&quot;)/;

function* jsonFiles(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* jsonFiles(path);
    else if (name.endsWith('.json')) yield path;
  }
}

function* strings(value, path) {
  if (typeof value === 'string') yield [path, value];
  else if (Array.isArray(value)) for (const [i, v] of value.entries()) yield* strings(v, `${path}[${i}]`);
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) yield* strings(v, `${path}.${k}`);
}

const errors = [];
for (const dir of DIRS) {
  for (const file of jsonFiles(join(ROOT, dir))) {
    const data = JSON.parse(readFileSync(file, 'utf8'));
    for (const [path, text] of strings(data, '')) {
      const match = text.match(BAD);
      if (match) {
        const at = text.slice(match.index, match.index + 90);
        errors.push(`  ${relative(ROOT, file)} ${path} : ${at}`);
      }
    }
  }
}

if (errors.length) {
  console.error(`check-escaped-hrefs : ${errors.length} href échappé(s) deux fois\n${errors.join('\n')}`);
  console.error('Corriger : remplacer href=\\"…\\" par href="…" dans la chaîne HTML.');
  process.exit(1);
}
console.log('check-escaped-hrefs : OK, aucun href échappé deux fois.');
