#!/usr/bin/env node
/**
 * Génère src/lib/pdf/assets.generated.ts : ce que les deux rapports calculés (diagnostic de maturité, calculateur de
 * temps récupérable) posent sans le calculer. Polices, photos et dessins y sont en base64 : aucune lecture de fichier
 * à l'exécution sur Vercel, tout vit dans le bundle de la fonction.
 *
 * Polices et photos : packages/papier/pdf/ (les mêmes que les PDF des ressources).
 * PDF_FONTS n'est pas pour eux : ce sont les trois polices de l'image de partage (src/lib/og-image.ts).
 * Dessins : les scènes et les objets de packages/papier, imprimés un par un par Chromium (traits et aplats, jamais une
 * image), puis réunis dans un seul PDF dont src/lib/pdf/kit.ts reprend les pages. Un dessin ne porte aucun chiffre du
 * visiteur : `feuille` dit où se trouve la feuille à compléter (matrice SVG, en px de la page).
 *
 *   node scripts/gen-pdf-assets.mjs        PW_CHROMIUM=/chemin/vers/chrome si le Chromium de Playwright manque
 * Reproductible : même entrée, même navigateur, même sortie.
 */
import { chromium } from '@playwright/test';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { PDFDocument } from 'pdf-lib';
import { css } from '../packages/papier/pdf/style.mjs';
import { couverture } from '../packages/papier/pdf/couvertures.mjs';
import { bar, main, ombreFeuille, tampon, vierge } from '../packages/papier/pdf/feuille.mjs';
import { A5, affiche } from '../packages/papier/pdf/outils.mjs';
import { objet } from '../packages/papier/kit-v15/objets.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const PDF = join(ROOT, 'packages/papier/pdf');

// ── Ce que les feuilles portent avant tout calcul
// Cinq chiffres saisis à la main, puis la bande où s'écrit le résultat. `serre` : la version de la dernière page, avec son tampon.
const calcul = (serre) => {
  const pas = serre ? 20 : 27;
  const y1 = serre ? 86 : 96;
  const bande = y1 + 5 * pas + (serre ? 6 : 12);
  return `<path class="fi-o" d="${[96, 74, 118, 104, 84].map((w, i) => bar(24, y1 + i * pas + 5, w, 6)).join('')}"/><path class="fi-p" d="${[0, 1, 2, 3, 4].map((i) => bar(186, y1 + i * pas, 90, pas - 6)).join('')}"/><path class="fi-e" d="${[0, 1, 2, 3, 4].map((i) => main(196, y1 + i * pas + (pas - 6) * 0.72, 40 + (i * 13) % 30, i + 5, 6)).join('')}"/><path fill="var(--fond)" d="M0 ${bande}H300V${bande + (serre ? 92 : 108)}H0Z"/>`;
};
const RAPPORTS = {
  diagnostic: { silo: 'conseil', titre: 'Où en est votre entreprise avec l’IA', feuille: () => vierge('Vos cinq notes'), objets: ['fichier', 'carnet', 'postits', 'cles', 'tasse', 'calendrier'] },
  calculateur: { silo: 'automatisation', titre: 'Le temps que l’IA peut vous rendre', feuille: (serre) => vierge('Votre calcul', calcul(serre)), objets: ['calculette', 'postits', 'calendrier', 'regle'] },
};

// ── Les dessins : une page par dessin, à sa taille
const MARGE = 24; // l'ombre d'un objet ou d'une feuille dépasse sa boîte
const dessins = [];
const titres = {};
for (const [rapport, { silo, titre, feuille, objets }] of Object.entries(RAPPORTS)) {
  const a = affiche(titre, A5.l - 72);
  const px = (a.pt * 4) / 3;
  titres[rapport] = { pt: a.pt, lignes: a.lignes };
  for (const niveau of rapport === 'diagnostic' ? [1, 2, 3, 4, 5] : [0]) {
    const d = { silo, scene: niveau ? 'niveau' : undefined, niveau, feuille: feuille(false) };
    dessins.push({ nom: `couverture-${niveau || rapport}`, silo, l: A5.l, h: A5.h, html: `<section class="page couv">${couverture(d, { haut: 82 + a.lignes.length * px * 0.95, lignes: a.larg, px, y0: 82 })}<div class="bande"></div></section>` });
  }
  for (const lue of rapport === 'diagnostic' ? [true, false] : [true]) {
    dessins.push({ nom: `feuille-${rapport}${lue ? '' : '-seule'}`, silo, marge: MARGE, l: 230 + 2 * MARGE, h: 250 + 2 * MARGE, html: `<section class="page fin" style="display:block;width:278px;height:298px;background:none;padding:${MARGE}px"><svg width="230" height="250" viewBox="0 0 230 250" style="overflow:visible"><g transform="translate(16 22) rotate(-5) scale(.53)">${ombreFeuille(-22, 18)}${feuille(lue)()}${lue ? `<g transform="translate(128 346)">${tampon(['LU', 'par Simon'], { e: 1.12, a: -5 })}</g>` : ''}</g></svg></section>` });
  }
  for (const nom of objets) dessins.push({ nom: `${rapport}-${nom}`, silo, marge: MARGE, l: 262 + 2 * MARGE, h: 196.5 + 2 * MARGE, html: `<section class="page s-papier" style="width:310px;height:244.5px;background:none;padding:${MARGE}px"><div style="width:262px">${objet(nom)}</div></section>` });
}

