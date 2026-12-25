/**
 * internal-mesh.ts · Maillage interne AUTOMATIQUE (source unique des liens connexes).
 *
 * Refonte C 2026-10 · le maillage était une suite de listes écrites à la main, rendues sur
 * trois gabarits seulement (cas client, cas d'usage, secteur). Résultat mesuré sur le
 * build : 10 pages indexables sans aucun lien entrant contextuel, 12 avec un ou deux, et
 * des liens vers des pages noindex ou redirigées. Il est maintenant CALCULÉ :
 *
 *   1. REGISTRE (`PAGES`) : chaque page de contenu déclare son libellé, sa nature et ses
 *      thèmes. C'est la seule chose à tenir à jour quand on ajoute une page.
 *   2. FILTRE : une page n'entre dans le maillage que si elle EXISTE et est INDEXABLE
 *      (fichier source présent, pas dépubliée, pas noindex). Une page prévue mais pas
 *      encore créée peut donc être déclarée d'avance : elle s'active toute seule.
 *   3. CALCUL : chaque page émettrice lie les trois pages suivantes de l'anneau de chacun
 *      de ses thèmes (donc des pages du même sujet), puis une passe d'équilibrage garantit
 *      que toute page du registre reçoit au moins `MIN_INBOUND` liens entrants.
 *
 * Hubs de service : un hub (SERVICE_HUB_PATHS) lie en plus TOUS ses enfants du catalogue
 * (hubChildren, alimenté par sitemap.ts), pas seulement trois par thème.
 *
 * Garanties : 0 lien fabriqué (routes du registre, vérifiées sur disque), 0 lien vers soi,
 * 0 lien vers une page noindex ou redirigée, aucune page du registre orpheline.
 * Rendu : section cataloguée `related-links` (packages/ds-kernel/.../related-links/schema.ts),
 * posée par Base.astro sur les pages de contenu, ou par le gabarit quand il a déjà la sienne.
 * Contrôle : `node scripts/check-internal-mesh.mjs` (rapport des liens entrants sur le build).
 *
 * Labels concis, voix active, 0 tiret cadratin (rule 58).
 */

import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DEPUBLISHED_SERVICE_IDS, DEPUBLISHED_DEMONSTRATION_IDS, isRedirectedPath } from '../data/depublished';
import { NOINDEX_SITEMAP_PATHS } from '../data/sitemap-noindex-exclude';
import { SILOS } from '../data/taxonomies';
import { AUDIT_BOOKING_HREF, AUDIT_BOOKING_LABEL } from '../data/conversion';
import { resolveEssayLead } from './templates/essay';
import { listRouteSources } from './seo/lastmod.mjs';
import { SERVICE_HUB_PATHS, hubChildren } from './seo/service-catalog';

type Lang = 'fr' | 'en';

/** Nombre minimal de liens entrants contextuels garanti à chaque page du registre. */
export const MIN_INBOUND = 3;
/**
 * Pages non indexées par Google depuis plus de trois collectes (« détectée » ou « inconnue »,
 * runbook SEO section 4.1, règle 3 ; décision du 2 novembre 2026, collecte du 1er novembre) :
 * seuil de liens entrants relevé à REINFORCED_INBOUND, liens pris d'abord sur des pages du
 * même thème, puis hors de cette liste. Retirer une page de la liste dès qu'une collecte la montre indexée.
 */
export const REINFORCED_INBOUND = 6;
export const REINFORCED_PAGES: ReadonlySet<string> = new Set([
  '/services/automatisations',
  '/services/systeme-acquisition',
  '/ressources/comparatifs/n8n-vs-make',
  '/ressources/comparatifs/geo-vs-seo',
  '/ressources/diagnostics/maturite-ia',
  '/ressources/outils/grille-taches-a-automatiser',
  '/formations/automatisation',
  '/cas-usages/centraliser-donnees',
  '/cas-clients/amploi',
  '/cas-clients/les-carnets-de-montpellier',
  '/equipe/simon-beros',
  '/blog/forward-deployed-engineer',
]);
const minInbound = (route: string) => (REINFORCED_PAGES.has(route) ? REINFORCED_INBOUND : MIN_INBOUND);
/** Liens émis par thème depuis une page. */
const LINKS_PER_TOPIC = 3;

/**
 * Page de service (money page) de chaque silo : tout article, guide, comparatif ou diagnostic
 * la lie, quel que soit son rang dans l'anneau. Dérivée du `pillar` de SILOS
 * (src/data/taxonomies.ts), sauf `claude` dont le pilier est un guide : la page de service
 * est alors l'intégration Claude. Une page absente ou noindex est ignorée (filtre `live`).
 */
export const MONEY_PAGE: Record<Topic, string> = Object.fromEntries(
  Object.entries(SILOS).map(([silo, def]) => [silo, silo === 'claude' ? '/services/integration-claude' : def.pillar]),
) as Record<Topic, string>;
/** Natures de page qui portent le lien vers la page de service de leur silo. */
const LINKS_TO_MONEY_PAGE: ReadonlySet<Kind> = new Set<Kind>(['article', 'guide', 'comparatif', 'diagnostic']);
/**
 * Guide pilier de chaque silo (`guide` de SILOS), lié par les mêmes natures de page que la page
 * de service. Un silo sans guide (studio) n'a pas d'entrée.
 */
const PILLAR_GUIDE: Partial<Record<Topic, string>> = Object.fromEntries(
  Object.entries(SILOS).flatMap(([silo, def]) => (def.guide ? [[silo, def.guide]] : [])),
) as Partial<Record<Topic, string>>;
/** Guide pilier → silo : sert au groupe « Tout le dossier » du guide pilier lui-même. */
const PILLAR_GUIDE_SILO: Map<string, Topic> = new Map(
  Object.entries(PILLAR_GUIDE).map(([silo, guide]) => [guide as string, silo as Topic]),
);
/**
 * Plafond du groupe « Tout le dossier » d'un guide pilier : 15, seuil de la règle L.3 n° 2 du pack du
 * 6/12 (le pilier liste toutes ses grappes ; au-delà de 15 liens, on crée un sous-pilier). Un silo de
 * 15 pages ou moins est donc listé en entier.
 */
const DOSSIER_MAX = 15;
/**
 * Cas client → service qu'il a réellement utilisé (pack du 6/12, chap. 7.4, tâche F2). Chaque paire
 * s'appuie sur le contenu du cas, cité ici. Lien dans les deux sens (étape 4 de buildGraph).
 * Desangles ↔ secteurs/batiment et les Carnets ↔ implantations/montpellier sont déjà liés dans le
 * contenu, dans les deux sens.
 */
const CASE_SERVICES: Record<string, string[]> = {
  // cases/amploi.json : « Amploi : site Astro, CRM HubSpot et skills Claude ».
  '/cas-clients/amploi': ['/formations/claude-code'],
  // cases/inbound-value.json : « Serveur MCP réalisé pour l'agence Inbound Value ».
  '/cas-clients/inbound-value': ['/services/agents-ia'],
  // cases/brow-x-professionnel.json : « Brow.X : agent IA pour le SAV ».
  '/cas-clients/brow-x-professionnel': ['/services/agent-support-client'],
};

type Topic =
  | 'automatisation'
  | 'agents'
  | 'claude'
  | 'applications'
  | 'commercial'
  | 'acquisition'
  | 'donnees'
  | 'conseil'
  | 'conformite'
  | 'formation'
  | 'studio'
  | 'web';

type Kind =
  | 'service'
  | 'audit'
  | 'formation'
  | 'guide'
  | 'comparatif'
  | 'diagnostic'
  | 'article'
  | 'cas-usage'
  | 'cas-client'
  | 'implantation'
  | 'secteur'
  | 'studio';

interface PageDef {
  label_fr: string;
  label_en: string;
  kind: Kind;
  /** Thèmes, du plus central au plus secondaire. */
  topics: Topic[];
  /** Faux : la page reçoit des liens mais n'affiche pas de bloc de maillage (hub, tarifs…). */
  emit?: boolean;
}

// ───────────────────────────── Registre des pages ─────────────────────────────
// L'ORDRE compte : il définit les anneaux (une page lie celles qui la suivent dans son
// thème). Garder les pages d'un même sujet proches les unes des autres.
// Thème `claude` = assistants et plateformes de modèles (Claude, ChatGPT, MCP, comparatifs).
// Thème `conformite` = RGPD, AI Act, charte d'usage, fonctions à risque (RH).

