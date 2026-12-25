/**
 * papier-montre.ts · ce qu'une page du nouveau design montre, pour ses données structurées : ses questions, ses liens, son prix d'entrée.
 * Le texte des pages uniques est dans packages/papier/textes. Une donnée balisée se tire de la page montée, jamais d'une
 * seconde liste : ce que le visiteur ne voit pas n'est pas annoncé aux moteurs.
 */
import type { Contenu, PagePapier } from '@waimia/papier';
import { PILOT_FLOOR_EUR } from '../data/pricing';
import { faqPage } from './seo';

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

/** Le prix d'entrée que la page annonce, celui d'un premier système (« dès 2 000 € »). Une page qui ne l'écrit pas n'en a pas. */
export function prixDentree({ corps }: PagePapier): number | undefined {
  const annonce = `dès ${PILOT_FLOOR_EUR.toLocaleString('fr-FR')} €`.replace(/\s/g, ' ');
  return enTexte(principal(corps)).toLowerCase().includes(annonce) ? PILOT_FLOOR_EUR : undefined;
}
