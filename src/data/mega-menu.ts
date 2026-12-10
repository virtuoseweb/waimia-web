// FORK : nav spécifique Waimia (labels, routes, panneaux détail), à réécrire
// pour un fork (cf FORK.md § Limites connues).
//
// Waimia · menu principal à six entrées (7 décembre 2026), desktop et mobile.

import type { Lang } from '../lib/i18n';
import { AUDIT_PROMISE, AUDIT_BOOKING_LABEL } from './conversion';
import {
  AUDIT_BOOKING_HREF,
  type FeaturedCard as LegacyFeaturedCard,
} from './sitemap';

export type BiText = Record<Lang, string>;

export interface MegaMenuLink {
  label: BiText;
  href: string;
  description?: BiText;
  /**
   * Pill discret aligné à droite de la ligne d'item (« Offre phare ») pour
   * relever les offres phares du listing (correction Simon 2026-06). Rendu
   * dans le mega panel desktop ET le sheet mobile.
   */
  badge?: BiText;
  featured?: boolean;
  /**
   * Lien « à venir » : la page cible n'existe pas encore (architecture v7 exposée
   * avant construction, strategy/11 §8). Rendu NON-cliquable (span, pas <a>) pour
   * 0 lien mort / 0 lien crawlable vers 404. Affiché grisé + badge « À venir ».
   */
  soon?: boolean;
  /**
   * Panneau « le module en détail » (col 3, refonte V8.3 2026-07-16 : pages
   * ENFANT curées). Sur un lien MODULE (col 2), déclare ses enfants VISUELS
   * (sans l'être structurellement) : déclinaisons de service réelles, cas client
   * ou cas d'usage PROPRES au module, diagnostic/audit/outil/comparatif
   * directement lié. Groupés en blocs titrés d'un intertitre court. Rendu dans
   * la col 3, conditionnel au module survolé/focus (jumelle du panneau modules).
   * 1 à 6 liens par module (parfois peu si peu de pertinence), TOUS des routes
   * réelles indexables. Bannis : liens génériques dupliqués sur ≥ 3 modules
   * (ex. /tarifs partout), renvois vers un module déjà présent en col 2 du même
   * système, cas qui n'illustre pas le module.
   */
  detail?: MegaMenuDetailBlock[];
}

/**
 * Bloc titré du panneau « le module en détail » (col 3) : un intertitre court
 * (mono/muted, ex. « Déclinaisons », « Aller plus loin ») suivi de ses liens.
 */
export interface MegaMenuDetailBlock {
  label: BiText;
  links: MegaMenuLink[];
}

/**
 * Niveau de regroupement « catégorie » au-dessus des liens flèches (directive
 * Simon 2026-07-13 : « le système est la catégorie, à l'intérieur les flèches »).
 * Une catégorie = un « système » : soit CLIQUABLE (`href` → hub du système),
 * soit « à venir » (`soon` : rendue muted, non-cliquable, badge). Ses `links`
 * sont les liens flèches enfants (facultatif : une catégorie « à venir » n'en a
 * pas). Rendu dans le mega panel desktop ET le sheet mobile.
 */
export interface MegaMenuCategory {
  label: BiText;
  href?: string;
  /** Libellé du lien vers `href` en pied de panneau (défaut : « Voir le système → »). */
  hubLabel?: BiText;
  /**
   * Clé stable de switch (sélecteur desktop ↔ panneau dynamique, sous-accordéon
   * mobile). Obligatoire sur un système SÉLECTIONNABLE (avec `links`) ; inutile
   * sur un système « à venir » (non-sélectionnable). Ex. `marketing`, `ia`.
   */
  key?: string;
  /**
   * Description courte rendue dans l'en-tête du panneau dynamique (desktop) sous
   * le nom du système actif. Facultative.
   */
  description?: BiText;
  badge?: BiText;
  /**
   * Catégorie « à venir » : le système existe dans l'architecture mais pas
   * encore de page. Rendu NON-cliquable (span, pas <a>), discret (muted) —
   * même idiome que les liens `soon`. 0 lien mort / 0 crawl vers 404.
   */
  soon?: boolean;
  links?: MegaMenuLink[];
  /**
   * Bloc « featured » (col 4) du système (refonte V8.3 2026-07-16 : la col 4 est
   * STATIQUE PAR SYSTÈME, plus par module). Fixe tant qu'on reste sur ce système ;
   * bascule uniquement quand on change de système (survol col 1). Renvoie à la
   * colonne parent : hub du système, ou module clé qui le résume. Réutilise le
   * type `MegaMenuFeatured`.
   */
  featured?: MegaMenuFeatured;
  /**
   * Sous-groupes titrés de modules (directive Simon 2026-07-13). Alternative aux
   * `links` plats : le panneau rend un petit intertitre (kicker mono/muted) par
   * groupe suivi de ses liens. Ex. Systèmes opérationnels et IA → Automatiser / Développer.
   * En mobile, l'intertitre reste un simple libellé dans le dropdown (pas un 3e
   * niveau de toggle). Une catégorie utilise SOIT `links` SOIT `groups`.
   */
  groups?: MegaMenuGroup[];
}