const PAGES: Record<string, PageDef> = {
  // ── Automatisation ──
  '/services/systemes-operationnels-ia': { label_fr: "Agence d'automatisation IA", label_en: 'AI automation agency', kind: 'service', topics: ['automatisation', 'agents'] },
  '/blog/n8n-3-stable-migration': { label_fr: 'n8n 3 stable : migrer ou rester en 2.x', label_en: 'n8n 3 stable: migrate or stay on 2.x', kind: 'article', topics: ['automatisation'] },
  '/blog/n8n-self-healing-workflows': { label_fr: 'n8n self-healing : quand activer l\'auto-réparation', label_en: 'n8n self-healing: when to turn on auto-repair', kind: 'article', topics: ['automatisation', 'agents'] },
  '/services/automatisations': { label_fr: 'Automatisation des processus', label_en: 'Process automation', kind: 'service', topics: ['automatisation'] },
  '/services/automatisation-n8n': { label_fr: 'Agence n8n', label_en: 'n8n agency', kind: 'service', topics: ['automatisation'] },
  '/services/automatisation-make': { label_fr: 'Automatisation Make', label_en: 'Make automation', kind: 'service', topics: ['automatisation'] },
  '/ressources/comparatifs/n8n-vs-make': { label_fr: 'n8n, Make ou Zapier : le comparatif', label_en: 'n8n vs Make vs Zapier', kind: 'comparatif', topics: ['automatisation'] },
  '/ressources/templates-n8n': { label_fr: 'Templates n8n : dix workflows à importer', label_en: 'n8n templates: ten workflows to import', kind: 'guide', topics: ['automatisation'] },
  '/ressources/guides/n8n-prix': { label_fr: 'n8n : prix et coût complet', label_en: 'n8n: pricing and full cost', kind: 'guide', topics: ['automatisation'] },
  '/ressources/guides/rpa-ou-agent-ia': { label_fr: 'RPA, API ou agent IA : comment choisir', label_en: 'RPA, API or AI agent: how to choose', kind: 'guide', topics: ['automatisation', 'agents'] },
  '/blog/n8n-c-est-quoi': { label_fr: "n8n, c'est quoi", label_en: 'What is n8n', kind: 'article', topics: ['automatisation'] },
  '/ressources/guides/nod-n8n': { label_fr: 'Nod, l\'agent personnel de n8n', label_en: "Nod, n8n's personal agent", kind: 'guide', topics: ['automatisation', 'agents'] },
  '/blog/avis-n8n-vs-zapier-2026': { label_fr: 'n8n ou Zapier : notre avis', label_en: 'n8n vs Zapier: our take', kind: 'article', topics: ['automatisation'] },
  '/blog/workflow-erreur-n8n-ia': { label_fr: "Workflow d'erreur n8n pour les appels IA", label_en: 'n8n error workflow for AI calls', kind: 'article', topics: ['automatisation', 'agents'] },
  '/blog/make-gestion-erreurs-ia': { label_fr: "Gestion des erreurs Make pour les appels IA", label_en: 'Make error handling for AI calls', kind: 'article', topics: ['automatisation', 'agents'] },
  '/blog/plafond-depense-api-ia': { label_fr: "Plafonner la dépense d'une API d'IA", label_en: 'Capping AI API spend', kind: 'article', topics: ['automatisation', 'agents'] },
  '/blog/cles-api-automatisation-securite-pme': { label_fr: 'Clés API dans n8n et Make : les sécuriser', label_en: 'Securing API keys in n8n and Make', kind: 'article', topics: ['automatisation', 'conformite'] },
  '/cas-usages/standardiser-processus': { label_fr: "Automatiser l'administratif", label_en: 'Standardise processes', kind: 'cas-usage', topics: ['automatisation'] },
  '/cas-usages/finance-comptabilite': { label_fr: 'IA et automatisation de la comptabilité', label_en: 'AI and accounting automation', kind: 'cas-usage', topics: ['automatisation', 'donnees'] },
  '/cas-usages/rh': { label_fr: 'IA et automatisation des ressources humaines', label_en: 'AI and HR automation', kind: 'cas-usage', topics: ['automatisation', 'conformite'] },
  '/ressources/guides/taches-a-automatiser-pme': { label_fr: "Guide : quelles tâches automatiser d'abord", label_en: 'Guide: which tasks to automate first', kind: 'guide', topics: ['automatisation', 'conseil'] },
  '/blog/data-act-changement-fournisseur-ia': { label_fr: 'Data Act : quitter un abonnement IA en 2027', label_en: 'Data Act: leaving an AI subscription in 2027', kind: 'article', topics: ['conformite', 'claude'] },
  '/blog/mistral-5-nano-flash-pme': { label_fr: 'Mistral 5 Nano et Flash : prix, licence, données', label_en: 'Mistral 5 Nano and Flash: price, licence, data', kind: 'article', topics: ['conformite', 'claude'] },
  '/blog/gemini-helium-pme': { label_fr: 'Gemini Helium : prix, PDF et factures', label_en: 'Gemini Helium: price, PDFs and invoices', kind: 'article', topics: ['automatisation', 'claude'] },
  '/blog/google-workspace-agents-ia-mcp': { label_fr: 'Agents IA sur Gmail et Drive : la règle Google de 2027', label_en: 'AI agents on Gmail and Drive: Google\'s 2027 rule', kind: 'article', topics: ['agents', 'conformite'] },
  '/blog/chatgpt-skydive-mac-entreprise': { label_fr: 'ChatGPT Skydive en PME : accès, prix, contrôle', label_en: 'ChatGPT Skydive for SMBs: access, cost, control', kind: 'article', topics: ['agents', 'conformite'] },
  '/ressources/guides/chatgpt-navigateur-cloud-entreprise': { label_fr: 'Navigateur cloud de ChatGPT en entreprise', label_en: 'ChatGPT cloud browser for business', kind: 'guide', topics: ['agents', 'conformite'] },
  '/blog/agent-ia-gratuit': { label_fr: 'Agent IA gratuit : cinq outils pour essayer', label_en: 'Free AI agent: five tools to try', kind: 'article', topics: ['agents'] },
  '/blog/agent-ia-vs-automatisation-classique-2026': { label_fr: 'Agent IA ou automatisation : choisir étape par étape', label_en: 'AI agent or automation: choosing step by step', kind: 'article', topics: ['agents', 'automatisation'] },
  '/blog/dust-vs-agent-sur-mesure': { label_fr: 'Dust ou agent sur mesure : que choisir en PME', label_en: 'Dust or a custom agent: what an SME should choose', kind: 'article', topics: ['agents'] },
  '/blog/limova-avis-alternative': { label_fr: 'Limova avis : prix, limites et alternative', label_en: 'Limova review: pricing, limits and alternative', kind: 'article', topics: ['agents'] },
  '/blog/dust-avis-prix': { label_fr: 'Dust avis : prix, crédits et limites en PME', label_en: 'Dust review: price, credits and limits for SMEs', kind: 'article', topics: ['agents'] },
  '/ressources/guides/agent-ia-definition': { label_fr: 'Agent IA : définition et limites', label_en: 'AI agent: definition and limits', kind: 'guide', topics: ['agents', 'automatisation'] },
  '/ressources/guides/llm-rag-dirigeant': { label_fr: 'LLM et RAG : définitions pour dirigeants', label_en: 'LLM and RAG: definitions for business owners', kind: 'guide', topics: ['agents', 'claude'] },
  '/blog/agent-ia-entreprise-exemples': { label_fr: 'Agent IA en entreprise : exemples par fonction', label_en: 'AI agents in business: examples by function', kind: 'article', topics: ['agents', 'automatisation'] },
  '/ressources/guides/claude-duet': { label_fr: "Claude Duet : l'agent proactif d'Anthropic", label_en: "Claude Duet: Anthropic's proactive agent", kind: 'guide', topics: ['claude', 'agents'] },
  '/ressources/guides/chatgpt-dots': { label_fr: 'ChatGPT dots : les agents toujours actifs d\'OpenAI', label_en: "ChatGPT dots: OpenAI's always-on agents", kind: 'guide', topics: ['agents', 'claude'] },
  '/ressources/guides/mode-agent-chatgpt-agents-claude': { label_fr: 'Mode agent ChatGPT et agents Claude en PME', label_en: 'ChatGPT agent mode and Claude agents for SMEs', kind: 'guide', topics: ['agents', 'claude'] },
  '/ressources/comparatifs/claude-duet-vs-chatgpt-dots': { label_fr: 'Claude Duet ou ChatGPT dots', label_en: 'Claude Duet or ChatGPT dots', kind: 'comparatif', topics: ['agents', 'claude'] },
  '/ressources/guides/hermes-agent': { label_fr: "Hermes Agent : l'agent open source qui apprend", label_en: 'Hermes Agent: the open source agent that learns', kind: 'guide', topics: ['agents', 'automatisation'] },
  '/ressources/guides/openclaw': { label_fr: 'OpenClaw 2.0 : fonctions, sécurité et usage en entreprise', label_en: 'OpenClaw 2.0: features, security and business use', kind: 'guide', topics: ['agents', 'automatisation'] },
  '/ressources/comparatifs/hermes-agent-vs-openclaw': { label_fr: 'Hermes Agent ou OpenClaw', label_en: 'Hermes Agent or OpenClaw', kind: 'comparatif', topics: ['agents', 'automatisation'] },
  '/blog/agents-ia-toujours-actifs-pme': { label_fr: 'Agent IA toujours actif : propriétaire ou open source', label_en: 'Always-on AI agents: proprietary or open source', kind: 'article', topics: ['agents', 'claude'] },
  '/blog/gemini-agent-minis-workspace-pme': { label_fr: 'Gemini agent et minis dans Workspace : décider avant d\'activer', label_en: 'Gemini agent and minis in Workspace: decide before enabling', kind: 'article', topics: ['agents', 'conformite'] },
  '/blog/claude-enterprise-auto-routeur-modeles': { label_fr: 'Claude Enterprise Auto : le routeur de modèles', label_en: 'Claude Enterprise Auto: the model router', kind: 'article', topics: ['claude', 'conseil'] },
  '/blog/claude-design-standalone-fermeture-14-decembre-2026': { label_fr: "Claude Design : le site autonome a fermé le 14 décembre 2026", label_en: "Claude Design: the standalone site closed on 14 December 2026", kind: 'article', topics: ['claude'] },
  '/blog/claude-duet-lancement-21-octobre-2026': { label_fr: "Claude Duet est lancé : ce qu'Anthropic a annoncé", label_en: "Claude Duet is launched: what Anthropic announced", kind: 'article', topics: ['claude', 'agents'] },
  '/blog/claude-duet-ou-claude-cowork': { label_fr: "Claude Duet ou Claude Cowork : la différence", label_en: "Claude Duet or Claude Cowork: the difference", kind: 'article', topics: ['claude', 'agents'] },
  '/blog/claude-duet-france-acces-rgpd': { label_fr: "Claude Duet en France : accès et RGPD", label_en: "Claude Duet in France: access and GDPR", kind: 'article', topics: ['claude', 'conformite'] },
  '/blog/chatgpt-dots-regles-personnalisees-approbations': { label_fr: "ChatGPT dots : règles et approbations", label_en: "ChatGPT dots: rules and approvals", kind: 'article', topics: ['agents', 'conformite'] },
  '/blog/installer-hermes-agent-premier-agent': { label_fr: "Installer Hermes Agent : un premier agent prudent", label_en: "Installing Hermes Agent: a careful first agent", kind: 'article', topics: ['agents', 'automatisation'] },
  '/blog/hermes-agent-v0-22-modeles-locaux-connecteurs': { label_fr: "Hermes Agent v0.22 : modèles locaux et connecteurs", label_en: "Hermes Agent v0.22: local models and connectors", kind: 'article', topics: ['agents', 'automatisation'] },
  '/blog/openclaw-2-0-migration-changements': { label_fr: "OpenClaw 2.0 : changements et migration", label_en: "OpenClaw 2.0: changes and migration", kind: 'article', topics: ['agents', 'automatisation'] },
  '/blog/acces-agent-ia-identifiants-pme': { label_fr: "Donner accès à un agent IA : identifiants et droits", label_en: "Giving an AI agent access: credentials and rights", kind: 'article', topics: ['agents', 'conformite'] },
  '/blog/securiser-openclaw-checklist': { label_fr: "Sécuriser OpenClaw : checklist avant production", label_en: "Securing OpenClaw: pre-production checklist", kind: 'article', topics: ['agents', 'conformite'] },
  '/blog/agent-ia-toujours-actif-missions-pme': { label_fr: "Agent IA toujours actif : sept missions pour une PME", label_en: "Always-on AI agent: seven missions for an SMB", kind: 'article', topics: ['agents', 'automatisation'] },
  '/blog/cout-agent-ia-toujours-actif': { label_fr: "Coût d'un agent IA toujours actif", label_en: "Cost of an always-on AI agent", kind: 'article', topics: ['agents', 'conseil'] },

  // ── Agents IA et Claude ──
  '/services/agents-ia': { label_fr: 'Agents IA pour entreprise', label_en: 'AI agents for business', kind: 'service', topics: ['agents', 'claude'] },
  '/services/agents-ia-open-source': { label_fr: 'Agents IA open source : déploiement et exploitation', label_en: 'Open source AI agents: deployment and operations', kind: 'service', topics: ['agents', 'automatisation'] },
  '/services/integration-hermes-agent': { label_fr: 'Intégration Hermes Agent en entreprise', label_en: 'Hermes Agent integration for business', kind: 'service', topics: ['agents', 'automatisation'] },
  '/services/integration-openclaw': { label_fr: 'Intégration OpenClaw en entreprise', label_en: 'OpenClaw integration for business', kind: 'service', topics: ['agents', 'automatisation'] },
  '/services/agent-support-client': { label_fr: 'Agence chatbot et agent de service client', label_en: 'Chatbot and customer service agent', kind: 'service', topics: ['agents'] },
  '/services/agent-vocal-ia': { label_fr: "Agent vocal IA pour PME", label_en: "AI voice agent for SMBs", kind: 'service', topics: ['agents'] },
  '/services/agent-qualification-leads': { label_fr: 'Agent IA de qualification de leads', label_en: 'AI lead qualification agent', kind: 'service', topics: ['agents', 'commercial'] },
  '/services/agent-traitement-documents': { label_fr: 'Agent IA de traitement de documents', label_en: 'AI document processing agent', kind: 'service', topics: ['agents', 'automatisation'] },
  '/cas-usages/support-sav': { label_fr: 'Automatiser le service client et le SAV', label_en: 'Automating customer service', kind: 'cas-usage', topics: ['agents', 'automatisation'] },
  '/cas-clients/brow-x-professionnel': { label_fr: 'Cas client : Brow.X Professionnel', label_en: 'Case: Brow.X Professionnel', kind: 'cas-client', topics: ['agents', 'automatisation'] },
  '/services/base-de-connaissance-ia': { label_fr: 'Base de connaissance IA', label_en: 'AI knowledge base', kind: 'service', topics: ['agents', 'claude'] },
  '/ressources/guides/second-cerveau-entreprise': { label_fr: 'Second cerveau en entreprise : quand il vaut le coût', label_en: 'Company second brain: when it is worth the cost', kind: 'guide', topics: ['agents', 'claude', 'conseil'] },
  '/services/integration-claude': { label_fr: 'Claude en entreprise', label_en: 'Claude for business', kind: 'service', topics: ['claude', 'agents'] },
  '/services/integration-mistral-ai': { label_fr: 'Intégration Mistral AI aux outils métier', label_en: 'Mistral AI integration for business tools', kind: 'service', topics: ['claude', 'agents'] },
  '/services/integration-chatgpt-openai': { label_fr: 'Intégration ChatGPT et OpenAI aux outils métier', label_en: 'ChatGPT and OpenAI integration for business tools', kind: 'service', topics: ['claude', 'agents'] },
  '/ressources/guides/claude-ia': { label_fr: 'Claude IA : le guide complet', label_en: 'Claude AI: the complete guide', kind: 'guide', topics: ['claude'] },
  '/ressources/guides/chatgpt-business': { label_fr: 'ChatGPT Business : prix, sièges et réglages', label_en: 'ChatGPT Business: price, seats and settings', kind: 'guide', topics: ['claude', 'conseil'] },
  '/blog/gpt-actions-personnalisees-mcp': { label_fr: 'Refaire les actions des GPT personnalisés', label_en: 'Rebuilding custom GPT actions', kind: 'article', topics: ['claude', 'agents'] },
  '/blog/fusionner-chatgpt-personnel-business': { label_fr: 'Migrer un compte ChatGPT personnel vers Business', label_en: 'Moving a personal ChatGPT to Business', kind: 'article', topics: ['claude', 'conformite'] },
  '/ressources/guides/chatgpt': { label_fr: 'ChatGPT : le guide complet', label_en: 'ChatGPT: the complete guide', kind: 'guide', topics: ['claude'] },
  '/ressources/guides/mistral-ai': { label_fr: 'Mistral AI et Le Chat : le guide', label_en: 'Mistral AI and Le Chat: the guide', kind: 'guide', topics: ['claude', 'conformite'] },
  '/blog/gems-gemini-competences-workspace': { label_fr: 'Gems Gemini remplacés par les compétences sur Workspace', label_en: 'Gemini Gems replaced by skills on Workspace', kind: 'article', topics: ['claude', 'conformite'] },
  '/ressources/guides/gemini': { label_fr: 'Gemini de Google : le guide complet', label_en: "Google's Gemini: the complete guide", kind: 'guide', topics: ['claude'] },
  '/ressources/guides/ia-image-entreprise': { label_fr: 'IA image en entreprise : le guide', label_en: 'Image AI at work: the guide', kind: 'guide', topics: ['claude', 'acquisition', 'conformite'] },
  '/ressources/guides/ia-video-entreprise': { label_fr: 'IA vidéo en entreprise : le guide', label_en: 'Video AI at work: the guide', kind: 'guide', topics: ['claude', 'acquisition', 'conformite'] },
  '/ressources/guides/claude-pme': { label_fr: 'Guide complet : déployer Claude en PME', label_en: 'Pillar guide: deploying Claude in an SMB', kind: 'guide', topics: ['claude', 'conseil'] },
  '/ressources/guides/choisir-agence-ia-pme': { label_fr: 'Agence IA en France : 10 critères et 8 agences comparées', label_en: 'AI agency in France: 10 criteria and 8 agencies compared', kind: 'guide', topics: ['claude', 'conseil'] },
  '/ressources/guides/cout-integration-claude-pme': { label_fr: "Coût d'une intégration Claude en PME", label_en: 'Cost of a Claude integration for SMBs', kind: 'guide', topics: ['claude', 'conseil'] },
  '/ressources/guides/financement-formation-ia-opco': { label_fr: 'Financer une formation IA avec un OPCO', label_en: 'Funding AI training through an OPCO', kind: 'guide', topics: ['formation', 'conformite', 'claude'] },
  '/ressources/guides/claude-rgpd-pme': { label_fr: 'Claude et RGPD en PME', label_en: 'Claude and GDPR for SMBs', kind: 'guide', topics: ['claude', 'conformite'] },
  '/ressources/guides/cout-projet-ia-pme': { label_fr: 'Combien coûte un projet IA en PME', label_en: 'How much an AI project costs an SMB', kind: 'guide', topics: ['conseil', 'automatisation'] },
  '/ressources/guides/aides-financement-projet-ia': { label_fr: "Aides et financements d'un projet IA", label_en: 'Funding an AI project', kind: 'guide', topics: ['conseil', 'formation'] },
  '/ressources/guides/agent-sav-architecture': { label_fr: "Agent IA de service client : architecture et mesure", label_en: 'AI customer service agent: architecture and measurement', kind: 'guide', topics: ['agents', 'automatisation'] },
  '/blog/ia-zendesk-intercom-vs-assistant': { label_fr: 'IA de Zendesk ou Intercom, ou ChatGPT et Claude branchés', label_en: 'Zendesk or Intercom AI, or ChatGPT and Claude connected', kind: 'article', topics: ['agents', 'claude'] },
  '/blog/automatiser-relance-devis-n8n': { label_fr: 'Automatiser la relance de devis avec n8n', label_en: 'Automate quote follow-ups with n8n', kind: 'article', topics: ['automatisation', 'commercial'] },
  '/blog/veille-reglementaire-automatisee-pme': { label_fr: 'Veille réglementaire automatisée : flux, tri, décision', label_en: 'Automated regulatory monitoring: feeds, sorting, decision', kind: 'article', topics: ['automatisation', 'conformite'] },
  '/blog/gemini-decision-2-automatisation': { label_fr: 'Gemini Decision 2 : trier leads et tickets', label_en: 'Gemini Decision 2: sorting leads and tickets', kind: 'article', topics: ['automatisation', 'agents'] },
  '/blog/trier-emails-entrant-claude-n8n': { label_fr: 'Trier ses e-mails avec Claude et n8n', label_en: 'Sort emails with Claude and n8n', kind: 'article', topics: ['automatisation', 'claude', 'agents'] },
  '/blog/automatiser-veille-claude-n8n': { label_fr: 'Automatiser sa veille avec n8n et Claude', label_en: 'Automate your monitoring with n8n and Claude', kind: 'article', topics: ['automatisation', 'claude'] },
  '/ressources/guides/tutoriel-make-tri-emails-claude': { label_fr: 'Tutoriel Make : trier ses e-mails avec Claude', label_en: 'Make tutorial: sort emails with Claude', kind: 'guide', topics: ['automatisation', 'claude'] },
  '/blog/plugin-make-claude': { label_fr: 'Plugin Make pour Claude : les autorisations à donner', label_en: 'Make plugin for Claude: the permissions to grant', kind: 'article', topics: ['automatisation', 'claude'] },
  '/blog/make-avis-prix': { label_fr: 'Make avis : prix, crédits et limites en PME', label_en: 'Make review: price, credits and limits for SMEs', kind: 'article', topics: ['automatisation'] },
  '/blog/creer-agent-ia-claude': { label_fr: 'Agent IA Claude : quatre façons de le construire', label_en: 'Claude AI agent: four ways to build one', kind: 'article', topics: ['agents', 'claude'] },
  '/blog/claude-microsoft-copilot-pme': { label_fr: 'Claude dans Microsoft Copilot', label_en: 'Claude in Microsoft Copilot', kind: 'article', topics: ['claude', 'conformite'] },
  '/blog/microsoft-365-copilot-avis-prix': { label_fr: 'Microsoft 365 Copilot : prix, avis et limites', label_en: 'Microsoft 365 Copilot: price, review and limits', kind: 'article', topics: ['claude', 'conformite'] },
  '/blog/connecter-claude-wordpress-shopify-mcp': { label_fr: 'Connecter Claude à WordPress et Shopify', label_en: 'Connecting Claude to WordPress and Shopify', kind: 'article', topics: ['claude', 'web'] },
  '/ressources/guides/claude-for-small-business': { label_fr: 'Claude for Small Business en France', label_en: 'Claude for Small Business in France', kind: 'guide', topics: ['claude', 'conseil'] },
  '/ressources/guides/claude-desktop': { label_fr: 'Claude Desktop : installer et utiliser l\'application', label_en: 'Claude Desktop: install and use the app', kind: 'guide', topics: ['claude'] },
  '/ressources/guides/claude-api': { label_fr: 'API Claude : clé, premier appel et prix', label_en: 'Claude API: key, first call and pricing', kind: 'guide', topics: ['claude'] },
  '/ressources/guides/installer-claude-code': { label_fr: 'Installer Claude Code sur macOS, Windows et Linux', label_en: 'Install Claude Code on macOS, Windows and Linux', kind: 'guide', topics: ['claude'] },
  '/ressources/guides/claude-cowork': { label_fr: 'Claude Cowork est désormais Claude', label_en: 'Claude Cowork is now Claude', kind: 'guide', topics: ['claude', 'conformite'] },
  '/ressources/guides/mcp-claude': { label_fr: 'Guide MCP : brancher Claude à vos outils', label_en: 'MCP guide: connecting Claude to your tools', kind: 'guide', topics: ['claude', 'agents'] },
  '/ressources/guides/claude-en-panne': { label_fr: 'Claude en panne : vérifier, contourner', label_en: 'Claude down: check and work around', kind: 'guide', topics: ['claude'] },
  '/ressources/guides/claude-fonctionnalites-pme': { label_fr: 'Guide : fonctionnalités, offres et prix de Claude', label_en: 'Guide: Claude features, plans and pricing', kind: 'guide', topics: ['claude', 'conseil'] },
  '/blog/claude-projets-coordinateur-team': { label_fr: 'Nouveaux projets Claude sur Team : ce que le propriétaire décide', label_en: 'New Claude projects on Team: what the owner decides', kind: 'article', topics: ['claude', 'conformite'] },
  '/blog/claude-meetings-pme': { label_fr: 'Claude Meetings : réglages et information en PME', label_en: 'Claude Meetings: settings and notice for SMBs', kind: 'article', topics: ['claude', 'conformite'] },
  '/blog/claude-sheets-whiteboards-data': { label_fr: 'Claude Sheets, Whiteboards et Data : ce qui change en PME', label_en: 'Claude Sheets, Whiteboards and Data: what changes for an SMB', kind: 'article', topics: ['claude', 'conseil'] },
  '/blog/claude-artefacts-applications-bureau': { label_fr: 'Artefacts Claude en applications Mac et Windows : réglages', label_en: 'Claude artifacts as Mac and Windows apps: settings', kind: 'article', topics: ['claude', 'applications'] },
  '/blog/claude-code-gitlab-ci': { label_fr: 'Claude Code dans GitLab CI/CD : revue de code, clés et droits', label_en: 'Claude Code in GitLab CI/CD: code review, keys and permissions', kind: 'article', topics: ['claude', 'applications'] },
  '/blog/agent-de-code-ci-github-actions': { label_fr: 'Claude Code ou Codex dans GitHub Actions : agent de code en CI', label_en: 'Claude Code or Codex in GitHub Actions: a coding agent in CI', kind: 'article', topics: ['claude', 'applications'] },
  '/blog/claude-ship-pme': { label_fr: 'Claude Ship : laisser Claude approuver vos pull requests ?', label_en: 'Claude Ship: letting Claude approve your pull requests?', kind: 'article', topics: ['claude', 'applications'] },
  '/blog/claude-opus-5-6-sonnet-5-6': { label_fr: 'Claude Opus 5.6 et Sonnet 5.6 : ce qui change en PME', label_en: 'Claude Opus 5.6 and Sonnet 5.6: what changes for an SMB', kind: 'article', topics: ['claude', 'automatisation'] },
  '/blog/claude-fable-5-2-mythos-5-2': { label_fr: 'Claude Fable 5.2 et Mythos 5.2 : ce qui change en PME', label_en: 'Claude Fable 5.2 and Mythos 5.2: what changes for an SMB', kind: 'article', topics: ['claude', 'conseil'] },
  '/ressources/guides/quel-modele-claude-choisir': { label_fr: 'Quel modèle Claude choisir : Opus, Sonnet ou Haiku', label_en: 'Which Claude model to choose: Opus, Sonnet or Haiku', kind: 'guide', topics: ['claude', 'conseil'] },
  '/ressources/guides/claude-managed-agents': { label_fr: 'Claude Managed Agents : prix, limites et données', label_en: 'Claude Managed Agents: pricing, limits and data', kind: 'guide', topics: ['claude', 'agents'] },
  '/blog/claude-managed-agents-amazon-bedrock': { label_fr: 'Claude Managed Agents sur Amazon Bedrock : données et limites', label_en: 'Claude Managed Agents on Amazon Bedrock: data and limits', kind: 'article', topics: ['claude', 'agents', 'conformite'] },
  '/ressources/guides/claude-in-chrome-entreprise': { label_fr: 'Claude in Chrome en entreprise : installer et encadrer', label_en: 'Claude in Chrome for business: install and govern', kind: 'guide', topics: ['claude', 'conformite'] },
  '/ressources/guides/prompt-engineering-pme': { label_fr: 'Prompt engineering en PME : méthode et gabarits', label_en: 'Prompt engineering for SMBs: method and templates', kind: 'guide', topics: ['formation', 'claude'] },
  '/ressources/guides/claude-gratuit': { label_fr: "Claude gratuit : ce que permet l'offre Free", label_en: 'Free Claude: what the Free plan allows', kind: 'guide', topics: ['claude', 'conformite'] },
  '/ressources/outils/guide-achat-claude-pme': { label_fr: "Guide d'achat Claude pour PME (PDF)", label_en: "Claude buyer's guide for SMBs (PDF)", kind: 'guide', topics: ['claude', 'conseil'] },
  '/ressources/outils/grille-audit-site-internet': { label_fr: "Grille d'audit de site internet (PDF)", label_en: 'Website audit grid (PDF)', kind: 'guide', topics: ['web', 'conseil'] },
  '/ressources/guides/claude-skills': { label_fr: 'Guide : skills Claude en entreprise', label_en: 'Guide: Claude skills in business', kind: 'guide', topics: ['claude', 'agents'] },
  '/ressources/outils/pack-skills-claude-pme': { label_fr: 'Pack de 8 skills Claude pour PME', label_en: 'Pack of 8 Claude skills for SMBs', kind: 'guide', topics: ['claude', 'conseil'] },
  '/ressources/guides/claude-plugins-entreprise': { label_fr: 'Guide des plugins Claude en entreprise', label_en: 'Claude plugins for business guide', kind: 'guide', topics: ['claude', 'conseil'] },
  '/ressources/outils/kit-conformite-claude-entreprise': { label_fr: 'Kit conformité Claude en entreprise', label_en: 'Claude compliance kit for business', kind: 'guide', topics: ['claude', 'conformite'] },
  '/ressources/outils/grille-cadrage-agent-ia': { label_fr: "Grille de cadrage d'un premier agent IA (PDF)", label_en: "Scoping grid for a first AI agent (PDF)", kind: 'guide', topics: ['agents', 'conseil'] },
  '/ressources/outils/modele-cahier-des-charges-application-metier': { label_fr: "Modèle de cahier des charges d'une application métier (PDF)", label_en: "Business app specification template (PDF)", kind: 'guide', topics: ['applications', 'conseil'] },
  '/ressources/outils/checklist-systeme-commercial-automatise': { label_fr: "Checklist d'un système commercial automatisé (PDF)", label_en: "Automated sales system checklist (PDF)", kind: 'guide', topics: ['commercial', 'conseil'] },
  '/ressources/outils/modele-tableau-de-bord-pme': { label_fr: "Modèle de tableau de bord PME (PDF)", label_en: "SMB dashboard template (PDF)", kind: 'guide', topics: ['donnees', 'conseil'] },
  '/ressources/outils/plan-montee-en-competence-ia-equipe': { label_fr: "Plan de montée en compétence IA d'une équipe (PDF)", label_en: "AI upskilling plan for a team (PDF)", kind: 'guide', topics: ['formation', 'conseil'] },
  '/ressources/outils/grille-audit-visibilite-ia-geo': { label_fr: "Grille d'audit de visibilité dans les moteurs IA (PDF)", label_en: "AI search visibility audit grid (PDF)", kind: 'guide', topics: ['acquisition', 'web'] },
  '/ressources/guides/claude-code-entreprise': { label_fr: 'Guide Claude Code en entreprise', label_en: 'Claude Code for business guide', kind: 'guide', topics: ['claude', 'applications', 'formation'] },
  '/ressources/guides/claude-design': { label_fr: 'Claude Design en PME : usages et limites', label_en: 'Claude Design for SMBs: uses and limits', kind: 'guide', topics: ['claude', 'applications'] },
  '/cas-clients/inbound-value': { label_fr: 'Cas client : Inbound Value', label_en: 'Case: Inbound Value', kind: 'cas-client', topics: ['agents', 'claude'] },
  '/ressources/comparatifs/claude-vs-chatgpt-pme': { label_fr: 'Claude ou ChatGPT pour une PME', label_en: 'Claude or ChatGPT for an SMB', kind: 'comparatif', topics: ['claude', 'agents'] },
  '/ressources/comparatifs/mistral-vs-claude-pme': { label_fr: 'Mistral AI ou Claude pour une PME', label_en: 'Mistral AI or Claude for an SMB', kind: 'comparatif', topics: ['claude', 'conformite'] },
  '/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme': { label_fr: 'ChatGPT, Claude, Gemini ou Perplexity : quelle IA choisir', label_en: 'ChatGPT, Claude, Gemini or Perplexity: which AI to choose', kind: 'comparatif', topics: ['claude', 'conseil'] },
  '/ressources/comparatifs/claude-platform-vs-openai-platform': { label_fr: 'Claude Platform ou OpenAI Platform', label_en: 'Claude Platform or OpenAI Platform', kind: 'comparatif', topics: ['claude', 'agents'] },
  '/cas-clients/createca': { label_fr: 'Cas client : Createca', label_en: 'Case: Createca', kind: 'cas-client', topics: ['web', 'agents'] },
  '/ressources/comparatifs/claude-code-vs-codex-vs-vibe': { label_fr: 'Claude Code, Codex ou Mistral Vibe', label_en: 'Claude Code, Codex or Mistral Vibe', kind: 'comparatif', topics: ['claude', 'applications'] },
  '/ressources/comparatifs/claude-code-vs-cursor': { label_fr: 'Claude Code ou Cursor', label_en: 'Claude Code or Cursor', kind: 'comparatif', topics: ['claude', 'applications'] },

  // ── Applications métier et données ──
  '/services/applications-internes': { label_fr: 'Application métier sur mesure', label_en: 'Custom business application', kind: 'service', topics: ['applications'] },
  '/services/mvp-saas': { label_fr: 'Développement de MVP SaaS', label_en: 'SaaS MVP development', kind: 'service', topics: ['applications'] },
  '/services/application-mobile': { label_fr: "Développement d'application mobile", label_en: 'Mobile app development', kind: 'service', topics: ['applications'] },
  '/services/portail-client': { label_fr: 'Portail client sur mesure', label_en: 'Custom client portal', kind: 'service', topics: ['applications'] },
  '/services/back-office-sur-mesure': { label_fr: 'Back-office sur mesure', label_en: 'Custom back office', kind: 'service', topics: ['applications'] },
  '/services/developpement-sur-mesure': { label_fr: "Développement de logiciel sur mesure", label_en: "Custom software development", kind: 'service', topics: ['applications'] },
  '/services/erp-crm-sur-mesure': { label_fr: "ERP et CRM sur mesure", label_en: "Custom ERP and CRM", kind: 'service', topics: ['applications', 'commercial'] },
  '/blog/applications-internes-build-vs-buy-pme': { label_fr: 'Développer ou acheter son outil interne', label_en: 'Build or buy your internal tool', kind: 'article', topics: ['applications'] },
  '/blog/remplacer-excel-par-une-application': { label_fr: "Remplacer Excel par une application", label_en: "Replacing Excel with an application", kind: 'article', topics: ['applications'] },
  '/blog/combien-coute-logiciel-metier-sur-mesure': { label_fr: "Combien coûte un logiciel métier sur mesure", label_en: "How much custom business software costs", kind: 'article', topics: ['applications', 'conseil'] },
  '/ressources/comparatifs/lovable-vs-developpement-sur-mesure': { label_fr: 'Lovable ou développement sur mesure', label_en: 'Lovable or custom development', kind: 'comparatif', topics: ['applications'] },
  '/blog/poc-ou-mvp-differences-pme': { label_fr: 'POC ou MVP : quel test avant de financer', label_en: 'POC or MVP: which test before funding', kind: 'article', topics: ['applications', 'conseil'] },
  '/cas-clients/les-carnets-de-montpellier': { label_fr: 'Cas client : Les Carnets de Montpellier', label_en: 'Case: Les Carnets de Montpellier', kind: 'cas-client', topics: ['applications', 'agents'] },
  '/cas-clients/waimia-os': { label_fr: 'Projet interne : Waimia OS', label_en: 'Internal project: Waimia OS', kind: 'cas-client', topics: ['agents', 'applications'] },
  '/cas-clients/virtuoseos': { label_fr: 'Projet interne : VirtuoseOS', label_en: 'Internal project: VirtuoseOS', kind: 'cas-client', topics: ['applications', 'agents'] },
  '/cas-clients/prototypes-internes': { label_fr: 'Projets internes : trois prototypes', label_en: 'Internal projects: three prototypes', kind: 'cas-client', topics: ['applications', 'agents'] },
  '/services/donnees-reporting': { label_fr: 'Tableau de bord automatisé', label_en: 'Automated dashboard', kind: 'service', topics: ['donnees', 'applications'] },
  '/services/centralisation-donnees': { label_fr: 'Centralisation des données', label_en: 'Data centralisation', kind: 'service', topics: ['donnees'] },
  '/ressources/guides/exports-erp-assistant-ia': { label_fr: "Exports ERP pour un assistant IA", label_en: 'ERP exports for an AI assistant', kind: 'guide', topics: ['donnees', 'claude'] },
  '/blog/tableau-de-bord-pme-quelles-donnees-suivre': { label_fr: 'Tableau de bord : quelles données suivre', label_en: 'Dashboard: which data to track', kind: 'article', topics: ['donnees'] },
  '/cas-usages/centraliser-donnees': { label_fr: 'Centraliser données et reporting', label_en: 'Centralise your data', kind: 'cas-usage', topics: ['donnees'] },

  // ── Commercial : prospection, CRM, suivi ──
  '/blog/cnil-email-professionnel-devine-prospection': { label_fr: "E-mail pro deviné : ce que la CNIL autorise", label_en: 'Guessed work emails: what the CNIL allows', kind: 'article', topics: ['commercial', 'conformite'] },
  '/services/systeme-commercial': { label_fr: 'Système commercial', label_en: 'Sales system', kind: 'service', topics: ['commercial'] },
  '/services/ia-marketing': { label_fr: "Agence IA marketing", label_en: "AI marketing agency", kind: 'service', topics: ['acquisition'] },
  '/services/prospection-automatisee': { label_fr: 'Prospection automatisée', label_en: 'Automated prospecting', kind: 'service', topics: ['commercial'] },
  '/services/prospection-linkedin': { label_fr: 'Prospection LinkedIn B2B', label_en: 'B2B LinkedIn prospecting', kind: 'service', topics: ['commercial'] },
  '/services/social-selling-ia': { label_fr: "Social selling avec l'IA", label_en: 'Social selling with AI', kind: 'service', topics: ['commercial'] },
  '/services/automatisation-reseaux-sociaux': { label_fr: 'Automatisation des réseaux sociaux', label_en: 'Social media automation', kind: 'service', topics: ['commercial'] },
  '/services/cold-email-b2b': { label_fr: 'Cold email B2B', label_en: 'B2B cold email', kind: 'service', topics: ['commercial'] },
  '/services/crm-scoring-routing': { label_fr: 'Automatisation CRM', label_en: 'CRM automation', kind: 'service', topics: ['commercial', 'donnees'] },
  '/ressources/comparatifs/meilleurs-crm-pme': { label_fr: 'Meilleur CRM pour PME', label_en: 'Best CRM for SMBs', kind: 'comparatif', topics: ['commercial'] },
  '/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche': { label_fr: 'CRM sur mesure ou CRM du marché', label_en: 'Custom or off-the-shelf CRM', kind: 'comparatif', topics: ['commercial', 'applications'] },
  '/ressources/comparatifs/logiciel-gestion-chantier-btp': { label_fr: 'Logiciel BTP\u00a0: gestion de chantier', label_en: 'Construction software: site management', kind: 'comparatif', topics: ['applications'] },
  '/services/sequences-de-suivi': { label_fr: 'Relance automatisée des devis et factures', label_en: 'Automated quote and invoice follow-ups', kind: 'service', topics: ['commercial'] },
  '/ressources/guides/devis-automatise': { label_fr: 'Guide : automatiser ses devis', label_en: 'Guide: automating your quotes', kind: 'guide', topics: ['commercial', 'automatisation'] },
  '/blog/cabler-son-crm-en-10-jours': { label_fr: 'Câbler son CRM en 10 jours', label_en: 'Wire your CRM in 10 days', kind: 'article', topics: ['commercial', 'donnees'] },
  '/blog/automatiser-relances-b2b-sans-sdr-guide-cabinet-conseil': { label_fr: 'Automatiser ses relances B2B', label_en: 'Automate B2B follow-ups', kind: 'article', topics: ['commercial'] },
  '/cas-usages/generer-plus-de-leads': { label_fr: 'Automatiser le suivi commercial', label_en: 'Generate more leads', kind: 'cas-usage', topics: ['commercial', 'acquisition'] },

  // ── Conseil, audit, conformité ──
  '/audit-ia-pme': { label_fr: "L'audit IA pour PME", label_en: 'AI audit for SMBs', kind: 'audit', topics: ['conseil'], emit: false },
  '/services/consultant-ia-claude': { label_fr: 'Consultant IA', label_en: 'AI consultant', kind: 'service', topics: ['conseil', 'claude'] },
  '/services/licences-claude-team-enterprise': { label_fr: "Licences Claude Team et Enterprise", label_en: "Claude Team and Enterprise licences", kind: 'service', topics: ['claude', 'conformite'] },
  '/services/implementation-ia-pme': { label_fr: "Implémentation IA en PME", label_en: "AI implementation for SMBs", kind: 'service', topics: ['conseil'] },
  '/conformite-ia': { label_fr: 'Conformité IA : RGPD et AI Act', label_en: 'AI compliance: GDPR and AI Act', kind: 'service', topics: ['conformite', 'conseil'] },
  '/ressources/guides/chatbot-transparence-article-50': { label_fr: "Chatbot et AI Act : l'obligation de transparence (article 50)", label_en: 'Chatbot and AI Act: the Article 50 transparency obligation', kind: 'guide', topics: ['conformite', 'agents'] },
  '/ressources/guides/rgpd-agents-ia-checklist': { label_fr: 'RGPD et agents IA : 12 points avant de déployer', label_en: 'GDPR and AI agents: 12 checks before you deploy', kind: 'guide', topics: ['conformite', 'agents'] },
  '/ressources/guides/installer-n8n': { label_fr: 'Installer n8n avec Docker en une commande', label_en: 'Install n8n with Docker in one command', kind: 'guide', topics: ['automatisation'] },
  '/ressources/guides/n8n-auto-heberge-rgpd': { label_fr: 'n8n auto-hébergé ou cloud : que change le RGPD ?', label_en: 'Self-hosted n8n or cloud: what does the GDPR change?', kind: 'guide', topics: ['conformite', 'automatisation'] },
  '/ressources/outils/checklist-90-jours-claude': { label_fr: 'Checklist 90 jours pour déployer Claude', label_en: '90-day Claude deployment checklist', kind: 'guide', topics: ['claude', 'conseil'] },
  '/ressources/diagnostics/maturite-ia': { label_fr: 'Diagnostic de maturité IA', label_en: 'AI maturity diagnostic', kind: 'diagnostic', topics: ['conseil'] },
  '/ressources/outils/prix-llm-pme': { label_fr: 'Prix des LLM et simulateur de coût', label_en: 'LLM prices and cost simulator', kind: 'diagnostic', topics: ['claude', 'conseil'] },
  '/ressources/outils/calendrier-sorties-claude': { label_fr: 'Calendrier des sorties de Claude', label_en: 'Claude release calendar', kind: 'guide', topics: ['claude', 'conseil'] },
  '/ressources/outils/calculateur-roi-ia': { label_fr: 'Calculateur de ROI IA', label_en: 'AI ROI calculator', kind: 'diagnostic', topics: ['conseil', 'automatisation'] },
  '/ressources/guides/roi-automatisation': { label_fr: "Guide : mesurer le ROI d'une automatisation", label_en: 'Guide: measuring automation ROI', kind: 'guide', topics: ['conseil', 'automatisation'] },
  '/ressources/outils/grille-taches-a-automatiser': { label_fr: 'Grille des tâches à automatiser', label_en: 'Task automation grid', kind: 'diagnostic', topics: ['automatisation', 'conseil'] },
  '/ressources/outils/charte-ia-entreprise': { label_fr: 'Modèle de charte IA pour PME', label_en: 'AI charter template for SMBs', kind: 'guide', topics: ['conformite', 'conseil'] },
  '/blog/ia-pme-guide-complet-2026': { label_fr: 'IA pour PME en 2026 : le guide complet', label_en: 'Applied AI for SMBs in 2026', kind: 'article', topics: ['conseil'] },
  '/blog/forward-deployed-engineer': { label_fr: "Forward deployed engineer : le rôle", label_en: 'Forward deployed engineer: the role', kind: 'article', topics: ['conseil', 'studio'] },
  '/blog/architecte-ia-role-pme': { label_fr: 'Architecte IA : le rôle en PME', label_en: 'AI architect: the role in an SMB', kind: 'article', topics: ['conseil', 'claude'] },
  '/tarifs': { label_fr: 'Tarifs agence IA', label_en: 'AI agency pricing', kind: 'studio', topics: ['conseil', 'studio'], emit: false },
  '/tarifs/marketing-digital': { label_fr: 'Tarifs marketing digital', label_en: 'Digital marketing pricing', kind: 'studio', topics: ['conseil', 'studio'], emit: false },

  // ── Formation ──
  '/formations': { label_fr: 'Formations IA et automatisation', label_en: 'AI and automation training', kind: 'formation', topics: ['formation'], emit: false },
  '/formations/automatisation': { label_fr: 'Formation automatisation', label_en: 'Automation training', kind: 'formation', topics: ['formation', 'automatisation'] },
  '/formations/n8n': { label_fr: 'Formation n8n', label_en: 'n8n training', kind: 'formation', topics: ['formation', 'automatisation'] },
  '/formations/make': { label_fr: 'Formation Make', label_en: 'Make training', kind: 'formation', topics: ['formation', 'automatisation'] },
  '/formations/claude': { label_fr: 'Formation Claude', label_en: 'Claude training', kind: 'formation', topics: ['formation', 'claude'] },
  '/formations/claude-code': { label_fr: 'Formation Claude Code', label_en: 'Claude Code training', kind: 'formation', topics: ['formation', 'claude'] },
  '/formations/chatgpt': { label_fr: 'Formation ChatGPT', label_en: 'ChatGPT training', kind: 'formation', topics: ['formation', 'claude'] },
  '/formations/ia-entreprise': { label_fr: 'Formation IA en entreprise', label_en: 'In-company AI training', kind: 'formation', topics: ['formation', 'conseil'] },
  '/formations/agents-ia': { label_fr: 'Formation agents IA', label_en: 'AI agents training', kind: 'formation', topics: ['formation', 'agents'] },
  '/formations/ia-hotellerie-restauration': { label_fr: "Formation IA pour l'hôtellerie et la restauration", label_en: 'AI training for hotels and restaurants', kind: 'formation', topics: ['formation', 'conseil'] },
  '/blog/formation-ia-cpf-qualiopi': { label_fr: 'Financer une formation IA : CPF, OPCO', label_en: 'Funding AI training: CPF, OPCO', kind: 'article', topics: ['formation', 'conseil'] },
  '/blog/formation-ia-finance-pme': { label_fr: 'Formation IA pour une équipe finance', label_en: 'AI training for finance teams', kind: 'article', topics: ['formation', 'donnees'] },

  // ── Acquisition : SEO, GEO et marque ──
  '/services/systeme-acquisition': { label_fr: "Système d'acquisition", label_en: 'Acquisition system', kind: 'service', topics: ['acquisition'] },

  // ── Site web et développement (thème `web`) : cas, services de site, secteurs « Site web et IA »
  //    puis guide de refonte. Cet ordre fait l'anneau. ──
  '/cas-clients/amploi': { label_fr: 'Cas client : Amploi', label_en: 'Case: Amploi', kind: 'cas-client', topics: ['web'] },
  '/cas-clients/balzeo': { label_fr: 'Cas client : Balzeo', label_en: 'Case: Balzeo', kind: 'cas-client', topics: ['web'] },
  '/cas-clients/sprinkable-airess': { label_fr: 'Cas client : Sprinkable et Airess', label_en: 'Case: Sprinkable and Airess', kind: 'cas-client', topics: ['web'] },
  '/services/site-web-ia': { label_fr: 'Agence site web', label_en: 'Web agency', kind: 'service', topics: ['web'] },
  '/services/webflow': { label_fr: 'Agence Webflow', label_en: 'Webflow agency', kind: 'service', topics: ['web'] },
  '/services/wordpress': { label_fr: 'Agence WordPress', label_en: 'WordPress agency', kind: 'service', topics: ['web'] },
  '/services/shopify': { label_fr: 'Agence Shopify', label_en: 'Shopify agency', kind: 'service', topics: ['web'] },
  '/services/lovable': { label_fr: 'Agence Lovable', label_en: 'Lovable agency', kind: 'service', topics: ['web'] },
  '/services/sur-mesure-headless': { label_fr: 'Site sur mesure : Astro et CMS headless', label_en: 'Custom website: Astro and headless CMS', kind: 'service', topics: ['web'] },
  '/services/site-internet-artisan': { label_fr: 'Création de site internet pour artisan', label_en: 'Website design for tradespeople', kind: 'service', topics: ['web'] },
  '/services/site-internet-avocat': { label_fr: 'Création de site internet pour avocat', label_en: 'Website design for lawyers', kind: 'service', topics: ['web'] },
  '/services/site-internet-expert-comptable': { label_fr: 'Création de site internet pour expert-comptable', label_en: 'Website design for accountants', kind: 'service', topics: ['web'] },
  '/services/landing-pages-tunnels': { label_fr: 'Landing pages et tunnels', label_en: 'Landing pages and funnels', kind: 'service', topics: ['web'] },
  '/ressources/exemples-landing-pages': { label_fr: 'Landing page exemple : six pages réelles analysées', label_en: 'Landing page examples: six real pages analysed', kind: 'guide', topics: ['web'] },
  '/secteurs/agence': { label_fr: 'Site web et IA pour les agences', label_en: 'Website and AI for agencies', kind: 'secteur', topics: ['web'], emit: false },
  '/secteurs/conseil': { label_fr: 'Site web et IA pour les cabinets de conseil', label_en: 'Website and AI for consulting firms', kind: 'secteur', topics: ['web'], emit: false },
  '/secteurs/esn': { label_fr: 'Site web et IA pour les ESN', label_en: 'Website and AI for IT services firms', kind: 'secteur', topics: ['web'], emit: false },
  '/ressources/guides/refonte-site-internet': { label_fr: 'Refonte de site internet : le guide', label_en: 'Website redesign: the guide', kind: 'guide', topics: ['web'] },

  // ── Acquisition (suite) ──
  '/services/audit-seo-technique': { label_fr: 'Audit SEO technique', label_en: 'Technical SEO audit', kind: 'service', topics: ['acquisition'] },
  '/services/seo-geo-contenu': { label_fr: 'Agence SEO et référencement naturel', label_en: 'SEO and organic search agency', kind: 'service', topics: ['acquisition'] },
  '/ressources/comparatifs/geo-vs-seo': { label_fr: 'GEO ou SEO', label_en: 'GEO or SEO', kind: 'comparatif', topics: ['acquisition'] },
  '/blog/seo-geo-etre-cite-par-les-ia-generatives': { label_fr: 'GEO : ce que Google documente, ce qui reste à prouver', label_en: 'GEO: what Google documents, what remains to be proven', kind: 'article', topics: ['acquisition'] },
  '/services/referencement-ia': { label_fr: 'Agence GEO : être cité par les IA', label_en: 'GEO agency: get cited by AI', kind: 'service', topics: ['acquisition'] },
  '/services/redaction-seo-contenu': { label_fr: 'Rédaction SEO et contenu', label_en: 'SEO writing and content', kind: 'service', topics: ['acquisition'] },
  '/blog/contenu-ia-seo-google-penalise': { label_fr: 'Contenu IA et SEO : ce que Google pénalise', label_en: 'AI content and SEO: what Google penalises', kind: 'article', topics: ['acquisition'] },
  '/services/seo-local': { label_fr: 'SEO local', label_en: 'Local SEO', kind: 'service', topics: ['acquisition'] },
  '/ressources/comparatifs/site-web-intelligent-vs-wordpress': { label_fr: 'Site web intelligent ou WordPress', label_en: 'Smart website or WordPress', kind: 'comparatif', topics: ['acquisition'] },
  '/blog/logiciel-seo-ia-pme': { label_fr: 'Logiciel SEO IA pour PME', label_en: 'AI SEO software for SMBs', kind: 'article', topics: ['acquisition'] },
  '/ressources/guides/mesurer-visibilite-ia-chatgpt': { label_fr: 'Mesurer sa visibilité dans ChatGPT : le protocole', label_en: 'Measuring your ChatGPT visibility: the protocol', kind: 'guide', topics: ['acquisition'] },
  '/blog/ai-mode-google-ai-overviews-pme': { label_fr: 'AI Mode et AI Overviews de Google : que faire en PME', label_en: 'Google AI Mode and AI Overviews: what a small business does', kind: 'article', topics: ['acquisition'] },
  '/blog/geo-local-recommande-par-les-ia': { label_fr: 'GEO local : être recommandé par les IA', label_en: 'Local GEO: getting recommended by AIs', kind: 'article', topics: ['acquisition'] },
  '/ressources/guides/audit-geo-pme': { label_fr: 'Audit GEO : ce qu\'il vérifie, comment le mener', label_en: 'GEO audit: what it checks, how to run it', kind: 'guide', topics: ['acquisition'] },
  '/blog/etre-cite-par-perplexity': { label_fr: 'Être cité par Perplexity', label_en: 'Getting cited by Perplexity', kind: 'article', topics: ['acquisition'] },
  '/blog/bloquer-entrainement-ia-robots-txt': { label_fr: "Bloquer l'entraînement des IA dans robots.txt", label_en: 'Opting out of AI training in robots.txt', kind: 'article', topics: ['acquisition', 'conformite'] },
  '/ressources/guides/publicite-chatgpt': { label_fr: 'Publicité dans ChatGPT : fonctionnement et test', label_en: 'Advertising in ChatGPT: how it works and testing it', kind: 'guide', topics: ['acquisition'] },
  '/blog/fiche-entreprise-chatgpt-business-hub': { label_fr: 'Fiche entreprise dans ChatGPT : Business Hub', label_en: 'Business profiles in ChatGPT: Business Hub', kind: 'article', topics: ['acquisition'] },
  '/blog/apparaitre-dans-chatgpt-pme': { label_fr: 'Apparaître dans ChatGPT : ce qu\'une PME contrôle', label_en: 'Appearing in ChatGPT: what an SMB controls', kind: 'article', topics: ['acquisition'] },
  '/ressources/guides/accompagnement-ia-pme': { label_fr: 'Accompagnement IA en PME : les formes et les critères', label_en: 'AI support for SMBs: formats and criteria', kind: 'guide', topics: ['conseil', 'formation'] },
  '/blog/aides-regionales-diagnostic-ia': { label_fr: 'Diagnostic IA financé par la Région', label_en: 'Region-funded AI diagnostic', kind: 'article', topics: ['conseil'] },
  '/ressources/comparatifs/formateur-ia-organisme-freelance-agence': { label_fr: 'Formateur IA : organisme, indépendant ou agence', label_en: 'AI trainer: training body, freelancer or agency', kind: 'comparatif', topics: ['formation', 'conseil'] },
  '/ressources/guides/refonte-logiciel-metier': { label_fr: 'Refonte d\'un logiciel métier : garder, refondre, remplacer', label_en: 'Business software overhaul: keep, rebuild, replace', kind: 'guide', topics: ['applications'] },
  '/blog/formation-ia-marketing-pme': { label_fr: 'Formation IA marketing en PME', label_en: 'AI marketing training for SMBs', kind: 'article', topics: ['formation', 'acquisition'] },
  '/blog/agent-ia-24-7-pme': { label_fr: 'Agent IA 24/7 en PME : ce qui reste humain', label_en: '24/7 AI agent for SMBs: what stays human', kind: 'article', topics: ['agents', 'automatisation'] },
  '/ressources/guides/cahier-des-charges-site-internet': { label_fr: 'Cahier des charges de site internet : le guide', label_en: 'Website specification: the guide', kind: 'guide', topics: ['web'] },
  '/blog/cloud-souverain-francais-scaleway-ovhcloud-outscale-ia': { label_fr: 'Cloud souverain français pour l\'IA : Scaleway, OVHcloud, Outscale', label_en: 'French sovereign cloud for AI: Scaleway, OVHcloud, Outscale', kind: 'article', topics: ['conformite'] },
  '/blog/ia-auto-hebergee-open-webui-pme': { label_fr: 'IA auto-hébergée avec Open WebUI : pour quelle PME', label_en: 'Self-hosted AI with Open WebUI: for which SMB', kind: 'article', topics: ['conformite', 'claude'] },
  '/blog/audit-site-internet-pme': { label_fr: 'Audit de site internet : la grille avant refonte', label_en: 'Website audit: the grid before a redesign', kind: 'article', topics: ['web'] },
  '/blog/formation-ia-generative-pme': { label_fr: 'Formation IA générative : le programme à exiger', label_en: 'Generative AI training: the programme to ask for', kind: 'article', topics: ['formation', 'conformite'] },
  '/blog/impulsion-ia-2027-dialogue-social': { label_fr: 'Impulsion IA 2027 : ce que le plan change pour une PME', label_en: 'Impulsion IA 2027: what the plan means for an SME', kind: 'article', topics: ['formation', 'conformite'] },
  '/blog/formation-ia-rh-pme': { label_fr: 'Formation IA pour une équipe RH', label_en: 'AI training for HR teams', kind: 'article', topics: ['formation', 'conformite'] },
  '/blog/relance-factures-impayees-automatique-pme': { label_fr: 'Relancer les factures impayées automatiquement', label_en: 'Automate unpaid invoice reminders', kind: 'article', topics: ['automatisation', 'commercial'] },
  '/blog/saisie-automatique-factures-pme': { label_fr: 'Saisie automatique des factures : OCR, IA, contrôles', label_en: 'Automatic invoice entry: OCR, AI, checks', kind: 'article', topics: ['automatisation', 'agents'] },
  '/ressources/guides/automatisation-comptable': { label_fr: 'Automatisation comptable : quoi déléguer, dans quel ordre', label_en: 'Accounting automation: what to delegate, and in what order', kind: 'guide', topics: ['automatisation'] },
  '/ressources/guides/automatisation-factures-fournisseurs-pme': { label_fr: 'Automatisation des factures fournisseurs : déléguer et contrôler', label_en: 'Supplier invoice automation: what to delegate and check', kind: 'guide', topics: ['agents', 'automatisation'] },
  '/blog/ia-reponse-appel-offres-pme': { label_fr: "IA et appel d'offres : ce que la PME prépare et garde", label_en: 'AI and tenders: what a small business prepares and keeps', kind: 'article', topics: ['agents', 'automatisation'] },
  '/blog/ia-cabinet-conseil': { label_fr: 'IA en cabinet de conseil : propositions, synthèses, slides', label_en: 'AI for consulting firms: proposals, slides', kind: 'article', topics: ['conseil', 'commercial'] },
  '/blog/ia-cabinet-comptable': { label_fr: 'IA en cabinet comptable : balance, pièces, bilan', label_en: 'AI for accounting firms: balance, documents', kind: 'article', topics: ['conseil', 'conformite'] },
  '/blog/claude-cowork-windows': { label_fr: 'Claude Cowork sur Windows : installation et limites', label_en: 'Claude Cowork on Windows: installation and limits', kind: 'article', topics: ['claude', 'conformite'] },
  '/blog/claude-max-pme': { label_fr: 'Claude Max : le prix, et l\'offre à prendre en entreprise', label_en: 'Claude Max: the price, and the plan a business should take', kind: 'article', topics: ['claude', 'conseil'] },
  '/blog/ia-organisme-de-formation': { label_fr: 'IA en organisme de formation : programmes, quiz, AI Act', label_en: 'AI for training providers: programmes, quizzes', kind: 'article', topics: ['conseil', 'conformite'] },
  '/blog/ia-equipe-commerciale': { label_fr: 'IA pour équipe commerciale : RDV, prospection, CRM', label_en: 'AI for sales teams: meetings, prospecting, CRM', kind: 'article', topics: ['commercial', 'conseil'] },
  '/blog/ia-agence-communication': { label_fr: 'IA en agence de communication : briefs, visuels, AI Act', label_en: 'AI for agencies: briefs, visuals, AI Act', kind: 'article', topics: ['conseil', 'acquisition'] },
  '/blog/ia-editeur-saas': { label_fr: 'IA pour éditeur SaaS : agents de code, support, sécurité', label_en: 'AI for SaaS vendors: coding agents, support', kind: 'article', topics: ['claude', 'applications'] },
  '/blog/ia-entreprise-de-proprete': { label_fr: "IA pour entreprise de propreté : appels d'offres, qualité, reprise", label_en: 'AI for cleaning companies: tenders, quality, takeover', kind: 'article', topics: ['conseil', 'conformite'] },
  '/blog/ia-esn': { label_fr: "IA pour ESN : appels d'offres, dossiers, staffing", label_en: 'AI for IT services firms: tenders, staffing', kind: 'article', topics: ['conseil', 'conformite'] },
  '/blog/ia-agence-immobiliere': { label_fr: 'IA en agence immobilière : annonces, photos, locataires', label_en: 'AI for real estate agencies: listings, photos, tenants', kind: 'article', topics: ['conseil', 'conformite'] },
  '/blog/claude-chatgpt-mistral-offres-equipe': { label_fr: 'Claude Team, ChatGPT Business ou Mistral Vibe Team : comparatif', label_en: 'Claude Team, ChatGPT Business or Mistral Vibe Team compared', kind: 'article', topics: ['claude', 'conseil'] },
  '/blog/claude-pro-vs-team': { label_fr: 'Claude Pro ou Team : lequel choisir', label_en: 'Claude Pro vs Team: which to choose', kind: 'article', topics: ['claude', 'conseil'] },
  '/blog/chatgpt-pro-ou-business-petite-equipe': { label_fr: 'ChatGPT Pro ou Business : coût pour 3 à 10 personnes', label_en: 'ChatGPT Pro or Business: cost for 3 to 10 people', kind: 'article', topics: ['conseil', 'claude'] },
  '/blog/risques-claude-pme': { label_fr: 'Risques de Claude en PME : 8 risques et leurs réglages', label_en: 'Risks of Claude in a small business', kind: 'article', topics: ['claude', 'conformite'] },
  '/blog/questionnaire-securite-ia': { label_fr: "Questionnaire de sécurité client : répondre avec l'IA", label_en: 'Customer security questionnaires with AI', kind: 'article', topics: ['conformite', 'claude'] },
  '/blog/cepd-interet-legitime-ia-lignes-directrices': { label_fr: "Intérêt légitime et IA : les lignes directrices du CEPD", label_en: 'Legitimate interest and AI: the EDPB guidelines', kind: 'article', topics: ['conformite', 'commercial'] },
  '/blog/questionnaire-securite-portail-achat': { label_fr: "Questionnaire de sécurité dans un portail fournisseur", label_en: 'Security questionnaires in a supplier portal', kind: 'article', topics: ['conformite', 'commercial'] },
  '/blog/ai-caiq-questionnaire-ia': { label_fr: "AI-CAIQ : le questionnaire IA de la CSA", label_en: 'AI-CAIQ: the CSA AI questionnaire', kind: 'article', topics: ['conformite', 'claude'] },
  '/blog/questions-editeur-logiciel-fonction-ia': { label_fr: "Éditeur SaaS qui ajoute l'IA : les questions à lui poser", label_en: 'SaaS vendor adds AI: questions to ask first', kind: 'article', topics: ['conformite', 'conseil'] },
  '/blog/transcription-reunions-ia-salaries': { label_fr: "Transcrire les réunions par IA : obligations de l'employeur", label_en: 'AI meeting transcription: employer obligations', kind: 'article', topics: ['conformite', 'conseil'] },
  '/blog/ia-entretiens-annuels-cse-rgpd': { label_fr: "IA et entretien annuel : règles CSE, RGPD et AI Act", label_en: 'AI and annual reviews: works council, GDPR, AI Act', kind: 'article', topics: ['conformite', 'conseil'] },
  '/blog/gpt-6-3-astra-pme': { label_fr: 'GPT-6.3 Astra : ce qui change pour une PME', label_en: 'GPT-6.3 Astra: what changes for an SMB', kind: 'article', topics: ['conseil', 'automatisation'] },
  '/blog/gpt-6-2-astra-sol-pme': { label_fr: 'GPT-6.2 Astra et Sol : ce qui change pour une PME', label_en: 'GPT-6.2 Astra and Sol: what changes for an SMB', kind: 'article', topics: ['conseil', 'automatisation'] },
  '/ressources/guides/claude-code-mods': { label_fr: 'Mods Claude Code : créer, installer et contrôler', label_en: 'Claude Code mods: create, install and control', kind: 'guide', topics: ['claude', 'applications'] },
  '/blog/mods-claude-code-securite-pme': { label_fr: 'Mods Claude Code : risques et politique en entreprise', label_en: 'Claude Code mods: risks and company policy', kind: 'article', topics: ['claude', 'conformite'] },
  '/blog/facture-electronique-reception-pme': { label_fr: 'Facture électronique : ce que change la réception en PME', label_en: 'E-invoicing: what receiving changes for a small business', kind: 'article', topics: ['automatisation', 'conformite'] },
  '/blog/consultation-cse-ia': { label_fr: "Consultation du CSE et IA : quand consulter", label_en: 'Works council consultation before deploying AI', kind: 'article', topics: ['conformite', 'conseil'] },
  '/blog/expertise-cse-projet-ia': { label_fr: "Expertise du CSE sur un projet d'IA : délais et coût", label_en: 'Works council expert on an AI project: deadlines and cost', kind: 'article', topics: ['conformite', 'conseil'] },
  '/blog/faux-avis-ia': { label_fr: 'Faux avis et IA : ce qui est permis, ce qui est interdit', label_en: 'Fake reviews and AI: what is allowed', kind: 'article', topics: ['conformite', 'acquisition'] },
  '/blog/analyser-avis-clients-ia-rgpd': { label_fr: "Analyser ses avis clients avec l'IA sous RGPD", label_en: 'Analysing customer reviews with AI under the GDPR', kind: 'article', topics: ['conformite', 'conseil'] },
  '/blog/comptes-ia-personnels-depart-salarie': { label_fr: "Départ d'un salarié : ses comptes d'IA personnels", label_en: 'Departing employees and personal AI accounts', kind: 'article', topics: ['conformite', 'claude'] },
  '/blog/ai-act-pme-utilisatrice-ia': { label_fr: "AI Act : les obligations d'une PME qui utilise ChatGPT ou Claude", label_en: 'AI Act: what a small business using ChatGPT or Claude must do', kind: 'article', topics: ['conformite', 'conseil'] },
  '/blog/registre-maitrise-ia-article-4': { label_fr: "Registre de maîtrise de l'IA (article 4) : modèle", label_en: 'AI literacy record (Article 4): template', kind: 'article', topics: ['conformite', 'formation'] },
  '/blog/dossier-competences-ia-esn': { label_fr: "Dossier de compétences avec l'IA : RGPD et AI Act", label_en: 'AI skills files: GDPR and AI Act', kind: 'article', topics: ['conformite', 'conseil'] },
  '/blog/ai-act-article-50-images-publicitaires': { label_fr: 'Images publicitaires IA : quand les signaler', label_en: 'AI ad images: when to label them', kind: 'article', topics: ['conformite', 'acquisition'] },
  '/blog/meilleure-ia-pour-coder': { label_fr: 'Meilleure IA pour coder : choisir selon son cas', label_en: 'Best AI for coding: choosing for your case', kind: 'article', topics: ['claude'] },
  '/blog/ia-pour-powerpoint-entreprise': { label_fr: 'IA pour PowerPoint en entreprise : quel outil choisir', label_en: 'AI for PowerPoint at work: which tool to choose', kind: 'article', topics: ['claude'] },
  '/blog/claude-cowork-vs-claude-code': { label_fr: 'Claude Cowork vs Claude Code : lequel pour qui', label_en: 'Claude Cowork vs Claude Code: which one for whom', kind: 'article', topics: ['claude'] },
  '/blog/claude-code-skills': { label_fr: 'Skills Claude Code : créer et partager en équipe', label_en: 'Claude Code skills: create and share as a team', kind: 'article', topics: ['claude', 'applications'] },
  '/blog/refonte-site-seo-sans-perdre-trafic': { label_fr: 'Refonte SEO : la liste de contrôle et le suivi mesuré', label_en: 'Redesign SEO: checklist and measured follow-up', kind: 'article', topics: ['web'] },
  '/blog/cahier-des-charges-refonte-site': { label_fr: 'Cahier des charges de refonte : les cinq annexes', label_en: 'Redesign specification: the five appendices', kind: 'article', topics: ['web'] },
  '/blog/application-metier-exemples-pme': { label_fr: 'Application métier : définition, types et exemples', label_en: 'Business application: definition, types and examples', kind: 'article', topics: ['applications'] },
  '/cas-clients/desangles-peinture': { label_fr: 'Cas client : Desangles Peinture', label_en: 'Case: Desangles Peinture', kind: 'cas-client', topics: ['acquisition'] },

  // ── Secteurs (indexables depuis 2026-10-05) : cibles du maillage, sans bloc émis par
  //    Base (le gabarit secteur pose déjà le sien via `meshForSecteur`). ──
  '/secteurs/batiment': { label_fr: 'Automatisation des devis dans le bâtiment', label_en: 'Quote automation in construction', kind: 'secteur', topics: ['commercial', 'acquisition'], emit: false },
  '/secteurs/e-commerce': { label_fr: "Automatisation d'une boutique en ligne", label_en: 'Online shop automation', kind: 'secteur', topics: ['automatisation', 'agents'], emit: false },
  '/secteurs/startup-logiciel': { label_fr: 'IA et développement pour les éditeurs de logiciel', label_en: 'AI and development for software vendors', kind: 'secteur', topics: ['commercial', 'agents'], emit: false },
  '/secteurs/industrie-logistique': { label_fr: "IA et automatisation pour l'industrie et la logistique", label_en: 'AI and automation for industry and logistics', kind: 'secteur', topics: ['automatisation', 'agents'], emit: false },

  // ── Studio : qui, comment, où ──
  '/agence': { label_fr: "L'agence Waimia", label_en: 'The Waimia agency', kind: 'studio', topics: ['studio'], emit: false },
  '/agence/methode': { label_fr: 'La méthode', label_en: 'The method', kind: 'studio', topics: ['studio', 'conseil'], emit: false },
  '/equipe/simon-beros': { label_fr: 'Simon Beros, fondateur', label_en: 'Simon Beros, founder', kind: 'studio', topics: ['studio'], emit: false },
  '/technologies': { label_fr: 'Les technologies utilisées', label_en: 'Technologies used', kind: 'studio', topics: ['studio', 'automatisation'], emit: false },
  '/modeles-ia': { label_fr: "Quel modèle d'IA pour un texte, une image, une vidéo ou une voix", label_en: 'Which AI model for text, image, video or voice', kind: 'guide', topics: ['claude'], emit: false },
  '/manifesto': { label_fr: 'Le manifeste', label_en: 'The manifesto', kind: 'studio', topics: ['studio'], emit: false },
  '/implantations': { label_fr: 'Où le studio intervient', label_en: 'Where the studio works', kind: 'implantation', topics: ['studio', 'acquisition'], emit: false },
  '/implantations/bordeaux': { label_fr: 'Agence IA à Bordeaux', label_en: 'AI agency in Bordeaux', kind: 'implantation', topics: ['studio', 'acquisition'] },
  '/implantations/montpellier': { label_fr: 'Agence IA à Montpellier', label_en: 'AI agency in Montpellier', kind: 'implantation', topics: ['studio', 'acquisition'] },
  '/implantations/lyon': { label_fr: 'Agence IA à Lyon', label_en: 'AI agency in Lyon', kind: 'implantation', topics: ['studio', 'acquisition'] },
  '/implantations/toulouse': { label_fr: 'Agence IA à Toulouse', label_en: 'AI agency in Toulouse', kind: 'implantation', topics: ['studio', 'acquisition'] },
  '/implantations/strasbourg': { label_fr: 'Agence IA à Strasbourg', label_en: 'AI agency in Strasbourg', kind: 'implantation', topics: ['studio', 'acquisition'] },
  '/implantations/lille': { label_fr: 'Agence IA à Lille', label_en: 'AI agency in Lille', kind: 'implantation', topics: ['studio', 'acquisition'] },
  '/implantations/marseille': { label_fr: 'Agence IA à Marseille', label_en: 'AI agency in Marseille', kind: 'implantation', topics: ['studio', 'acquisition'] },
  '/implantations/dijon': { label_fr: 'Agence IA à Dijon', label_en: 'AI agency in Dijon', kind: 'implantation', topics: ['studio', 'acquisition'] },
  '/implantations/nantes': { label_fr: 'Agence IA à Nantes', label_en: 'AI agency in Nantes', kind: 'implantation', topics: ['studio', 'acquisition'] },
  '/implantations/paris': { label_fr: 'Agence IA à Paris', label_en: 'AI agency in Paris', kind: 'implantation', topics: ['studio', 'acquisition'] },
};

