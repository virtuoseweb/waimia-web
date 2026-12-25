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
  // Fusions du 25/12/2026 (plan SEO : une question, une page) · bloc écrit par fusions.mjs
  // Une seule agence d'automatisation : quatre pages se partageaient la même demande.
  automatisations: 'systemes-operationnels-ia',
  'implementation-ia-pme': 'systemes-operationnels-ia',
  // Un seul logiciel sur mesure : quatre pages vendaient la même chose à la même personne.
  'back-office-sur-mesure': 'applications-internes',
  'developpement-sur-mesure': 'applications-internes',
  'portail-client': 'applications-internes',
  lovable: 'mvp-saas',
  // Une seule page de prospection : cinq vendaient le même abonnement ; LinkedIn et les relances gardent la leur.
  'systeme-commercial': 'prospection-automatisee',
  'cold-email-b2b': 'prospection-automatisee',
  'social-selling-ia': 'prospection-linkedin',
  // Une page pour le marketing, une pour la landing page, annonces Google Ads comprises.
  'automatisation-reseaux-sociaux': 'ia-marketing',
  'systeme-acquisition': 'ia-marketing',
  'landing-page-google-ads': 'landing-pages-tunnels',
  // Réunir ses données, les suivre et les interroger : une page par besoin, celle du service.
  'centralisation-donnees': 'donnees-reporting',
  // Fin du bloc des fusions du 25/12/2026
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
  '/cas-usages/reduire-reporting': '/services/donnees-reporting',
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
  // réécrites, avec des études de cas du marché sourcées).
  // Démonstrations : la page restante reste publiée sans page d'index (décision Simon 2026-10) ; l'ancien
  // index est gardé sous `_index.astro` (src/pages/demonstrations), hors du routing. La liste des métiers,
  // /secteurs, est revenue avec le nouveau design (décision Simon du 24/12/2026).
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
  '/ressources/guides/claude-finance-pme': '/secteurs/comptabilite',
  '/blog/workflow-ia-exemples-pme': '/services/systemes-operationnels-ia',
  '/blog/automatisation-processus-metiers-pme': '/services/systemes-operationnels-ia',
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
  // Fusions du 25/12/2026 (plan SEO : une question, une page) · bloc écrit par fusions.mjs
  // Une seule agence d'automatisation : quatre pages se partageaient la même demande.
  '/cas-usages/standardiser-processus': '/services/systemes-operationnels-ia',
  // Un seul logiciel sur mesure : quatre pages vendaient la même chose à la même personne.
  '/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche': '/services/erp-crm-sur-mesure',
  '/ressources/comparatifs/lovable-vs-developpement-sur-mesure': '/services/mvp-saas',
  '/blog/applications-internes-build-vs-buy-pme': '/blog/application-metier-exemples-pme',
  '/blog/poc-ou-mvp-differences-pme': '/services/mvp-saas',
  // Une seule page de prospection : cinq vendaient le même abonnement ; LinkedIn et les relances gardent la leur.
  '/blog/ia-equipe-commerciale': '/services/prospection-automatisee',
  '/blog/automatiser-relances-b2b-sans-sdr-guide-cabinet-conseil': '/services/sequences-de-suivi',
  // Réunir ses données, les suivre et les interroger : une page par besoin, celle du service.
  '/cas-usages/centraliser-donnees': '/services/donnees-reporting',
  '/cas-usages/generer-plus-de-leads': '/services/crm-scoring-routing',
  '/ressources/guides/exports-erp-assistant-ia': '/services/donnees-reporting',
  '/ressources/guides/second-cerveau-entreprise': '/services/base-de-connaissance-ia',
  '/blog/ia-zendesk-intercom-vs-assistant': '/services/agent-support-client',
  '/blog/cabler-son-crm-en-10-jours': '/services/crm-scoring-routing',
  // Un article par métier concurrençait la page de ce métier : elle reprend ses faits et ses sources.
  '/cas-usages/finance-comptabilite': '/secteurs/comptabilite',
  '/blog/ia-agence-immobiliere': '/secteurs/immobilier',
  '/blog/dossier-competences-ia-esn': '/secteurs/esn',
  '/blog/ia-editeur-saas': '/secteurs/startup-logiciel',
  '/blog/ia-entreprise-de-proprete': '/secteurs/services-b2b',
  '/blog/ia-entretiens-annuels-cse-rgpd': '/cas-usages/rh',
  '/blog/ia-organisme-de-formation': '/secteurs/formation',
  '/blog/ia-cabinet-comptable': '/secteurs/comptabilite',
  '/blog/ia-esn': '/secteurs/esn',
  // Quatre articles de formation par fonction deviennent la page qui la vend ; le financement, un seul guide.
  '/blog/formation-ia-cpf-qualiopi': '/ressources/guides/financement-formation-ia-opco',
  '/blog/formation-ia-finance-pme': '/formations/ia-entreprise',
  '/blog/formation-ia-generative-pme': '/formations/ia-entreprise',
  '/blog/formation-ia-marketing-pme': '/formations/ia-entreprise',
  '/blog/formation-ia-rh-pme': '/formations/ia-entreprise',
  // Le métier de Simon s'explique là où il se vend ; les deux projets internes arrêtés, avec Waimia OS.
  '/cas-clients/prototypes-internes': '/cas-clients/waimia-os',
  '/cas-clients/virtuoseos': '/cas-clients/waimia-os',
  '/blog/architecte-ia-role-pme': '/services/consultant-ia-claude',
  '/blog/forward-deployed-engineer': '/services/consultant-ia-claude',
  // Une nouveauté d'éditeur n'est pas un article durable : elle entre dans le guide de son outil, tenu à jour.
  '/ressources/guides/chatgpt-navigateur-cloud-entreprise': '/ressources/guides/chatgpt-business',
  '/ressources/guides/claude-code-mods': '/ressources/guides/claude-code-entreprise',
  '/ressources/guides/claude-en-panne': '/ressources/guides/claude-ia',
  '/ressources/guides/mode-agent-chatgpt-agents-claude': '/ressources/guides/chatgpt',
  '/blog/chatgpt-skydive-mac-entreprise': '/ressources/guides/chatgpt',
  '/blog/claude-cowork-vs-claude-code': '/ressources/guides/claude-cowork',
  '/blog/claude-enterprise-auto-routeur-modeles': '/ressources/guides/quel-modele-claude-choisir',
  '/blog/claude-managed-agents-amazon-bedrock': '/ressources/guides/claude-managed-agents',
  '/blog/claude-meetings-pme': '/blog/transcription-reunions-ia-salaries',
  '/blog/claude-opus-5-6-sonnet-5-6': '/ressources/guides/quel-modele-claude-choisir',
  '/blog/claude-projets-coordinateur-team': '/ressources/guides/claude-ia',
  '/blog/claude-sheets-whiteboards-data': '/ressources/guides/claude-ia',
  '/blog/fusionner-chatgpt-personnel-business': '/ressources/guides/chatgpt-business',
  '/blog/gemini-decision-2-automatisation': '/ressources/guides/gemini',
  '/blog/gemini-helium-pme': '/ressources/guides/gemini',
  '/blog/gems-gemini-competences-workspace': '/ressources/guides/gemini',
  '/blog/google-workspace-agents-ia-mcp': '/ressources/guides/gemini',
  '/blog/gpt-6-2-astra-sol-pme': '/modeles-ia',
  '/blog/gpt-6-3-astra-pme': '/modeles-ia',
  '/blog/gpt-actions-personnalisees-mcp': '/ressources/guides/chatgpt-business',
  '/blog/installer-hermes-agent-premier-agent': '/ressources/guides/hermes-agent',
  '/blog/mistral-5-nano-flash-pme': '/ressources/guides/mistral-ai',
  '/blog/plugin-make-claude': '/ressources/guides/mcp-claude',
  '/blog/securiser-openclaw-checklist': '/ressources/guides/openclaw',
  '/blog/chatgpt-dots-regles-personnalisees-approbations': '/ressources/guides/chatgpt-dots',
  '/blog/claude-cowork-windows': '/ressources/guides/claude-cowork',
  '/blog/claude-duet-france-acces-rgpd': '/ressources/guides/claude-duet',
  '/blog/claude-duet-lancement-21-octobre-2026': '/ressources/guides/claude-duet',
  '/blog/claude-fable-5-2-mythos-5-2': '/ressources/guides/quel-modele-claude-choisir',
  '/blog/hermes-agent-v0-22-modeles-locaux-connecteurs': '/ressources/guides/hermes-agent',
  '/blog/mods-claude-code-securite-pme': '/ressources/guides/claude-code-entreprise',
  '/blog/openclaw-2-0-migration-changements': '/ressources/guides/openclaw',
  // Un comparatif par choix à faire, un article par question : les doublons rejoignent la page principale.
  '/ressources/comparatifs/claude-code-vs-cursor': '/ressources/comparatifs/claude-code-vs-codex-vs-vibe',
  '/ressources/guides/rpa-ou-agent-ia': '/blog/agent-ia-vs-automatisation-classique-2026',
  '/blog/agent-ia-toujours-actif-missions-pme': '/blog/agents-ia-toujours-actifs-pme',
  '/blog/claude-code-gitlab-ci': '/blog/agent-de-code-ci-github-actions',
  '/blog/dust-vs-agent-sur-mesure': '/blog/dust-avis-prix',
  '/blog/meilleure-ia-pour-coder': '/ressources/comparatifs/claude-code-vs-codex-vs-vibe',
  '/blog/agent-ia-24-7-pme': '/blog/agents-ia-toujours-actifs-pme',
  '/blog/avis-n8n-vs-zapier-2026': '/ressources/comparatifs/n8n-vs-make',
  '/blog/claude-chatgpt-mistral-offres-equipe': '/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme',
  '/blog/cout-agent-ia-toujours-actif': '/blog/agents-ia-toujours-actifs-pme',
  // n8n et Make : installer, comprendre, réparer et veiller, une page pour chacun.
  '/ressources/guides/installer-n8n': '/ressources/guides/n8n-auto-heberge-rgpd',
  '/ressources/guides/nod-n8n': '/blog/n8n-c-est-quoi',
  '/blog/automatiser-veille-claude-n8n': '/blog/veille-reglementaire-automatisee-pme',
  '/blog/make-gestion-erreurs-ia': '/blog/workflow-erreur-n8n-ia',
  '/blog/n8n-3-stable-migration': '/ressources/guides/n8n-auto-heberge-rgpd',
  '/blog/n8n-self-healing-workflows': '/blog/workflow-erreur-n8n-ia',
  '/blog/cles-api-automatisation-securite-pme': '/blog/acces-agent-ia-identifiants-pme',
  // Le budget, les aides et le gain : un guide ou un outil par question.
  '/ressources/guides/roi-automatisation': '/ressources/outils/calculateur-roi-ia',
  '/ressources/guides/cout-integration-claude-pme': '/ressources/guides/cout-projet-ia-pme',
  '/blog/aides-regionales-diagnostic-ia': '/ressources/guides/aides-financement-projet-ia',
  '/blog/impulsion-ia-2027-dialogue-social': '/ressources/guides/aides-financement-projet-ia',
  '/blog/saisie-automatique-factures-pme': '/ressources/guides/automatisation-comptable',
  // Site internet et conformité : la question à côté se lit sur la page principale.
  '/blog/questionnaire-securite-portail-achat': '/blog/questionnaire-securite-ia',
  '/blog/ai-act-article-50-images-publicitaires': '/ressources/guides/chatbot-transparence-article-50',
  '/blog/ai-caiq-questionnaire-ia': '/blog/questionnaire-securite-ia',
  '/blog/audit-site-internet-pme': '/ressources/outils/grille-audit-site-internet',
  '/blog/cahier-des-charges-refonte-site': '/ressources/guides/cahier-des-charges-site-internet',
  '/blog/faux-avis-ia': '/blog/analyser-avis-clients-ia-rgpd',
  // Fin du bloc des fusions du 25/12/2026
};

/** Vrai si `pathname` est une page redirigée (donc ni générée, ni listée, ni liée). */
export function isRedirectedPath(pathname: string): boolean {
  const p = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return Object.prototype.hasOwnProperty.call(REDIRECTED_PATHS, p);
}