/** Sous-groupe titré de modules dans le panneau dynamique (Inbound/Outbound…). */
export interface MegaMenuGroup {
  label: BiText;
  links: MegaMenuLink[];
}

/**
 * Carte illustrée sous les liens d'une colonne (2026-10-11) : illustration 7:3
 * (1456×624, `public/images/illustrations/ds/<slug>-paper.webp`), titre, une ligne
 * et un lien. Un seul `<a>` porte toute la carte. Rendue dans les colonnes
 * classiques (`links`) du mega panel desktop ET du sheet mobile.
 */
export interface MegaMenuCard {
  title: BiText;
  body: BiText;
  cta: BiText;
  href: string;
  /** Chemin public/ de l'illustration, ratio 7:3 (1456×624). */
  image: string;
}

export interface MegaMenuColumn {
  title: BiText;
  kicker?: BiText;
  /**
   * Hiérarchie « par besoin » (refonte mega menu 2026-06, maquette Simon) :
   * `goal` = le but en mono caps accent sous le titre (« Trouver des clients »),
   * `quote` = citation prospect en italique serif avec barre accent.
   * Une colonne qui porte `goal` ou `quote` est rendue en mode hiérarchique
   * (titre serif grand + listing flèches/hairlines, descriptions non rendues).
   * Pas de badge au niveau colonne (retiré, correction Simon 2026-06 : il
   * désalignait les 3 titres) ; les offres phares = `badge` sur le LIEN.
   */
  goal?: BiText;
  quote?: BiText;
  /**
   * Carte illustrée sous les liens de la colonne (cf `MegaMenuCard`).
   */
  card?: MegaMenuCard;
  /**
   * Colonne « sélecteur de systèmes » (directive Simon 2026-07-13). Liste les
   * systèmes (catégories) : survol/clic/focus d'un système → le panneau jumeau
   * (`systemsPanel`) de la même section affiche ses modules. Le premier système
   * SÉLECTIONNABLE (avec `links`) est actif par défaut. Systèmes « à venir »
   * (`soon`) = muted, non-sélectionnables. Rendu desktop (sélecteur) ET mobile
   * (sous-accordéon). Remplace l'ancien `categories` statique.
   */
  systems?: MegaMenuCategory[];
  /**
   * Colonne « panneau dynamique » jumelle du sélecteur : rend TOUS les groupes
   * de modules côté serveur (indexable SEO/LLM), un seul visible à la fois
   * (switch en visibilité CSS piloté par `data-*`, aucun fetch/innerHTML). Lit
   * les systèmes de la colonne sœur `systems` de la même section.
   */
  systemsPanel?: boolean;
  /**
   * Colonne « le module en détail » jumelle du panneau modules (refonte V8.2
   * 2026-07-14 : granularité MODULE). Comme `systemsPanel`, elle rend côté serveur
   * le panneau `detail` de CHAQUE module (tous systèmes confondus), un seul visible
   * à la fois, basculé par le survol/focus d'un MODULE (col 2), avec un léger délai
   * d'intention. Défaut = 1er module du système par défaut. En-tête (kicker/titre)
   * commun. Sur mobile, chaque module devient un toggle qui déplie son détail.
   */
  moduleDetail?: boolean;
  links: MegaMenuLink[];
  footer?: MegaMenuLink;
  tint?: string;
}