/** Intitulé du groupe d'affichage par nature de page (ordre = ordre d'affichage). */
const GROUPS: Array<{ kinds: Kind[]; label_fr: string; label_en: string }> = [
  { kinds: ['service', 'audit'], label_fr: 'Services', label_en: 'Services' },
  { kinds: ['formation'], label_fr: 'Formations', label_en: 'Training' },
  { kinds: ['guide', 'comparatif', 'diagnostic'], label_fr: 'Guides et comparatifs', label_en: 'Guides and comparisons' },
  { kinds: ['cas-client', 'cas-usage'], label_fr: 'Cas concrets', label_en: 'Real cases' },
  { kinds: ['secteur'], label_fr: 'Par secteur', label_en: 'By sector' },
  { kinds: ['article'], label_fr: 'À lire', label_en: 'Worth reading' },
  { kinds: ['studio', 'implantation'], label_fr: "L'agence", label_en: 'The agency' },
];

// ───────────────────────────── Shape de sortie `related-links` ─────────────────────────────

interface RelatedLinkOut {
  label_fr: string;
  label_en: string;
  href: string;
  desc_fr?: string;
  desc_en?: string;
}
interface RelatedGroupOut {
  label_fr: string;
  label_en: string;
  links: RelatedLinkOut[];
}
/** `data` consomme par la section cataloguee `related-links` (5-touchpoints). */
export interface RelatedLinksData {
  type: 'related-links';
  background?: 'paper' | 'paper-2' | 'paper-3' | 'ink';
  kicker_fr?: string;
  kicker_en?: string;
  h2_fr?: string;
  h2_en?: string;
  groups: RelatedGroupOut[];
}

