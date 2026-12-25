import type { Lang } from '../lib/i18n';
import { AUDIT_PROMISE } from './conversion';

export type BiText = Record<Lang, string>;

/**
 * SILOS · taxonomie éditoriale unique du site (champ `category` des contenus).
 *
 * Un silo = un thème du maillage interne (`Topic` de src/lib/internal-mesh.ts) : la
 * catégorie d'un contenu est le PREMIER thème de sa page au registre du maillage
 * (garde `check:silos`). Chaque silo porte :
 *  - `label` : libellé affiché (kicker d'article, puces de filtre des hubs) ;
 *  - `pillar` : page pilier du silo (cible des liens « tout le silo ») ;
 *  - `guide` : guide pilier du silo, que tout article, comparatif et outil du silo lie ;
 *  - `leadMagnet` : ressource gratuite PROPRE au silo (clé de LEAD_MAGNETS, src/data/conversion.ts), repli du tunnel
 *    quand un contenu ne porte pas son `lead_magnet` ; source unique, contrôlée par `check:lead-magnet-silo` ;
 *  - `question` : question injectée en tête du bandeau CTA des articles, écrite pour
 *    que la phrase garde un sens quel que soit l'article du silo ;
 *  - `call` : sujet du silo, complété dans la promesse de l'appel de 15 minutes
 *    (src/lib/quick-call.ts) : « pour savoir par où commencer sur <call> ».
 * Alignement sur la carte thématique (docs/seo/carte-thematique-waimia.csv, annexe L, lot S71) : `guide`
 * (et `pillar` pour `claude`) = pilier info de la carte quand il est univoque, vivant et indexable. Les
 * CLÉS ne bougent jamais (`category` de ~300 contenus, thème du maillage, `?silo=<clé>` du filtre).
 * Écarts laissés : docs/state/27-sous-piliers-proposition.md, section « Alignement de SILOS ».
 * Ajouter un silo = ajouter son thème au maillage ET une entrée ici (le schéma Zod
 * de `category` dérive de ces clés).
 */
export const SILOS = {
  automatisation: {
    label: { fr: 'Automatisation', en: 'Automation' },
    pillar: '/services/systemes-operationnels-ia',
    guide: '/ressources/guides/taches-a-automatiser-pme',
    leadMagnet: 'grille-taches-a-automatiser',
    question: { fr: 'Quelles tâches automatiser en premier chez vous ?', en: 'Which tasks should you automate first?' },
    call: { fr: "l'automatisation", en: "automation" },
  },
  agents: {
    label: { fr: 'Agents IA', en: 'AI agents' },
    pillar: '/services/agents-ia',
    guide: '/ressources/guides/agent-ia-definition',
    leadMagnet: 'grille-cadrage-agent-ia',
    question: { fr: 'Un agent IA aurait-il sa place dans votre équipe ?', en: 'Would an AI agent earn its place in your team?' },
    call: { fr: "les agents IA", en: "AI agents" },
  },
  claude: {
    label: { fr: 'Claude et assistants IA', en: 'Claude and AI assistants' },
    pillar: '/ressources/guides/claude-ia',
    guide: '/ressources/guides/claude-ia',
    leadMagnet: 'guide-achat-claude-pme',
    question: { fr: "Comment Claude s'intégrerait-il à vos outils et à vos équipes ?", en: 'How would Claude fit your tools and your team?' },
    call: { fr: "Claude en entreprise", en: "Claude at work" },
  },
  // Cluster site web (décision Simon du 14 octobre 2026, point 3) : séparé de l'acquisition.
  web: {
    label: { fr: 'Site web et développement', en: 'Websites and development' },
    pillar: '/services/site-web-ia',
    guide: '/ressources/guides/cahier-des-charges-site-internet',
    leadMagnet: 'grille-audit-site-internet',
    question: { fr: 'Votre site vous amène-t-il des demandes, ou seulement des visites ?', en: 'Does your website bring in enquiries, or only visits?' },
    call: { fr: "votre site web", en: "your website" },
  },
  applications: {
    label: { fr: 'Applications métier', en: 'Business apps' },
    pillar: '/services/applications-internes',
    guide: '/blog/application-metier-exemples-pme',
    leadMagnet: 'modele-cahier-des-charges-application-metier',
    question: { fr: 'Une application métier remplacerait-elle vos tableurs ?', en: 'Could a business app replace your spreadsheets?' },
    call: { fr: "une application métier", en: "a business app" },
  },
  commercial: {
    label: { fr: 'Prospection et CRM', en: 'Prospecting and CRM' },
    pillar: '/services/prospection-automatisee',
    guide: '/ressources/guides/devis-automatise',
    leadMagnet: 'checklist-systeme-commercial-automatise',
    question: { fr: 'Combien de relances et de devis vous échappent chaque mois ?', en: 'How many follow-ups and quotes slip through each month?' },
    call: { fr: "votre prospection", en: "your prospecting" },
  },
  acquisition: {
    label: { fr: 'Acquisition et visibilité', en: 'Acquisition and visibility' },
    pillar: '/services/ia-marketing',
    guide: '/ressources/guides/audit-geo-pme',
    leadMagnet: 'grille-audit-visibilite-ia-geo',
    question: { fr: 'Google et les assistants IA vous citent-ils quand on cherche votre métier ?', en: 'Do Google and AI assistants cite you when people search for what you do?' },
    call: { fr: "votre visibilité", en: "your visibility" },
  },
  donnees: {
    label: { fr: 'Données et pilotage', en: 'Data and reporting' },
    pillar: '/services/donnees-reporting',
    guide: '/blog/tableau-de-bord-pme-quelles-donnees-suivre',
    leadMagnet: 'modele-tableau-de-bord-pme',
    question: { fr: 'Vos chiffres arrivent-ils à temps pour décider ?', en: 'Do your numbers arrive in time to decide?' },
    call: { fr: "vos données", en: "your data" },
  },
  conseil: {
    label: { fr: 'Stratégie IA', en: 'AI strategy' },
    pillar: '/services/consultant-ia-claude',
    guide: '/ressources/guides/accompagnement-ia-pme',
    leadMagnet: 'diagnostic-maturite-ia',
    question: { fr: "Par où commencer avec l'IA dans votre entreprise ?", en: 'Where should your company start with AI?' },
    call: { fr: "votre stratégie IA", en: "your AI strategy" },
  },
  conformite: {
    label: { fr: 'Conformité IA et RGPD', en: 'AI compliance and GDPR' },
    pillar: '/conformite-ia',
    guide: '/blog/ai-act-pme-utilisatrice-ia',
    leadMagnet: 'charte-ia-entreprise',
    question: { fr: "Vos usages de l'IA sont-ils en règle avec l'AI Act et le RGPD ?", en: 'Are your AI uses compliant with the AI Act and GDPR?' },
    call: { fr: "la conformité IA", en: "AI compliance" },
  },
  formation: {
    label: { fr: 'Formation IA', en: 'AI training' },
    pillar: '/formations',
    guide: '/ressources/guides/financement-formation-ia-opco',
    leadMagnet: 'plan-montee-en-competence-ia-equipe',
    question: { fr: "Vos équipes savent-elles se servir de l'IA au quotidien ?", en: 'Can your teams use AI day to day?' },
    call: { fr: "la formation IA", en: "AI training" },
  },
  studio: {
    label: { fr: 'Le studio', en: 'The studio' },
    pillar: '/agence',
    guide: undefined,
    leadMagnet: 'diagnostic-maturite-ia',
    question: { fr: 'Envie de voir comment nous travaillerions ensemble ?', en: 'Want to see how we would work together?' },
    call: { fr: "votre projet", en: "your project" },
  },
} as const satisfies Record<string, { label: BiText; pillar: string; guide: string | undefined; leadMagnet: string; question: BiText; call: BiText }>;