export interface MegaMenuFeatured {
  kicker: BiText;
  label: BiText;
  body: BiText;
  cta: BiText;
  href: string;
  /**
   * Visuel optionnel du bloc featured (chemin public/). Sans `image`, le
   * cadre `.img` reste rendu tel quel (parité DOM avec les panels existants).
   */
  image?: string;
  /**
   * Dimensions réelles `[largeur, hauteur]` de `image` (attributs width/height, CLS) ;
   * défaut 1536×1024 (visuels `besoins/`). Illustrations DS `ds/` : 1456×624.
   */
  imageSize?: [number, number];
}

export interface MegaMenuSection {
  parent: string;
  label: BiText;
  parentHref?: string;
  /**
   * Préfixes d'URL additionnels qui marquent cette section comme active
   * (aria-current). Refonte v7 : le hub /offres et l'arbo 3-piliers
   * (/acquerir, /piloter, /operer) sont supprimés ; Solutions = /services.
   */
  matchPrefixes?: string[];
  lead?: BiText;
  columns: MegaMenuColumn[];
  featured?: MegaMenuFeatured;
  /**
   * Bande « Résoudre un problème » horizontale en bas du mega panel (refonte V8.2
   * 2026-07-14) : un intitulé court + des liens inline vers la taxonomie « par
   * résultat » (cas-usages). Remplace l'ancienne colonne problèmes. Rendu dans la
   * zone footer du panel (au-dessus de la lede + hub). Compact, une ligne (wrap ok).
   */
  problemBand?: {
    label: BiText;
    links: MegaMenuLink[];
  };
}

function mapLegacyFeatured(featured: LegacyFeaturedCard, image?: string): MegaMenuFeatured {
  return {
    kicker: featured.kicker,
    label: featured.label,
    body: featured.body,
    cta: featured.cta,
    href: featured.href,
    ...(image ? { image } : {}),
  };
}

// Prise de rendez-vous : AUDIT_BOOKING_HREF (source unique : sitemap.ts). `/audit-ia-pme`
// PRÉSENTE l'audit (liens « Audit IA PME ») ; les « Réserver un audit » mènent au contact.

// ─── Menu à six entrées (décision Simon du 7 décembre 2026, Q3) : les six offres sont les
// entrées. Pas de hub /offres ni de septième entrée (D14). Chaque panneau reprend les liens,
// libellés et blocs « featured » de l'ancien menu Solutions ; les sections sorties du premier
// niveau (Cas d'usage, Ressources, Le studio, marketing digital) restent liées depuis le pied
// de page (FOOTER_LEAN, sitemap.ts) et leurs hubs. Un lien vers la page parente n'est pas
// répété en colonne : le pied du panneau porte déjà « Tout voir : <entrée> ».

const AGENTS_IA: MegaMenuSection = {
  parent: 'agents-ia',
  label: { fr: 'Agents IA', en: 'AI agents' },
  parentHref: '/services/agents-ia',
  matchPrefixes: [
    '/services/agent-support-client',
    '/services/base-de-connaissance-ia',
    '/services/agent-qualification-leads',
    '/services/agent-traitement-documents',
    '/services/agent-vocal-ia',
    '/services/agents-ia-open-source',
    '/services/integration-hermes-agent',
    '/services/integration-openclaw',
  ],
  lead: {
    fr: 'Des agents branchés à vos outils, qui exécutent sous supervision.',
    en: 'Agents connected to your tools, executing under supervision.',
  },
  columns: [
    {
      kicker: { fr: 'DÉCLINAISONS', en: 'EDITIONS' },
      title: { fr: 'Déclinaisons', en: 'Editions' },
      links: [
        { label: { fr: 'Agent support client', en: 'Customer support agent' }, href: '/services/agent-support-client' },
        { label: { fr: 'Base de connaissance IA', en: 'AI knowledge base' }, href: '/services/base-de-connaissance-ia' },
        { label: { fr: 'Agent de qualification de leads', en: 'Lead qualification agent' }, href: '/services/agent-qualification-leads' },
        { label: { fr: 'Agent de traitement de documents', en: 'Document processing agent' }, href: '/services/agent-traitement-documents' },
        { label: { fr: 'Agent vocal IA', en: 'AI voice agent' }, href: '/services/agent-vocal-ia' },
      ],
    },
    {
      kicker: { fr: 'AGENTS IA OPEN SOURCE', en: 'OPEN SOURCE AI AGENTS' },
      title: { fr: 'Agents IA open source', en: 'Open source AI agents' },
      links: [
        { label: { fr: 'Agents IA open source', en: 'Open source AI agents' }, href: '/services/agents-ia-open-source' },
        { label: { fr: 'Intégration Hermes Agent', en: 'Hermes Agent integration' }, href: '/services/integration-hermes-agent' },
        { label: { fr: 'Intégration OpenClaw', en: 'OpenClaw integration' }, href: '/services/integration-openclaw' },
      ],
    },
  ],
  featured: {
    kicker: { fr: 'PREMIÈRE ÉTAPE', en: 'FIRST STEP' },
    label: { fr: 'Audit IA gratuit', en: 'Free AI audit' },
    body: {
      fr: AUDIT_PROMISE.general.short.fr,
      en: AUDIT_PROMISE.general.short.en,
    },
    cta: { fr: 'En savoir plus sur l\'audit →', en: 'More about the audit →' },
    href: '/audit-ia-pme',
    image: '/images/besoins/besoin-operer.webp',
  },
};

