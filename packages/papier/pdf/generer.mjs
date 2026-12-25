// generer.mjs : d'un texte à son PDF, dans un navigateur déjà ouvert.
//   const { pages, champs, pdf } = await generer(navigateur, texte); fs.writeFileSync('…', await pdf(new Date()))
// Même texte, même navigateur et même date : mêmes octets.
// La page montée est écrite dans un dossier temporaire, mise à ses lignes, imprimée, puis ses zones deviennent de vrais champs.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { monter } from './monter.mjs'; import { monter as monterCartographie } from './cartographie.mjs'; import { poser } from './champs.mjs'; import { couper, intitules } from './coupes.mjs'; import { texte } from './outils.mjs';

// les zones à remplir, relevées dans la page posée
const releve = () => [...document.querySelectorAll('.page')].flatMap((p, i) => { const o = p.getBoundingClientRect(); return [...p.querySelectorAll('[data-champ]')].map((e) => { const r = e.getBoundingClientRect(); return { page: i, x: r.left - o.left, y: r.top - o.top, l: r.width, h: r.height, genre: e.dataset.champ, nom: e.dataset.nom, titre: e.dataset.titre, option: e.dataset.option, lignes: +e.dataset.lignes || 1 }; }); });

export async function generer(navigateur, d, { html: garder } = {}) {
  const contexte = await navigateur.newContext({ viewport: { width: 1240, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 }), page = await contexte.newPage();
  const dossier = fs.mkdtempSync(path.join(os.tmpdir(), 'papier-pdf-')), fichier = path.join(dossier, 'document.html');
  const setHtml = async (h) => { fs.writeFileSync(fichier, h); await page.goto(pathToFileURL(fichier).href, { waitUntil: 'load' }); await page.evaluate(() => document.fonts.ready); };
  try {
    await page.emulateMedia({ media: 'print', reducedMotion: 'reduce' });
    const { html, pages } = await (d.chantiers ? monterCartographie : monter)({ page, setHtml }, d);
    await setHtml(html); await page.evaluate(couper);
    if (garder) fs.writeFileSync(garder, await page.content());
    const signets = await page.evaluate(intitules), champs = await page.evaluate(releve);
    const imprime = await page.pdf({ tagged: true, outline: true, printBackground: true, preferCSSPageSize: true });
    return { pages, champs: champs.length, pdf: (date) => poser(imprime, champs, { titre: texte(d.titre), promesse: texte(d.promesse), date, signets }) };
  } finally { await contexte.close(); fs.rmSync(dossier, { recursive: true }); }
}
