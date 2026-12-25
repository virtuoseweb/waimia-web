#!/usr/bin/env node
import fs from 'node:fs'; import path from 'node:path';
export const SRC = path.join(import.meta.dirname, '../../../scripts/illustrations/svg');
const ROLES = ['field','ground','shape','subject','detail'], TONS = ['shadow','deep','mid','soft','pale','light','blue'];
export function affiche(slug, { pfx = slug, classe = '' } = {}) {
  let s = fs.readFileSync(path.join(SRC, slug + '.svg'), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  s = s.replace(/\{\{(\w+)\}\}/g, (_, r) => { if (!ROLES.includes(r) && !TONS.includes(r)) throw new Error(slug + ' rôle ' + r); return `var(--a-${r})`; });
  const ids = [...s.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(ids)) { const e = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); s = s.replace(new RegExp(`id="${e}"`, 'g'), `id="${pfx}-${id}"`).replace(new RegExp(`(["(])#${e}(["')])`, 'g'), `$1#${pfx}-${id}$2`); }
  s = s.replace(/<svg[^>]*>/, `<svg class="affiche ${classe}" viewBox="0 0 1456 624" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">`);
  return s.replace(/\n\s*/g, '\n').trim();
}
export const liste = () => fs.readdirSync(SRC).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4)).sort();
if (process.argv[1] && import.meta.url.endsWith(path.basename(process.argv[1]))) console.log(affiche(process.argv[2]));