const AUTOMATISATION: MegaMenuSection = {
  parent: 'automatisation',
  label: { fr: 'Automatisation', en: 'Automation' },
  parentHref: '/services/automatisations',
  matchPrefixes: [
    '/services/systemes-operationnels-ia',
    '/services/automatisation-n8n',
    '/services/automatisation-make',
    '/services/implementation-ia-pme',
    '/services/ia-marketing',
    '/services/systeme-commercial',
    '/services/prospection-automatisee',
    '/services/prospection-linkedin',
    '/services/social-selling-ia',
    '/services/automatisation-reseaux-sociaux',
    '/services/cold-email-b2b',
    '/services/crm-scoring-routing',
    '/cas-usages',
  ],
  lead: {
    fr: 'Supprimer la ressaisie, faire exécuter les tâches répétitives, brancher l\'IA à vos outils.',
    en: 'Remove re-keying, have repetitive tasks executed, connect AI to your tools.',
  },
  columns: [
    {
      kicker: { fr: 'AUTOMATISATION DES PROCESSUS', en: 'PROCESS AUTOMATION' },
      title: { fr: 'Automatisation des processus', en: 'Process automation' },
      links: [
        { label: { fr: 'Automatisation IA pour PME', en: 'AI automation for SMEs' }, href: '/services/systemes-operationnels-ia' },
        { label: { fr: 'Agence n8n', en: 'n8n agency' }, href: '/services/automatisation-n8n' },
        { label: { fr: 'Agence Make', en: 'Make agency' }, href: '/services/automatisation-make' },
        { label: { fr: 'Implémentation IA en PME', en: 'AI implementation for SMEs' }, href: '/services/implementation-ia-pme' },
      ],
    },
    {
      kicker: { fr: 'OUTILS COMMERCIAUX', en: 'SALES TOOLING' },
      title: { fr: 'Outils commerciaux', en: 'Sales tooling' },
      links: [
        { label: { fr: 'Outils commerciaux', en: 'Sales tooling' }, href: '/services/systeme-commercial' },
        { label: { fr: 'Prospection automatisée, vue d\'ensemble', en: 'Automated prospecting, overview' }, href: '/services/prospection-automatisee' },
        { label: { fr: 'Prospection LinkedIn', en: 'LinkedIn prospecting' }, href: '/services/prospection-linkedin' },
        { label: { fr: 'Social selling avec l\'IA', en: 'Social selling with AI' }, href: '/services/social-selling-ia' },
        { label: { fr: 'Réseaux sociaux', en: 'Social media' }, href: '/services/automatisation-reseaux-sociaux' },
        { label: { fr: 'Cold email B2B', en: 'B2B cold email' }, href: '/services/cold-email-b2b' },
        { label: { fr: 'CRM, scoring et routing', en: 'CRM, scoring and routing' }, href: '/services/crm-scoring-routing' },
        { label: { fr: 'IA marketing', en: 'AI marketing' }, href: '/services/ia-marketing' },
      ],
    },
  ],
  featured: {
    kicker: { fr: 'VOTRE CAS', en: 'YOUR CASE' },
    label: { fr: 'Votre problème n\'est pas dans la liste ?', en: 'Your problem is not listed?' },
    body: {
      fr: AUDIT_PROMISE.general.short.fr,
      en: AUDIT_PROMISE.general.short.en,
    },
    cta: { fr: `${AUDIT_BOOKING_LABEL.fr} →`, en: `${AUDIT_BOOKING_LABEL.en} →` },
    href: AUDIT_BOOKING_HREF,
    image: '/images/editorial/image-style-12.webp',
    imageSize: [1456, 624],
  },
  // Cas d'usage (ancienne entrée de premier niveau) : par problème puis par fonction, comme
  // sur le hub /cas-usages, lui-même lié depuis le pied de page.
  problemBand: {
    label: { fr: 'Cas d\'usage', en: 'Use cases' },
    links: [
      { label: { fr: "Automatiser l'administratif", en: 'Automate admin work' }, href: '/cas-usages/standardiser-processus' },
      { label: { fr: 'Centraliser données et reporting', en: 'Centralise data and reporting' }, href: '/cas-usages/centraliser-donnees' },
      { label: { fr: 'Automatiser le suivi commercial', en: 'Automate sales follow-up' }, href: '/cas-usages/generer-plus-de-leads' },
      { label: { fr: 'Service client et SAV', en: 'Customer service and after-sales' }, href: '/cas-usages/support-sav' },
      { label: { fr: 'Finance et comptabilité', en: 'Finance and accounting' }, href: '/cas-usages/finance-comptabilite' },
      { label: { fr: 'Ressources humaines', en: 'Human resources' }, href: '/cas-usages/rh' },
    ],
  },
};

