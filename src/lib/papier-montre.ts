/**
 * papier-montre.ts · ce qu'une page du nouveau design montre, pour ses données structurées : ses questions, ses liens, ce qu'elle vend.
 * Le texte des pages uniques est dans packages/papier/textes. Une donnée balisée se tire de la page montée, jamais d'une
 * seconde liste : ce que le visiteur ne voit pas n'est pas annoncé aux moteurs.
 */
import type { Contenu, PagePapier } from '@waimia/papier';
import { PAGE_SERVICES } from '../data/page-services';
import { SITE } from '../site.config';
import { faqPage } from './seo';
import { HQ_AREA_SERVED, HQ_CITY_SLUG, SCHEMA_IDS, buildPageOffers, buildService, type CatalogService } from './seo/schema-builder';
import { hubChildren } from './seo/service-catalog';

const sansMarques = (s: string): string => s
  .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
const enTexte = (html: string): string => html
  .replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const principal = (corps: string): string => corps.slice(corps.indexOf('<main'), corps.lastIndexOf('</main>'));

/** Les questions écrites { q, r: [paragraphes] } ; celles des contenus de src/content passent déjà par `donneesDuCorps` (papier.ts). */
export function questionsDe({ page: { route }, sections }: Contenu) {
  const liste = sections.flatMap((s) => (s.questions as Array<{ q: string; r: string[] }> | undefined) ?? []);
  if (!liste.length) throw new Error(`${route} : aucune question à baliser`);
  return faqPage(liste.map(({ q, r }) => ({ q: sansMarques(q), a: sansMarques(r.join(' ')) })));
}

/** Les liens du corps de la page vers les adresses que `motif` retient : chacun une fois, avec ses premiers mots. */
export function liensDe({ corps }: PagePapier, motif: RegExp): Array<{ name: string; url: string }> {
  const vus = new Map<string, string>();
  for (const [, url, html] of principal(corps).matchAll(/<a\b[^>]*?\shref="([^"#?]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
    if (motif.test(url) && !vus.has(url)) vus.set(url, enTexte(html));
  }
  return [...vus].map(([url, name]) => ({ name, url }));
}

// Le nom qu'une page donne à une autre, du plus net au plus libre : le titre d'une carte, l'étiquette d'une liste de liens,
// les mots d'un lien dans une phrase (« La publicité en ligne » se nomme « Publicité en ligne »).
const NOMS: Array<(html: string) => string | undefined> = [
  (html) => /<b\b[^>]*>([\s\S]*?)<\/b>/.exec(html)?.[1],
  (html) => /^\s*<span>([\s\S]*?)<\/span>\s*$/.exec(html)?.[1],
  (html) => enTexte(html).replace(/^(?:(?:l[ae]s?|une?|des|du) |l['’])/i, '').replace(/^\p{L}/u, (x) => x.toUpperCase()),
];

/** Parmi `services`, ceux que la page montre et ouvre, sous le nom qu'elle leur donne. Les autres ne se déclarent pas. */
export function servicesMontres({ corps }: PagePapier, services: readonly CatalogService[]): CatalogService[] {
  const liens = [...principal(corps).matchAll(/<a\b[^>]*?\shref="([^"#?]+)[^"]*"[^>]*>([\s\S]*?)<\/a>/g)];
  return services.flatMap(({ url }) => {
    const siens = liens.filter(([, vers]) => vers === url).map(([, , html]) => html);
    const [name] = NOMS.flatMap((lit) => siens.map((html) => enTexte(lit(html) ?? ''))).filter(Boolean);
    return name ? [{ name, url }] : [];
  });
}

interface Vendue { title_fr: string; description_fr: string; icp_fr?: string; seo?: { serviceType?: string } }

/**
 * Le `Service` d'une page qui vend : un service, un métier, une formation, une campagne. Nom, genre et prix viennent de sa ligne
 * dans src/data/page-services.ts, ou à défaut de son titre ; description et public, de son contenu ; un hub y ajoute les
 * services de son domaine qu'il montre.
 */
export function serviceDe(route: string, d: Vendue, page: PagePapier) {
  const { name, serviceType, offers } = PAGE_SERVICES[route] ?? { name: d.title_fr, serviceType: d.seo?.serviceType, offers: [] };
  const url = `${SITE.url}${route}`;
  const services = servicesMontres(page, hubChildren(route));
  return buildService({
    name,
    description: d.description_fr,
    url,
    serviceType,
    audience: d.icp_fr,
    offers: buildPageOffers(offers, { name, url }),
    ...(services.length ? { catalog: { name, services } } : {}),
  });
}

/**
 * Le `Service` d'une prestation locale (/implantations/bordeaux/agence-web) : rendu par l'établissement de Bordeaux, pour sa métropole.
 * La fiche de l'établissement reste sur la page de la ville : ici, son identifiant la désigne. Une ville sans bureau n'a pas de prestation locale.
 */
export function serviceLocal(route: string, d: Vendue, page: PagePapier) {
  if (!route.startsWith(`/implantations/${HQ_CITY_SLUG}/`)) throw new Error(`${route} : une prestation locale demande un établissement, et le seul est à ${SITE.city}`);
  return { ...serviceDe(route, d, page), provider: { '@id': SCHEMA_IDS.localBusiness }, areaServed: HQ_AREA_SERVED.slice(0, 1) };
}
