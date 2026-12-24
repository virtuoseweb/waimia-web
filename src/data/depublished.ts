// Waimia · pages DÉPUBLIÉES par fusion (pivot IA 2026-10) · source unique.
//
// Même mécanisme que `template-service-ref` (audit #60 A5) : l'entrée est exclue du
// routing par son id dans getStaticPaths, le FICHIER DE CONTENU EST CONSERVÉ, et l'ancienne
// URL est redirigée en 301 dans le bloc `redirects` d'astro.config.mjs (cible ci-dessous).
// Tout consommateur qui LISTE une collection (hub, plan du site, cartographie) filtre sur
// ces ensembles pour ne jamais lier une URL redirigée.
//
// Autres dépublications du même lot, portées par un mécanisme déjà en place :
//  · /ressources/outils/score-maturite-ia : `seo.noindex: true` (la route outils et ses
//    listings filtrent déjà sur ce champ) → 301 /ressources/diagnostics/maturite-ia.
//  · /expertise-claude et /ressources/academy : pages statiques renommées avec un préfixe
//    `_` (src/pages/_expertise-claude.astro, src/pages/ressources/_academy.astro) pour
//    qu'Astro ne génère plus la route, sources conservées → 301.

/** Services dépubliés : id d'entrée (= `slug`) → slug du service cible de la 301. */
export const DEPUBLISHED_SERVICES: Readonly<Record<string, string>> = {
  // Fusion VirtuoseWeb (23 novembre 2026) : la grille unique (virtuoseweb.fr/tarifs) n'a pas
  // d'offre de branding ; les cinq pages sont repliées sur la page site web.
  branding: 'site-web-ia',
  'identite-de-marque': 'site-web-ia',
  'refonte-de-marque': 'site-web-ia',
  'naming-et-positionnement': 'site-web-ia',
  'charte-graphique-brand-book': 'site-web-ia',
  'integration-crm': 'crm-scoring-routing',
  'relance-devis': 'sequences-de-suivi',
  // Fusion S69 (D26, 7 décembre 2026) : les deux déclinaisons sont versées dans la page mère.
  'reporting-automatise': 'donnees-reporting',
  'tableau-de-bord-direction': 'donnees-reporting',
};

export const DEPUBLISHED_SERVICE_IDS: ReadonlySet<string> = new Set(Object.keys(DEPUBLISHED_SERVICES));

/** Démonstrations dépubliées (301 → /services/integration-claude). */
export const DEPUBLISHED_DEMONSTRATION_IDS: ReadonlySet<string> = new Set(['integration-claude']);