const CLAUDE: MegaMenuSection = {
  parent: 'claude',
  label: { fr: 'Claude', en: 'Claude' },
  parentHref: '/services/integration-claude',
  matchPrefixes: [
    '/services/integration-mistral-ai',
    '/services/integration-chatgpt-openai',
    '/services/consultant-ia-claude',
    '/services/licences-claude-team-enterprise',
  ],
  lead: {
    fr: 'Claude en premier choix, ChatGPT, Gemini ou Mistral quand ils conviennent mieux, branchés à vos outils métier.',
    en: 'Claude as the first choice, ChatGPT, Gemini or Mistral when they fit better, connected to your business tools.',
  },
  columns: [
    {
      kicker: { fr: 'CLAUDE', en: 'CLAUDE' },
      title: { fr: 'Claude en entreprise', en: 'Claude at work' },
      links: [
        { label: { fr: 'Intégration Claude', en: 'Claude integration' }, href: '/services/integration-claude', description: { fr: 'Brancher Claude à vos outils et données', en: 'Connect Claude to your tools and data' } },
        { label: { fr: 'Consultant IA Claude', en: 'Claude AI consultant' }, href: '/services/consultant-ia-claude', description: { fr: 'Cadrer les usages, former, mesurer', en: 'Scope the uses, train, measure' } },
        { label: { fr: 'Licences Claude Team et Enterprise', en: 'Claude Team and Enterprise licences' }, href: '/services/licences-claude-team-enterprise', description: { fr: 'Choisir l\'offre, déployer les comptes', en: 'Pick the plan, roll out the accounts' } },
        { label: { fr: 'Opus, Sonnet ou Haiku : quel modèle', en: 'Opus, Sonnet or Haiku: which model' }, href: '/ressources/guides/quel-modele-claude-choisir', description: { fr: 'Le bon modèle selon la tâche et le coût', en: 'The right model for the task and the cost' } },
        { label: { fr: 'Guide : déployer Claude en PME', en: 'Guide: deploying Claude in an SME' }, href: '/ressources/guides/claude-pme', description: { fr: 'Coût, règles et plan sur 90 jours', en: 'Cost, rules and a 90-day plan' } },
        { label: { fr: 'Formation Claude', en: 'Claude training' }, href: '/formations/claude', description: { fr: '10 h ou 20 h, en équipe, sur vos cas', en: '10 or 20 hours, as a team, on your cases' } },
        { label: { fr: 'Formation Claude Code', en: 'Claude Code training' }, href: '/formations/claude-code', description: { fr: 'Pour les équipes qui développent', en: 'For teams that write code' } },
      ],
    },
    {
      kicker: { fr: 'MODÈLES À DÉCOUVRIR', en: 'MODELS TO EXPLORE' },
      title: { fr: 'Les autres modèles', en: 'Other models' },
      links: [
        { label: { fr: 'Intégration ChatGPT et OpenAI', en: 'ChatGPT and OpenAI integration' }, href: '/services/integration-chatgpt-openai', description: { fr: 'GPT branché à vos outils, API ou Business', en: 'GPT wired to your tools, API or Business' } },
        { label: { fr: 'ChatGPT Business : prix et réglages', en: 'ChatGPT Business: pricing and settings' }, href: '/ressources/guides/chatgpt-business', description: { fr: 'Prix par siège, réglages des données', en: 'Per-seat pricing, data settings' } },
        { label: { fr: 'Gemini en entreprise', en: 'Gemini at work' }, href: '/ressources/guides/gemini', description: { fr: 'Dans Google Workspace : usages et limites', en: 'In Google Workspace: uses and limits' } },
        { label: { fr: 'Intégration Mistral AI, angle européen', en: 'Mistral AI integration, European angle' }, href: '/services/integration-mistral-ai', description: { fr: 'L\'alternative française, en API ou en local', en: 'The French alternative, by API or on-premises' } },
        { label: { fr: 'Mistral AI et Le Chat', en: 'Mistral AI and Le Chat' }, href: '/ressources/guides/mistral-ai', description: { fr: 'Le Chat, prix et données', en: 'Le Chat, pricing and data' } },
      ],
    },
    {
      kicker: { fr: 'COMPARER', en: 'COMPARE' },
      title: { fr: 'Pour choisir', en: 'To choose' },
      links: [
        { label: { fr: 'Quelle IA pour une PME ?', en: 'Which AI for an SME?' }, href: '/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme', description: { fr: 'ChatGPT, Claude, Gemini, Perplexity côte à côte', en: 'ChatGPT, Claude, Gemini, Perplexity side by side' } },
        { label: { fr: 'Claude ou ChatGPT', en: 'Claude or ChatGPT' }, href: '/ressources/comparatifs/claude-vs-chatgpt-pme', description: { fr: 'Forces, prix et usages en PME', en: 'Strengths, pricing and SME uses' } },
        { label: { fr: 'Mistral ou Claude', en: 'Mistral or Claude' }, href: '/ressources/comparatifs/mistral-vs-claude-pme', description: { fr: 'Souveraineté, qualité, prix', en: 'Sovereignty, quality, pricing' } },
      ],
    },
  ],
  featured: {
    kicker: { fr: 'MÉTHODE', en: 'METHOD' },
    label: { fr: 'Audit, pilote, mesure, transfert', en: 'Audit, pilot, measure, handover' },
    body: {
      fr: 'Un ingénieur qui travaille avec vos équipes métier, du premier audit au transfert du code et des workflows.',
      en: 'An engineer working with your business teams, from the first audit to the handover of code and workflows.',
    },
    cta: { fr: 'Voir la méthode →', en: 'See the method →' },
    href: '/agence/methode',
    image: '/images/besoins/besoin-operer.webp',
  },
};

