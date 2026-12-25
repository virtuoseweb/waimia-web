// Types de rend.mjs : ce que le site donne et reçoit. Le reste du paquet n'est pas typé.

/** Un contenu converti : l'en-tête de la page et ses sections, dans l'ordre d'affichage. */
export interface Contenu {
  page: { modele: string; route: string; title: string; description: string; publie?: string; maj?: string; noindex?: boolean; [cle: string]: unknown };
  sections: Array<Record<string, unknown>>;
  /** Ce que la conversion n'a pas su poser. */
  aVoir?: string[];
}

export interface PagePapier {
  titre: string;
  /** Feuille de style complète de la page. */
  css: string;
  /** Contenu de <body> : en-tête, <main>, pied. */
  corps: string;
  /** Script de la page, à exécuter une fois le corps lu. */
  script: string;
  aVoir: string[];
}

export const MODELES: string[];
/** Monte une page. Les appels se suivent, même lancés ensemble. `donnees` : le contenu d'origine, qu'un article du blog relit en entier. */
export function rend(
  modele: string,
  contenu: Contenu,
  donnees?: Record<string, unknown>,
  /** Ce que le site sait envoyer. Un formulaire qui demande une ressource absente d'ici arrête la page. */
  options?: { ressources?: Record<string, { bouton: string; fichier: boolean }>; relance?: boolean },
): Promise<PagePapier>;
/** Les pages qui n'existent qu'une fois. Leur texte est dans textes/, pas dans src/content. */
export const PAGES_UNIQUES: string[];
export function rendUnique(
  nom: string,
  options?: { ressources?: Record<string, { bouton: string; fichier: boolean }>; relance?: boolean },
): Promise<{ contenu: Contenu; page: PagePapier }>;
interface PageBrute { titre: string; css: string[]; corps: string; script: string }
/** Remplace l'en-tête et le pied d'une maquette par ceux du site. `actif` : l'adresse de la page. */
export function navigation(page: PageBrute, actif?: string): PageBrute;
export function enPage(page: PageBrute): Omit<PagePapier, 'aVoir'>;
