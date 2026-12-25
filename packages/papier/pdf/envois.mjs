// envois.mjs : ce que l'e-mail de livraison et les pages disent de chaque PDF joint. Lu dans son texte et dans le fichier livré,
// jamais recopié à la main : `code()` est le contenu de src/data/ressources-envoi.generated.ts, écrit par scripts/gen-lead-pdf.mjs.
// Dans `email`, c'est Simon qui parle ; `suite`, la phrase d'avant le bouton, n'est là que si elle est propre au document.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path'; import { pathToFileURL } from 'node:url';
import { PDFDocument, PDFName } from 'pdf-lib';
import { LEAD_MAGNETS, RACINE, resout } from './faits.mjs';

export const SOURCES = join(RACINE, 'private/lead-magnets-src'), LIVRES = join(RACINE, 'private/telechargements');
export const SLUGS = readdirSync(SOURCES).filter((s) => existsSync(join(SOURCES, s, 'texte.mjs'))).sort();
export const fichierPdf = (slug) => LEAD_MAGNETS[slug].attachments.find((a) => a.filename.endsWith('.pdf')).filename;
export const texteDe = async (slug) => resout((await import(pathToFileURL(join(SOURCES, slug, 'texte.mjs')).href)).default);

/** Le PDF livré : ses pages, et la première qui porte un champ à remplir. */
export async function lire(slug) {
  const pages = (await PDFDocument.load(readFileSync(join(LIVRES, fichierPdf(slug))), { updateMetadata: false })).getPages();
  const champ = (p) => { const a = p.node.Annots(); return Boolean(a) && Array.from({ length: a.size() }, (_, i) => a.lookup(i)).some((x) => x.get(PDFName.of('Subtype')) === PDFName.of('Widget')); };
  return { pages: pages.length, fiche: pages.findIndex(champ) + 1 };
}

export async function code() {
  const pages = {}, envois = {};
  for (const slug of SLUGS) {
    const t = await texteDe(slug), pdf = await lire(slug);
    if (!pdf.fiche) throw new Error(`${slug} : aucun champ à remplir dans le PDF livré`);
    pages[slug] = pdf.pages;
    envois[slug] = { titre: t.titre, promesse: t.promesse, ...(t.duree ? { duree: t.duree } : {}), depart: `Ouvrez-le à la page ${pdf.fiche} : c'est la fiche à remplir.`, email: t.email };
  }
  return `// FICHIER GÉNÉRÉ par scripts/gen-lead-pdf.mjs : ne pas éditer à la main.
// Textes : private/lead-magnets-src/<slug>/texte.mjs. Pages : les PDF de private/telechargements/.
import type { ResourceEmail } from '../lib/emails/LeadMagnetDelivery';

/** Nombre de pages de chaque PDF livré. */
export const PAGES_PDF = ${JSON.stringify(pages, null, 2)} as const;

export interface Envoi {
  /** Titre et promesse de la couverture. */
  titre: string;
  promesse: string;
  /** Temps demandé, si le document en annonce un. */
  duree?: string;
  /** Par où le prendre, en une phrase. */
  depart: string;
  email: ResourceEmail;
}
/** Ce que l'e-mail de livraison dit du document joint. Ces textes n'existent qu'en français, comme les documents. */
export const ENVOIS: Readonly<Record<string, Envoi>> = ${JSON.stringify(envois, null, 2)};
`;
}