const SUR_MESURE: MegaMenuSection = {
  parent: 'sur-mesure',
  label: { fr: 'Sur mesure', en: 'Custom build' },
  parentHref: '/services/applications-internes',
  matchPrefixes: [
    '/services/developpement-sur-mesure',
    '/services/erp-crm-sur-mesure',
    '/services/mvp-saas',
    '/services/portail-client',
    '/services/back-office-sur-mesure',
    '/services/donnees-reporting',
    '/services/centralisation-donnees',
    '/services/site-web-ia',
    '/services/referencement-ia',
    '/services/seo-geo-contenu',
    '/services/publicite-en-ligne',
    '/services/ia-marketing',
  ],
  lead: {
    fr: 'Développer l\'outil ou le site sur mesure que le tableur ou le logiciel du marché ne remplace plus.',
    en: 'Build the custom tool or website that the spreadsheet or off-the-shelf software no longer replaces.',
  },
  columns: [
    {
      kicker: { fr: 'APPLICATIONS MÉTIER', en: 'BUSINESS APPLICATIONS' },
      title: { fr: 'Applications métier', en: 'Business applications' },
      links: [
        { label: { fr: 'Développement sur mesure', en: 'Custom software development' }, href: '/services/developpement-sur-mesure' },
        { label: { fr: 'ERP et CRM sur mesure', en: 'Custom ERP and CRM' }, href: '/services/erp-crm-sur-mesure' },
        { label: { fr: 'MVP SaaS', en: 'SaaS MVP' }, href: '/services/mvp-saas' },
        { label: { fr: 'Portail client', en: 'Client portal' }, href: '/services/portail-client' },
        { label: { fr: 'Back-office sur mesure', en: 'Custom back office' }, href: '/services/back-office-sur-mesure' },
      ],
    },
    {
      kicker: { fr: 'DONNÉES ET REPORTING', en: 'DATA AND REPORTING' },
      title: { fr: 'Données et reporting', en: 'Data and reporting' },
      links: [
        { label: { fr: 'Données et reporting', en: 'Data and reporting' }, href: '/services/donnees-reporting' },
        { label: { fr: 'Centralisation des données', en: 'Data centralisation' }, href: '/services/centralisation-donnees' },
      ],
    },
    {
      kicker: { fr: 'SITE ET VISIBILITÉ', en: 'WEBSITE AND VISIBILITY' },
      title: { fr: 'Site et visibilité', en: 'Website and visibility' },
      links: [
        { label: { fr: 'Création de site internet', en: 'Website creation' }, href: '/services/site-web-ia' },
        { label: { fr: 'Référencement IA : être cité par ChatGPT', en: 'AI search: getting cited by ChatGPT' }, href: '/services/referencement-ia' },
        { label: { fr: 'SEO et contenu', en: 'SEO and content' }, href: '/services/seo-geo-contenu' },
        { label: { fr: 'Publicité en ligne', en: 'Online advertising' }, href: '/services/publicite-en-ligne' },
        { label: { fr: 'IA marketing', en: 'AI marketing' }, href: '/services/ia-marketing' },
      ],
    },
  ],
  featured: {
    kicker: { fr: 'APPLICATION MÉTIER', en: 'BUSINESS APPLICATION' },
    label: { fr: 'Développer ou acheter ?', en: 'Build or buy?' },
    body: {
      fr: 'Avant de développer, on vérifie qu\'un outil du marché ne fait pas déjà le travail. La grille de décision est publique.',
      en: 'Before building, we check that an off-the-shelf tool does not already do the job. The decision grid is public.',
    },
    cta: { fr: 'Lire la grille de décision →', en: 'Read the decision grid →' },
    href: '/blog/applications-internes-build-vs-buy-pme',
    image: '/images/besoins/besoin-piloter.webp',
  },
};

