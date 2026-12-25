#!/usr/bin/env node
// Génère les PDF VERROUILLÉS (livrés uniquement par e-mail, jamais servis par le site), au design du site.
//
// Texte   : private/lead-magnets-src/<slug>/texte.mjs (jetons {{prix.*}} et {{audit.*}} résolus depuis src/data).
// Dessin  : packages/papier/pdf/ (mise en page, scènes, vrais champs à remplir).
// Sortie  : private/telechargements/, sous le nom que donne LEAD_MAGNETS (src/data/conversion.ts).
//           Puis src/data/ressources-envoi.generated.ts : pages, titre et texte d'e-mail de chaque document.
// L'exemple de cartographie d'audit (exemple-cartographie-audit) sort au même endroit ; aucune page ne l'annonce.
// L'archive du pack de skills se refait à la main, après un changement de son dossier (une consigne modifiée refait d'abord son zip) :
//   cd private/lead-magnets-src/pack-skills-claude-pme && rm ../../telechargements/pack-skills-claude-pme.zip
//   (cd skills && rm ../pour-claude-ai/<consigne>.zip && zip -X -r ../pour-claude-ai/<consigne>.zip <consigne>)
//   zip -X -r ../../telechargements/pack-skills-claude-pme.zip LISEZ-MOI.txt skills pour-claude-ai
//
// Usage : node scripts/gen-lead-pdf.mjs <slug> […]      un document ou plusieurs
//         node scripts/gen-lead-pdf.mjs --tout          tous
//         … --sortie <dossier>                          écrit ailleurs, sans toucher aux fichiers livrés
//         … --html                                      garde aussi la page montée, à ouvrir dans un navigateur
// Demande Node 22.18 ou plus récent. PW_CHROMIUM=/chemin/vers/chrome si le Chromium de Playwright n'est pas installé.
import { chromium } from '@playwright/test';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { PDFDocument } from 'pdf-lib';
import { LIVRES, SLUGS, code, fichierPdf, texteDe } from '../packages/papier/pdf/envois.mjs';
import { RACINE, resout } from '../packages/papier/pdf/faits.mjs';
import { generer } from '../packages/papier/pdf/generer.mjs';
import cartographie from '../packages/papier/pdf/textes/exemple-cartographie-audit.mjs';

const CARTOGRAPHIE = 'exemple-cartographie-audit';
const TOUS = [...SLUGS, CARTOGRAPHIE];

const args = process.argv.slice(2);
const iSortie = args.indexOf('--sortie');
const [, ailleurs] = iSortie < 0 ? [] : args.splice(iSortie, 2);
if (iSortie >= 0 && (!ailleurs || ailleurs.startsWith('--'))) {
  console.error('--sortie attend un dossier.');
  process.exit(1);
}
const sortie = ailleurs ? resolve(ailleurs) : LIVRES;
const slugs = args.includes('--tout') ? TOUS : args.filter((a) => !a.startsWith('--'));
const inconnus = slugs.filter((s) => !TOUS.includes(s));
if (!slugs.length || inconnus.length) {
  if (inconnus.length) console.error(`Document inconnu : ${inconnus.join(', ')}`);
  console.error(`Usage : node scripts/gen-lead-pdf.mjs <slug> […] | --tout [--sortie <dossier>] [--html]\nDocuments : ${TOUS.join(', ')}`);
  process.exit(1);
}
mkdirSync(sortie, { recursive: true });

const navigateur = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
try {
  for (const slug of slugs) {
    const [texte, nom] = slug === CARTOGRAPHIE ? [resout(cartographie), `${slug}.pdf`] : [await texteDe(slug), fichierPdf(slug)];
    const cible = join(sortie, nom);
    const { pages, champs, pdf } = await generer(navigateur, texte, args.includes('--html') ? { html: join(sortie, `${slug}.html`) } : {});
    // Rien de neuf dans le document : le fichier livré garde ses octets et sa date.
    const ancien = existsSync(cible) ? readFileSync(cible) : null;
    const date = ancien && (await PDFDocument.load(ancien, { updateMetadata: false })).getCreationDate();
    const inchange = Boolean(date) && ancien.equals(Buffer.from(await pdf(date)));
    const octets = inchange ? ancien : await pdf(new Date());
    if (!inchange) writeFileSync(cible, octets);
    console.log(`${nom} : ${pages} pages, ${champs} zones à remplir, ${Math.round(octets.length / 1024)} Ko${inchange ? ', inchangé' : ''}`);
  }
} finally {
  await navigateur.close();
}
if (sortie === LIVRES) {
  const cible = join(RACINE, 'src/data/ressources-envoi.generated.ts');
  const neuf = await code();
  const change = !existsSync(cible) || readFileSync(cible, 'utf8') !== neuf;
  if (change) writeFileSync(cible, neuf);
  console.log(`src/data/ressources-envoi.generated.ts : ${change ? 'écrit' : 'inchangé'}`);
}
