// du-site.mjs : ce que le site prête à une page unique dont le texte vit dans src/ : un contenu converti, une collection, un fichier de données, les prix derrière leurs jetons.
// ouvre() (site.mjs) le remplit avant de charger les modèles. Une page qui le lirait plus tôt s'arrête ici, au lieu de se monter vide.
import fs from 'node:fs';
import path from 'node:path';

let site = null;
export const pose = (s) => { site = s; };
const lu = () => { if (!site) throw new Error('donnees/du-site.mjs lu avant ouvre() (site.mjs)'); return site; };

/** Un contenu de src/content, tel que le convertisseur le rend : { page, sections }. */
export const importe = (collection, slug) => lu().importe(collection, slug);
/** Toutes les entrées d'une collection, passées par leur schéma. */
export const contenus = (collection) => lu().contenus(collection);
/** Remplace les jetons {{prix.…}} d'un texte, d'une liste ou d'un objet par les montants de src/data/pricing.ts. */
export const prix = (valeur) => lu().CODE.applyPricingTokens(valeur);
/** Un fichier JSON du dépôt, par son chemin depuis la racine. */
export const fichier = (chemin) => JSON.parse(fs.readFileSync(path.join(lu().SITE, chemin), 'utf8'));
/** Le code que le site donne au paquet (SITE, applyPricingTokens…) : la liste est dans src/lib/papier.ts. */
export const code = () => lu().CODE;