const FORMATIONS: MegaMenuSection = {
  parent: 'formations',
  label: { fr: 'Formations', en: 'Training' },
  parentHref: '/formations',
  lead: {
    fr: 'IA et automatisation, pour que vos équipes reprennent la main.',
    en: 'AI and automation, so your teams take over.',
  },
  columns: [
    {
      kicker: { fr: 'IA ET AGENTS', en: 'AI AND AGENTS' },
      title: { fr: 'IA et agents', en: 'AI and agents' },
      links: [
        { label: { fr: 'Formation Claude', en: 'Claude training' }, href: '/formations/claude' },
        { label: { fr: 'Formation Claude Code', en: 'Claude Code training' }, href: '/formations/claude-code' },
        { label: { fr: 'Formation ChatGPT', en: 'ChatGPT training' }, href: '/formations/chatgpt' },
      ],
    },
    {
      kicker: { fr: 'AUTOMATISATION', en: 'AUTOMATION' },
      title: { fr: 'Automatisation', en: 'Automation' },
      links: [
        { label: { fr: 'Formation automatisation', en: 'Automation training' }, href: '/formations/automatisation' },
        { label: { fr: 'Formation n8n', en: 'n8n training' }, href: '/formations/n8n' },
        { label: { fr: 'Formation Make', en: 'Make training' }, href: '/formations/make' },
      ],
    },
  ],
  featured: {
    kicker: { fr: 'STUDIO SOLO', en: 'SOLO STUDIO' },
    label: { fr: 'Bordeaux · à distance', en: 'Bordeaux · remote' },
    body: {
      fr: 'Un seul interlocuteur, celui qui fait le travail. Missions à Bordeaux, Montpellier, Lyon, Paris et à distance.',
      en: 'A single contact, the one who does the work. Engagements in Bordeaux, Montpellier, Lyon, Paris and remotely.',
    },
    cta: { fr: 'Découvrir le studio →', en: 'Discover the studio →' },
    href: '/agence',
    image: '/images/besoins/besoin-operer.webp',
  },
};

