// scripts/lib/jsonld.mjs · lire le JSON-LD d'une page servie, et refuser ce qu'une page qui vend déclarerait de faux.
// Une règle, deux portes : check-jsonld.mjs (CI, après la construction) et check-schema.mjs (toutes les pages, campagnes comprises).

import { SITE_ORIGIN, normalizePath, textOf } from './dist-scan.mjs';

export const typesOf = (n) => (Array.isArray(n['@type']) ? n['@type'] : n['@type'] ? [n['@type']] : []);

/** Aplatis les blocs de premier niveau (objet, tableau, @graph). */
export function topLevel(data) {
  if (Array.isArray(data)) return data.flatMap(topLevel);
  if (data && typeof data === 'object' && Array.isArray(data['@graph'])) return data['@graph'];
  return data && typeof data === 'object' ? [data] : [];
}

/** Parcourt tous les nœuds typés (imbriqués compris). */
export function* walkNodes(node, path = '') {
  if (Array.isArray(node)) {
    for (let i = 0; i < node.length; i++) yield* walkNodes(node[i], `${path}[${i}]`);
    return;
  }
  if (!node || typeof node !== 'object') return;
  yield { node, path };
  for (const [k, v] of Object.entries(node)) {
    if (v && typeof v === 'object') yield* walkNodes(v, path ? `${path}.${k}` : k);
  }
}

/** Le corps de la page, sans le menu ni le pied. */
export const mainOf = (html) => /<main\b[\s\S]*<\/main>/i.exec(html)?.[0] ?? html;

export const squash = (s) =>
  String(s)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '');

/** Les liens du corps de la page : adresse → les mots de chacun de ses liens, tassés. */
function linkTexts(html) {
  const out = new Map();
  for (const [, href, inner] of mainOf(html).matchAll(/<a\b[^>]*?\shref="(\/[^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const to = normalizePath(href);
    out.set(to, [...(out.get(to) ?? []), squash(textOf(inner.replace(/<svg[\s\S]*?<\/svg>/gi, ' ')))]);
  }
  return out;
}

/** Pages qui vendent : un Service, ou la fiche du siège. */
const SELLING_PATH = /^\/(?:services|secteurs|formations|implantations)\/.+/;
/** Une ville (/implantations/lyon), et ce que le siège vend dans la sienne (/implantations/bordeaux/agence-web) : cette page-là se juge comme un service. */
export const CITY_PATH = /^\/implantations\/[^/]+$/;
export const LOCAL_SERVICE_PATH = /^\/implantations\/[^/]+\/.+/;
export const ARTICLE_TYPES = ['Article', 'BlogPosting', 'TechArticle'];
// Un billet de blog daté à la minute (type « actualite ») porte un NewsArticle à la place.
export const BLOG_ARTICLE_TYPES = [...ARTICLE_TYPES, 'NewsArticle'];

/** « Conseil IA pour PME », « Formation n8n en entreprise » : la prestation, puis à qui elle s'adresse. */
const namesBuyer = (label) => /\bpour\b|\ben entreprise\b/i.test(label);

/**
 * Les fautes d'une page qui vend, chacune avec le nom de sa règle :
 *   article   : une page de service, de métier, de formation ou de ville n'est pas un Article ;
 *   nom       : un Service dit ce qui est vendu, et à qui, dans son nom et dans son genre, jamais un mot-clé seul (« Avocat IA ») ;
 *   catalogue : un service déclaré a son lien sur la page, sous le nom que la page lui donne ; une ligne de prix (/tarifs) s'y lit.
 */
export function sellingFaults({ pathname, html, blocks }) {
  const faults = [];
  const fault = (rule, msg) => faults.push({ rule, msg });
  const types = blocks.flatMap(typesOf);

  if (SELLING_PATH.test(pathname)) {
    for (const t of types.filter((x) => BLOG_ARTICLE_TYPES.includes(x))) fault('article', `${t} sur une page ${CITY_PATH.test(pathname) ? 'de ville' : 'qui vend'} : elle n'est pas un article`);
  }

  // Le nom d'un catalogue reprend les mots de la page ; celui d'un Service de premier niveau dit la prestation.
  for (const { name, serviceType } of blocks.filter((b) => typesOf(b).includes('Service'))) {
    if (!namesBuyer(name)) fault('nom', `Service « ${name} » : un mot-clé, pas une prestation. Dire ce qui est vendu, et à qui (src/data/page-services.ts)`);
    if (!namesBuyer(serviceType)) fault('nom', `Service « ${name} » : serviceType « ${serviceType} » ne dit pas à qui la prestation s'adresse (src/data/page-services.ts)`);
    if (/^\/(?:services|secteurs|implantations\/[^/]+)\//.test(pathname) && serviceType === name) fault('nom', `Service « ${name} » : serviceType recopie le nom, il doit dire le détail (src/data/page-services.ts)`);
  }

  const links = linkTexts(html), text = squash(textOf(mainOf(html)));
  for (const { node } of walkNodes(blocks)) {
    if (typesOf(node).includes('OfferCatalog')) {
      const listed = [node.itemListElement ?? []].flat();
      if (node.numberOfItems !== undefined && node.numberOfItems !== listed.length) fault('catalogue', `« ${node.name} » : numberOfItems ${node.numberOfItems}, ${listed.length} service(s) déclaré(s)`);
      for (const { name } of listed.filter((o) => typesOf(o).includes('Offer') && o.name)) if (!text.includes(squash(name))) fault('catalogue', `« ${name} » est déclaré, mais ne se lit pas sur la page`);
    }
    if (typeof node.itemOffered?.url !== 'string') continue;
    const { name, url } = node.itemOffered;
    const to = normalizePath(url.slice(SITE_ORIGIN.length));
    if (!links.has(to)) fault('catalogue', `« ${name} » (${to}) est déclaré, mais la page n'y mène pas`);
    else if (!links.get(to).some((t) => t.includes(squash(name)))) fault('catalogue', `« ${name} » (${to}) : aucun lien de la page ne porte ce nom`);
  }
  return faults;
}