const navigateur = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const dossier = mkdtempSync(join(tmpdir(), 'rapports-'));
const recueil = await PDFDocument.create();
const index = {};
try {
  const page = await navigateur.newPage({ viewport: { width: 1240, height: 900 }, reducedMotion: 'reduce' });
  await page.emulateMedia({ media: 'print', reducedMotion: 'reduce' });
  for (const { nom, silo, marge, l, h, html } of dessins) {
    const fichier = join(dossier, 'dessin.html');
    writeFileSync(fichier, `<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>${css(silo)}@page{size:${l}px ${h}px}body{background:none}</style></head><body>${html}</body></html>`);
    await page.goto(pathToFileURL(fichier).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const feuille = await page.evaluate(() => {
      const f = document.querySelector('.feu');
      if (!f) return null;
      const m = f.getScreenCTM();
      const o = document.querySelector('.page').getBoundingClientRect();
      return [m.a, m.b, m.c, m.d, m.e - o.left, m.f - o.top].map((x) => +x.toFixed(5));
    });
    const imprime = await PDFDocument.load(await page.pdf({ printBackground: true, preferCSSPageSize: true }));
    if (imprime.getPageCount() !== 1) throw new Error(`${nom} : ${imprime.getPageCount()} pages au lieu d'une`);
    const [copie] = await recueil.copyPages(imprime, [0]);
    // Les liens de structure du document d'origine ne suivent pas un dessin.
    for (const cle of ['StructParents', 'Tabs', 'Annots']) copie.node.delete(copie.node.context.obj(cle));
    index[nom] = { page: recueil.getPageCount(), l: +l.toFixed(2), h: +h.toFixed(2), ...(marge ? { marge } : {}), ...(feuille ? { feuille } : {}) };
    recueil.addPage(copie);
  }
} finally {
  await navigateur.close();
  rmSync(dossier, { recursive: true });
}
for (const f of [(d) => recueil.setCreationDate(d), (d) => recueil.setModificationDate(d)]) f(new Date(0));
const octets = Buffer.from(await recueil.save({ useObjectStreams: true }));

const b64 = (f) => readFileSync(join(PDF, f)).toString('base64');
const OG = { serif: 'InstrumentSerif-Regular', serifItalic: 'InstrumentSerif-Italic', sansMedium: 'InterTight-Medium' };
const photo = (t) => `{ l: 620, h: 560, jpeg: '${b64(`img/simon-${t}.jpg`)}' }`;
writeFileSync(join(ROOT, 'src/lib/pdf/assets.generated.ts'), `// FICHIER GÉNÉRÉ par scripts/gen-pdf-assets.mjs : ne pas éditer à la main.
// Polices, photos et dessins des rapports calculés, en base64 (aucune lecture de fichier à l'exécution).
/* eslint-disable */
export const PDF_POLICES = {
${[400, 600, 800].map((g) => `  ${g}: '${b64(`polices/SchibstedGrotesk-${g}.ttf`)}',`).join('\n')}
} as const;
/** Image de partage, src/lib/og-image.ts. */
export const PDF_FONTS = {
${Object.entries(OG).map(([k, f]) => `  ${k}: '${readFileSync(join(ROOT, 'src/lib/pdf/fonts', `${f}.ttf`)).toString('base64')}',`).join('\n')}
} as const;
export const PDF_PHOTOS = {
  diagnostic: ${photo('conseil')},
  calculateur: ${photo('bleu')},
} as const;
/** Titre de couverture : son corps, en points, et ses lignes. */
export const PDF_TITRES = ${JSON.stringify(titres, null, 2)} as const;
/** page : rang dans PDF_DESSINS ; l, h : taille en px ; marge : autour d'un objet ; feuille : matrice de la feuille à compléter. */
export const PDF_DESSINS_INDEX: Record<string, { page: number; l: number; h: number; marge?: number; feuille?: number[] }> = ${JSON.stringify(index, null, 1).replace(/\n\s+(?=[\d\-\]}"])/g, ' ').replace(/ "(couverture|feuille|diagnostic|calculateur)-/g, '\n  "$1-')};
export const PDF_DESSINS = '${octets.toString('base64')}';
`);
console.log(`${dessins.length} dessins, ${Math.round(octets.length / 1024)} Ko ; écrit : src/lib/pdf/assets.generated.ts (${Math.round(readFileSync(join(ROOT, 'src/lib/pdf/assets.generated.ts')).length / 1024)} Ko)`);