// ─── CAS CLIENTS · ex « Réalisations » (libellé seul : les URL /cas-clients ne changent pas).
// Mêmes deux rubriques que le hub : missions clients et projets du studio. Les /secteurs/*
// (noindex) sortent du menu.
const CAS: MegaMenuSection = {
  parent: 'cas',
  label: { fr: 'Cas clients', en: 'Client cases' },
  parentHref: '/cas-clients',
  matchPrefixes: ['/cas-clients', '/secteurs'],
  lead: {
    fr: 'Des missions clients et des projets internes, documentés. Les chiffres cités viennent des fiches, jamais d\'une moyenne.',
    en: 'Client engagements and internal projects, documented. The figures quoted come from the case pages, never from an average.',
  },
  columns: [
    {
      kicker: { fr: 'MISSIONS CLIENTS', en: 'CLIENT ENGAGEMENTS' },
      title: { fr: 'Missions clients', en: 'Client engagements' },
      links: [
        { label: { fr: 'Amploi', en: 'Amploi' }, href: '/cas-clients/amploi', description: { fr: 'RH · demandes routées automatiquement dans HubSpot.', en: 'HR · requests routed automatically into HubSpot.' } },
        { label: { fr: 'Inbound Value', en: 'Inbound Value' }, href: '/cas-clients/inbound-value', description: { fr: 'Agence · serveur MCP de hub de preuve sociale.', en: 'Agency · MCP server for a social proof hub.' } },
        { label: { fr: 'Les Carnets de Montpellier', en: 'Les Carnets de Montpellier' }, href: '/cas-clients/les-carnets-de-montpellier', description: { fr: 'Média local · abonnements, puis agent IA.', en: 'Local media · subscriptions, then an AI agent.' } },
      ],
    },
    {
      kicker: { fr: 'PROJETS DU STUDIO', en: 'STUDIO PROJECTS' },
      title: { fr: 'Projets du studio', en: 'Studio projects' },
      links: [
        { label: { fr: 'Waimia OS', en: 'Waimia OS' }, href: '/cas-clients/waimia-os', description: { fr: 'OS à agents IA multi-entreprises, en construction.', en: 'Multi-company agentic OS, under construction.' } },
        { label: { fr: 'Prototypes internes', en: 'Internal prototypes' }, href: '/cas-clients/prototypes-internes', description: { fr: 'LegiCheck, agent d\'entretien, quiz.', en: 'LegiCheck, interview agent, quiz.' } },
      ],
    },
  ],
  featured: {
    kicker: { fr: 'CAS VEDETTE', en: 'FEATURED CASE' },
    label: { fr: 'Amploi', en: 'Amploi' },
    body: {
      fr: 'Livré en 6 semaines : capture des demandes et routage automatique dans HubSpot, site structuré pour être cité par les moteurs IA.',
      en: 'Delivered in 6 weeks: lead capture and automatic routing into HubSpot, site structured to be cited by AI engines.',
    },
    cta: { fr: 'Lire le cas Amploi →', en: 'Read the Amploi case →' },
    href: '/cas-clients/amploi',
    image: '/images/cas/cas-northbound.webp',
  },
};

// Premier niveau (décision du 7 décembre 2026) :
// Agents IA · Automatisation · Claude · Sur mesure · Formations · Cas clients, puis le bouton
// d'audit rendu par Header.astro.
export const MEGA_MENU: MegaMenuSection[] = [
  AGENTS_IA,
  AUTOMATISATION,
  CLAUDE,
  SUR_MESURE,
  FORMATIONS,
  CAS,
];


export function getMegaMenuSection(parent: string): MegaMenuSection | undefined {
  return MEGA_MENU.find((section) => section.parent === parent);
}
