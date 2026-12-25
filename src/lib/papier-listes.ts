/**
 * papier-listes.ts · les pages du nouveau design qui rangent nos contenus : /blog, /ressources, les guides,
 * les comparatifs, les actualités. Leur texte et leur liste viennent de packages/papier ; ici, ce que le site y ajoute :
 * une `CollectionPage` dont l'`ItemList` suit la liste affichée, le `noindex` d'une liste trop courte
 * (seo/hub-index.ts), et les dessins sortis de la page (papier-affiches.ts).
 */
import type { Contenu } from '@waimia/papier';
import type { pageUnique } from './papier';
import { sorsLesAffiches } from './papier-affiches';
import { hubNoindex } from './seo/hub-index';
import { buildCollectionPage } from './seo/schema-builder';
import { SITE } from '../site.config';

/** Les listes du site. Leurs dessins sont publiés par la route des affiches, qui lit cette même liste. */
export const LISTES = ['index-blog', 'hub-ressources', 'index-guides', 'index-comparatifs', 'index-actualites'];

/** Les pages que la liste montre, lues dans la page, dans l'ordre de l'écran. */
function listees(corps: string): string[] {
  const adresses = [...corps.matchAll(/<li class="li-l\b[^>]*>[\s\S]*?<a\b[^>]*\shref="(\/[^"#]+)"/g)].map(([, adresse]) => adresse);
  if (!adresses.length) throw new Error('papier-listes : aucune ligne lue dans la page');
  return adresses;
}

/** Une liste, prête pour layouts/Papier.astro : `pageListe(await pageUnique('index-blog'))`. */
export function pageListe({ contenu, page, jsonLd }: Awaited<ReturnType<typeof pageUnique>>) {
  const { modele, title, description, collection } = contenu.page as Contenu['page'] & { collection: { nom: string; dit: string } };
  if (!LISTES.includes(modele)) throw new Error(`papier-listes : ${modele} n'est pas dans LISTES, ses dessins ne seraient pas publiés`);
  const pages = listees(page.corps);
  const { corps, affiches } = sorsLesAffiches(page.corps);
  return {
    title,
    description,
    noindex: hubNoindex(pages.length),
    jsonLd: [buildCollectionPage(collection.nom, collection.dit, pages.map((adresse) => SITE.url + adresse)), ...jsonLd],
    page: { ...page, corps },
    affiches,
  };
}