// ───────────────────────────── Pages vivantes ─────────────────────────────

/**
 * Routes du registre qui EXISTENT et sont INDEXABLES, lues sur disque au build :
 * fichier source présent (contenu JSON ou page .astro), pas dépubliée par fusion, pas
 * `seo.noindex`, pas `visible: false`, pas dans la liste des stubs noindex.
 */
function computeLiveRoutes(root: string): Set<string> {
  const live = new Set<string>();
  let sources: Array<{ route: string; file: string }> = [];
  try {
    sources = listRouteSources(root);
  } catch {
    return live; // pas d'accès disque (rendu serverless) : aucun lien émis plutôt qu'un lien faux
  }
  for (const { route: sourceRoute, file } of sources) {
    // Le hub des formations (content/formations/index.json) porte `slug: formations` : le calcul
    // de route de lastmod.mjs en tire /formations/formations. La page servie est /formations.
    const route = sourceRoute === '/formations/formations' ? '/formations' : sourceRoute;
    if (!(route in PAGES) || NOINDEX_SITEMAP_PATHS.has(route) || isRedirectedPath(route)) continue;
    const id = route.split('/').pop() ?? '';
    if (route.startsWith('/services/') && (DEPUBLISHED_SERVICE_IDS.has(id) || id === 'template-service-ref')) continue;
    if (route.startsWith('/demonstrations/') && DEPUBLISHED_DEMONSTRATION_IDS.has(id)) continue;
    if (file.endsWith('.json') && existsSync(file)) {
      try {
        const data = JSON.parse(readFileSync(file, 'utf8'));
        if (data?.seo?.noindex === true || data?.noindex === true || data?.visible === false) continue;
      } catch {
        continue;
      }
    }
    live.add(route);
  }
  return live;
}

