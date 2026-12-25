// Types de rend.mjs : ce que le site donne et reçoit. Le reste du paquet n'est pas typé.

/** Un contenu converti : l'en-tête de la page et ses sections, dans l'ordre d'affichage. */
export interface Contenu {
  page: { route: string; title: string; [cle: string]: unknown };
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
export function rend(modele: string, contenu: Contenu): PagePapier;
interface PageBrute { titre: string; css: string[]; corps: string; script: string }
/** Remplace l'en-tête et le pied d'une maquette par ceux du site. `actif` : l'adresse de la page. */
export function navigation(page: PageBrute, actif?: string): PageBrute;
export function enPage(page: PageBrute): Omit<PagePapier, 'aVoir'>;
