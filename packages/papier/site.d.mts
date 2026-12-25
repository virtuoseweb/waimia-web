// Types de site.mjs : la porte entre le site et le générateur.
import type { Contenu, PagePapier } from './rend.d.mts';

/** Un contenu du site, passé par ses schémas. `id` : le slug servi. `rel` : son fichier dans la collection, sans extension. */
export interface Entree {
  collection: string;
  id: string;
  rel: string;
  data: Record<string, unknown>;
}

export interface Site {
  /** Racine du dépôt : le convertisseur y lit la source des composants et des pages. Il n'y écrit jamais. */
  SITE: string;
  contenus(collection: string): Entree[];
  /** Les fonctions et les données du site qui décident de ce qui s'affiche. */
  CODE: Record<string, unknown>;
  /** Les données d'une ressource à télécharger, ou rien. */
  aimant(id: string): Promise<unknown>;
  computeReadingTime(texte: string): number;
  illustrations: unknown[];
  sharp: unknown;
  /** Le site écrit-il une fois, trois jours après l'envoi d'une ressource ? Sinon la page ne le promet pas. */
  relance?: boolean;
}

export interface Papier {
  importe(collection: string, slug: string): Promise<Contenu>;
  page(collection: string, slug: string): Promise<{ contenu: Contenu; page: PagePapier }>;
  /** Une page qui n'existe qu'une fois et n'a pas de contenu dans src/content : 'index-secteurs', 'modeles-ia'. */
  unique(nom: string): Promise<{ contenu: Contenu; page: PagePapier }>;
}

export const COLLECTIONS: string[];
export function ouvre(site: Site): Promise<Papier>;
