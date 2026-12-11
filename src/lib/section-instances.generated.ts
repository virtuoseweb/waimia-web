// @generated par scripts/gen-section-instances.mjs · NE PAS ÉDITER À LA MAIN.
// Source de vérité = le SCRIPT (un .generated.ts édité à la main est reverté au build).
// Régénérer : npm run gen:section-instances
//
// Index d'INSTANCES des sections du catalogue (Bricks U1) : par type, chaque pose sur le
// site avec sa localisation (collection, fichier, route, position dans sections[]), ses
// métadonnées de variante (preset/variant/background si présents) et un label reconnaissable.
//   - SECTION_INSTANCES : instances issues des pages composables `src/content/**/*.json`.
//   - INLINE_CONSUMERS  : consommateurs hand-authored non scannables (pages .astro / templates
//     / .mdx), affichés en « inline » (non éditables par la vue instances).

export interface SectionInstance {
  /** Collection Astro (1er segment sous src/content/). */
  collection: string;
  /** Chemin du fichier source relatif à src/content/. */
  file: string;
  /** Slug de la page (frontmatter `slug` prioritaire, sinon chemin sans extension). */
  slug: string;
  /** Route publique quand connue (commence par '/'), sinon chemin source. */
  route: string;
  /** Position (0-based) de la section dans le tableau `sections[]` de la page. */
  index: number;
  /** Preset nommé si l'instance en porte un. */
  preset?: string;
  /** Variante si l'instance en porte une. */
  variant?: string;
  /** Fond (paper/paper-2/ink/...) si l'instance le précise. */
  background?: string;
  /** Libellé reconnaissable : 1er champ de titre non vide, fallback `#<index>`. */
  label: string;
}

export const SECTION_INSTANCES: Record<string, SectionInstance[]> = {
  "author-byline": [
    {
      "collection": "cas-usages",
      "file": "cas-usages/centraliser-donnees.json",
      "slug": "centraliser-donnees",
      "route": "/cas-usages/centraliser-donnees",
      "index": 3,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/finance-comptabilite.json",
      "slug": "finance-comptabilite",
      "route": "/cas-usages/finance-comptabilite",
      "index": 10,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/generer-plus-de-leads.json",
      "slug": "generer-plus-de-leads",
      "route": "/cas-usages/generer-plus-de-leads",
      "index": 3,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-reporting.json",
      "slug": "reduire-reporting",
      "route": "/cas-usages/reduire-reporting",
      "index": 5,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-temps-cms.json",
      "slug": "reduire-temps-cms",
      "route": "/cas-usages/reduire-temps-cms",
      "index": 5,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/rh.json",
      "slug": "rh",
      "route": "/cas-usages/rh",
      "index": 12,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/standardiser-processus.json",
      "slug": "standardiser-processus",
      "route": "/cas-usages/standardiser-processus",
      "index": 3,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/support-sav.json",
      "slug": "support-sav",
      "route": "/cas-usages/support-sav",
      "index": 9,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-platform-vs-openai-platform.json",
      "slug": "claude-platform-vs-openai-platform",
      "route": "/ressources/comparatifs/claude-platform-vs-openai-platform",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/logiciel-gestion-chantier-btp.json",
      "slug": "logiciel-gestion-chantier-btp",
      "route": "/ressources/comparatifs/logiciel-gestion-chantier-btp",
      "index": 10,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/meilleurs-crm-pme.json",
      "slug": "meilleurs-crm-pme",
      "route": "/ressources/comparatifs/meilleurs-crm-pme",
      "index": 10,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/accompagnement-ia-pme.json",
      "slug": "accompagnement-ia-pme",
      "route": "/ressources/guides/accompagnement-ia-pme",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ai-act-pme-calendrier.json",
      "slug": "ai-act-pme-calendrier",
      "route": "/ressources/guides/ai-act-pme-calendrier",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/aides-financement-projet-ia.json",
      "slug": "aides-financement-projet-ia",
      "route": "/ressources/guides/aides-financement-projet-ia",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-comptable.json",
      "slug": "automatisation-comptable",
      "route": "/ressources/guides/automatisation-comptable",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatbot-transparence-article-50.json",
      "slug": "chatbot-transparence-article-50",
      "route": "/ressources/guides/chatbot-transparence-article-50",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-business.json",
      "slug": "chatgpt-business",
      "route": "/ressources/guides/chatgpt-business",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-api.json",
      "slug": "claude-api",
      "route": "/ressources/guides/claude-api",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-mods.json",
      "slug": "claude-code-mods",
      "route": "/ressources/guides/claude-code-mods",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-desktop.json",
      "slug": "claude-desktop",
      "route": "/ressources/guides/claude-desktop",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-en-panne.json",
      "slug": "claude-en-panne",
      "route": "/ressources/guides/claude-en-panne",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-finance-pme.json",
      "slug": "claude-finance-pme",
      "route": "/ressources/guides/claude-finance-pme",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-gratuit.json",
      "slug": "claude-gratuit",
      "route": "/ressources/guides/claude-gratuit",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-in-chrome-entreprise.json",
      "slug": "claude-in-chrome-entreprise",
      "route": "/ressources/guides/claude-in-chrome-entreprise",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-managed-agents.json",
      "slug": "claude-managed-agents",
      "route": "/ressources/guides/claude-managed-agents",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-tpe.json",
      "slug": "claude-tpe",
      "route": "/ressources/guides/claude-tpe",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/combien-coute-un-agent-ia-pme.json",
      "slug": "combien-coute-un-agent-ia-pme",
      "route": "/ressources/guides/combien-coute-un-agent-ia-pme",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-projet-ia-pme.json",
      "slug": "cout-projet-ia-pme",
      "route": "/ressources/guides/cout-projet-ia-pme",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/deepseek.json",
      "slug": "deepseek",
      "route": "/ressources/guides/deepseek",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/devis-automatise.json",
      "slug": "devis-automatise",
      "route": "/ressources/guides/devis-automatise",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/exports-erp-assistant-ia.json",
      "slug": "exports-erp-assistant-ia",
      "route": "/ressources/guides/exports-erp-assistant-ia",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/financement-formation-ia-opco.json",
      "slug": "financement-formation-ia-opco",
      "route": "/ressources/guides/financement-formation-ia-opco",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/gemini.json",
      "slug": "gemini",
      "route": "/ressources/guides/gemini",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ia-image-entreprise.json",
      "slug": "ia-image-entreprise",
      "route": "/ressources/guides/ia-image-entreprise",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ia-video-entreprise.json",
      "slug": "ia-video-entreprise",
      "route": "/ressources/guides/ia-video-entreprise",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/installer-claude-code.json",
      "slug": "installer-claude-code",
      "route": "/ressources/guides/installer-claude-code",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/llm-rag-dirigeant.json",
      "slug": "llm-rag-dirigeant",
      "route": "/ressources/guides/llm-rag-dirigeant",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mcp-claude.json",
      "slug": "mcp-claude",
      "route": "/ressources/guides/mcp-claude",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mesurer-visibilite-ia-chatgpt.json",
      "slug": "mesurer-visibilite-ia-chatgpt",
      "route": "/ressources/guides/mesurer-visibilite-ia-chatgpt",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mistral-ai.json",
      "slug": "mistral-ai",
      "route": "/ressources/guides/mistral-ai",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mode-agent-chatgpt-agents-claude.json",
      "slug": "mode-agent-chatgpt-agents-claude",
      "route": "/ressources/guides/mode-agent-chatgpt-agents-claude",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-auto-heberge-rgpd.json",
      "slug": "n8n-auto-heberge-rgpd",
      "route": "/ressources/guides/n8n-auto-heberge-rgpd",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/nod-n8n.json",
      "slug": "nod-n8n",
      "route": "/ressources/guides/nod-n8n",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/prompt-engineering-pme.json",
      "slug": "prompt-engineering-pme",
      "route": "/ressources/guides/prompt-engineering-pme",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/publicite-chatgpt.json",
      "slug": "publicite-chatgpt",
      "route": "/ressources/guides/publicite-chatgpt",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-logiciel-metier.json",
      "slug": "refonte-logiciel-metier",
      "route": "/ressources/guides/refonte-logiciel-metier",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/rgpd-agents-ia-checklist.json",
      "slug": "rgpd-agents-ia-checklist",
      "route": "/ressources/guides/rgpd-agents-ia-checklist",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/roi-automatisation.json",
      "slug": "roi-automatisation",
      "route": "/ressources/guides/roi-automatisation",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/rpa-ou-agent-ia.json",
      "slug": "rpa-ou-agent-ia",
      "route": "/ressources/guides/rpa-ou-agent-ia",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/second-cerveau-entreprise.json",
      "slug": "second-cerveau-entreprise",
      "route": "/ressources/guides/second-cerveau-entreprise",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/taches-a-automatiser-pme.json",
      "slug": "taches-a-automatiser-pme",
      "route": "/ressources/guides/taches-a-automatiser-pme",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 1,
      "label": "Simon Beros",
      "background": "paper"
    }
  ],
  "bento-grid": [
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-reporting.json",
      "slug": "reduire-reporting",
      "route": "/cas-usages/reduire-reporting",
      "index": 3,
      "label": "Les briques qui vous rendent vos jours",
      "background": "ink"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-temps-cms.json",
      "slug": "reduire-temps-cms",
      "route": "/cas-usages/reduire-temps-cms",
      "index": 3,
      "label": "Les briques qui vous rendent le temps",
      "background": "ink"
    }
  ],
  "branded-callout": [
    {
      "collection": "cas-usages",
      "file": "cas-usages/finance-comptabilite.json",
      "slug": "finance-comptabilite",
      "route": "/cas-usages/finance-comptabilite",
      "index": 8,
      "label": "Waimia n’a pas encore livré de projet de comptabilité",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/rh.json",
      "slug": "rh",
      "route": "/cas-usages/rh",
      "index": 10,
      "label": "Aucun projet RH livré à ce jour : notre plan d’arrivée",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/support-sav.json",
      "slug": "support-sav",
      "route": "/cas-usages/support-sav",
      "index": 7,
      "label": "Un agent SAV en construction pour une boutique Shopify",
      "background": "paper"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/diagnostics/claude-pme",
      "index": 5,
      "label": "Un seul axe faible fait échouer le déploiement.",
      "background": "ink"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/ressources/diagnostics/site-web-intelligent",
      "index": 4,
      "label": "Trois non, et c'est une vitrine.",
      "background": "ink"
    }
  ],
  "case-card-grid": [
    {
      "collection": "audits",
      "file": "audits/audit-ia-pme.json",
      "slug": "audit-ia-pme",
      "route": "/audit-ia-pme",
      "index": 1,
      "label": "Ce que le studio a déjà livré",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/hub.json",
      "slug": "hub",
      "route": "/lp/hub",
      "index": 3,
      "label": "Trois PME, trois résultats concrets",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/lp/site-web-intelligent",
      "index": 5,
      "label": "Trois PME, trois résultats concrets.",
      "background": "paper-2"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/lp/systeme-acquisition",
      "index": 7,
      "label": "Deux PME : la demande captée dans le CRM, la visibilité gagnée sur Google",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-ia-marketing.json",
      "slug": "systeme-ia-marketing",
      "route": "/lp/systeme-ia-marketing",
      "index": 8,
      "label": "Deux projets : le routage des demandes et la production de contenu passés en système",
      "background": "ink"
    },
    {
      "collection": "lp",
      "file": "lp/visibilite-google-ia.json",
      "slug": "visibilite-google-ia",
      "route": "/lp/visibilite-google-ia",
      "index": 8,
      "label": "Deux projets : le SEO local d'un média, la couche GEO d'un site d'entreprise",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-qualification-leads.json",
      "slug": "agent-qualification-leads",
      "route": "/services/agent-qualification-leads",
      "index": 7,
      "label": "Deux projets voisins : le routage des demandes, et l'agent sous validation",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-support-client.json",
      "slug": "agent-support-client",
      "route": "/services/agent-support-client",
      "index": 4,
      "label": "Un cas en cours, sans chiffre publié, et le projet interne qui pose les garde-fous",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-traitement-documents.json",
      "slug": "agent-traitement-documents",
      "route": "/services/agent-traitement-documents",
      "index": 7,
      "label": "Deux projets voisins : un agent qui prépare, une personne qui valide",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 13,
      "label": "Trois réalisations avec des agents",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/applications-internes.json",
      "slug": "applications-internes",
      "route": "/services/applications-internes",
      "index": 4,
      "label": "Deux livraisons sur mesure déjà publiées",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/audit-seo-technique.json",
      "slug": "audit-seo-technique",
      "route": "/services/audit-seo-technique",
      "index": 9,
      "label": "Un projet où la vitesse a compté",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/automatisation-make.json",
      "slug": "automatisation-make",
      "route": "/services/automatisation-make",
      "index": 4,
      "label": "Le cas publié le plus proche : un abonnement qui tourne sans intervention",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/automatisation-reseaux-sociaux.json",
      "slug": "automatisation-reseaux-sociaux",
      "route": "/services/automatisation-reseaux-sociaux",
      "index": 8,
      "label": "Un chantier où le contenu devient des posts publiés avec l'IA",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/automatisations.json",
      "slug": "automatisations",
      "route": "/services/automatisations",
      "index": 9,
      "label": "Deux projets où la saisie manuelle a disparu",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/back-office-sur-mesure.json",
      "slug": "back-office-sur-mesure",
      "route": "/services/back-office-sur-mesure",
      "index": 8,
      "label": "Waimia OS, l'outil interne que nous construisons pour nous",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/base-de-connaissance-ia.json",
      "slug": "base-de-connaissance-ia",
      "route": "/services/base-de-connaissance-ia",
      "index": 11,
      "label": "Deux réalisations avec une base de connaissance",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting/centralisation-donnees.json",
      "slug": "centralisation-donnees",
      "route": "/services/centralisation-donnees",
      "index": 9,
      "label": "Un connecteur en production : du formulaire au CRM, sans ressaisie",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing.json",
      "slug": "crm-scoring-routing",
      "route": "/services/crm-scoring-routing",
      "index": 7,
      "label": "Deux projets : demandes routées sans ressaisie, abonnements gérés automatiquement",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/developpement-sur-mesure.json",
      "slug": "developpement-sur-mesure",
      "route": "/services/developpement-sur-mesure",
      "index": 5,
      "label": "Trois réalisations sur mesure",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/erp-crm-sur-mesure.json",
      "slug": "erp-crm-sur-mesure",
      "route": "/services/erp-crm-sur-mesure",
      "index": 5,
      "label": "Ce que nous avons construit autour des données métier",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/ia-marketing.json",
      "slug": "ia-marketing",
      "route": "/services/ia-marketing",
      "index": 5,
      "label": "Deux réalisations : le site branché au CRM, et l'agent qui prépare",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 12,
      "label": "Trois réalisations autour de Claude et de MCP",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/lovable.json",
      "slug": "lovable",
      "route": "/services/lovable",
      "index": 8,
      "label": "Un serveur MCP réalisé sur Lovable, dans l'espace de notre client",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/mvp-saas.json",
      "slug": "mvp-saas",
      "route": "/services/mvp-saas",
      "index": 8,
      "label": "Un abonnement payant, des prototypes, un produit en construction",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/redaction-seo-contenu.json",
      "slug": "redaction-seo-contenu",
      "route": "/services/redaction-seo-contenu",
      "index": 8,
      "label": "Deux sites où le contenu fait le travail",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/referencement-ia.json",
      "slug": "referencement-ia",
      "route": "/services/referencement-ia",
      "index": 10,
      "label": "Deux sites livrés avec une couche GEO",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu.json",
      "slug": "seo-geo-contenu",
      "route": "/services/seo-geo-contenu",
      "index": 4,
      "label": "Le cas publié le plus proche : un artisan passé de la page 6 à la page 1 de Google en référencement local",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/seo-local.json",
      "slug": "seo-local",
      "route": "/services/seo-local",
      "index": 9,
      "label": "Deux projets où la proximité a compté",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/shopify.json",
      "slug": "shopify",
      "route": "/services/shopify",
      "index": 9,
      "label": "Notre référence e-commerce, sous WooCommerce : la migration de Balzeo",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia.json",
      "slug": "site-web-ia",
      "route": "/services/site-web-ia",
      "index": 7,
      "label": "Trois projets de ce volet",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/sur-mesure.json",
      "slug": "sur-mesure-headless",
      "route": "/services/sur-mesure-headless",
      "index": 8,
      "label": "Un site Astro livré, et un retour du headless vers WordPress",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/services/systeme-acquisition",
      "index": 4,
      "label": "Des missions réelles, documentées",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/systeme-commercial.json",
      "slug": "systeme-commercial",
      "route": "/services/systeme-commercial",
      "index": 7,
      "label": "Des missions réelles, documentées",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/systemes-operationnels-ia.json",
      "slug": "systemes-operationnels-ia",
      "route": "/services/systemes-operationnels-ia",
      "index": 6,
      "label": "Des missions réelles, documentées",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/wordpress.json",
      "slug": "wordpress",
      "route": "/services/wordpress",
      "index": 10,
      "label": "Deux sites WordPress livrés : une boutique migrée, un média payant",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/claude.json",
      "slug": "claude",
      "route": "src/content/formations/claude.json",
      "index": 5,
      "label": "Des skills pour agent Claude déjà livrés : deux cas publiés",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing/integration-crm.json",
      "slug": "integration-crm",
      "route": "src/content/services/crm-scoring-routing/integration-crm.json",
      "index": 11,
      "label": "Résultats sur le terrain",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels/landing-page-google-ads.json",
      "slug": "landing-page-google-ads",
      "route": "src/content/services/landing-pages-tunnels/landing-page-google-ads.json",
      "index": 9,
      "label": "Trafic mieux converti sur le terrain",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/maintenance-growth.json",
      "slug": "maintenance-growth",
      "route": "src/content/services/maintenance-growth.json",
      "index": 10,
      "label": "Tenus sur le terrain",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/publicite-en-ligne.json",
      "slug": "publicite-en-ligne",
      "route": "src/content/services/publicite-en-ligne.json",
      "index": 9,
      "label": "Du trafic mieux transformé sur le terrain",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi/relance-devis.json",
      "slug": "relance-devis",
      "route": "src/content/services/sequences-de-suivi/relance-devis.json",
      "index": 11,
      "label": "Résultats sur le terrain",
      "background": "ink"
    }
  ],
  "case-split": [
    {
      "collection": "services",
      "file": "services/automatisations/automatisation-n8n.json",
      "slug": "automatisation-n8n",
      "route": "/services/automatisation-n8n",
      "index": 4,
      "label": "Ce que l'Insee observe sur l'IA dans les entreprises françaises",
      "background": "paper-2"
    }
  ],
  "code-showcase": [
    {
      "collection": "guides",
      "file": "guides/claude-api.json",
      "slug": "claude-api",
      "route": "/ressources/guides/claude-api",
      "index": 5,
      "label": "Le premier appel à l'API Claude, en curl",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 7,
      "label": "Exemple de SKILL.md : un en-tête de deux champs, puis une procédure en texte",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/prompt-engineering-pme.json",
      "slug": "prompt-engineering-pme",
      "route": "/ressources/guides/prompt-engineering-pme",
      "index": 6,
      "label": "Un gabarit de consigne en cinq blocs, à adapter à chaque tâche",
      "background": "paper-2"
    }
  ],
  "commitments-grid": [
    {
      "collection": "lp",
      "file": "lp/implementation-ia.json",
      "slug": "implementation-ia",
      "route": "/lp/implementation-ia",
      "index": 9,
      "label": "Ce que vous gardez, quoi qu'il arrive",
      "background": "paper-2"
    },
    {
      "collection": "lp",
      "file": "lp/logiciel-metier.json",
      "slug": "logiciel-metier",
      "route": "/lp/logiciel-metier",
      "index": 9,
      "label": "Ce que vous gardez, quoi qu'il arrive",
      "background": "paper-2"
    }
  ],
  "comparison-duo": [
    {
      "collection": "audits",
      "file": "audits/audit-site-web-intelligent.json",
      "slug": "audit-site-web-intelligent",
      "route": "/audit-site-web-intelligent",
      "index": 5,
      "label": "Le score automatique contre l'échange",
      "background": "ink"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/centraliser-donnees.json",
      "slug": "centraliser-donnees",
      "route": "/cas-usages/centraliser-donnees",
      "index": 2,
      "label": "Exemple : le comité de direction mensuel d'une PME",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/generer-plus-de-leads.json",
      "slug": "generer-plus-de-leads",
      "route": "/cas-usages/generer-plus-de-leads",
      "index": 2,
      "label": "Exemple : les demandes d'une PME de services aux entreprises",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-reporting.json",
      "slug": "reduire-reporting",
      "route": "/cas-usages/reduire-reporting",
      "index": 4,
      "label": "Du copier-coller au reporting prêt",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-temps-cms.json",
      "slug": "reduire-temps-cms",
      "route": "/cas-usages/reduire-temps-cms",
      "index": 4,
      "label": "Du chantier WordPress à l'édition autonome",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/standardiser-processus.json",
      "slug": "standardiser-processus",
      "route": "/cas-usages/standardiser-processus",
      "index": 2,
      "label": "Exemple : l'ouverture d'un dossier client dans un cabinet",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/lp/site-web-intelligent",
      "index": 2,
      "label": "Une vitrine regarde vos prospects partir. Un système les retient.",
      "background": "ink"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/lp/systeme-acquisition",
      "index": 3,
      "label": "Pourquoi un système instrumenté change l'équation",
      "background": "paper-2"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-ia-marketing.json",
      "slug": "systeme-ia-marketing",
      "route": "/lp/systeme-ia-marketing",
      "index": 3,
      "label": "Un chatbot de plus récite. Un système exécute et rend compte.",
      "background": "paper-2"
    },
    {
      "collection": "lp",
      "file": "lp/visibilite-google-ia.json",
      "slug": "visibilite-google-ia",
      "route": "/lp/visibilite-google-ia",
      "index": 3,
      "label": "Invisible aux moteurs. Ou trouvable et cité.",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/site-web-intelligent-vs-wordpress.json",
      "slug": "site-web-intelligent-vs-wordpress",
      "route": "/ressources/comparatifs/site-web-intelligent-vs-wordpress",
      "index": 4,
      "label": "La même PME, deux trajectoires",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 6,
      "label": "La même demande de SAV, traitée par une automatisation puis par un agent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 16,
      "label": "Exemple : le SAV d'un distributeur B2B",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 11,
      "label": "Claude Code ou un IDE assisté comme Cursor : pas le même métier",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 18,
      "label": "Quand acheter et configurer Claude seul, quand se faire accompagner",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 8,
      "label": "Deux consignes avant et après relecture",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 11,
      "label": "Ce qui passe par Claude, ce qui reste dehors",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 16,
      "label": "Quand le faire vous-même, quand le faire faire",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/combien-coute-un-agent-ia-pme.json",
      "slug": "combien-coute-un-agent-ia-pme",
      "route": "/ressources/guides/combien-coute-un-agent-ia-pme",
      "index": 11,
      "label": "Quand vous n'avez pas besoin de Waimia",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/devis-automatise.json",
      "slug": "devis-automatise",
      "route": "/ressources/guides/devis-automatise",
      "index": 6,
      "label": "Exemple type : une entreprise de services qui envoie trente devis par mois",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 9,
      "label": "n8n Cloud ou auto-hébergé : ce que vous payez en argent, ce que vous payez en temps",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 11,
      "label": "Balzeo : une boutique migrée en huit semaines, sans perdre ses URL",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-qualification-leads.json",
      "slug": "agent-qualification-leads",
      "route": "/services/agent-qualification-leads",
      "index": 4,
      "label": "Exemple : les demandes du site d'une PME de services",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-traitement-documents.json",
      "slug": "agent-traitement-documents",
      "route": "/services/agent-traitement-documents",
      "index": 4,
      "label": "Exemple : les factures fournisseurs d'une PME de services",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 10,
      "label": "Exemple : la boîte contact@ d'une PME de services",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source.json",
      "slug": "agents-ia-open-source",
      "route": "/services/agents-ia-open-source",
      "index": 4,
      "label": "Le même moteur ouvert, installé tel quel ou déployé par Waimia",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/audit-seo-technique.json",
      "slug": "audit-seo-technique",
      "route": "/services/audit-seo-technique",
      "index": 7,
      "label": "Un audit se juge à ce qu'on en corrige",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisations.json",
      "slug": "automatisations",
      "route": "/services/automatisations",
      "index": 6,
      "label": "Exemple : la demande de devis reçue par formulaire",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting/centralisation-donnees.json",
      "slug": "centralisation-donnees",
      "route": "/services/centralisation-donnees",
      "index": 6,
      "label": "Exemple type : une PME avec cinq outils",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/charte-graphique-brand-book.json",
      "slug": "charte-graphique-brand-book",
      "route": "/services/charte-graphique-brand-book",
      "index": 3,
      "label": "Exemple type : une charte qui sert, ou qui dort",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 7,
      "label": "Exemple type : une PME de négoce de 60 personnes",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing.json",
      "slug": "crm-scoring-routing",
      "route": "/services/crm-scoring-routing",
      "index": 4,
      "label": "Exemple type : les demandes entrantes d'une PME industrielle",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting.json",
      "slug": "donnees-reporting",
      "route": "/services/donnees-reporting",
      "index": 6,
      "label": "Exemple type : le reporting mensuel d'une PME de services",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/identite-de-marque.json",
      "slug": "identite-de-marque",
      "route": "/services/identite-de-marque",
      "index": 4,
      "label": "Exemple type : un cabinet de trois personnes",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-chatgpt-openai.json",
      "slug": "integration-chatgpt-openai",
      "route": "/services/integration-chatgpt-openai",
      "index": 6,
      "label": "Exemple type : une équipe commerciale qui utilise ChatGPT chacune de son côté",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 8,
      "label": "Exemple : un bureau d'études de 40 personnes",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-hermes-agent.json",
      "slug": "integration-hermes-agent",
      "route": "/services/integration-hermes-agent",
      "index": 4,
      "label": "Hermes Agent installé par défaut, ou déployé avec méthode",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-mistral-ai.json",
      "slug": "integration-mistral-ai",
      "route": "/services/integration-mistral-ai",
      "index": 6,
      "label": "Exemple type : un cabinet qui traite des dossiers confidentiels",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-openclaw.json",
      "slug": "integration-openclaw",
      "route": "/services/integration-openclaw",
      "index": 4,
      "label": "OpenClaw installé par défaut, ou déployé avec méthode",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels.json",
      "slug": "landing-pages-tunnels",
      "route": "/services/landing-pages-tunnels",
      "index": 4,
      "label": "Exemple type : la page d'offre d'un organisme de formation",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/lovable.json",
      "slug": "lovable",
      "route": "/services/lovable",
      "index": 5,
      "label": "Exemple type : un outil de suivi de chantiers",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/naming-et-positionnement.json",
      "slug": "naming-et-positionnement",
      "route": "/services/naming-et-positionnement",
      "index": 4,
      "label": "Exemple type : nommer une nouvelle offre",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/portail-client.json",
      "slug": "portail-client",
      "route": "/services/portail-client",
      "index": 4,
      "label": "Ce que change un portail pour vos clients",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee.json",
      "slug": "prospection-automatisee",
      "route": "/services/prospection-automatisee",
      "index": 4,
      "label": "Exemple type : un éditeur de logiciel B2B sans équipe de prospection",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/prospection-linkedin.json",
      "slug": "prospection-linkedin",
      "route": "/services/prospection-linkedin",
      "index": 6,
      "label": "Un robot d'envoi ou une file de tâches validée",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/redaction-seo-contenu.json",
      "slug": "redaction-seo-contenu",
      "route": "/services/redaction-seo-contenu",
      "index": 5,
      "label": "Un texte pour la requête, ou un texte pour remplir",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/referencement-ia.json",
      "slug": "referencement-ia",
      "route": "/services/referencement-ia",
      "index": 5,
      "label": "Une page écrite pour être lue, une page écrite pour être citée",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/branding/refonte-de-marque.json",
      "slug": "refonte-de-marque",
      "route": "/services/refonte-de-marque",
      "index": 4,
      "label": "Exemple : un nom, un domaine et un site changés le même jour",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/seo-local.json",
      "slug": "seo-local",
      "route": "/services/seo-local",
      "index": 5,
      "label": "Du pack local au devis",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/shopify.json",
      "slug": "shopify",
      "route": "/services/shopify",
      "index": 5,
      "label": "Exemple : une boutique de produits d'entretien",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia.json",
      "slug": "site-web-ia",
      "route": "/services/site-web-ia",
      "index": 4,
      "label": "Exemple : le site d'un cabinet de conseil",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/social-selling-ia.json",
      "slug": "social-selling-ia",
      "route": "/services/social-selling-ia",
      "index": 6,
      "label": "Exemple type : un éditeur de logiciel B2B de petite taille",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/sur-mesure.json",
      "slug": "sur-mesure-headless",
      "route": "/services/sur-mesure-headless",
      "index": 5,
      "label": "Exemple : le site d'une société de conseil industriel",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/systeme-commercial.json",
      "slug": "systeme-commercial",
      "route": "/services/systeme-commercial",
      "index": 3,
      "label": "Externaliser à une agence de SDR, ou installer un système",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/template-service-ref.json",
      "slug": "template-service-ref",
      "route": "/services/template-service-ref",
      "index": 10,
      "label": "Le pipeline avant et avec le système",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/webflow.json",
      "slug": "webflow",
      "route": "/services/webflow",
      "index": 5,
      "label": "Exemple : le site d'un cabinet d'architectes",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/wordpress.json",
      "slug": "wordpress",
      "route": "/services/wordpress",
      "index": 5,
      "label": "Exemple : le site d'un cabinet comptable",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing/integration-crm.json",
      "slug": "integration-crm",
      "route": "src/content/services/crm-scoring-routing/integration-crm.json",
      "index": 4,
      "label": "Pourquoi un CRM branché change l'équation",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels/landing-page-google-ads.json",
      "slug": "landing-page-google-ads",
      "route": "src/content/services/landing-pages-tunnels/landing-page-google-ads.json",
      "index": 4,
      "label": "Pourquoi une landing dédiée change l'équation",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/maintenance-growth.json",
      "slug": "maintenance-growth",
      "route": "src/content/services/maintenance-growth.json",
      "index": 4,
      "label": "Pourquoi un site entretenu change l'équation",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/publicite-en-ligne.json",
      "slug": "publicite-en-ligne",
      "route": "src/content/services/publicite-en-ligne.json",
      "index": 4,
      "label": "Pourquoi un dispositif instrumenté change l'équation",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi/relance-devis.json",
      "slug": "relance-devis",
      "route": "src/content/services/sequences-de-suivi/relance-devis.json",
      "index": 4,
      "label": "Pourquoi une relance instrumentée change l'équation",
      "background": "paper-2"
    }
  ],
  "comparison-table": [
    {
      "collection": "lp",
      "file": "lp/logiciel-metier.json",
      "slug": "logiciel-metier",
      "route": "/lp/logiciel-metier",
      "index": 7,
      "label": "Acheter un outil ou faire construire le vôtre",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-codex-vs-vibe.json",
      "slug": "claude-code-vs-codex-vs-vibe",
      "route": "/ressources/comparatifs/claude-code-vs-codex-vs-vibe",
      "index": 2,
      "label": "Claude Code, Codex et Mistral Vibe : 12 critères",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-cursor.json",
      "slug": "claude-code-vs-cursor",
      "route": "/ressources/comparatifs/claude-code-vs-cursor",
      "index": 2,
      "label": "Claude Code face à Cursor, capacité par capacité (6 octobre 2026)",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 2,
      "label": "Claude Duet vs ChatGPT dots : 15 critères, avec la source de chaque ligne",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 3,
      "label": "Claude vs ChatGPT : prix, données, outils",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 2,
      "label": "Hermes Agent vs OpenClaw, critère par critère",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/site-web-intelligent-vs-wordpress.json",
      "slug": "site-web-intelligent-vs-wordpress",
      "route": "/ressources/comparatifs/site-web-intelligent-vs-wordpress",
      "index": 2,
      "label": "Le face-à-face, critère par critère",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding.json",
      "slug": "branding",
      "route": "/services/branding",
      "index": 4,
      "label": "Ce que contient chaque offre",
      "background": "paper"
    }
  ],
  "cost-already-paid": [
    {
      "collection": "lp",
      "file": "lp/implementation-ia.json",
      "slug": "implementation-ia",
      "route": "/lp/implementation-ia",
      "index": 2,
      "label": "L'implémentation de l'IA vous paraît floue et chère ? Additionnez d'abord ce que vous payez déjà.",
      "background": "ink"
    },
    {
      "collection": "lp",
      "file": "lp/logiciel-metier.json",
      "slug": "logiciel-metier",
      "route": "/lp/logiciel-metier",
      "index": 2,
      "label": "Un logiciel métier sur mesure vous paraît cher ? Additionnez d'abord ce que vous louez.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-support-client.json",
      "slug": "agent-support-client",
      "route": "/services/agent-support-client",
      "index": 7,
      "label": "Ce que vous coûtent les mêmes questions, année après année",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/applications-internes.json",
      "slug": "applications-internes",
      "route": "/services/applications-internes",
      "index": 7,
      "label": "Un logiciel sur mesure vous paraît cher ? Additionnez d'abord ce que vous louez.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/automatisations.json",
      "slug": "automatisations",
      "route": "/services/automatisations",
      "index": 11,
      "label": "Ce que vous coûte la ressaisie, chaque année",
      "background": "ink"
    }
  ],
  "cta-final": [
    {
      "collection": "cas-usages",
      "file": "cas-usages/centraliser-donnees.json",
      "slug": "centraliser-donnees",
      "route": "/cas-usages/centraliser-donnees",
      "index": 4,
      "label": "Combien d'heures votre rapport mensuel avale-t-il ?",
      "background": "ink"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/finance-comptabilite.json",
      "slug": "finance-comptabilite",
      "route": "/cas-usages/finance-comptabilite",
      "index": 11,
      "label": "Quelle tâche comptable vous coûte le plus d’heures ?",
      "background": "ink"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/generer-plus-de-leads.json",
      "slug": "generer-plus-de-leads",
      "route": "/cas-usages/generer-plus-de-leads",
      "index": 4,
      "label": "Combien de devis dorment sans relance ?",
      "background": "ink"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/rh.json",
      "slug": "rh",
      "route": "/cas-usages/rh",
      "index": 13,
      "label": "Quelle tâche RH répétez-vous le plus souvent ?",
      "background": "ink"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/standardiser-processus.json",
      "slug": "standardiser-processus",
      "route": "/cas-usages/standardiser-processus",
      "index": 4,
      "label": "Classez vos tâches avant de choisir le premier cas",
      "background": "ink"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/support-sav.json",
      "slug": "support-sav",
      "route": "/cas-usages/support-sav",
      "index": 10,
      "label": "Classez vos tâches avant de choisir le premier cas",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/dijon.json",
      "slug": "dijon",
      "route": "/implantations/dijon",
      "index": 4,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/lille.json",
      "slug": "lille",
      "route": "/implantations/lille",
      "index": 4,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/lyon.json",
      "slug": "lyon",
      "route": "/implantations/lyon",
      "index": 4,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/marseille.json",
      "slug": "marseille",
      "route": "/implantations/marseille",
      "index": 4,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/montpellier.json",
      "slug": "montpellier",
      "route": "/implantations/montpellier",
      "index": 5,
      "label": "Quel niveau votre entreprise a-t-elle atteint avec l'IA ?",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/nantes.json",
      "slug": "nantes",
      "route": "/implantations/nantes",
      "index": 4,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/paris.json",
      "slug": "paris",
      "route": "/implantations/paris",
      "index": 4,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/strasbourg.json",
      "slug": "strasbourg",
      "route": "/implantations/strasbourg",
      "index": 4,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/toulouse.json",
      "slug": "toulouse",
      "route": "/implantations/toulouse",
      "index": 4,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/crm-sur-mesure-vs-crm-du-marche.json",
      "slug": "crm-sur-mesure-vs-crm-du-marche",
      "route": "/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche",
      "index": 9,
      "label": "Chiffrez le gain avant de vous engager",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make.json",
      "slug": "n8n-vs-make",
      "route": "/ressources/comparatifs/n8n-vs-make",
      "index": 6,
      "label": "Avant le premier cas : classez vos tâches",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make-vs-zapier.json",
      "slug": "n8n-vs-make-vs-zapier",
      "route": "/ressources/comparatifs/n8n-vs-make-vs-zapier",
      "index": 8,
      "label": "Classez vos tâches avant de choisir l'outil",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/accompagnement-ia-pme.json",
      "slug": "accompagnement-ia-pme",
      "route": "/ressources/guides/accompagnement-ia-pme",
      "index": 11,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 5,
      "label": "Classez vos tâches avant de choisir le premier cas",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 19,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 16,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 20,
      "label": "Faites passer vos factures par l'audit avant de choisir un outil",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 17,
      "label": "Faites relire votre brouillon de cahier des charges avant les devis",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/cout-projet-ia-pme.json",
      "slug": "cout-projet-ia-pme",
      "route": "/ressources/guides/cout-projet-ia-pme",
      "index": 13,
      "label": "Chiffrez le gain avant de vous engager",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/devis-automatise.json",
      "slug": "devis-automatise",
      "route": "/ressources/guides/devis-automatise",
      "index": 8,
      "label": "Classez vos tâches avant de choisir le premier cas",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/financement-formation-ia-opco.json",
      "slug": "financement-formation-ia-opco",
      "route": "/ressources/guides/financement-formation-ia-opco",
      "index": 5,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/llm-rag-dirigeant.json",
      "slug": "llm-rag-dirigeant",
      "route": "/ressources/guides/llm-rag-dirigeant",
      "index": 8,
      "label": "Voir si votre cas justifie une base de connaissance",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-auto-heberge-rgpd.json",
      "slug": "n8n-auto-heberge-rgpd",
      "route": "/ressources/guides/n8n-auto-heberge-rgpd",
      "index": 9,
      "label": "Classez vos tâches avant de choisir le premier cas",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 6,
      "label": "Chiffrez le gain avant de vous engager",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/roi-automatisation.json",
      "slug": "roi-automatisation",
      "route": "/ressources/guides/roi-automatisation",
      "index": 4,
      "label": "Chiffrez le gain avant de vous engager",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/rpa-ou-agent-ia.json",
      "slug": "rpa-ou-agent-ia",
      "route": "/ressources/guides/rpa-ou-agent-ia",
      "index": 9,
      "label": "Classez vos tâches avant de choisir l'outil",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/taches-a-automatiser-pme.json",
      "slug": "taches-a-automatiser-pme",
      "route": "/ressources/guides/taches-a-automatiser-pme",
      "index": 4,
      "label": "Classez vos tâches avant de choisir le premier cas",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 14,
      "label": "Classez vos tâches avant de choisir le premier cas",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-qualification-leads.json",
      "slug": "agent-qualification-leads",
      "route": "/services/agent-qualification-leads",
      "index": 10,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-support-client.json",
      "slug": "agent-support-client",
      "route": "/services/agent-support-client",
      "index": 10,
      "label": "Combien de demandes identiques recevez-vous chaque semaine ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-traitement-documents.json",
      "slug": "agent-traitement-documents",
      "route": "/services/agent-traitement-documents",
      "index": 10,
      "label": "Où en est votre entreprise avec l'intelligence artificielle ?",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 16,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source.json",
      "slug": "agents-ia-open-source",
      "route": "/services/agents-ia-open-source",
      "index": 12,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisation-make.json",
      "slug": "automatisation-make",
      "route": "/services/automatisation-make",
      "index": 10,
      "label": "Commencez par la tâche qui vous coûte le plus d'heures.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/automatisations/automatisation-n8n.json",
      "slug": "automatisation-n8n",
      "route": "/services/automatisation-n8n",
      "index": 10,
      "label": "Un premier workflow n8n testé en quelques semaines, sur votre serveur.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/automatisation-reseaux-sociaux.json",
      "slug": "automatisation-reseaux-sociaux",
      "route": "/services/automatisation-reseaux-sociaux",
      "index": 12,
      "label": "Classez vos tâches avant de choisir le premier cas",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisations.json",
      "slug": "automatisations",
      "route": "/services/automatisations",
      "index": 14,
      "label": "Classez vos tâches avant de choisir le premier cas",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/base-de-connaissance-ia.json",
      "slug": "base-de-connaissance-ia",
      "route": "/services/base-de-connaissance-ia",
      "index": 12,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting/centralisation-donnees.json",
      "slug": "centralisation-donnees",
      "route": "/services/centralisation-donnees",
      "index": 12,
      "label": "Chiffrez le gain avant de vous engager",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/cold-email-b2b.json",
      "slug": "cold-email-b2b",
      "route": "/services/cold-email-b2b",
      "index": 12,
      "label": "Chiffrez le gain avant de vous engager",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing.json",
      "slug": "crm-scoring-routing",
      "route": "/services/crm-scoring-routing",
      "index": 10,
      "label": "Chiffrez le gain avant de vous engager",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting.json",
      "slug": "donnees-reporting",
      "route": "/services/donnees-reporting",
      "index": 11,
      "label": "Chiffrez le gain avant de vous engager",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-hermes-agent.json",
      "slug": "integration-hermes-agent",
      "route": "/services/integration-hermes-agent",
      "index": 11,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-openclaw.json",
      "slug": "integration-openclaw",
      "route": "/services/integration-openclaw",
      "index": 11,
      "label": "Avant de brancher un agent sur vos messageries, écrivez les règles",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee.json",
      "slug": "prospection-automatisee",
      "route": "/services/prospection-automatisee",
      "index": 9,
      "label": "Classez vos tâches avant de choisir le premier cas",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/prospection-linkedin.json",
      "slug": "prospection-linkedin",
      "route": "/services/prospection-linkedin",
      "index": 12,
      "label": "Chiffrez le gain avant de vous engager",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu.json",
      "slug": "seo-geo-contenu",
      "route": "/services/seo-geo-contenu",
      "index": 10,
      "label": "Vos pages répondent-elles aux questions de vos clients ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi.json",
      "slug": "sequences-de-suivi",
      "route": "/services/sequences-de-suivi",
      "index": 11,
      "label": "Classez vos tâches avant de choisir le premier cas",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/social-selling-ia.json",
      "slug": "social-selling-ia",
      "route": "/services/social-selling-ia",
      "index": 12,
      "label": "Chiffrez le gain avant de vous engager",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/services/systeme-acquisition",
      "index": 7,
      "label": "Chiffrez le gain avant de vous engager",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/systeme-commercial.json",
      "slug": "systeme-commercial",
      "route": "/services/systeme-commercial",
      "index": 10,
      "label": "Chiffrez le gain avant de vous engager",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/systemes-operationnels-ia.json",
      "slug": "systemes-operationnels-ia",
      "route": "/services/systemes-operationnels-ia",
      "index": 9,
      "label": "Classez vos tâches avant de choisir le premier cas",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/agents-ia.json",
      "slug": "agents-ia",
      "route": "src/content/formations/agents-ia.json",
      "index": 9,
      "label": "Quel cas confier à un agent ?",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/automatisation.json",
      "slug": "automatisation",
      "route": "src/content/formations/automatisation.json",
      "index": 10,
      "label": "Classez vos tâches avant de choisir le premier cas",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/chatgpt.json",
      "slug": "chatgpt",
      "route": "src/content/formations/chatgpt.json",
      "index": 12,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/claude-code.json",
      "slug": "claude-code",
      "route": "src/content/formations/claude-code.json",
      "index": 8,
      "label": "Où en est votre entreprise avec l'IA ?",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/claude.json",
      "slug": "claude",
      "route": "src/content/formations/claude.json",
      "index": 10,
      "label": "Le programme se monte sur vos tâches.",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/ia-entreprise.json",
      "slug": "ia-entreprise",
      "route": "src/content/formations/ia-entreprise.json",
      "index": 9,
      "label": "Commencez par la liste des tâches",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/ia-hotellerie-restauration.json",
      "slug": "ia-hotellerie-restauration",
      "route": "src/content/formations/ia-hotellerie-restauration.json",
      "index": 8,
      "label": "Classez vos tâches avant de choisir",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/make.json",
      "slug": "make",
      "route": "src/content/formations/make.json",
      "index": 9,
      "label": "Classez vos tâches avant de choisir le premier cas",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/n8n.json",
      "slug": "n8n",
      "route": "src/content/formations/n8n.json",
      "index": 9,
      "label": "Classez vos tâches avant de choisir le premier cas",
      "background": "ink"
    }
  ],
  "cta-form-inline": [
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-platform-vs-openai-platform.json",
      "slug": "claude-platform-vs-openai-platform",
      "route": "/ressources/comparatifs/claude-platform-vs-openai-platform",
      "index": 9,
      "label": "Abonnement, API, Bedrock ou Vertex : recevez le guide d'achat Claude (PDF, 14 pages)",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 13,
      "label": "Vous penchez pour Claude ? Recevez le guide d'achat pour PME (PDF, 14 pages)",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 13,
      "label": "Fixez vos règles d'usage de l'IA avant qu'un prestataire touche vos données",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/combien-coute-un-agent-ia-pme.json",
      "slug": "combien-coute-un-agent-ia-pme",
      "route": "/ressources/guides/combien-coute-un-agent-ia-pme",
      "index": 10,
      "label": "Recevez le guide d'achat Claude pour PME",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 10,
      "label": "Recevez le kit conformité et administration de Claude (PDF, 11 pages)",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 7,
      "label": "Recevez le guide d'achat de Claude (PDF, 14 pages)",
      "background": "paper-2"
    }
  ],
  "cta-inline": [
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 15,
      "label": "#15",
      "background": "paper-2"
    }
  ],
  "data-table": [
    {
      "collection": "comparatifs",
      "file": "comparatifs/meilleurs-crm-pme.json",
      "slug": "meilleurs-crm-pme",
      "route": "/ressources/comparatifs/meilleurs-crm-pme",
      "index": 5,
      "label": "Ce que coûte chaque offre, par siège et par mois",
      "background": "paper-2"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/diagnostics/claude-pme",
      "index": 3,
      "label": "Les cinq niveaux de préparation, ligne par ligne",
      "background": "paper-3"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/referent-ia.json",
      "slug": "referent-ia",
      "route": "/ressources/diagnostics/referent-ia",
      "index": 3,
      "label": "Cinq signaux qu'un référent devient nécessaire",
      "background": "paper-3"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/ressources/diagnostics/site-web-intelligent",
      "index": 3,
      "label": "Vitrine subie ou site qui qualifie",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/branding.json",
      "slug": "branding",
      "route": "/services/branding",
      "index": 5,
      "label": "Quelle offre pour quelle situation",
      "background": "paper-2"
    }
  ],
  "decision-list": [
    {
      "collection": "demonstrations",
      "file": "demonstrations/avant-apres.json",
      "slug": "avant-apres",
      "route": "/demonstrations/avant-apres",
      "index": 4,
      "label": "Six signaux qui trahissent un site figé",
      "background": "paper"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/demonstrations/site-web-intelligent",
      "index": 4,
      "label": "Six questions pour le savoir",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/montpellier.json",
      "slug": "montpellier",
      "route": "/implantations/montpellier",
      "index": 3,
      "label": "Trois situations, trois premiers pas",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-codex-vs-vibe.json",
      "slug": "claude-code-vs-codex-vs-vibe",
      "route": "/ressources/comparatifs/claude-code-vs-codex-vs-vibe",
      "index": 6,
      "label": "Le bon agent selon votre situation",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-cursor.json",
      "slug": "claude-code-vs-cursor",
      "route": "/ressources/comparatifs/claude-code-vs-cursor",
      "index": 4,
      "label": "Le bon outil selon votre situation",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 13,
      "label": "Choisir selon votre situation",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-platform-vs-openai-platform.json",
      "slug": "claude-platform-vs-openai-platform",
      "route": "/ressources/comparatifs/claude-platform-vs-openai-platform",
      "index": 8,
      "label": "Mon verdict : dans quels cas chacune convient",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 14,
      "label": "Choisir selon votre situation",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/crm-sur-mesure-vs-crm-du-marche.json",
      "slug": "crm-sur-mesure-vs-crm-du-marche",
      "route": "/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche",
      "index": 5,
      "label": "Mon verdict, situation par situation",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/formateur-ia-organisme-freelance-agence.json",
      "slug": "formateur-ia-organisme-freelance-agence",
      "route": "/ressources/comparatifs/formateur-ia-organisme-freelance-agence",
      "index": 7,
      "label": "Six questions à écrire dans votre demande de devis",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 10,
      "label": "Choisir selon votre situation",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/logiciel-gestion-chantier-btp.json",
      "slug": "logiciel-gestion-chantier-btp",
      "route": "/ressources/comparatifs/logiciel-gestion-chantier-btp",
      "index": 2,
      "label": "Mon verdict, profil par profil",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/meilleurs-crm-pme.json",
      "slug": "meilleurs-crm-pme",
      "route": "/ressources/comparatifs/meilleurs-crm-pme",
      "index": 2,
      "label": "Mon verdict, profil de PME par profil",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make.json",
      "slug": "n8n-vs-make",
      "route": "/ressources/comparatifs/n8n-vs-make",
      "index": 4,
      "label": "Mon verdict, cas par cas",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make-vs-zapier.json",
      "slug": "n8n-vs-make-vs-zapier",
      "route": "/ressources/comparatifs/n8n-vs-make-vs-zapier",
      "index": 5,
      "label": "Mon verdict, situation par situation",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/site-web-intelligent-vs-wordpress.json",
      "slug": "site-web-intelligent-vs-wordpress",
      "route": "/ressources/comparatifs/site-web-intelligent-vs-wordpress",
      "index": 5,
      "label": "Le bon outil dépend de votre ambition",
      "background": "paper"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/diagnostics/claude-pme",
      "index": 6,
      "label": "Six questions pour jauger votre préparation",
      "background": "paper"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/referent-ia.json",
      "slug": "referent-ia",
      "route": "/ressources/diagnostics/referent-ia",
      "index": 6,
      "label": "Six questions pour trancher",
      "background": "paper"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/ressources/diagnostics/site-web-intelligent",
      "index": 5,
      "label": "Six questions pour situer votre site",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/accompagnement-ia-pme.json",
      "slug": "accompagnement-ia-pme",
      "route": "/ressources/guides/accompagnement-ia-pme",
      "index": 6,
      "label": "Six questions pour choisir la forme d'accompagnement",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 8,
      "label": "Cinq questions pour savoir si on vous vend un agent, un chatbot ou une automatisation",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 6,
      "label": "Quels garde-fous poser à un agent de service client ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ai-act-pme-calendrier.json",
      "slug": "ai-act-pme-calendrier",
      "route": "/ressources/guides/ai-act-pme-calendrier",
      "index": 8,
      "label": "Si vous déployez un système à haut risque : ce que l'article 26 demandera au 2 décembre 2027",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 8,
      "label": "Six questions à poser à chacune de vos cinq pages",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatbot-transparence-article-50.json",
      "slug": "chatbot-transparence-article-50",
      "route": "/ressources/guides/chatbot-transparence-article-50",
      "index": 10,
      "label": "Six vérifications pour vos chatbots et agents",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 16,
      "label": "Les cas où Waimia n'est pas le bon choix",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-finance-pme.json",
      "slug": "claude-finance-pme",
      "route": "/ressources/guides/claude-finance-pme",
      "index": 10,
      "label": "Qu'est-ce qu'une personne garde toujours dans la finance d'une PME ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 17,
      "label": "La règle de choix, cas par cas",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-gratuit.json",
      "slug": "claude-gratuit",
      "route": "/ressources/guides/claude-gratuit",
      "index": 8,
      "label": "Free, Pro ou Team : quelle offre choisir ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 12,
      "label": "Ce que je ne confie pas à Claude sans relecture",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/claude-managed-agents.json",
      "slug": "claude-managed-agents",
      "route": "/ressources/guides/claude-managed-agents",
      "index": 7,
      "label": "Quand ne pas choisir Managed Agents ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 3,
      "label": "Diagnostic Claude en PME ou TPE : six questions avant d'ouvrir un compte",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 25,
      "label": "Six cas où vous n'avez pas besoin de Waimia",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 17,
      "label": "Les cas où vous n'avez pas besoin de nous",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-projet-ia-pme.json",
      "slug": "cout-projet-ia-pme",
      "route": "/ressources/guides/cout-projet-ia-pme",
      "index": 12,
      "label": "Qu'est-ce qui fait monter ou baisser la facture ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/deepseek.json",
      "slug": "deepseek",
      "route": "/ressources/guides/deepseek",
      "index": 10,
      "label": "Quand DeepSeek, quand pas",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/devis-automatise.json",
      "slug": "devis-automatise",
      "route": "/ressources/guides/devis-automatise",
      "index": 3,
      "label": "Les quatre éléments à écrire avant d'ouvrir un outil",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/llm-rag-dirigeant.json",
      "slug": "llm-rag-dirigeant",
      "route": "/ressources/guides/llm-rag-dirigeant",
      "index": 11,
      "label": "Cinq questions à se poser avant de lancer un RAG",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mcp-claude.json",
      "slug": "mcp-claude",
      "route": "/ressources/guides/mcp-claude",
      "index": 6,
      "label": "Huit questions à poser avant de brancher un serveur MCP",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-auto-heberge-rgpd.json",
      "slug": "n8n-auto-heberge-rgpd",
      "route": "/ressources/guides/n8n-auto-heberge-rgpd",
      "index": 8,
      "label": "Neuf points pour n8n, quel que soit l'hébergement",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 8,
      "label": "Liste de contrôle de durcissement avant la mise en production",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 12,
      "label": "Quand monter ou descendre de gamme ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 7,
      "label": "Checklist de recadrage : ce qu'il faut réunir avant de lancer une refonte",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/rgpd-agents-ia-checklist.json",
      "slug": "rgpd-agents-ia-checklist",
      "route": "/ressources/guides/rgpd-agents-ia-checklist",
      "index": 9,
      "label": "12 points à cocher avant de déployer un agent IA",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/second-cerveau-entreprise.json",
      "slug": "second-cerveau-entreprise",
      "route": "/ressources/guides/second-cerveau-entreprise",
      "index": 6,
      "label": "Dans quels cas un second cerveau vaut-il son coût ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/second-cerveau-entreprise.json",
      "slug": "second-cerveau-entreprise",
      "route": "/ressources/guides/second-cerveau-entreprise",
      "index": 7,
      "label": "Dans quels cas ce n'est pas le bon projet ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 12,
      "label": "Les pièges à connaître avant d'activer",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-qualification-leads.json",
      "slug": "agent-qualification-leads",
      "route": "/services/agent-qualification-leads",
      "index": 6,
      "label": "Passez votre chemin si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-traitement-documents.json",
      "slug": "agent-traitement-documents",
      "route": "/services/agent-traitement-documents",
      "index": 6,
      "label": "Je déconseille un agent de traitement de documents si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agent-vocal-ia.json",
      "slug": "agent-vocal-ia",
      "route": "/services/agent-vocal-ia",
      "index": 6,
      "label": "Je déconseille un agent vocal si",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 8,
      "label": "Moteur ouvert, agent d'éditeur ou automatisation : le bon choix",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 12,
      "label": "Un agent IA n'est pas la bonne réponse si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source.json",
      "slug": "agents-ia-open-source",
      "route": "/services/agents-ia-open-source",
      "index": 9,
      "label": "Un agent IA open source n'est pas la bonne réponse si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/audit-seo-technique.json",
      "slug": "audit-seo-technique",
      "route": "/services/audit-seo-technique",
      "index": 8,
      "label": "Quand nous vous déconseillons l'audit",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/automatisation-reseaux-sociaux.json",
      "slug": "automatisation-reseaux-sociaux",
      "route": "/services/automatisation-reseaux-sociaux",
      "index": 7,
      "label": "Ce que nous refusons, et quand je déconseille de le faire",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/automatisations.json",
      "slug": "automatisations",
      "route": "/services/automatisations",
      "index": 8,
      "label": "N'automatisez pas si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/back-office-sur-mesure.json",
      "slug": "back-office-sur-mesure",
      "route": "/services/back-office-sur-mesure",
      "index": 7,
      "label": "Prenez un outil du marché si",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/branding.json",
      "slug": "branding",
      "route": "/services/branding",
      "index": 8,
      "label": "Ne nous confiez pas votre marque si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting/centralisation-donnees.json",
      "slug": "centralisation-donnees",
      "route": "/services/centralisation-donnees",
      "index": 8,
      "label": "Ne centralisez pas si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/charte-graphique-brand-book.json",
      "slug": "charte-graphique-brand-book",
      "route": "/services/charte-graphique-brand-book",
      "index": 7,
      "label": "Ne commandez pas de charte si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/cold-email-b2b.json",
      "slug": "cold-email-b2b",
      "route": "/services/cold-email-b2b",
      "index": 8,
      "label": "Quand je déconseille le cold email",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 11,
      "label": "Vous n'avez pas besoin d'un consultant IA si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing.json",
      "slug": "crm-scoring-routing",
      "route": "/services/crm-scoring-routing",
      "index": 6,
      "label": "N'automatisez pas votre CRM si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting.json",
      "slug": "donnees-reporting",
      "route": "/services/donnees-reporting",
      "index": 8,
      "label": "Ne lancez pas ce chantier si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/ia-marketing.json",
      "slug": "ia-marketing",
      "route": "/services/ia-marketing",
      "index": 6,
      "label": "Je déconseille l'IA marketing si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/identite-de-marque.json",
      "slug": "identite-de-marque",
      "route": "/services/identite-de-marque",
      "index": 8,
      "label": "Cette offre n'est pas la bonne si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/implementation-ia-pme.json",
      "slug": "implementation-ia-pme",
      "route": "/services/implementation-ia-pme",
      "index": 8,
      "label": "N'implémentez pas d'IA si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 11,
      "label": "Ne déployez pas Claude si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-hermes-agent.json",
      "slug": "integration-hermes-agent",
      "route": "/services/integration-hermes-agent",
      "index": 8,
      "label": "Hermes Agent n'est pas le bon moteur si",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-openclaw.json",
      "slug": "integration-openclaw",
      "route": "/services/integration-openclaw",
      "index": 8,
      "label": "OpenClaw n'est pas le bon moteur si",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels.json",
      "slug": "landing-pages-tunnels",
      "route": "/services/landing-pages-tunnels",
      "index": 6,
      "label": "Une landing page ne changera rien si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/licences-claude-team-enterprise.json",
      "slug": "licences-claude-team-enterprise",
      "route": "/services/licences-claude-team-enterprise",
      "index": 7,
      "label": "Vous n'avez pas besoin de nous si",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/mvp-saas.json",
      "slug": "mvp-saas",
      "route": "/services/mvp-saas",
      "index": 7,
      "label": "Ne faites pas développer de MVP SaaS si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/naming-et-positionnement.json",
      "slug": "naming-et-positionnement",
      "route": "/services/naming-et-positionnement",
      "index": 8,
      "label": "Ne changez pas de nom si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/portail-client.json",
      "slug": "portail-client",
      "route": "/services/portail-client",
      "index": 8,
      "label": "Ne faites pas développer de portail si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee.json",
      "slug": "prospection-automatisee",
      "route": "/services/prospection-automatisee",
      "index": 6,
      "label": "La prospection automatisée ne convient pas si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/prospection-linkedin.json",
      "slug": "prospection-linkedin",
      "route": "/services/prospection-linkedin",
      "index": 8,
      "label": "Quand je déconseille la prospection LinkedIn préparée",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/redaction-seo-contenu.json",
      "slug": "redaction-seo-contenu",
      "route": "/services/redaction-seo-contenu",
      "index": 7,
      "label": "À éviter si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/referencement-ia.json",
      "slug": "referencement-ia",
      "route": "/services/referencement-ia",
      "index": 9,
      "label": "Le GEO peut attendre si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/refonte-de-marque.json",
      "slug": "refonte-de-marque",
      "route": "/services/refonte-de-marque",
      "index": 8,
      "label": "Une refonte n'est pas utile si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/seo-local.json",
      "slug": "seo-local",
      "route": "/services/seo-local",
      "index": 8,
      "label": "Le SEO local ne vous sert pas si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi.json",
      "slug": "sequences-de-suivi",
      "route": "/services/sequences-de-suivi",
      "index": 8,
      "label": "N'automatisez pas vos devis si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia.json",
      "slug": "site-web-ia",
      "route": "/services/site-web-ia",
      "index": 6,
      "label": "Waimia n'est pas le bon choix si",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/social-selling-ia.json",
      "slug": "social-selling-ia",
      "route": "/services/social-selling-ia",
      "index": 8,
      "label": "Quand je déconseille le social selling assisté par IA",
      "background": "paper-2"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/integration-claude.json",
      "slug": "integration-claude",
      "route": "src/content/demonstrations/integration-claude.json",
      "index": 4,
      "label": "Six questions pour repérer le bon candidat",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/agents-ia.json",
      "slug": "agents-ia",
      "route": "src/content/formations/agents-ia.json",
      "index": 3,
      "label": "À l'issue, vos équipes savent",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/automatisation.json",
      "slug": "automatisation",
      "route": "src/content/formations/automatisation.json",
      "index": 2,
      "label": "Ce que vos équipes savent faire le lundi suivant",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/chatgpt.json",
      "slug": "chatgpt",
      "route": "src/content/formations/chatgpt.json",
      "index": 3,
      "label": "Niveau 1 : à l'issue, vous savez utiliser ChatGPT",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/chatgpt.json",
      "slug": "chatgpt",
      "route": "src/content/formations/chatgpt.json",
      "index": 5,
      "label": "Niveau 2 : à l'issue, vous savez étendre ChatGPT",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/chatgpt.json",
      "slug": "chatgpt",
      "route": "src/content/formations/chatgpt.json",
      "index": 7,
      "label": "Niveau 3 : vous construisez un système IA sur la plateforme d'OpenAI ou avec Codex",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/claude-code.json",
      "slug": "claude-code",
      "route": "src/content/formations/claude-code.json",
      "index": 3,
      "label": "Ce que vous savez faire le lundi suivant",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/ia-entreprise.json",
      "slug": "ia-entreprise",
      "route": "src/content/formations/ia-entreprise.json",
      "index": 3,
      "label": "À l'issue, vos équipes savent",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/ia-hotellerie-restauration.json",
      "slug": "ia-hotellerie-restauration",
      "route": "src/content/formations/ia-hotellerie-restauration.json",
      "index": 2,
      "label": "À l'issue, vos équipes savent",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/make.json",
      "slug": "make",
      "route": "src/content/formations/make.json",
      "index": 2,
      "label": "À l'issue, vos équipes savent",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/n8n.json",
      "slug": "n8n",
      "route": "src/content/formations/n8n.json",
      "index": 2,
      "label": "À l'issue, vos équipes savent",
      "background": "paper"
    }
  ],
  "definition-extract": [
    {
      "collection": "comparatifs",
      "file": "comparatifs/geo-vs-seo.json",
      "slug": "geo-vs-seo",
      "route": "/ressources/comparatifs/geo-vs-seo",
      "index": 2,
      "label": "L'AEO en une définition",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-qualification-leads.json",
      "slug": "agent-qualification-leads",
      "route": "/services/agent-qualification-leads",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-traitement-documents.json",
      "slug": "agent-traitement-documents",
      "route": "/services/agent-traitement-documents",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source.json",
      "slug": "agents-ia-open-source",
      "route": "/services/agents-ia-open-source",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes.json",
      "slug": "applications-internes",
      "route": "/services/applications-internes",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/audit-seo-technique.json",
      "slug": "audit-seo-technique",
      "route": "/services/audit-seo-technique",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/automatisation-reseaux-sociaux.json",
      "slug": "automatisation-reseaux-sociaux",
      "route": "/services/automatisation-reseaux-sociaux",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisations.json",
      "slug": "automatisations",
      "route": "/services/automatisations",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/back-office-sur-mesure.json",
      "slug": "back-office-sur-mesure",
      "route": "/services/back-office-sur-mesure",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding.json",
      "slug": "branding",
      "route": "/services/branding",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting/centralisation-donnees.json",
      "slug": "centralisation-donnees",
      "route": "/services/centralisation-donnees",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/charte-graphique-brand-book.json",
      "slug": "charte-graphique-brand-book",
      "route": "/services/charte-graphique-brand-book",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/cold-email-b2b.json",
      "slug": "cold-email-b2b",
      "route": "/services/cold-email-b2b",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing.json",
      "slug": "crm-scoring-routing",
      "route": "/services/crm-scoring-routing",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting.json",
      "slug": "donnees-reporting",
      "route": "/services/donnees-reporting",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/identite-de-marque.json",
      "slug": "identite-de-marque",
      "route": "/services/identite-de-marque",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/implementation-ia-pme.json",
      "slug": "implementation-ia-pme",
      "route": "/services/implementation-ia-pme",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-chatgpt-openai.json",
      "slug": "integration-chatgpt-openai",
      "route": "/services/integration-chatgpt-openai",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-hermes-agent.json",
      "slug": "integration-hermes-agent",
      "route": "/services/integration-hermes-agent",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-mistral-ai.json",
      "slug": "integration-mistral-ai",
      "route": "/services/integration-mistral-ai",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-openclaw.json",
      "slug": "integration-openclaw",
      "route": "/services/integration-openclaw",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels.json",
      "slug": "landing-pages-tunnels",
      "route": "/services/landing-pages-tunnels",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/lovable.json",
      "slug": "lovable",
      "route": "/services/lovable",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/mvp-saas.json",
      "slug": "mvp-saas",
      "route": "/services/mvp-saas",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/naming-et-positionnement.json",
      "slug": "naming-et-positionnement",
      "route": "/services/naming-et-positionnement",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/portail-client.json",
      "slug": "portail-client",
      "route": "/services/portail-client",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee.json",
      "slug": "prospection-automatisee",
      "route": "/services/prospection-automatisee",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/prospection-linkedin.json",
      "slug": "prospection-linkedin",
      "route": "/services/prospection-linkedin",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/redaction-seo-contenu.json",
      "slug": "redaction-seo-contenu",
      "route": "/services/redaction-seo-contenu",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/referencement-ia.json",
      "slug": "referencement-ia",
      "route": "/services/referencement-ia",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/refonte-de-marque.json",
      "slug": "refonte-de-marque",
      "route": "/services/refonte-de-marque",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu.json",
      "slug": "seo-geo-contenu",
      "route": "/services/seo-geo-contenu",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/seo-local.json",
      "slug": "seo-local",
      "route": "/services/seo-local",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi.json",
      "slug": "sequences-de-suivi",
      "route": "/services/sequences-de-suivi",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/shopify.json",
      "slug": "shopify",
      "route": "/services/shopify",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia.json",
      "slug": "site-web-ia",
      "route": "/services/site-web-ia",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/social-selling-ia.json",
      "slug": "social-selling-ia",
      "route": "/services/social-selling-ia",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/sur-mesure.json",
      "slug": "sur-mesure-headless",
      "route": "/services/sur-mesure-headless",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/services/systeme-acquisition",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/systeme-commercial.json",
      "slug": "systeme-commercial",
      "route": "/services/systeme-commercial",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/systemes-operationnels-ia.json",
      "slug": "systemes-operationnels-ia",
      "route": "/services/systemes-operationnels-ia",
      "index": 2,
      "label": "Définition",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/webflow.json",
      "slug": "webflow",
      "route": "/services/webflow",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/wordpress.json",
      "slug": "wordpress",
      "route": "/services/wordpress",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing/integration-crm.json",
      "slug": "integration-crm",
      "route": "src/content/services/crm-scoring-routing/integration-crm.json",
      "index": 2,
      "label": "Définition · format extractible",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels/landing-page-google-ads.json",
      "slug": "landing-page-google-ads",
      "route": "src/content/services/landing-pages-tunnels/landing-page-google-ads.json",
      "index": 2,
      "label": "Définition · format extractible",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/maintenance-growth.json",
      "slug": "maintenance-growth",
      "route": "src/content/services/maintenance-growth.json",
      "index": 2,
      "label": "Définition · format extractible",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/publicite-en-ligne.json",
      "slug": "publicite-en-ligne",
      "route": "src/content/services/publicite-en-ligne.json",
      "index": 2,
      "label": "Définition · format extractible",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi/relance-devis.json",
      "slug": "relance-devis",
      "route": "src/content/services/sequences-de-suivi/relance-devis.json",
      "index": 2,
      "label": "Définition · format extractible",
      "background": "paper"
    }
  ],
  "deliverables-grid": [
    {
      "collection": "audits",
      "file": "audits/audit-site-web-intelligent.json",
      "slug": "audit-site-web-intelligent",
      "route": "/audit-site-web-intelligent",
      "index": 1,
      "label": "Un plan priorisé, pas un rapport qui dort",
      "background": "paper-2"
    },
    {
      "collection": "audits",
      "file": "audits/conformite-ia.json",
      "slug": "conformite-ia",
      "route": "/conformite-ia",
      "index": 4,
      "label": "Ce que Waimia fait concrètement",
      "background": "paper-3"
    },
    {
      "collection": "lp",
      "file": "lp/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/lp/site-web-intelligent",
      "index": 7,
      "label": "Ce que vous récupérez concrètement.",
      "background": "paper-2"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/lp/systeme-acquisition",
      "index": 6,
      "label": "Ce que vous récupérez concrètement",
      "background": "paper-2"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-ia-marketing.json",
      "slug": "systeme-ia-marketing",
      "route": "/lp/systeme-ia-marketing",
      "index": 7,
      "label": "Ce que vous récupérez concrètement.",
      "background": "paper-2"
    },
    {
      "collection": "lp",
      "file": "lp/visibilite-google-ia.json",
      "slug": "visibilite-google-ia",
      "route": "/lp/visibilite-google-ia",
      "index": 7,
      "label": "Ce que vous récupérez concrètement.",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-qualification-leads.json",
      "slug": "agent-qualification-leads",
      "route": "/services/agent-qualification-leads",
      "index": 5,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-support-client.json",
      "slug": "agent-support-client",
      "route": "/services/agent-support-client",
      "index": 3,
      "label": "Ce que l'agent fait, et ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-traitement-documents.json",
      "slug": "agent-traitement-documents",
      "route": "/services/agent-traitement-documents",
      "index": 5,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/agent-vocal-ia.json",
      "slug": "agent-vocal-ia",
      "route": "/services/agent-vocal-ia",
      "index": 8,
      "label": "Ce qui vous reste à la fin",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 11,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source.json",
      "slug": "agents-ia-open-source",
      "route": "/services/agents-ia-open-source",
      "index": 8,
      "label": "Ce qui vous est remis",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/applications-internes.json",
      "slug": "applications-internes",
      "route": "/services/applications-internes",
      "index": 3,
      "label": "Ce que nous livrons, et ce qui vous reste",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/audit-seo-technique.json",
      "slug": "audit-seo-technique",
      "route": "/services/audit-seo-technique",
      "index": 6,
      "label": "Ce que vous recevez",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/automatisation-make.json",
      "slug": "automatisation-make",
      "route": "/services/automatisation-make",
      "index": 3,
      "label": "Développement Make : ce que nous livrons",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisations/automatisation-n8n.json",
      "slug": "automatisation-n8n",
      "route": "/services/automatisation-n8n",
      "index": 3,
      "label": "Ce que nous livrons, et qui reste à votre nom",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/automatisation-reseaux-sociaux.json",
      "slug": "automatisation-reseaux-sociaux",
      "route": "/services/automatisation-reseaux-sociaux",
      "index": 6,
      "label": "Ce qui vous reste si vous arrêtez",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisations.json",
      "slug": "automatisations",
      "route": "/services/automatisations",
      "index": 7,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/back-office-sur-mesure.json",
      "slug": "back-office-sur-mesure",
      "route": "/services/back-office-sur-mesure",
      "index": 6,
      "label": "Ce que vous récupérez",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/base-de-connaissance-ia.json",
      "slug": "base-de-connaissance-ia",
      "route": "/services/base-de-connaissance-ia",
      "index": 8,
      "label": "L'architecture en mots simples",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting/centralisation-donnees.json",
      "slug": "centralisation-donnees",
      "route": "/services/centralisation-donnees",
      "index": 7,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/branding/charte-graphique-brand-book.json",
      "slug": "charte-graphique-brand-book",
      "route": "/services/charte-graphique-brand-book",
      "index": 5,
      "label": "Les livrables",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/cold-email-b2b.json",
      "slug": "cold-email-b2b",
      "route": "/services/cold-email-b2b",
      "index": 7,
      "label": "Ce qui vous reste si vous arrêtez",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 8,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing.json",
      "slug": "crm-scoring-routing",
      "route": "/services/crm-scoring-routing",
      "index": 5,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/developpement-sur-mesure.json",
      "slug": "developpement-sur-mesure",
      "route": "/services/developpement-sur-mesure",
      "index": 4,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting.json",
      "slug": "donnees-reporting",
      "route": "/services/donnees-reporting",
      "index": 7,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/erp-crm-sur-mesure.json",
      "slug": "erp-crm-sur-mesure",
      "route": "/services/erp-crm-sur-mesure",
      "index": 4,
      "label": "Ce que couvre un ERP ou un CRM sur mesure",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/branding/identite-de-marque.json",
      "slug": "identite-de-marque",
      "route": "/services/identite-de-marque",
      "index": 6,
      "label": "Les livrables",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-chatgpt-openai.json",
      "slug": "integration-chatgpt-openai",
      "route": "/services/integration-chatgpt-openai",
      "index": 7,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 9,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-hermes-agent.json",
      "slug": "integration-hermes-agent",
      "route": "/services/integration-hermes-agent",
      "index": 6,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-mistral-ai.json",
      "slug": "integration-mistral-ai",
      "route": "/services/integration-mistral-ai",
      "index": 7,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-openclaw.json",
      "slug": "integration-openclaw",
      "route": "/services/integration-openclaw",
      "index": 6,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels.json",
      "slug": "landing-pages-tunnels",
      "route": "/services/landing-pages-tunnels",
      "index": 5,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/licences-claude-team-enterprise.json",
      "slug": "licences-claude-team-enterprise",
      "route": "/services/licences-claude-team-enterprise",
      "index": 6,
      "label": "Ce qui vous reste à la fin",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/lovable.json",
      "slug": "lovable",
      "route": "/services/lovable",
      "index": 6,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/mvp-saas.json",
      "slug": "mvp-saas",
      "route": "/services/mvp-saas",
      "index": 5,
      "label": "Ce que vous récupérez",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/naming-et-positionnement.json",
      "slug": "naming-et-positionnement",
      "route": "/services/naming-et-positionnement",
      "index": 6,
      "label": "Les livrables",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/portail-client.json",
      "slug": "portail-client",
      "route": "/services/portail-client",
      "index": 6,
      "label": "Ce que vous récupérez",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee.json",
      "slug": "prospection-automatisee",
      "route": "/services/prospection-automatisee",
      "index": 5,
      "label": "Ce qui vous reste si vous arrêtez",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/prospection-linkedin.json",
      "slug": "prospection-linkedin",
      "route": "/services/prospection-linkedin",
      "index": 7,
      "label": "Ce qui vous reste si vous arrêtez",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/redaction-seo-contenu.json",
      "slug": "redaction-seo-contenu",
      "route": "/services/redaction-seo-contenu",
      "index": 6,
      "label": "Ce que vous gardez",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/referencement-ia.json",
      "slug": "referencement-ia",
      "route": "/services/referencement-ia",
      "index": 8,
      "label": "Ce que vous récupérez concrètement",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/branding/refonte-de-marque.json",
      "slug": "refonte-de-marque",
      "route": "/services/refonte-de-marque",
      "index": 6,
      "label": "Les livrables",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu.json",
      "slug": "seo-geo-contenu",
      "route": "/services/seo-geo-contenu",
      "index": 3,
      "label": "Ce que nous livrons, et ce qui vous reste",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/seo-local.json",
      "slug": "seo-local",
      "route": "/services/seo-local",
      "index": 7,
      "label": "Ce que vous récupérez concrètement",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi.json",
      "slug": "sequences-de-suivi",
      "route": "/services/sequences-de-suivi",
      "index": 7,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/shopify.json",
      "slug": "shopify",
      "route": "/services/shopify",
      "index": 6,
      "label": "Ce qui reste à votre nom",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia.json",
      "slug": "site-web-ia",
      "route": "/services/site-web-ia",
      "index": 5,
      "label": "Ce qui vous reste à la fin",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/social-selling-ia.json",
      "slug": "social-selling-ia",
      "route": "/services/social-selling-ia",
      "index": 7,
      "label": "Ce qui vous reste si vous arrêtez",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/sur-mesure.json",
      "slug": "sur-mesure-headless",
      "route": "/services/sur-mesure-headless",
      "index": 6,
      "label": "Ce que vous emportez",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/systeme-commercial.json",
      "slug": "systeme-commercial",
      "route": "/services/systeme-commercial",
      "index": 4,
      "label": "Ce que vous récupérez concrètement",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/template-service-ref.json",
      "slug": "template-service-ref",
      "route": "/services/template-service-ref",
      "index": 8,
      "label": "Ce qu'ondépose chez vous",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/webflow.json",
      "slug": "webflow",
      "route": "/services/webflow",
      "index": 6,
      "label": "Ce qui passe entre vos mains",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/wordpress.json",
      "slug": "wordpress",
      "route": "/services/wordpress",
      "index": 6,
      "label": "Ce que vous récupérez",
      "background": "paper-3"
    },
    {
      "collection": "formations",
      "file": "formations/claude.json",
      "slug": "claude",
      "route": "src/content/formations/claude.json",
      "index": 4,
      "label": "Ce que vous obtenez à chaque niveau",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing/integration-crm.json",
      "slug": "integration-crm",
      "route": "src/content/services/crm-scoring-routing/integration-crm.json",
      "index": 6,
      "label": "Ce que vous récupérez concrètement",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels/landing-page-google-ads.json",
      "slug": "landing-page-google-ads",
      "route": "src/content/services/landing-pages-tunnels/landing-page-google-ads.json",
      "index": 6,
      "label": "Ce qu'on branche chez vous",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/maintenance-growth.json",
      "slug": "maintenance-growth",
      "route": "src/content/services/maintenance-growth.json",
      "index": 6,
      "label": "Ce qu'on dépose chaque mois",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/publicite-en-ligne.json",
      "slug": "publicite-en-ligne",
      "route": "src/content/services/publicite-en-ligne.json",
      "index": 6,
      "label": "Ce qu'on branche chez vous",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi/relance-devis.json",
      "slug": "relance-devis",
      "route": "src/content/services/sequences-de-suivi/relance-devis.json",
      "index": 6,
      "label": "Ce que vous récupérez concrètement",
      "background": "paper"
    }
  ],
  "diagnostic-stages": [
    {
      "collection": "diagnostics",
      "file": "diagnostics/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/diagnostics/claude-pme",
      "index": 2,
      "label": "Prêts, presque, ou pas encore ?",
      "background": "paper"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/maturite-ia.json",
      "slug": "maturite-ia",
      "route": "/ressources/diagnostics/maturite-ia",
      "index": 1,
      "label": "Les cinq niveaux de la grille",
      "background": "paper"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/referent-ia.json",
      "slug": "referent-ia",
      "route": "/ressources/diagnostics/referent-ia",
      "index": 2,
      "label": "Quand un référent devient nécessaire",
      "background": "paper"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/ressources/diagnostics/site-web-intelligent",
      "index": 2,
      "label": "Où en est votre site ?",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/template-service-ref.json",
      "slug": "template-service-ref",
      "route": "/services/template-service-ref",
      "index": 4,
      "label": "Cinq stades de maturité pipeline",
      "background": "paper"
    }
  ],
  "direct-answer": [
    {
      "collection": "cas-usages",
      "file": "cas-usages/finance-comptabilite.json",
      "slug": "finance-comptabilite",
      "route": "/cas-usages/finance-comptabilite",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/rh.json",
      "slug": "rh",
      "route": "/cas-usages/rh",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/support-sav.json",
      "slug": "support-sav",
      "route": "/cas-usages/support-sav",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "audits",
      "file": "audits/conformite-ia.json",
      "slug": "conformite-ia",
      "route": "/conformite-ia",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/avant-apres.json",
      "slug": "avant-apres",
      "route": "/demonstrations/avant-apres",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/demonstrations/site-web-intelligent",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/bordeaux.json",
      "slug": "bordeaux",
      "route": "/implantations/bordeaux",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/dijon.json",
      "slug": "dijon",
      "route": "/implantations/dijon",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/lille.json",
      "slug": "lille",
      "route": "/implantations/lille",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/lyon.json",
      "slug": "lyon",
      "route": "/implantations/lyon",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/marseille.json",
      "slug": "marseille",
      "route": "/implantations/marseille",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/montpellier.json",
      "slug": "montpellier",
      "route": "/implantations/montpellier",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/nantes.json",
      "slug": "nantes",
      "route": "/implantations/nantes",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/paris.json",
      "slug": "paris",
      "route": "/implantations/paris",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/strasbourg.json",
      "slug": "strasbourg",
      "route": "/implantations/strasbourg",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/toulouse.json",
      "slug": "toulouse",
      "route": "/implantations/toulouse",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/chatgpt-claude-gemini-perplexity-pme.json",
      "slug": "chatgpt-claude-gemini-perplexity-pme",
      "route": "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-codex-vs-vibe.json",
      "slug": "claude-code-vs-codex-vs-vibe",
      "route": "/ressources/comparatifs/claude-code-vs-codex-vs-vibe",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-cursor.json",
      "slug": "claude-code-vs-cursor",
      "route": "/ressources/comparatifs/claude-code-vs-cursor",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-platform-vs-openai-platform.json",
      "slug": "claude-platform-vs-openai-platform",
      "route": "/ressources/comparatifs/claude-platform-vs-openai-platform",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/crm-sur-mesure-vs-crm-du-marche.json",
      "slug": "crm-sur-mesure-vs-crm-du-marche",
      "route": "/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/formateur-ia-organisme-freelance-agence.json",
      "slug": "formateur-ia-organisme-freelance-agence",
      "route": "/ressources/comparatifs/formateur-ia-organisme-freelance-agence",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/geo-vs-seo.json",
      "slug": "geo-vs-seo",
      "route": "/ressources/comparatifs/geo-vs-seo",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/logiciel-gestion-chantier-btp.json",
      "slug": "logiciel-gestion-chantier-btp",
      "route": "/ressources/comparatifs/logiciel-gestion-chantier-btp",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/lovable-vs-developpement-sur-mesure.json",
      "slug": "lovable-vs-developpement-sur-mesure",
      "route": "/ressources/comparatifs/lovable-vs-developpement-sur-mesure",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/meilleurs-crm-pme.json",
      "slug": "meilleurs-crm-pme",
      "route": "/ressources/comparatifs/meilleurs-crm-pme",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/mistral-vs-claude-pme.json",
      "slug": "mistral-vs-claude-pme",
      "route": "/ressources/comparatifs/mistral-vs-claude-pme",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make.json",
      "slug": "n8n-vs-make",
      "route": "/ressources/comparatifs/n8n-vs-make",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make-vs-zapier.json",
      "slug": "n8n-vs-make-vs-zapier",
      "route": "/ressources/comparatifs/n8n-vs-make-vs-zapier",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/site-web-intelligent-vs-wordpress.json",
      "slug": "site-web-intelligent-vs-wordpress",
      "route": "/ressources/comparatifs/site-web-intelligent-vs-wordpress",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/diagnostics/claude-pme",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/maturite-ia.json",
      "slug": "maturite-ia",
      "route": "/ressources/diagnostics/maturite-ia",
      "index": 0,
      "label": "#0",
      "background": "paper-2"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/referent-ia.json",
      "slug": "referent-ia",
      "route": "/ressources/diagnostics/referent-ia",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/ressources/diagnostics/site-web-intelligent",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/accompagnement-ia-pme.json",
      "slug": "accompagnement-ia-pme",
      "route": "/ressources/guides/accompagnement-ia-pme",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/ai-act-pme-calendrier.json",
      "slug": "ai-act-pme-calendrier",
      "route": "/ressources/guides/ai-act-pme-calendrier",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/aides-financement-projet-ia.json",
      "slug": "aides-financement-projet-ia",
      "route": "/ressources/guides/aides-financement-projet-ia",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-comptable.json",
      "slug": "automatisation-comptable",
      "route": "/ressources/guides/automatisation-comptable",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatbot-transparence-article-50.json",
      "slug": "chatbot-transparence-article-50",
      "route": "/ressources/guides/chatbot-transparence-article-50",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 2,
      "label": "#2",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-business.json",
      "slug": "chatgpt-business",
      "route": "/ressources/guides/chatgpt-business",
      "index": 2,
      "label": "#2",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-api.json",
      "slug": "claude-api",
      "route": "/ressources/guides/claude-api",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-mods.json",
      "slug": "claude-code-mods",
      "route": "/ressources/guides/claude-code-mods",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-desktop.json",
      "slug": "claude-desktop",
      "route": "/ressources/guides/claude-desktop",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-en-panne.json",
      "slug": "claude-en-panne",
      "route": "/ressources/guides/claude-en-panne",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-finance-pme.json",
      "slug": "claude-finance-pme",
      "route": "/ressources/guides/claude-finance-pme",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-gratuit.json",
      "slug": "claude-gratuit",
      "route": "/ressources/guides/claude-gratuit",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-in-chrome-entreprise.json",
      "slug": "claude-in-chrome-entreprise",
      "route": "/ressources/guides/claude-in-chrome-entreprise",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-managed-agents.json",
      "slug": "claude-managed-agents",
      "route": "/ressources/guides/claude-managed-agents",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 2,
      "label": "#2",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-tpe.json",
      "slug": "claude-tpe",
      "route": "/ressources/guides/claude-tpe",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/combien-coute-un-agent-ia-pme.json",
      "slug": "combien-coute-un-agent-ia-pme",
      "route": "/ressources/guides/combien-coute-un-agent-ia-pme",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cout-projet-ia-pme.json",
      "slug": "cout-projet-ia-pme",
      "route": "/ressources/guides/cout-projet-ia-pme",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/deepseek.json",
      "slug": "deepseek",
      "route": "/ressources/guides/deepseek",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/devis-automatise.json",
      "slug": "devis-automatise",
      "route": "/ressources/guides/devis-automatise",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/exports-erp-assistant-ia.json",
      "slug": "exports-erp-assistant-ia",
      "route": "/ressources/guides/exports-erp-assistant-ia",
      "index": 2,
      "label": "#2",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/financement-formation-ia-opco.json",
      "slug": "financement-formation-ia-opco",
      "route": "/ressources/guides/financement-formation-ia-opco",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/gemini.json",
      "slug": "gemini",
      "route": "/ressources/guides/gemini",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 2,
      "label": "#2",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/ia-image-entreprise.json",
      "slug": "ia-image-entreprise",
      "route": "/ressources/guides/ia-image-entreprise",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/ia-video-entreprise.json",
      "slug": "ia-video-entreprise",
      "route": "/ressources/guides/ia-video-entreprise",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/installer-claude-code.json",
      "slug": "installer-claude-code",
      "route": "/ressources/guides/installer-claude-code",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/llm-rag-dirigeant.json",
      "slug": "llm-rag-dirigeant",
      "route": "/ressources/guides/llm-rag-dirigeant",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mcp-claude.json",
      "slug": "mcp-claude",
      "route": "/ressources/guides/mcp-claude",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mesurer-visibilite-ia-chatgpt.json",
      "slug": "mesurer-visibilite-ia-chatgpt",
      "route": "/ressources/guides/mesurer-visibilite-ia-chatgpt",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mistral-ai.json",
      "slug": "mistral-ai",
      "route": "/ressources/guides/mistral-ai",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mode-agent-chatgpt-agents-claude.json",
      "slug": "mode-agent-chatgpt-agents-claude",
      "route": "/ressources/guides/mode-agent-chatgpt-agents-claude",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-auto-heberge-rgpd.json",
      "slug": "n8n-auto-heberge-rgpd",
      "route": "/ressources/guides/n8n-auto-heberge-rgpd",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/nod-n8n.json",
      "slug": "nod-n8n",
      "route": "/ressources/guides/nod-n8n",
      "index": 2,
      "label": "#2",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/prompt-engineering-pme.json",
      "slug": "prompt-engineering-pme",
      "route": "/ressources/guides/prompt-engineering-pme",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/publicite-chatgpt.json",
      "slug": "publicite-chatgpt",
      "route": "/ressources/guides/publicite-chatgpt",
      "index": 2,
      "label": "#2",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-logiciel-metier.json",
      "slug": "refonte-logiciel-metier",
      "route": "/ressources/guides/refonte-logiciel-metier",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/rgpd-agents-ia-checklist.json",
      "slug": "rgpd-agents-ia-checklist",
      "route": "/ressources/guides/rgpd-agents-ia-checklist",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/roi-automatisation.json",
      "slug": "roi-automatisation",
      "route": "/ressources/guides/roi-automatisation",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/rpa-ou-agent-ia.json",
      "slug": "rpa-ou-agent-ia",
      "route": "/ressources/guides/rpa-ou-agent-ia",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/second-cerveau-entreprise.json",
      "slug": "second-cerveau-entreprise",
      "route": "/ressources/guides/second-cerveau-entreprise",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/taches-a-automatiser-pme.json",
      "slug": "taches-a-automatiser-pme",
      "route": "/ressources/guides/taches-a-automatiser-pme",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-support-client.json",
      "slug": "agent-support-client",
      "route": "/services/agent-support-client",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agent-vocal-ia.json",
      "slug": "agent-vocal-ia",
      "route": "/services/agent-vocal-ia",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/automatisation-make.json",
      "slug": "automatisation-make",
      "route": "/services/automatisation-make",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/automatisations/automatisation-n8n.json",
      "slug": "automatisation-n8n",
      "route": "/services/automatisation-n8n",
      "index": 2,
      "label": "#2",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/base-de-connaissance-ia.json",
      "slug": "base-de-connaissance-ia",
      "route": "/services/base-de-connaissance-ia",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/developpement-sur-mesure.json",
      "slug": "developpement-sur-mesure",
      "route": "/services/developpement-sur-mesure",
      "index": 2,
      "label": "#2",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/erp-crm-sur-mesure.json",
      "slug": "erp-crm-sur-mesure",
      "route": "/services/erp-crm-sur-mesure",
      "index": 2,
      "label": "#2",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/ia-marketing.json",
      "slug": "ia-marketing",
      "route": "/services/ia-marketing",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/implementation-ia-pme.json",
      "slug": "implementation-ia-pme",
      "route": "/services/implementation-ia-pme",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/licences-claude-team-enterprise.json",
      "slug": "licences-claude-team-enterprise",
      "route": "/services/licences-claude-team-enterprise",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/integration-claude.json",
      "slug": "integration-claude",
      "route": "src/content/demonstrations/integration-claude.json",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/agents-ia.json",
      "slug": "agents-ia",
      "route": "src/content/formations/agents-ia.json",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/automatisation.json",
      "slug": "automatisation",
      "route": "src/content/formations/automatisation.json",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/chatgpt.json",
      "slug": "chatgpt",
      "route": "src/content/formations/chatgpt.json",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/claude-code.json",
      "slug": "claude-code",
      "route": "src/content/formations/claude-code.json",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/claude.json",
      "slug": "claude",
      "route": "src/content/formations/claude.json",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/ia-entreprise.json",
      "slug": "ia-entreprise",
      "route": "src/content/formations/ia-entreprise.json",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/ia-hotellerie-restauration.json",
      "slug": "ia-hotellerie-restauration",
      "route": "src/content/formations/ia-hotellerie-restauration.json",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/make.json",
      "slug": "make",
      "route": "src/content/formations/make.json",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/n8n.json",
      "slug": "n8n",
      "route": "src/content/formations/n8n.json",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    }
  ],
  "editorial-callout": [
    {
      "collection": "audits",
      "file": "audits/conformite-ia.json",
      "slug": "conformite-ia",
      "route": "/conformite-ia",
      "index": 5,
      "label": "#5",
      "variant": "warn",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/chatgpt-claude-gemini-perplexity-pme.json",
      "slug": "chatgpt-claude-gemini-perplexity-pme",
      "route": "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme",
      "index": 7,
      "label": "#7",
      "variant": "quote",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 6,
      "label": "#6",
      "variant": "quote",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 5,
      "label": "#5",
      "variant": "quote",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 7,
      "label": "#7",
      "variant": "warn",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 9,
      "label": "#9",
      "variant": "quote",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/formateur-ia-organisme-freelance-agence.json",
      "slug": "formateur-ia-organisme-freelance-agence",
      "route": "/ressources/comparatifs/formateur-ia-organisme-freelance-agence",
      "index": 5,
      "label": "#5",
      "variant": "quote",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 5,
      "label": "#5",
      "variant": "warn",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 8,
      "label": "#8",
      "variant": "note",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/logiciel-gestion-chantier-btp.json",
      "slug": "logiciel-gestion-chantier-btp",
      "route": "/ressources/comparatifs/logiciel-gestion-chantier-btp",
      "index": 6,
      "label": "#6",
      "variant": "warn",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/lovable-vs-developpement-sur-mesure.json",
      "slug": "lovable-vs-developpement-sur-mesure",
      "route": "/ressources/comparatifs/lovable-vs-developpement-sur-mesure",
      "index": 5,
      "label": "#5",
      "variant": "quote",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/meilleurs-crm-pme.json",
      "slug": "meilleurs-crm-pme",
      "route": "/ressources/comparatifs/meilleurs-crm-pme",
      "index": 6,
      "label": "#6",
      "variant": "warn",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/mistral-vs-claude-pme.json",
      "slug": "mistral-vs-claude-pme",
      "route": "/ressources/comparatifs/mistral-vs-claude-pme",
      "index": 5,
      "label": "#5",
      "variant": "quote",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 9,
      "label": "#9",
      "variant": "quote",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 9,
      "label": "#9",
      "variant": "quote",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 5,
      "label": "#5",
      "variant": "quote",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 2,
      "label": "#2",
      "variant": "warn",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 7,
      "label": "#7",
      "variant": "info",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-in-chrome-entreprise.json",
      "slug": "claude-in-chrome-entreprise",
      "route": "/ressources/guides/claude-in-chrome-entreprise",
      "index": 7,
      "label": "#7",
      "variant": "quote",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 7,
      "label": "#7",
      "variant": "warn",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mistral-ai.json",
      "slug": "mistral-ai",
      "route": "/ressources/guides/mistral-ai",
      "index": 2,
      "label": "#2",
      "variant": "info",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mode-agent-chatgpt-agents-claude.json",
      "slug": "mode-agent-chatgpt-agents-claude",
      "route": "/ressources/guides/mode-agent-chatgpt-agents-claude",
      "index": 8,
      "label": "#8",
      "variant": "warn",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 6,
      "label": "#6",
      "variant": "warn",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-logiciel-metier.json",
      "slug": "refonte-logiciel-metier",
      "route": "/ressources/guides/refonte-logiciel-metier",
      "index": 7,
      "label": "#7",
      "variant": "quote",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/agents-ia.json",
      "slug": "agents-ia",
      "route": "src/content/formations/agents-ia.json",
      "index": 8,
      "label": "#8",
      "variant": "note",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/automatisation.json",
      "slug": "automatisation",
      "route": "src/content/formations/automatisation.json",
      "index": 9,
      "label": "#9",
      "variant": "note",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/chatgpt.json",
      "slug": "chatgpt",
      "route": "src/content/formations/chatgpt.json",
      "index": 11,
      "label": "#11",
      "variant": "note",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/ia-entreprise.json",
      "slug": "ia-entreprise",
      "route": "src/content/formations/ia-entreprise.json",
      "index": 8,
      "label": "#8",
      "variant": "note",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/ia-hotellerie-restauration.json",
      "slug": "ia-hotellerie-restauration",
      "route": "src/content/formations/ia-hotellerie-restauration.json",
      "index": 7,
      "label": "#7",
      "variant": "note",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/make.json",
      "slug": "make",
      "route": "src/content/formations/make.json",
      "index": 8,
      "label": "#8",
      "variant": "note",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/n8n.json",
      "slug": "n8n",
      "route": "src/content/formations/n8n.json",
      "index": 8,
      "label": "#8",
      "variant": "note",
      "background": "paper"
    }
  ],
  "editorial-prose": [
    {
      "collection": "audits",
      "file": "audits/audit-ia-pme.json",
      "slug": "audit-ia-pme",
      "route": "/audit-ia-pme",
      "index": 0,
      "label": "#0",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/centraliser-donnees.json",
      "slug": "centraliser-donnees",
      "route": "/cas-usages/centraliser-donnees",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/finance-comptabilite.json",
      "slug": "finance-comptabilite",
      "route": "/cas-usages/finance-comptabilite",
      "index": 5,
      "label": "#5",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/finance-comptabilite.json",
      "slug": "finance-comptabilite",
      "route": "/cas-usages/finance-comptabilite",
      "index": 6,
      "label": "#6",
      "background": "paper-3"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/finance-comptabilite.json",
      "slug": "finance-comptabilite",
      "route": "/cas-usages/finance-comptabilite",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/generer-plus-de-leads.json",
      "slug": "generer-plus-de-leads",
      "route": "/cas-usages/generer-plus-de-leads",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/rh.json",
      "slug": "rh",
      "route": "/cas-usages/rh",
      "index": 2,
      "label": "#2",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/rh.json",
      "slug": "rh",
      "route": "/cas-usages/rh",
      "index": 4,
      "label": "#4",
      "background": "paper-3"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/rh.json",
      "slug": "rh",
      "route": "/cas-usages/rh",
      "index": 7,
      "label": "#7",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/rh.json",
      "slug": "rh",
      "route": "/cas-usages/rh",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/rh.json",
      "slug": "rh",
      "route": "/cas-usages/rh",
      "index": 9,
      "label": "#9",
      "background": "paper-3"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/standardiser-processus.json",
      "slug": "standardiser-processus",
      "route": "/cas-usages/standardiser-processus",
      "index": 1,
      "label": "#1",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/support-sav.json",
      "slug": "support-sav",
      "route": "/cas-usages/support-sav",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/support-sav.json",
      "slug": "support-sav",
      "route": "/cas-usages/support-sav",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "audits",
      "file": "audits/conformite-ia.json",
      "slug": "conformite-ia",
      "route": "/conformite-ia",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "audits",
      "file": "audits/conformite-ia.json",
      "slug": "conformite-ia",
      "route": "/conformite-ia",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/bordeaux.json",
      "slug": "bordeaux",
      "route": "/implantations/bordeaux",
      "index": 2,
      "label": "#2",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/bordeaux.json",
      "slug": "bordeaux",
      "route": "/implantations/bordeaux",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/dijon.json",
      "slug": "dijon",
      "route": "/implantations/dijon",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/lille.json",
      "slug": "lille",
      "route": "/implantations/lille",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/lyon.json",
      "slug": "lyon",
      "route": "/implantations/lyon",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/marseille.json",
      "slug": "marseille",
      "route": "/implantations/marseille",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/montpellier.json",
      "slug": "montpellier",
      "route": "/implantations/montpellier",
      "index": 2,
      "label": "#2",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/montpellier.json",
      "slug": "montpellier",
      "route": "/implantations/montpellier",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/nantes.json",
      "slug": "nantes",
      "route": "/implantations/nantes",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/paris.json",
      "slug": "paris",
      "route": "/implantations/paris",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/strasbourg.json",
      "slug": "strasbourg",
      "route": "/implantations/strasbourg",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/toulouse.json",
      "slug": "toulouse",
      "route": "/implantations/toulouse",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/chatgpt-claude-gemini-perplexity-pme.json",
      "slug": "chatgpt-claude-gemini-perplexity-pme",
      "route": "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/chatgpt-claude-gemini-perplexity-pme.json",
      "slug": "chatgpt-claude-gemini-perplexity-pme",
      "route": "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme",
      "index": 10,
      "label": "#10",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/chatgpt-claude-gemini-perplexity-pme.json",
      "slug": "chatgpt-claude-gemini-perplexity-pme",
      "route": "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme",
      "index": 11,
      "label": "#11",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-codex-vs-vibe.json",
      "slug": "claude-code-vs-codex-vs-vibe",
      "route": "/ressources/comparatifs/claude-code-vs-codex-vs-vibe",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-codex-vs-vibe.json",
      "slug": "claude-code-vs-codex-vs-vibe",
      "route": "/ressources/comparatifs/claude-code-vs-codex-vs-vibe",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-codex-vs-vibe.json",
      "slug": "claude-code-vs-codex-vs-vibe",
      "route": "/ressources/comparatifs/claude-code-vs-codex-vs-vibe",
      "index": 5,
      "label": "#5",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-codex-vs-vibe.json",
      "slug": "claude-code-vs-codex-vs-vibe",
      "route": "/ressources/comparatifs/claude-code-vs-codex-vs-vibe",
      "index": 7,
      "label": "#7",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 5,
      "label": "#5",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 7,
      "label": "#7",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 9,
      "label": "#9",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 10,
      "label": "#10",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 12,
      "label": "#12",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 17,
      "label": "#17",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-platform-vs-openai-platform.json",
      "slug": "claude-platform-vs-openai-platform",
      "route": "/ressources/comparatifs/claude-platform-vs-openai-platform",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-platform-vs-openai-platform.json",
      "slug": "claude-platform-vs-openai-platform",
      "route": "/ressources/comparatifs/claude-platform-vs-openai-platform",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-platform-vs-openai-platform.json",
      "slug": "claude-platform-vs-openai-platform",
      "route": "/ressources/comparatifs/claude-platform-vs-openai-platform",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-platform-vs-openai-platform.json",
      "slug": "claude-platform-vs-openai-platform",
      "route": "/ressources/comparatifs/claude-platform-vs-openai-platform",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 2,
      "label": "#2",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 12,
      "label": "#12",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/crm-sur-mesure-vs-crm-du-marche.json",
      "slug": "crm-sur-mesure-vs-crm-du-marche",
      "route": "/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche",
      "index": 2,
      "label": "#2",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/crm-sur-mesure-vs-crm-du-marche.json",
      "slug": "crm-sur-mesure-vs-crm-du-marche",
      "route": "/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/crm-sur-mesure-vs-crm-du-marche.json",
      "slug": "crm-sur-mesure-vs-crm-du-marche",
      "route": "/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/crm-sur-mesure-vs-crm-du-marche.json",
      "slug": "crm-sur-mesure-vs-crm-du-marche",
      "route": "/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche",
      "index": 7,
      "label": "#7",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/crm-sur-mesure-vs-crm-du-marche.json",
      "slug": "crm-sur-mesure-vs-crm-du-marche",
      "route": "/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/formateur-ia-organisme-freelance-agence.json",
      "slug": "formateur-ia-organisme-freelance-agence",
      "route": "/ressources/comparatifs/formateur-ia-organisme-freelance-agence",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/formateur-ia-organisme-freelance-agence.json",
      "slug": "formateur-ia-organisme-freelance-agence",
      "route": "/ressources/comparatifs/formateur-ia-organisme-freelance-agence",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 7,
      "label": "#7",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 9,
      "label": "#9",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 11,
      "label": "#11",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 14,
      "label": "#14",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/logiciel-gestion-chantier-btp.json",
      "slug": "logiciel-gestion-chantier-btp",
      "route": "/ressources/comparatifs/logiciel-gestion-chantier-btp",
      "index": 5,
      "label": "#5",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/logiciel-gestion-chantier-btp.json",
      "slug": "logiciel-gestion-chantier-btp",
      "route": "/ressources/comparatifs/logiciel-gestion-chantier-btp",
      "index": 7,
      "label": "#7",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/lovable-vs-developpement-sur-mesure.json",
      "slug": "lovable-vs-developpement-sur-mesure",
      "route": "/ressources/comparatifs/lovable-vs-developpement-sur-mesure",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/lovable-vs-developpement-sur-mesure.json",
      "slug": "lovable-vs-developpement-sur-mesure",
      "route": "/ressources/comparatifs/lovable-vs-developpement-sur-mesure",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/lovable-vs-developpement-sur-mesure.json",
      "slug": "lovable-vs-developpement-sur-mesure",
      "route": "/ressources/comparatifs/lovable-vs-developpement-sur-mesure",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/meilleurs-crm-pme.json",
      "slug": "meilleurs-crm-pme",
      "route": "/ressources/comparatifs/meilleurs-crm-pme",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/meilleurs-crm-pme.json",
      "slug": "meilleurs-crm-pme",
      "route": "/ressources/comparatifs/meilleurs-crm-pme",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/mistral-vs-claude-pme.json",
      "slug": "mistral-vs-claude-pme",
      "route": "/ressources/comparatifs/mistral-vs-claude-pme",
      "index": 2,
      "label": "#2",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/mistral-vs-claude-pme.json",
      "slug": "mistral-vs-claude-pme",
      "route": "/ressources/comparatifs/mistral-vs-claude-pme",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/mistral-vs-claude-pme.json",
      "slug": "mistral-vs-claude-pme",
      "route": "/ressources/comparatifs/mistral-vs-claude-pme",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/mistral-vs-claude-pme.json",
      "slug": "mistral-vs-claude-pme",
      "route": "/ressources/comparatifs/mistral-vs-claude-pme",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make.json",
      "slug": "n8n-vs-make",
      "route": "/ressources/comparatifs/n8n-vs-make",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make.json",
      "slug": "n8n-vs-make",
      "route": "/ressources/comparatifs/n8n-vs-make",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make-vs-zapier.json",
      "slug": "n8n-vs-make-vs-zapier",
      "route": "/ressources/comparatifs/n8n-vs-make-vs-zapier",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make-vs-zapier.json",
      "slug": "n8n-vs-make-vs-zapier",
      "route": "/ressources/comparatifs/n8n-vs-make-vs-zapier",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make-vs-zapier.json",
      "slug": "n8n-vs-make-vs-zapier",
      "route": "/ressources/comparatifs/n8n-vs-make-vs-zapier",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make-vs-zapier.json",
      "slug": "n8n-vs-make-vs-zapier",
      "route": "/ressources/comparatifs/n8n-vs-make-vs-zapier",
      "index": 7,
      "label": "#7",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/accompagnement-ia-pme.json",
      "slug": "accompagnement-ia-pme",
      "route": "/ressources/guides/accompagnement-ia-pme",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/accompagnement-ia-pme.json",
      "slug": "accompagnement-ia-pme",
      "route": "/ressources/guides/accompagnement-ia-pme",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/accompagnement-ia-pme.json",
      "slug": "accompagnement-ia-pme",
      "route": "/ressources/guides/accompagnement-ia-pme",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 7,
      "label": "#7",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 14,
      "label": "#14",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 10,
      "label": "#10",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 12,
      "label": "#12",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 13,
      "label": "#13",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 14,
      "label": "#14",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 15,
      "label": "#15",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 18,
      "label": "#18",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ai-act-pme-calendrier.json",
      "slug": "ai-act-pme-calendrier",
      "route": "/ressources/guides/ai-act-pme-calendrier",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ai-act-pme-calendrier.json",
      "slug": "ai-act-pme-calendrier",
      "route": "/ressources/guides/ai-act-pme-calendrier",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ai-act-pme-calendrier.json",
      "slug": "ai-act-pme-calendrier",
      "route": "/ressources/guides/ai-act-pme-calendrier",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ai-act-pme-calendrier.json",
      "slug": "ai-act-pme-calendrier",
      "route": "/ressources/guides/ai-act-pme-calendrier",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/ai-act-pme-calendrier.json",
      "slug": "ai-act-pme-calendrier",
      "route": "/ressources/guides/ai-act-pme-calendrier",
      "index": 12,
      "label": "#12",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/aides-financement-projet-ia.json",
      "slug": "aides-financement-projet-ia",
      "route": "/ressources/guides/aides-financement-projet-ia",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/aides-financement-projet-ia.json",
      "slug": "aides-financement-projet-ia",
      "route": "/ressources/guides/aides-financement-projet-ia",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/aides-financement-projet-ia.json",
      "slug": "aides-financement-projet-ia",
      "route": "/ressources/guides/aides-financement-projet-ia",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/aides-financement-projet-ia.json",
      "slug": "aides-financement-projet-ia",
      "route": "/ressources/guides/aides-financement-projet-ia",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/aides-financement-projet-ia.json",
      "slug": "aides-financement-projet-ia",
      "route": "/ressources/guides/aides-financement-projet-ia",
      "index": 12,
      "label": "#12",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 12,
      "label": "#12",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 14,
      "label": "#14",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 15,
      "label": "#15",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-comptable.json",
      "slug": "automatisation-comptable",
      "route": "/ressources/guides/automatisation-comptable",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-comptable.json",
      "slug": "automatisation-comptable",
      "route": "/ressources/guides/automatisation-comptable",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-comptable.json",
      "slug": "automatisation-comptable",
      "route": "/ressources/guides/automatisation-comptable",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 10,
      "label": "#10",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 12,
      "label": "#12",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 14,
      "label": "#14",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 15,
      "label": "#15",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 16,
      "label": "#16",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 18,
      "label": "#18",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 12,
      "label": "#12",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 15,
      "label": "#15",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatbot-transparence-article-50.json",
      "slug": "chatbot-transparence-article-50",
      "route": "/ressources/guides/chatbot-transparence-article-50",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatbot-transparence-article-50.json",
      "slug": "chatbot-transparence-article-50",
      "route": "/ressources/guides/chatbot-transparence-article-50",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatbot-transparence-article-50.json",
      "slug": "chatbot-transparence-article-50",
      "route": "/ressources/guides/chatbot-transparence-article-50",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatbot-transparence-article-50.json",
      "slug": "chatbot-transparence-article-50",
      "route": "/ressources/guides/chatbot-transparence-article-50",
      "index": 12,
      "label": "#12",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 7,
      "label": "#7",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 9,
      "label": "#9",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 11,
      "label": "#11",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 13,
      "label": "#13",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 14,
      "label": "#14",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-business.json",
      "slug": "chatgpt-business",
      "route": "/ressources/guides/chatgpt-business",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-business.json",
      "slug": "chatgpt-business",
      "route": "/ressources/guides/chatgpt-business",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-business.json",
      "slug": "chatgpt-business",
      "route": "/ressources/guides/chatgpt-business",
      "index": 7,
      "label": "#7",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-business.json",
      "slug": "chatgpt-business",
      "route": "/ressources/guides/chatgpt-business",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-business.json",
      "slug": "chatgpt-business",
      "route": "/ressources/guides/chatgpt-business",
      "index": 9,
      "label": "#9",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-business.json",
      "slug": "chatgpt-business",
      "route": "/ressources/guides/chatgpt-business",
      "index": 10,
      "label": "#10",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-business.json",
      "slug": "chatgpt-business",
      "route": "/ressources/guides/chatgpt-business",
      "index": 11,
      "label": "#11",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-business.json",
      "slug": "chatgpt-business",
      "route": "/ressources/guides/chatgpt-business",
      "index": 13,
      "label": "#13",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 9,
      "label": "#9",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 11,
      "label": "#11",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 13,
      "label": "#13",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 16,
      "label": "#16",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 5,
      "label": "#5",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 10,
      "label": "#10",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 12,
      "label": "#12",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 14,
      "label": "#14",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 21,
      "label": "#21",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-api.json",
      "slug": "claude-api",
      "route": "/ressources/guides/claude-api",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-api.json",
      "slug": "claude-api",
      "route": "/ressources/guides/claude-api",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-api.json",
      "slug": "claude-api",
      "route": "/ressources/guides/claude-api",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-api.json",
      "slug": "claude-api",
      "route": "/ressources/guides/claude-api",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-mods.json",
      "slug": "claude-code-mods",
      "route": "/ressources/guides/claude-code-mods",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-mods.json",
      "slug": "claude-code-mods",
      "route": "/ressources/guides/claude-code-mods",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-mods.json",
      "slug": "claude-code-mods",
      "route": "/ressources/guides/claude-code-mods",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-mods.json",
      "slug": "claude-code-mods",
      "route": "/ressources/guides/claude-code-mods",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 7,
      "label": "#7",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 10,
      "label": "#10",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 12,
      "label": "#12",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 15,
      "label": "#15",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-desktop.json",
      "slug": "claude-desktop",
      "route": "/ressources/guides/claude-desktop",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-desktop.json",
      "slug": "claude-desktop",
      "route": "/ressources/guides/claude-desktop",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-desktop.json",
      "slug": "claude-desktop",
      "route": "/ressources/guides/claude-desktop",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-desktop.json",
      "slug": "claude-desktop",
      "route": "/ressources/guides/claude-desktop",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 13,
      "label": "#13",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 16,
      "label": "#16",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-en-panne.json",
      "slug": "claude-en-panne",
      "route": "/ressources/guides/claude-en-panne",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-en-panne.json",
      "slug": "claude-en-panne",
      "route": "/ressources/guides/claude-en-panne",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-finance-pme.json",
      "slug": "claude-finance-pme",
      "route": "/ressources/guides/claude-finance-pme",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-finance-pme.json",
      "slug": "claude-finance-pme",
      "route": "/ressources/guides/claude-finance-pme",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-finance-pme.json",
      "slug": "claude-finance-pme",
      "route": "/ressources/guides/claude-finance-pme",
      "index": 7,
      "label": "#7",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-finance-pme.json",
      "slug": "claude-finance-pme",
      "route": "/ressources/guides/claude-finance-pme",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-finance-pme.json",
      "slug": "claude-finance-pme",
      "route": "/ressources/guides/claude-finance-pme",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-finance-pme.json",
      "slug": "claude-finance-pme",
      "route": "/ressources/guides/claude-finance-pme",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 9,
      "label": "#9",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 10,
      "label": "#10",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 13,
      "label": "#13",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 15,
      "label": "#15",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-gratuit.json",
      "slug": "claude-gratuit",
      "route": "/ressources/guides/claude-gratuit",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-gratuit.json",
      "slug": "claude-gratuit",
      "route": "/ressources/guides/claude-gratuit",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 13,
      "label": "#13",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 14,
      "label": "#14",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 15,
      "label": "#15",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 16,
      "label": "#16",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 18,
      "label": "#18",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-in-chrome-entreprise.json",
      "slug": "claude-in-chrome-entreprise",
      "route": "/ressources/guides/claude-in-chrome-entreprise",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-in-chrome-entreprise.json",
      "slug": "claude-in-chrome-entreprise",
      "route": "/ressources/guides/claude-in-chrome-entreprise",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-in-chrome-entreprise.json",
      "slug": "claude-in-chrome-entreprise",
      "route": "/ressources/guides/claude-in-chrome-entreprise",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-in-chrome-entreprise.json",
      "slug": "claude-in-chrome-entreprise",
      "route": "/ressources/guides/claude-in-chrome-entreprise",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-in-chrome-entreprise.json",
      "slug": "claude-in-chrome-entreprise",
      "route": "/ressources/guides/claude-in-chrome-entreprise",
      "index": 12,
      "label": "#12",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-managed-agents.json",
      "slug": "claude-managed-agents",
      "route": "/ressources/guides/claude-managed-agents",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-managed-agents.json",
      "slug": "claude-managed-agents",
      "route": "/ressources/guides/claude-managed-agents",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-managed-agents.json",
      "slug": "claude-managed-agents",
      "route": "/ressources/guides/claude-managed-agents",
      "index": 9,
      "label": "#9",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-managed-agents.json",
      "slug": "claude-managed-agents",
      "route": "/ressources/guides/claude-managed-agents",
      "index": 10,
      "label": "#10",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-managed-agents.json",
      "slug": "claude-managed-agents",
      "route": "/ressources/guides/claude-managed-agents",
      "index": 11,
      "label": "#11",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 9,
      "label": "#9",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 12,
      "label": "#12",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 15,
      "label": "#15",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 18,
      "label": "#18",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 19,
      "label": "#19",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 20,
      "label": "#20",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 21,
      "label": "#21",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 23,
      "label": "#23",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 10,
      "label": "#10",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 12,
      "label": "#12",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 11,
      "label": "#11",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 15,
      "label": "#15",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-tpe.json",
      "slug": "claude-tpe",
      "route": "/ressources/guides/claude-tpe",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-tpe.json",
      "slug": "claude-tpe",
      "route": "/ressources/guides/claude-tpe",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-tpe.json",
      "slug": "claude-tpe",
      "route": "/ressources/guides/claude-tpe",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-tpe.json",
      "slug": "claude-tpe",
      "route": "/ressources/guides/claude-tpe",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-tpe.json",
      "slug": "claude-tpe",
      "route": "/ressources/guides/claude-tpe",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/combien-coute-un-agent-ia-pme.json",
      "slug": "combien-coute-un-agent-ia-pme",
      "route": "/ressources/guides/combien-coute-un-agent-ia-pme",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/combien-coute-un-agent-ia-pme.json",
      "slug": "combien-coute-un-agent-ia-pme",
      "route": "/ressources/guides/combien-coute-un-agent-ia-pme",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/combien-coute-un-agent-ia-pme.json",
      "slug": "combien-coute-un-agent-ia-pme",
      "route": "/ressources/guides/combien-coute-un-agent-ia-pme",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/combien-coute-un-agent-ia-pme.json",
      "slug": "combien-coute-un-agent-ia-pme",
      "route": "/ressources/guides/combien-coute-un-agent-ia-pme",
      "index": 9,
      "label": "#9",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 9,
      "label": "#9",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 10,
      "label": "#10",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-projet-ia-pme.json",
      "slug": "cout-projet-ia-pme",
      "route": "/ressources/guides/cout-projet-ia-pme",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-projet-ia-pme.json",
      "slug": "cout-projet-ia-pme",
      "route": "/ressources/guides/cout-projet-ia-pme",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cout-projet-ia-pme.json",
      "slug": "cout-projet-ia-pme",
      "route": "/ressources/guides/cout-projet-ia-pme",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-projet-ia-pme.json",
      "slug": "cout-projet-ia-pme",
      "route": "/ressources/guides/cout-projet-ia-pme",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/deepseek.json",
      "slug": "deepseek",
      "route": "/ressources/guides/deepseek",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/deepseek.json",
      "slug": "deepseek",
      "route": "/ressources/guides/deepseek",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/deepseek.json",
      "slug": "deepseek",
      "route": "/ressources/guides/deepseek",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/deepseek.json",
      "slug": "deepseek",
      "route": "/ressources/guides/deepseek",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/deepseek.json",
      "slug": "deepseek",
      "route": "/ressources/guides/deepseek",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/devis-automatise.json",
      "slug": "devis-automatise",
      "route": "/ressources/guides/devis-automatise",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/devis-automatise.json",
      "slug": "devis-automatise",
      "route": "/ressources/guides/devis-automatise",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/exports-erp-assistant-ia.json",
      "slug": "exports-erp-assistant-ia",
      "route": "/ressources/guides/exports-erp-assistant-ia",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/exports-erp-assistant-ia.json",
      "slug": "exports-erp-assistant-ia",
      "route": "/ressources/guides/exports-erp-assistant-ia",
      "index": 5,
      "label": "#5",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/exports-erp-assistant-ia.json",
      "slug": "exports-erp-assistant-ia",
      "route": "/ressources/guides/exports-erp-assistant-ia",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/exports-erp-assistant-ia.json",
      "slug": "exports-erp-assistant-ia",
      "route": "/ressources/guides/exports-erp-assistant-ia",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/financement-formation-ia-opco.json",
      "slug": "financement-formation-ia-opco",
      "route": "/ressources/guides/financement-formation-ia-opco",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/financement-formation-ia-opco.json",
      "slug": "financement-formation-ia-opco",
      "route": "/ressources/guides/financement-formation-ia-opco",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/financement-formation-ia-opco.json",
      "slug": "financement-formation-ia-opco",
      "route": "/ressources/guides/financement-formation-ia-opco",
      "index": 10,
      "label": "#10",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/gemini.json",
      "slug": "gemini",
      "route": "/ressources/guides/gemini",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/gemini.json",
      "slug": "gemini",
      "route": "/ressources/guides/gemini",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/gemini.json",
      "slug": "gemini",
      "route": "/ressources/guides/gemini",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/gemini.json",
      "slug": "gemini",
      "route": "/ressources/guides/gemini",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/gemini.json",
      "slug": "gemini",
      "route": "/ressources/guides/gemini",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 5,
      "label": "#5",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 9,
      "label": "#9",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 11,
      "label": "#11",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 12,
      "label": "#12",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 13,
      "label": "#13",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 14,
      "label": "#14",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 15,
      "label": "#15",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 17,
      "label": "#17",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/ia-image-entreprise.json",
      "slug": "ia-image-entreprise",
      "route": "/ressources/guides/ia-image-entreprise",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ia-image-entreprise.json",
      "slug": "ia-image-entreprise",
      "route": "/ressources/guides/ia-image-entreprise",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ia-image-entreprise.json",
      "slug": "ia-image-entreprise",
      "route": "/ressources/guides/ia-image-entreprise",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/ia-image-entreprise.json",
      "slug": "ia-image-entreprise",
      "route": "/ressources/guides/ia-image-entreprise",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ia-image-entreprise.json",
      "slug": "ia-image-entreprise",
      "route": "/ressources/guides/ia-image-entreprise",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/ia-video-entreprise.json",
      "slug": "ia-video-entreprise",
      "route": "/ressources/guides/ia-video-entreprise",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ia-video-entreprise.json",
      "slug": "ia-video-entreprise",
      "route": "/ressources/guides/ia-video-entreprise",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ia-video-entreprise.json",
      "slug": "ia-video-entreprise",
      "route": "/ressources/guides/ia-video-entreprise",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/ia-video-entreprise.json",
      "slug": "ia-video-entreprise",
      "route": "/ressources/guides/ia-video-entreprise",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/installer-claude-code.json",
      "slug": "installer-claude-code",
      "route": "/ressources/guides/installer-claude-code",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/installer-claude-code.json",
      "slug": "installer-claude-code",
      "route": "/ressources/guides/installer-claude-code",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/installer-claude-code.json",
      "slug": "installer-claude-code",
      "route": "/ressources/guides/installer-claude-code",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/installer-claude-code.json",
      "slug": "installer-claude-code",
      "route": "/ressources/guides/installer-claude-code",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/installer-claude-code.json",
      "slug": "installer-claude-code",
      "route": "/ressources/guides/installer-claude-code",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/installer-claude-code.json",
      "slug": "installer-claude-code",
      "route": "/ressources/guides/installer-claude-code",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 12,
      "label": "#12",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 14,
      "label": "#14",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/llm-rag-dirigeant.json",
      "slug": "llm-rag-dirigeant",
      "route": "/ressources/guides/llm-rag-dirigeant",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/llm-rag-dirigeant.json",
      "slug": "llm-rag-dirigeant",
      "route": "/ressources/guides/llm-rag-dirigeant",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/llm-rag-dirigeant.json",
      "slug": "llm-rag-dirigeant",
      "route": "/ressources/guides/llm-rag-dirigeant",
      "index": 12,
      "label": "#12",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mcp-claude.json",
      "slug": "mcp-claude",
      "route": "/ressources/guides/mcp-claude",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mcp-claude.json",
      "slug": "mcp-claude",
      "route": "/ressources/guides/mcp-claude",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mcp-claude.json",
      "slug": "mcp-claude",
      "route": "/ressources/guides/mcp-claude",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mcp-claude.json",
      "slug": "mcp-claude",
      "route": "/ressources/guides/mcp-claude",
      "index": 11,
      "label": "#11",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mesurer-visibilite-ia-chatgpt.json",
      "slug": "mesurer-visibilite-ia-chatgpt",
      "route": "/ressources/guides/mesurer-visibilite-ia-chatgpt",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mesurer-visibilite-ia-chatgpt.json",
      "slug": "mesurer-visibilite-ia-chatgpt",
      "route": "/ressources/guides/mesurer-visibilite-ia-chatgpt",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mesurer-visibilite-ia-chatgpt.json",
      "slug": "mesurer-visibilite-ia-chatgpt",
      "route": "/ressources/guides/mesurer-visibilite-ia-chatgpt",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mesurer-visibilite-ia-chatgpt.json",
      "slug": "mesurer-visibilite-ia-chatgpt",
      "route": "/ressources/guides/mesurer-visibilite-ia-chatgpt",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mesurer-visibilite-ia-chatgpt.json",
      "slug": "mesurer-visibilite-ia-chatgpt",
      "route": "/ressources/guides/mesurer-visibilite-ia-chatgpt",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mistral-ai.json",
      "slug": "mistral-ai",
      "route": "/ressources/guides/mistral-ai",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mistral-ai.json",
      "slug": "mistral-ai",
      "route": "/ressources/guides/mistral-ai",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mistral-ai.json",
      "slug": "mistral-ai",
      "route": "/ressources/guides/mistral-ai",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mistral-ai.json",
      "slug": "mistral-ai",
      "route": "/ressources/guides/mistral-ai",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mistral-ai.json",
      "slug": "mistral-ai",
      "route": "/ressources/guides/mistral-ai",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mistral-ai.json",
      "slug": "mistral-ai",
      "route": "/ressources/guides/mistral-ai",
      "index": 12,
      "label": "#12",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mode-agent-chatgpt-agents-claude.json",
      "slug": "mode-agent-chatgpt-agents-claude",
      "route": "/ressources/guides/mode-agent-chatgpt-agents-claude",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mode-agent-chatgpt-agents-claude.json",
      "slug": "mode-agent-chatgpt-agents-claude",
      "route": "/ressources/guides/mode-agent-chatgpt-agents-claude",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mode-agent-chatgpt-agents-claude.json",
      "slug": "mode-agent-chatgpt-agents-claude",
      "route": "/ressources/guides/mode-agent-chatgpt-agents-claude",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mode-agent-chatgpt-agents-claude.json",
      "slug": "mode-agent-chatgpt-agents-claude",
      "route": "/ressources/guides/mode-agent-chatgpt-agents-claude",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mode-agent-chatgpt-agents-claude.json",
      "slug": "mode-agent-chatgpt-agents-claude",
      "route": "/ressources/guides/mode-agent-chatgpt-agents-claude",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-auto-heberge-rgpd.json",
      "slug": "n8n-auto-heberge-rgpd",
      "route": "/ressources/guides/n8n-auto-heberge-rgpd",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-auto-heberge-rgpd.json",
      "slug": "n8n-auto-heberge-rgpd",
      "route": "/ressources/guides/n8n-auto-heberge-rgpd",
      "index": 5,
      "label": "#5",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-auto-heberge-rgpd.json",
      "slug": "n8n-auto-heberge-rgpd",
      "route": "/ressources/guides/n8n-auto-heberge-rgpd",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-auto-heberge-rgpd.json",
      "slug": "n8n-auto-heberge-rgpd",
      "route": "/ressources/guides/n8n-auto-heberge-rgpd",
      "index": 11,
      "label": "#11",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 14,
      "label": "#14",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 15,
      "label": "#15",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/nod-n8n.json",
      "slug": "nod-n8n",
      "route": "/ressources/guides/nod-n8n",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/nod-n8n.json",
      "slug": "nod-n8n",
      "route": "/ressources/guides/nod-n8n",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/nod-n8n.json",
      "slug": "nod-n8n",
      "route": "/ressources/guides/nod-n8n",
      "index": 7,
      "label": "#7",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/nod-n8n.json",
      "slug": "nod-n8n",
      "route": "/ressources/guides/nod-n8n",
      "index": 10,
      "label": "#10",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 5,
      "label": "#5",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 12,
      "label": "#12",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 13,
      "label": "#13",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 15,
      "label": "#15",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/prompt-engineering-pme.json",
      "slug": "prompt-engineering-pme",
      "route": "/ressources/guides/prompt-engineering-pme",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/prompt-engineering-pme.json",
      "slug": "prompt-engineering-pme",
      "route": "/ressources/guides/prompt-engineering-pme",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/prompt-engineering-pme.json",
      "slug": "prompt-engineering-pme",
      "route": "/ressources/guides/prompt-engineering-pme",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/publicite-chatgpt.json",
      "slug": "publicite-chatgpt",
      "route": "/ressources/guides/publicite-chatgpt",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/publicite-chatgpt.json",
      "slug": "publicite-chatgpt",
      "route": "/ressources/guides/publicite-chatgpt",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/publicite-chatgpt.json",
      "slug": "publicite-chatgpt",
      "route": "/ressources/guides/publicite-chatgpt",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/publicite-chatgpt.json",
      "slug": "publicite-chatgpt",
      "route": "/ressources/guides/publicite-chatgpt",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/publicite-chatgpt.json",
      "slug": "publicite-chatgpt",
      "route": "/ressources/guides/publicite-chatgpt",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 10,
      "label": "#10",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 13,
      "label": "#13",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-logiciel-metier.json",
      "slug": "refonte-logiciel-metier",
      "route": "/ressources/guides/refonte-logiciel-metier",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-logiciel-metier.json",
      "slug": "refonte-logiciel-metier",
      "route": "/ressources/guides/refonte-logiciel-metier",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-logiciel-metier.json",
      "slug": "refonte-logiciel-metier",
      "route": "/ressources/guides/refonte-logiciel-metier",
      "index": 8,
      "label": "#8",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 12,
      "label": "#12",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 13,
      "label": "#13",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 14,
      "label": "#14",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 15,
      "label": "#15",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 16,
      "label": "#16",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/rgpd-agents-ia-checklist.json",
      "slug": "rgpd-agents-ia-checklist",
      "route": "/ressources/guides/rgpd-agents-ia-checklist",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/rgpd-agents-ia-checklist.json",
      "slug": "rgpd-agents-ia-checklist",
      "route": "/ressources/guides/rgpd-agents-ia-checklist",
      "index": 5,
      "label": "#5",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/rgpd-agents-ia-checklist.json",
      "slug": "rgpd-agents-ia-checklist",
      "route": "/ressources/guides/rgpd-agents-ia-checklist",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/rgpd-agents-ia-checklist.json",
      "slug": "rgpd-agents-ia-checklist",
      "route": "/ressources/guides/rgpd-agents-ia-checklist",
      "index": 7,
      "label": "#7",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/rgpd-agents-ia-checklist.json",
      "slug": "rgpd-agents-ia-checklist",
      "route": "/ressources/guides/rgpd-agents-ia-checklist",
      "index": 12,
      "label": "#12",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/roi-automatisation.json",
      "slug": "roi-automatisation",
      "route": "/ressources/guides/roi-automatisation",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/roi-automatisation.json",
      "slug": "roi-automatisation",
      "route": "/ressources/guides/roi-automatisation",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/roi-automatisation.json",
      "slug": "roi-automatisation",
      "route": "/ressources/guides/roi-automatisation",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/roi-automatisation.json",
      "slug": "roi-automatisation",
      "route": "/ressources/guides/roi-automatisation",
      "index": 10,
      "label": "#10",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/rpa-ou-agent-ia.json",
      "slug": "rpa-ou-agent-ia",
      "route": "/ressources/guides/rpa-ou-agent-ia",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/rpa-ou-agent-ia.json",
      "slug": "rpa-ou-agent-ia",
      "route": "/ressources/guides/rpa-ou-agent-ia",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/rpa-ou-agent-ia.json",
      "slug": "rpa-ou-agent-ia",
      "route": "/ressources/guides/rpa-ou-agent-ia",
      "index": 10,
      "label": "#10",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/second-cerveau-entreprise.json",
      "slug": "second-cerveau-entreprise",
      "route": "/ressources/guides/second-cerveau-entreprise",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/second-cerveau-entreprise.json",
      "slug": "second-cerveau-entreprise",
      "route": "/ressources/guides/second-cerveau-entreprise",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/second-cerveau-entreprise.json",
      "slug": "second-cerveau-entreprise",
      "route": "/ressources/guides/second-cerveau-entreprise",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/second-cerveau-entreprise.json",
      "slug": "second-cerveau-entreprise",
      "route": "/ressources/guides/second-cerveau-entreprise",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/second-cerveau-entreprise.json",
      "slug": "second-cerveau-entreprise",
      "route": "/ressources/guides/second-cerveau-entreprise",
      "index": 12,
      "label": "#12",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/taches-a-automatiser-pme.json",
      "slug": "taches-a-automatiser-pme",
      "route": "/ressources/guides/taches-a-automatiser-pme",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/taches-a-automatiser-pme.json",
      "slug": "taches-a-automatiser-pme",
      "route": "/ressources/guides/taches-a-automatiser-pme",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/taches-a-automatiser-pme.json",
      "slug": "taches-a-automatiser-pme",
      "route": "/ressources/guides/taches-a-automatiser-pme",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 11,
      "label": "#11",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 13,
      "label": "#13",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-qualification-leads.json",
      "slug": "agent-qualification-leads",
      "route": "/services/agent-qualification-leads",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-traitement-documents.json",
      "slug": "agent-traitement-documents",
      "route": "/services/agent-traitement-documents",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agent-vocal-ia.json",
      "slug": "agent-vocal-ia",
      "route": "/services/agent-vocal-ia",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agent-vocal-ia.json",
      "slug": "agent-vocal-ia",
      "route": "/services/agent-vocal-ia",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 4,
      "label": "#4",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 9,
      "label": "#9",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source.json",
      "slug": "agents-ia-open-source",
      "route": "/services/agents-ia-open-source",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source.json",
      "slug": "agents-ia-open-source",
      "route": "/services/agents-ia-open-source",
      "index": 5,
      "label": "#5",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/audit-seo-technique.json",
      "slug": "audit-seo-technique",
      "route": "/services/audit-seo-technique",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/automatisation-reseaux-sociaux.json",
      "slug": "automatisation-reseaux-sociaux",
      "route": "/services/automatisation-reseaux-sociaux",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/automatisations.json",
      "slug": "automatisations",
      "route": "/services/automatisations",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisations.json",
      "slug": "automatisations",
      "route": "/services/automatisations",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/automatisations.json",
      "slug": "automatisations",
      "route": "/services/automatisations",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisations.json",
      "slug": "automatisations",
      "route": "/services/automatisations",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/back-office-sur-mesure.json",
      "slug": "back-office-sur-mesure",
      "route": "/services/back-office-sur-mesure",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/base-de-connaissance-ia.json",
      "slug": "base-de-connaissance-ia",
      "route": "/services/base-de-connaissance-ia",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/base-de-connaissance-ia.json",
      "slug": "base-de-connaissance-ia",
      "route": "/services/base-de-connaissance-ia",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/base-de-connaissance-ia.json",
      "slug": "base-de-connaissance-ia",
      "route": "/services/base-de-connaissance-ia",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/base-de-connaissance-ia.json",
      "slug": "base-de-connaissance-ia",
      "route": "/services/base-de-connaissance-ia",
      "index": 9,
      "label": "#9",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding.json",
      "slug": "branding",
      "route": "/services/branding",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting/centralisation-donnees.json",
      "slug": "centralisation-donnees",
      "route": "/services/centralisation-donnees",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/branding/charte-graphique-brand-book.json",
      "slug": "charte-graphique-brand-book",
      "route": "/services/charte-graphique-brand-book",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/cold-email-b2b.json",
      "slug": "cold-email-b2b",
      "route": "/services/cold-email-b2b",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 9,
      "label": "#9",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing.json",
      "slug": "crm-scoring-routing",
      "route": "/services/crm-scoring-routing",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/developpement-sur-mesure.json",
      "slug": "developpement-sur-mesure",
      "route": "/services/developpement-sur-mesure",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/developpement-sur-mesure.json",
      "slug": "developpement-sur-mesure",
      "route": "/services/developpement-sur-mesure",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting.json",
      "slug": "donnees-reporting",
      "route": "/services/donnees-reporting",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting.json",
      "slug": "donnees-reporting",
      "route": "/services/donnees-reporting",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting.json",
      "slug": "donnees-reporting",
      "route": "/services/donnees-reporting",
      "index": 5,
      "label": "#5",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/erp-crm-sur-mesure.json",
      "slug": "erp-crm-sur-mesure",
      "route": "/services/erp-crm-sur-mesure",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/erp-crm-sur-mesure.json",
      "slug": "erp-crm-sur-mesure",
      "route": "/services/erp-crm-sur-mesure",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/ia-marketing.json",
      "slug": "ia-marketing",
      "route": "/services/ia-marketing",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/ia-marketing.json",
      "slug": "ia-marketing",
      "route": "/services/ia-marketing",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/branding/identite-de-marque.json",
      "slug": "identite-de-marque",
      "route": "/services/identite-de-marque",
      "index": 7,
      "label": "#7",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/implementation-ia-pme.json",
      "slug": "implementation-ia-pme",
      "route": "/services/implementation-ia-pme",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/implementation-ia-pme.json",
      "slug": "implementation-ia-pme",
      "route": "/services/implementation-ia-pme",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-chatgpt-openai.json",
      "slug": "integration-chatgpt-openai",
      "route": "/services/integration-chatgpt-openai",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-hermes-agent.json",
      "slug": "integration-hermes-agent",
      "route": "/services/integration-hermes-agent",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-hermes-agent.json",
      "slug": "integration-hermes-agent",
      "route": "/services/integration-hermes-agent",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-mistral-ai.json",
      "slug": "integration-mistral-ai",
      "route": "/services/integration-mistral-ai",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-openclaw.json",
      "slug": "integration-openclaw",
      "route": "/services/integration-openclaw",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-openclaw.json",
      "slug": "integration-openclaw",
      "route": "/services/integration-openclaw",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels.json",
      "slug": "landing-pages-tunnels",
      "route": "/services/landing-pages-tunnels",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/licences-claude-team-enterprise.json",
      "slug": "licences-claude-team-enterprise",
      "route": "/services/licences-claude-team-enterprise",
      "index": 4,
      "label": "#4",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/lovable.json",
      "slug": "lovable",
      "route": "/services/lovable",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/mvp-saas.json",
      "slug": "mvp-saas",
      "route": "/services/mvp-saas",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/mvp-saas.json",
      "slug": "mvp-saas",
      "route": "/services/mvp-saas",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/branding/naming-et-positionnement.json",
      "slug": "naming-et-positionnement",
      "route": "/services/naming-et-positionnement",
      "index": 7,
      "label": "#7",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/portail-client.json",
      "slug": "portail-client",
      "route": "/services/portail-client",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/portail-client.json",
      "slug": "portail-client",
      "route": "/services/portail-client",
      "index": 7,
      "label": "#7",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee.json",
      "slug": "prospection-automatisee",
      "route": "/services/prospection-automatisee",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/prospection-linkedin.json",
      "slug": "prospection-linkedin",
      "route": "/services/prospection-linkedin",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/redaction-seo-contenu.json",
      "slug": "redaction-seo-contenu",
      "route": "/services/redaction-seo-contenu",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/referencement-ia.json",
      "slug": "referencement-ia",
      "route": "/services/referencement-ia",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/referencement-ia.json",
      "slug": "referencement-ia",
      "route": "/services/referencement-ia",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/refonte-de-marque.json",
      "slug": "refonte-de-marque",
      "route": "/services/refonte-de-marque",
      "index": 7,
      "label": "#7",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/seo-local.json",
      "slug": "seo-local",
      "route": "/services/seo-local",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi.json",
      "slug": "sequences-de-suivi",
      "route": "/services/sequences-de-suivi",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/shopify.json",
      "slug": "shopify",
      "route": "/services/shopify",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/shopify.json",
      "slug": "shopify",
      "route": "/services/shopify",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia.json",
      "slug": "site-web-ia",
      "route": "/services/site-web-ia",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/social-selling-ia.json",
      "slug": "social-selling-ia",
      "route": "/services/social-selling-ia",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/sur-mesure.json",
      "slug": "sur-mesure-headless",
      "route": "/services/sur-mesure-headless",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/webflow.json",
      "slug": "webflow",
      "route": "/services/webflow",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/wordpress.json",
      "slug": "wordpress",
      "route": "/services/wordpress",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/wordpress.json",
      "slug": "wordpress",
      "route": "/services/wordpress",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/wordpress.json",
      "slug": "wordpress",
      "route": "/services/wordpress",
      "index": 8,
      "label": "#8",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/agents-ia.json",
      "slug": "agents-ia",
      "route": "src/content/formations/agents-ia.json",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/agents-ia.json",
      "slug": "agents-ia",
      "route": "src/content/formations/agents-ia.json",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/agents-ia.json",
      "slug": "agents-ia",
      "route": "src/content/formations/agents-ia.json",
      "index": 12,
      "label": "#12",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/automatisation.json",
      "slug": "automatisation",
      "route": "src/content/formations/automatisation.json",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/automatisation.json",
      "slug": "automatisation",
      "route": "src/content/formations/automatisation.json",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/automatisation.json",
      "slug": "automatisation",
      "route": "src/content/formations/automatisation.json",
      "index": 7,
      "label": "#7",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/chatgpt.json",
      "slug": "chatgpt",
      "route": "src/content/formations/chatgpt.json",
      "index": 9,
      "label": "#9",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/claude-code.json",
      "slug": "claude-code",
      "route": "src/content/formations/claude-code.json",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/claude-code.json",
      "slug": "claude-code",
      "route": "src/content/formations/claude-code.json",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/claude.json",
      "slug": "claude",
      "route": "src/content/formations/claude.json",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/ia-entreprise.json",
      "slug": "ia-entreprise",
      "route": "src/content/formations/ia-entreprise.json",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/ia-entreprise.json",
      "slug": "ia-entreprise",
      "route": "src/content/formations/ia-entreprise.json",
      "index": 6,
      "label": "#6",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/ia-entreprise.json",
      "slug": "ia-entreprise",
      "route": "src/content/formations/ia-entreprise.json",
      "index": 12,
      "label": "#12",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/ia-hotellerie-restauration.json",
      "slug": "ia-hotellerie-restauration",
      "route": "src/content/formations/ia-hotellerie-restauration.json",
      "index": 4,
      "label": "#4",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/ia-hotellerie-restauration.json",
      "slug": "ia-hotellerie-restauration",
      "route": "src/content/formations/ia-hotellerie-restauration.json",
      "index": 5,
      "label": "#5",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/ia-hotellerie-restauration.json",
      "slug": "ia-hotellerie-restauration",
      "route": "src/content/formations/ia-hotellerie-restauration.json",
      "index": 11,
      "label": "#11",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/index.json",
      "slug": "formations",
      "route": "src/content/formations/index.json",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/make.json",
      "slug": "make",
      "route": "src/content/formations/make.json",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/make.json",
      "slug": "make",
      "route": "src/content/formations/make.json",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/make.json",
      "slug": "make",
      "route": "src/content/formations/make.json",
      "index": 12,
      "label": "#12",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/n8n.json",
      "slug": "n8n",
      "route": "src/content/formations/n8n.json",
      "index": 5,
      "label": "#5",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/n8n.json",
      "slug": "n8n",
      "route": "src/content/formations/n8n.json",
      "index": 6,
      "label": "#6",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/n8n.json",
      "slug": "n8n",
      "route": "src/content/formations/n8n.json",
      "index": 12,
      "label": "#12",
      "background": "paper"
    }
  ],
  "editorial-table-block": [
    {
      "collection": "cas-usages",
      "file": "cas-usages/finance-comptabilite.json",
      "slug": "finance-comptabilite",
      "route": "/cas-usages/finance-comptabilite",
      "index": 2,
      "label": "Où l’IA rapporte en comptabilité, et où elle expose",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/rh.json",
      "slug": "rh",
      "route": "/cas-usages/rh",
      "index": 3,
      "label": "Les tâches RH, de la plus sûre à la plus risquée",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/support-sav.json",
      "slug": "support-sav",
      "route": "/cas-usages/support-sav",
      "index": 2,
      "label": "Les tâches du support, classées par rentabilité probable et par risque",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/chatgpt-claude-gemini-perplexity-pme.json",
      "slug": "chatgpt-claude-gemini-perplexity-pme",
      "route": "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme",
      "index": 2,
      "label": "Rédiger, rechercher, analyser un fichier, connecter ses outils : ce que chaque offre d'équipe documente",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/chatgpt-claude-gemini-perplexity-pme.json",
      "slug": "chatgpt-claude-gemini-perplexity-pme",
      "route": "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme",
      "index": 4,
      "label": "Combien coûte une offre d'équipe chez chaque éditeur ?",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/chatgpt-claude-gemini-perplexity-pme.json",
      "slug": "chatgpt-claude-gemini-perplexity-pme",
      "route": "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme",
      "index": 5,
      "label": "Le même effectif de dix personnes, cinq offres",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/chatgpt-claude-gemini-perplexity-pme.json",
      "slug": "chatgpt-claude-gemini-perplexity-pme",
      "route": "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme",
      "index": 6,
      "label": "Entraînement et conservation : ce que chaque éditeur écrit",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/chatgpt-claude-gemini-perplexity-pme.json",
      "slug": "chatgpt-claude-gemini-perplexity-pme",
      "route": "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme",
      "index": 8,
      "label": "Quel outil dans quel cas ?",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 11,
      "label": "Ce qui peut changer vite",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-platform-vs-openai-platform.json",
      "slug": "claude-platform-vs-openai-platform",
      "route": "/ressources/comparatifs/claude-platform-vs-openai-platform",
      "index": 4,
      "label": "Claude Platform et OpenAI Platform, critère par critère",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 11,
      "label": "Ce qui a bougé chez Claude et ChatGPT, et ce que ça change",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/crm-sur-mesure-vs-crm-du-marche.json",
      "slug": "crm-sur-mesure-vs-crm-du-marche",
      "route": "/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche",
      "index": 3,
      "label": "CRM du marché, troisième voie, CRM sur mesure : critère par critère",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/formateur-ia-organisme-freelance-agence.json",
      "slug": "formateur-ia-organisme-freelance-agence",
      "route": "/ressources/comparatifs/formateur-ia-organisme-freelance-agence",
      "index": 2,
      "label": "Organisme, indépendant, agence : cinq critères pour comparer",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/geo-vs-seo.json",
      "slug": "geo-vs-seo",
      "route": "/ressources/comparatifs/geo-vs-seo",
      "index": 3,
      "label": "GEO et SEO, critère par critère",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/geo-vs-seo.json",
      "slug": "geo-vs-seo",
      "route": "/ressources/comparatifs/geo-vs-seo",
      "index": 5,
      "label": "Six situations, six verdicts",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/logiciel-gestion-chantier-btp.json",
      "slug": "logiciel-gestion-chantier-btp",
      "route": "/ressources/comparatifs/logiciel-gestion-chantier-btp",
      "index": 3,
      "label": "Qui vise quoi, et ce que chaque éditeur affiche",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/logiciel-gestion-chantier-btp.json",
      "slug": "logiciel-gestion-chantier-btp",
      "route": "/ressources/comparatifs/logiciel-gestion-chantier-btp",
      "index": 4,
      "label": "Devis, planning, mobile, situations, compta : ce que chaque logiciel décrit",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/lovable-vs-developpement-sur-mesure.json",
      "slug": "lovable-vs-developpement-sur-mesure",
      "route": "/ressources/comparatifs/lovable-vs-developpement-sur-mesure",
      "index": 2,
      "label": "Les prix de Lovable, tels que l'éditeur les publie",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/lovable-vs-developpement-sur-mesure.json",
      "slug": "lovable-vs-developpement-sur-mesure",
      "route": "/ressources/comparatifs/lovable-vs-developpement-sur-mesure",
      "index": 4,
      "label": "Propriété, accès, sécurité, base de données, évolutions : ce que chaque voie documente",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/meilleurs-crm-pme.json",
      "slug": "meilleurs-crm-pme",
      "route": "/ressources/comparatifs/meilleurs-crm-pme",
      "index": 3,
      "label": "HubSpot, Pipedrive, Salesforce : critère par critère",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/mistral-vs-claude-pme.json",
      "slug": "mistral-vs-claude-pme",
      "route": "/ressources/comparatifs/mistral-vs-claude-pme",
      "index": 3,
      "label": "Mistral AI vs Claude : hébergement, données, prix, modèles",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/mistral-vs-claude-pme.json",
      "slug": "mistral-vs-claude-pme",
      "route": "/ressources/comparatifs/mistral-vs-claude-pme",
      "index": 7,
      "label": "Le même scénario d'API chez Mistral AI et chez Claude",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/mistral-vs-claude-pme.json",
      "slug": "mistral-vs-claude-pme",
      "route": "/ressources/comparatifs/mistral-vs-claude-pme",
      "index": 9,
      "label": "Ce que chaque éditeur annonce, tâche par tâche",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make.json",
      "slug": "n8n-vs-make",
      "route": "/ressources/comparatifs/n8n-vs-make",
      "index": 2,
      "label": "n8n vs Make, critère par critère",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make-vs-zapier.json",
      "slug": "n8n-vs-make-vs-zapier",
      "route": "/ressources/comparatifs/n8n-vs-make-vs-zapier",
      "index": 2,
      "label": "n8n, Make et Zapier, critère par critère",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/accompagnement-ia-pme.json",
      "slug": "accompagnement-ia-pme",
      "route": "/ressources/guides/accompagnement-ia-pme",
      "index": 4,
      "label": "Quelles formes d'accompagnement IA existe-t-il, et où s'arrêter ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 3,
      "label": "Assistant, automatisation, agent IA : le tableau pour les distinguer",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 9,
      "label": "Ce que coûte l'usage : la même tâche en automatisation et en agent",
      "variant": "editorial",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 10,
      "label": "Cinq pannes d'agent, comment on les voit, et le garde-fou",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 4,
      "label": "De quoi se compose l'architecture d'un agent IA de service client ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 9,
      "label": "Que mesurer pour juger un agent IA de service client, et comment ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/ai-act-pme-calendrier.json",
      "slug": "ai-act-pme-calendrier",
      "route": "/ressources/guides/ai-act-pme-calendrier",
      "index": 5,
      "label": "Le calendrier de l'AI Act, date par date",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/aides-financement-projet-ia.json",
      "slug": "aides-financement-projet-ia",
      "route": "/ressources/guides/aides-financement-projet-ia",
      "index": 4,
      "label": "Quels dispositifs existent pour un projet IA en octobre 2026 ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/aides-financement-projet-ia.json",
      "slug": "aides-financement-projet-ia",
      "route": "/ressources/guides/aides-financement-projet-ia",
      "index": 9,
      "label": "Quel projet ouvre droit au crédit d'impôt innovation ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 5,
      "label": "Bloc 1 : les robots peuvent-ils lire vos pages ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 11,
      "label": "Que faire de ce que vous avez relevé ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-comptable.json",
      "slug": "automatisation-comptable",
      "route": "/ressources/guides/automatisation-comptable",
      "index": 4,
      "label": "Ce que l'outil fait, ce qui reste à une personne",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 4,
      "label": "Quand recevoir, quand émettre, selon la taille de l'entreprise ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 11,
      "label": "Ce que chaque outil affiche pour une facture fournisseur",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 17,
      "label": "Exemple : 150 factures par mois",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 3,
      "label": "Quelles rubriques écrire, et qu'en laisser à l'agence ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 6,
      "label": "Un brief complet à copier et à remplir, pour une PME de services",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 8,
      "label": "Comment comparer les devis reçus avec votre cahier des charges ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 10,
      "label": "Quand choisir quoi : statique, hybride, serveur, CMS, WordPress, Webflow, Lovable",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 14,
      "label": "Combien coûte un site chez Waimia, selon votre taille ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatbot-transparence-article-50.json",
      "slug": "chatbot-transparence-article-50",
      "route": "/ressources/guides/chatbot-transparence-article-50",
      "index": 4,
      "label": "Les quatre obligations de l'article 50, et qui doit agir",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatbot-transparence-article-50.json",
      "slug": "chatbot-transparence-article-50",
      "route": "/ressources/guides/chatbot-transparence-article-50",
      "index": 5,
      "label": "Chatbot d'éditeur ou agent sur mesure : qui doit prévoir l'annonce ?",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatbot-transparence-article-50.json",
      "slug": "chatbot-transparence-article-50",
      "route": "/ressources/guides/chatbot-transparence-article-50",
      "index": 7,
      "label": "Quoi écrire selon le canal",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 5,
      "label": "Les modèles de ChatGPT et l'endroit où ils servent",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 10,
      "label": "Entraînement des modèles : trois situations",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-business.json",
      "slug": "chatgpt-business",
      "route": "/ressources/guides/chatgpt-business",
      "index": 5,
      "label": "Siège Standard ou siège Premium : ce qui change",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 6,
      "label": "Disponibilité, prix, limites d'usage : ce que disent les pages d'OpenAI",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 12,
      "label": "Dots, Duet, agent sur mesure ou moteur ouvert : qui fait quoi",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 4,
      "label": "Agence IA, freelance, cabinet, éditeur, équipe interne : le comparatif honnête",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 7,
      "label": "La grille de décision : dix critères, trois éliminatoires",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 9,
      "label": "Agence IA en France : huit agences comparées sur ce qu'elles publient",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 15,
      "label": "Huit points à écrire dans le devis ou le contrat",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-api.json",
      "slug": "claude-api",
      "route": "/ressources/guides/claude-api",
      "index": 6,
      "label": "Quel modèle appeler, à quel prix par million de jetons ?",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-api.json",
      "slug": "claude-api",
      "route": "/ressources/guides/claude-api",
      "index": 8,
      "label": "Abonnement Claude ou API Claude : ce qui change",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 4,
      "label": "Dix fonctions de Claude Code, et à quoi elles servent en entreprise",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 8,
      "label": "Où Claude Code est inclus, et à quel prix",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 12,
      "label": "Trois façons de démarrer avec Claude Code, et quand chacune est la bonne",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-mods.json",
      "slug": "claude-code-mods",
      "route": "/ressources/guides/claude-code-mods",
      "index": 4,
      "label": "Mod, hook de paramètres, skill ou serveur MCP",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-mods.json",
      "slug": "claude-code-mods",
      "route": "/ressources/guides/claude-code-mods",
      "index": 7,
      "label": "Où un mod s'exécute, et où il dessine",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 5,
      "label": "Claude Cowork avant et après la fusion",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 9,
      "label": "Claude Cowork prix : inclus dans les offres payantes",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 3,
      "label": "Idées reçues sur Claude Design, corrigées",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 7,
      "label": "Claude Design prix : inclus dans les offres de Claude",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 9,
      "label": "Quatre usages concrets en PME, et ce qui reste à faire",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-desktop.json",
      "slug": "claude-desktop",
      "route": "/ressources/guides/claude-desktop",
      "index": 4,
      "label": "Ce que Claude Desktop change par rapport au navigateur",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 5,
      "label": "Duet, Claude, Cowork, Managed Agents : qui fait quoi",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 12,
      "label": "Que faire en attendant l'accès : quatre voies",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-en-panne.json",
      "slug": "claude-en-panne",
      "route": "/ressources/guides/claude-en-panne",
      "index": 4,
      "label": "Panne, surcharge ou limite d'usage : quel message avez-vous ?",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-finance-pme.json",
      "slug": "claude-finance-pme",
      "route": "/ressources/guides/claude-finance-pme",
      "index": 5,
      "label": "Quelles tâches financières confier à quel produit Claude, et qui valide ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 6,
      "label": "Prix de chaque offre Claude, ligne par ligne",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 14,
      "label": "Fonctionnalités, administration et données : la matrice par offre",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 5,
      "label": "Les 12 commandes du plugin et ce qu'elles valent en France",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 8,
      "label": "Pennylane, Qonto, Sage, PayFit : qui se branche à Claude",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-gratuit.json",
      "slug": "claude-gratuit",
      "route": "/ressources/guides/claude-gratuit",
      "index": 4,
      "label": "Qu'est-ce qui change entre Claude gratuit et Claude Pro ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 4,
      "label": "Huit endroits où l'on croise Claude, du navigateur à Slack",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 17,
      "label": "Formation Waimia, ressources gratuites ou session inter-entreprises : comment choisir",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-in-chrome-entreprise.json",
      "slug": "claude-in-chrome-entreprise",
      "route": "/ressources/guides/claude-in-chrome-entreprise",
      "index": 4,
      "label": "Quels réglages d'administration, et quelle valeur de départ ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-managed-agents.json",
      "slug": "claude-managed-agents",
      "route": "/ressources/guides/claude-managed-agents",
      "index": 5,
      "label": "Managed Agents, API Messages ou Agent SDK : quelle différence ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-managed-agents.json",
      "slug": "claude-managed-agents",
      "route": "/ressources/guides/claude-managed-agents",
      "index": 8,
      "label": "Quels sont les postes de coût de Managed Agents ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 5,
      "label": "Les cinq briques d'un plugin et où chacune fonctionne",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 7,
      "label": "Six usages concrets en PME, plugin par plugin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 13,
      "label": "Cinq usages qui se mesurent vite",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 24,
      "label": "Ce que chaque option demande, et ce qu'elle coûte",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 5,
      "label": "Entraînement, rétention, contrat : offre par offre",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 7,
      "label": "Registre, analyse d'impact, politique d'usage, DPA : ce que chacun fait",
      "variant": "editorial",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 9,
      "label": "Quatre surfaces, quatre façons d'installer et de partager",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 12,
      "label": "Six exemples concrets, avec ce qu'il faut leur donner",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-tpe.json",
      "slug": "claude-tpe",
      "route": "/ressources/guides/claude-tpe",
      "index": 4,
      "label": "Quel compte Claude pour quelle situation de TPE ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/combien-coute-un-agent-ia-pme.json",
      "slug": "combien-coute-un-agent-ia-pme",
      "route": "/ressources/guides/combien-coute-un-agent-ia-pme",
      "index": 4,
      "label": "Ce qui compose le prix d'un agent IA",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/combien-coute-un-agent-ia-pme.json",
      "slug": "combien-coute-un-agent-ia-pme",
      "route": "/ressources/guides/combien-coute-un-agent-ia-pme",
      "index": 7,
      "label": "Trois budgets mensuels de fonctionnement, hypothèses écrites",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 5,
      "label": "La grille des offres Claude, en dollars",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 8,
      "label": "Les heures par poste, pour bâtir un premier budget",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 11,
      "label": "Les trois exemples côte à côte, sans les additionner",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cout-projet-ia-pme.json",
      "slug": "cout-projet-ia-pme",
      "route": "/ressources/guides/cout-projet-ia-pme",
      "index": 4,
      "label": "Quels sont les postes de coût d'un projet IA ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cout-projet-ia-pme.json",
      "slug": "cout-projet-ia-pme",
      "route": "/ressources/guides/cout-projet-ia-pme",
      "index": 6,
      "label": "Quels sont les ordres de grandeur publics des licences, API et hébergement ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cout-projet-ia-pme.json",
      "slug": "cout-projet-ia-pme",
      "route": "/ressources/guides/cout-projet-ia-pme",
      "index": 7,
      "label": "Combien coûte l'accompagnement de Waimia ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-projet-ia-pme.json",
      "slug": "cout-projet-ia-pme",
      "route": "/ressources/guides/cout-projet-ia-pme",
      "index": 10,
      "label": "Quel tableau remplir pour chiffrer votre projet ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/deepseek.json",
      "slug": "deepseek",
      "route": "/ressources/guides/deepseek",
      "index": 4,
      "label": "Flash ou Pro : versions, contexte, prix et poids ouverts",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/deepseek.json",
      "slug": "deepseek",
      "route": "/ressources/guides/deepseek",
      "index": 7,
      "label": "Application, API, poids ouverts : où vos données se posent",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/devis-automatise.json",
      "slug": "devis-automatise",
      "route": "/ressources/guides/devis-automatise",
      "index": 5,
      "label": "Quatre façons d'automatiser un devis, et le cas qui correspond à chacune",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/exports-erp-assistant-ia.json",
      "slug": "exports-erp-assistant-ia",
      "route": "/ressources/guides/exports-erp-assistant-ia",
      "index": 3,
      "label": "Les sept exports qui couvrent l'essentiel d'une PME industrielle",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/financement-formation-ia-opco.json",
      "slug": "financement-formation-ia-opco",
      "route": "/ressources/guides/financement-formation-ia-opco",
      "index": 6,
      "label": "Chaque fait, sa source, sa date",
      "variant": "default",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/gemini.json",
      "slug": "gemini",
      "route": "/ressources/guides/gemini",
      "index": 4,
      "label": "Sept façons d'obtenir Gemini, et ce que chacune contient",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/gemini.json",
      "slug": "gemini",
      "route": "/ressources/guides/gemini",
      "index": 7,
      "label": "Combien de temps Gemini garde vos échanges",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 6,
      "label": "Grok 4.7 d'abord, puis les modèles d'image, de vidéo et de voix",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 7,
      "label": "Offres et prix : de 0 à 200 $ par mois, puis les offres d'équipe",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 10,
      "label": "Où vont vos données : une réponse par porte d'entrée",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 4,
      "label": "Ce qu'il faut pour faire tourner Hermes",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 10,
      "label": "Les postes de coût d'Hermes, un par un",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/ia-image-entreprise.json",
      "slug": "ia-image-entreprise",
      "route": "/ressources/guides/ia-image-entreprise",
      "index": 4,
      "label": "Six générateurs d'images, et ce que chaque éditeur dit de vos droits et de vos données",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/ia-video-entreprise.json",
      "slug": "ia-video-entreprise",
      "route": "/ressources/guides/ia-video-entreprise",
      "index": 4,
      "label": "Quatre éditeurs, trois familles : ce que leurs pages affichent",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/installer-claude-code.json",
      "slug": "installer-claude-code",
      "route": "/ressources/guides/installer-claude-code",
      "index": 4,
      "label": "Quelle méthode d'installation choisir",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/installer-claude-code.json",
      "slug": "installer-claude-code",
      "route": "/ressources/guides/installer-claude-code",
      "index": 9,
      "label": "Les autres erreurs courantes",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 6,
      "label": "Les services démarrés par la commande en une ligne",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/llm-rag-dirigeant.json",
      "slug": "llm-rag-dirigeant",
      "route": "/ressources/guides/llm-rag-dirigeant",
      "index": 3,
      "label": "LLM, contexte, hallucination, RAG : le tableau",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/llm-rag-dirigeant.json",
      "slug": "llm-rag-dirigeant",
      "route": "/ressources/guides/llm-rag-dirigeant",
      "index": 6,
      "label": "Modèle seul, documents dans le contexte, RAG ou fine-tuning",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/llm-rag-dirigeant.json",
      "slug": "llm-rag-dirigeant",
      "route": "/ressources/guides/llm-rag-dirigeant",
      "index": 9,
      "label": "Ce que coûte un RAG : les repères publics, datés",
      "variant": "editorial",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/llm-rag-dirigeant.json",
      "slug": "llm-rag-dirigeant",
      "route": "/ressources/guides/llm-rag-dirigeant",
      "index": 10,
      "label": "Cinq limites d'un RAG, et la parade",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mcp-claude.json",
      "slug": "mcp-claude",
      "route": "/ressources/guides/mcp-claude",
      "index": 4,
      "label": "Intégration classique ou serveur MCP",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mcp-claude.json",
      "slug": "mcp-claude",
      "route": "/ressources/guides/mcp-claude",
      "index": 10,
      "label": "MCP dans les plateformes de Claude et d'OpenAI",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mesurer-visibilite-ia-chatgpt.json",
      "slug": "mesurer-visibilite-ia-chatgpt",
      "route": "/ressources/guides/mesurer-visibilite-ia-chatgpt",
      "index": 6,
      "label": "Quel relevé mesure quoi, et que ne dit-il pas ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mistral-ai.json",
      "slug": "mistral-ai",
      "route": "/ressources/guides/mistral-ai",
      "index": 5,
      "label": "Les modèles de Mistral AI : licence, prix et date de retrait",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mistral-ai.json",
      "slug": "mistral-ai",
      "route": "/ressources/guides/mistral-ai",
      "index": 7,
      "label": "Free, Pro, Team et Enterprise : ce que contient chaque abonnement",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mode-agent-chatgpt-agents-claude.json",
      "slug": "mode-agent-chatgpt-agents-claude",
      "route": "/ressources/guides/mode-agent-chatgpt-agents-claude",
      "index": 5,
      "label": "ChatGPT Work et Claude : qui fait quoi",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-auto-heberge-rgpd.json",
      "slug": "n8n-auto-heberge-rgpd",
      "route": "/ressources/guides/n8n-auto-heberge-rgpd",
      "index": 4,
      "label": "n8n Cloud et n8n auto-hébergé : qui porte quoi",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 4,
      "label": "Les offres n8n, ligne par ligne",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 7,
      "label": "Les cinq postes de coût d'une automatisation n8n",
      "variant": "editorial",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 10,
      "label": "Trois budgets mensuels de fonctionnement, hypothèses écrites",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/nod-n8n.json",
      "slug": "nod-n8n",
      "route": "/ressources/guides/nod-n8n",
      "index": 5,
      "label": "Nod, workflow n8n, ou les deux : qui fait quoi",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 4,
      "label": "Ce qu'il faut pour faire tourner OpenClaw",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/prompt-engineering-pme.json",
      "slug": "prompt-engineering-pme",
      "route": "/ressources/guides/prompt-engineering-pme",
      "index": 4,
      "label": "Ce que disent Anthropic et OpenAI, élément par élément",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/prompt-engineering-pme.json",
      "slug": "prompt-engineering-pme",
      "route": "/ressources/guides/prompt-engineering-pme",
      "index": 7,
      "label": "Un gabarit par fonction de l'entreprise",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/publicite-chatgpt.json",
      "slug": "publicite-chatgpt",
      "route": "/ressources/guides/publicite-chatgpt",
      "index": 4,
      "label": "Les comptes ChatGPT qui voient une annonce",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 4,
      "label": "Quels sont les modèles Claude actuels ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 7,
      "label": "Pour quelle tâche choisir Opus, Sonnet ou Haiku ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 9,
      "label": "Que coûte le classement de 1 000 e-mails selon le modèle ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 11,
      "label": "Quels modèles Claude sont accessibles dans chaque offre ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-logiciel-metier.json",
      "slug": "refonte-logiciel-metier",
      "route": "/ressources/guides/refonte-logiciel-metier",
      "index": 3,
      "label": "Garder, réécrire par morceaux, remplacer : ce que chaque voie suppose",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-logiciel-metier.json",
      "slug": "refonte-logiciel-metier",
      "route": "/ressources/guides/refonte-logiciel-metier",
      "index": 5,
      "label": "Que faire de chaque module : valeur métier et état du code",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 5,
      "label": "Corriger, refondre ou migrer : ce que chaque option touche",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/rgpd-agents-ia-checklist.json",
      "slug": "rgpd-agents-ia-checklist",
      "route": "/ressources/guides/rgpd-agents-ia-checklist",
      "index": 4,
      "label": "RGPD et agent IA : ce que dit le texte, ce que vous faites",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/roi-automatisation.json",
      "slug": "roi-automatisation",
      "route": "/ressources/guides/roi-automatisation",
      "index": 5,
      "label": "Le coût complet : six postes, dont trois qu'on oublie",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/roi-automatisation.json",
      "slug": "roi-automatisation",
      "route": "/ressources/guides/roi-automatisation",
      "index": 7,
      "label": "Exemple illustratif : la saisie de factures fournisseurs",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/roi-automatisation.json",
      "slug": "roi-automatisation",
      "route": "/ressources/guides/roi-automatisation",
      "index": 9,
      "label": "Le tableau de calcul, ligne par ligne",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/rpa-ou-agent-ia.json",
      "slug": "rpa-ou-agent-ia",
      "route": "/ressources/guides/rpa-ou-agent-ia",
      "index": 3,
      "label": "RPA, automatisation par API, agent IA : le tableau pour les distinguer",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/rpa-ou-agent-ia.json",
      "slug": "rpa-ou-agent-ia",
      "route": "/ressources/guides/rpa-ou-agent-ia",
      "index": 5,
      "label": "Ce que coûte le RPA : Power Automate et UiPath",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/rpa-ou-agent-ia.json",
      "slug": "rpa-ou-agent-ia",
      "route": "/ressources/guides/rpa-ou-agent-ia",
      "index": 7,
      "label": "Votre situation, l'outil à essayer en premier",
      "variant": "editorial",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/second-cerveau-entreprise.json",
      "slug": "second-cerveau-entreprise",
      "route": "/ressources/guides/second-cerveau-entreprise",
      "index": 5,
      "label": "Notes, projet Claude ou base indexée : lequel pour quel besoin ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/taches-a-automatiser-pme.json",
      "slug": "taches-a-automatiser-pme",
      "route": "/ressources/guides/taches-a-automatiser-pme",
      "index": 5,
      "label": "Les cinq critères, et comment les mesurer",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/taches-a-automatiser-pme.json",
      "slug": "taches-a-automatiser-pme",
      "route": "/ressources/guides/taches-a-automatiser-pme",
      "index": 7,
      "label": "Selon le profil de la tâche, quoi faire",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/taches-a-automatiser-pme.json",
      "slug": "taches-a-automatiser-pme",
      "route": "/ressources/guides/taches-a-automatiser-pme",
      "index": 8,
      "label": "Par fonction : le bon premier candidat",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 8,
      "label": "Combien de crédits consomme chaque module ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 9,
      "label": "Combien coûte la seule vérification de la boîte ?",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agent-vocal-ia.json",
      "slug": "agent-vocal-ia",
      "route": "/services/agent-vocal-ia",
      "index": 4,
      "label": "Quel appel confier à un agent vocal",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/base-de-connaissance-ia.json",
      "slug": "base-de-connaissance-ia",
      "route": "/services/base-de-connaissance-ia",
      "index": 5,
      "label": "Assistant IA sur vos documents : Claude Projects, Copilot ou solution sur mesure",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 6,
      "label": "Six questions à poser à un consultant IA avant de signer",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-chatgpt-openai.json",
      "slug": "integration-chatgpt-openai",
      "route": "/services/integration-chatgpt-openai",
      "index": 4,
      "label": "De l'application d'équipe à l'agent sur mesure",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 4,
      "label": "Quelle offre Claude pour votre équipe",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-mistral-ai.json",
      "slug": "integration-mistral-ai",
      "route": "/services/integration-mistral-ai",
      "index": 4,
      "label": "Les critères qui décident, un par un",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/licences-claude-team-enterprise.json",
      "slug": "licences-claude-team-enterprise",
      "route": "/services/licences-claude-team-enterprise",
      "index": 3,
      "label": "Ce qui change côté administration",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi.json",
      "slug": "sequences-de-suivi",
      "route": "/services/sequences-de-suivi",
      "index": 4,
      "label": "Huit pannes d'une relance automatisée, et la parade",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi.json",
      "slug": "sequences-de-suivi",
      "route": "/services/sequences-de-suivi",
      "index": 5,
      "label": "Exemple : un devis suivi sur un mois",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/agents-ia.json",
      "slug": "agents-ia",
      "route": "src/content/formations/agents-ia.json",
      "index": 2,
      "label": "Sans code ou avec code : ce que chaque parcours couvre",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/agents-ia.json",
      "slug": "agents-ia",
      "route": "src/content/formations/agents-ia.json",
      "index": 7,
      "label": "Prérequis, format, durée et tarif",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/automatisation.json",
      "slug": "automatisation",
      "route": "src/content/formations/automatisation.json",
      "index": 4,
      "label": "Format court ou format long : ce qui change",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/automatisation.json",
      "slug": "automatisation",
      "route": "src/content/formations/automatisation.json",
      "index": 8,
      "label": "Prérequis, format, durée et tarif",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/chatgpt.json",
      "slug": "chatgpt",
      "route": "src/content/formations/chatgpt.json",
      "index": 2,
      "label": "Les trois niveaux de la formation ChatGPT",
      "variant": "default",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/chatgpt.json",
      "slug": "chatgpt",
      "route": "src/content/formations/chatgpt.json",
      "index": 10,
      "label": "Prérequis, format, durée et tarif",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/claude-code.json",
      "slug": "claude-code",
      "route": "src/content/formations/claude-code.json",
      "index": 2,
      "label": "Faire faire par l'IA, ou développer avec l'IA",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/claude-code.json",
      "slug": "claude-code",
      "route": "src/content/formations/claude-code.json",
      "index": 4,
      "label": "Les outils et plateformes couverts",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/claude-code.json",
      "slug": "claude-code",
      "route": "src/content/formations/claude-code.json",
      "index": 7,
      "label": "Prérequis, format, durée et tarif",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/ia-entreprise.json",
      "slug": "ia-entreprise",
      "route": "src/content/formations/ia-entreprise.json",
      "index": 2,
      "label": "Direction, équipes, référents : le parcours de chacun",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/ia-entreprise.json",
      "slug": "ia-entreprise",
      "route": "src/content/formations/ia-entreprise.json",
      "index": 7,
      "label": "Prérequis, format, durée et tarif",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/ia-hotellerie-restauration.json",
      "slug": "ia-hotellerie-restauration",
      "route": "src/content/formations/ia-hotellerie-restauration.json",
      "index": 6,
      "label": "Prérequis, format, durée et tarif",
      "variant": "editorial",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/make.json",
      "slug": "make",
      "route": "src/content/formations/make.json",
      "index": 4,
      "label": "Format court ou format long : ce qui change",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/make.json",
      "slug": "make",
      "route": "src/content/formations/make.json",
      "index": 7,
      "label": "Prérequis, format, durée et tarif",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/n8n.json",
      "slug": "n8n",
      "route": "src/content/formations/n8n.json",
      "index": 4,
      "label": "Format court ou format long : ce que chacun couvre",
      "variant": "editorial",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/n8n.json",
      "slug": "n8n",
      "route": "src/content/formations/n8n.json",
      "index": 7,
      "label": "Prérequis, format, durée et tarif",
      "variant": "editorial",
      "background": "paper-2"
    }
  ],
  "editorial-timeline": [
    {
      "collection": "audits",
      "file": "audits/conformite-ia.json",
      "slug": "conformite-ia",
      "route": "/conformite-ia",
      "index": 2,
      "label": "Le calendrier de l'AI Act",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 8,
      "label": "Claude Cowork en six étapes, de janvier à septembre 2026",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 5,
      "label": "Hermes en quatre dates",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-support-client.json",
      "slug": "agent-support-client",
      "route": "/services/agent-support-client",
      "index": 5,
      "label": "Comment se déroule la mise en place",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/automatisation-make.json",
      "slug": "automatisation-make",
      "route": "/services/automatisation-make",
      "index": 5,
      "label": "Comment se passe une mission Make",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/base-de-connaissance-ia.json",
      "slug": "base-de-connaissance-ia",
      "route": "/services/base-de-connaissance-ia",
      "index": 10,
      "label": "De la première question au déploiement",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu.json",
      "slug": "seo-geo-contenu",
      "route": "/services/seo-geo-contenu",
      "index": 5,
      "label": "Notre méthode : de l'audit au suivi des demandes",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/agents-ia.json",
      "slug": "agents-ia",
      "route": "src/content/formations/agents-ia.json",
      "index": 4,
      "label": "Le programme, module par module",
      "background": "paper-3"
    },
    {
      "collection": "formations",
      "file": "formations/automatisation.json",
      "slug": "automatisation",
      "route": "src/content/formations/automatisation.json",
      "index": 3,
      "label": "Le programme, module par module",
      "background": "paper-3"
    },
    {
      "collection": "formations",
      "file": "formations/chatgpt.json",
      "slug": "chatgpt",
      "route": "src/content/formations/chatgpt.json",
      "index": 4,
      "label": "Programme du niveau 1 : utiliser l'application ChatGPT",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/chatgpt.json",
      "slug": "chatgpt",
      "route": "src/content/formations/chatgpt.json",
      "index": 6,
      "label": "Programme du niveau 2 : étendre ChatGPT avec des GPT et des applications",
      "background": "paper-3"
    },
    {
      "collection": "formations",
      "file": "formations/chatgpt.json",
      "slug": "chatgpt",
      "route": "src/content/formations/chatgpt.json",
      "index": 8,
      "label": "Programme du niveau 3 : parcours plateforme, parcours Codex, socle partagé",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/claude-code.json",
      "slug": "claude-code",
      "route": "src/content/formations/claude-code.json",
      "index": 5,
      "label": "Six modules, ajustés à votre projet au cadrage",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/claude.json",
      "slug": "claude",
      "route": "src/content/formations/claude.json",
      "index": 6,
      "label": "Du premier échange à la première séance",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/ia-entreprise.json",
      "slug": "ia-entreprise",
      "route": "src/content/formations/ia-entreprise.json",
      "index": 4,
      "label": "Le programme, module par module",
      "background": "paper-3"
    },
    {
      "collection": "formations",
      "file": "formations/ia-hotellerie-restauration.json",
      "slug": "ia-hotellerie-restauration",
      "route": "src/content/formations/ia-hotellerie-restauration.json",
      "index": 3,
      "label": "Le programme, module par module",
      "background": "paper-3"
    },
    {
      "collection": "formations",
      "file": "formations/make.json",
      "slug": "make",
      "route": "src/content/formations/make.json",
      "index": 3,
      "label": "Le programme, module par module",
      "background": "paper-3"
    },
    {
      "collection": "formations",
      "file": "formations/n8n.json",
      "slug": "n8n",
      "route": "src/content/formations/n8n.json",
      "index": 3,
      "label": "Le programme, module par module",
      "background": "paper-3"
    }
  ],
  "eeat-panel": [
    {
      "collection": "audits",
      "file": "audits/audit-ia-pme.json",
      "slug": "audit-ia-pme",
      "route": "/audit-ia-pme",
      "index": 2,
      "label": "#2",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-qualification-leads.json",
      "slug": "agent-qualification-leads",
      "route": "/services/agent-qualification-leads",
      "index": 9,
      "label": "#9",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-traitement-documents.json",
      "slug": "agent-traitement-documents",
      "route": "/services/agent-traitement-documents",
      "index": 9,
      "label": "#9",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/agent-vocal-ia.json",
      "slug": "agent-vocal-ia",
      "route": "/services/agent-vocal-ia",
      "index": 10,
      "label": "#10",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 15,
      "label": "#15",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source.json",
      "slug": "agents-ia-open-source",
      "route": "/services/agents-ia-open-source",
      "index": 11,
      "label": "#11",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/audit-seo-technique.json",
      "slug": "audit-seo-technique",
      "route": "/services/audit-seo-technique",
      "index": 11,
      "label": "#11",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/automatisation-reseaux-sociaux.json",
      "slug": "automatisation-reseaux-sociaux",
      "route": "/services/automatisation-reseaux-sociaux",
      "index": 11,
      "label": "#11",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/automatisations.json",
      "slug": "automatisations",
      "route": "/services/automatisations",
      "index": 13,
      "label": "#13",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/back-office-sur-mesure.json",
      "slug": "back-office-sur-mesure",
      "route": "/services/back-office-sur-mesure",
      "index": 10,
      "label": "#10",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/branding.json",
      "slug": "branding",
      "route": "/services/branding",
      "index": 10,
      "label": "#10",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting/centralisation-donnees.json",
      "slug": "centralisation-donnees",
      "route": "/services/centralisation-donnees",
      "index": 11,
      "label": "#11",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/branding/charte-graphique-brand-book.json",
      "slug": "charte-graphique-brand-book",
      "route": "/services/charte-graphique-brand-book",
      "index": 9,
      "label": "#9",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/cold-email-b2b.json",
      "slug": "cold-email-b2b",
      "route": "/services/cold-email-b2b",
      "index": 11,
      "label": "#11",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 14,
      "label": "#14",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing.json",
      "slug": "crm-scoring-routing",
      "route": "/services/crm-scoring-routing",
      "index": 9,
      "label": "#9",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting.json",
      "slug": "donnees-reporting",
      "route": "/services/donnees-reporting",
      "index": 10,
      "label": "#10",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/ia-marketing.json",
      "slug": "ia-marketing",
      "route": "/services/ia-marketing",
      "index": 9,
      "label": "#9",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/branding/identite-de-marque.json",
      "slug": "identite-de-marque",
      "route": "/services/identite-de-marque",
      "index": 10,
      "label": "#10",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/implementation-ia-pme.json",
      "slug": "implementation-ia-pme",
      "route": "/services/implementation-ia-pme",
      "index": 9,
      "label": "#9",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-chatgpt-openai.json",
      "slug": "integration-chatgpt-openai",
      "route": "/services/integration-chatgpt-openai",
      "index": 10,
      "label": "#10",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 15,
      "label": "#15",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-hermes-agent.json",
      "slug": "integration-hermes-agent",
      "route": "/services/integration-hermes-agent",
      "index": 10,
      "label": "#10",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-mistral-ai.json",
      "slug": "integration-mistral-ai",
      "route": "/services/integration-mistral-ai",
      "index": 10,
      "label": "#10",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-openclaw.json",
      "slug": "integration-openclaw",
      "route": "/services/integration-openclaw",
      "index": 10,
      "label": "#10",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels.json",
      "slug": "landing-pages-tunnels",
      "route": "/services/landing-pages-tunnels",
      "index": 8,
      "label": "#8",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/licences-claude-team-enterprise.json",
      "slug": "licences-claude-team-enterprise",
      "route": "/services/licences-claude-team-enterprise",
      "index": 9,
      "label": "#9",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/lovable.json",
      "slug": "lovable",
      "route": "/services/lovable",
      "index": 10,
      "label": "#10",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/mvp-saas.json",
      "slug": "mvp-saas",
      "route": "/services/mvp-saas",
      "index": 10,
      "label": "#10",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/branding/naming-et-positionnement.json",
      "slug": "naming-et-positionnement",
      "route": "/services/naming-et-positionnement",
      "index": 10,
      "label": "#10",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/portail-client.json",
      "slug": "portail-client",
      "route": "/services/portail-client",
      "index": 10,
      "label": "#10",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee.json",
      "slug": "prospection-automatisee",
      "route": "/services/prospection-automatisee",
      "index": 8,
      "label": "#8",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/prospection-linkedin.json",
      "slug": "prospection-linkedin",
      "route": "/services/prospection-linkedin",
      "index": 11,
      "label": "#11",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/redaction-seo-contenu.json",
      "slug": "redaction-seo-contenu",
      "route": "/services/redaction-seo-contenu",
      "index": 10,
      "label": "#10",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/referencement-ia.json",
      "slug": "referencement-ia",
      "route": "/services/referencement-ia",
      "index": 12,
      "label": "#12",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/branding/refonte-de-marque.json",
      "slug": "refonte-de-marque",
      "route": "/services/refonte-de-marque",
      "index": 10,
      "label": "#10",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/seo-local.json",
      "slug": "seo-local",
      "route": "/services/seo-local",
      "index": 11,
      "label": "#11",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi.json",
      "slug": "sequences-de-suivi",
      "route": "/services/sequences-de-suivi",
      "index": 10,
      "label": "#10",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/shopify.json",
      "slug": "shopify",
      "route": "/services/shopify",
      "index": 11,
      "label": "#11",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia.json",
      "slug": "site-web-ia",
      "route": "/services/site-web-ia",
      "index": 11,
      "label": "#11",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/social-selling-ia.json",
      "slug": "social-selling-ia",
      "route": "/services/social-selling-ia",
      "index": 11,
      "label": "#11",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/sur-mesure.json",
      "slug": "sur-mesure-headless",
      "route": "/services/sur-mesure-headless",
      "index": 10,
      "label": "#10",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/services/systeme-acquisition",
      "index": 6,
      "label": "#6",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/systeme-commercial.json",
      "slug": "systeme-commercial",
      "route": "/services/systeme-commercial",
      "index": 9,
      "label": "#9",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/systemes-operationnels-ia.json",
      "slug": "systemes-operationnels-ia",
      "route": "/services/systemes-operationnels-ia",
      "index": 8,
      "label": "#8",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/webflow.json",
      "slug": "webflow",
      "route": "/services/webflow",
      "index": 9,
      "label": "#9",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/wordpress.json",
      "slug": "wordpress",
      "route": "/services/wordpress",
      "index": 12,
      "label": "#12",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing/integration-crm.json",
      "slug": "integration-crm",
      "route": "src/content/services/crm-scoring-routing/integration-crm.json",
      "index": 13,
      "label": "#13",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels/landing-page-google-ads.json",
      "slug": "landing-page-google-ads",
      "route": "src/content/services/landing-pages-tunnels/landing-page-google-ads.json",
      "index": 11,
      "label": "#11",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/maintenance-growth.json",
      "slug": "maintenance-growth",
      "route": "src/content/services/maintenance-growth.json",
      "index": 13,
      "label": "#13",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/publicite-en-ligne.json",
      "slug": "publicite-en-ligne",
      "route": "src/content/services/publicite-en-ligne.json",
      "index": 11,
      "label": "#11",
      "variant": "media"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi/relance-devis.json",
      "slug": "relance-devis",
      "route": "src/content/services/sequences-de-suivi/relance-devis.json",
      "index": 13,
      "label": "#13",
      "variant": "media"
    }
  ],
  "faq-accordion": [
    {
      "collection": "audits",
      "file": "audits/audit-ia-pme.json",
      "slug": "audit-ia-pme",
      "route": "/audit-ia-pme",
      "index": 3,
      "label": "Questions avant de réserver",
      "background": "paper"
    },
    {
      "collection": "audits",
      "file": "audits/audit-site-web-intelligent.json",
      "slug": "audit-site-web-intelligent",
      "route": "/audit-site-web-intelligent",
      "index": 7,
      "label": "Vos questions sur l'audit de site",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/centraliser-donnees.json",
      "slug": "centraliser-donnees",
      "route": "/cas-usages/centraliser-donnees",
      "index": 6,
      "label": "Centraliser ses données : vos questions",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/finance-comptabilite.json",
      "slug": "finance-comptabilite",
      "route": "/cas-usages/finance-comptabilite",
      "index": 13,
      "label": "IA et comptabilité : vos questions",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/generer-plus-de-leads.json",
      "slug": "generer-plus-de-leads",
      "route": "/cas-usages/generer-plus-de-leads",
      "index": 6,
      "label": "Automatiser le suivi commercial : vos questions",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-reporting.json",
      "slug": "reduire-reporting",
      "route": "/cas-usages/reduire-reporting",
      "index": 7,
      "label": "Reporting automatisé : vos questions",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-temps-cms.json",
      "slug": "reduire-temps-cms",
      "route": "/cas-usages/reduire-temps-cms",
      "index": 7,
      "label": "CMS git-based : vos questions",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/rh.json",
      "slug": "rh",
      "route": "/cas-usages/rh",
      "index": 15,
      "label": "IA et ressources humaines : vos questions",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/standardiser-processus.json",
      "slug": "standardiser-processus",
      "route": "/cas-usages/standardiser-processus",
      "index": 6,
      "label": "Automatiser l'administratif : vos questions",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/support-sav.json",
      "slug": "support-sav",
      "route": "/cas-usages/support-sav",
      "index": 12,
      "label": "Automatisation du service client : vos questions",
      "background": "paper"
    },
    {
      "collection": "audits",
      "file": "audits/conformite-ia.json",
      "slug": "conformite-ia",
      "route": "/conformite-ia",
      "index": 8,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/avant-apres.json",
      "slug": "avant-apres",
      "route": "/demonstrations/avant-apres",
      "index": 6,
      "label": "Ce que vous nous demandez",
      "background": "paper"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/demonstrations/site-web-intelligent",
      "index": 6,
      "label": "Ce que vous nous demandez",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/bordeaux.json",
      "slug": "bordeaux",
      "route": "/implantations/bordeaux",
      "index": 6,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/dijon.json",
      "slug": "dijon",
      "route": "/implantations/dijon",
      "index": 6,
      "label": "Questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/lille.json",
      "slug": "lille",
      "route": "/implantations/lille",
      "index": 6,
      "label": "Questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/lyon.json",
      "slug": "lyon",
      "route": "/implantations/lyon",
      "index": 6,
      "label": "Questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/marseille.json",
      "slug": "marseille",
      "route": "/implantations/marseille",
      "index": 6,
      "label": "Questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/montpellier.json",
      "slug": "montpellier",
      "route": "/implantations/montpellier",
      "index": 7,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/nantes.json",
      "slug": "nantes",
      "route": "/implantations/nantes",
      "index": 6,
      "label": "Questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/paris.json",
      "slug": "paris",
      "route": "/implantations/paris",
      "index": 6,
      "label": "Questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/strasbourg.json",
      "slug": "strasbourg",
      "route": "/implantations/strasbourg",
      "index": 6,
      "label": "Questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/toulouse.json",
      "slug": "toulouse",
      "route": "/implantations/toulouse",
      "index": 6,
      "label": "Questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "lp",
      "file": "lp/implementation-ia.json",
      "slug": "implementation-ia",
      "route": "/lp/implementation-ia",
      "index": 8,
      "label": "Avant de réserver l'audit",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/logiciel-metier.json",
      "slug": "logiciel-metier",
      "route": "/lp/logiciel-metier",
      "index": 8,
      "label": "Ce que vous demandez avant de signer",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/lp/site-web-intelligent",
      "index": 10,
      "label": "Ce que vous nous demandez avant de signer.",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/lp/systeme-acquisition",
      "index": 11,
      "label": "Ce que vous nous demandez",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-ia-marketing.json",
      "slug": "systeme-ia-marketing",
      "route": "/lp/systeme-ia-marketing",
      "index": 11,
      "label": "Ce que vous nous demandez avant de signer.",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/visibilite-google-ia.json",
      "slug": "visibilite-google-ia",
      "route": "/lp/visibilite-google-ia",
      "index": 10,
      "label": "Ce que vous nous demandez avant de signer.",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/chatgpt-claude-gemini-perplexity-pme.json",
      "slug": "chatgpt-claude-gemini-perplexity-pme",
      "route": "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme",
      "index": 14,
      "label": "Quelle IA choisir : vos questions",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-codex-vs-vibe.json",
      "slug": "claude-code-vs-codex-vs-vibe",
      "route": "/ressources/comparatifs/claude-code-vs-codex-vs-vibe",
      "index": 9,
      "label": "Claude Code, Codex ou Mistral Vibe : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-cursor.json",
      "slug": "claude-code-vs-cursor",
      "route": "/ressources/comparatifs/claude-code-vs-cursor",
      "index": 6,
      "label": "Claude Code ou Cursor : vos questions",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 19,
      "label": "Claude Duet vs ChatGPT dots : vos questions",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-platform-vs-openai-platform.json",
      "slug": "claude-platform-vs-openai-platform",
      "route": "/ressources/comparatifs/claude-platform-vs-openai-platform",
      "index": 12,
      "label": "Questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 17,
      "label": "Claude vs ChatGPT : vos questions",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/crm-sur-mesure-vs-crm-du-marche.json",
      "slug": "crm-sur-mesure-vs-crm-du-marche",
      "route": "/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche",
      "index": 11,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/formateur-ia-organisme-freelance-agence.json",
      "slug": "formateur-ia-organisme-freelance-agence",
      "route": "/ressources/comparatifs/formateur-ia-organisme-freelance-agence",
      "index": 10,
      "label": "Formateur IA : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/geo-vs-seo.json",
      "slug": "geo-vs-seo",
      "route": "/ressources/comparatifs/geo-vs-seo",
      "index": 7,
      "label": "Ce que vous nous demandez",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 17,
      "label": "Hermes Agent vs OpenClaw : vos questions",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/logiciel-gestion-chantier-btp.json",
      "slug": "logiciel-gestion-chantier-btp",
      "route": "/ressources/comparatifs/logiciel-gestion-chantier-btp",
      "index": 9,
      "label": "Logiciel BTP : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/lovable-vs-developpement-sur-mesure.json",
      "slug": "lovable-vs-developpement-sur-mesure",
      "route": "/ressources/comparatifs/lovable-vs-developpement-sur-mesure",
      "index": 10,
      "label": "Lovable ou sur mesure : vos questions",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/meilleurs-crm-pme.json",
      "slug": "meilleurs-crm-pme",
      "route": "/ressources/comparatifs/meilleurs-crm-pme",
      "index": 9,
      "label": "Ce que vous nous demandez sur les CRM",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/mistral-vs-claude-pme.json",
      "slug": "mistral-vs-claude-pme",
      "route": "/ressources/comparatifs/mistral-vs-claude-pme",
      "index": 14,
      "label": "Mistral AI vs Claude : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make.json",
      "slug": "n8n-vs-make",
      "route": "/ressources/comparatifs/n8n-vs-make",
      "index": 8,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make-vs-zapier.json",
      "slug": "n8n-vs-make-vs-zapier",
      "route": "/ressources/comparatifs/n8n-vs-make-vs-zapier",
      "index": 10,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/site-web-intelligent-vs-wordpress.json",
      "slug": "site-web-intelligent-vs-wordpress",
      "route": "/ressources/comparatifs/site-web-intelligent-vs-wordpress",
      "index": 7,
      "label": "Ce que vous nous demandez",
      "background": "paper"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/diagnostics/claude-pme",
      "index": 9,
      "label": "Ce que vous nous demandez",
      "background": "paper-2"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/maturite-ia.json",
      "slug": "maturite-ia",
      "route": "/ressources/diagnostics/maturite-ia",
      "index": 3,
      "label": "Sur le diagnostic et son barème",
      "background": "paper-2"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/referent-ia.json",
      "slug": "referent-ia",
      "route": "/ressources/diagnostics/referent-ia",
      "index": 9,
      "label": "Ce que vous nous demandez",
      "background": "paper-2"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/ressources/diagnostics/site-web-intelligent",
      "index": 8,
      "label": "Ce que vous nous demandez",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/accompagnement-ia-pme.json",
      "slug": "accompagnement-ia-pme",
      "route": "/ressources/guides/accompagnement-ia-pme",
      "index": 13,
      "label": "Accompagnement IA en PME : questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 16,
      "label": "Agent IA : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 21,
      "label": "Agent IA de service client : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ai-act-pme-calendrier.json",
      "slug": "ai-act-pme-calendrier",
      "route": "/ressources/guides/ai-act-pme-calendrier",
      "index": 14,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/aides-financement-projet-ia.json",
      "slug": "aides-financement-projet-ia",
      "route": "/ressources/guides/aides-financement-projet-ia",
      "index": 14,
      "label": "Financer un projet IA : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 18,
      "label": "Audit GEO : questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-comptable.json",
      "slug": "automatisation-comptable",
      "route": "/ressources/guides/automatisation-comptable",
      "index": 9,
      "label": "Automatisation comptable : questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 22,
      "label": "Automatisation des factures fournisseurs : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 19,
      "label": "Cahier des charges de site internet : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatbot-transparence-article-50.json",
      "slug": "chatbot-transparence-article-50",
      "route": "/ressources/guides/chatbot-transparence-article-50",
      "index": 13,
      "label": "Chatbot et article 50 : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 16,
      "label": "Les questions qu'on pose sur ChatGPT",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-business.json",
      "slug": "chatgpt-business",
      "route": "/ressources/guides/chatgpt-business",
      "index": 14,
      "label": "Questions fréquentes sur ChatGPT Business",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 19,
      "label": "Questions fréquentes sur ChatGPT dots",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 20,
      "label": "Choisir une agence IA : vos questions",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-api.json",
      "slug": "claude-api",
      "route": "/ressources/guides/claude-api",
      "index": 14,
      "label": "Questions fréquentes sur l'API Claude",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 16,
      "label": "Claude Code en entreprise : les questions des acheteurs",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-mods.json",
      "slug": "claude-code-mods",
      "route": "/ressources/guides/claude-code-mods",
      "index": 12,
      "label": "Questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 17,
      "label": "Questions fréquentes sur Claude Cowork",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 15,
      "label": "Questions fréquentes sur Claude Design",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-desktop.json",
      "slug": "claude-desktop",
      "route": "/ressources/guides/claude-desktop",
      "index": 11,
      "label": "Questions fréquentes sur Claude Desktop",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 19,
      "label": "Questions fréquentes sur Claude Duet",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-en-panne.json",
      "slug": "claude-en-panne",
      "route": "/ressources/guides/claude-en-panne",
      "index": 10,
      "label": "Claude en panne : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-finance-pme.json",
      "slug": "claude-finance-pme",
      "route": "/ressources/guides/claude-finance-pme",
      "index": 14,
      "label": "Claude et finance en PME : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 22,
      "label": "Prix et offres de Claude : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 17,
      "label": "Questions fréquentes sur Claude for Small Business",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-gratuit.json",
      "slug": "claude-gratuit",
      "route": "/ressources/guides/claude-gratuit",
      "index": 12,
      "label": "Claude gratuit : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 21,
      "label": "L'IA Claude : les questions qu'on se pose en l'ouvrant",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-in-chrome-entreprise.json",
      "slug": "claude-in-chrome-entreprise",
      "route": "/ressources/guides/claude-in-chrome-entreprise",
      "index": 15,
      "label": "Claude in Chrome en entreprise : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-managed-agents.json",
      "slug": "claude-managed-agents",
      "route": "/ressources/guides/claude-managed-agents",
      "index": 15,
      "label": "Claude Managed Agents : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 16,
      "label": "Questions fréquentes sur les plugins Claude",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 29,
      "label": "Déployer Claude en PME : les questions des acheteurs",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 17,
      "label": "Claude et RGPD : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 21,
      "label": "Skills Claude : les questions des dirigeants",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-tpe.json",
      "slug": "claude-tpe",
      "route": "/ressources/guides/claude-tpe",
      "index": 14,
      "label": "Claude pour une TPE : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/combien-coute-un-agent-ia-pme.json",
      "slug": "combien-coute-un-agent-ia-pme",
      "route": "/ressources/guides/combien-coute-un-agent-ia-pme",
      "index": 14,
      "label": "Prix d'un agent IA : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 16,
      "label": "Coût d'une intégration Claude : vos questions",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-projet-ia-pme.json",
      "slug": "cout-projet-ia-pme",
      "route": "/ressources/guides/cout-projet-ia-pme",
      "index": 15,
      "label": "Coût d'un projet IA : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/deepseek.json",
      "slug": "deepseek",
      "route": "/ressources/guides/deepseek",
      "index": 13,
      "label": "DeepSeek : les questions des dirigeants",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/devis-automatise.json",
      "slug": "devis-automatise",
      "route": "/ressources/guides/devis-automatise",
      "index": 13,
      "label": "Devis automatisé : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/exports-erp-assistant-ia.json",
      "slug": "exports-erp-assistant-ia",
      "route": "/ressources/guides/exports-erp-assistant-ia",
      "index": 9,
      "label": "Questions fréquentes sur les exports ERP pour l'IA",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/financement-formation-ia-opco.json",
      "slug": "financement-formation-ia-opco",
      "route": "/ressources/guides/financement-formation-ia-opco",
      "index": 13,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/gemini.json",
      "slug": "gemini",
      "route": "/ressources/guides/gemini",
      "index": 15,
      "label": "Questions fréquentes sur Gemini",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 17,
      "label": "Questions sur Grok",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 20,
      "label": "Questions fréquentes sur Hermes Agent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ia-image-entreprise.json",
      "slug": "ia-image-entreprise",
      "route": "/ressources/guides/ia-image-entreprise",
      "index": 14,
      "label": "Questions fréquentes sur l'IA image en entreprise",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ia-video-entreprise.json",
      "slug": "ia-video-entreprise",
      "route": "/ressources/guides/ia-video-entreprise",
      "index": 13,
      "label": "Questions fréquentes sur la vidéo IA en entreprise",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/installer-claude-code.json",
      "slug": "installer-claude-code",
      "route": "/ressources/guides/installer-claude-code",
      "index": 12,
      "label": "Questions fréquentes sur l'installation de Claude Code",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 16,
      "label": "Installer n8n : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/llm-rag-dirigeant.json",
      "slug": "llm-rag-dirigeant",
      "route": "/ressources/guides/llm-rag-dirigeant",
      "index": 14,
      "label": "LLM et RAG : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mcp-claude.json",
      "slug": "mcp-claude",
      "route": "/ressources/guides/mcp-claude",
      "index": 13,
      "label": "Questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mesurer-visibilite-ia-chatgpt.json",
      "slug": "mesurer-visibilite-ia-chatgpt",
      "route": "/ressources/guides/mesurer-visibilite-ia-chatgpt",
      "index": 13,
      "label": "Mesurer sa visibilité dans ChatGPT : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mistral-ai.json",
      "slug": "mistral-ai",
      "route": "/ressources/guides/mistral-ai",
      "index": 15,
      "label": "Mistral AI et Le Chat : les questions que les PME posent",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mode-agent-chatgpt-agents-claude.json",
      "slug": "mode-agent-chatgpt-agents-claude",
      "route": "/ressources/guides/mode-agent-chatgpt-agents-claude",
      "index": 15,
      "label": "Mode agent ChatGPT et agents Claude : questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-auto-heberge-rgpd.json",
      "slug": "n8n-auto-heberge-rgpd",
      "route": "/ressources/guides/n8n-auto-heberge-rgpd",
      "index": 12,
      "label": "n8n et RGPD : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 17,
      "label": "Prix de n8n : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/nod-n8n.json",
      "slug": "nod-n8n",
      "route": "/ressources/guides/nod-n8n",
      "index": 13,
      "label": "Questions fréquentes sur Nod de n8n",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 18,
      "label": "Questions fréquentes sur OpenClaw",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/prompt-engineering-pme.json",
      "slug": "prompt-engineering-pme",
      "route": "/ressources/guides/prompt-engineering-pme",
      "index": 12,
      "label": "Prompt engineering en PME : questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/publicite-chatgpt.json",
      "slug": "publicite-chatgpt",
      "route": "/ressources/guides/publicite-chatgpt",
      "index": 10,
      "label": "Questions fréquentes sur la publicité dans ChatGPT",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 17,
      "label": "Modèles Claude : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-logiciel-metier.json",
      "slug": "refonte-logiciel-metier",
      "route": "/ressources/guides/refonte-logiciel-metier",
      "index": 13,
      "label": "Refonte de logiciel métier : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 19,
      "label": "Refonte de site internet : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/rgpd-agents-ia-checklist.json",
      "slug": "rgpd-agents-ia-checklist",
      "route": "/ressources/guides/rgpd-agents-ia-checklist",
      "index": 13,
      "label": "RGPD et agents IA : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/roi-automatisation.json",
      "slug": "roi-automatisation",
      "route": "/ressources/guides/roi-automatisation",
      "index": 12,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/rpa-ou-agent-ia.json",
      "slug": "rpa-ou-agent-ia",
      "route": "/ressources/guides/rpa-ou-agent-ia",
      "index": 12,
      "label": "RPA, API ou agent IA : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/second-cerveau-entreprise.json",
      "slug": "second-cerveau-entreprise",
      "route": "/ressources/guides/second-cerveau-entreprise",
      "index": 14,
      "label": "Second cerveau en entreprise : questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/taches-a-automatiser-pme.json",
      "slug": "taches-a-automatiser-pme",
      "route": "/ressources/guides/taches-a-automatiser-pme",
      "index": 13,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 16,
      "label": "Tutoriel Make : questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-qualification-leads.json",
      "slug": "agent-qualification-leads",
      "route": "/services/agent-qualification-leads",
      "index": 11,
      "label": "Agent de qualification de leads : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-support-client.json",
      "slug": "agent-support-client",
      "route": "/services/agent-support-client",
      "index": 9,
      "label": "Chatbot et agent de service client : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-traitement-documents.json",
      "slug": "agent-traitement-documents",
      "route": "/services/agent-traitement-documents",
      "index": 11,
      "label": "Agent de traitement de documents : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agent-vocal-ia.json",
      "slug": "agent-vocal-ia",
      "route": "/services/agent-vocal-ia",
      "index": 11,
      "label": "Agent vocal IA : vos questions",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 19,
      "label": "Agents IA : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source.json",
      "slug": "agents-ia-open-source",
      "route": "/services/agents-ia-open-source",
      "index": 13,
      "label": "Agents IA open source : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/applications-internes.json",
      "slug": "applications-internes",
      "route": "/services/applications-internes",
      "index": 9,
      "label": "Application métier sur mesure : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/audit-seo-technique.json",
      "slug": "audit-seo-technique",
      "route": "/services/audit-seo-technique",
      "index": 12,
      "label": "Audit SEO technique : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/automatisation-make.json",
      "slug": "automatisation-make",
      "route": "/services/automatisation-make",
      "index": 8,
      "label": "Agence Make : vos questions",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisations/automatisation-n8n.json",
      "slug": "automatisation-n8n",
      "route": "/services/automatisation-n8n",
      "index": 8,
      "label": "Agence n8n : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/automatisation-reseaux-sociaux.json",
      "slug": "automatisation-reseaux-sociaux",
      "route": "/services/automatisation-reseaux-sociaux",
      "index": 13,
      "label": "Ce que vous nous demandez",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/automatisations.json",
      "slug": "automatisations",
      "route": "/services/automatisations",
      "index": 15,
      "label": "Automatisation des processus : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/back-office-sur-mesure.json",
      "slug": "back-office-sur-mesure",
      "route": "/services/back-office-sur-mesure",
      "index": 11,
      "label": "Ce que vous nous demandez",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/base-de-connaissance-ia.json",
      "slug": "base-de-connaissance-ia",
      "route": "/services/base-de-connaissance-ia",
      "index": 14,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding.json",
      "slug": "branding",
      "route": "/services/branding",
      "index": 11,
      "label": "Agence de branding : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting/centralisation-donnees.json",
      "slug": "centralisation-donnees",
      "route": "/services/centralisation-donnees",
      "index": 13,
      "label": "Centralisation des données : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/branding/charte-graphique-brand-book.json",
      "slug": "charte-graphique-brand-book",
      "route": "/services/charte-graphique-brand-book",
      "index": 10,
      "label": "Charte graphique et brand book : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/cold-email-b2b.json",
      "slug": "cold-email-b2b",
      "route": "/services/cold-email-b2b",
      "index": 13,
      "label": "Ce que vous nous demandez",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 15,
      "label": "Consultant IA : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing.json",
      "slug": "crm-scoring-routing",
      "route": "/services/crm-scoring-routing",
      "index": 11,
      "label": "Automatisation CRM : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/developpement-sur-mesure.json",
      "slug": "developpement-sur-mesure",
      "route": "/services/developpement-sur-mesure",
      "index": 9,
      "label": "Logiciel sur mesure : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting.json",
      "slug": "donnees-reporting",
      "route": "/services/donnees-reporting",
      "index": 12,
      "label": "Données et pilotage : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/erp-crm-sur-mesure.json",
      "slug": "erp-crm-sur-mesure",
      "route": "/services/erp-crm-sur-mesure",
      "index": 9,
      "label": "ERP et CRM sur mesure : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/ia-marketing.json",
      "slug": "ia-marketing",
      "route": "/services/ia-marketing",
      "index": 10,
      "label": "IA marketing : vos questions",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/identite-de-marque.json",
      "slug": "identite-de-marque",
      "route": "/services/identite-de-marque",
      "index": 11,
      "label": "Création d'identité de marque : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/implementation-ia-pme.json",
      "slug": "implementation-ia-pme",
      "route": "/services/implementation-ia-pme",
      "index": 10,
      "label": "Implémentation IA en PME : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-chatgpt-openai.json",
      "slug": "integration-chatgpt-openai",
      "route": "/services/integration-chatgpt-openai",
      "index": 12,
      "label": "Intégration de ChatGPT et d'OpenAI : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 16,
      "label": "Claude en entreprise : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-hermes-agent.json",
      "slug": "integration-hermes-agent",
      "route": "/services/integration-hermes-agent",
      "index": 12,
      "label": "Intégration de Hermes Agent : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-mistral-ai.json",
      "slug": "integration-mistral-ai",
      "route": "/services/integration-mistral-ai",
      "index": 12,
      "label": "Intégration de Mistral AI : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-openclaw.json",
      "slug": "integration-openclaw",
      "route": "/services/integration-openclaw",
      "index": 12,
      "label": "Intégration d'OpenClaw : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels.json",
      "slug": "landing-pages-tunnels",
      "route": "/services/landing-pages-tunnels",
      "index": 9,
      "label": "Landing pages et tunnels : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/licences-claude-team-enterprise.json",
      "slug": "licences-claude-team-enterprise",
      "route": "/services/licences-claude-team-enterprise",
      "index": 10,
      "label": "Licences Claude Team et Enterprise : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/lovable.json",
      "slug": "lovable",
      "route": "/services/lovable",
      "index": 11,
      "label": "Lovable : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/mvp-saas.json",
      "slug": "mvp-saas",
      "route": "/services/mvp-saas",
      "index": 11,
      "label": "Développement de MVP SaaS : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/branding/naming-et-positionnement.json",
      "slug": "naming-et-positionnement",
      "route": "/services/naming-et-positionnement",
      "index": 11,
      "label": "Naming et positionnement : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/portail-client.json",
      "slug": "portail-client",
      "route": "/services/portail-client",
      "index": 11,
      "label": "Ce que vous nous demandez",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee.json",
      "slug": "prospection-automatisee",
      "route": "/services/prospection-automatisee",
      "index": 10,
      "label": "Prospection automatisée : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/prospection-linkedin.json",
      "slug": "prospection-linkedin",
      "route": "/services/prospection-linkedin",
      "index": 13,
      "label": "Ce que vous nous demandez",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/redaction-seo-contenu.json",
      "slug": "redaction-seo-contenu",
      "route": "/services/redaction-seo-contenu",
      "index": 11,
      "label": "Rédaction SEO : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/referencement-ia.json",
      "slug": "referencement-ia",
      "route": "/services/referencement-ia",
      "index": 13,
      "label": "Agence GEO : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/branding/refonte-de-marque.json",
      "slug": "refonte-de-marque",
      "route": "/services/refonte-de-marque",
      "index": 11,
      "label": "Refonte de marque : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu.json",
      "slug": "seo-geo-contenu",
      "route": "/services/seo-geo-contenu",
      "index": 8,
      "label": "Agence SEO et référencement naturel : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/seo-local.json",
      "slug": "seo-local",
      "route": "/services/seo-local",
      "index": 12,
      "label": "SEO local : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi.json",
      "slug": "sequences-de-suivi",
      "route": "/services/sequences-de-suivi",
      "index": 12,
      "label": "Relance automatisée : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/shopify.json",
      "slug": "shopify",
      "route": "/services/shopify",
      "index": 12,
      "label": "Shopify : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia.json",
      "slug": "site-web-ia",
      "route": "/services/site-web-ia",
      "index": 12,
      "label": "Création de site internet : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/social-selling-ia.json",
      "slug": "social-selling-ia",
      "route": "/services/social-selling-ia",
      "index": 13,
      "label": "Ce que vous nous demandez",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/sur-mesure.json",
      "slug": "sur-mesure-headless",
      "route": "/services/sur-mesure-headless",
      "index": 11,
      "label": "Site sur mesure : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/services/systeme-acquisition",
      "index": 8,
      "label": "Visibilité web : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/systeme-commercial.json",
      "slug": "systeme-commercial",
      "route": "/services/systeme-commercial",
      "index": 11,
      "label": "Développement commercial : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/systemes-operationnels-ia.json",
      "slug": "systemes-operationnels-ia",
      "route": "/services/systemes-operationnels-ia",
      "index": 10,
      "label": "Automatisation IA : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/template-service-ref.json",
      "slug": "template-service-ref",
      "route": "/services/template-service-ref",
      "index": 12,
      "label": "Ce que vous nous demandez",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/webflow.json",
      "slug": "webflow",
      "route": "/services/webflow",
      "index": 10,
      "label": "Webflow : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/wordpress.json",
      "slug": "wordpress",
      "route": "/services/wordpress",
      "index": 13,
      "label": "WordPress : vos questions",
      "background": "paper-2"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/integration-claude.json",
      "slug": "integration-claude",
      "route": "src/content/demonstrations/integration-claude.json",
      "index": 6,
      "label": "Ce que vous nous demandez",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/agents-ia.json",
      "slug": "agents-ia",
      "route": "src/content/formations/agents-ia.json",
      "index": 11,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/automatisation.json",
      "slug": "automatisation",
      "route": "src/content/formations/automatisation.json",
      "index": 12,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/chatgpt.json",
      "slug": "chatgpt",
      "route": "src/content/formations/chatgpt.json",
      "index": 14,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/claude-code.json",
      "slug": "claude-code",
      "route": "src/content/formations/claude-code.json",
      "index": 10,
      "label": "Questions fréquentes",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/claude.json",
      "slug": "claude",
      "route": "src/content/formations/claude.json",
      "index": 9,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/ia-entreprise.json",
      "slug": "ia-entreprise",
      "route": "src/content/formations/ia-entreprise.json",
      "index": 11,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/ia-hotellerie-restauration.json",
      "slug": "ia-hotellerie-restauration",
      "route": "src/content/formations/ia-hotellerie-restauration.json",
      "index": 10,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/index.json",
      "slug": "formations",
      "route": "src/content/formations/index.json",
      "index": 5,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/make.json",
      "slug": "make",
      "route": "src/content/formations/make.json",
      "index": 11,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/n8n.json",
      "slug": "n8n",
      "route": "src/content/formations/n8n.json",
      "index": 11,
      "label": "Questions fréquentes",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing/integration-crm.json",
      "slug": "integration-crm",
      "route": "src/content/services/crm-scoring-routing/integration-crm.json",
      "index": 14,
      "label": "Ce que vous nous demandez",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels/landing-page-google-ads.json",
      "slug": "landing-page-google-ads",
      "route": "src/content/services/landing-pages-tunnels/landing-page-google-ads.json",
      "index": 12,
      "label": "Ce que vous nous demandez",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/maintenance-growth.json",
      "slug": "maintenance-growth",
      "route": "src/content/services/maintenance-growth.json",
      "index": 14,
      "label": "Ce que vous nous demandez",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/publicite-en-ligne.json",
      "slug": "publicite-en-ligne",
      "route": "src/content/services/publicite-en-ligne.json",
      "index": 12,
      "label": "Ce que vous nous demandez",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi/relance-devis.json",
      "slug": "relance-devis",
      "route": "src/content/services/sequences-de-suivi/relance-devis.json",
      "index": 14,
      "label": "Ce que vous nous demandez",
      "background": "paper-2"
    }
  ],
  "feature-grid": [
    {
      "collection": "lp",
      "file": "lp/hub.json",
      "slug": "hub",
      "route": "/lp/hub",
      "index": 1,
      "label": "Repérez votre situation, on vous mène à la bonne page",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/implementation-ia.json",
      "slug": "implementation-ia",
      "route": "/lp/implementation-ia",
      "index": 5,
      "label": "Sept modules, à combiner selon votre chantier",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/lp/systeme-acquisition",
      "index": 4,
      "label": "Les briques, de l'acquisition au commercial",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-ia-marketing.json",
      "slug": "systeme-ia-marketing",
      "route": "/lp/systeme-ia-marketing",
      "index": 4,
      "label": "Ce qu'un système exécute chez vous.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/automatisation-reseaux-sociaux.json",
      "slug": "automatisation-reseaux-sociaux",
      "route": "/services/automatisation-reseaux-sociaux",
      "index": 4,
      "label": "Six briques, de l'idée à la mesure",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/cold-email-b2b.json",
      "slug": "cold-email-b2b",
      "route": "/services/cold-email-b2b",
      "index": 4,
      "label": "Cold email B2B et RGPD : ce qu'on applique",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/prospection-linkedin.json",
      "slug": "prospection-linkedin",
      "route": "/services/prospection-linkedin",
      "index": 5,
      "label": "Conditions de LinkedIn et RGPD : ce qu'on applique",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/social-selling-ia.json",
      "slug": "social-selling-ia",
      "route": "/services/social-selling-ia",
      "index": 4,
      "label": "Les signaux qu'on suit",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/services/systeme-acquisition",
      "index": 3,
      "label": "Quatre outils, branchés au reste",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing/integration-crm.json",
      "slug": "integration-crm",
      "route": "src/content/services/crm-scoring-routing/integration-crm.json",
      "index": 7,
      "label": "Les briques d'un CRM branché et propre, sur HubSpot ou Pipedrive",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels/landing-page-google-ads.json",
      "slug": "landing-page-google-ads",
      "route": "src/content/services/landing-pages-tunnels/landing-page-google-ads.json",
      "index": 7,
      "label": "Les briques d'une landing qui convertit le clic payé",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/maintenance-growth.json",
      "slug": "maintenance-growth",
      "route": "src/content/services/maintenance-growth.json",
      "index": 7,
      "label": "Les briques d'une maintenance qui fait vivre le site",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/maintenance-growth.json",
      "slug": "maintenance-growth",
      "route": "src/content/services/maintenance-growth.json",
      "index": 8,
      "label": "Votre site sur Vercel, déployé et surveillé",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/publicite-en-ligne.json",
      "slug": "publicite-en-ligne",
      "route": "src/content/services/publicite-en-ligne.json",
      "index": 7,
      "label": "Les leviers d'une publicité qui rapporte",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi/relance-devis.json",
      "slug": "relance-devis",
      "route": "src/content/services/sequences-de-suivi/relance-devis.json",
      "index": 7,
      "label": "Les briques d'une relance de devis qui signe",
      "background": "paper"
    }
  ],
  "feature-split-media": [
    {
      "collection": "lp",
      "file": "lp/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/lp/site-web-intelligent",
      "index": 3,
      "label": "Le site est le socle. Le reste se branche dessus.",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/visibilite-google-ia.json",
      "slug": "visibilite-google-ia",
      "route": "/lp/visibilite-google-ia",
      "index": 5,
      "label": "llms.txt n'est pas votre stratégie de visibilité.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/template-service-ref.json",
      "slug": "template-service-ref",
      "route": "/services/template-service-ref",
      "index": 7,
      "label": "Un pilotage lisible en un coup d'œil",
      "background": "paper-2"
    }
  ],
  "feature-zigzag": [
    {
      "collection": "audits",
      "file": "audits/audit-site-web-intelligent.json",
      "slug": "audit-site-web-intelligent",
      "route": "/audit-site-web-intelligent",
      "index": 2,
      "label": "Les quatre angles qu'on passe en revue",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-reporting.json",
      "slug": "reduire-reporting",
      "route": "/cas-usages/reduire-reporting",
      "index": 1,
      "label": "Là où le reporting coûte",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-temps-cms.json",
      "slug": "reduire-temps-cms",
      "route": "/cas-usages/reduire-temps-cms",
      "index": 1,
      "label": "Là où le temps part",
      "background": "paper-2"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/avant-apres.json",
      "slug": "avant-apres",
      "route": "/demonstrations/avant-apres",
      "index": 2,
      "label": "Là où l'écart se creuse",
      "background": "paper"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/demonstrations/site-web-intelligent",
      "index": 2,
      "label": "Quatre choses qu'un site classique ne fait pas",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-cursor.json",
      "slug": "claude-code-vs-cursor",
      "route": "/ressources/comparatifs/claude-code-vs-cursor",
      "index": 3,
      "label": "Cinq lignes de fracture",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/geo-vs-seo.json",
      "slug": "geo-vs-seo",
      "route": "/ressources/comparatifs/geo-vs-seo",
      "index": 4,
      "label": "Trois conséquences pour un budget",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/site-web-intelligent-vs-wordpress.json",
      "slug": "site-web-intelligent-vs-wordpress",
      "route": "/ressources/comparatifs/site-web-intelligent-vs-wordpress",
      "index": 3,
      "label": "Là où le Site Web Intelligent creuse l'écart",
      "background": "paper-2"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/diagnostics/claude-pme",
      "index": 4,
      "label": "Ce qui détermine votre préparation",
      "background": "paper-2"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/maturite-ia.json",
      "slug": "maturite-ia",
      "route": "/ressources/diagnostics/maturite-ia",
      "index": 2,
      "label": "Ce que mesurent les dix questions",
      "background": "paper-2"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/referent-ia.json",
      "slug": "referent-ia",
      "route": "/ressources/diagnostics/referent-ia",
      "index": 4,
      "label": "Ce que fait concrètement un référent",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 5,
      "label": "Trois fonctions qui font d'un outil individuel un outil d'équipe",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 5,
      "label": "Ce que Claude Design produit, et ce que vous devez apporter",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 12,
      "label": "Trois fonctionnalités qui changent le travail d'une PME",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 6,
      "label": "Qui décide, qui voit quoi, et comment combler les trous",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 6,
      "label": "Marketplaces officielles, dépôt ouvert, Claude Marketplace",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 10,
      "label": "Par où commencer selon votre profil",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 13,
      "label": "Écrire, sécuriser, diffuser",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 5,
      "label": "Ce que la mission tranche pour vous",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 5,
      "label": "Trois chantiers, dans cet ordre",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/systemes-operationnels-ia.json",
      "slug": "systemes-operationnels-ia",
      "route": "/services/systemes-operationnels-ia",
      "index": 4,
      "label": "Comment les modules se nourrissent",
      "background": "paper-2"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/integration-claude.json",
      "slug": "integration-claude",
      "route": "src/content/demonstrations/integration-claude.json",
      "index": 2,
      "label": "Le même process, deux mondes",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing/integration-crm.json",
      "slug": "integration-crm",
      "route": "src/content/services/crm-scoring-routing/integration-crm.json",
      "index": 10,
      "label": "Le CRM reste propre après le branchement",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi/relance-devis.json",
      "slug": "relance-devis",
      "route": "src/content/services/sequences-de-suivi/relance-devis.json",
      "index": 10,
      "label": "La relance continue de s'affiner après le lancement",
      "background": "paper-2"
    }
  ],
  "footer-cta-band": [
    {
      "collection": "audits",
      "file": "audits/audit-ia-pme.json",
      "slug": "audit-ia-pme",
      "route": "/audit-ia-pme",
      "index": 4,
      "label": "Quarante-cinq minutes, et une liste de tâches classées par priorité.",
      "background": "ink"
    },
    {
      "collection": "audits",
      "file": "audits/audit-site-web-intelligent.json",
      "slug": "audit-site-web-intelligent",
      "route": "/audit-site-web-intelligent",
      "index": 8,
      "label": "Quarante-cinq minutes pour voir où votre site perd des leads.",
      "background": "ink"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/centraliser-donnees.json",
      "slug": "centraliser-donnees",
      "route": "/cas-usages/centraliser-donnees",
      "index": 7,
      "label": "Combien de versions du même chiffre circulent chez vous ?",
      "background": "ink"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/finance-comptabilite.json",
      "slug": "finance-comptabilite",
      "route": "/cas-usages/finance-comptabilite",
      "index": 14,
      "label": "Qui ressaisit encore, et combien de pièces par mois ?",
      "background": "ink"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/generer-plus-de-leads.json",
      "slug": "generer-plus-de-leads",
      "route": "/cas-usages/generer-plus-de-leads",
      "index": 7,
      "label": "Où vos demandes attendent-elles ?",
      "background": "ink"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-reporting.json",
      "slug": "reduire-reporting",
      "route": "/cas-usages/reduire-reporting",
      "index": 8,
      "label": "Passez du copier-coller à la décision.",
      "background": "ink"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-temps-cms.json",
      "slug": "reduire-temps-cms",
      "route": "/cas-usages/reduire-temps-cms",
      "index": 8,
      "label": "Reprenez la main sur votre contenu, sans dépendre de personne.",
      "background": "ink"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/rh.json",
      "slug": "rh",
      "route": "/cas-usages/rh",
      "index": 16,
      "label": "Que se passe-t-il entre la signature et le premier jour ?",
      "background": "ink"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/standardiser-processus.json",
      "slug": "standardiser-processus",
      "route": "/cas-usages/standardiser-processus",
      "index": 7,
      "label": "Quelle procédure ne tient que sur une personne ?",
      "background": "ink"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/support-sav.json",
      "slug": "support-sav",
      "route": "/cas-usages/support-sav",
      "index": 13,
      "label": "Quelles demandes reviennent chaque semaine ?",
      "background": "ink"
    },
    {
      "collection": "audits",
      "file": "audits/conformite-ia.json",
      "slug": "conformite-ia",
      "route": "/conformite-ia",
      "index": 9,
      "label": "Faire l'inventaire de vos usages d'IA avant qu'on vous le demande.",
      "background": "ink"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/avant-apres.json",
      "slug": "avant-apres",
      "route": "/demonstrations/avant-apres",
      "index": 7,
      "label": "Vous avez vu la différence. Mesurons-la chez vous.",
      "background": "ink"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/demonstrations/site-web-intelligent",
      "index": 7,
      "label": "Votre site mérite mieux qu'une plaquette. Passons à l'acte.",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/bordeaux.json",
      "slug": "bordeaux",
      "route": "/implantations/bordeaux",
      "index": 7,
      "label": "Parlons de vos processus, à Bordeaux ou en visio.",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/dijon.json",
      "slug": "dijon",
      "route": "/implantations/dijon",
      "index": 7,
      "label": "Quelle commande, quelle fiche, quel certificat vous prend du temps ?",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/lille.json",
      "slug": "lille",
      "route": "/implantations/lille",
      "index": 7,
      "label": "Commençons par 45 minutes en visio.",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/lyon.json",
      "slug": "lyon",
      "route": "/implantations/lyon",
      "index": 7,
      "label": "Commençons par 45 minutes en visio.",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/marseille.json",
      "slug": "marseille",
      "route": "/implantations/marseille",
      "index": 7,
      "label": "Commençons par 45 minutes en visio.",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/montpellier.json",
      "slug": "montpellier",
      "route": "/implantations/montpellier",
      "index": 8,
      "label": "Un ou deux chantiers classés en 45 minutes.",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/nantes.json",
      "slug": "nantes",
      "route": "/implantations/nantes",
      "index": 7,
      "label": "Combien de temps prend un devis chez vous aujourd'hui ?",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/paris.json",
      "slug": "paris",
      "route": "/implantations/paris",
      "index": 7,
      "label": "Un premier échange en visio, depuis Paris.",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/strasbourg.json",
      "slug": "strasbourg",
      "route": "/implantations/strasbourg",
      "index": 7,
      "label": "Commençons par 45 minutes en visio.",
      "background": "ink"
    },
    {
      "collection": "implantations",
      "file": "implantations/toulouse.json",
      "slug": "toulouse",
      "route": "/implantations/toulouse",
      "index": 7,
      "label": "Commençons par 45 minutes en visio.",
      "background": "ink"
    },
    {
      "collection": "lp",
      "file": "lp/hub.json",
      "slug": "hub",
      "route": "/lp/hub",
      "index": 4,
      "label": "Vous hésitez entre plusieurs systèmes ? On vous oriente en 45 minutes.",
      "background": "ink"
    },
    {
      "collection": "lp",
      "file": "lp/implementation-ia.json",
      "slug": "implementation-ia",
      "route": "/lp/implementation-ia",
      "index": 10,
      "label": "Quelle tâche votre équipe refait-elle chaque semaine ?",
      "background": "ink"
    },
    {
      "collection": "lp",
      "file": "lp/logiciel-metier.json",
      "slug": "logiciel-metier",
      "route": "/lp/logiciel-metier",
      "index": 10,
      "label": "Quel fichier fait tourner votre métier ?",
      "background": "ink"
    },
    {
      "collection": "lp",
      "file": "lp/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/lp/site-web-intelligent",
      "index": 11,
      "label": "Un site qui fait avancer la vente. Un audit pour voir si on peut le construire ensemble.",
      "background": "ink"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/lp/systeme-acquisition",
      "index": 12,
      "label": "Voyons où votre acquisition perd des opportunités.",
      "background": "ink"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-ia-marketing.json",
      "slug": "systeme-ia-marketing",
      "route": "/lp/systeme-ia-marketing",
      "index": 12,
      "label": "Identifions les tâches qui méritent un système, et celles qui doivent rester humaines.",
      "background": "ink"
    },
    {
      "collection": "lp",
      "file": "lp/visibilite-google-ia.json",
      "slug": "visibilite-google-ia",
      "route": "/lp/visibilite-google-ia",
      "index": 11,
      "label": "Mesurez ce qui manque à votre visibilité maintenant.",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/chatgpt-claude-gemini-perplexity-pme.json",
      "slug": "chatgpt-claude-gemini-perplexity-pme",
      "route": "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme",
      "index": 15,
      "label": "L'outil compte moins que le cadre : tâches, données, test.",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-codex-vs-vibe.json",
      "slug": "claude-code-vs-codex-vs-vibe",
      "route": "/ressources/comparatifs/claude-code-vs-codex-vs-vibe",
      "index": 10,
      "label": "Choisir l'agent, puis régler ce qu'il a le droit de faire.",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-cursor.json",
      "slug": "claude-code-vs-cursor",
      "route": "/ressources/comparatifs/claude-code-vs-cursor",
      "index": 7,
      "label": "Le bon outil dépend du travail que vous voulez déléguer.",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 20,
      "label": "L'agent compte moins que ce qu'il a le droit de faire.",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-platform-vs-openai-platform.json",
      "slug": "claude-platform-vs-openai-platform",
      "route": "/ressources/comparatifs/claude-platform-vs-openai-platform",
      "index": 13,
      "label": "La bonne plateforme se choisit sur vos données et vos contraintes.",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 18,
      "label": "L'outil compte moins que le cadre.",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/crm-sur-mesure-vs-crm-du-marche.json",
      "slug": "crm-sur-mesure-vs-crm-du-marche",
      "route": "/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche",
      "index": 12,
      "label": "Le bon CRM se choisit sur votre processus, pas sur une démo.",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/formateur-ia-organisme-freelance-agence.json",
      "slug": "formateur-ia-organisme-freelance-agence",
      "route": "/ressources/comparatifs/formateur-ia-organisme-freelance-agence",
      "index": 11,
      "label": "Le programme se monte sur vos tâches, pas sur un catalogue.",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/geo-vs-seo.json",
      "slug": "geo-vs-seo",
      "route": "/ressources/comparatifs/geo-vs-seo",
      "index": 8,
      "label": "Avant de payer du GEO, mesurez où vous en êtes.",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 18,
      "label": "Le moteur compte moins que la façon de l'exploiter.",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/logiciel-gestion-chantier-btp.json",
      "slug": "logiciel-gestion-chantier-btp",
      "route": "/ressources/comparatifs/logiciel-gestion-chantier-btp",
      "index": 11,
      "label": "Un logiciel BTP qui ne colle pas à vos chantiers ?",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/lovable-vs-developpement-sur-mesure.json",
      "slug": "lovable-vs-developpement-sur-mesure",
      "route": "/ressources/comparatifs/lovable-vs-developpement-sur-mesure",
      "index": 11,
      "label": "Un prototype à regarder avant d'aller plus loin ?",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/meilleurs-crm-pme.json",
      "slug": "meilleurs-crm-pme",
      "route": "/ressources/comparatifs/meilleurs-crm-pme",
      "index": 11,
      "label": "Le bon CRM se choisit sur votre processus, pas sur une grille de prix.",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/mistral-vs-claude-pme.json",
      "slug": "mistral-vs-claude-pme",
      "route": "/ressources/comparatifs/mistral-vs-claude-pme",
      "index": 15,
      "label": "Le modèle compte moins que le cadre : données, contrat, test.",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make.json",
      "slug": "n8n-vs-make",
      "route": "/ressources/comparatifs/n8n-vs-make",
      "index": 9,
      "label": "Le bon outil se choisit sur vos tâches, pas sur un tableau.",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make-vs-zapier.json",
      "slug": "n8n-vs-make-vs-zapier",
      "route": "/ressources/comparatifs/n8n-vs-make-vs-zapier",
      "index": 11,
      "label": "Trois outils, un seul bon : celui qui colle à vos tâches, pas celui du tableau.",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/site-web-intelligent-vs-wordpress.json",
      "slug": "site-web-intelligent-vs-wordpress",
      "route": "/ressources/comparatifs/site-web-intelligent-vs-wordpress",
      "index": 8,
      "label": "Un site qui travaille, pas une dette à porter.",
      "background": "ink"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/diagnostics/claude-pme",
      "index": 10,
      "label": "Vous savez si vous êtes prêts. Cadrons le déploiement.",
      "background": "ink"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/maturite-ia.json",
      "slug": "maturite-ia",
      "route": "/ressources/diagnostics/maturite-ia",
      "index": 4,
      "label": "Vous connaissez votre niveau. L'audit dit par quelle tâche commencer.",
      "background": "ink"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/referent-ia.json",
      "slug": "referent-ia",
      "route": "/ressources/diagnostics/referent-ia",
      "index": 10,
      "label": "Vous savez s'il vous faut un référent. Passons au prochain pas.",
      "background": "ink"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/ressources/diagnostics/site-web-intelligent",
      "index": 9,
      "label": "Vous savez où vous en êtes. Regardons votre site réel.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/accompagnement-ia-pme.json",
      "slug": "accompagnement-ia-pme",
      "route": "/ressources/guides/accompagnement-ia-pme",
      "index": 14,
      "label": "Savoir quelle forme vous convient, avant de signer quoi que ce soit.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 17,
      "label": "Savoir si votre tâche demande un agent, ou seulement un workflow.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 22,
      "label": "Savoir quelles demandes un agent peut traiter chez vous, avant d'en construire un. L'audit est gratuit.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/ai-act-pme-calendrier.json",
      "slug": "ai-act-pme-calendrier",
      "route": "/ressources/guides/ai-act-pme-calendrier",
      "index": 15,
      "label": "Savoir lesquels de vos usages d'IA demandent une attention, et lesquels n'en demandent aucune.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/aides-financement-projet-ia.json",
      "slug": "aides-financement-projet-ia",
      "route": "/ressources/guides/aides-financement-projet-ia",
      "index": 15,
      "label": "Un projet écrit et chiffré avant de déposer un dossier. L'audit est gratuit.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 19,
      "label": "Un relevé de départ avant de changer quoi que ce soit.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-comptable.json",
      "slug": "automatisation-comptable",
      "route": "/ressources/guides/automatisation-comptable",
      "index": 10,
      "label": "Vos pièces, vos flux, un ordre de marche.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 23,
      "label": "Un échantillon de vos factures, un tableau d'écarts, une décision.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 20,
      "label": "Un brief précis, des devis que vous pouvez comparer.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/chatbot-transparence-article-50.json",
      "slug": "chatbot-transparence-article-50",
      "route": "/ressources/guides/chatbot-transparence-article-50",
      "index": 14,
      "label": "Savoir lequel de vos agents doit afficher « IA », et le faire proprement.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 17,
      "label": "Savoir ce que vos équipes font déjà avec ChatGPT, avant de généraliser.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-business.json",
      "slug": "chatgpt-business",
      "route": "/ressources/guides/chatgpt-business",
      "index": 15,
      "label": "Des sièges qui servent, et une liste écrite de ce qui n'y entre pas.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 21,
      "label": "Un agent qui suit vos dossiers, avec des règles que vous écrivez.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 22,
      "label": "Un prestataire qui vous dit où il n'est pas utile. Ça se vérifie en 45 minutes.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-api.json",
      "slug": "claude-api",
      "route": "/ressources/guides/claude-api",
      "index": 15,
      "label": "Savoir si l'API Claude vous sert avant de payer un jeton.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 17,
      "label": "Claude Code chez vous : on vérifie d'abord que c'est le bon outil.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-mods.json",
      "slug": "claude-code-mods",
      "route": "/ressources/guides/claude-code-mods",
      "index": 13,
      "label": "Personnaliser Claude Code sans ouvrir vos postes à n'importe quel code.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 19,
      "label": "Savoir quelles tâches confier à Claude, et avec quels réglages.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 17,
      "label": "Savoir ce que Claude Design peut produire chez vous, et ce qu'il faut confier à un pro.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-desktop.json",
      "slug": "claude-desktop",
      "route": "/ressources/guides/claude-desktop",
      "index": 12,
      "label": "Savoir quoi installer, sur quels postes, avec quelles règles.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 21,
      "label": "Un agent qui travaille pour vous, sans attendre l'ouverture de Duet en France.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-en-panne.json",
      "slug": "claude-en-panne",
      "route": "/ressources/guides/claude-en-panne",
      "index": 11,
      "label": "Vos automatisations Claude tiennent-elles un jour de panne ?",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-finance-pme.json",
      "slug": "claude-finance-pme",
      "route": "/ressources/guides/claude-finance-pme",
      "index": 15,
      "label": "Une tâche financière choisie, une validation humaine écrite, avant d'automatiser quoi que ce soit.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 23,
      "label": "Savoir quelle offre Claude prendre, et pour combien de sièges, avant la première facture.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 18,
      "label": "Le plugin est américain. Votre compta ne l'est pas.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-gratuit.json",
      "slug": "claude-gratuit",
      "route": "/ressources/guides/claude-gratuit",
      "index": 13,
      "label": "Savoir quels comptes Claude existent dans l'équipe, et lesquels doivent passer sous conditions commerciales.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 22,
      "label": "Vous savez ce que Claude fait. Reste à savoir ce qu'il ferait chez vous.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-in-chrome-entreprise.json",
      "slug": "claude-in-chrome-entreprise",
      "route": "/ressources/guides/claude-in-chrome-entreprise",
      "index": 16,
      "label": "Une liste de sites, une règle d'une page, un groupe pilote : avant l'installation.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-managed-agents.json",
      "slug": "claude-managed-agents",
      "route": "/ressources/guides/claude-managed-agents",
      "index": 16,
      "label": "Choisissez la bonne voie pour votre agent avant d'écrire une ligne de code.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 17,
      "label": "Un plugin qui porte votre méthode, diffusé à ceux qui en ont besoin.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 30,
      "label": "Vous savez par où commencer. Cadrons votre premier cas.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 18,
      "label": "Sachez quelles données passent par Claude avant qu'il soit trop tard.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 22,
      "label": "Vos procédures en skills qui tournent, pour toute l'équipe",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-tpe.json",
      "slug": "claude-tpe",
      "route": "/ressources/guides/claude-tpe",
      "index": 15,
      "label": "Choisissez le bon compte et un premier usage avant la première facture.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/combien-coute-un-agent-ia-pme.json",
      "slug": "combien-coute-un-agent-ia-pme",
      "route": "/ressources/guides/combien-coute-un-agent-ia-pme",
      "index": 15,
      "label": "Sachez si un agent vaut son coût chez vous, avant la première heure facturée.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 17,
      "label": "Savoir ce que vos licences Claude vous coûteront, avant d'acheter la première. L'audit est gratuit.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/cout-projet-ia-pme.json",
      "slug": "cout-projet-ia-pme",
      "route": "/ressources/guides/cout-projet-ia-pme",
      "index": 16,
      "label": "Un coût complet chiffré sur un périmètre écrit, avant la première heure facturée. L'audit est gratuit.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/deepseek.json",
      "slug": "deepseek",
      "route": "/ressources/guides/deepseek",
      "index": 14,
      "label": "Un salarié veut DeepSeek demain matin. Qu'est-ce que vous lui répondez ?",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/devis-automatise.json",
      "slug": "devis-automatise",
      "route": "/ressources/guides/devis-automatise",
      "index": 14,
      "label": "Savoir si vos devis valent d'être automatisés, et par où commencer.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/exports-erp-assistant-ia.json",
      "slug": "exports-erp-assistant-ia",
      "route": "/ressources/guides/exports-erp-assistant-ia",
      "index": 10,
      "label": "Faites se rejoindre vos exports avant le premier rapport.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/financement-formation-ia-opco.json",
      "slug": "financement-formation-ia-opco",
      "route": "/ressources/guides/financement-formation-ia-opco",
      "index": 14,
      "label": "On vérifie la prise en charge avant de vous engager.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/gemini.json",
      "slug": "gemini",
      "route": "/ressources/guides/gemini",
      "index": 16,
      "label": "Gemini est peut-être déjà dans votre abonnement : faites le point en 45 minutes.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 18,
      "label": "Avant de choisir un assistant, faites cartographier ce qui y passe déjà.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 22,
      "label": "Savoir si Hermes Agent a sa place chez vous, et à quelles conditions.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/ia-image-entreprise.json",
      "slug": "ia-image-entreprise",
      "route": "/ressources/guides/ia-image-entreprise",
      "index": 15,
      "label": "Vos équipes génèrent peut-être déjà des images : faites le point en 45 minutes.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/ia-video-entreprise.json",
      "slug": "ia-video-entreprise",
      "route": "/ressources/guides/ia-video-entreprise",
      "index": 14,
      "label": "Une première vidéo IA utile, consentements en règle : faisons le point en 45 minutes.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/installer-claude-code.json",
      "slug": "installer-claude-code",
      "route": "/ressources/guides/installer-claude-code",
      "index": 13,
      "label": "Installer Claude Code sur dix postes, avec les bons réglages.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 17,
      "label": "Installer n8n est la partie facile. Le tenir sécurisé et à jour est le vrai travail.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/llm-rag-dirigeant.json",
      "slug": "llm-rag-dirigeant",
      "route": "/ressources/guides/llm-rag-dirigeant",
      "index": 15,
      "label": "Savoir si vos documents justifient un RAG, ou si une solution simple suffit.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/mcp-claude.json",
      "slug": "mcp-claude",
      "route": "/ressources/guides/mcp-claude",
      "index": 14,
      "label": "Brancher vos outils sur un assistant, avec des droits que vous avez décidés.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/mesurer-visibilite-ia-chatgpt.json",
      "slug": "mesurer-visibilite-ia-chatgpt",
      "route": "/ressources/guides/mesurer-visibilite-ia-chatgpt",
      "index": 14,
      "label": "Savoir où vous en êtes avant de changer quoi que ce soit.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/mistral-ai.json",
      "slug": "mistral-ai",
      "route": "/ressources/guides/mistral-ai",
      "index": 16,
      "label": "Un assistant IA se choisit sur vos tâches, pas sur une fiche produit.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/mode-agent-chatgpt-agents-claude.json",
      "slug": "mode-agent-chatgpt-agents-claude",
      "route": "/ressources/guides/mode-agent-chatgpt-agents-claude",
      "index": 16,
      "label": "Une tâche, des droits écrits, un journal : avant l'abonnement.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-auto-heberge-rgpd.json",
      "slug": "n8n-auto-heberge-rgpd",
      "route": "/ressources/guides/n8n-auto-heberge-rgpd",
      "index": 13,
      "label": "Choisir entre Cloud et auto-hébergé, puis régler la purge et les accès.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 18,
      "label": "n8n Cloud ou auto-hébergé : décidez avant le premier workflow.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/nod-n8n.json",
      "slug": "nod-n8n",
      "route": "/ressources/guides/nod-n8n",
      "index": 14,
      "label": "Une tâche en tête ? En 45 minutes, on vous dit si c'est Nod, un workflow n8n ou rien du tout.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 20,
      "label": "Savoir si OpenClaw convient à votre usage, et ce qu'il faut durcir avant.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/prompt-engineering-pme.json",
      "slug": "prompt-engineering-pme",
      "route": "/ressources/guides/prompt-engineering-pme",
      "index": 13,
      "label": "Des consignes écrites sur vos tâches, testées sur vos dossiers.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/publicite-chatgpt.json",
      "slug": "publicite-chatgpt",
      "route": "/ressources/guides/publicite-chatgpt",
      "index": 11,
      "label": "Être cité d'abord, payer ensuite : on regarde ce qui vaut le test.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 18,
      "label": "Le bon modèle pour chaque tâche, testé sur vos cas avant la première facture.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-logiciel-metier.json",
      "slug": "refonte-logiciel-metier",
      "route": "/ressources/guides/refonte-logiciel-metier",
      "index": 14,
      "label": "Garder, réécrire ou remplacer : on le décide sur votre outil.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 20,
      "label": "Savoir s'il faut corriger votre site ou le refaire.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/rgpd-agents-ia-checklist.json",
      "slug": "rgpd-agents-ia-checklist",
      "route": "/ressources/guides/rgpd-agents-ia-checklist",
      "index": 14,
      "label": "Passer vos agents IA au crible du RGPD avant la mise en production.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/roi-automatisation.json",
      "slug": "roi-automatisation",
      "route": "/ressources/guides/roi-automatisation",
      "index": 13,
      "label": "Un seuil de rentabilité calculé sur vos chiffres, pas sur une moyenne de marché.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/rpa-ou-agent-ia.json",
      "slug": "rpa-ou-agent-ia",
      "route": "/ressources/guides/rpa-ou-agent-ia",
      "index": 13,
      "label": "Savoir si votre tâche demande un robot, une API ou un agent.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/second-cerveau-entreprise.json",
      "slug": "second-cerveau-entreprise",
      "route": "/ressources/guides/second-cerveau-entreprise",
      "index": 15,
      "label": "Vérifions d'abord si un projet Claude suffit, avant de construire une base.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/taches-a-automatiser-pme.json",
      "slug": "taches-a-automatiser-pme",
      "route": "/ressources/guides/taches-a-automatiser-pme",
      "index": 14,
      "label": "Votre liste de tâches, classée et tranchée en 45 minutes.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 17,
      "label": "Un scénario qui trie vos e-mails, chiffré en crédits avant la première heure facturée.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-qualification-leads.json",
      "slug": "agent-qualification-leads",
      "route": "/services/agent-qualification-leads",
      "index": 12,
      "label": "Combien de demandes lisez-vous avant de trouver la bonne ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-traitement-documents.json",
      "slug": "agent-traitement-documents",
      "route": "/services/agent-traitement-documents",
      "index": 12,
      "label": "Combien de pièces ressaisissez-vous chaque semaine ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/agent-vocal-ia.json",
      "slug": "agent-vocal-ia",
      "route": "/services/agent-vocal-ia",
      "index": 13,
      "label": "Combien d'appels répétitifs recevez-vous chaque semaine ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 20,
      "label": "Quelle tâche confieriez-vous à un agent ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source.json",
      "slug": "agents-ia-open-source",
      "route": "/services/agents-ia-open-source",
      "index": 15,
      "label": "Un moteur ouvert a-t-il sa place chez vous ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/applications-internes.json",
      "slug": "applications-internes",
      "route": "/services/applications-internes",
      "index": 10,
      "label": "Quel tableur fait office de logiciel chez vous ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/audit-seo-technique.json",
      "slug": "audit-seo-technique",
      "route": "/services/audit-seo-technique",
      "index": 13,
      "label": "Combien de vos pages Google a-t-il réellement indexées ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/automatisation-reseaux-sociaux.json",
      "slug": "automatisation-reseaux-sociaux",
      "route": "/services/automatisation-reseaux-sociaux",
      "index": 14,
      "label": "Combien de temps passez-vous à republier le même contenu ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/automatisations.json",
      "slug": "automatisations",
      "route": "/services/automatisations",
      "index": 16,
      "label": "Quel process vous coûte le plus d'heures chaque semaine ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/back-office-sur-mesure.json",
      "slug": "back-office-sur-mesure",
      "route": "/services/back-office-sur-mesure",
      "index": 12,
      "label": "Quelle ressaisie vous coûte le plus de temps ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/base-de-connaissance-ia.json",
      "slug": "base-de-connaissance-ia",
      "route": "/services/base-de-connaissance-ia",
      "index": 15,
      "label": "Vérifions d'abord si vous en avez besoin.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/branding.json",
      "slug": "branding",
      "route": "/services/branding",
      "index": 12,
      "label": "Où votre marque est-elle appliquée aujourd'hui ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting/centralisation-donnees.json",
      "slug": "centralisation-donnees",
      "route": "/services/centralisation-donnees",
      "index": 14,
      "label": "Combien de fois par mois exportez-vous le même fichier ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/branding/charte-graphique-brand-book.json",
      "slug": "charte-graphique-brand-book",
      "route": "/services/charte-graphique-brand-book",
      "index": 11,
      "label": "Votre marque est-elle appliquée pareil partout ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/cold-email-b2b.json",
      "slug": "cold-email-b2b",
      "route": "/services/cold-email-b2b",
      "index": 14,
      "label": "Vos e-mails froids arrivent-ils jusqu'à la boîte de réception ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 17,
      "label": "Par quoi commencer, et que laisser de côté ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing.json",
      "slug": "crm-scoring-routing",
      "route": "/services/crm-scoring-routing",
      "index": 12,
      "label": "Combien de demandes se perdent avant d'atteindre un commercial ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/developpement-sur-mesure.json",
      "slug": "developpement-sur-mesure",
      "route": "/services/developpement-sur-mesure",
      "index": 10,
      "label": "Quel outil faites-vous encore à la main ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting.json",
      "slug": "donnees-reporting",
      "route": "/services/donnees-reporting",
      "index": 13,
      "label": "Combien de jours par mois passez-vous à compiler des chiffres ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/erp-crm-sur-mesure.json",
      "slug": "erp-crm-sur-mesure",
      "route": "/services/erp-crm-sur-mesure",
      "index": 10,
      "label": "Votre CRM vous suit-il, ou le contournez-vous ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/ia-marketing.json",
      "slug": "ia-marketing",
      "route": "/services/ia-marketing",
      "index": 12,
      "label": "D'où viennent vos demandes, et où se perdent-elles ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/branding/identite-de-marque.json",
      "slug": "identite-de-marque",
      "route": "/services/identite-de-marque",
      "index": 12,
      "label": "Que dit votre marque de vous aujourd'hui ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/implementation-ia-pme.json",
      "slug": "implementation-ia-pme",
      "route": "/services/implementation-ia-pme",
      "index": 12,
      "label": "Par quel chantier commencer ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-chatgpt-openai.json",
      "slug": "integration-chatgpt-openai",
      "route": "/services/integration-chatgpt-openai",
      "index": 13,
      "label": "Vos équipes utilisent déjà ChatGPT : qui encadre, et avec quelles règles ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 18,
      "label": "Claude est déjà utilisé chez vous. Reste à l'encadrer.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-hermes-agent.json",
      "slug": "integration-hermes-agent",
      "route": "/services/integration-hermes-agent",
      "index": 14,
      "label": "Hermes Agent a-t-il sa place chez vous, et à quelles conditions ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-mistral-ai.json",
      "slug": "integration-mistral-ai",
      "route": "/services/integration-mistral-ai",
      "index": 13,
      "label": "Quelle exigence de données pèse sur votre choix de modèle ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-openclaw.json",
      "slug": "integration-openclaw",
      "route": "/services/integration-openclaw",
      "index": 14,
      "label": "OpenClaw convient-il à votre usage, et que faut-il durcir avant ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels.json",
      "slug": "landing-pages-tunnels",
      "route": "/services/landing-pages-tunnels",
      "index": 10,
      "label": "Votre landing page attire-t-elle les bonnes demandes ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/licences-claude-team-enterprise.json",
      "slug": "licences-claude-team-enterprise",
      "route": "/services/licences-claude-team-enterprise",
      "index": 12,
      "label": "Qui utilise Claude chez vous, et sur quel compte ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/lovable.json",
      "slug": "lovable",
      "route": "/services/lovable",
      "index": 12,
      "label": "Votre prototype Lovable est-il prêt pour de vrais utilisateurs ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/mvp-saas.json",
      "slug": "mvp-saas",
      "route": "/services/mvp-saas",
      "index": 12,
      "label": "Quel est le premier client que votre produit doit convaincre ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/branding/naming-et-positionnement.json",
      "slug": "naming-et-positionnement",
      "route": "/services/naming-et-positionnement",
      "index": 12,
      "label": "Votre nom dit-il ce que vous faites ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/portail-client.json",
      "slug": "portail-client",
      "route": "/services/portail-client",
      "index": 12,
      "label": "Que vous demandent vos clients par e-mail, chaque semaine ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee.json",
      "slug": "prospection-automatisee",
      "route": "/services/prospection-automatisee",
      "index": 11,
      "label": "Votre prospection s'arrête-t-elle quand vous êtes occupés ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/prospection-linkedin.json",
      "slug": "prospection-linkedin",
      "route": "/services/prospection-linkedin",
      "index": 14,
      "label": "Votre cible répond-elle sur LinkedIn ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/redaction-seo-contenu.json",
      "slug": "redaction-seo-contenu",
      "route": "/services/redaction-seo-contenu",
      "index": 12,
      "label": "Quels articles vos clients attendent-ils de vous ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/referencement-ia.json",
      "slug": "referencement-ia",
      "route": "/services/referencement-ia",
      "index": 14,
      "label": "Que répondent les assistants IA quand on les interroge sur votre marché ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/branding/refonte-de-marque.json",
      "slug": "refonte-de-marque",
      "route": "/services/refonte-de-marque",
      "index": 12,
      "label": "Votre marque mérite-t-elle une refonte, ou un ajustement ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/seo-local.json",
      "slug": "seo-local",
      "route": "/services/seo-local",
      "index": 13,
      "label": "Vos clients proches vous trouvent-ils quand ils cherchent ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi.json",
      "slug": "sequences-de-suivi",
      "route": "/services/sequences-de-suivi",
      "index": 13,
      "label": "Combien de devis attendent une relance chez vous ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/shopify.json",
      "slug": "shopify",
      "route": "/services/shopify",
      "index": 13,
      "label": "Votre boutique actuelle est-elle à corriger, à migrer ou à refaire ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia.json",
      "slug": "site-web-ia",
      "route": "/services/site-web-ia",
      "index": 13,
      "label": "Votre site est-il à corriger, à refaire ou à reprendre ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/social-selling-ia.json",
      "slug": "social-selling-ia",
      "route": "/services/social-selling-ia",
      "index": 14,
      "label": "Quels signaux vos prospects émettent-ils déjà ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/sur-mesure.json",
      "slug": "sur-mesure-headless",
      "route": "/services/sur-mesure-headless",
      "index": 12,
      "label": "Votre besoin justifie-t-il vraiment du sur mesure ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/services/systeme-acquisition",
      "index": 9,
      "label": "Quarante-cinq minutes pour savoir par quel outil commencer.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/systeme-commercial.json",
      "slug": "systeme-commercial",
      "route": "/services/systeme-commercial",
      "index": 12,
      "label": "Un système qui alimente, qualifie et relance votre pipeline.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/systemes-operationnels-ia.json",
      "slug": "systemes-operationnels-ia",
      "route": "/services/systemes-operationnels-ia",
      "index": 11,
      "label": "Quarante-cinq minutes pour savoir quoi automatiser.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/template-service-ref.json",
      "slug": "template-service-ref",
      "route": "/services/template-service-ref",
      "index": 13,
      "label": "Câbler votre pipeline.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/webflow.json",
      "slug": "webflow",
      "route": "/services/webflow",
      "index": 11,
      "label": "Votre site actuel est-il le bon outil pour la suite ?",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/wordpress.json",
      "slug": "wordpress",
      "route": "/services/wordpress",
      "index": 14,
      "label": "Votre WordPress est-il à entretenir, à relier ou à refaire ?",
      "background": "ink"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/integration-claude.json",
      "slug": "integration-claude",
      "route": "src/content/demonstrations/integration-claude.json",
      "index": 7,
      "label": "Vous avez vu le résultat. Trouvons votre premier chantier.",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/agents-ia.json",
      "slug": "agents-ia",
      "route": "src/content/formations/agents-ia.json",
      "index": 13,
      "label": "Votre cas d'agent est le programme.",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/automatisation.json",
      "slug": "automatisation",
      "route": "src/content/formations/automatisation.json",
      "index": 13,
      "label": "On construit le programme sur vos tâches, pas sur un catalogue.",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/chatgpt.json",
      "slug": "chatgpt",
      "route": "src/content/formations/chatgpt.json",
      "index": 15,
      "label": "Vos usages ChatGPT d'aujourd'hui servent de matière première.",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/claude-code.json",
      "slug": "claude-code",
      "route": "src/content/formations/claude-code.json",
      "index": 12,
      "label": "Le programme se monte sur votre projet.",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/ia-entreprise.json",
      "slug": "ia-entreprise",
      "route": "src/content/formations/ia-entreprise.json",
      "index": 13,
      "label": "Le parcours se choisit sur vos tâches.",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/ia-hotellerie-restauration.json",
      "slug": "ia-hotellerie-restauration",
      "route": "src/content/formations/ia-hotellerie-restauration.json",
      "index": 12,
      "label": "Vos documents de service sont le programme.",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/index.json",
      "slug": "formations",
      "route": "src/content/formations/index.json",
      "index": 6,
      "label": "Former sur vos tâches, pas sur des démonstrations.",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/make.json",
      "slug": "make",
      "route": "src/content/formations/make.json",
      "index": 13,
      "label": "Vos scénarios Make servent de support de cours.",
      "background": "ink"
    },
    {
      "collection": "formations",
      "file": "formations/n8n.json",
      "slug": "n8n",
      "route": "src/content/formations/n8n.json",
      "index": 13,
      "label": "Vos workflows n8n sont le programme.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing/integration-crm.json",
      "slug": "integration-crm",
      "route": "src/content/services/crm-scoring-routing/integration-crm.json",
      "index": 15,
      "label": "Faites remonter votre donnée toute seule.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels/landing-page-google-ads.json",
      "slug": "landing-page-google-ads",
      "route": "src/content/services/landing-pages-tunnels/landing-page-google-ads.json",
      "index": 13,
      "label": "Convertissez le trafic que vous payez.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/maintenance-growth.json",
      "slug": "maintenance-growth",
      "route": "src/content/services/maintenance-growth.json",
      "index": 15,
      "label": "Donnez à votre site une seconde vie, chaque mois.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/publicite-en-ligne.json",
      "slug": "publicite-en-ligne",
      "route": "src/content/services/publicite-en-ligne.json",
      "index": 13,
      "label": "Transformez votre budget pub en leads mesurés.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi/relance-devis.json",
      "slug": "relance-devis",
      "route": "src/content/services/sequences-de-suivi/relance-devis.json",
      "index": 15,
      "label": "Faites signer les devis que vous oubliez.",
      "background": "ink"
    }
  ],
  "guarantee-block": [
    {
      "collection": "lp",
      "file": "lp/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/lp/site-web-intelligent",
      "index": 9,
      "label": "#9",
      "background": "paper-2"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/lp/systeme-acquisition",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-ia-marketing.json",
      "slug": "systeme-ia-marketing",
      "route": "/lp/systeme-ia-marketing",
      "index": 10,
      "label": "#10",
      "background": "paper-2"
    }
  ],
  "hero-centered": [
    {
      "collection": "lp",
      "file": "lp/hub.json",
      "slug": "hub",
      "route": "/lp/hub",
      "index": 0,
      "label": "Quel système freine votre croissance ?",
      "background": "paper-3"
    },
    {
      "collection": "lp",
      "file": "lp/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/lp/site-web-intelligent",
      "index": 0,
      "label": "Votre site ne devrait pas seulement présenter l'entreprise. Il devrait faire avancer la vente.",
      "background": "paper-3"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/lp/systeme-acquisition",
      "index": 0,
      "label": "Votre acquisition ne manque pas d'outils. Elle manque de système.",
      "background": "paper-3"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-ia-marketing.json",
      "slug": "systeme-ia-marketing",
      "route": "/lp/systeme-ia-marketing",
      "index": 0,
      "label": "Votre équipe n'a pas besoin d'un chatbot de plus. Elle a besoin d'un système qui exécute le travail répétitif.",
      "background": "paper-3"
    },
    {
      "collection": "lp",
      "file": "lp/visibilite-google-ia.json",
      "slug": "visibilite-google-ia",
      "route": "/lp/visibilite-google-ia",
      "index": 0,
      "label": "Être bien classé ne suffit plus. Il faut devenir la source de la réponse.",
      "background": "paper-3"
    }
  ],
  "hero-conversion-funnel": [
    {
      "collection": "services",
      "file": "services/template-service-ref.json",
      "slug": "template-service-ref",
      "route": "/services/template-service-ref",
      "index": 0,
      "label": "Growth System IA",
      "background": "ink"
    }
  ],
  "hero-masthead-card": [
    {
      "collection": "services",
      "file": "services/agents-ia/agent-qualification-leads.json",
      "slug": "agent-qualification-leads",
      "route": "/services/agent-qualification-leads",
      "index": 0,
      "label": "Agent IA de qualification de leads",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-support-client.json",
      "slug": "agent-support-client",
      "route": "/services/agent-support-client",
      "index": 0,
      "label": "Chatbot SAV et agent IA pour votre service client",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-traitement-documents.json",
      "slug": "agent-traitement-documents",
      "route": "/services/agent-traitement-documents",
      "index": 0,
      "label": "Automatisation des factures par un agent IA de traitement de documents",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/audit-seo-technique.json",
      "slug": "audit-seo-technique",
      "route": "/services/audit-seo-technique",
      "index": 0,
      "label": "Audit SEO technique : ce qui freine vos pages, classé par priorité.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisations/automatisation-n8n.json",
      "slug": "automatisation-n8n",
      "route": "/services/automatisation-n8n",
      "index": 0,
      "label": "Agence d'automatisation n8n pour PME",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisations.json",
      "slug": "automatisations",
      "route": "/services/automatisations",
      "index": 0,
      "label": "Automatisation IA de vos processus métier",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/back-office-sur-mesure.json",
      "slug": "back-office-sur-mesure",
      "route": "/services/back-office-sur-mesure",
      "index": 0,
      "label": "Back-office sur mesure et outil interne pour PME",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding.json",
      "slug": "branding",
      "route": "/services/branding",
      "index": 0,
      "label": "Agence de branding : une marque qu'on applique.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting/centralisation-donnees.json",
      "slug": "centralisation-donnees",
      "route": "/services/centralisation-donnees",
      "index": 0,
      "label": "La centralisation des données de votre PME, sans usine à gaz",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/charte-graphique-brand-book.json",
      "slug": "charte-graphique-brand-book",
      "route": "/services/charte-graphique-brand-book",
      "index": 0,
      "label": "Charte graphique et brand book pour PME.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing.json",
      "slug": "crm-scoring-routing",
      "route": "/services/crm-scoring-routing",
      "index": 0,
      "label": "Automatisation CRM et CRM IA pour PME",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/identite-de-marque.json",
      "slug": "identite-de-marque",
      "route": "/services/identite-de-marque",
      "index": 0,
      "label": "Création d'identité de marque pour PME.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/lovable.json",
      "slug": "lovable",
      "route": "/services/lovable",
      "index": 0,
      "label": "Agence Lovable : un prototype qui devient un outil en production.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/mvp-saas.json",
      "slug": "mvp-saas",
      "route": "/services/mvp-saas",
      "index": 0,
      "label": "Développement de MVP SaaS sur mesure pour PME",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/naming-et-positionnement.json",
      "slug": "naming-et-positionnement",
      "route": "/services/naming-et-positionnement",
      "index": 0,
      "label": "Naming et positionnement de marque pour PME.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/portail-client.json",
      "slug": "portail-client",
      "route": "/services/portail-client",
      "index": 0,
      "label": "Portail client sur mesure pour PME",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/redaction-seo-contenu.json",
      "slug": "redaction-seo-contenu",
      "route": "/services/redaction-seo-contenu",
      "index": 0,
      "label": "Agence de rédaction SEO pour PME : des articles qui répondent à une requête, relus et signés.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/referencement-ia.json",
      "slug": "referencement-ia",
      "route": "/services/referencement-ia",
      "index": 0,
      "label": "Agence GEO et référencement IA : être cité par ChatGPT, Perplexity et Gemini.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/refonte-de-marque.json",
      "slug": "refonte-de-marque",
      "route": "/services/refonte-de-marque",
      "index": 0,
      "label": "Refonte de marque pour PME : garder ce qui fonctionne.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu.json",
      "slug": "seo-geo-contenu",
      "route": "/services/seo-geo-contenu",
      "index": 0,
      "label": "Agence SEO et référencement naturel pour PME, suivi jusqu'à la demande.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/seo-local.json",
      "slug": "seo-local",
      "route": "/services/seo-local",
      "index": 0,
      "label": "Agence SEO local : être trouvé par les clients de votre zone.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/shopify.json",
      "slug": "shopify",
      "route": "/services/shopify",
      "index": 0,
      "label": "Agence Shopify : création, refonte, migration et maintenance de votre site.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia.json",
      "slug": "site-web-ia",
      "route": "/services/site-web-ia",
      "index": 0,
      "label": "Création de site internet pour PME : un site qui vend, pas une vitrine qui dort.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/sur-mesure.json",
      "slug": "sur-mesure-headless",
      "route": "/services/sur-mesure-headless",
      "index": 0,
      "label": "Développement web sur mesure : un code qui vous appartient.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/services/systeme-acquisition",
      "index": 0,
      "label": "Acquisition client B2B : des outils de visibilité web pour générer des leads.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/systeme-commercial.json",
      "slug": "systeme-commercial",
      "route": "/services/systeme-commercial",
      "index": 0,
      "label": "Un système commercial B2B sur une seule base.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/systemes-operationnels-ia.json",
      "slug": "systemes-operationnels-ia",
      "route": "/services/systemes-operationnels-ia",
      "index": 0,
      "label": "Agence d'automatisation IA pour PME",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/webflow.json",
      "slug": "webflow",
      "route": "/services/webflow",
      "index": 0,
      "label": "Agence Webflow : un site que votre équipe fait vivre.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/wordpress.json",
      "slug": "wordpress",
      "route": "/services/wordpress",
      "index": 0,
      "label": "Agence WordPress : un site tenu à jour, que vous maîtrisez.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing/integration-crm.json",
      "slug": "integration-crm",
      "route": "src/content/services/crm-scoring-routing/integration-crm.json",
      "index": 0,
      "label": "Intégration CRM pour PME.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels/landing-page-google-ads.json",
      "slug": "landing-page-google-ads",
      "route": "src/content/services/landing-pages-tunnels/landing-page-google-ads.json",
      "index": 0,
      "label": "Une landing page Google Ads qui transforme le clic payé en lead.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/maintenance-growth.json",
      "slug": "maintenance-growth",
      "route": "src/content/services/maintenance-growth.json",
      "index": 0,
      "label": "Agence de maintenance de site web : la maintenance qui fait vivre votre site internet.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/publicite-en-ligne.json",
      "slug": "publicite-en-ligne",
      "route": "src/content/services/publicite-en-ligne.json",
      "index": 0,
      "label": "Agence Google Ads et Meta Ads : un budget dépensé sur les intentions qui rapportent.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi/relance-devis.json",
      "slug": "relance-devis",
      "route": "src/content/services/sequences-de-suivi/relance-devis.json",
      "index": 0,
      "label": "Relance de devis automatique.",
      "background": "paper"
    }
  ],
  "hero-split-media": [
    {
      "collection": "audits",
      "file": "audits/audit-site-web-intelligent.json",
      "slug": "audit-site-web-intelligent",
      "route": "/audit-site-web-intelligent",
      "index": 0,
      "label": "Audit gratuit de votre site web.",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/centraliser-donnees.json",
      "slug": "centraliser-donnees",
      "route": "/cas-usages/centraliser-donnees",
      "index": 0,
      "label": "Centraliser ses données et automatiser le reporting",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/finance-comptabilite.json",
      "slug": "finance-comptabilite",
      "route": "/cas-usages/finance-comptabilite",
      "index": 0,
      "label": "IA et expert-comptable : ce qui s’automatise, ce qui reste humain",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/generer-plus-de-leads.json",
      "slug": "generer-plus-de-leads",
      "route": "/cas-usages/generer-plus-de-leads",
      "index": 0,
      "label": "Automatiser le suivi des leads",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-reporting.json",
      "slug": "reduire-reporting",
      "route": "/cas-usages/reduire-reporting",
      "index": 0,
      "label": "Réduire le temps de reporting.",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-temps-cms.json",
      "slug": "reduire-temps-cms",
      "route": "/cas-usages/reduire-temps-cms",
      "index": 0,
      "label": "Réduire le temps passé sur le CMS.",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/rh.json",
      "slug": "rh",
      "route": "/cas-usages/rh",
      "index": 0,
      "label": "Automatisation RH par l’IA : ce qu’on automatise en PME, ce qu’on évite",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/standardiser-processus.json",
      "slug": "standardiser-processus",
      "route": "/cas-usages/standardiser-processus",
      "index": 0,
      "label": "Standardisation des procédés administratifs : écrire, puis automatiser",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/support-sav.json",
      "slug": "support-sav",
      "route": "/cas-usages/support-sav",
      "index": 0,
      "label": "IA et automatisation du service client et du SAV",
      "background": "paper"
    },
    {
      "collection": "audits",
      "file": "audits/conformite-ia.json",
      "slug": "conformite-ia",
      "route": "/conformite-ia",
      "index": 0,
      "label": "Conformité AI Act et RGPD : ce que doit régler une PME qui utilise l'IA",
      "background": "paper"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/avant-apres.json",
      "slug": "avant-apres",
      "route": "/demonstrations/avant-apres",
      "index": 0,
      "label": "Site d'agence classique vs Site Web Intelligent.",
      "background": "paper"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/demonstrations/site-web-intelligent",
      "index": 0,
      "label": "Un site qui se fait trouver.",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/bordeaux.json",
      "slug": "bordeaux",
      "route": "/implantations/bordeaux",
      "index": 0,
      "label": "Agence IA à Bordeaux, siège de Waimia",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/dijon.json",
      "slug": "dijon",
      "route": "/implantations/dijon",
      "index": 0,
      "label": "Agence IA et automatisation à Dijon",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/lille.json",
      "slug": "lille",
      "route": "/implantations/lille",
      "index": 0,
      "label": "Agence IA et automatisation à Lille",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/lyon.json",
      "slug": "lyon",
      "route": "/implantations/lyon",
      "index": 0,
      "label": "Agence IA à Lyon : automatisation, agents IA et formation",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/marseille.json",
      "slug": "marseille",
      "route": "/implantations/marseille",
      "index": 0,
      "label": "Agence IA et automatisation à Marseille",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/montpellier.json",
      "slug": "montpellier",
      "route": "/implantations/montpellier",
      "index": 0,
      "label": "Agence IA à Montpellier : automatisation et agents IA",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/nantes.json",
      "slug": "nantes",
      "route": "/implantations/nantes",
      "index": 0,
      "label": "Agence IA et automatisation à Nantes",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/paris.json",
      "slug": "paris",
      "route": "/implantations/paris",
      "index": 0,
      "label": "Agence IA à Paris : agents IA, automatisation et formation",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/strasbourg.json",
      "slug": "strasbourg",
      "route": "/implantations/strasbourg",
      "index": 0,
      "label": "Agence IA à Strasbourg : agents LLM et automatisation",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/toulouse.json",
      "slug": "toulouse",
      "route": "/implantations/toulouse",
      "index": 0,
      "label": "Agence IA à Toulouse : automatisation, n8n et formation",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/implementation-ia.json",
      "slug": "implementation-ia",
      "route": "/lp/implementation-ia",
      "index": 0,
      "label": "Implémentation IA en entreprise : de l'audit gratuit à un système qui tourne",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/logiciel-metier.json",
      "slug": "logiciel-metier",
      "route": "/lp/logiciel-metier",
      "index": 0,
      "label": "Logiciel métier sur mesure : votre process, pas celui d'un éditeur",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/chatgpt-claude-gemini-perplexity-pme.json",
      "slug": "chatgpt-claude-gemini-perplexity-pme",
      "route": "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme",
      "index": 0,
      "label": "ChatGPT, Claude, Gemini ou Perplexity : quelle IA choisir en 2026 pour une PME ?",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-codex-vs-vibe.json",
      "slug": "claude-code-vs-codex-vs-vibe",
      "route": "/ressources/comparatifs/claude-code-vs-codex-vs-vibe",
      "index": 0,
      "label": "Claude Code, Codex ou Mistral Vibe : quel agent de code pour une PME ?",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-cursor.json",
      "slug": "claude-code-vs-cursor",
      "route": "/ressources/comparatifs/claude-code-vs-cursor",
      "index": 0,
      "label": "Claude Code vs Cursor.",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 0,
      "label": "Claude Duet vs ChatGPT dots : lequel pour une PME ?",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-platform-vs-openai-platform.json",
      "slug": "claude-platform-vs-openai-platform",
      "route": "/ressources/comparatifs/claude-platform-vs-openai-platform",
      "index": 0,
      "label": "Claude Platform ou OpenAI Platform : lequel choisir pour une PME",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 0,
      "label": "Claude ou ChatGPT : lequel choisir en entreprise ?",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/crm-sur-mesure-vs-crm-du-marche.json",
      "slug": "crm-sur-mesure-vs-crm-du-marche",
      "route": "/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche",
      "index": 0,
      "label": "CRM sur mesure ou CRM du marché : comment choisir pour une PME",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/formateur-ia-organisme-freelance-agence.json",
      "slug": "formateur-ia-organisme-freelance-agence",
      "route": "/ressources/comparatifs/formateur-ia-organisme-freelance-agence",
      "index": 0,
      "label": "Formateur IA : organisme, formateur indépendant ou agence, qui choisir ?",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/geo-vs-seo.json",
      "slug": "geo-vs-seo",
      "route": "/ressources/comparatifs/geo-vs-seo",
      "index": 0,
      "label": "GEO vs SEO et AEO.",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 0,
      "label": "Hermes Agent vs OpenClaw : lequel pour une entreprise ?",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/logiciel-gestion-chantier-btp.json",
      "slug": "logiciel-gestion-chantier-btp",
      "route": "/ressources/comparatifs/logiciel-gestion-chantier-btp",
      "index": 0,
      "label": "Logiciel BTP : lequel choisir pour la gestion de chantier ?",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/lovable-vs-developpement-sur-mesure.json",
      "slug": "lovable-vs-developpement-sur-mesure",
      "route": "/ressources/comparatifs/lovable-vs-developpement-sur-mesure",
      "index": 0,
      "label": "Lovable ou développement sur mesure : quand reprendre le code ?",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/meilleurs-crm-pme.json",
      "slug": "meilleurs-crm-pme",
      "route": "/ressources/comparatifs/meilleurs-crm-pme",
      "index": 0,
      "label": "Meilleur CRM pour PME : HubSpot, Pipedrive ou Salesforce",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/mistral-vs-claude-pme.json",
      "slug": "mistral-vs-claude-pme",
      "route": "/ressources/comparatifs/mistral-vs-claude-pme",
      "index": 0,
      "label": "Mistral AI vs Claude pour une PME",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make.json",
      "slug": "n8n-vs-make",
      "route": "/ressources/comparatifs/n8n-vs-make",
      "index": 0,
      "label": "n8n vs Make : lequel choisir pour votre PME",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make-vs-zapier.json",
      "slug": "n8n-vs-make-vs-zapier",
      "route": "/ressources/comparatifs/n8n-vs-make-vs-zapier",
      "index": 0,
      "label": "n8n vs Make vs Zapier : lequel choisir pour votre PME",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/site-web-intelligent-vs-wordpress.json",
      "slug": "site-web-intelligent-vs-wordpress",
      "route": "/ressources/comparatifs/site-web-intelligent-vs-wordpress",
      "index": 0,
      "label": "Site Web Intelligent vs WordPress.",
      "background": "paper"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/diagnostics/claude-pme",
      "index": 0,
      "label": "Votre PME est-elle prête à déployer Claude ?",
      "background": "paper"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/referent-ia.json",
      "slug": "referent-ia",
      "route": "/ressources/diagnostics/referent-ia",
      "index": 0,
      "label": "Diagnostic référent IA.",
      "background": "paper"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/ressources/diagnostics/site-web-intelligent",
      "index": 0,
      "label": "Diagnostic du site intelligent.",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/accompagnement-ia-pme.json",
      "slug": "accompagnement-ia-pme",
      "route": "/ressources/guides/accompagnement-ia-pme",
      "index": 0,
      "label": "Accompagnement IA en PME : quelle forme choisir, et où s'arrêter",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 0,
      "label": "Agent IA : c'est quoi ? Définition, coût d'usage et limites",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 0,
      "label": "Architecture d'un agent IA de SAV : garde-fous, mesure",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ai-act-pme-calendrier.json",
      "slug": "ai-act-pme-calendrier",
      "route": "/ressources/guides/ai-act-pme-calendrier",
      "index": 0,
      "label": "AI Act pour les PME : le calendrier à jour et ce qui vous concerne",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/aides-financement-projet-ia.json",
      "slug": "aides-financement-projet-ia",
      "route": "/ressources/guides/aides-financement-projet-ia",
      "index": 0,
      "label": "Financement IA PME : les aides qui existent en 2026",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 0,
      "label": "Audit GEO : les contrôles à faire avant d'en commander un",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-comptable.json",
      "slug": "automatisation-comptable",
      "route": "/ressources/guides/automatisation-comptable",
      "index": 0,
      "label": "Automatisation comptable en PME : quoi déléguer, et dans quel ordre",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 0,
      "label": "Automatisation des factures fournisseurs : ce qu'on délègue à l'IA, ce qu'on contrôle",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 0,
      "label": "Cahier des charges site internet : contenu, exemple de brief et choix techniques",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatbot-transparence-article-50.json",
      "slug": "chatbot-transparence-article-50",
      "route": "/ressources/guides/chatbot-transparence-article-50",
      "index": 0,
      "label": "Chatbot et AI Act : l'obligation de transparence de l'article 50",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 0,
      "label": "ChatGPT : le guide complet",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-business.json",
      "slug": "chatgpt-business",
      "route": "/ressources/guides/chatgpt-business",
      "index": 0,
      "label": "ChatGPT Business : prix, sièges et réglages pour une PME",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 0,
      "label": "ChatGPT dots : les agents toujours actifs d'OpenAI",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 0,
      "label": "Choisir une agence IA en France : 10 critères, 8 agences comparées",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-api.json",
      "slug": "claude-api",
      "route": "/ressources/guides/claude-api",
      "index": 0,
      "label": "Claude API : clé, premier appel, prix et usage en PME",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 0,
      "label": "Claude Code en entreprise : fonctionnalités, coût et déploiement",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-mods.json",
      "slug": "claude-code-mods",
      "route": "/ressources/guides/claude-code-mods",
      "index": 0,
      "label": "Mods Claude Code : créer, installer et contrôler un mod",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 0,
      "label": "Claude Cowork est désormais Claude : ce qui change",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 0,
      "label": "Claude Design : usages en PME, limites et alternatives",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-desktop.json",
      "slug": "claude-desktop",
      "route": "/ressources/guides/claude-desktop",
      "index": 0,
      "label": "Claude Desktop : télécharger, installer, bien s'en servir",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 0,
      "label": "Claude Duet : l'agent proactif d'Anthropic",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-en-panne.json",
      "slug": "claude-en-panne",
      "route": "/ressources/guides/claude-en-panne",
      "index": 0,
      "label": "Claude en panne : vérifier, contourner",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-finance-pme.json",
      "slug": "claude-finance-pme",
      "route": "/ressources/guides/claude-finance-pme",
      "index": 0,
      "label": "Claude pour la finance d'une PME : factures fournisseurs, clôture, trésorerie",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 0,
      "label": "Prix de l'abonnement Claude en 2026 : Pro, Max, Team et Enterprise pour une PME",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 0,
      "label": "Claude for Small Business : ce que le plugin fait pour une PME française",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-gratuit.json",
      "slug": "claude-gratuit",
      "route": "/ressources/guides/claude-gratuit",
      "index": 0,
      "label": "Claude gratuit : ce que permet l'offre Free",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 0,
      "label": "Claude IA : le guide complet pour bien l'utiliser",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-in-chrome-entreprise.json",
      "slug": "claude-in-chrome-entreprise",
      "route": "/ressources/guides/claude-in-chrome-entreprise",
      "index": 0,
      "label": "Claude in Chrome : installer l'extension, usages et sécurité en entreprise",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-managed-agents.json",
      "slug": "claude-managed-agents",
      "route": "/ressources/guides/claude-managed-agents",
      "index": 0,
      "label": "Claude Managed Agents : prix, limites et données de l’agent hébergé par Anthropic",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 0,
      "label": "Plugins et connecteurs Claude pour l'entreprise : le guide",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 0,
      "label": "Déployer Claude dans votre PME : le guide complet",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 0,
      "label": "Claude et RGPD : utiliser Claude en conformité dans une PME",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 0,
      "label": "Skills Claude : créer, partager et déployer vos procédures en entreprise",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-tpe.json",
      "slug": "claude-tpe",
      "route": "/ressources/guides/claude-tpe",
      "index": 0,
      "label": "Claude pour une TPE : par où commencer, avec quel abonnement",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/combien-coute-un-agent-ia-pme.json",
      "slug": "combien-coute-un-agent-ia-pme",
      "route": "/ressources/guides/combien-coute-un-agent-ia-pme",
      "index": 0,
      "label": "Combien coûte un agent IA pour une PME ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 0,
      "label": "Combien coûte une intégration Claude en PME ? Le prix en deux factures",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-projet-ia-pme.json",
      "slug": "cout-projet-ia-pme",
      "route": "/ressources/guides/cout-projet-ia-pme",
      "index": 0,
      "label": "Combien coûte un projet IA en PME ? Les huit postes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/deepseek.json",
      "slug": "deepseek",
      "route": "/ressources/guides/deepseek",
      "index": 0,
      "label": "DeepSeek : trois portes d'entrée, trois sorts pour vos données",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/devis-automatise.json",
      "slug": "devis-automatise",
      "route": "/ressources/guides/devis-automatise",
      "index": 0,
      "label": "Devis automatisé : la méthode pas à pas, quel que soit l'outil",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/exports-erp-assistant-ia.json",
      "slug": "exports-erp-assistant-ia",
      "route": "/ressources/guides/exports-erp-assistant-ia",
      "index": 0,
      "label": "Exports ERP pour un assistant IA : lesquels, sous quel format, où les déposer",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/financement-formation-ia-opco.json",
      "slug": "financement-formation-ia-opco",
      "route": "/ressources/guides/financement-formation-ia-opco",
      "index": 0,
      "label": "Financement d'une formation IA par l'OPCO : devis, convention, paiement",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/gemini.json",
      "slug": "gemini",
      "route": "/ressources/guides/gemini",
      "index": 0,
      "label": "Gemini en entreprise : le guide complet de l'IA de Google",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 0,
      "label": "Grok : le guide complet (2026)",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 0,
      "label": "Hermes Agent (Hermes IA) : l'agent open source qui apprend",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ia-image-entreprise.json",
      "slug": "ia-image-entreprise",
      "route": "/ressources/guides/ia-image-entreprise",
      "index": 0,
      "label": "IA image en entreprise : le guide pour une PME française",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ia-video-entreprise.json",
      "slug": "ia-video-entreprise",
      "route": "/ressources/guides/ia-video-entreprise",
      "index": 0,
      "label": "IA vidéo en entreprise : générateurs et avatars pour une PME",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/installer-claude-code.json",
      "slug": "installer-claude-code",
      "route": "/ressources/guides/installer-claude-code",
      "index": 0,
      "label": "Comment installer Claude Code : macOS, Windows, Linux",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 0,
      "label": "Installer n8n avec Docker : une commande, puis les réglages",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/llm-rag-dirigeant.json",
      "slug": "llm-rag-dirigeant",
      "route": "/ressources/guides/llm-rag-dirigeant",
      "index": 0,
      "label": "LLM et RAG : les définitions utiles à un dirigeant de PME",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mcp-claude.json",
      "slug": "mcp-claude",
      "route": "/ressources/guides/mcp-claude",
      "index": 0,
      "label": "MCP et Claude : le Model Context Protocol expliqué à un dirigeant de PME",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mesurer-visibilite-ia-chatgpt.json",
      "slug": "mesurer-visibilite-ia-chatgpt",
      "route": "/ressources/guides/mesurer-visibilite-ia-chatgpt",
      "index": 0,
      "label": "Mesurer sa visibilité IA : un protocole mensuel, sans abonnement",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mistral-ai.json",
      "slug": "mistral-ai",
      "route": "/ressources/guides/mistral-ai",
      "index": 0,
      "label": "Mistral AI et son assistant Le Chat",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mode-agent-chatgpt-agents-claude.json",
      "slug": "mode-agent-chatgpt-agents-claude",
      "route": "/ressources/guides/mode-agent-chatgpt-agents-claude",
      "index": 0,
      "label": "Mode agent ChatGPT et agents Claude : ce qu'ils font vraiment en PME",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-auto-heberge-rgpd.json",
      "slug": "n8n-auto-heberge-rgpd",
      "route": "/ressources/guides/n8n-auto-heberge-rgpd",
      "index": 0,
      "label": "n8n auto-hébergé ou cloud : que change le RGPD ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 0,
      "label": "n8n prix 2026 : tarifs et coût complet pour une PME",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/nod-n8n.json",
      "slug": "nod-n8n",
      "route": "/ressources/guides/nod-n8n",
      "index": 0,
      "label": "Nod de n8n : l'agent personnel, et ce qu'une PME peut lui confier",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 0,
      "label": "OpenClaw 2.0 : l'agent open source à durcir",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/prompt-engineering-pme.json",
      "slug": "prompt-engineering-pme",
      "route": "/ressources/guides/prompt-engineering-pme",
      "index": 0,
      "label": "Prompt engineering en PME : une méthode de consignes en cinq éléments",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/publicite-chatgpt.json",
      "slug": "publicite-chatgpt",
      "route": "/ressources/guides/publicite-chatgpt",
      "index": 0,
      "label": "Publicité dans ChatGPT : fonctionnement, prix et test pour une PME",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 0,
      "label": "Claude Opus, Sonnet ou Haiku : quel modèle choisir ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-logiciel-metier.json",
      "slug": "refonte-logiciel-metier",
      "route": "/ressources/guides/refonte-logiciel-metier",
      "index": 0,
      "label": "Refonte de logiciel métier : garder, réécrire ou remplacer ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 0,
      "label": "Refonte de site internet : étapes, coût et SEO à garder",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/rgpd-agents-ia-checklist.json",
      "slug": "rgpd-agents-ia-checklist",
      "route": "/ressources/guides/rgpd-agents-ia-checklist",
      "index": 0,
      "label": "RGPD et agents IA : 12 points à vérifier avant de déployer",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/roi-automatisation.json",
      "slug": "roi-automatisation",
      "route": "/ressources/guides/roi-automatisation",
      "index": 0,
      "label": "Calcul du ROI d'une automatisation ou d'un projet IA : la méthode complète",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/rpa-ou-agent-ia.json",
      "slug": "rpa-ou-agent-ia",
      "route": "/ressources/guides/rpa-ou-agent-ia",
      "index": 0,
      "label": "RPA ou agent IA : comment choisir, sans oublier l'automatisation par API",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/second-cerveau-entreprise.json",
      "slug": "second-cerveau-entreprise",
      "route": "/ressources/guides/second-cerveau-entreprise",
      "index": 0,
      "label": "Second cerveau en entreprise : quand il vaut le coût",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/taches-a-automatiser-pme.json",
      "slug": "taches-a-automatiser-pme",
      "route": "/ressources/guides/taches-a-automatiser-pme",
      "index": 0,
      "label": "Automatisation en PME : quelles tâches automatiser en premier",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 0,
      "label": "Tutoriel Make : trier ses e-mails avec Claude, le scénario pas à pas",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agent-vocal-ia.json",
      "slug": "agent-vocal-ia",
      "route": "/services/agent-vocal-ia",
      "index": 0,
      "label": "Agent vocal IA pour PME : un standard qui décroche, une personne qui garde la main",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 0,
      "label": "Agents IA pour votre entreprise",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source.json",
      "slug": "agents-ia-open-source",
      "route": "/services/agents-ia-open-source",
      "index": 0,
      "label": "Agents IA open source pour entreprise",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes.json",
      "slug": "applications-internes",
      "route": "/services/applications-internes",
      "index": 0,
      "label": "Agence de logiciel métier : application sur mesure",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisation-make.json",
      "slug": "automatisation-make",
      "route": "/services/automatisation-make",
      "index": 0,
      "label": "Agence d'automatisation Make pour PME",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/automatisation-reseaux-sociaux.json",
      "slug": "automatisation-reseaux-sociaux",
      "route": "/services/automatisation-reseaux-sociaux",
      "index": 0,
      "label": "Automatisation des réseaux sociaux pour PME",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/base-de-connaissance-ia.json",
      "slug": "base-de-connaissance-ia",
      "route": "/services/base-de-connaissance-ia",
      "index": 0,
      "label": "Base de connaissance IA pour entreprise : vos documents, chaque réponse avec sa source",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/cold-email-b2b.json",
      "slug": "cold-email-b2b",
      "route": "/services/cold-email-b2b",
      "index": 0,
      "label": "Cold email B2B pour PME",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 0,
      "label": "Consultant IA indépendant pour PME",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/developpement-sur-mesure.json",
      "slug": "developpement-sur-mesure",
      "route": "/services/developpement-sur-mesure",
      "index": 0,
      "label": "Logiciel sur mesure : nous développons l'outil que le marché ne vend pas",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting.json",
      "slug": "donnees-reporting",
      "route": "/services/donnees-reporting",
      "index": 0,
      "label": "Reporting PME et pilotage par la donnée, sans tableur refait à la main.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/erp-crm-sur-mesure.json",
      "slug": "erp-crm-sur-mesure",
      "route": "/services/erp-crm-sur-mesure",
      "index": 0,
      "label": "ERP et CRM sur mesure : le logiciel qui suit votre process",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/ia-marketing.json",
      "slug": "ia-marketing",
      "route": "/services/ia-marketing",
      "index": 0,
      "label": "IA marketing pour PME : un marketing digital mesuré en demandes reçues, pas en clics",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/implementation-ia-pme.json",
      "slug": "implementation-ia-pme",
      "route": "/services/implementation-ia-pme",
      "index": 0,
      "label": "Implémentation IA en PME : le parcours, les modules, le prix",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-chatgpt-openai.json",
      "slug": "integration-chatgpt-openai",
      "route": "/services/integration-chatgpt-openai",
      "index": 0,
      "label": "Intégrer ChatGPT et OpenAI en entreprise, dans vos outils métier",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 0,
      "label": "Agence d'intégration de Claude dans votre entreprise",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-hermes-agent.json",
      "slug": "integration-hermes-agent",
      "route": "/services/integration-hermes-agent",
      "index": 0,
      "label": "Hermes Agent en entreprise",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-mistral-ai.json",
      "slug": "integration-mistral-ai",
      "route": "/services/integration-mistral-ai",
      "index": 0,
      "label": "Agence d'intégration Mistral AI pour vos outils métier",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-openclaw.json",
      "slug": "integration-openclaw",
      "route": "/services/integration-openclaw",
      "index": 0,
      "label": "OpenClaw en entreprise",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels.json",
      "slug": "landing-pages-tunnels",
      "route": "/services/landing-pages-tunnels",
      "index": 0,
      "label": "Création de landing page pour PME : une page qui convertit et trie vos leads.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/licences-claude-team-enterprise.json",
      "slug": "licences-claude-team-enterprise",
      "route": "/services/licences-claude-team-enterprise",
      "index": 0,
      "label": "Licences Claude Team et Enterprise : configuration et gouvernance",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee.json",
      "slug": "prospection-automatisee",
      "route": "/services/prospection-automatisee",
      "index": 0,
      "label": "Prospection automatisée par l'IA",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/prospection-linkedin.json",
      "slug": "prospection-linkedin",
      "route": "/services/prospection-linkedin",
      "index": 0,
      "label": "Prospection LinkedIn B2B automatisée",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi.json",
      "slug": "sequences-de-suivi",
      "route": "/services/sequences-de-suivi",
      "index": 0,
      "label": "Relance automatique des devis et des factures",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/social-selling-ia.json",
      "slug": "social-selling-ia",
      "route": "/services/social-selling-ia",
      "index": 0,
      "label": "Social selling LinkedIn avec l'IA pour PME B2B",
      "background": "paper"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/integration-claude.json",
      "slug": "integration-claude",
      "route": "src/content/demonstrations/integration-claude.json",
      "index": 0,
      "label": "Une intégration Claude, avant/après.",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/agents-ia.json",
      "slug": "agents-ia",
      "route": "src/content/formations/agents-ia.json",
      "index": 0,
      "label": "Formation agents IA",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/automatisation.json",
      "slug": "automatisation",
      "route": "src/content/formations/automatisation.json",
      "index": 0,
      "label": "Formation automatisation et IA",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/chatgpt.json",
      "slug": "chatgpt",
      "route": "src/content/formations/chatgpt.json",
      "index": 0,
      "label": "Formation ChatGPT en entreprise",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/claude-code.json",
      "slug": "claude-code",
      "route": "src/content/formations/claude-code.json",
      "index": 0,
      "label": "Formation Claude Code : développer son projet avec l'IA",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/claude.json",
      "slug": "claude",
      "route": "src/content/formations/claude.json",
      "index": 0,
      "label": "Formation Claude et agents IA",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/ia-entreprise.json",
      "slug": "ia-entreprise",
      "route": "src/content/formations/ia-entreprise.json",
      "index": 0,
      "label": "Formation IA en entreprise",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/ia-hotellerie-restauration.json",
      "slug": "ia-hotellerie-restauration",
      "route": "src/content/formations/ia-hotellerie-restauration.json",
      "index": 0,
      "label": "Formation IA pour les restaurants et les hôtels",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/index.json",
      "slug": "formations",
      "route": "src/content/formations/index.json",
      "index": 0,
      "label": "Formation IA en entreprise et automatisation pour vos équipes",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/make.json",
      "slug": "make",
      "route": "src/content/formations/make.json",
      "index": 0,
      "label": "Formation Make",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/n8n.json",
      "slug": "n8n",
      "route": "src/content/formations/n8n.json",
      "index": 0,
      "label": "Formation n8n",
      "background": "paper"
    }
  ],
  "hover-reveal-list": [
    {
      "collection": "services",
      "file": "services/prospection-automatisee/automatisation-reseaux-sociaux.json",
      "slug": "automatisation-reseaux-sociaux",
      "route": "/services/automatisation-reseaux-sociaux",
      "index": 9,
      "label": "Vos publications nourrissent les autres canaux",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/branding.json",
      "slug": "branding",
      "route": "/services/branding",
      "index": 6,
      "label": "Une page par offre, avec ses livrables",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/cold-email-b2b.json",
      "slug": "cold-email-b2b",
      "route": "/services/cold-email-b2b",
      "index": 9,
      "label": "Le cold email travaille avec les autres canaux",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/lovable.json",
      "slug": "lovable",
      "route": "/services/lovable",
      "index": 7,
      "label": "Lovable, ou une autre base",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/prospection-linkedin.json",
      "slug": "prospection-linkedin",
      "route": "/services/prospection-linkedin",
      "index": 9,
      "label": "LinkedIn travaille avec les autres canaux",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/shopify.json",
      "slug": "shopify",
      "route": "/services/shopify",
      "index": 8,
      "label": "Shopify, ou une autre base",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/social-selling-ia.json",
      "slug": "social-selling-ia",
      "route": "/services/social-selling-ia",
      "index": 9,
      "label": "Un signal alimente tous les canaux",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/sur-mesure.json",
      "slug": "sur-mesure-headless",
      "route": "/services/sur-mesure-headless",
      "index": 7,
      "label": "Sur mesure, ou une autre base",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/systeme-commercial.json",
      "slug": "systeme-commercial",
      "route": "/services/systeme-commercial",
      "index": 5,
      "label": "Trois leviers, une même base",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/systemes-operationnels-ia.json",
      "slug": "systemes-operationnels-ia",
      "route": "/services/systemes-operationnels-ia",
      "index": 3,
      "label": "Six modules, une même base",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/webflow.json",
      "slug": "webflow",
      "route": "/services/webflow",
      "index": 7,
      "label": "Webflow, ou une autre base",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/wordpress.json",
      "slug": "wordpress",
      "route": "/services/wordpress",
      "index": 9,
      "label": "WordPress, ou une autre base",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing/integration-crm.json",
      "slug": "integration-crm",
      "route": "src/content/services/crm-scoring-routing/integration-crm.json",
      "index": 8,
      "label": "L'intégration s'assemble au reste du système commercial",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/maintenance-growth.json",
      "slug": "maintenance-growth",
      "route": "src/content/services/maintenance-growth.json",
      "index": 9,
      "label": "La maintenance est une brique du dispositif",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi/relance-devis.json",
      "slug": "relance-devis",
      "route": "src/content/services/sequences-de-suivi/relance-devis.json",
      "index": 8,
      "label": "La relance de devis s'assemble au reste du système commercial",
      "background": "paper-3"
    }
  ],
  "icon-trio": [
    {
      "collection": "lp",
      "file": "lp/implementation-ia.json",
      "slug": "implementation-ia",
      "route": "/lp/implementation-ia",
      "index": 3,
      "label": "Une IA qui travaille, pas une démo",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/logiciel-metier.json",
      "slug": "logiciel-metier",
      "route": "/lp/logiciel-metier",
      "index": 3,
      "label": "Un seul outil, celui de votre métier",
      "background": "paper"
    }
  ],
  "key-metric-grid": [
    {
      "collection": "guides",
      "file": "guides/accompagnement-ia-pme.json",
      "slug": "accompagnement-ia-pme",
      "route": "/ressources/guides/accompagnement-ia-pme",
      "index": 3,
      "label": "Quels repères retenir avant de demander un devis ?",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/aides-financement-projet-ia.json",
      "slug": "aides-financement-projet-ia",
      "route": "/ressources/guides/aides-financement-projet-ia",
      "index": 3,
      "label": "Quels chiffres du Diag Data IA et du Prêt Boost IA faut-il retenir ?",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 3,
      "label": "Quels repères retenir avant de commencer ?",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 4,
      "label": "Six repères sur ChatGPT dots",
      "variant": "accent",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 2,
      "label": "Les chiffres à connaître avant d'équiper une équipe",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 4,
      "label": "Quatre repères avant de changer quoi que ce soit",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 2,
      "label": "Quatre faits à connaître avant d'ouvrir l'outil",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 3,
      "label": "Six repères avant de vous inscrire",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-finance-pme.json",
      "slug": "claude-finance-pme",
      "route": "/ressources/guides/claude-finance-pme",
      "index": 3,
      "label": "Quels chiffres retenir avant de confier une tâche financière à Claude ?",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 5,
      "label": "Offres entreprise : prix par siège et par mois",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 3,
      "label": "Le plugin en quatre chiffres",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-gratuit.json",
      "slug": "claude-gratuit",
      "route": "/ressources/guides/claude-gratuit",
      "index": 3,
      "label": "Que donne l'offre Free de Claude, en quatre repères ?",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-in-chrome-entreprise.json",
      "slug": "claude-in-chrome-entreprise",
      "route": "/ressources/guides/claude-in-chrome-entreprise",
      "index": 3,
      "label": "Quels chiffres et réglages retenir avant de déployer ?",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-managed-agents.json",
      "slug": "claude-managed-agents",
      "route": "/ressources/guides/claude-managed-agents",
      "index": 3,
      "label": "Quels sont les chiffres à retenir ?",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 3,
      "label": "Ce qu'il faut retenir en quatre chiffres",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 8,
      "label": "Un plan, pas une promesse",
      "variant": "accent"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 3,
      "label": "Ce qu'Anthropic établit, début octobre 2026",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 5,
      "label": "Ce que la documentation d'Anthropic fixe",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-tpe.json",
      "slug": "claude-tpe",
      "route": "/ressources/guides/claude-tpe",
      "index": 3,
      "label": "Quels chiffres retenir avant de choisir un compte ?",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/combien-coute-un-agent-ia-pme.json",
      "slug": "combien-coute-un-agent-ia-pme",
      "route": "/ressources/guides/combien-coute-un-agent-ia-pme",
      "index": 3,
      "label": "Ce qui est public, ce qui se chiffre en heures",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 3,
      "label": "Trois chiffres d'Anthropic, un prix Waimia",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-projet-ia-pme.json",
      "slug": "cout-projet-ia-pme",
      "route": "/ressources/guides/cout-projet-ia-pme",
      "index": 3,
      "label": "Quels chiffres retenir avant de demander un devis ?",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/financement-formation-ia-opco.json",
      "slug": "financement-formation-ia-opco",
      "route": "/ressources/guides/financement-formation-ia-opco",
      "index": 3,
      "label": "Ce que disent les sources officielles, pour la France entière",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 3,
      "label": "Quatre chiffres à garder en tête avant d'ouvrir un compte",
      "variant": "accent",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 2,
      "label": "Six repères avant d'installer quoi que ce soit",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mesurer-visibilite-ia-chatgpt.json",
      "slug": "mesurer-visibilite-ia-chatgpt",
      "route": "/ressources/guides/mesurer-visibilite-ia-chatgpt",
      "index": 3,
      "label": "Quels repères retenir avant de commencer ?",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mode-agent-chatgpt-agents-claude.json",
      "slug": "mode-agent-chatgpt-agents-claude",
      "route": "/ressources/guides/mode-agent-chatgpt-agents-claude",
      "index": 4,
      "label": "Quatre repères sur les agents de ChatGPT et de Claude",
      "variant": "accent",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 3,
      "label": "Prix mensuels, facturation annuelle, hors taxes",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/nod-n8n.json",
      "slug": "nod-n8n",
      "route": "/ressources/guides/nod-n8n",
      "index": 3,
      "label": "Ce que n8n publie sur Nod",
      "variant": "accent",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 2,
      "label": "Six repères avant d'installer OpenClaw",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/prompt-engineering-pme.json",
      "slug": "prompt-engineering-pme",
      "route": "/ressources/guides/prompt-engineering-pme",
      "index": 3,
      "label": "Quels repères retenir avant d'écrire vos consignes ?",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 3,
      "label": "Quels sont les quatre prix de l'API à retenir ?",
      "variant": "accent",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/second-cerveau-entreprise.json",
      "slug": "second-cerveau-entreprise",
      "route": "/ressources/guides/second-cerveau-entreprise",
      "index": 3,
      "label": "Quels chiffres retenir avant de lancer le projet ?",
      "variant": "accent",
      "background": "paper"
    }
  ],
  "lead-capture-band": [
    {
      "collection": "comparatifs",
      "file": "comparatifs/chatgpt-claude-gemini-perplexity-pme.json",
      "slug": "chatgpt-claude-gemini-perplexity-pme",
      "route": "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme",
      "index": 12,
      "label": "Claude est dans votre sélection ? Recevez le guide d'achat avec trois budgets calculés",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 16,
      "label": "Avant de laisser un agent agir en votre nom, écrivez la règle : recevez le modèle de charte IA en PDF",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/formateur-ia-organisme-freelance-agence.json",
      "slug": "formateur-ia-organisme-freelance-agence",
      "route": "/ressources/comparatifs/formateur-ia-organisme-freelance-agence",
      "index": 8,
      "label": "Avant la formation : la charte d'usage que l'équipe appliquera ensuite",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 13,
      "label": "Avant d'installer un agent : la charte qui dit ce qu'il a le droit de faire",
      "background": "ink"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/mistral-vs-claude-pme.json",
      "slug": "mistral-vs-claude-pme",
      "route": "/ressources/comparatifs/mistral-vs-claude-pme",
      "index": 12,
      "label": "Claude fait partie des candidats ? Le kit conformité réunit les réglages, le RGPD et douze questions à poser au fournisseur",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/ai-act-pme-calendrier.json",
      "slug": "ai-act-pme-calendrier",
      "route": "/ressources/guides/ai-act-pme-calendrier",
      "index": 4,
      "label": "#4",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-comptable.json",
      "slug": "automatisation-comptable",
      "route": "/ressources/guides/automatisation-comptable",
      "index": 7,
      "label": "Classez vos tâches avant d'en automatiser une",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 19,
      "label": "Avant d'envoyer vos factures à un modèle : fixez les données autorisées avec la charte IA",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 16,
      "label": "Avant d'écrire le cahier des charges : auditez votre site actuel avec la grille",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 12,
      "label": "Une page qui dit ce qu'on colle dans l'assistant, et ce qu'on n'y colle jamais",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 14,
      "label": "Écrivez ce que l'agent peut faire seul avant de lui confier une mission : recevez le modèle de charte IA en PDF",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-api.json",
      "slug": "claude-api",
      "route": "/ressources/guides/claude-api",
      "index": 12,
      "label": "#12",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 10,
      "label": "Avant d'ouvrir Claude Code à une équipe : la checklist 90 jours",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 13,
      "label": "Les réglages d'administration de Cowork, vérifiés un par un",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 10,
      "label": "Quelle offre Claude donne accès à Design, et à quel coût réel ?",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 15,
      "label": "Avant de laisser un agent agir en votre nom : le kit conformité et administration de Claude",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-en-panne.json",
      "slug": "claude-en-panne",
      "route": "/ressources/guides/claude-en-panne",
      "index": 8,
      "label": "#8",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-finance-pme.json",
      "slug": "claude-finance-pme",
      "route": "/ressources/guides/claude-finance-pme",
      "index": 12,
      "label": "Des données financières dans Claude ? Recevez le kit conformité : réglages, RGPD, registre des usages",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 16,
      "label": "Le guide d'achat Claude pour PME : plan, coût, configuration",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 12,
      "label": "Recevez le guide d'achat Claude pour PME (PDF, 14 pages)",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-gratuit.json",
      "slug": "claude-gratuit",
      "route": "/ressources/guides/claude-gratuit",
      "index": 9,
      "label": "Recevez le kit de conformité Claude en entreprise",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 20,
      "label": "#20",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-in-chrome-entreprise.json",
      "slug": "claude-in-chrome-entreprise",
      "route": "/ressources/guides/claude-in-chrome-entreprise",
      "index": 13,
      "label": "Avant de déployer à l'équipe : recevez le kit conformité et administration de Claude",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-managed-agents.json",
      "slug": "claude-managed-agents",
      "route": "/ressources/guides/claude-managed-agents",
      "index": 13,
      "label": "Un agent touche à vos données : prenez d'abord le kit conformité et administration de Claude",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 10,
      "label": "Recevez le kit conformité et administration de Claude en entreprise",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 7,
      "label": "Le guide d'achat Claude pour PME : plan, coût, configuration",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 14,
      "label": "Recevez le pack de 8 skills Claude pour PME",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 17,
      "label": "Le plan des 90 jours, case par case",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 22,
      "label": "Recevez le kit conformité et administration de Claude",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 9,
      "label": "Recevez le kit de conformité Claude en entreprise",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 14,
      "label": "Recevez le pack de 8 skills Claude pour PME",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-tpe.json",
      "slug": "claude-tpe",
      "route": "/ressources/guides/claude-tpe",
      "index": 12,
      "label": "Claude pour une petite équipe : le guide d'achat, avec des budgets chiffrés pour 5, 15 et 40 personnes",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 12,
      "label": "Recevez le guide d'achat Claude pour PME, avec les budgets calculés",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/deepseek.json",
      "slug": "deepseek",
      "route": "/ressources/guides/deepseek",
      "index": 11,
      "label": "Mettez par écrit ce qui ne quitte jamais l'entreprise, avant que quelqu'un installe DeepSeek",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/gemini.json",
      "slug": "gemini",
      "route": "/ressources/guides/gemini",
      "index": 12,
      "label": "Gemini est ouvert à l'équipe : écrivez ce qu'on peut lui confier, recevez le modèle en PDF",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 15,
      "label": "Décidez par écrit ce qui entre dans un compte Grok : recevez le modèle de charte IA en PDF",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 12,
      "label": "Avant de choisir un moteur d'agent : écrivez les règles. Recevez le modèle de charte IA en PDF",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/ia-image-entreprise.json",
      "slug": "ia-image-entreprise",
      "route": "/ressources/guides/ia-image-entreprise",
      "index": 11,
      "label": "Les images IA sont ouvertes à l'équipe : écrivez ce qu'on peut en faire, recevez le modèle en PDF",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/ia-video-entreprise.json",
      "slug": "ia-video-entreprise",
      "route": "/ressources/guides/ia-video-entreprise",
      "index": 10,
      "label": "Visages, voix, mentions : écrivez la règle avant la première vidéo, recevez le modèle en PDF",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/mcp-claude.json",
      "slug": "mcp-claude",
      "route": "/ressources/guides/mcp-claude",
      "index": 9,
      "label": "Avant de brancher un connecteur : recevez le kit conformité Claude (PDF, 11 pages)",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/mistral-ai.json",
      "slug": "mistral-ai",
      "route": "/ressources/guides/mistral-ai",
      "index": 13,
      "label": "Avant d'ouvrir Vibe à l'équipe, fixez ce qui n'y entre jamais : recevez le modèle de charte IA en PDF",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/mode-agent-chatgpt-agents-claude.json",
      "slug": "mode-agent-chatgpt-agents-claude",
      "route": "/ressources/guides/mode-agent-chatgpt-agents-claude",
      "index": 13,
      "label": "Avant qu'un agent clique à votre place, écrivez ce qu'il peut faire : recevez le modèle de charte IA en PDF",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/nod-n8n.json",
      "slug": "nod-n8n",
      "route": "/ressources/guides/nod-n8n",
      "index": 11,
      "label": "Le modèle de charte IA à signer avant d'installer un agent",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 10,
      "label": "Avant de brancher un agent sur vos messageries : écrivez les règles. Recevez le modèle de charte IA en PDF",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 14,
      "label": "Le guide d'achat Claude pour PME : plan, coût, configuration",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-logiciel-metier.json",
      "slug": "refonte-logiciel-metier",
      "route": "/ressources/guides/refonte-logiciel-metier",
      "index": 11,
      "label": "Si l'IA touche au code ou aux données de la refonte : écrivez les règles avant",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 17,
      "label": "Corriger ou refaire ? Passez votre site à la grille d'audit",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/rgpd-agents-ia-checklist.json",
      "slug": "rgpd-agents-ia-checklist",
      "route": "/ressources/guides/rgpd-agents-ia-checklist",
      "index": 10,
      "label": "Outils autorisés, données interdites, validation humaine : recevez le modèle de charte IA en PDF",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-chatgpt-openai.json",
      "slug": "integration-chatgpt-openai",
      "route": "/services/integration-chatgpt-openai",
      "index": 11,
      "label": "Avant d'intégrer un modèle d'IA : fixez les règles d'usage avec le modèle de charte IA en PDF",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-mistral-ai.json",
      "slug": "integration-mistral-ai",
      "route": "/services/integration-mistral-ai",
      "index": 11,
      "label": "Avant d'intégrer un modèle d'IA : fixez les règles d'usage avec le modèle de charte IA en PDF",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia.json",
      "slug": "site-web-ia",
      "route": "/services/site-web-ia",
      "index": 10,
      "label": "Pas encore prêt à lancer le site ? Auditez d'abord votre site actuel",
      "background": "ink"
    }
  ],
  "logo-marquee": [
    {
      "collection": "services",
      "file": "services/agents-ia/agent-support-client.json",
      "slug": "agent-support-client",
      "route": "/services/agent-support-client",
      "index": 8,
      "label": "Outils nommés : le modèle (Claude ou OpenAI), Gmail dans le cas Brow.X, HubSpot comme alternative. Ce ne sont pas des références clients.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisation-make.json",
      "slug": "automatisation-make",
      "route": "/services/automatisation-make",
      "index": 7,
      "label": "Plus de 3 000 applications annoncées par Make, dont ces outils que vos scénarios peuvent relier",
      "background": "paper"
    }
  ],
  "market-cases": [
    {
      "collection": "cas-usages",
      "file": "cas-usages/finance-comptabilite.json",
      "slug": "finance-comptabilite",
      "route": "/cas-usages/finance-comptabilite",
      "index": 9,
      "label": "Études de cas du marché : comptabilité et finance",
      "variant": "full",
      "background": "paper-3"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/rh.json",
      "slug": "rh",
      "route": "/cas-usages/rh",
      "index": 11,
      "label": "Études de cas du marché : ressources humaines",
      "variant": "full",
      "background": "paper-3"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/support-sav.json",
      "slug": "support-sav",
      "route": "/cas-usages/support-sav",
      "index": 8,
      "label": "Études de cas du marché : service client",
      "variant": "digest",
      "background": "paper-3"
    }
  ],
  "media-block": [
    {
      "collection": "guides",
      "file": "guides/chatgpt-business.json",
      "slug": "chatgpt-business",
      "route": "/ressources/guides/chatgpt-business",
      "index": 3,
      "label": "#3",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 2,
      "label": "#2",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 3,
      "label": "#3",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 3,
      "label": "#3",
      "background": "paper"
    }
  ],
  "method-stepline": [
    {
      "collection": "lp",
      "file": "lp/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/lp/site-web-intelligent",
      "index": 6,
      "label": "De l'audit gratuit aux premiers résultats.",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/lp/systeme-acquisition",
      "index": 8,
      "label": "De l'audit gratuit aux premiers résultats",
      "background": "paper-3"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-ia-marketing.json",
      "slug": "systeme-ia-marketing",
      "route": "/lp/systeme-ia-marketing",
      "index": 5,
      "label": "Ce qui sépare un système fiable d'un gadget.",
      "background": "paper-3"
    },
    {
      "collection": "lp",
      "file": "lp/visibilite-google-ia.json",
      "slug": "visibilite-google-ia",
      "route": "/lp/visibilite-google-ia",
      "index": 4,
      "label": "Les 6 couches d'une visibilité qui tient.",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/audit-seo-technique.json",
      "slug": "audit-seo-technique",
      "route": "/services/audit-seo-technique",
      "index": 5,
      "label": "Un audit en six étapes",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/automatisation-reseaux-sociaux.json",
      "slug": "automatisation-reseaux-sociaux",
      "route": "/services/automatisation-reseaux-sociaux",
      "index": 5,
      "label": "Du contenu source aux publications, en cinq étapes",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/back-office-sur-mesure.json",
      "slug": "back-office-sur-mesure",
      "route": "/services/back-office-sur-mesure",
      "index": 5,
      "label": "Un process à la fois",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting/centralisation-donnees.json",
      "slug": "centralisation-donnees",
      "route": "/services/centralisation-donnees",
      "index": 5,
      "label": "De l'inventaire au socle, en cinq étapes",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/branding/charte-graphique-brand-book.json",
      "slug": "charte-graphique-brand-book",
      "route": "/services/charte-graphique-brand-book",
      "index": 4,
      "label": "Quatre étapes, du constat aux fichiers",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/cold-email-b2b.json",
      "slug": "cold-email-b2b",
      "route": "/services/cold-email-b2b",
      "index": 6,
      "label": "Six étapes, dans cet ordre",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/branding/identite-de-marque.json",
      "slug": "identite-de-marque",
      "route": "/services/identite-de-marque",
      "index": 5,
      "label": "Cinq étapes, dans cet ordre",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/mvp-saas.json",
      "slug": "mvp-saas",
      "route": "/services/mvp-saas",
      "index": 4,
      "label": "De l'idée au produit qui encaisse",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/branding/naming-et-positionnement.json",
      "slug": "naming-et-positionnement",
      "route": "/services/naming-et-positionnement",
      "index": 5,
      "label": "Cinq étapes, de la génération au dossier",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/portail-client.json",
      "slug": "portail-client",
      "route": "/services/portail-client",
      "index": 5,
      "label": "Comment on le construit",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/prospection-linkedin.json",
      "slug": "prospection-linkedin",
      "route": "/services/prospection-linkedin",
      "index": 4,
      "label": "De la liste au rendez-vous, en cinq étapes",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/redaction-seo-contenu.json",
      "slug": "redaction-seo-contenu",
      "route": "/services/redaction-seo-contenu",
      "index": 4,
      "label": "Du sujet à la mise à jour",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/referencement-ia.json",
      "slug": "referencement-ia",
      "route": "/services/referencement-ia",
      "index": 7,
      "label": "Un chantier GEO en six étapes",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/branding/refonte-de-marque.json",
      "slug": "refonte-de-marque",
      "route": "/services/refonte-de-marque",
      "index": 5,
      "label": "Six étapes, du constat au contrôle",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/seo-local.json",
      "slug": "seo-local",
      "route": "/services/seo-local",
      "index": 6,
      "label": "Un chantier de SEO local en six étapes",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing/integration-crm.json",
      "slug": "integration-crm",
      "route": "src/content/services/crm-scoring-routing/integration-crm.json",
      "index": 5,
      "label": "Les 6 niveaux d'une intégration CRM",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels/landing-page-google-ads.json",
      "slug": "landing-page-google-ads",
      "route": "src/content/services/landing-pages-tunnels/landing-page-google-ads.json",
      "index": 5,
      "label": "Les 6 niveaux d'une landing Google Ads",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/maintenance-growth.json",
      "slug": "maintenance-growth",
      "route": "src/content/services/maintenance-growth.json",
      "index": 5,
      "label": "Les 6 niveaux d'un site entretenu",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/publicite-en-ligne.json",
      "slug": "publicite-en-ligne",
      "route": "src/content/services/publicite-en-ligne.json",
      "index": 5,
      "label": "Les 6 niveaux d'une publicité en ligne",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi/relance-devis.json",
      "slug": "relance-devis",
      "route": "src/content/services/sequences-de-suivi/relance-devis.json",
      "index": 5,
      "label": "Les 6 niveaux d'une relance de devis",
      "background": "paper-3"
    }
  ],
  "method-timeline": [
    {
      "collection": "lp",
      "file": "lp/implementation-ia.json",
      "slug": "implementation-ia",
      "route": "/lp/implementation-ia",
      "index": 7,
      "label": "Quatre étapes, chacune décidée séparément",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/logiciel-metier.json",
      "slug": "logiciel-metier",
      "route": "/lp/logiciel-metier",
      "index": 6,
      "label": "De l'audit à la remise du code, étape par étape",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/template-service-ref.json",
      "slug": "template-service-ref",
      "route": "/services/template-service-ref",
      "index": 5,
      "label": "Méthode Waimia",
      "background": "paper-2"
    }
  ],
  "newsletter-signup-section": [
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 20,
      "label": "Dots arrivera-t-il sur votre offre ? Soyez prévenu quand ça change.",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 19,
      "label": "Les changements de Claude qui comptent pour une PME, une fois par mois",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 14,
      "label": "Les changements de Claude, triés pour une PME",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 18,
      "label": "La fusion n'est pas finie. Soyez prévenu quand elle touche votre offre.",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 16,
      "label": "Claude change chaque mois. Recevez seulement ce qui compte pour une PME.",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 20,
      "label": "Duet arrivera-t-il en France ? Soyez prévenu quand ça change.",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 21,
      "label": "Les offres Claude changent vite. Soyez prévenu quand ça vous concerne.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 16,
      "label": "Les nouveaux connecteurs français à Claude, quand ils sortent",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 15,
      "label": "Un courriel par mois sur les nouveautés de Claude qui touchent une PME",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 28,
      "label": "Claude change chaque mois. Recevez seulement ce qui touche une PME.",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 16,
      "label": "Les changements de Claude qui touchent vos données, une fois par mois",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 20,
      "label": "Les changements de Claude qui comptent pour une PME, une fois par mois",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 15,
      "label": "Quand les prix de Claude bougent, vous le savez avant votre prochain devis",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 21,
      "label": "Hermes publie vite. Soyez prévenu des versions qui comptent.",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 19,
      "label": "OpenClaw change chaque semaine. Soyez prévenu de ce qui compte.",
      "background": "paper-3"
    }
  ],
  "objection-handler": [
    {
      "collection": "lp",
      "file": "lp/implementation-ia.json",
      "slug": "implementation-ia",
      "route": "/lp/implementation-ia",
      "index": 4,
      "label": "Ce que vous nous demandez avant de vous engager",
      "background": "paper-2"
    },
    {
      "collection": "lp",
      "file": "lp/logiciel-metier.json",
      "slug": "logiciel-metier",
      "route": "/lp/logiciel-metier",
      "index": 4,
      "label": "Le sur-mesure, ça vous paraît long et cher ?",
      "background": "paper-2"
    }
  ],
  "pain-points": [
    {
      "collection": "lp",
      "file": "lp/implementation-ia.json",
      "slug": "implementation-ia",
      "route": "/lp/implementation-ia",
      "index": 1,
      "label": "Vous vous reconnaissez ?",
      "background": "paper-2"
    },
    {
      "collection": "lp",
      "file": "lp/logiciel-metier.json",
      "slug": "logiciel-metier",
      "route": "/lp/logiciel-metier",
      "index": 1,
      "label": "Vous vous reconnaissez ?",
      "background": "paper-2"
    }
  ],
  "pain-severity-list": [
    {
      "collection": "lp",
      "file": "lp/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/lp/systeme-acquisition",
      "index": 2,
      "label": "Pourquoi vos prospects vous échappent",
      "background": "ink"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-ia-marketing.json",
      "slug": "systeme-ia-marketing",
      "route": "/lp/systeme-ia-marketing",
      "index": 2,
      "label": "Pourquoi votre équipe passe sa semaine à déplacer de l'information.",
      "background": "ink"
    },
    {
      "collection": "lp",
      "file": "lp/visibilite-google-ia.json",
      "slug": "visibilite-google-ia",
      "route": "/lp/visibilite-google-ia",
      "index": 2,
      "label": "Pourquoi vous n'êtes ni classé, ni cité.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/audit-seo-technique.json",
      "slug": "audit-seo-technique",
      "route": "/services/audit-seo-technique",
      "index": 4,
      "label": "Pourquoi un site soigné ne se trouve pas",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/back-office-sur-mesure.json",
      "slug": "back-office-sur-mesure",
      "route": "/services/back-office-sur-mesure",
      "index": 4,
      "label": "Quatre habitudes qu'un back-office retire",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/branding.json",
      "slug": "branding",
      "route": "/services/branding",
      "index": 7,
      "label": "Ce qui rend une marque inutilisable.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting/centralisation-donnees.json",
      "slug": "centralisation-donnees",
      "route": "/services/centralisation-donnees",
      "index": 3,
      "label": "Ce que la dispersion coûte.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/cold-email-b2b.json",
      "slug": "cold-email-b2b",
      "route": "/services/cold-email-b2b",
      "index": 5,
      "label": "Quatre façons de finir en spam",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/branding/identite-de-marque.json",
      "slug": "identite-de-marque",
      "route": "/services/identite-de-marque",
      "index": 3,
      "label": "Ce que coûte une marque faite en une soirée.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/branding/naming-et-positionnement.json",
      "slug": "naming-et-positionnement",
      "route": "/services/naming-et-positionnement",
      "index": 3,
      "label": "Les noms qui coûtent cher plus tard.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/referencement-ia.json",
      "slug": "referencement-ia",
      "route": "/services/referencement-ia",
      "index": 4,
      "label": "Pourquoi les IA ne vous citent pas",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/branding/refonte-de-marque.json",
      "slug": "refonte-de-marque",
      "route": "/services/refonte-de-marque",
      "index": 3,
      "label": "Là où une refonte tourne mal.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/seo-local.json",
      "slug": "seo-local",
      "route": "/services/seo-local",
      "index": 4,
      "label": "Pourquoi vos clients de proximité ne vous trouvent pas",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing/integration-crm.json",
      "slug": "integration-crm",
      "route": "src/content/services/crm-scoring-routing/integration-crm.json",
      "index": 3,
      "label": "Pourquoi votre CRM non branché reste un cimetière",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels/landing-page-google-ads.json",
      "slug": "landing-page-google-ads",
      "route": "src/content/services/landing-pages-tunnels/landing-page-google-ads.json",
      "index": 3,
      "label": "Pourquoi votre trafic payant ne convertit pas",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/maintenance-growth.json",
      "slug": "maintenance-growth",
      "route": "src/content/services/maintenance-growth.json",
      "index": 3,
      "label": "Là où un site meurt après la livraison.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/publicite-en-ligne.json",
      "slug": "publicite-en-ligne",
      "route": "src/content/services/publicite-en-ligne.json",
      "index": 3,
      "label": "Pourquoi votre budget pub ne devient pas du business",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi/relance-devis.json",
      "slug": "relance-devis",
      "route": "src/content/services/sequences-de-suivi/relance-devis.json",
      "index": 3,
      "label": "Pourquoi vos devis restent sans réponse",
      "background": "ink"
    }
  ],
  "pricing-cards": [
    {
      "collection": "lp",
      "file": "lp/implementation-ia.json",
      "slug": "implementation-ia",
      "route": "/lp/implementation-ia",
      "index": 6,
      "label": "Un parcours, deux prix",
      "background": "paper-2"
    },
    {
      "collection": "lp",
      "file": "lp/logiciel-metier.json",
      "slug": "logiciel-metier",
      "route": "/lp/logiciel-metier",
      "index": 5,
      "label": "Trois façons de commencer, un seul taux horaire",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/lp/site-web-intelligent",
      "index": 8,
      "label": "Quatre façons de construire votre site intelligent.",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/lp/systeme-acquisition",
      "index": 9,
      "label": "Quatre socles pour lancer votre acquisition",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-ia-marketing.json",
      "slug": "systeme-ia-marketing",
      "route": "/lp/systeme-ia-marketing",
      "index": 9,
      "label": "Un sprint à prix fixe, puis la suite chiffrée avec vous.",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/visibilite-google-ia.json",
      "slug": "visibilite-google-ia",
      "route": "/lp/visibilite-google-ia",
      "index": 9,
      "label": "Deux façons de reprendre votre visibilité.",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-qualification-leads.json",
      "slug": "agent-qualification-leads",
      "route": "/services/agent-qualification-leads",
      "index": 8,
      "label": "Prix d'un agent de qualification de leads",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-support-client.json",
      "slug": "agent-support-client",
      "route": "/services/agent-support-client",
      "index": 6,
      "label": "Prix d'un chatbot de service client",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-traitement-documents.json",
      "slug": "agent-traitement-documents",
      "route": "/services/agent-traitement-documents",
      "index": 8,
      "label": "Prix d'un agent de traitement de documents",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agent-vocal-ia.json",
      "slug": "agent-vocal-ia",
      "route": "/services/agent-vocal-ia",
      "index": 9,
      "label": "Prix d'un agent vocal IA : le cadrage, puis un devis",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 14,
      "label": "Combien coûte un agent IA en entreprise ?",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source.json",
      "slug": "agents-ia-open-source",
      "route": "/services/agents-ia-open-source",
      "index": 10,
      "label": "Combien coûte un agent IA open source",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/applications-internes.json",
      "slug": "applications-internes",
      "route": "/services/applications-internes",
      "index": 6,
      "label": "Combien coûte une application métier sur mesure",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/audit-seo-technique.json",
      "slug": "audit-seo-technique",
      "route": "/services/audit-seo-technique",
      "index": 10,
      "label": "Prix : l'audit, puis le référencement continu",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisation-make.json",
      "slug": "automatisation-make",
      "route": "/services/automatisation-make",
      "index": 6,
      "label": "Prix d'une prestation Make",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/automatisations/automatisation-n8n.json",
      "slug": "automatisation-n8n",
      "route": "/services/automatisation-n8n",
      "index": 6,
      "label": "Prix d'une prestation n8n",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/automatisation-reseaux-sociaux.json",
      "slug": "automatisation-reseaux-sociaux",
      "route": "/services/automatisation-reseaux-sociaux",
      "index": 10,
      "label": "Prix de l'automatisation des réseaux sociaux",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisations.json",
      "slug": "automatisations",
      "route": "/services/automatisations",
      "index": 12,
      "label": "Combien coûte l'automatisation d'un processus",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/back-office-sur-mesure.json",
      "slug": "back-office-sur-mesure",
      "route": "/services/back-office-sur-mesure",
      "index": 9,
      "label": "Combien coûte un back-office sur mesure",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding.json",
      "slug": "branding",
      "route": "/services/branding",
      "index": 9,
      "label": "Combien coûte un branding pour une PME",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting/centralisation-donnees.json",
      "slug": "centralisation-donnees",
      "route": "/services/centralisation-donnees",
      "index": 10,
      "label": "Prix d'une centralisation de données",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/charte-graphique-brand-book.json",
      "slug": "charte-graphique-brand-book",
      "route": "/services/charte-graphique-brand-book",
      "index": 8,
      "label": "Prix d'une charte graphique et d'un brand book",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/cold-email-b2b.json",
      "slug": "cold-email-b2b",
      "route": "/services/cold-email-b2b",
      "index": 10,
      "label": "Un essai gratuit, puis l'abonnement Prospection",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 13,
      "label": "Combien coûte un accompagnement IA",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing.json",
      "slug": "crm-scoring-routing",
      "route": "/services/crm-scoring-routing",
      "index": 8,
      "label": "Prix d'une automatisation CRM",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/developpement-sur-mesure.json",
      "slug": "developpement-sur-mesure",
      "route": "/services/developpement-sur-mesure",
      "index": 8,
      "label": "Combien coûte un logiciel sur mesure ?",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting.json",
      "slug": "donnees-reporting",
      "route": "/services/donnees-reporting",
      "index": 9,
      "label": "Prix : un sprint de cadrage, puis sur devis",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/erp-crm-sur-mesure.json",
      "slug": "erp-crm-sur-mesure",
      "route": "/services/erp-crm-sur-mesure",
      "index": 8,
      "label": "Combien coûte un ERP ou un CRM sur mesure ?",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/ia-marketing.json",
      "slug": "ia-marketing",
      "route": "/services/ia-marketing",
      "index": 8,
      "label": "Prix de l'IA marketing : un sprint, puis des prix publiés ou un devis",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/branding/identite-de-marque.json",
      "slug": "identite-de-marque",
      "route": "/services/identite-de-marque",
      "index": 9,
      "label": "Prix d'une création d'identité de marque",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/implementation-ia-pme.json",
      "slug": "implementation-ia-pme",
      "route": "/services/implementation-ia-pme",
      "index": 7,
      "label": "Combien coûte une implémentation IA",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-chatgpt-openai.json",
      "slug": "integration-chatgpt-openai",
      "route": "/services/integration-chatgpt-openai",
      "index": 9,
      "label": "Prix d'une intégration de ChatGPT ou d'OpenAI",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 13,
      "label": "Combien coûte une intégration de Claude",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-hermes-agent.json",
      "slug": "integration-hermes-agent",
      "route": "/services/integration-hermes-agent",
      "index": 9,
      "label": "Prix de l'intégration de Hermes Agent",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-mistral-ai.json",
      "slug": "integration-mistral-ai",
      "route": "/services/integration-mistral-ai",
      "index": 9,
      "label": "Prix d'une intégration de Mistral AI",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-openclaw.json",
      "slug": "integration-openclaw",
      "route": "/services/integration-openclaw",
      "index": 9,
      "label": "Prix de l'intégration d'OpenClaw",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels.json",
      "slug": "landing-pages-tunnels",
      "route": "/services/landing-pages-tunnels",
      "index": 7,
      "label": "Prix d'une landing page et d'un tunnel",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/licences-claude-team-enterprise.json",
      "slug": "licences-claude-team-enterprise",
      "route": "/services/licences-claude-team-enterprise",
      "index": 8,
      "label": "Combien coûte la configuration de vos licences Claude",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/lovable.json",
      "slug": "lovable",
      "route": "/services/lovable",
      "index": 9,
      "label": "Combien coûte un site ou une application Lovable",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/mvp-saas.json",
      "slug": "mvp-saas",
      "route": "/services/mvp-saas",
      "index": 9,
      "label": "Combien coûte un MVP SaaS",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/naming-et-positionnement.json",
      "slug": "naming-et-positionnement",
      "route": "/services/naming-et-positionnement",
      "index": 9,
      "label": "Prix d'un naming et d'un positionnement",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/portail-client.json",
      "slug": "portail-client",
      "route": "/services/portail-client",
      "index": 9,
      "label": "Combien coûte un portail client sur mesure",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee.json",
      "slug": "prospection-automatisee",
      "route": "/services/prospection-automatisee",
      "index": 7,
      "label": "Un essai gratuit, puis une seule formule : Prospection",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/prospection-linkedin.json",
      "slug": "prospection-linkedin",
      "route": "/services/prospection-linkedin",
      "index": 10,
      "label": "Prix de la prospection LinkedIn préparée",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/redaction-seo-contenu.json",
      "slug": "redaction-seo-contenu",
      "route": "/services/redaction-seo-contenu",
      "index": 9,
      "label": "Prix de la rédaction SEO",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/referencement-ia.json",
      "slug": "referencement-ia",
      "route": "/services/referencement-ia",
      "index": 11,
      "label": "Deux packs pour rendre vos pages citables",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/refonte-de-marque.json",
      "slug": "refonte-de-marque",
      "route": "/services/refonte-de-marque",
      "index": 9,
      "label": "Prix d'une refonte de marque",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu.json",
      "slug": "seo-geo-contenu",
      "route": "/services/seo-geo-contenu",
      "index": 6,
      "label": "Prix du référencement naturel",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/seo-local.json",
      "slug": "seo-local",
      "route": "/services/seo-local",
      "index": 10,
      "label": "Deux packs pour gagner en visibilité locale",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi.json",
      "slug": "sequences-de-suivi",
      "route": "/services/sequences-de-suivi",
      "index": 9,
      "label": "Prix d'un dispositif de devis et de relances",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/shopify.json",
      "slug": "shopify",
      "route": "/services/shopify",
      "index": 10,
      "label": "Combien coûte une boutique Shopify",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia.json",
      "slug": "site-web-ia",
      "route": "/services/site-web-ia",
      "index": 8,
      "label": "Combien coûte un site internet, selon votre taille",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia.json",
      "slug": "site-web-ia",
      "route": "/services/site-web-ia",
      "index": 9,
      "label": "Maintenance du site : trois abonnements sans engagement",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/social-selling-ia.json",
      "slug": "social-selling-ia",
      "route": "/services/social-selling-ia",
      "index": 10,
      "label": "Prix du social selling assisté par IA",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/sur-mesure.json",
      "slug": "sur-mesure-headless",
      "route": "/services/sur-mesure-headless",
      "index": 9,
      "label": "Combien coûte un site sur mesure",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/services/systeme-acquisition",
      "index": 5,
      "label": "Un site, puis trois packs pour le faire trouver",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/systeme-commercial.json",
      "slug": "systeme-commercial",
      "route": "/services/systeme-commercial",
      "index": 8,
      "label": "Un essai gratuit, puis une formule pour alimenter votre pipeline",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/systemes-operationnels-ia.json",
      "slug": "systemes-operationnels-ia",
      "route": "/services/systemes-operationnels-ia",
      "index": 7,
      "label": "Quatre socles pour câbler votre système",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/template-service-ref.json",
      "slug": "template-service-ref",
      "route": "/services/template-service-ref",
      "index": 11,
      "label": "Deux façons d'avancer",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/webflow.json",
      "slug": "webflow",
      "route": "/services/webflow",
      "index": 8,
      "label": "Combien coûte un site Webflow",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/wordpress.json",
      "slug": "wordpress",
      "route": "/services/wordpress",
      "index": 11,
      "label": "Combien coûte un site WordPress",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/claude.json",
      "slug": "claude",
      "route": "src/content/formations/claude.json",
      "index": 7,
      "label": "Prix de la formation Claude",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing/integration-crm.json",
      "slug": "integration-crm",
      "route": "src/content/services/crm-scoring-routing/integration-crm.json",
      "index": 12,
      "label": "Deux façons de brancher votre CRM",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels/landing-page-google-ads.json",
      "slug": "landing-page-google-ads",
      "route": "src/content/services/landing-pages-tunnels/landing-page-google-ads.json",
      "index": 10,
      "label": "Deux façons de faire convertir vos clics Ads",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/maintenance-growth.json",
      "slug": "maintenance-growth",
      "route": "src/content/services/maintenance-growth.json",
      "index": 11,
      "label": "Combien coûte la maintenance de votre site",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/maintenance-growth.json",
      "slug": "maintenance-growth",
      "route": "src/content/services/maintenance-growth.json",
      "index": 12,
      "label": "Quand il faut plus que de la maintenance",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/publicite-en-ligne.json",
      "slug": "publicite-en-ligne",
      "route": "src/content/services/publicite-en-ligne.json",
      "index": 10,
      "label": "Deux formules pour mettre votre budget pub au travail",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi/relance-devis.json",
      "slug": "relance-devis",
      "route": "src/content/services/sequences-de-suivi/relance-devis.json",
      "index": 12,
      "label": "Deux façons de relancer vos devis",
      "background": "paper"
    }
  ],
  "problem-statement": [
    {
      "collection": "services",
      "file": "services/template-service-ref.json",
      "slug": "template-service-ref",
      "route": "/services/template-service-ref",
      "index": 2,
      "label": "Définition",
      "background": "paper"
    }
  ],
  "problems-grid": [
    {
      "collection": "services",
      "file": "services/template-service-ref.json",
      "slug": "template-service-ref",
      "route": "/services/template-service-ref",
      "index": 3,
      "label": "Là où le pipeline fuit",
      "background": "paper-2"
    }
  ],
  "process-steps": [
    {
      "collection": "audits",
      "file": "audits/audit-site-web-intelligent.json",
      "slug": "audit-site-web-intelligent",
      "route": "/audit-site-web-intelligent",
      "index": 4,
      "label": "Vos 45 minutes, côté site et conversion",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/finance-comptabilite.json",
      "slug": "finance-comptabilite",
      "route": "/cas-usages/finance-comptabilite",
      "index": 3,
      "label": "Comment se déroule un pilote en comptabilité",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/rh.json",
      "slug": "rh",
      "route": "/cas-usages/rh",
      "index": 5,
      "label": "Comment se déroule un pilote RH",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/support-sav.json",
      "slug": "support-sav",
      "route": "/cas-usages/support-sav",
      "index": 3,
      "label": "Comment se déroule un pilote de support",
      "background": "paper-2"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/avant-apres.json",
      "slug": "avant-apres",
      "route": "/demonstrations/avant-apres",
      "index": 3,
      "label": "Du site figé au site qui travaille",
      "background": "paper-2"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/demonstrations/site-web-intelligent",
      "index": 3,
      "label": "De la page blanche au site qui travaille",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/bordeaux.json",
      "slug": "bordeaux",
      "route": "/implantations/bordeaux",
      "index": 4,
      "label": "Comment on démarre",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/chatgpt-claude-gemini-perplexity-pme.json",
      "slug": "chatgpt-claude-gemini-perplexity-pme",
      "route": "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme",
      "index": 9,
      "label": "Comment trancher en quatre étapes",
      "background": "paper-3"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 14,
      "label": "Trancher en deux semaines, sur une vraie tâche",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 15,
      "label": "Comment trancher en deux semaines, sur vos documents",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 12,
      "label": "Choisir et valider en deux semaines",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/lovable-vs-developpement-sur-mesure.json",
      "slug": "lovable-vs-developpement-sur-mesure",
      "route": "/ressources/comparatifs/lovable-vs-developpement-sur-mesure",
      "index": 7,
      "label": "Comment décider en quatre étapes",
      "background": "paper-3"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/mistral-vs-claude-pme.json",
      "slug": "mistral-vs-claude-pme",
      "route": "/ressources/comparatifs/mistral-vs-claude-pme",
      "index": 11,
      "label": "Comment trancher en quatre étapes",
      "background": "paper-3"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/diagnostics/claude-pme",
      "index": 7,
      "label": "Ce qu'on pose selon votre préparation",
      "background": "paper-2"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/referent-ia.json",
      "slug": "referent-ia",
      "route": "/ressources/diagnostics/referent-ia",
      "index": 7,
      "label": "Comment on forme votre référent",
      "background": "paper-2"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/ressources/diagnostics/site-web-intelligent",
      "index": 6,
      "label": "Ce qu'on fait selon votre palier",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/accompagnement-ia-pme.json",
      "slug": "accompagnement-ia-pme",
      "route": "/ressources/guides/accompagnement-ia-pme",
      "index": 8,
      "label": "Comment se déroule un parcours, étape par étape ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 13,
      "label": "Mettre un premier agent en production, en cinq étapes",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 17,
      "label": "Comment mettre en place un agent IA de service client, étape par étape ?",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/ai-act-pme-calendrier.json",
      "slug": "ai-act-pme-calendrier",
      "route": "/ressources/guides/ai-act-pme-calendrier",
      "index": 11,
      "label": "Quoi faire, échéance par échéance",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/aides-financement-projet-ia.json",
      "slug": "aides-financement-projet-ia",
      "route": "/ressources/guides/aides-financement-projet-ia",
      "index": 10,
      "label": "Comment monter un dossier de financement pour un projet IA ?",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 6,
      "label": "Quel parcours en cinq étapes pour une facture fournisseur ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 13,
      "label": "Comment Waimia prépare un site avant la première ligne de code ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-business.json",
      "slug": "chatgpt-business",
      "route": "/ressources/guides/chatgpt-business",
      "index": 12,
      "label": "Ouvrir ChatGPT Business dans une PME, en six étapes",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 15,
      "label": "Tester un agent toujours actif sans risque, en quatre étapes",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 17,
      "label": "Si vous choisissez Waimia : comment Waimia travaille",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-api.json",
      "slug": "claude-api",
      "route": "/ressources/guides/claude-api",
      "index": 4,
      "label": "Obtenir une clé et faire un premier appel, en cinq étapes",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 13,
      "label": "On cadre d'abord, on code ensuite",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-mods.json",
      "slug": "claude-code-mods",
      "route": "/ressources/guides/claude-code-mods",
      "index": 5,
      "label": "Faire écrire un mod par Claude, en cinq étapes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 14,
      "label": "Démarrer, ou passer la fusion, en quatre étapes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 13,
      "label": "Comment Waimia s'y prend",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/claude-desktop.json",
      "slug": "claude-desktop",
      "route": "/ressources/guides/claude-desktop",
      "index": 5,
      "label": "Installer Claude Desktop sur Mac ou Windows en quatre étapes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 14,
      "label": "Tester un agent proactif sans risque, en quatre étapes",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/claude-en-panne.json",
      "slug": "claude-en-panne",
      "route": "/ressources/guides/claude-en-panne",
      "index": 5,
      "label": "Claude est vraiment en panne : cinq gestes, dans cet ordre",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 19,
      "label": "Comment Waimia déploie Claude dans une PME",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 14,
      "label": "Comment Waimia adapte le plugin à une PME française",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-gratuit.json",
      "slug": "claude-gratuit",
      "route": "/ressources/guides/claude-gratuit",
      "index": 10,
      "label": "Comment sortir des comptes gratuits avec Waimia ?",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 6,
      "label": "Trente minutes pour juger Claude sur pièces",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/claude-in-chrome-entreprise.json",
      "slug": "claude-in-chrome-entreprise",
      "route": "/ressources/guides/claude-in-chrome-entreprise",
      "index": 11,
      "label": "Comment mener un pilote en quatre temps ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-managed-agents.json",
      "slug": "claude-managed-agents",
      "route": "/ressources/guides/claude-managed-agents",
      "index": 12,
      "label": "Comment Waimia cadre un pilote Managed Agents ?",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 13,
      "label": "Comment Waimia construit et déploie un plugin privé",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 16,
      "label": "Trois phases de 30 jours, du test à l'usage d'équipe",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 26,
      "label": "Du premier rendez-vous à l'équipe autonome",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 14,
      "label": "Comment Waimia s'y prend",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 18,
      "label": "De la procédure orale au plugin qui tourne",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-tpe.json",
      "slug": "claude-tpe",
      "route": "/ressources/guides/claude-tpe",
      "index": 10,
      "label": "Que faire la première semaine, puis le premier mois ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/combien-coute-un-agent-ia-pme.json",
      "slug": "combien-coute-un-agent-ia-pme",
      "route": "/ressources/guides/combien-coute-un-agent-ia-pme",
      "index": 12,
      "label": "Comment Waimia chiffre un agent",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/devis-automatise.json",
      "slug": "devis-automatise",
      "route": "/ressources/guides/devis-automatise",
      "index": 4,
      "label": "Automatiser un devis en six étapes",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/exports-erp-assistant-ia.json",
      "slug": "exports-erp-assistant-ia",
      "route": "/ressources/guides/exports-erp-assistant-ia",
      "index": 6,
      "label": "Mettre en place les exports en cinq étapes",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/financement-formation-ia-opco.json",
      "slug": "financement-formation-ia-opco",
      "route": "/ressources/guides/financement-formation-ia-opco",
      "index": 7,
      "label": "Six étapes, de l'identification de l'OPCO au suivi",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/gemini.json",
      "slug": "gemini",
      "route": "/ressources/guides/gemini",
      "index": 10,
      "label": "Ouvrir Gemini à l'équipe : quatre réglages, dans cet ordre",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 16,
      "label": "Démarrer avec Hermes Agent en quatre étapes",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/ia-image-entreprise.json",
      "slug": "ia-image-entreprise",
      "route": "/ressources/guides/ia-image-entreprise",
      "index": 9,
      "label": "Mettre l'IA image en route dans l'équipe : quatre étapes, dans cet ordre",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/ia-video-entreprise.json",
      "slug": "ia-video-entreprise",
      "route": "/ressources/guides/ia-video-entreprise",
      "index": 8,
      "label": "Une première vidéo IA utile en quatre étapes",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/mesurer-visibilite-ia-chatgpt.json",
      "slug": "mesurer-visibilite-ia-chatgpt",
      "route": "/ressources/guides/mesurer-visibilite-ia-chatgpt",
      "index": 5,
      "label": "Le protocole en cinq étapes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mistral-ai.json",
      "slug": "mistral-ai",
      "route": "/ressources/guides/mistral-ai",
      "index": 10,
      "label": "Quatre usages de Vibe à tester, dans l'ordre où je les ouvre",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/mode-agent-chatgpt-agents-claude.json",
      "slug": "mode-agent-chatgpt-agents-claude",
      "route": "/ressources/guides/mode-agent-chatgpt-agents-claude",
      "index": 12,
      "label": "Dans quel ordre essayer ces agents, en quatre étapes",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 13,
      "label": "Chiffrer votre cas en cinq étapes",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/nod-n8n.json",
      "slug": "nod-n8n",
      "route": "/ressources/guides/nod-n8n",
      "index": 9,
      "label": "Essayer Nod en une semaine, sans exposer vos comptes",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 14,
      "label": "Mettre OpenClaw en service en quatre étapes",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/prompt-engineering-pme.json",
      "slug": "prompt-engineering-pme",
      "route": "/ressources/guides/prompt-engineering-pme",
      "index": 9,
      "label": "Comment faire entrer la méthode dans l'équipe ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/publicite-chatgpt.json",
      "slug": "publicite-chatgpt",
      "route": "/ressources/guides/publicite-chatgpt",
      "index": 9,
      "label": "Tester ChatGPT Ads sans se brûler, en cinq étapes",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 15,
      "label": "Comment Waimia choisit le modèle d'une automatisation ?",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-logiciel-metier.json",
      "slug": "refonte-logiciel-metier",
      "route": "/ressources/guides/refonte-logiciel-metier",
      "index": 9,
      "label": "Une refonte en six étapes",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 8,
      "label": "Les étapes d'une refonte de site internet",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/second-cerveau-entreprise.json",
      "slug": "second-cerveau-entreprise",
      "route": "/ressources/guides/second-cerveau-entreprise",
      "index": 11,
      "label": "Comment décider en une semaine ?",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/taches-a-automatiser-pme.json",
      "slug": "taches-a-automatiser-pme",
      "route": "/ressources/guides/taches-a-automatiser-pme",
      "index": 6,
      "label": "La cartographie en cinq étapes, sur deux semaines",
      "background": "paper-3"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 4,
      "label": "Le scénario, module par module",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/agent-vocal-ia.json",
      "slug": "agent-vocal-ia",
      "route": "/services/agent-vocal-ia",
      "index": 7,
      "label": "Du premier appel à l'agent en service",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 7,
      "label": "Construire un agent autour d'un moteur ouvert, en cinq étapes",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source.json",
      "slug": "agents-ia-open-source",
      "route": "/services/agents-ia-open-source",
      "index": 7,
      "label": "Déployer un agent IA open source en cinq étapes",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/applications-internes.json",
      "slug": "applications-internes",
      "route": "/services/applications-internes",
      "index": 5,
      "label": "De l'audit à la première version : comment se passe un projet",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisations/automatisation-n8n.json",
      "slug": "automatisation-n8n",
      "route": "/services/automatisation-n8n",
      "index": 5,
      "label": "Comment se passe une mission n8n, du premier appel à la maintenance",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 12,
      "label": "Comment se déroule une mission de conseil IA",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/developpement-sur-mesure.json",
      "slug": "developpement-sur-mesure",
      "route": "/services/developpement-sur-mesure",
      "index": 7,
      "label": "De l'audit à la mise en production, en cinq étapes",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/erp-crm-sur-mesure.json",
      "slug": "erp-crm-sur-mesure",
      "route": "/services/erp-crm-sur-mesure",
      "index": 7,
      "label": "Du cadrage à la bascule, en cinq étapes",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/ia-marketing.json",
      "slug": "ia-marketing",
      "route": "/services/ia-marketing",
      "index": 7,
      "label": "De la mesure de départ au chantier qui tourne",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/implementation-ia-pme.json",
      "slug": "implementation-ia-pme",
      "route": "/services/implementation-ia-pme",
      "index": 4,
      "label": "Une implémentation IA en quatre étapes",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-chatgpt-openai.json",
      "slug": "integration-chatgpt-openai",
      "route": "/services/integration-chatgpt-openai",
      "index": 8,
      "label": "De l'usage éparpillé à l'outil branché",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 14,
      "label": "Le déroulé d'un déploiement",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-hermes-agent.json",
      "slug": "integration-hermes-agent",
      "route": "/services/integration-hermes-agent",
      "index": 5,
      "label": "Déployer Hermes Agent en cinq étapes",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-mistral-ai.json",
      "slug": "integration-mistral-ai",
      "route": "/services/integration-mistral-ai",
      "index": 8,
      "label": "Du choix du modèle à l'outil branché",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-openclaw.json",
      "slug": "integration-openclaw",
      "route": "/services/integration-openclaw",
      "index": 5,
      "label": "Sécuriser et déployer OpenClaw en cinq étapes",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/licences-claude-team-enterprise.json",
      "slug": "licences-claude-team-enterprise",
      "route": "/services/licences-claude-team-enterprise",
      "index": 5,
      "label": "Du choix des sièges à l'administrateur formé",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi.json",
      "slug": "sequences-de-suivi",
      "route": "/services/sequences-de-suivi",
      "index": 3,
      "label": "Dans quel ordre mettre une relance en service",
      "background": "paper"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/integration-claude.json",
      "slug": "integration-claude",
      "route": "src/content/demonstrations/integration-claude.json",
      "index": 3,
      "label": "Ce que fait l'agent, dans l'ordre",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/index.json",
      "slug": "formations",
      "route": "src/content/formations/index.json",
      "index": 4,
      "label": "Comment se passe une formation",
      "background": "paper"
    }
  ],
  "proof-bar": [
    {
      "collection": "lp",
      "file": "lp/hub.json",
      "slug": "hub",
      "route": "/lp/hub",
      "index": 2,
      "label": "En bref",
      "background": "paper-2"
    },
    {
      "collection": "lp",
      "file": "lp/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/lp/site-web-intelligent",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/lp/systeme-acquisition",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-ia-marketing.json",
      "slug": "systeme-ia-marketing",
      "route": "/lp/systeme-ia-marketing",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "lp",
      "file": "lp/visibilite-google-ia.json",
      "slug": "visibilite-google-ia",
      "route": "/lp/visibilite-google-ia",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-qualification-leads.json",
      "slug": "agent-qualification-leads",
      "route": "/services/agent-qualification-leads",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-support-client.json",
      "slug": "agent-support-client",
      "route": "/services/agent-support-client",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agent-traitement-documents.json",
      "slug": "agent-traitement-documents",
      "route": "/services/agent-traitement-documents",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agent-vocal-ia.json",
      "slug": "agent-vocal-ia",
      "route": "/services/agent-vocal-ia",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source.json",
      "slug": "agents-ia-open-source",
      "route": "/services/agents-ia-open-source",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes.json",
      "slug": "applications-internes",
      "route": "/services/applications-internes",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/audit-seo-technique.json",
      "slug": "audit-seo-technique",
      "route": "/services/audit-seo-technique",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisation-make.json",
      "slug": "automatisation-make",
      "route": "/services/automatisation-make",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisations/automatisation-n8n.json",
      "slug": "automatisation-n8n",
      "route": "/services/automatisation-n8n",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/automatisation-reseaux-sociaux.json",
      "slug": "automatisation-reseaux-sociaux",
      "route": "/services/automatisation-reseaux-sociaux",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisations.json",
      "slug": "automatisations",
      "route": "/services/automatisations",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/back-office-sur-mesure.json",
      "slug": "back-office-sur-mesure",
      "route": "/services/back-office-sur-mesure",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/base-de-connaissance-ia.json",
      "slug": "base-de-connaissance-ia",
      "route": "/services/base-de-connaissance-ia",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding.json",
      "slug": "branding",
      "route": "/services/branding",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting/centralisation-donnees.json",
      "slug": "centralisation-donnees",
      "route": "/services/centralisation-donnees",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/charte-graphique-brand-book.json",
      "slug": "charte-graphique-brand-book",
      "route": "/services/charte-graphique-brand-book",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/cold-email-b2b.json",
      "slug": "cold-email-b2b",
      "route": "/services/cold-email-b2b",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing.json",
      "slug": "crm-scoring-routing",
      "route": "/services/crm-scoring-routing",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/developpement-sur-mesure.json",
      "slug": "developpement-sur-mesure",
      "route": "/services/developpement-sur-mesure",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/donnees-reporting.json",
      "slug": "donnees-reporting",
      "route": "/services/donnees-reporting",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/erp-crm-sur-mesure.json",
      "slug": "erp-crm-sur-mesure",
      "route": "/services/erp-crm-sur-mesure",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/ia-marketing.json",
      "slug": "ia-marketing",
      "route": "/services/ia-marketing",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/identite-de-marque.json",
      "slug": "identite-de-marque",
      "route": "/services/identite-de-marque",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/implementation-ia-pme.json",
      "slug": "implementation-ia-pme",
      "route": "/services/implementation-ia-pme",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-chatgpt-openai.json",
      "slug": "integration-chatgpt-openai",
      "route": "/services/integration-chatgpt-openai",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-hermes-agent.json",
      "slug": "integration-hermes-agent",
      "route": "/services/integration-hermes-agent",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-mistral-ai.json",
      "slug": "integration-mistral-ai",
      "route": "/services/integration-mistral-ai",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-openclaw.json",
      "slug": "integration-openclaw",
      "route": "/services/integration-openclaw",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels.json",
      "slug": "landing-pages-tunnels",
      "route": "/services/landing-pages-tunnels",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/licences-claude-team-enterprise.json",
      "slug": "licences-claude-team-enterprise",
      "route": "/services/licences-claude-team-enterprise",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/lovable.json",
      "slug": "lovable",
      "route": "/services/lovable",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/mvp-saas.json",
      "slug": "mvp-saas",
      "route": "/services/mvp-saas",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/naming-et-positionnement.json",
      "slug": "naming-et-positionnement",
      "route": "/services/naming-et-positionnement",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/applications-internes/portail-client.json",
      "slug": "portail-client",
      "route": "/services/portail-client",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee.json",
      "slug": "prospection-automatisee",
      "route": "/services/prospection-automatisee",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/prospection-linkedin.json",
      "slug": "prospection-linkedin",
      "route": "/services/prospection-linkedin",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/redaction-seo-contenu.json",
      "slug": "redaction-seo-contenu",
      "route": "/services/redaction-seo-contenu",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/referencement-ia.json",
      "slug": "referencement-ia",
      "route": "/services/referencement-ia",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/branding/refonte-de-marque.json",
      "slug": "refonte-de-marque",
      "route": "/services/refonte-de-marque",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu.json",
      "slug": "seo-geo-contenu",
      "route": "/services/seo-geo-contenu",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu/seo-local.json",
      "slug": "seo-local",
      "route": "/services/seo-local",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi.json",
      "slug": "sequences-de-suivi",
      "route": "/services/sequences-de-suivi",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/shopify.json",
      "slug": "shopify",
      "route": "/services/shopify",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia.json",
      "slug": "site-web-ia",
      "route": "/services/site-web-ia",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/social-selling-ia.json",
      "slug": "social-selling-ia",
      "route": "/services/social-selling-ia",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/sur-mesure.json",
      "slug": "sur-mesure-headless",
      "route": "/services/sur-mesure-headless",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/services/systeme-acquisition",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/systeme-commercial.json",
      "slug": "systeme-commercial",
      "route": "/services/systeme-commercial",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/systemes-operationnels-ia.json",
      "slug": "systemes-operationnels-ia",
      "route": "/services/systemes-operationnels-ia",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/template-service-ref.json",
      "slug": "template-service-ref",
      "route": "/services/template-service-ref",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/webflow.json",
      "slug": "webflow",
      "route": "/services/webflow",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/wordpress.json",
      "slug": "wordpress",
      "route": "/services/wordpress",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/claude.json",
      "slug": "claude",
      "route": "src/content/formations/claude.json",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing/integration-crm.json",
      "slug": "integration-crm",
      "route": "src/content/services/crm-scoring-routing/integration-crm.json",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels/landing-page-google-ads.json",
      "slug": "landing-page-google-ads",
      "route": "src/content/services/landing-pages-tunnels/landing-page-google-ads.json",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/maintenance-growth.json",
      "slug": "maintenance-growth",
      "route": "src/content/services/maintenance-growth.json",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/publicite-en-ligne.json",
      "slug": "publicite-en-ligne",
      "route": "src/content/services/publicite-en-ligne.json",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi/relance-devis.json",
      "slug": "relance-devis",
      "route": "src/content/services/sequences-de-suivi/relance-devis.json",
      "index": 1,
      "label": "En bref",
      "background": "paper"
    }
  ],
  "pull-quote-block": [
    {
      "collection": "diagnostics",
      "file": "diagnostics/referent-ia.json",
      "slug": "referent-ia",
      "route": "/ressources/diagnostics/referent-ia",
      "index": 5,
      "label": "#5",
      "variant": "centered",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 11,
      "label": "#11",
      "variant": "centered",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/devis-automatise.json",
      "slug": "devis-automatise",
      "route": "/ressources/guides/devis-automatise",
      "index": 10,
      "label": "#10",
      "variant": "centered",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/financement-formation-ia-opco.json",
      "slug": "financement-formation-ia-opco",
      "route": "/ressources/guides/financement-formation-ia-opco",
      "index": 11,
      "label": "#11",
      "variant": "centered",
      "background": "ink"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 11,
      "label": "#11",
      "variant": "centered",
      "background": "ink"
    }
  ],
  "related-cards-band": [
    {
      "collection": "audits",
      "file": "audits/audit-site-web-intelligent.json",
      "slug": "audit-site-web-intelligent",
      "route": "/audit-site-web-intelligent",
      "index": 6,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/centraliser-donnees.json",
      "slug": "centraliser-donnees",
      "route": "/cas-usages/centraliser-donnees",
      "index": 5,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/finance-comptabilite.json",
      "slug": "finance-comptabilite",
      "route": "/cas-usages/finance-comptabilite",
      "index": 12,
      "label": "Pour chiffrer avant de décider",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/generer-plus-de-leads.json",
      "slug": "generer-plus-de-leads",
      "route": "/cas-usages/generer-plus-de-leads",
      "index": 5,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-reporting.json",
      "slug": "reduire-reporting",
      "route": "/cas-usages/reduire-reporting",
      "index": 6,
      "label": "À explorer",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-temps-cms.json",
      "slug": "reduire-temps-cms",
      "route": "/cas-usages/reduire-temps-cms",
      "index": 6,
      "label": "À explorer",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/rh.json",
      "slug": "rh",
      "route": "/cas-usages/rh",
      "index": 14,
      "label": "Pour chiffrer avant de décider",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/standardiser-processus.json",
      "slug": "standardiser-processus",
      "route": "/cas-usages/standardiser-processus",
      "index": 5,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/support-sav.json",
      "slug": "support-sav",
      "route": "/cas-usages/support-sav",
      "index": 11,
      "label": "Pour chiffrer avant de décider",
      "background": "paper-2"
    },
    {
      "collection": "audits",
      "file": "audits/conformite-ia.json",
      "slug": "conformite-ia",
      "route": "/conformite-ia",
      "index": 7,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/avant-apres.json",
      "slug": "avant-apres",
      "route": "/demonstrations/avant-apres",
      "index": 5,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/demonstrations/site-web-intelligent",
      "index": 5,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/bordeaux.json",
      "slug": "bordeaux",
      "route": "/implantations/bordeaux",
      "index": 5,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/dijon.json",
      "slug": "dijon",
      "route": "/implantations/dijon",
      "index": 5,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/lille.json",
      "slug": "lille",
      "route": "/implantations/lille",
      "index": 5,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/lyon.json",
      "slug": "lyon",
      "route": "/implantations/lyon",
      "index": 5,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/marseille.json",
      "slug": "marseille",
      "route": "/implantations/marseille",
      "index": 5,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/montpellier.json",
      "slug": "montpellier",
      "route": "/implantations/montpellier",
      "index": 6,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "implantations",
      "file": "implantations/nantes.json",
      "slug": "nantes",
      "route": "/implantations/nantes",
      "index": 5,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/paris.json",
      "slug": "paris",
      "route": "/implantations/paris",
      "index": 5,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/strasbourg.json",
      "slug": "strasbourg",
      "route": "/implantations/strasbourg",
      "index": 5,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/toulouse.json",
      "slug": "toulouse",
      "route": "/implantations/toulouse",
      "index": 5,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/chatgpt-claude-gemini-perplexity-pme.json",
      "slug": "chatgpt-claude-gemini-perplexity-pme",
      "route": "/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme",
      "index": 13,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-codex-vs-vibe.json",
      "slug": "claude-code-vs-codex-vs-vibe",
      "route": "/ressources/comparatifs/claude-code-vs-codex-vs-vibe",
      "index": 8,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-code-vs-cursor.json",
      "slug": "claude-code-vs-cursor",
      "route": "/ressources/comparatifs/claude-code-vs-cursor",
      "index": 5,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-duet-vs-chatgpt-dots.json",
      "slug": "claude-duet-vs-chatgpt-dots",
      "route": "/ressources/comparatifs/claude-duet-vs-chatgpt-dots",
      "index": 18,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-platform-vs-openai-platform.json",
      "slug": "claude-platform-vs-openai-platform",
      "route": "/ressources/comparatifs/claude-platform-vs-openai-platform",
      "index": 11,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-vs-chatgpt-pme.json",
      "slug": "claude-vs-chatgpt-pme",
      "route": "/ressources/comparatifs/claude-vs-chatgpt-pme",
      "index": 16,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/crm-sur-mesure-vs-crm-du-marche.json",
      "slug": "crm-sur-mesure-vs-crm-du-marche",
      "route": "/ressources/comparatifs/crm-sur-mesure-vs-crm-du-marche",
      "index": 10,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/formateur-ia-organisme-freelance-agence.json",
      "slug": "formateur-ia-organisme-freelance-agence",
      "route": "/ressources/comparatifs/formateur-ia-organisme-freelance-agence",
      "index": 9,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/geo-vs-seo.json",
      "slug": "geo-vs-seo",
      "route": "/ressources/comparatifs/geo-vs-seo",
      "index": 6,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 15,
      "label": "Les deux guides en détail",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/hermes-agent-vs-openclaw.json",
      "slug": "hermes-agent-vs-openclaw",
      "route": "/ressources/comparatifs/hermes-agent-vs-openclaw",
      "index": 16,
      "label": "Nos services",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/logiciel-gestion-chantier-btp.json",
      "slug": "logiciel-gestion-chantier-btp",
      "route": "/ressources/comparatifs/logiciel-gestion-chantier-btp",
      "index": 8,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/lovable-vs-developpement-sur-mesure.json",
      "slug": "lovable-vs-developpement-sur-mesure",
      "route": "/ressources/comparatifs/lovable-vs-developpement-sur-mesure",
      "index": 9,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/meilleurs-crm-pme.json",
      "slug": "meilleurs-crm-pme",
      "route": "/ressources/comparatifs/meilleurs-crm-pme",
      "index": 8,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/mistral-vs-claude-pme.json",
      "slug": "mistral-vs-claude-pme",
      "route": "/ressources/comparatifs/mistral-vs-claude-pme",
      "index": 13,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make.json",
      "slug": "n8n-vs-make",
      "route": "/ressources/comparatifs/n8n-vs-make",
      "index": 7,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/n8n-vs-make-vs-zapier.json",
      "slug": "n8n-vs-make-vs-zapier",
      "route": "/ressources/comparatifs/n8n-vs-make-vs-zapier",
      "index": 9,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/site-web-intelligent-vs-wordpress.json",
      "slug": "site-web-intelligent-vs-wordpress",
      "route": "/ressources/comparatifs/site-web-intelligent-vs-wordpress",
      "index": 6,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/diagnostics/claude-pme",
      "index": 8,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/referent-ia.json",
      "slug": "referent-ia",
      "route": "/ressources/diagnostics/referent-ia",
      "index": 8,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "diagnostics",
      "file": "diagnostics/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/ressources/diagnostics/site-web-intelligent",
      "index": 7,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/accompagnement-ia-pme.json",
      "slug": "accompagnement-ia-pme",
      "route": "/ressources/guides/accompagnement-ia-pme",
      "index": 12,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 15,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 20,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/ai-act-pme-calendrier.json",
      "slug": "ai-act-pme-calendrier",
      "route": "/ressources/guides/ai-act-pme-calendrier",
      "index": 13,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/aides-financement-projet-ia.json",
      "slug": "aides-financement-projet-ia",
      "route": "/ressources/guides/aides-financement-projet-ia",
      "index": 13,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 17,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-comptable.json",
      "slug": "automatisation-comptable",
      "route": "/ressources/guides/automatisation-comptable",
      "index": 8,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 21,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 18,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatbot-transparence-article-50.json",
      "slug": "chatbot-transparence-article-50",
      "route": "/ressources/guides/chatbot-transparence-article-50",
      "index": 11,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt.json",
      "slug": "chatgpt",
      "route": "/ressources/guides/chatgpt",
      "index": 15,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 17,
      "label": "Les services",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 18,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/choisir-agence-ia-pme.json",
      "slug": "choisir-agence-ia-pme",
      "route": "/ressources/guides/choisir-agence-ia-pme",
      "index": 18,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-api.json",
      "slug": "claude-api",
      "route": "/ressources/guides/claude-api",
      "index": 13,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-entreprise.json",
      "slug": "claude-code-entreprise",
      "route": "/ressources/guides/claude-code-entreprise",
      "index": 15,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-mods.json",
      "slug": "claude-code-mods",
      "route": "/ressources/guides/claude-code-mods",
      "index": 11,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 16,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 14,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-desktop.json",
      "slug": "claude-desktop",
      "route": "/ressources/guides/claude-desktop",
      "index": 10,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 17,
      "label": "Les services",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 18,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-en-panne.json",
      "slug": "claude-en-panne",
      "route": "/ressources/guides/claude-en-panne",
      "index": 9,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-finance-pme.json",
      "slug": "claude-finance-pme",
      "route": "/ressources/guides/claude-finance-pme",
      "index": 13,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-fonctionnalites-pme.json",
      "slug": "claude-fonctionnalites-pme",
      "route": "/ressources/guides/claude-fonctionnalites-pme",
      "index": 20,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 15,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-gratuit.json",
      "slug": "claude-gratuit",
      "route": "/ressources/guides/claude-gratuit",
      "index": 11,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-in-chrome-entreprise.json",
      "slug": "claude-in-chrome-entreprise",
      "route": "/ressources/guides/claude-in-chrome-entreprise",
      "index": 14,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-managed-agents.json",
      "slug": "claude-managed-agents",
      "route": "/ressources/guides/claude-managed-agents",
      "index": 14,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 14,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 27,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 15,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-skills.json",
      "slug": "claude-skills",
      "route": "/ressources/guides/claude-skills",
      "index": 19,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-tpe.json",
      "slug": "claude-tpe",
      "route": "/ressources/guides/claude-tpe",
      "index": 13,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/combien-coute-un-agent-ia-pme.json",
      "slug": "combien-coute-un-agent-ia-pme",
      "route": "/ressources/guides/combien-coute-un-agent-ia-pme",
      "index": 13,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 14,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-projet-ia-pme.json",
      "slug": "cout-projet-ia-pme",
      "route": "/ressources/guides/cout-projet-ia-pme",
      "index": 14,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/deepseek.json",
      "slug": "deepseek",
      "route": "/ressources/guides/deepseek",
      "index": 12,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/devis-automatise.json",
      "slug": "devis-automatise",
      "route": "/ressources/guides/devis-automatise",
      "index": 12,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/financement-formation-ia-opco.json",
      "slug": "financement-formation-ia-opco",
      "route": "/ressources/guides/financement-formation-ia-opco",
      "index": 12,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/gemini.json",
      "slug": "gemini",
      "route": "/ressources/guides/gemini",
      "index": 13,
      "label": "Les services",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/gemini.json",
      "slug": "gemini",
      "route": "/ressources/guides/gemini",
      "index": 14,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 16,
      "label": "À lire ensuite",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 18,
      "label": "Agents open source",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 19,
      "label": "Services et repères",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/ia-image-entreprise.json",
      "slug": "ia-image-entreprise",
      "route": "/ressources/guides/ia-image-entreprise",
      "index": 12,
      "label": "Les services",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ia-image-entreprise.json",
      "slug": "ia-image-entreprise",
      "route": "/ressources/guides/ia-image-entreprise",
      "index": 13,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/ia-video-entreprise.json",
      "slug": "ia-video-entreprise",
      "route": "/ressources/guides/ia-video-entreprise",
      "index": 11,
      "label": "Les services",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ia-video-entreprise.json",
      "slug": "ia-video-entreprise",
      "route": "/ressources/guides/ia-video-entreprise",
      "index": 12,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/installer-claude-code.json",
      "slug": "installer-claude-code",
      "route": "/ressources/guides/installer-claude-code",
      "index": 11,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 15,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/llm-rag-dirigeant.json",
      "slug": "llm-rag-dirigeant",
      "route": "/ressources/guides/llm-rag-dirigeant",
      "index": 13,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mcp-claude.json",
      "slug": "mcp-claude",
      "route": "/ressources/guides/mcp-claude",
      "index": 12,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mesurer-visibilite-ia-chatgpt.json",
      "slug": "mesurer-visibilite-ia-chatgpt",
      "route": "/ressources/guides/mesurer-visibilite-ia-chatgpt",
      "index": 12,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mistral-ai.json",
      "slug": "mistral-ai",
      "route": "/ressources/guides/mistral-ai",
      "index": 14,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mode-agent-chatgpt-agents-claude.json",
      "slug": "mode-agent-chatgpt-agents-claude",
      "route": "/ressources/guides/mode-agent-chatgpt-agents-claude",
      "index": 14,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-auto-heberge-rgpd.json",
      "slug": "n8n-auto-heberge-rgpd",
      "route": "/ressources/guides/n8n-auto-heberge-rgpd",
      "index": 10,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 16,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/nod-n8n.json",
      "slug": "nod-n8n",
      "route": "/ressources/guides/nod-n8n",
      "index": 12,
      "label": "Les services",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 16,
      "label": "Agents open source",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 17,
      "label": "Services et repères",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/prompt-engineering-pme.json",
      "slug": "prompt-engineering-pme",
      "route": "/ressources/guides/prompt-engineering-pme",
      "index": 11,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/quel-modele-claude-choisir.json",
      "slug": "quel-modele-claude-choisir",
      "route": "/ressources/guides/quel-modele-claude-choisir",
      "index": 16,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-logiciel-metier.json",
      "slug": "refonte-logiciel-metier",
      "route": "/ressources/guides/refonte-logiciel-metier",
      "index": 12,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 18,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/rgpd-agents-ia-checklist.json",
      "slug": "rgpd-agents-ia-checklist",
      "route": "/ressources/guides/rgpd-agents-ia-checklist",
      "index": 11,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/roi-automatisation.json",
      "slug": "roi-automatisation",
      "route": "/ressources/guides/roi-automatisation",
      "index": 11,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/rpa-ou-agent-ia.json",
      "slug": "rpa-ou-agent-ia",
      "route": "/ressources/guides/rpa-ou-agent-ia",
      "index": 11,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/second-cerveau-entreprise.json",
      "slug": "second-cerveau-entreprise",
      "route": "/ressources/guides/second-cerveau-entreprise",
      "index": 13,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/taches-a-automatiser-pme.json",
      "slug": "taches-a-automatiser-pme",
      "route": "/ressources/guides/taches-a-automatiser-pme",
      "index": 12,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/tutoriel-make-tri-emails-claude.json",
      "slug": "tutoriel-make-tri-emails-claude",
      "route": "/ressources/guides/tutoriel-make-tri-emails-claude",
      "index": 15,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agent-vocal-ia.json",
      "slug": "agent-vocal-ia",
      "route": "/services/agent-vocal-ia",
      "index": 12,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 17,
      "label": "Agents d'éditeur : Anthropic et OpenAI",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia.json",
      "slug": "agents-ia",
      "route": "/services/agents-ia",
      "index": 18,
      "label": "Agents open source : Hermes Agent et OpenClaw",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source.json",
      "slug": "agents-ia-open-source",
      "route": "/services/agents-ia-open-source",
      "index": 6,
      "label": "Un service par moteur",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source.json",
      "slug": "agents-ia-open-source",
      "route": "/services/agents-ia-open-source",
      "index": 14,
      "label": "Comprendre les deux moteurs",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/automatisation-make.json",
      "slug": "automatisation-make",
      "route": "/services/automatisation-make",
      "index": 9,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/automatisations/automatisation-n8n.json",
      "slug": "automatisation-n8n",
      "route": "/services/automatisation-n8n",
      "index": 9,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/base-de-connaissance-ia.json",
      "slug": "base-de-connaissance-ia",
      "route": "/services/base-de-connaissance-ia",
      "index": 13,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/consultant-ia-claude.json",
      "slug": "consultant-ia-claude",
      "route": "/services/consultant-ia-claude",
      "index": 16,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/ia-marketing.json",
      "slug": "ia-marketing",
      "route": "/services/ia-marketing",
      "index": 11,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/implementation-ia-pme.json",
      "slug": "implementation-ia-pme",
      "route": "/services/implementation-ia-pme",
      "index": 11,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 17,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-hermes-agent.json",
      "slug": "integration-hermes-agent",
      "route": "/services/integration-hermes-agent",
      "index": 13,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/agents-ia/agents-ia-open-source/integration-openclaw.json",
      "slug": "integration-openclaw",
      "route": "/services/integration-openclaw",
      "index": 13,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/licences-claude-team-enterprise.json",
      "slug": "licences-claude-team-enterprise",
      "route": "/services/licences-claude-team-enterprise",
      "index": 11,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu.json",
      "slug": "seo-geo-contenu",
      "route": "/services/seo-geo-contenu",
      "index": 9,
      "label": "Les prestations de ce volet",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/systemes-operationnels-ia.json",
      "slug": "systemes-operationnels-ia",
      "route": "/services/systemes-operationnels-ia",
      "index": 5,
      "label": "Agents sur moteur ouvert",
      "background": "paper"
    },
    {
      "collection": "demonstrations",
      "file": "demonstrations/integration-claude.json",
      "slug": "integration-claude",
      "route": "src/content/demonstrations/integration-claude.json",
      "index": 5,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/agents-ia.json",
      "slug": "agents-ia",
      "route": "src/content/formations/agents-ia.json",
      "index": 10,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/automatisation.json",
      "slug": "automatisation",
      "route": "src/content/formations/automatisation.json",
      "index": 11,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/chatgpt.json",
      "slug": "chatgpt",
      "route": "src/content/formations/chatgpt.json",
      "index": 13,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/claude-code.json",
      "slug": "claude-code",
      "route": "src/content/formations/claude-code.json",
      "index": 9,
      "label": "Pour aller plus loin",
      "background": "paper"
    },
    {
      "collection": "formations",
      "file": "formations/ia-entreprise.json",
      "slug": "ia-entreprise",
      "route": "src/content/formations/ia-entreprise.json",
      "index": 10,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/ia-hotellerie-restauration.json",
      "slug": "ia-hotellerie-restauration",
      "route": "src/content/formations/ia-hotellerie-restauration.json",
      "index": 9,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/make.json",
      "slug": "make",
      "route": "src/content/formations/make.json",
      "index": 10,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    },
    {
      "collection": "formations",
      "file": "formations/n8n.json",
      "slug": "n8n",
      "route": "src/content/formations/n8n.json",
      "index": 10,
      "label": "Pour aller plus loin",
      "background": "paper-2"
    }
  ],
  "related-links": [
    {
      "collection": "formations",
      "file": "formations/index.json",
      "slug": "formations",
      "route": "src/content/formations/index.json",
      "index": 1,
      "label": "Choisir sa formation selon l'outil et le niveau",
      "background": "paper-2"
    }
  ],
  "resource-card-grid": [
    {
      "collection": "guides",
      "file": "guides/claude-ia.json",
      "slug": "claude-ia",
      "route": "/ressources/guides/claude-ia",
      "index": 19,
      "label": "Un guide pour chaque porte que vous voudrez ouvrir",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 6,
      "label": "Sept guides détaillés, une question d'acheteur chacun",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-pme.json",
      "slug": "claude-pme",
      "route": "/ressources/guides/claude-pme",
      "index": 12,
      "label": "Quatre outils pour poser les prérequis",
      "background": "paper-2"
    }
  ],
  "service-catalog-list": [
    {
      "collection": "formations",
      "file": "formations/index.json",
      "slug": "formations",
      "route": "src/content/formations/index.json",
      "index": 2,
      "label": "Les formations, toutes construites sur vos tâches",
      "background": "paper"
    }
  ],
  "stats-bento": [
    {
      "collection": "services",
      "file": "services/template-service-ref.json",
      "slug": "template-service-ref",
      "route": "/services/template-service-ref",
      "index": 9,
      "label": "Ce que le système change",
      "background": "ink"
    }
  ],
  "steps-horizontal": [
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-reporting.json",
      "slug": "reduire-reporting",
      "route": "/cas-usages/reduire-reporting",
      "index": 2,
      "label": "De la compilation à la relecture",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/reduire-temps-cms.json",
      "slug": "reduire-temps-cms",
      "route": "/cas-usages/reduire-temps-cms",
      "index": 2,
      "label": "Du chantier permanent à l'édition en minutes",
      "background": "paper"
    }
  ],
  "system-flow": [
    {
      "collection": "lp",
      "file": "lp/site-web-intelligent.json",
      "slug": "site-web-intelligent",
      "route": "/lp/site-web-intelligent",
      "index": 4,
      "label": "Comment tout fonctionne ensemble.",
      "background": "ink"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-acquisition.json",
      "slug": "systeme-acquisition",
      "route": "/lp/systeme-acquisition",
      "index": 5,
      "label": "Comment tout s'articule.",
      "background": "ink"
    },
    {
      "collection": "lp",
      "file": "lp/systeme-ia-marketing.json",
      "slug": "systeme-ia-marketing",
      "route": "/lp/systeme-ia-marketing",
      "index": 6,
      "label": "Où la machine agit, où vous gardez la main.",
      "background": "ink"
    },
    {
      "collection": "lp",
      "file": "lp/visibilite-google-ia.json",
      "slug": "visibilite-google-ia",
      "route": "/lp/visibilite-google-ia",
      "index": 6,
      "label": "Comment une marque se met à être citée.",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/prospection-automatisee/social-selling-ia.json",
      "slug": "social-selling-ia",
      "route": "/services/social-selling-ia",
      "index": 5,
      "label": "Du signal au premier message",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/systeme-commercial.json",
      "slug": "systeme-commercial",
      "route": "/services/systeme-commercial",
      "index": 6,
      "label": "Comment un lead devient client",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/crm-scoring-routing/integration-crm.json",
      "slug": "integration-crm",
      "route": "src/content/services/crm-scoring-routing/integration-crm.json",
      "index": 9,
      "label": "Comment un contact remonte propre dans le CRM",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/landing-pages-tunnels/landing-page-google-ads.json",
      "slug": "landing-page-google-ads",
      "route": "src/content/services/landing-pages-tunnels/landing-page-google-ads.json",
      "index": 8,
      "label": "Comment un clic payé devient un lead",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/publicite-en-ligne.json",
      "slug": "publicite-en-ligne",
      "route": "src/content/services/publicite-en-ligne.json",
      "index": 8,
      "label": "Comment tout fonctionne ensemble",
      "background": "ink"
    },
    {
      "collection": "services",
      "file": "services/sequences-de-suivi/relance-devis.json",
      "slug": "relance-devis",
      "route": "src/content/services/sequences-de-suivi/relance-devis.json",
      "index": 9,
      "label": "Comment un devis en attente revient signé",
      "background": "ink"
    }
  ],
  "tech-when-dual": [
    {
      "collection": "cas-usages",
      "file": "cas-usages/finance-comptabilite.json",
      "slug": "finance-comptabilite",
      "route": "/cas-usages/finance-comptabilite",
      "index": 4,
      "label": "Ce qu'on automatise, et ce qu'il ne faut pas automatiser",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/rh.json",
      "slug": "rh",
      "route": "/cas-usages/rh",
      "index": 6,
      "label": "Ce que Waimia automatise en RH, et ce que nous ne faisons pas sans cadre renforcé",
      "background": "paper"
    },
    {
      "collection": "cas-usages",
      "file": "cas-usages/support-sav.json",
      "slug": "support-sav",
      "route": "/cas-usages/support-sav",
      "index": 4,
      "label": "Ce qu'on automatise, et ce qu'il ne faut pas automatiser",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/dijon.json",
      "slug": "dijon",
      "route": "/implantations/dijon",
      "index": 2,
      "label": "Ce qui se fait à distance, ce qui se fait à Dijon",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/lille.json",
      "slug": "lille",
      "route": "/implantations/lille",
      "index": 2,
      "label": "Ce qui se fait à distance, ce qui se fait à Lille",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/lyon.json",
      "slug": "lyon",
      "route": "/implantations/lyon",
      "index": 2,
      "label": "Ce qui se fait à distance, ce qui se fait à Lyon",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/marseille.json",
      "slug": "marseille",
      "route": "/implantations/marseille",
      "index": 2,
      "label": "Ce qui se fait à distance, ce qui se fait à Marseille",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/nantes.json",
      "slug": "nantes",
      "route": "/implantations/nantes",
      "index": 2,
      "label": "Ce qui se fait à distance, ce qui se fait à Nantes",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/paris.json",
      "slug": "paris",
      "route": "/implantations/paris",
      "index": 2,
      "label": "Ce qui se décide au devis pour une mission à Paris",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/strasbourg.json",
      "slug": "strasbourg",
      "route": "/implantations/strasbourg",
      "index": 2,
      "label": "Ce qui se fait à distance, ce qui se fait à Strasbourg",
      "background": "paper"
    },
    {
      "collection": "implantations",
      "file": "implantations/toulouse.json",
      "slug": "toulouse",
      "route": "/implantations/toulouse",
      "index": 2,
      "label": "Ce qui se fait à distance, ce qui se fait à Toulouse",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/claude-platform-vs-openai-platform.json",
      "slug": "claude-platform-vs-openai-platform",
      "route": "/ressources/comparatifs/claude-platform-vs-openai-platform",
      "index": 7,
      "label": "Quand l'abonnement suffit, quand passer par la plateforme",
      "background": "paper"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/formateur-ia-organisme-freelance-agence.json",
      "slug": "formateur-ia-organisme-freelance-agence",
      "route": "/ressources/comparatifs/formateur-ia-organisme-freelance-agence",
      "index": 6,
      "label": "Quand choisir Waimia pour former, et quand choisir ailleurs",
      "background": "paper-2"
    },
    {
      "collection": "comparatifs",
      "file": "comparatifs/mistral-vs-claude-pme.json",
      "slug": "mistral-vs-claude-pme",
      "route": "/ressources/comparatifs/mistral-vs-claude-pme",
      "index": 10,
      "label": "Quand choisir Mistral AI, quand choisir Claude",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/accompagnement-ia-pme.json",
      "slug": "accompagnement-ia-pme",
      "route": "/ressources/guides/accompagnement-ia-pme",
      "index": 7,
      "label": "Que confier à un prestataire, et que garder chez vous ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-ia-definition.json",
      "slug": "agent-ia-definition",
      "route": "/ressources/guides/agent-ia-definition",
      "index": 12,
      "label": "Avez-vous besoin d'un agent, ou d'une automatisation ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/agent-sav-architecture.json",
      "slug": "agent-sav-architecture",
      "route": "/ressources/guides/agent-sav-architecture",
      "index": 11,
      "label": "Agent du marché ou agent sur mesure : lequel choisir ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ai-act-pme-calendrier.json",
      "slug": "ai-act-pme-calendrier",
      "route": "/ressources/guides/ai-act-pme-calendrier",
      "index": 9,
      "label": "Ce qui vous concerne, ce qui ne vous concerne pas",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/aides-financement-projet-ia.json",
      "slug": "aides-financement-projet-ia",
      "route": "/ressources/guides/aides-financement-projet-ia",
      "index": 11,
      "label": "Quand compter sur une aide, et quand ne pas le faire ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/audit-geo-pme.json",
      "slug": "audit-geo-pme",
      "route": "/ressources/guides/audit-geo-pme",
      "index": 13,
      "label": "Que demander à un audit GEO, et que refuser ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/automatisation-factures-fournisseurs-pme.json",
      "slug": "automatisation-factures-fournisseurs-pme",
      "route": "/ressources/guides/automatisation-factures-fournisseurs-pme",
      "index": 13,
      "label": "Logiciel du marché ou agent sur mesure : lequel choisir ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cahier-des-charges-site-internet.json",
      "slug": "cahier-des-charges-site-internet",
      "route": "/ressources/guides/cahier-des-charges-site-internet",
      "index": 11,
      "label": "Que figer dans le cahier des charges, et que laisser ouvert ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/chatbot-transparence-article-50.json",
      "slug": "chatbot-transparence-article-50",
      "route": "/ressources/guides/chatbot-transparence-article-50",
      "index": 8,
      "label": "Ce qui tient, ce qui ne tient pas",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/chatgpt-dots.json",
      "slug": "chatgpt-dots",
      "route": "/ressources/guides/chatgpt-dots",
      "index": 10,
      "label": "Cas d'usage en PME : à confier à un dot, ou pas",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-api.json",
      "slug": "claude-api",
      "route": "/ressources/guides/claude-api",
      "index": 10,
      "label": "Appeler l'API soi-même, ou passer par un intégrateur ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-code-mods.json",
      "slug": "claude-code-mods",
      "route": "/ressources/guides/claude-code-mods",
      "index": 9,
      "label": "Quand écrire un mod, et quand s'en passer",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-cowork.json",
      "slug": "claude-cowork",
      "route": "/ressources/guides/claude-cowork",
      "index": 11,
      "label": "Quelles tâches confier à Claude en PME, et lesquelles garder",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-design.json",
      "slug": "claude-design",
      "route": "/ressources/guides/claude-design",
      "index": 12,
      "label": "Claude Design suffit, ou il faut un professionnel ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-desktop.json",
      "slug": "claude-desktop",
      "route": "/ressources/guides/claude-desktop",
      "index": 8,
      "label": "Installer l'application, ou rester sur le navigateur",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-duet.json",
      "slug": "claude-duet",
      "route": "/ressources/guides/claude-duet",
      "index": 10,
      "label": "Cas d'usage en PME : à confier à un agent proactif, ou pas",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-en-panne.json",
      "slug": "claude-en-panne",
      "route": "/ressources/guides/claude-en-panne",
      "index": 6,
      "label": "Faut-il un plan de continuité pour Claude ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-for-small-business.json",
      "slug": "claude-for-small-business",
      "route": "/ressources/guides/claude-for-small-business",
      "index": 13,
      "label": "Quand le plugin suffit, quand faire développer des connecteurs",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-gratuit.json",
      "slug": "claude-gratuit",
      "route": "/ressources/guides/claude-gratuit",
      "index": 7,
      "label": "Quand rester sur Free, et quand passer à Team ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/claude-in-chrome-entreprise.json",
      "slug": "claude-in-chrome-entreprise",
      "route": "/ressources/guides/claude-in-chrome-entreprise",
      "index": 10,
      "label": "Que confier à Claude in Chrome, et que garder hors du navigateur ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-plugins-entreprise.json",
      "slug": "claude-plugins-entreprise",
      "route": "/ressources/guides/claude-plugins-entreprise",
      "index": 11,
      "label": "Quand prendre un plugin officiel, quand en faire construire un",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-rgpd-pme.json",
      "slug": "claude-rgpd-pme",
      "route": "/ressources/guides/claude-rgpd-pme",
      "index": 13,
      "label": "Quand avancer seul, quand faire intervenir un DPO ou Waimia",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/claude-tpe.json",
      "slug": "claude-tpe",
      "route": "/ressources/guides/claude-tpe",
      "index": 7,
      "label": "Qu'est-ce qu'une TPE confie à Claude, et qu'est-ce qu'elle garde ?",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/cout-integration-claude-pme.json",
      "slug": "cout-integration-claude-pme",
      "route": "/ressources/guides/cout-integration-claude-pme",
      "index": 13,
      "label": "Quand le faire soi-même, quand payer un accompagnement",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/devis-automatise.json",
      "slug": "devis-automatise",
      "route": "/ressources/guides/devis-automatise",
      "index": 9,
      "label": "Quand automatiser vos devis, et quand s'abstenir",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/financement-formation-ia-opco.json",
      "slug": "financement-formation-ia-opco",
      "route": "/ressources/guides/financement-formation-ia-opco",
      "index": 9,
      "label": "Quand compter sur un financement, quand ne pas le faire",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/gemini.json",
      "slug": "gemini",
      "route": "/ressources/guides/gemini",
      "index": 11,
      "label": "Gemini pour votre entreprise : le bon choix, ou pas",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/grok.json",
      "slug": "grok",
      "route": "/ressources/guides/grok",
      "index": 14,
      "label": "Pour une entreprise : quand choisir Grok",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/hermes-agent.json",
      "slug": "hermes-agent",
      "route": "/ressources/guides/hermes-agent",
      "index": 13,
      "label": "Hermes en PME : à confier, à ne pas confier",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ia-image-entreprise.json",
      "slug": "ia-image-entreprise",
      "route": "/ressources/guides/ia-image-entreprise",
      "index": 10,
      "label": "L'IA image pour votre entreprise : le bon choix, ou pas",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/ia-video-entreprise.json",
      "slug": "ia-video-entreprise",
      "route": "/ressources/guides/ia-video-entreprise",
      "index": 9,
      "label": "La vidéo IA pour votre entreprise : le bon choix, ou pas",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/installer-n8n.json",
      "slug": "installer-n8n",
      "route": "/ressources/guides/installer-n8n",
      "index": 13,
      "label": "Installer n8n soi-même ou prendre n8n Cloud",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/llm-rag-dirigeant.json",
      "slug": "llm-rag-dirigeant",
      "route": "/ressources/guides/llm-rag-dirigeant",
      "index": 7,
      "label": "Quand un RAG vaut le coût, et quand non",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/mcp-claude.json",
      "slug": "mcp-claude",
      "route": "/ressources/guides/mcp-claude",
      "index": 7,
      "label": "Quand faire développer un serveur MCP, et quand s'en passer",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mesurer-visibilite-ia-chatgpt.json",
      "slug": "mesurer-visibilite-ia-chatgpt",
      "route": "/ressources/guides/mesurer-visibilite-ia-chatgpt",
      "index": 10,
      "label": "Que peut-on conclure du relevé, et que faut-il s'interdire ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/mode-agent-chatgpt-agents-claude.json",
      "slug": "mode-agent-chatgpt-agents-claude",
      "route": "/ressources/guides/mode-agent-chatgpt-agents-claude",
      "index": 10,
      "label": "Que confier à un agent qui clique, et que lui refuser ?",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-auto-heberge-rgpd.json",
      "slug": "n8n-auto-heberge-rgpd",
      "route": "/ressources/guides/n8n-auto-heberge-rgpd",
      "index": 7,
      "label": "Quand l'auto-hébergement vaut la peine",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/n8n-prix.json",
      "slug": "n8n-prix",
      "route": "/ressources/guides/n8n-prix",
      "index": 12,
      "label": "Quand n8n vaut son prix, et quand il ne le vaut pas",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/nod-n8n.json",
      "slug": "nod-n8n",
      "route": "/ressources/guides/nod-n8n",
      "index": 8,
      "label": "Ce que je confierais à Nod dans une PME, et ce que je garderais",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/openclaw.json",
      "slug": "openclaw",
      "route": "/ressources/guides/openclaw",
      "index": 11,
      "label": "OpenClaw en PME : à confier, à ne pas confier",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-logiciel-metier.json",
      "slug": "refonte-logiciel-metier",
      "route": "/ressources/guides/refonte-logiciel-metier",
      "index": 10,
      "label": "Quand nous confier la refonte, et quand acheter ou attendre",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/refonte-site-internet.json",
      "slug": "refonte-site-internet",
      "route": "/ressources/guides/refonte-site-internet",
      "index": 4,
      "label": "Signes qu'il faut refondre votre site, et cas où s'abstenir",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/rgpd-agents-ia-checklist.json",
      "slug": "rgpd-agents-ia-checklist",
      "route": "/ressources/guides/rgpd-agents-ia-checklist",
      "index": 8,
      "label": "Avancer seul, ou faire appel à un DPO ou à un juriste",
      "background": "paper-2"
    },
    {
      "collection": "guides",
      "file": "guides/rpa-ou-agent-ia.json",
      "slug": "rpa-ou-agent-ia",
      "route": "/ressources/guides/rpa-ou-agent-ia",
      "index": 8,
      "label": "Quand le RPA se justifie, et quand non",
      "background": "paper"
    },
    {
      "collection": "guides",
      "file": "guides/taches-a-automatiser-pme.json",
      "slug": "taches-a-automatiser-pme",
      "route": "/ressources/guides/taches-a-automatiser-pme",
      "index": 9,
      "label": "Ce qu'on automatise d'abord, ce qu'on n'automatise pas",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/base-de-connaissance-ia.json",
      "slug": "base-de-connaissance-ia",
      "route": "/services/base-de-connaissance-ia",
      "index": 4,
      "label": "Quand ça vaut le coût, et quand non",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-chatgpt-openai.json",
      "slug": "integration-chatgpt-openai",
      "route": "/services/integration-chatgpt-openai",
      "index": 5,
      "label": "Quand passer par ChatGPT et OpenAI, quand préférer Claude",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/integration-claude.json",
      "slug": "integration-claude",
      "route": "/services/integration-claude",
      "index": 10,
      "label": "Quand déployer Claude vous-même, et quand nous appeler",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/integration-claude/integration-mistral-ai.json",
      "slug": "integration-mistral-ai",
      "route": "/services/integration-mistral-ai",
      "index": 5,
      "label": "Quand choisir Mistral AI, quand rester sur Claude",
      "background": "paper-2"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/lovable.json",
      "slug": "lovable",
      "route": "/services/lovable",
      "index": 4,
      "label": "Lovable, ou autre chose",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/shopify.json",
      "slug": "shopify",
      "route": "/services/shopify",
      "index": 4,
      "label": "Shopify, ou une autre plateforme",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/sur-mesure.json",
      "slug": "sur-mesure-headless",
      "route": "/services/sur-mesure-headless",
      "index": 4,
      "label": "Sur mesure, ou une autre plateforme",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/webflow.json",
      "slug": "webflow",
      "route": "/services/webflow",
      "index": 4,
      "label": "Webflow, ou une autre plateforme",
      "background": "paper"
    },
    {
      "collection": "services",
      "file": "services/site-web-ia/wordpress.json",
      "slug": "wordpress",
      "route": "/services/wordpress",
      "index": 4,
      "label": "WordPress, ou une autre plateforme",
      "background": "paper"
    }
  ],
  "testimonial-block": [
    {
      "collection": "services",
      "file": "services/applications-internes.json",
      "slug": "applications-internes",
      "route": "/services/applications-internes",
      "index": 8,
      "label": "Une boutique que son fondateur gère lui-même",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/automatisations/automatisation-n8n.json",
      "slug": "automatisation-n8n",
      "route": "/services/automatisation-n8n",
      "index": 7,
      "label": "Un client dont l'abonnement fonctionne",
      "background": "paper-3"
    },
    {
      "collection": "services",
      "file": "services/seo-geo-contenu.json",
      "slug": "seo-geo-contenu",
      "route": "/services/seo-geo-contenu",
      "index": 7,
      "label": "Un artisan que l'on trouve enfin sur Google",
      "background": "paper-3"
    },
    {
      "collection": "formations",
      "file": "formations/claude.json",
      "slug": "claude",
      "route": "src/content/formations/claude.json",
      "index": 8,
      "label": "Une équipe formée pour gérer son site seule",
      "background": "paper-3"
    }
  ],
  "versus-competitors": [
    {
      "collection": "audits",
      "file": "audits/audit-site-web-intelligent.json",
      "slug": "audit-site-web-intelligent",
      "route": "/audit-site-web-intelligent",
      "index": 3,
      "label": "Cet audit de site est fait pour vous si",
      "background": "paper-2"
    }
  ],
  "workflow-table": [
    {
      "collection": "services",
      "file": "services/template-service-ref.json",
      "slug": "template-service-ref",
      "route": "/services/template-service-ref",
      "index": 6,
      "label": "Ce qu'on automatise",
      "background": "paper"
    }
  ]
};

export const INLINE_CONSUMERS: Record<string, string[]> = {
  "architecture-diagram": [
    "src/pages/en/index.astro"
  ],
  "bordered-pullquote": [
    "src/components/templates/AuthorPageTemplate.astro"
  ],
  "case-card-grid": [
    "src/pages/atlas.astro",
    "src/pages/en/atlas.astro",
    "src/pages/en/index.astro",
    "src/pages/en/solutions/index.astro",
    "src/pages/index.astro",
    "src/pages/solutions/index.astro"
  ],
  "case-split": [
    "src/content/solutions/agent-marketing-commercial.mdx",
    "src/content/solutions/content-marketing-ia.mdx",
    "src/content/solutions/contenu-seo-geo-ia.mdx",
    "src/content/solutions/publicite-en-ligne.mdx",
    "src/content/solutions/tunnel-de-vente.mdx"
  ],
  "closing-cta-band": [
    "src/components/templates/AuthorPageTemplate.astro"
  ],
  "coming-soon-pills": [
    "src/pages/secteurs/_index.astro"
  ],
  "cta-band": [
    "src/components/templates/EssayTemplate.astro",
    "src/components/templates/TrustLegalTemplate.astro",
    "src/components/templates/UtilityTemplate.astro"
  ],
  "cta-final": [
    "src/components/templates/ConversionFunnelTemplate.astro",
    "src/components/templates/UtilityTemplate.astro",
    "src/pages/atlas.astro",
    "src/pages/en/atlas.astro"
  ],
  "curriculum-timeline": [
    "src/components/templates/AuthorPageTemplate.astro"
  ],
  "department-cta": [
    "src/content/solutions/agent-marketing-commercial.mdx",
    "src/content/solutions/content-marketing-ia.mdx",
    "src/content/solutions/contenu-seo-geo-ia.mdx",
    "src/content/solutions/publicite-en-ligne.mdx",
    "src/content/solutions/tunnel-de-vente.mdx"
  ],
  "department-stack": [
    "src/content/solutions/agent-marketing-commercial.mdx",
    "src/content/solutions/content-marketing-ia.mdx",
    "src/content/solutions/contenu-seo-geo-ia.mdx",
    "src/content/solutions/publicite-en-ligne.mdx",
    "src/content/solutions/tunnel-de-vente.mdx"
  ],
  "diagnostic-stages": [
    "src/pages/index.astro"
  ],
  "editorial-case-grid": [
    "src/pages/manifesto.astro"
  ],
  "editorial-preview": [
    "src/pages/atlas.astro",
    "src/pages/en/atlas.astro",
    "src/pages/en/index.astro"
  ],
  "editorial-prose": [
    "secteurs/[...slug]"
  ],
  "editorial-split-grid": [
    "src/pages/en/ressources/index.astro",
    "src/pages/ressources/index.astro"
  ],
  "eeat-panel": [
    "src/pages/index.astro"
  ],
  "engagement-ledger": [
    "src/pages/tarifs.astro"
  ],
  "faq-accordion": [
    "src/pages/en/index.astro",
    "src/pages/index.astro"
  ],
  "feature-grid": [
    "src/pages/en/index.astro"
  ],
  "hero-atlas": [
    "src/pages/atlas.astro",
    "src/pages/en/atlas.astro"
  ],
  "hero-author": [
    "src/components/templates/AuthorPageTemplate.astro"
  ],
  "hero-case-study": [
    "src/pages/cas-clients/[...slug].astro"
  ],
  "hero-conversion-funnel": [
    "src/components/templates/ConversionFunnelTemplate.astro"
  ],
  "hero-course": [
    "src/components/templates/CourseDetailTemplate.astro"
  ],
  "hero-essay": [
    "src/components/templates/EssayTemplate.astro"
  ],
  "hero-hub-listing": [
    "src/components/templates/UtilityTemplate.astro"
  ],
  "hero-hub-stats": [
    "src/pages/_expertise-claude.astro",
    "src/pages/agence/index.astro"
  ],
  "hero-lead-magnet": [
    "src/components/templates/LeadMagnetTemplate.astro"
  ],
  "hero-manifesto": [
    "src/pages/manifesto.astro"
  ],
  "hero-tech-layer": [
    "src/components/templates/TechnologiesDetailTemplate.astro"
  ],
  "hero-utility-masthead": [
    "src/components/templates/UtilityTemplate.astro"
  ],
  "keyword-strip": [
    "src/components/templates/AuthorPageTemplate.astro"
  ],
  "lead-capture-band": [
    "src/components/templates/LeadMagnetLanding.astro",
    "src/components/ui/organisms/conversion/MaturityDiagnostic.astro",
    "src/pages/ressources/outils/[...slug].astro",
    "src/pages/ressources/outils/charte-ia-entreprise.astro",
    "src/pages/ressources/outils/checklist-90-jours-claude.astro",
    "src/pages/ressources/outils/grille-taches-a-automatiser.astro"
  ],
  "market-cases": [
    "src/pages/cas-usages/index.astro"
  ],
  "maturity-pyramid": [
    "src/pages/en/index.astro"
  ],
  "method-diagram-list": [
    "src/components/templates/AuthorPageTemplate.astro"
  ],
  "method-timeline": [
    "src/pages/cas-clients/[...slug].astro"
  ],
  "numbered-layer-list": [
    "src/pages/technologies.astro"
  ],
  "offer-rail": [
    "src/pages/index.astro"
  ],
  "offer-tier-grid": [
    "src/pages/services/index.astro"
  ],
  "pain-points": [
    "src/content/solutions/agent-marketing-commercial.mdx",
    "src/content/solutions/content-marketing-ia.mdx",
    "src/content/solutions/contenu-seo-geo-ia.mdx",
    "src/content/solutions/publicite-en-ligne.mdx",
    "src/content/solutions/tunnel-de-vente.mdx"
  ],
  "persona-attributes-grid": [
    "src/pages/ressources/personas/[slug].astro"
  ],
  "pricing-tabs-showcase": [
    "src/pages/tarifs/marketing-digital.astro"
  ],
  "proof-bar": [
    "src/pages/en/index.astro"
  ],
  "prose-aside": [
    "src/components/templates/AuthorPageTemplate.astro"
  ],
  "publications-panel": [
    "src/components/templates/AuthorPageTemplate.astro"
  ],
  "roi-band": [
    "src/content/solutions/agent-marketing-commercial.mdx",
    "src/content/solutions/content-marketing-ia.mdx",
    "src/content/solutions/contenu-seo-geo-ia.mdx",
    "src/content/solutions/publicite-en-ligne.mdx",
    "src/content/solutions/tunnel-de-vente.mdx"
  ],
  "sector-card-grid": [
    "src/pages/secteurs/_index.astro"
  ],
  "services-grid": [
    "src/pages/en/index.astro"
  ],
  "signed-writing-list": [
    "src/components/templates/AuthorPageTemplate.astro"
  ],
  "site-showcase": [
    "src/pages/cas-clients/[...slug].astro"
  ],
  "sticky-scroll-storytelling": [
    "src/pages/index.astro"
  ],
  "team-card-grid": [
    "src/pages/equipe/index.astro"
  ],
  "tech-capabilities-specs": [
    "src/pages/_expertise-claude.astro"
  ],
  "tech-integration-flow": [
    "src/pages/_expertise-claude.astro"
  ],
  "tech-models-table": [
    "src/pages/_expertise-claude.astro"
  ],
  "tech-positioning-split": [
    "src/pages/_expertise-claude.astro"
  ],
  "use-case-index": [
    "src/pages/en/index.astro"
  ],
  "workflow-table": [
    "src/content/solutions/agent-marketing-commercial.mdx",
    "src/content/solutions/content-marketing-ia.mdx",
    "src/content/solutions/contenu-seo-geo-ia.mdx",
    "src/content/solutions/publicite-en-ligne.mdx",
    "src/content/solutions/tunnel-de-vente.mdx"
  ]
};

/** Instances réelles d'un type ([] si jamais posé en page composable). */
export function getInstances(type: string): SectionInstance[] {
  return SECTION_INSTANCES[type] ?? [];
}

/** Consommateurs inline hand-authored d'un type ([] si aucun). */
export function getInlineConsumers(type: string): string[] {
  return INLINE_CONSUMERS[type] ?? [];
}