// ─── Intégration refonte IA (octobre 2026) · pages redirigées en 301, par chemin ───
//
// SOURCE UNIQUE des pages retirées à l'intégration : chemin source → cible finale (un seul
// saut, la cible est une page 200 indexable). Consommée par :
//  · astro.config.mjs (`redirects`) : la 301 elle-même ;
//  · chaque route (`getStaticPaths`) : la page source n'est plus générée ;
//  · les listings (hubs, plan du site, flux RSS, cartographie) et le maillage calculé
//    (src/lib/internal-mesh.ts) : aucun lien vers une URL redirigée.
// Les fichiers de contenu sont conservés. Les trois pages statiques concernées
// (/audit-site-web-intelligent, /equipe, /ressources/diagnostics) sont renommées avec un
// préfixe `_` pour sortir du routing (même mécanisme que `_expertise-claude.astro`).
export const REDIRECTED_PATHS: Readonly<Record<string, string>> = {
  // Audit « site web » replié sur l'audit IA (une seule porte d'entrée de conversion).
  '/audit-site-web-intelligent': '/audit-ia-pme',
  // Anciens diagnostics : un seul diagnostic public, celui de maturité IA.
  '/ressources/diagnostics/claude-pme': '/ressources/guides/claude-pme',
  '/ressources/diagnostics/referent-ia': '/ressources/diagnostics/maturite-ia',
  '/ressources/diagnostics/site-web-intelligent': '/ressources/diagnostics/maturite-ia',
  '/ressources/diagnostics': '/ressources/diagnostics/maturite-ia',
  // Pages « site web » hors positionnement, repliées sur la page service.
  '/demonstrations/avant-apres': '/services/site-web-ia',
  '/ressources/comparatifs/site-web-intelligent-vs-wordpress': '/services/site-web-ia',
  '/cas-usages/reduire-temps-cms': '/services/site-web-ia',
  // Cas d'usage reporting fusionné dans la centralisation des données.
  '/cas-usages/reduire-reporting': '/cas-usages/centraliser-donnees',
  // Studio solo : la page équipe est la page du fondateur.
  '/equipe': '/equipe/simon-beros',
  // Article pilier renommé (slug sans jargon interne) : 301 vers la nouvelle URL.
  '/blog/essai-pillar-ia-pme-2026': '/blog/ia-pme-guide-complet-2026',
  // Articles hors positionnement (agence web / marketing).
  '/blog/landing-page-qui-convertit-methode-2026': '/services/landing-pages-tunnels',
  '/blog/webflow-vs-wordpress-vs-site-code-ia-2026': '/services/site-web-ia',
  // Article publicitaire retiré sans redirection (9 impressions GSC, était en production) :
  // vers la page publicité, republiée à la fusion VirtuoseWeb (23 novembre 2026).
  '/blog/google-ads-vs-meta-ads-pme-2026': '/services/publicite-en-ligne',
  // Secteurs : les cinq pages en 301 vers /services (comptabilité, formation, services B2B,
  // thérapeutes, libéral) sont republiées le 7/12/2026 (D3, Q1 : toutes les pages secteurs
  // réécrites, avec des études de cas du marché sourcées). Le hub /secteurs reste redirigé.
  // Hubs retirés (décision Simon 2026-10) : les trois pages secteur et la démonstration
  // restantes restent publiées sans page d'index (batiment et e-commerce indexables depuis
  // le 2026-10-05, startup-logiciel en noindex faute de cas éditeur réel). Pages statiques renommées
  // `_index.astro` (src/pages/secteurs, src/pages/demonstrations) pour sortir du routing.
  '/secteurs': '/services',
  // Doublons orphelins relevés au chap. 06.3 du pack du 6/12 (A3) : servis en 404 depuis la refonte,
  // présents dans le crawl de la carte thématique. Un seul saut vers la page canonique.
  '/formations/formations': '/formations',
  '/audits/audit-ia-pme': '/audit-ia-pme',
  '/audits/conformite-ia': '/conformite-ia',
  '/demonstrations': '/services',
  // Fusion dans le guide ChatGPT dots (S46, 6 décembre 2026) : les deux billets se faisaient
  // concurrence avec le guide sur les mêmes requêtes (« chatgpt dots », « chatgpt dots france »,
  // « chatgpt dots europe »). Faits et sources versés dans le guide ; fichiers de contenu conservés.
  '/blog/chatgpt-dots-depuis-le-lancement': '/ressources/guides/chatgpt-dots',
  '/blog/chatgpt-dots-europe-disponibilite': '/ressources/guides/chatgpt-dots',
  // Fusions du lot D2 (7 décembre 2026) : une page par intention. Contenu utile versé dans la cible,
  // fichiers conservés (noindex), liens entrants repointés. Les guides passent par live-collection.
  '/ressources/guides/grok': '/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme',
  '/ressources/guides/deepseek': '/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme',
  '/blog/ia-sav-pme': '/cas-usages/support-sav',
  '/ressources/guides/claude-finance-pme': '/cas-usages/finance-comptabilite',
  '/blog/workflow-ia-exemples-pme': '/services/automatisations',
  '/blog/automatisation-processus-metiers-pme': '/services/automatisations',
  '/ressources/guides/combien-coute-un-agent-ia-pme': '/ressources/guides/cout-projet-ia-pme',
  '/ressources/guides/claude-tpe': '/ressources/guides/claude-pme',
  '/ressources/guides/ai-act-pme-calendrier': '/blog/ai-act-pme-utilisatrice-ia',
  '/blog/ia-rh-pme': '/cas-usages/rh',
  '/blog/chatbot-rh-pme': '/cas-usages/rh',
  // Fusions du lot F (7 décembre 2026) : coût Max, Ultra ou Team versé dans le guide prix de Claude
  // (section « max-ou-team »), installation et dépannage de l'extension versés dans le guide Claude in
  // Chrome. Fichiers conservés (noindex), liens entrants repointés.
  '/blog/claude-max-ou-team-petite-equipe': '/ressources/guides/claude-fonctionnalites-pme',
  '/blog/claude-extension-chrome': '/ressources/guides/claude-in-chrome-entreprise',
  // Fusions C11 et C12 du pack SEO (7 décembre 2026) : les billets « IA par métier » et ChatGPT Shopping
  // concurrençaient les pages secteurs sur « ia btp » et « ia e-commerce ». Faits et sources versés dans
  // /secteurs/batiment et /secteurs/e-commerce ; fichiers conservés, liens entrants repointés.
  '/blog/ia-artisan-batiment': '/secteurs/batiment',
  '/blog/ia-e-commercant': '/secteurs/e-commerce',
  '/blog/chatgpt-shopping-e-commerce': '/secteurs/e-commerce',
  // Fusion C13 du pack SEO (7 décembre 2026) : la page secteur « industrie » devient
  // /secteurs/industrie-logistique (IA et automatisation, flux logistiques compris) et absorbe les billets
  // « IA en PME industrielle » et « Claude for Manufacturing » ; fichiers de billets conservés, liens repointés.
  '/secteurs/industrie': '/secteurs/industrie-logistique',
  '/blog/ia-pme-industrielle': '/secteurs/industrie-logistique',
  '/blog/claude-for-manufacturing-pme': '/secteurs/industrie-logistique',
  // Fusion W52 (21 décembre 2026, règles 4.1-3 et 4.3 du runbook SEO) : les deux comparatifs visaient le même
  // choix, aucun n'était exploré par Google (« détectée » depuis octobre) ; colonne Zapier, hébergement et
  // verdict versés dans n8n-vs-make, qui recevait 11 liens internes contre 2. Fichier conservé (noindex).
  '/ressources/comparatifs/n8n-vs-make-vs-zapier': '/ressources/comparatifs/n8n-vs-make',
  // Fiche retirée avec l'accord de Simon (24 décembre 2026) ; fichier de contenu supprimé.
  '/cas-clients/isabelle-diaz-naturopathe': '/cas-clients',
};

/** Vrai si `pathname` est une page redirigée (donc ni générée, ni listée, ni liée). */
export function isRedirectedPath(pathname: string): boolean {
  const p = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return Object.prototype.hasOwnProperty.call(REDIRECTED_PATHS, p);
}
