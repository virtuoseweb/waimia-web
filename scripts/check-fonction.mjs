#!/usr/bin/env node
/**
 * check-fonction.mjs : la fonction serveur construite reste légère et porte les documents qu'elle envoie.
 *
 * Vercel refuse une fonction de plus de 250 Mo, et seule la mise en ligne le dirait. Le 25/12/2026 elle en pesait 303 :
 * Astro y rangeait les pages visées par une redirection, donc le générateur et le site construit
 * (`fonction-sans-pages`, astro.config.mjs). Ici : 120 Mo au plus, aucune page construite dedans, et chaque fichier
 * de private/telechargements à sa place, sinon /api/lead-magnet n'aurait rien à joindre. Puis la fonction est appelée,
 * sans rien envoyer : une route vidée par erreur répondrait 404.
 *
 * Usage, après un build : node scripts/check-fonction.mjs [--dossier .vercel/output/functions]
 */
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const PLAFOND_MO = 120;
const i = process.argv.indexOf('--dossier');
const dossier = resolve(i > 0 ? process.argv[i + 1] : '.vercel/output/functions');
if (!existsSync(dossier)) {
  console.error(`check-fonction : ${dossier} absent, construire le site d'abord`);
  process.exit(2);
}

/** Taille d'un dossier en octets, sans suivre les liens : pnpm en pose vers des fichiers déjà comptés. */
const taille = (d) => readdirSync(d, { withFileTypes: true }).reduce((n, e) => {
  if (e.isSymbolicLink()) return n;
  const chemin = join(d, e.name);
  return n + (e.isDirectory() ? taille(chemin) : statSync(chemin).size);
}, 0);

const documents = readdirSync('private/telechargements').filter((f) => !f.startsWith('.'));
const echecs = [];
for (const nom of readdirSync(dossier).filter((f) => f.endsWith('.func'))) {
  const racine = join(dossier, nom);
  const mo = taille(racine) / 1024 ** 2;
  console.log(`${nom} : ${mo.toFixed(0)} Mo`);
  if (mo > PLAFOND_MO) echecs.push(`${nom} pèse ${mo.toFixed(0)} Mo, plafond ${PLAFOND_MO}`);
  for (const intrus of ['dist/client', 'packages/papier']) {
    if (existsSync(join(racine, intrus))) echecs.push(`${nom} contient ${intrus} : une page construite est entrée dans la fonction`);
  }
}
const manquants = documents.filter((f) => !existsSync(join(dossier, '_render.func/private/telechargements', f)));
if (manquants.length) echecs.push(`documents absents de _render.func : ${manquants.join(', ')}`);

// Un GET sur une route qui n'accepte que POST répond 405, l'ancienne route des devis 410 : elles sont là, et rien ne part.
const ATTENDU = { '/api/healthcheck': 200, '/api/contact': 405, '/api/newsletter': 405, '/api/lead-magnet': 405, '/api/devis': 410, '/api/og.png?title=Essai': 200 };
const entree = (await import(pathToFileURL(join(dossier, '_render.func/dist/server/entry.mjs')).href)).default;
for (const [route, code] of Object.entries(ATTENDU)) {
  const reponse = await (entree.fetch ?? entree)(new Request(`https://waimia.com${route}`), { waitUntil() {} });
  if (reponse.status !== code) echecs.push(`${route} répond ${reponse.status} au lieu de ${code}`);
}

if (echecs.length) {
  console.error(echecs.map((e) => `check-fonction : ${e}`).join('\n'));
  process.exit(1);
}
console.log(`check-fonction : OK, ${documents.length} documents à joindre, ${Object.keys(ATTENDU).length} routes en service`);