export type Silo = keyof typeof SILOS;
export const SILO_KEYS = Object.keys(SILOS) as [Silo, ...Silo[]];

/** Libellé d'un silo (repli : la clé brute, jamais une chaîne vide). */
export function siloLabel(key: string | undefined, lang: Lang = 'fr'): string | undefined {
  if (!key) return undefined;
  return key in SILOS ? SILOS[key as Silo].label[lang] : key;
}

export const CLUSTERS: Record<
  string,
  { label: BiText; pillarSlug?: string; targetSize: number }
> = {
  'pilier-acquisition-pme-2026': {
    label: { fr: 'Acquisition PME B2B 2026', en: 'B2B SMB Acquisition 2026' },
    pillarSlug: 'guide-acquisition-pme-b2b-2026',
    targetSize: 8,
  },
  'pilier-crm-relances-pme-2026': {
    label: { fr: 'CRM & relances PME 2026', en: 'SMB CRM & follow-ups 2026' },
    targetSize: 6,
  },
  'pilier-productivite-excel-2026': {
    label: {
      fr: 'Productivité Excel & Office IA 2026',
      en: 'Excel & Office AI Productivity 2026',
    },
    targetSize: 6,
  },
};

export const SOURCE_TYPES = {
  state: {
    label: { fr: 'Source publique', en: 'Public source' },
    color: '#1e40af',
  },
  university: {
    label: { fr: 'Recherche académique', en: 'Academic research' },
    color: '#7c3aed',
  },
  journal: { label: { fr: 'Presse', en: 'Press' }, color: '#374151' },
  enterprise: {
    label: { fr: 'Communiqué entreprise', en: 'Enterprise release' },
    color: '#C94F2E',
  },
  research: {
    label: { fr: 'Étude / cabinet', en: 'Research / firm' },
    color: '#ea580c',
  },
};

/** Silos du cluster site web et logiciel : promesse d'audit en variante `web`. */
const WEB_AUDIT_SILOS: ReadonlySet<string> = new Set<Silo>(['web', 'applications']);

/**
 * Phrase du bandeau CTA d'un contenu : la question de son silo + l'offre d'audit.
 * Sans silo (outil, page hors taxonomie), question générique. Silos site web et logiciel :
 * promesse `web` d'AUDIT_PROMISE (source unique, jamais recopiée).
 */
export function siloCtaText(key: string | undefined, lang: Lang = 'fr'): string {
  const question = key && key in SILOS
    ? SILOS[key as Silo].question[lang]
    : lang === 'fr' ? 'Vous voulez savoir ce que ce sujet change chez vous ?' : 'Want to know what this changes for you?';
  if (key && WEB_AUDIT_SILOS.has(key)) return `${question} ${AUDIT_PROMISE.web.short[lang]}`;
  return lang === 'fr'
    ? `${question} L'audit gratuit de 45 minutes part de vos tâches réelles et dit par où commencer, ou s'il vaut mieux ne rien faire.`
    : `${question} The free 45-minute audit starts from your real tasks and says where to begin, or whether to leave it alone.`;
}