// ───────────────────────────── Calcul du graphe ─────────────────────────────

interface Graph {
  live: Set<string>;
  /** Liens sortants par page émettrice, dans l'ordre d'émission. */
  out: Map<string, string[]>;
  /** Nombre de liens entrants par page vivante. */
  inbound: Map<string, number>;
}

let graphCache: { root: string; graph: Graph } | null = null;

function buildGraph(root: string): Graph {
  const live = computeLiveRoutes(root);
  const order = Object.keys(PAGES).filter((r) => live.has(r));
  const emitters = order.filter((r) => PAGES[r].emit !== false);

  const rings = new Map<Topic, string[]>();
  for (const route of order) {
    for (const topic of PAGES[route].topics) {
      if (!rings.has(topic)) rings.set(topic, []);
      rings.get(topic)!.push(route);
    }
  }

  // Un cas client ne lie pas un autre cas client depuis ce bloc : le gabarit pose déjà la
  // bande « Autres cas » juste au-dessus (sinon les deux blocs listent les mêmes pages).
  // Un cas client n'est jamais proposé depuis une page d'implantation : elle ne
  // partage avec lui qu'un thème très large (`acquisition`), d'où un cas sans rapport sur
  // la page de Lille ou de Dijon. Mieux vaut ne rien proposer qu'un cas hors sujet.
  const allowed = (from: string, to: string) =>
    !(PAGES[from].kind === 'cas-client' && PAGES[to].kind === 'cas-client') &&
    !(PAGES[to].kind === 'cas-client' && PAGES[from].kind === 'implantation');

  // 1. Anneaux : chaque page émettrice lie les pages qui la suivent dans chacun de ses thèmes.
  const out = new Map<string, string[]>(emitters.map((r) => [r, []]));
  for (const route of emitters) {
    const links = out.get(route)!;
    // Un PILIER à blocs par sous-thème (PILLAR_GROUPS) n'émet que les pages de ses blocs : pas d'anneau,
    // pour que chaque lien compté en entrant soit un lien réellement rendu (plafond 5 x 6, voir meshForPillar).
    const pillarGroups = PILLAR_GROUPS[route];
    if (pillarGroups) {
      for (const href of pillarGroups.flatMap((g) => g.hrefs)) {
        if (href !== route && live.has(href) && !links.includes(href) && allowed(route, href)) links.push(href);
      }
      continue;
    }
    // Un HUB de service émet d'abord TOUS ses enfants du catalogue (colonne du menu Solutions,
    // sitemap.ts : même source que l'OfferCatalog JSON-LD), puis complète par les anneaux.
    if ((SERVICE_HUB_PATHS as readonly string[]).includes(route)) {
      for (const child of hubChildren(route)) {
        if (child.url !== route && live.has(child.url) && !links.includes(child.url) && allowed(route, child.url)) {
          links.push(child.url);
        }
      }
    }
    for (const topic of PAGES[route].topics) {
      const ring = rings.get(topic)!;
      const at = ring.indexOf(route);
      for (let step = 1, added = 0; step < ring.length && added < LINKS_PER_TOPIC; step++) {
        const target = ring[(at + step) % ring.length];
        if (target === route || links.includes(target) || !allowed(route, target)) continue;
        links.push(target);
        added++;
      }
    }
  }

  const inbound = new Map<string, number>(order.map((r) => [r, 0]));
  for (const links of out.values()) for (const t of links) inbound.set(t, (inbound.get(t) ?? 0) + 1);

  // 2. Équilibrage : une page sous le seuil est ajoutée aux pages émettrices du même thème
  //    qui lient le moins (puis à n'importe quelle émettrice), jusqu'à atteindre le seuil.
  const shares = (a: string, b: string) => PAGES[a].topics.filter((t) => PAGES[b].topics.includes(t)).length;
  for (const target of order) {
    while ((inbound.get(target) ?? 0) < minInbound(target)) {
      const candidates = emitters
        .filter((e) => e !== target && !out.get(e)!.includes(target) && allowed(e, target))
        .sort(
          (a, b) =>
            shares(b, target) - shares(a, target) ||
            Number(REINFORCED_PAGES.has(a)) - Number(REINFORCED_PAGES.has(b)) ||
            out.get(a)!.length - out.get(b)!.length ||
            order.indexOf(a) - order.indexOf(b),
        );
      if (candidates.length === 0) break;
      out.get(candidates[0])!.push(target);
      inbound.set(target, (inbound.get(target) ?? 0) + 1);
    }
  }

  // 3. Guide pilier puis page de service du silo (premier thème de la page), en tête des liens
  //    émis (la page de service passe devant le guide). Posés APRÈS l'équilibrage : ils
  //    s'ajoutent aux liens calculés sans changer le choix des émettrices d'appoint. Un silo
  //    sans guide ou sans page de service vivante n'ajoute rien ; le guide ne se lie pas lui-même.
  for (const route of emitters) {
    const def = PAGES[route];
    if (!LINKS_TO_MONEY_PAGE.has(def.kind)) continue;
    const guide = PILLAR_GUIDE[def.topics[0]];
    const links0 = out.get(route)!;
    if (guide && guide !== route && live.has(guide) && !links0.includes(guide) && allowed(route, guide)) {
      links0.unshift(guide);
      inbound.set(guide, (inbound.get(guide) ?? 0) + 1);
    }
    const money = MONEY_PAGE[def.topics[0]];
    const links = out.get(route)!;
    if (money && money !== route && live.has(money) && !links.includes(money) && allowed(route, money)) {
      links.unshift(money);
      inbound.set(money, (inbound.get(money) ?? 0) + 1);
    }
  }

  // 4. Cas client ↔ service réellement utilisé (CASE_SERVICES) : le cas lie son service et le
  //    service lie son cas, en tête des liens émis, dans les deux sens.
  for (const [kase, services] of Object.entries(CASE_SERVICES)) {
    if (!live.has(kase)) continue;
    for (const service of services) {
      if (!live.has(service)) continue;
      for (const [from, to] of [[kase, service], [service, kase]] as const) {
        const links = out.get(from);
        if (!links || links.includes(to) || !allowed(from, to)) continue;
        links.unshift(to);
        inbound.set(to, (inbound.get(to) ?? 0) + 1);
      }
    }
  }

  return { live, out, inbound };
}

