// Waimia · apps.config.ts · app interne montée par astro.config.mjs (fiche 0027 D3).
//
// Une seule app interne subsiste depuis le retrait de l'outillage de design (12/12/2026) :
// le tableau de bord SEO (POC git-based lié à la routine SEO), dans `packages/apps-seo-dashboard/`.
// Son AstroIntegration injecte la route /dashboard-seo. astro.config.mjs ne la monte jamais
// dans le build de production (INTERNAL_TOOLS, cf src/lib/seo/internal-tools.mjs).
//
// Import par chemin relatif (et non par le nom du paquet) : évite une dépendance workspace
// dans le package.json racine.
import waimiaSeoDashboard from '../packages/apps-seo-dashboard/integration.mjs';
import type { AstroIntegration } from 'astro';

/** Integrations Astro des apps internes (consommé par astro.config.mjs). */
export const enabledAppIntegrations: AstroIntegration[] = [waimiaSeoDashboard()];
