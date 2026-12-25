/** L'auteur d'un contenu, écrit selon les époques comme un identifiant, une référence ou un nom. */
const enSlug = (nom: string): string =>
  nom.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const enNom = (slug: string): string => slug.split('-').map((x) => x.charAt(0).toUpperCase() + x.slice(1)).join(' ');

export function auteurDe(author: unknown): { slug?: string; nom?: string } {
  if (typeof author === 'string') return { slug: author, nom: enNom(author) };
  if (!author || typeof author !== 'object') return {};
  const { id, slug, url, name } = author as Record<string, unknown>;
  const s = [id, slug, typeof url === 'string' ? url.split('/').filter(Boolean).at(-1) : undefined, typeof name === 'string' ? enSlug(name) : undefined]
    .find((x): x is string => typeof x === 'string' && x !== '');
  return { slug: s, nom: typeof name === 'string' ? name : s && enNom(s) };
}