function graph(root: string = process.cwd()): Graph {
  if (!graphCache || graphCache.root !== root) graphCache = { root, graph: buildGraph(root) };
  return graphCache.graph;
}

const normalize = (pathname: string) => (pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/');

function toLink(route: string): RelatedLinkOut {
  return { label_fr: PAGES[route].label_fr, label_en: PAGES[route].label_en, href: route };
}

/** Regroupe des routes par nature de page, dans l'ordre d'affichage de `GROUPS`. */
function groupByKind(routes: string[]): RelatedGroupOut[] {
  const groups: RelatedGroupOut[] = [];
  for (const g of GROUPS) {
    const links = routes.filter((r) => g.kinds.includes(PAGES[r].kind)).map(toLink);
    if (links.length > 0) groups.push({ label_fr: g.label_fr, label_en: g.label_en, links });
  }
  return groups;
}

/** Plafond de liens par groupe du schéma `related-links` (packages/ds-kernel, `.max(6)`). */
const MAX_LINKS_PER_GROUP = 6;

/**
 * Hubs de service : enfants répartis par domaine, 6 liens au plus par groupe. Les hrefs
 * sont ceux de la colonne du menu (sitemap.ts, MM_SOLUTIONS_NEW) ; un enfant absent de
 * cette table retombe dans le regroupement par nature.
 */
const HUB_GROUPS: Record<string, Array<{ label_fr: string; label_en: string; hrefs: string[] }>> = {
  '/services/systeme-acquisition': [
    {
      label_fr: 'Site web',
      label_en: 'Website',
      hrefs: [
        '/services/site-web-ia',
        '/services/webflow',
        '/services/wordpress',
        '/services/shopify',
        '/services/lovable',
        '/services/sur-mesure-headless',
        '/services/landing-pages-tunnels',
        '/services/site-internet-artisan',
        '/services/site-internet-avocat',
        '/services/site-internet-expert-comptable',
      ],
    },
    {
      label_fr: 'Référencement naturel',
      label_en: 'Organic search',
      hrefs: [
        '/services/seo-geo-contenu',
        '/services/audit-seo-technique',
        '/services/referencement-ia',
        '/services/redaction-seo-contenu',
        '/services/seo-local',
      ],
    },
  ],
  '/services/systemes-operationnels-ia': [
    {
      label_fr: 'Automatisation des processus',
      label_en: 'Process automation',
      hrefs: ['/services/automatisations', '/services/automatisation-n8n', '/services/automatisation-make'],
    },
    {
      label_fr: 'Agents IA',
      label_en: 'AI agents',
      hrefs: [
        '/services/agents-ia',
        '/services/agent-support-client',
        '/services/base-de-connaissance-ia',
        '/services/agent-qualification-leads',
        '/services/agent-traitement-documents',
      ],
    },
    {
      label_fr: 'Modèles et intégrations',
      label_en: 'Models and integrations',
      hrefs: ['/services/integration-claude', '/services/integration-mistral-ai', '/services/integration-chatgpt-openai'],
    },
  ],
  '/services/systeme-commercial': [
    {
      label_fr: 'Prospection automatisée',
      label_en: 'Automated prospecting',
      hrefs: [
        '/services/prospection-automatisee',
        '/services/prospection-linkedin',
        '/services/social-selling-ia',
        '/services/automatisation-reseaux-sociaux',
        '/services/cold-email-b2b',
      ],
    },
    {
      label_fr: 'CRM et suivi',
      label_en: 'CRM and follow-up',
      hrefs: ['/services/crm-scoring-routing', '/services/sequences-de-suivi'],
    },
  ],
};

export type PillarGroup = { label_fr: string; label_en: string; hrefs: string[] };

/** Titre du bloc d'un pilier à blocs par sous-thème (règle 2 de L.3 : « Pour aller plus loin »). */
const PILLAR_H2 = { fr: 'Pour aller plus loin', en: 'Keep exploring' };

const B = '/blog/';
const G = '/ressources/guides/';
const C = '/ressources/comparatifs/';
const O = '/ressources/outils/';
const S = '/services/';

/**
 * Piliers de la carte thématique (docs/seo/carte-thematique-waimia.csv, annexe L du pack du 6/12) : bloc
 * « Pour aller plus loin » par sous-thème (L.3, règle 2). Sous-thèmes et pages pris dans L.2 ; seules les
 * pages vivantes et indexables s'affichent (filtre `live`, une page absente ou noindex disparaît).
 * 5 blocs de 6 liens au plus, 15 liens déclarés au plus par pilier : au-delà, les pages vont dans un
 * sous-pilier (docs/state/27-sous-piliers-proposition.md). Aucune entrée à ajouter à PAGES pour en
 * déclarer une : toute page citée ici doit déjà y être. S1 (agence) et S8 (site web) n'ont pas de
 * sous-thèmes dans L.2 : aucun bloc. Un pilier qui n'émet pas de maillage (`emit: false`, ex. /formations)
 * ne peut pas en porter.
 */
export const PILLAR_GROUPS: Record<string, PillarGroup[]> = {
  // ── S4 · Claude et LLM en entreprise ──
  [G + 'claude-ia']: [
    { label_fr: 'Accès et offres', label_en: 'Access and plans', hrefs: [G + 'claude-pme', G + 'claude-gratuit', B + 'claude-pro-vs-team', B + 'claude-max-pme'] },
    { label_fr: 'Produits', label_en: 'Products', hrefs: [G + 'claude-cowork', G + 'claude-skills', G + 'claude-design', G + 'mcp-claude'] },
    { label_fr: 'Claude Code', label_en: 'Claude Code', hrefs: [G + 'claude-code-entreprise', B + 'claude-code-skills', C + 'claude-code-vs-cursor'] },
    { label_fr: 'Choisir et coûter', label_en: 'Choosing and costs', hrefs: [G + 'quel-modele-claude-choisir', G + 'cout-integration-claude-pme', O + 'guide-achat-claude-pme'] },
  ],
  [C + 'chatgpt-claude-gemini-perplexity-pme']: [
    { label_fr: 'Les autres LLM, un par un', label_en: 'The other LLMs, one by one', hrefs: [G + 'chatgpt', G + 'chatgpt-business', G + 'mistral-ai', G + 'gemini'] },
    { label_fr: 'Comparer les offres', label_en: 'Comparing plans', hrefs: [C + 'claude-vs-chatgpt-pme', C + 'mistral-vs-claude-pme', C + 'claude-platform-vs-openai-platform', B + 'claude-chatgpt-mistral-offres-equipe'] },
  ],
  [S + 'integration-claude']: [
    { label_fr: 'Offres voisines', label_en: 'Related services', hrefs: [S + 'integration-chatgpt-openai', S + 'integration-mistral-ai', S + 'consultant-ia-claude'] },
    { label_fr: 'Pour décider', label_en: 'To decide', hrefs: [G + 'claude-ia', G + 'cout-integration-claude-pme', G + 'quel-modele-claude-choisir', O + 'guide-achat-claude-pme'] },
  ],
  // ── S2 · Agents IA ──
  [S + 'agents-ia']: [
    { label_fr: 'Agents sur mesure', label_en: 'Custom agents', hrefs: [S + 'agent-support-client', S + 'agent-qualification-leads', S + 'agent-traitement-documents', S + 'base-de-connaissance-ia'] },
    { label_fr: 'Agents open source', label_en: 'Open source agents', hrefs: [S + 'agents-ia-open-source', S + 'integration-hermes-agent', S + 'integration-openclaw'] },
    { label_fr: 'Comprendre avant de choisir', label_en: 'Understand before choosing', hrefs: [G + 'agent-ia-definition', B + 'agent-ia-vs-automatisation-classique-2026', B + 'cout-agent-ia-toujours-actif'] },
  ],
  [G + 'agent-ia-definition']: [
    { label_fr: 'Comprendre et coûter', label_en: 'Understanding and costs', hrefs: [B + 'agent-ia-vs-automatisation-classique-2026', B + 'agent-ia-entreprise-exemples', G + 'rpa-ou-agent-ia'] },
    { label_fr: 'Créer son agent', label_en: 'Building your agent', hrefs: [B + 'creer-agent-ia-claude', G + 'agent-sav-architecture', B + 'installer-hermes-agent-premier-agent'] },
    { label_fr: 'Open source', label_en: 'Open source', hrefs: [G + 'hermes-agent', G + 'openclaw', C + 'hermes-agent-vs-openclaw'] },
  ],
  // ── S3 · Automatisation des processus ──
  [S + 'automatisations']: [
    { label_fr: 'Outils', label_en: 'Tools', hrefs: [S + 'automatisation-n8n', S + 'automatisation-make', S + 'systemes-operationnels-ia'] },
    { label_fr: 'Prospection et CRM', label_en: 'Prospecting and CRM', hrefs: [S + 'crm-scoring-routing', S + 'sequences-de-suivi', S + 'prospection-automatisee'] },
    { label_fr: 'Méthode', label_en: 'Method', hrefs: [G + 'taches-a-automatiser-pme', G + 'roi-automatisation', O + 'grille-taches-a-automatiser'] },
  ],
  [B + 'n8n-c-est-quoi']: [
    { label_fr: 'n8n', label_en: 'n8n', hrefs: [S + 'automatisation-n8n', G + 'n8n-prix', G + 'n8n-auto-heberge-rgpd', B + 'workflow-erreur-n8n-ia', B + 'avis-n8n-vs-zapier-2026', C + 'n8n-vs-make'] },
    { label_fr: 'Processus métier', label_en: 'Business processes', hrefs: [G + 'automatisation-factures-fournisseurs-pme', B + 'saisie-automatique-factures-pme', B + 'relance-factures-impayees-automatique-pme', B + 'facture-electronique-reception-pme', G + 'devis-automatise', B + 'cabler-son-crm-en-10-jours'] },
  ],
  // ── S5 · Logiciel et application sur mesure ──
  [B + 'application-metier-exemples-pme']: [
    { label_fr: 'Réalisations', label_en: 'What we build', hrefs: [S + 'applications-internes', S + 'mvp-saas', S + 'portail-client', S + 'back-office-sur-mesure', S + 'lovable'] },
    { label_fr: 'Comparer et décider', label_en: 'Compare and decide', hrefs: [B + 'applications-internes-build-vs-buy-pme', G + 'refonte-logiciel-metier', C + 'lovable-vs-developpement-sur-mesure', C + 'crm-sur-mesure-vs-crm-du-marche'] },
    { label_fr: 'Preuves', label_en: 'Proof', hrefs: ['/cas-clients/prototypes-internes', '/cas-clients/waimia-os'] },
  ],
  [S + 'applications-internes']: [
    { label_fr: 'Réalisations', label_en: 'What we build', hrefs: [S + 'mvp-saas', S + 'application-mobile', S + 'portail-client', S + 'back-office-sur-mesure'] },
    { label_fr: 'À lire avant de décider', label_en: 'Read before deciding', hrefs: [B + 'application-metier-exemples-pme', B + 'applications-internes-build-vs-buy-pme', G + 'refonte-logiciel-metier'] },
    { label_fr: 'Preuves', label_en: 'Proof', hrefs: ['/cas-clients/prototypes-internes'] },
  ],
  // ── S6 · Données, reporting, pilotage ──
  [S + 'donnees-reporting']: [
    { label_fr: 'Centraliser les données', label_en: 'Centralising data', hrefs: [S + 'centralisation-donnees', '/cas-usages/centraliser-donnees'] },
    { label_fr: 'À lire', label_en: 'Reading', hrefs: [B + 'tableau-de-bord-pme-quelles-donnees-suivre', G + 'second-cerveau-entreprise', G + 'llm-rag-dirigeant'] },
  ],
  [B + 'tableau-de-bord-pme-quelles-donnees-suivre']: [
    { label_fr: 'Cadrer ses données', label_en: 'Framing your data', hrefs: ['/cas-usages/centraliser-donnees', S + 'centralisation-donnees', G + 'exports-erp-assistant-ia', B + 'claude-sheets-whiteboards-data'] },
    { label_fr: 'Interroger ses données avec l\'IA', label_en: 'Querying your data with AI', hrefs: [G + 'second-cerveau-entreprise', G + 'llm-rag-dirigeant'] },
  ],
  // ── S7 · GEO ──
  [S + 'referencement-ia']: [
    { label_fr: 'Se faire citer par les IA', label_en: 'Getting cited by AI', hrefs: [B + 'apparaitre-dans-chatgpt-pme', B + 'etre-cite-par-perplexity', B + 'seo-geo-etre-cite-par-les-ia-generatives', B + 'ai-mode-google-ai-overviews-pme'] },
    { label_fr: 'Mesurer sa visibilité', label_en: 'Measuring visibility', hrefs: [G + 'audit-geo-pme', G + 'mesurer-visibilite-ia-chatgpt', C + 'geo-vs-seo'] },
    { label_fr: 'Visibilité locale', label_en: 'Local visibility', hrefs: [B + 'geo-local-recommande-par-les-ia', B + 'fiche-entreprise-chatgpt-business-hub'] },
    { label_fr: 'Visibilité payante', label_en: 'Paid visibility', hrefs: [G + 'publicite-chatgpt'] },
  ],
  [C + 'geo-vs-seo']: [
    { label_fr: 'Comprendre le GEO', label_en: 'Understanding GEO', hrefs: [B + 'seo-geo-etre-cite-par-les-ia-generatives', B + 'contenu-ia-seo-google-penalise', B + 'ai-mode-google-ai-overviews-pme', B + 'bloquer-entrainement-ia-robots-txt'] },
    { label_fr: 'Appliquer', label_en: 'Applying it', hrefs: [B + 'apparaitre-dans-chatgpt-pme', B + 'etre-cite-par-perplexity', B + 'geo-local-recommande-par-les-ia', B + 'fiche-entreprise-chatgpt-business-hub'] },
    { label_fr: 'Mesurer', label_en: 'Measuring', hrefs: [G + 'audit-geo-pme', G + 'mesurer-visibilite-ia-chatgpt'] },
  ],
  // ── S10 · Conformité, sécurité, gouvernance ──
  ['/conformite-ia']: [
    { label_fr: 'AI Act', label_en: 'AI Act', hrefs: [B + 'ai-act-pme-utilisatrice-ia', G + 'chatbot-transparence-article-50', B + 'registre-maitrise-ia-article-4'] },
    { label_fr: 'RGPD, CNIL et avis en ligne', label_en: 'GDPR, CNIL and online reviews', hrefs: [G + 'claude-rgpd-pme', B + 'cepd-interet-legitime-ia-lignes-directrices', B + 'faux-avis-ia'] },
    { label_fr: 'CSE', label_en: 'Works council', hrefs: [B + 'consultation-cse-ia', B + 'expertise-cse-projet-ia'] },
    { label_fr: 'Sécurité', label_en: 'Security', hrefs: [B + 'questionnaire-securite-ia', B + 'questionnaire-securite-portail-achat', B + 'ai-caiq-questionnaire-ia', B + 'comptes-ia-personnels-depart-salarie'] },
    { label_fr: 'Outils', label_en: 'Tools', hrefs: [O + 'charte-ia-entreprise', O + 'kit-conformite-claude-entreprise'] },
  ],
};

/** Découpe tout groupe de plus de 6 liens en groupes successifs « (suite) ». */
function chunkGroups(groups: RelatedGroupOut[]): RelatedGroupOut[] {
  const out: RelatedGroupOut[] = [];
  for (const g of groups) {
    for (let i = 0; i < g.links.length; i += MAX_LINKS_PER_GROUP) {
      const part = i / MAX_LINKS_PER_GROUP;
      out.push({
        label_fr: part === 0 ? g.label_fr : `${g.label_fr} (suite)`,
        label_en: part === 0 ? g.label_en : `${g.label_en} (continued)`,
        links: g.links.slice(i, i + MAX_LINKS_PER_GROUP),
      });
    }
  }
  return out;
}

const KICKER = { fr: 'Explorer aussi', en: 'Explore more' };
const DEFAULT_H2 = { fr: 'Sur le même sujet', en: 'On the same topic' };

/** Plafond de groupes par section du schéma `related-links` (`.max(5)`). */
const MAX_GROUPS = 5;

/**
 * Ramène la liste à 5 groupes : les deux derniers sont fusionnés en « Pour aller plus loin »
 * (6 liens au plus, les premiers de l'ordre d'affichage) jusqu'à respecter le plafond.
 */
function capGroups(groups: RelatedGroupOut[]): RelatedGroupOut[] {
  const out = [...groups];
  while (out.length > MAX_GROUPS) {
    const b = out.pop()!;
    const a = out.pop()!;
    out.push({
      label_fr: 'Pour aller plus loin',
      label_en: 'Keep exploring',
      links: [...a.links, ...b.links].slice(0, MAX_LINKS_PER_GROUP),
    });
  }
  return out;
}

function assemble(groups: RelatedGroupOut[], h2: { fr: string; en: string } = DEFAULT_H2): RelatedLinksData {
  // Le plafond du schéma n'est jamais appliqué à l'exécution (donnée passée en `as any`) :
  // il est imposé ici, pour toutes les routes de maillage.
  return {
    type: 'related-links',
    kicker_fr: KICKER.fr,
    kicker_en: KICKER.en,
    h2_fr: h2.fr,
    h2_en: h2.en,
    groups: capGroups(chunkGroups(groups)),
  };
}

// ───────────────────────────── API ─────────────────────────────

/** Vrai si la page porte un bloc de maillage calculé (elle est dans le registre et émettrice). */
export function hasMesh(pathname: string): boolean {
  return (graph().out.get(normalize(pathname))?.length ?? 0) > 0;
}

/**
 * Maillage calculé d'une page de contenu : liens vers les pages du même sujet, regroupés
 * par nature. Retourne null si la page n'est pas émettrice (hub, page absente du registre).
 */
export function meshForPath(pathname: string, _lang: Lang = 'fr'): RelatedLinksData | null {
  const links = graph().out.get(normalize(pathname));
  if (!links || links.length === 0) return null;
  const pillarGroups = PILLAR_GROUPS[normalize(pathname)];
  if (pillarGroups) return meshForPillar(pillarGroups, links);
  const dossierSilo = PILLAR_GUIDE_SILO.get(normalize(pathname));
  if (dossierSilo) return meshForPillarGuide(normalize(pathname), dossierSilo, links);
  const hub = HUB_GROUPS[normalize(pathname)];
  if (!hub) return assemble(groupByKind(links));
  // Hub de service : ses enfants sont répartis en groupes titrés par domaine ; les liens
  // d'anneau (autres natures de page) suivent, groupés par nature comme ailleurs.
  const placed = new Set<string>();
  const groups: RelatedGroupOut[] = [];
  for (const g of hub) {
    const inGroup = links.filter((l) => g.hrefs.includes(l));
    inGroup.forEach((l) => placed.add(l));
    if (inGroup.length > 0) groups.push({ label_fr: g.label_fr, label_en: g.label_en, links: inGroup.map(toLink) });
  }
  const rest = links.filter((l) => !placed.has(l));
  return assemble([...groups, ...groupByKind(rest)]);
}

/**
 * Pilier à blocs par sous-thème (L.3, règle 2 du pack du 6/12) : un groupe titré par sous-thème, chacun
 * limité aux pages vivantes déclarées dans PILLAR_GROUPS, dans l'ordre de la déclaration. Les liens
 * ajoutés ensuite par le calcul (page de service ou guide du silo, cas client) suivent, groupés par
 * nature, dans les places de groupe restantes ; un lien déclaré n'est jamais tronqué. Une déclaration
 * qui dépasse le plafond du schéma (5 groupes de 6 liens) échoue au build : les liens en trop vont
 * dans un sous-pilier (docs/state/27-sous-piliers-proposition.md), pas dans une troncature muette.
 */
function meshForPillar(declared: PillarGroup[], links: string[]): RelatedLinksData {
  const { live } = graph();
  const placed = new Set<string>();
  const groups: RelatedGroupOut[] = [];
  for (const g of declared) {
    if (g.hrefs.length > MAX_LINKS_PER_GROUP) {
      throw new Error(`internal-mesh : le bloc « ${g.label_fr} » compte ${g.hrefs.length} liens (plafond ${MAX_LINKS_PER_GROUP}).`);
    }
    const inGroup = g.hrefs.filter((h) => live.has(h) && links.includes(h));
    inGroup.forEach((h) => placed.add(h));
    if (inGroup.length > 0) groups.push({ label_fr: g.label_fr, label_en: g.label_en, links: inGroup.map(toLink) });
  }
  if (declared.length > MAX_GROUPS) {
    throw new Error(`internal-mesh : ${declared.length} blocs déclarés pour un pilier (plafond ${MAX_GROUPS}).`);
  }
  const room = Math.max(0, MAX_GROUPS - groups.length);
  const rest = chunkGroups(groupByKind(links.filter((l) => !placed.has(l))));
  return assemble([...groups, ...capTo(rest, room)], PILLAR_H2);
}

/** Ramène des groupes à `max` groupes en fusionnant les derniers (6 liens au plus par groupe fusionné). */
function capTo(groups: RelatedGroupOut[], max: number): RelatedGroupOut[] {
  const out = [...groups];
  while (out.length > max && out.length > 1) {
    const b = out.pop()!;
    const a = out.pop()!;
    out.push({
      label_fr: 'Pour aller plus loin',
      label_en: 'Keep exploring',
      links: [...a.links, ...b.links].slice(0, MAX_LINKS_PER_GROUP),
    });
  }
  return out.slice(0, max);
}

/**
 * Guide pilier d'un silo : groupe « Tout le dossier » en tête (page de service du silo, puis les
 * pages vivantes dont le premier thème est le silo, DOSSIER_MAX au plus, dans l'ordre du
 * registre), puis les autres liens calculés groupés par nature, sans doublon avec le dossier.
 */
function meshForPillarGuide(self: string, silo: Topic, links: string[]): RelatedLinksData {
  const { live } = graph();
  const money = MONEY_PAGE[silo];
  const dossier: string[] = [];
  if (money && money !== self && live.has(money)) dossier.push(money);
  for (const [route, def] of Object.entries(PAGES)) {
    if (dossier.length >= DOSSIER_MAX) break;
    if (route === self || !live.has(route) || def.topics[0] !== silo || dossier.includes(route)) continue;
    if (def.kind === 'studio' || def.kind === 'implantation') continue;
    dossier.push(route);
  }
  const rest = links.filter((l) => !dossier.includes(l));
  const group = { label_fr: 'Tout le dossier', label_en: 'The whole file', links: dossier.map(toLink) };
  return assemble([...(dossier.length > 0 ? [group] : []), ...groupByKind(rest)]);
}

/** Liens du registre filtrés : vivants, sans la page courante, sans doublon. */
function liveLinks(routes: string[], self?: string): string[] {
  const { live } = graph();
  return [...new Set(routes)].filter((r) => r in PAGES && live.has(r) && r !== self);
}

/** Données minimales d'un cas d'usage requises par le maillage. */
export interface CasUsageMeshInput {
  slug: string;
  category?: string;
}

/** Maillage d'une page CAS D'USAGE (rendu par le gabarit cas-usages). */
export function meshForCasUsage(casUsage: CasUsageMeshInput, lang: Lang = 'fr'): RelatedLinksData {
  return meshForPath(`/cas-usages/${casUsage.slug}`, lang) ?? meshFallback();
}

/** Données minimales d'un cas client requises par le maillage. */
export interface CaseMeshInput {
  slug: string;
  sector_fr?: string;
  stack?: string[];
}

/** Maillage d'une page CAS CLIENT (rendu par le gabarit case-study). */
export function meshForCase(caseData: CaseMeshInput, lang: Lang = 'fr'): RelatedLinksData {
  return meshForPath(`/cas-clients/${caseData.slug}`, lang) ?? meshFallback();
}

/** Données minimales d'un article requises par le maillage. */
export interface ArticleMeshInput {
  slug: string;
  category?: string;
}

/** Maillage d'une page ARTICLE. */
export function meshForArticle(blog: ArticleMeshInput, lang: Lang = 'fr'): RelatedLinksData {
  return meshForPath(`/blog/${blog.slug}`, lang) ?? meshFallback();
}

/** Données minimales d'une ressource requises par le maillage. */
export interface RessourceMeshInput {
  href?: string;
}

/** Maillage d'une page RESSOURCE. */
export function meshForRessource(ressource: RessourceMeshInput = {}, lang: Lang = 'fr'): RelatedLinksData {
  return (ressource.href ? meshForPath(ressource.href, lang) : null) ?? meshFallback();
}

// ───────────────────────────── Tunnel de conversion par silo ─────────────────────────────

/**
 * Appel vers la page de service du silo, TABLE UNIQUE (jamais copiée dans une page). Texte
 * franc, une idée, le résultat pour le lecteur ; le bouton nomme la page. Posé sur les guides
 * et comparatifs qui ne lient pas déjà leur page de service (`injectTunnel`).
 * Voix : docs/directives/04-voix-redactionnelle.md.
 */
export const TUNNEL_SERVICE_CALL: Record<Topic, { fr: string; label_fr: string; en: string; label_en: string }> = {
  automatisation: {
    fr: "Choisir la tâche ne suffit pas, il faut qu'elle tourne sans que personne la surveille. C'est ce que nous construisons, sur vos outils et avec vos accès.",
    label_fr: "Voir l'automatisation des processus",
    en: 'Picking the task is not enough: it has to run without anyone watching it. That is what we build, on your tools and with your access.',
    label_en: 'See process automation',
  },
  agents: {
    fr: 'Un agent utile fait une tâche précise, avec des garde-fous et un humain qui valide. Nous le construisons sur vos données, pas sur une démo.',
    label_fr: 'Voir nos agents IA',
    en: 'A useful agent does one precise task, with guardrails and a human who signs off. We build it on your data, not on a demo.',
    label_en: 'See our AI agents',
  },
  claude: {
    fr: "Claude change peu de choses tant qu'il n'est pas branché sur vos outils et vos règles. Nous l'intégrons, et les clés restent chez vous.",
    label_fr: "Voir l'intégration de Claude",
    en: 'Claude changes little until it is wired into your tools and your rules. We integrate it, and the keys stay with you.',
    label_en: 'See the Claude integration',
  },
  web: {
    fr: 'Un site se juge aux demandes qu\'il fait arriver. Nous partons de vos pages qui comptent, puis nous corrigeons ou nous refaisons, dans cet ordre.',
    label_fr: 'Voir notre approche du site web',
    en: 'A website is judged by the enquiries it brings in. We start from the pages that matter, then fix or rebuild, in that order.',
    label_en: 'See our website approach',
  },
  applications: {
    fr: "Quand un tableur fait tourner l'entreprise, la panne n'est qu'une question de temps. Nous construisons l'application qui le remplace, et nous vous remettons le code avec sa documentation.",
    label_fr: 'Voir les applications internes',
    en: 'When a spreadsheet runs the company, the failure is only a matter of time. We build the app that replaces it, and we hand over the code with its documentation.',
    label_en: 'See internal apps',
  },
  commercial: {
    fr: 'Une relance oubliée est un devis perdu. Nous mettons en place le suivi qui les envoie à votre place, avec votre ton et vos règles.',
    label_fr: 'Voir le système commercial',
    en: 'A forgotten follow-up is a lost quote. We set up the follow-up that sends them for you, in your voice and by your rules.',
    label_en: 'See the sales system',
  },
  acquisition: {
    fr: "Être cité par Google et par les assistants IA se travaille page par page. Nous commençons par mesurer où vous en êtes, avant de toucher à quoi que ce soit.",
    label_fr: "Voir le système d'acquisition",
    en: 'Being cited by Google and by AI assistants is built page by page. We start by measuring where you stand, before touching anything.',
    label_en: 'See the acquisition system',
  },
  donnees: {
    fr: 'Des chiffres qui arrivent trop tard ne servent à personne. Nous relions vos sources et livrons un tableau de bord que vous ouvrez vraiment.',
    label_fr: 'Voir données et reporting',
    en: 'Numbers that arrive too late help nobody. We connect your sources and deliver a dashboard you actually open.',
    label_en: 'See data and reporting',
  },
  conseil: {
    fr: "Avant d'acheter un outil, il faut savoir quelle tâche vaut le coup. Nous vous aidons à trancher, y compris pour ne rien faire.",
    label_fr: "Voir l'accompagnement IA",
    en: 'Before buying a tool, you need to know which task is worth it. We help you decide, including deciding to do nothing.',
    label_en: 'See AI consulting',
  },
  conformite: {
    fr: "L'AI Act et le RGPD n'exigent pas la même chose de tout le monde. Nous regardons vos usages réels et nous disons ce qui s'applique à vous.",
    label_fr: 'Voir la conformité IA',
    en: 'The AI Act and the GDPR do not ask the same of everyone. We look at your real uses and tell you what applies to you.',
    label_en: 'See AI compliance',
  },
  formation: {
    fr: 'Une demi-journée de théorie est oubliée en un mois. Nous formons vos équipes sur leurs tâches, avec leurs outils.',
    label_fr: 'Voir les formations',
    en: 'A half-day of theory is forgotten within a month. We train your teams on their own tasks, with their own tools.',
    label_en: 'See the training courses',
  },
  studio: {
    fr: 'Pour voir comment nous travaillons, tout part de la page agence.',
    label_fr: "Découvrir l'agence",
    en: 'To see how we work, everything starts on the agency page.',
    label_en: 'Meet the agency',
  },
};

/** Sections de FIN de page d'un guide ou comparatif : le tunnel se pose avant la première. */
const TUNNEL_END_TYPES: ReadonlySet<string> = new Set(['footer-cta-band', 'faq-accordion', 'cta-final', 'cta-band']);
/** Lien vers une ressource gratuite (outil ou diagnostic) dans une section de page. */
const FREE_RESOURCE_HREF = /["'\\]\/ressources\/(?:outils|diagnostics)\/[a-z0-9-]+/;
const escapeRe = (v: string) => v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

type TunnelSection = { type: string; background?: string };

/**
 * Tunnel de silo d'un GUIDE ou d'un COMPARATIF (route `ressources/guides|comparatifs`) : renvoie
 * les sections avec, juste avant la première section de fin,
 *   · un appel vers la page de service du silo (`cta-band`), SEULEMENT si aucune section ne la lie ;
 *   · la ressource gratuite du silo (`SILOS[silo].leadMagnet`, via resolveEssayLead), SEULEMENT si la
 *     page n'a ni `lead-capture-band` ni `cta-final` pointant vers /ressources/outils|diagnostics.
 * Silo inconnu, page déjà complète ou page de service absente : sections rendues telles quelles.
 * Le guide pilier et l'audit viennent du maillage (meshForPath) et de la bande de fin.
 */
export function injectTunnel<T extends TunnelSection>(sections: T[], silo: string | undefined, self: string): T[] {
  if (!silo || !(silo in SILOS)) return sections;
  const topic = silo as Topic;
  const service = MONEY_PAGE[topic];
  const json = JSON.stringify(sections);
  const linksService = Boolean(service) && new RegExp(`${escapeRe(service)}(?![\\w-])`).test(json);
  const hasResource = sections.some(
    (s) => s.type === 'lead-capture-band' || (s.type === 'cta-final' && FREE_RESOURCE_HREF.test(JSON.stringify(s))),
  );
  const added: TunnelSection[] = [];
  const at0 = sections.findIndex((s) => TUNNEL_END_TYPES.has(s.type));
  const at = at0 === -1 ? sections.length : at0;
  let prevBg = (sections[at - 1] as TunnelSection | undefined)?.background;
  const flip = () => {
    prevBg = prevBg === 'paper-2' ? 'paper-3' : 'paper-2';
    return prevBg as 'paper-2' | 'paper-3';
  };
  if (!linksService && service && service !== self && liveRoutes().has(service)) {
    const c = TUNNEL_SERVICE_CALL[topic];
    added.push({
      type: 'cta-band',
      text_fr: c.fr,
      text_en: c.en,
      cta: { label_fr: `${c.label_fr} →`, label_en: `${c.label_en} →`, href: service, variant: 'primary' },
      background: flip(),
    } as TunnelSection);
  }
  if (!hasResource) {
    const lead = resolveEssayLead(SILOS[topic].leadMagnet, `${self} (tunnel du silo ${silo})`);
    added.push({ ...lead, background: flip(), ...(lead.type === 'lead-capture-band' ? { variant: 'band' as const } : {}) } as TunnelSection);
  }
  return added.length === 0 ? sections : [...sections.slice(0, at), ...(added as T[]), ...sections.slice(at)];
}

/** Pages vivantes du registre (même calcul que le maillage). */
const liveRoutes = () => graph().live;

/**
 * Sortie d'une page OUTIL (encadré `used-service-callout` posé après l'outil) : page de service
 * du silo de l'outil (premier thème de sa page au registre) puis audit gratuit, jamais cal.com.
 * Retourne null si la page n'est pas au registre ou si sa page de service n'est pas vivante.
 */
export function toolExit(pathname: string): {
  type: 'used-service-callout';
  background: 'paper-2';
  label_fr: string;
  label_en: string;
  links: Array<{ label_fr: string; label_en: string; href: string }>;
} | null {
  const def = PAGES[normalize(pathname)];
  if (!def) return null;
  const topic = def.topics[0];
  const service = MONEY_PAGE[topic];
  const links: Array<{ label_fr: string; label_en: string; href: string }> = [];
  if (service && liveRoutes().has(service)) {
    const c = TUNNEL_SERVICE_CALL[topic];
    links.push({ label_fr: c.label_fr, label_en: c.label_en, href: service });
  }
  links.push({ label_fr: AUDIT_BOOKING_LABEL.fr, label_en: AUDIT_BOOKING_LABEL.en, href: AUDIT_BOOKING_HREF });
  return { type: 'used-service-callout', background: 'paper-2', label_fr: 'Et après cet outil', label_en: 'After this tool', links };
}

/** Bloc de secours : les points d'entrée du site, quand une page n'est pas au registre. */
function meshFallback(self?: string): RelatedLinksData {
  return assemble(
    groupByKind(
      liveLinks(
        [
          '/services/systemes-operationnels-ia',
          '/services/agents-ia',
          '/services/applications-internes',
          '/audit-ia-pme',
          '/ressources/outils/calculateur-roi-ia',
          '/tarifs',
        ],
        self,
      ),
    ),
  );
}

/**
 * Mappe un libellé de secteur libre (`sector_fr` d'un cas) vers un slug de secteur.
 * SOURCE UNIQUE : consommée par la grille de cas des pages secteur (sector-cases.ts).
 * Ordre des tests = spécificité ('rh' avant 'santé' pour ne pas classer un cas RH en
 * thérapeutes).
 */
export function sectorSlugFromLabel(sectorFr?: string): string | undefined {
  if (!sectorFr) return undefined;
  const s = sectorFr.toLowerCase();
  if (s.includes('e-commerce') || s.includes('ecommerce') || s.includes('commerce')) return 'e-commerce';
  if (s.includes('batiment') || s.includes('bâtiment') || s.includes('artisanat')) return 'batiment';
  if (/\brh\b/.test(s) || s.includes('ressources humaines')) return 'services-b2b';
  if (
    s.includes('sante') ||
    s.includes('santé') ||
    s.includes('bien-etre') ||
    s.includes('bien-être') ||
    s.includes('naturopath') ||
    s.includes('therapeute') ||
    s.includes('thérapeute')
  )
    return 'therapeutes';
  if (s.includes('patrimoine') || s.includes('média') || s.includes('media') || s.includes('local'))
    return 'liberal-independant';
  if (s.includes('industr') || s.includes('logisti')) return 'industrie-logistique';
  if (s.includes('conseil')) return 'conseil';
  return undefined;
}

/** Thèmes dominants par secteur : sert à proposer les bonnes pages sur une page secteur. */
const SECTEUR_TOPICS: Record<string, Topic[]> = {
  conseil: ['web', 'acquisition'],
  comptabilite: ['donnees', 'automatisation'],
  agence: ['web', 'acquisition'],
  'industrie-logistique': ['automatisation', 'agents'],
  formation: ['acquisition', 'automatisation'],
  esn: ['web', 'applications'],
  batiment: ['acquisition', 'commercial'],
  'e-commerce': ['acquisition', 'donnees'],
  'liberal-independant': ['acquisition', 'commercial'],
  'services-b2b': ['commercial', 'automatisation'],
  'startup-logiciel': ['applications', 'agents'],
  therapeutes: ['acquisition', 'commercial'],
};

/** Cas client rattaché à un secteur, quand il en existe un. */
const SECTEUR_CASE: Record<string, string> = {
  batiment: '/cas-clients/desangles-peinture',
  agence: '/cas-clients/amploi',
  conseil: '/cas-clients/amploi',
  'industrie-logistique': '/cas-clients/sprinkable-airess',
  'e-commerce': '/cas-clients/balzeo',
  'liberal-independant': '/cas-clients/les-carnets-de-montpellier',
  'services-b2b': '/cas-clients/amploi',
  'startup-logiciel': '/cas-clients/amploi',
  // Createca : centre d'art-thérapie, le cas publié le plus proche du métier.
  therapeutes: '/cas-clients/createca',
};

/**
 * Maillage d'une page SECTEUR : les services, cas et ressources des deux thèmes dominants
 * du secteur. Les secteurs publiés sont aussi des CIBLES du registre (`kind: 'secteur'`).
 */
export function meshForSecteur(secteurSlug: string, _lang: Lang = 'fr'): RelatedLinksData {
  const topics = SECTEUR_TOPICS[secteurSlug] ?? ['automatisation', 'conseil'];
  const { live } = graph();
  const picked: string[] = [];
  const dedicated = SECTEUR_CASE[secteurSlug];
  if (dedicated) picked.push(dedicated);
  for (const topic of topics) {
    let services = 0;
    let others = 0;
    for (const [route, def] of Object.entries(PAGES)) {
      if (!live.has(route) || def.topics[0] !== topic || picked.includes(route)) continue;
      if (def.kind === 'service' && services < 2) {
        picked.push(route);
        services++;
      } else if (def.kind !== 'service' && def.kind !== 'studio' && others < 2) {
        picked.push(route);
        others++;
      }
    }
  }
  picked.push('/audit-ia-pme');
  const groups = groupByKind(liveLinks(picked));
  return groups.length > 0 ? assemble(groups, { fr: 'Pour votre secteur', en: 'For your sector' }) : meshFallback();
}

/** Bloc « cas d'usage » pour une page service (complément historique, conservé). */
export function meshForServiceCasUsages(_lang: Lang = 'fr'): RelatedLinksData {
  const groups = groupByKind(
    liveLinks(['/cas-usages/generer-plus-de-leads', '/cas-usages/standardiser-processus', '/cas-usages/centraliser-donnees']),
  );
  return groups.length > 0 ? assemble(groups, { fr: 'Ce que ça change', en: 'What it changes' }) : meshFallback();
}

/** Maillage du HUB BLOG : des billets vers les services qu'ils préparent, et la preuve. */
export function meshForBlogHub(_lang: Lang = 'fr'): RelatedLinksData {
  const groups = groupByKind(
    liveLinks([
      '/services/systemes-operationnels-ia',
      '/services/agents-ia',
      '/services/automatisation-n8n',
      '/services/applications-internes',
      '/services/integration-claude',
      '/ressources/guides/claude-pme',
      '/ressources/guides/mcp-claude',
      '/blog/ai-act-pme-utilisatrice-ia',
      '/ressources/guides/taches-a-automatiser-pme',
      '/ressources/guides/roi-automatisation',
      '/ressources/comparatifs/claude-vs-chatgpt-pme',
      '/ressources/comparatifs/claude-duet-vs-chatgpt-dots',
      '/ressources/comparatifs/claude-platform-vs-openai-platform',
      '/ressources/outils/calculateur-roi-ia',
      '/cas-clients/amploi',
    ]),
  );
  return groups.length > 0 ? assemble(groups, { fr: "De la lecture à l'action", en: 'From reading to action' }) : meshFallback();
}

/** Maillage du HUB CAS CLIENTS : vers les services qui ont produit ces projets. */
export function meshForCasClientsHub(_lang: Lang = 'fr'): RelatedLinksData {
  const groups = groupByKind(
    liveLinks([
      '/services/systemes-operationnels-ia',
      '/services/agents-ia',
      '/services/agent-support-client',
      '/services/integration-claude',
      '/services/applications-internes',
      '/services/site-web-ia',
      '/services/seo-geo-contenu',
      '/cas-usages/support-sav',
      '/cas-usages/generer-plus-de-leads',
      '/cas-usages/standardiser-processus',
      '/audit-ia-pme',
    ]),
  );
  return groups.length > 0 ? assemble(groups, { fr: 'Et pour votre entreprise ?', en: 'And for your company?' }) : meshFallback();
}

/** Diagnostic du maillage calculé (consommé par les tests et le rapport). */
export function meshReport(root: string = process.cwd()): Array<{ route: string; inbound: number; outbound: number }> {
  const g = graph(root);
  return [...g.live].map((route) => ({
    route,
    inbound: g.inbound.get(route) ?? 0,
    outbound: g.out.get(route)?.length ?? 0,
  }));
}
