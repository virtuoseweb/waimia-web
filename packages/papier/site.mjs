// site.mjs : ce que le site donne au générateur avant sa première page. Il n'y a pas d'autre porte : la liste des pages se calcule depuis les contenus du jour,
// les dessins récents se mesurent, puis seulement les modèles se chargent (plusieurs rangent cette liste à leur chargement).
//   const papier = await ouvre({ SITE, contenus, CODE, aimant, computeReadingTime, illustrations, sharp, relance })
//   const { contenu, page } = await papier.page('secteurs', 'batiment')      un contenu de src/content
//   const { contenu, page } = await papier.unique('index-secteurs')          une page qui n'existe qu'une fois
import { COLLECTIONS, convertisseur } from './bin/convertisseur.mjs';
import { catalogue } from './bin/catalogue.mjs';
import { remplace } from './donnees/catalogue.mjs';
import { complete } from './donnees/cadrages.mjs';
export { COLLECTIONS };

export async function ouvre({ SITE, contenus, CODE, aimant, computeReadingTime, illustrations, sharp, relance = false }) {
  const { importe, redirige } = convertisseur({ SITE, contenus, CODE, aimant });
  remplace(await catalogue({ contenus, importe, redirige, computeReadingTime, illustrations }));
  await complete(sharp);
  const { rend, rendUnique } = await import('./rend.mjs');
  const { LEAD_MAGNETS, LEAD_CAPTURE_COPY } = CODE;
  const ressources = Object.fromEntries(Object.entries(LEAD_MAGNETS).map(([slug, r]) => [slug, { bouton: LEAD_CAPTURE_COPY[slug].fr.submit, fichier: Boolean(r.attachments?.length) }]));
  return {
    importe,
    unique: (nom) => rendUnique(nom, { ressources, relance }),
    async page(collection, slug) {
      const contenu = await importe(collection, slug);
      return { contenu, page: await rend(contenu.page.modele, contenu, contenus(collection).find((e) => e.id === slug)?.data, { ressources, relance }) };
    },
  };
}
