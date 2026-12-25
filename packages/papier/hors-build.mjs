// hors-build.mjs : le générateur ouvert sur les contenus du site, sans construire le site (essai.mjs, tests). Demande Node 22.15 ou plus récent.
//   const { papier, contenus, SITE, COLLECTIONS, MODELES, PAGES_UNIQUES } = await import('./hors-build.mjs');
// Les pages y sont montées comme si la relance à trois jours était éteinte.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

export const SITE = path.resolve(import.meta.dirname, '../..');
const duSite = (f) => import(pathToFileURL(path.join(SITE, f)).href);

const I = await import('./bin/importe.mjs').catch((e) => { throw /registerHooks/.test(e.message) ? new Error(`Node ${process.version} : il faut la version 22.15 ou plus récente.`) : e; });
export const { contenus, CODE } = I;
const { ouvre, COLLECTIONS } = await import('./site.mjs');
const { computeReadingTime } = await duSite('src/lib/seo/reading-time.ts');
export const papier = await ouvre({
  SITE, contenus, CODE, aimant: I.aimant, computeReadingTime,
  illustrations: JSON.parse(fs.readFileSync(path.join(SITE, 'src/data/illustrations.json'), 'utf8')).illustrations,
  sharp: createRequire(createRequire(path.join(SITE, 'package.json')).resolve('astro/package.json'))('sharp'),
});
export { COLLECTIONS };
export const { MODELES, PAGES_UNIQUES } = await import('./rend.mjs'); // après ouvre() : les modèles rangent la liste des pages à leur chargement
