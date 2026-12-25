/**
 * papier-articles.ts · une page unique du nouveau design qui se lit comme un article : ses données structurées disent
 * ses dates, écrites dans son texte (packages/papier/textes), et les pages qu'elle cite, lues dans la page.
 */
import type { pageUnique } from './papier';
import { buildArticle } from './seo/schema-builder';
import { SITE } from '../site.config';

/** Les liens de la page vers d'autres sites, moins la prise de rendez-vous. */
const citees = (corps: string): string[] => {
  const principal = /<main\b[\s\S]*<\/main>/.exec(corps)?.[0] ?? '';
  const liens = [...principal.matchAll(/\shref="(https:\/\/[^"]+)"/g)].map(([, adresse]) => adresse);
  return [...new Set(liens)].filter((adresse) => new URL(adresse).hostname !== 'cal.com');
};

/** Un article, prêt pour layouts/Papier.astro : `pageArticle(await pageUnique('templates-n8n'), 'Automatisation')`. */
export function pageArticle({ contenu, page, jsonLd }: Awaited<ReturnType<typeof pageUnique>>, articleSection: string) {
  const { route, title, description, publie, maj } = contenu.page;
  if (!publie) throw new Error(`${route} : un article sans date de parution`);
  const article = buildArticle({
    headline: title,
    description,
    datePublished: publie,
    dateModified: maj,
    mainEntityOfPage: `${SITE.url}${route}`,
    articleSection,
    citation: citees(page.corps),
  });
  return { title, description, jsonLd: [article, ...jsonLd], page };
}
