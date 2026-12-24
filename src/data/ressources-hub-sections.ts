// ─────────────────────────────────────────────────────────────────────────────
// Hub Ressources · /ressources · sections statiques en donnée
// ─────────────────────────────────────────────────────────────────────────────
// Refonte 2026-10-06 (demande Simon : « une page qui, comme le blog, affiche tous les outils,
// comparatifs et guides ») : /ressources devient l'INDEX UNIFIÉ. La page dérive à l'exécution
// la liste complète (guides, comparatifs, outils, articles) triée par date et rendue en
// `article-grid` ; ce module ne porte que les littéraux statiques :
//   • l'en-tête de l'index (section cataloguée `list-index-section`, ses filtres sont passés
//     en slot par la page car ils portent des compteurs réels) ;
//   • les libellés des filtres par type (ordre d'affichage, préfixes d'URL qui les définissent) ;
//   • le manifesto (« La promesse ») ;
//   • le CTA final.
import type { SectionByType } from '@waimia/ds-kernel';
import { AUDIT_BOOKING_HREF, AUDIT_BOOKING_LABEL } from './conversion';
import { SILOS, type Silo } from './taxonomies';
import type { ResourceItem } from '../lib/resources-hub';

// ── EN-TÊTE · list-index-section (paper, statique) ──
export const indexHeadData = {
  type: 'list-index-section' as const,
  kicker_fr: '§ Ressources · tout ce qu\'on publie',
  kicker_en: '§ Resources · everything we publish',
  h1_fr: 'Ressources <i>IA</i> pour PME.',
  h1_en: 'AI <i>resources</i> for SMEs.',
  lede_fr: 'Vous démarrez ? Lisez le <a href="/ressources/guides/taches-a-automatiser-pme" class="hub-inline-cta">guide des tâches à automatiser</a> ou faites le <a href="/ressources/diagnostics/maturite-ia" class="hub-inline-cta">diagnostic de maturité IA</a>. Le reste se trie par type, du plus récent au plus ancien : guides, comparatifs, outils gratuits, articles. Chaque contenu est daté et relu ; les articles sont signés Simon Beros.',
  lede_en: 'Guides, comparisons, free tools and articles, newest first. Filter by type: every piece is dated, signed and reviewed.',
} satisfies SectionByType<'list-index-section'>;

// ── VUES DU HUB · /ressources (toutes), /ressources/outils, /ressources/comparatifs et
// /ressources/guides sont rendues par le MÊME composant (ResourcesHub.astro) ; chaque vue a sa propre URL, son
// title/description. Les trois vues (guides, comparatifs, outils) ont leur tête éditoriale (H1 +
// introduction) ; sans `h1_fr`, une vue reprendrait la tête de /ressources. ──
export type ResourceView = 'all' | 'outils' | 'comparatifs' | 'guides' | 'articles' | 'actualites';

export const RESOURCE_VIEWS: Record<ResourceView, {
  href: string;
  title_fr: string;
  title_en: string;
  description_fr: string;
  description_en: string;
  label_fr?: string;
  label_en?: string;
  h1_fr?: string;
  h1_en?: string;
  lede_fr?: string;
  lede_en?: string;
  collection_name_fr: string;
  collection_name_en: string;
  collection_desc_fr: string;
  collection_desc_en: string;
}> = {
  all: {
    href: '/ressources',
    title_fr: 'Ressources IA pour PME : guides, comparatifs, outils',
    title_en: 'AI resources for SMEs: guides and tools · Waimia',
    description_fr: 'Guides pratiques, comparatifs d\'outils IA, calculateur ROI, checklists et modèles gratuits pour PME. Chaque contenu est daté, signé et relu.',
    description_en: 'Practical guides, AI tool comparisons, free calculator and checklists, articles: all AI resources for SMEs, newest first.',
    collection_name_fr: 'Ressources IA pour PME · Waimia',
    collection_name_en: 'AI resources for SMEs · Waimia',
    collection_desc_fr: 'Index de toutes les ressources Waimia : guides, comparatifs, outils gratuits et articles, triés par date.',
    collection_desc_en: 'Index of all Waimia resources: guides, comparisons, free tools and articles, sorted by date.',
  },
  outils: {
    href: '/ressources/outils',
    title_fr: 'Outils IA gratuits pour PME : calculateur ROI, diagnostic',
    title_en: 'Free AI tools: ROI calculator, diagnostic · Waimia',
    description_fr: 'Calculateur ROI, diagnostic de maturité IA et grille des tâches : résultat à l\'écran. Guides et modèles PDF pour PME : gratuits, envoyés par e-mail.',
    description_en: 'ROI calculator, AI maturity diagnostic and task grid: results on screen. Guides and PDF templates for SMEs: free, sent by email.',
    label_fr: 'Outils',
    label_en: 'Tools',
    h1_fr: 'Outils <i>IA</i> gratuits pour PME.',
    h1_en: 'Free <i>AI tools</i> for SMEs.',
    lede_fr: 'Ces outils IA gratuits pour PME se prennent dans l\'ordre. Pour situer votre entreprise, commencez par le <a href="/ressources/diagnostics/maturite-ia" class="hub-inline-cta">diagnostic de maturité IA</a>. Pour chiffrer un gain, le <a href="/ressources/outils/calculateur-roi-ia" class="hub-inline-cta">calculateur ROI</a>. Les grilles, checklists et modèles servent ensuite à cadrer un projet.',
    lede_en: 'ROI calculator, AI maturity diagnostic, grids, checklists and templates: tools to size a gain, place your company or scope a project.',
    collection_name_fr: 'Outils IA gratuits pour PME · Waimia',
    collection_name_en: 'Free AI tools for SMEs · Waimia',
    collection_desc_fr: "Calculateur ROI, score de maturité IA, grille de priorisation, charte et checklists : des outils gratuits pour PME B2B, pensés pour passer à l'action.",
    collection_desc_en: 'ROI calculator, AI maturity score, prioritisation grid, charter and checklists: free tools for B2B SMEs.',
  },
  comparatifs: {
    href: '/ressources/comparatifs',
    title_fr: 'Comparatifs IA : Claude vs ChatGPT, n8n vs Make · Waimia',
    title_en: 'AI comparisons: Claude vs ChatGPT, n8n vs Make · Waimia',
    description_fr: "Comparatifs outils IA pour PME : Claude vs ChatGPT, n8n vs Make, Zapier. Les critères posés, les écarts documentés, l'arbitrage tranché pour décider.",
    description_en: 'AI tool comparisons for SMEs: Claude vs ChatGPT, n8n vs Make, Zapier. Criteria set, gaps documented, the call made so you can decide.',
    label_fr: 'Comparatifs',
    label_en: 'Comparisons',
    h1_fr: 'Comparatifs <i>IA</i> pour PME : Claude ou ChatGPT, n8n ou Make.',
    h1_en: 'AI <i>comparisons</i> for SMEs: Claude or ChatGPT, n8n or Make.',
    lede_fr: 'Des comparatifs qui tranchent : Claude ou ChatGPT, n8n ou Make, Claude Code, Codex ou Cursor, sur mesure ou logiciel du marché. Chaque page pose les critères, puis rend son verdict.',
    lede_en: 'Two tools side by side, the criteria set and the call made plainly: Claude or ChatGPT, n8n or Make, custom or off-the-shelf.',
    collection_name_fr: 'Comparatifs IA · Waimia',
    collection_name_en: 'AI comparisons · Waimia',
    collection_desc_fr: 'Comparatifs objectifs pour trancher entre outils, approches et fournisseurs IA.',
    collection_desc_en: 'Objective comparisons to decide between AI tools, approaches and vendors.',
  },
  guides: {
    href: '/ressources/guides',
    title_fr: 'Guides pratiques IA pour PME : Claude, agents, n8n · Waimia',
    title_en: 'Practical AI guides for SMEs: Claude, agents, n8n · Waimia',
    description_fr: 'Guides pratiques IA pour PME : Claude, agents, n8n, coûts, RGPD et AI Act. Des étapes concrètes, des chiffres sourcés et les pièges à éviter.',
    description_en: 'Practical AI guides for SMEs: Claude, agents, n8n, costs, GDPR and AI Act. Concrete steps, sourced figures and the pitfalls to avoid.',
    label_fr: 'Guides',
    label_en: 'Guides',
    h1_fr: 'Guides <i>pratiques</i> IA pour PME.',
    h1_en: 'Practical <i>AI guides</i> for SMEs.',
    lede_fr: "Pour comprendre, chiffrer et déployer l'IA en PME : Claude, agents, automatisation, conformité. Chaque guide donne l'ordre des étapes, l'outil et le bouton, ce qui casse en premier, et ses sources. À lire en premier : <a href=\"/ressources/guides/claude-pme\" class=\"hub-inline-cta\">Déployer Claude en PME</a>, puis les <a href=\"/ressources/guides/taches-a-automatiser-pme\" class=\"hub-inline-cta\">tâches à automatiser d'abord</a>.",
    lede_en: 'Guides to understand, cost and deploy AI in SMEs: Claude, agents, automation, compliance. Steps, examples and the pitfalls to avoid, dated and sourced.',
    collection_name_fr: 'Guides pratiques IA pour PME · Waimia',
    collection_name_en: 'Practical AI guides for SMEs · Waimia',
    collection_desc_fr: "Guides pratiques pour comprendre, chiffrer et déployer l'IA en PME : Claude, agents, automatisation, conformité.",
    collection_desc_en: 'Practical guides to understand, cost and deploy AI in SMEs: Claude, agents, automation, compliance.',
  },
  // /blog et /actualites : mêmes données qu'avant la bascule sur ResourcesHub (title, description,
  // H1, introduction), les URL /blog/<slug> des contenus ne changent pas.
  articles: {
    href: '/blog',
    title_fr: 'Blog IA pour PME : automatisation et notes de terrain',
    title_en: 'AI and automation blog for SMEs: field notes · Waimia',
    description_fr: "Blog IA pour PME : notes de terrain de Simon Beros sur l'intelligence artificielle et l'automatisation. Agents IA, n8n, Claude, CRM, coûts datés et sourcés.",
    description_en: "Field notes from Simon Beros on AI and automation in SMEs: AI agents, n8n, Claude, CRM, steering. Methods, comparisons, dated and sourced costs.",
    label_fr: 'Blog',
    label_en: 'Blog',
    h1_fr: 'Blog <i>IA</i> et automatisation en PME.',
    h1_en: 'Notes <i>slowly</i> from the field.',
    lede_fr: 'Ce blog IA pour PME réunit nos notes de terrain, avec une newsletter, une fois par mois au plus, et jamais de promotion. Tout ce qu\'on aurait voulu lire avant de commencer un chantier. <a href="/ressources#newsletter" class="hub-inline-cta">S\'abonner à la newsletter →</a> <a href="/actualites" class="hub-inline-cta">Actualités →</a>',
    lede_en: 'A newsletter, once a month at most, never any promotion. Everything we wished we had read before starting a project. <a href="/ressources#newsletter" class="hub-inline-cta">Subscribe to the newsletter →</a>',
    collection_name_fr: 'Blog IA et automatisation pour PME : notes de terrain',
    collection_name_en: 'AI and automation blog for SMEs: field notes',
    collection_desc_fr: "Notes de terrain de Simon Beros sur l'IA et l'automatisation en PME : agents IA, n8n, Claude, CRM, pilotage. Méthodes, comparatifs, coûts datés et sourcés.",
    collection_desc_en: 'Field notes on AI and automation in SMEs: AI agents, n8n, Claude, CRM, steering.',
  },
  actualites: {
    href: '/actualites',
    title_fr: 'Actualité Claude et IA pour PME : agents, ChatGPT',
    title_en: 'AI news for SMBs: agents, Claude, ChatGPT · Waimia',
    description_fr: "Actualité Claude et IA vue par une PME : annonces, ce qui est confirmé, ce que ça change. Billets datés à la minute, signés, sources citées.",
    description_en: 'AI news seen by an SMB: announcements, what is confirmed, what it changes. Posts dated to the minute, signed, sources cited.',
    label_fr: 'Actualités',
    label_en: 'News',
    h1_fr: 'Actualité <i>Claude</i> et IA pour PME.',
    h1_en: 'Claude and <i>AI news</i> for SMBs.',
    lede_fr: "L'actualité de Claude et de l'IA pour une PME : ce qui est annoncé, ce qui est confirmé, ce que ça change. Chaque billet porte sa date et son heure, son auteur et ses sources. <a href=\"/actualites/rss.xml\" class=\"hub-inline-cta\">Flux RSS texte complet →</a>",
    lede_en: 'What is announced, what is confirmed, what it changes for an SMB. Every post carries its date and time, its author and its sources. <a href="/actualites/rss.xml" class="hub-inline-cta">Full-text RSS feed →</a>',
    collection_name_fr: 'Actualités IA pour PME : agents, Claude, ChatGPT, open source',
    collection_name_en: 'AI news for SMBs: agents, Claude, ChatGPT, open source',
    collection_desc_fr: "Actualités de l'IA vues par une PME : ce qui est annoncé, ce qui est confirmé, ce que ça change. Billets datés à la minute, signés Simon Beros, sources citées.",
    collection_desc_en: 'AI news seen by an SMB: what is announced, what is confirmed, what it changes. Posts dated to the minute, signed, sources cited.',
  },
};

// ── FILTRES PAR TYPE · ordre d'affichage. `prefixes` = débuts d'URL qui définissent le type
// (le filtre CSS de la page s'appuie sur l'attribut href des cartes). Le type « articles »
// regroupe tout ce qui n'est pas sous les trois autres préfixes (blog et notes de terrain). ──
export type ResourceKind = 'guides' | 'comparatifs' | 'outils' | 'articles' | 'actualites';

export const RESOURCE_KINDS: ReadonlyArray<{
  key: ResourceKind;
  label_fr: string;
  label_en: string;
  tag_fr: string;
  tag_en: string;
  prefixes: string[];
}> = [
  { key: 'guides', label_fr: 'Guides', label_en: 'Guides', tag_fr: 'GUIDE', tag_en: 'GUIDE', prefixes: ['/ressources/guides/'] },
  { key: 'comparatifs', label_fr: 'Comparatifs', label_en: 'Comparisons', tag_fr: 'COMPARATIF', tag_en: 'COMPARISON', prefixes: ['/ressources/comparatifs/'] },
  { key: 'outils', label_fr: 'Outils', label_en: 'Tools', tag_fr: 'OUTIL', tag_en: 'TOOL', prefixes: ['/ressources/outils/', '/ressources/diagnostics/'] },
  { key: 'articles', label_fr: 'Articles', label_en: 'Articles', tag_fr: 'ARTICLE', tag_en: 'ARTICLE', prefixes: [] },
  { key: 'actualites', label_fr: 'Actualités', label_en: 'News', tag_fr: 'ACTUALITÉ', tag_en: 'NEWS', prefixes: [] },
];

// ── MANIFESTO · manifesto-statement (ink, statique) · conservé du hub guides supprimé ;
// rendu par le hub Ressources (ResourcesHub.astro, 3 vues) et par le hub /blog. ──
export const manifestoData = {
  type: 'manifesto-statement' as const,
  kicker_fr: '§ La promesse',
  kicker_en: '§ The promise',
  text_fr: 'L\'ordre des <i>étapes</i>, l\'outil et le bouton, ce qui casse en <span class="acc">premier</span>.',
  text_en: 'No empty theory. <i>Steps</i>, examples, pitfalls to <span class="acc">avoid</span>.',
  tone: 'ink' as const,
  show_grid: false,
  pinned: false,
} satisfies SectionByType<'manifesto-statement'>;

// ── CTA final · cta-final (paper, statique) ──
export const ctaData = {
  type: 'cta-final' as const,
  h2_fr: 'Prêt à livrer un <em>agent</em>,<br />pas un slide deck ?',
  h2_en: 'Ready to ship an <em>agent</em>,<br />not a slide deck?',
  body_fr: 'Audit IA gratuit de 45 minutes : vos process passés en revue tâche par tâche, une cartographie écrite sous trois jours ouvrés.',
  body_en: 'Free 45-minute AI audit: your processes reviewed task by task, a written map within three business days.',
  cta_primary: { label_fr: `${AUDIT_BOOKING_LABEL.fr} →`, label_en: `${AUDIT_BOOKING_LABEL.en} →`, href: AUDIT_BOOKING_HREF, variant: 'primary' as const },
  cta_secondary: { label_fr: "Ce que couvre l'audit →", label_en: 'What the audit covers →', href: '/audit-ia-pme', variant: 'ghost' as const },
  background: 'paper' as const,
} satisfies SectionByType<'cta-final'>;

// ─────────────────────────────────────────────────────────────────────────────
// GABARIT G9 · blocs éditoriaux des hubs /ressources, /ressources/guides et /blog
// ─────────────────────────────────────────────────────────────────────────────
// Introduction (editorial-prose), sélection de six contenus (article-grid), regroupement par
// sous-thème avec un paragraphe et le guide pilier du groupe (editorial-prose). Titres et
// libellés de lien viennent des items du hub (src/lib/resources-hub.ts) : un titre renommé suit
// tout seul. Le pilier d'un groupe est SILOS[silo].guide (src/data/taxonomies.ts), source
// unique. Une URL absente des items fait échouer le build, jamais un lien mort. Le site est
// monolingue FR : les champs _en que les schémas exigent sont renseignés, sans être servis.
// Les phrases de sélection et de groupe reprennent les descriptions des pages liées.
export type G9View = 'all' | 'guides' | 'articles';

type G9Pick = { href: string; phrase_fr: string; phrase_en: string };
type G9Group = { silo: Silo; paragraph_fr: string };

const G9: Record<G9View, {
  intro_h2_fr: string;
  intro_html_fr: string;
  selection_kicker_fr: string;
  selection_kicker_en: string;
  selection_h2_fr: string;
  selection_h2_en: string;
  picks: G9Pick[];
  groups_h2_fr: string;
  groups: G9Group[];
}> = {
  all: {
    intro_h2_fr: 'Le diagnostic IA PME, puis le reste',
    intro_html_fr: `<p>Un diagnostic IA PME situe votre entreprise avant que vous ne choisissiez un outil, un prestataire ou un budget. Le <a href="/ressources/diagnostics/maturite-ia">diagnostic de maturité IA</a> de Waimia tient en dix questions : il donne un niveau de maturité de 1 à 5 et le point à traiter en premier. Le résultat est immédiat, sans e-mail.</p>
<p>Ce niveau dit où vous en êtes ; les autres ressources servent à avancer. Les guides expliquent comment déployer Claude, quelles tâches automatiser d'abord, ce que coûte un projet et ce que demandent le RGPD et l'AI Act. Les comparatifs posent les critères, puis tranchent entre deux outils. Les outils gratuits chiffrent un gain, cadrent un projet ou aident à préparer la conformité. Les articles réunissent des notes de terrain signées Simon Beros.</p>
<p>Un diagnostic reste un questionnaire. Pour regarder vos tâches réelles, l'<a href="/audit-ia-pme">audit IA gratuit de 45 minutes</a> passe vos processus en revue, tâche par tâche, et dit par où commencer, ou s'il vaut mieux ne rien faire.</p>`,
    selection_kicker_fr: '§ La sélection',
    selection_kicker_en: '§ Editor’s picks',
    selection_h2_fr: 'Six ressources à ouvrir en premier',
    selection_h2_en: 'Six resources to open first',
    picks: [
      { href: '/ressources/diagnostics/maturite-ia', phrase_fr: 'Dix questions, un niveau de 1 à 5 et le point à traiter en premier, sans e-mail.', phrase_en: 'Ten questions, a level from 1 to 5 and the first point to address, no email.' },
      { href: '/ressources/guides/taches-a-automatiser-pme', phrase_fr: 'Cinq critères et une grille de décision pour choisir la première tâche à automatiser.', phrase_en: 'Five criteria and a decision grid to pick the first task to automate.' },
      { href: '/ressources/outils/calculateur-roi-ia', phrase_fr: 'Chiffre vos gains en heures et donne le budget maximal pour un retour en 12 mois.', phrase_en: 'Sizes your gains in hours and gives the maximum budget for a 12-month return.' },
      { href: '/ressources/guides/claude-pme', phrase_fr: 'Par où commencer avec Claude, son coût réel, ses risques et un plan sur 90 jours.', phrase_en: 'Where to start with Claude, its real cost, its risks and a 90-day plan.' },
      { href: '/ressources/guides/cout-projet-ia-pme', phrase_fr: 'Les huit postes de coût d\'un projet IA, avec des prix publics et une méthode d\'estimation.', phrase_en: 'The eight cost items of an AI project, with public prices and an estimation method.' },
      { href: '/ressources/comparatifs/claude-vs-chatgpt-pme', phrase_fr: 'Prix des offres d\'équipe, règles sur vos données et connexion à vos outils, pour choisir celui que vous saurez encadrer.', phrase_en: 'Team plan prices, data rules and tool connections, to pick the one you can govern.' },
    ],
    groups_h2_fr: 'Les ressources par thème',
    groups: [
      { silo: 'claude', paragraph_fr: 'Claude se découvre par le guide, puis par les offres et les réglages : ce que c\'est, où l\'ouvrir, comment lui parler et ce qu\'il ne faut pas lui confier. Les ressources suivent ensuite l\'usage en équipe : prix des offres, Claude Code, skills, plugins, RGPD, avec un guide d\'achat et une checklist de 90 jours.' },
      { silo: 'automatisation', paragraph_fr: 'Avant d\'installer un outil, il faut choisir la tâche : cinq critères, une grille de décision, des exemples par fonction. La suite est plus technique : installer n8n, comparer n8n, Make et Zapier, suivre un tutoriel Make avec Claude, automatiser la comptabilité. La grille des tâches à automatiser existe aussi en outil gratuit.' },
      { silo: 'agents', paragraph_fr: 'Un agent IA se distingue d\'un chatbot et d\'une automatisation, et le guide pilier le montre dans un tableau. Les ressources voisines chiffrent le coût d\'usage, décrivent l\'architecture d\'un agent de SAV et listent les points RGPD à vérifier avant de déployer.' },
      { silo: 'conseil', paragraph_fr: 'Une stratégie IA commence par la forme de l\'accompagnement : audit, sprint de cadrage, formation ou régie. Le guide pilier aide à choisir et dit où s\'arrêter. Autour, on trouve le coût d\'un projet IA, le calcul du ROI, les aides de financement et un calculateur ROI gratuit.' },
      { silo: 'conformite', paragraph_fr: 'Une PME qui utilise ChatGPT ou Claude est déployeur au sens de l\'AI Act : l\'article pilier donne une grille par usage. Les autres ressources détaillent l\'obligation de signaler un chatbot ou un agent IA depuis le 2 août 2026, la checklist RGPD de 12 points et un modèle de charte IA.' },
    ],
  },
  guides: {
    intro_h2_fr: 'Les guides IA PME : comprendre, chiffrer, déployer',
    intro_html_fr: `<p>Les guides IA PME de Waimia suivent un même fil : comprendre, chiffrer, puis déployer. Chaque guide donne l'ordre des étapes, l'outil et le bouton, ce qui casse en premier, et cite ses sources. Chaque guide est daté et relu, et les chiffres cités portent leur source.</p>
<p>Trois guides pour commencer. <a href="/ressources/guides/claude-pme">Déployer Claude en PME</a> pose les prérequis, le coût réel et un plan sur 90 jours. <a href="/ressources/guides/taches-a-automatiser-pme">Les tâches à automatiser d'abord</a> donne cinq critères et une grille de décision pour choisir un premier chantier. <a href="/ressources/guides/cout-projet-ia-pme">Les huit postes de coût d'un projet IA</a> se chiffrent avec des prix publics et une méthode d'estimation.</p>
<p>Les guides se regroupent par thème : Claude, automatisation, agents IA, stratégie et conformité. Chaque thème a un guide pilier, qui sert de point d'entrée. La liste complète se filtre par thème et se cherche par mot-clé. Si vous préférez parler de votre cas plutôt que lire, l'<a href="/audit-ia-pme">audit IA gratuit de 45 minutes</a> part de vos tâches réelles.</p>`,
    selection_kicker_fr: '§ La sélection',
    selection_kicker_en: '§ Editor’s picks',
    selection_h2_fr: 'Six guides à lire en premier',
    selection_h2_en: 'Six guides to read first',
    picks: [
      { href: '/ressources/guides/claude-pme', phrase_fr: 'Les prérequis, les bonnes pratiques d\'équipe, le coût réel et les risques de Claude en PME.', phrase_en: 'Prerequisites, team practices, real cost and risks of Claude in an SME.' },
      { href: '/ressources/guides/taches-a-automatiser-pme', phrase_fr: 'Cinq critères, une grille de décision et les tâches à ne pas automatiser.', phrase_en: 'Five criteria, a decision grid and the tasks not to automate.' },
      { href: '/ressources/guides/agent-ia-definition', phrase_fr: 'Ce qui distingue un agent IA d\'un chatbot, son coût d\'usage et les questions à poser à un vendeur.', phrase_en: 'What sets an AI agent apart from a chatbot, its running cost and the questions to ask a vendor.' },
      { href: '/ressources/guides/cout-projet-ia-pme', phrase_fr: 'Huit postes de coût, avec des prix publics d\'API, de licences et de serveur.', phrase_en: 'Eight cost items, with public API, licence and server prices.' },
      { href: '/ressources/guides/rgpd-agents-ia-checklist', phrase_fr: 'Douze points à vérifier avant de déployer un agent IA qui traite des données personnelles.', phrase_en: 'Twelve points to check before deploying an AI agent that handles personal data.' },
      { href: '/ressources/guides/roi-automatisation', phrase_fr: 'Mesure de départ, coût complet et seuil de rentabilité, avec un tableau de calcul à refaire.', phrase_en: 'Starting measure, full cost and break-even point, with a calculation table to redo.' },
    ],
    groups_h2_fr: 'Les guides par thème',
    groups: [
      { silo: 'claude', paragraph_fr: 'Le thème le plus fourni. Il couvre l\'ouverture de Claude, les offres et leurs prix, Claude Code, les skills, les plugins, MCP et le RGPD, puis les guides ChatGPT, Gemini et Mistral. Le guide pilier explique ce que Claude est, comment lui parler et ce qu\'il ne faut pas lui confier.' },
      { silo: 'automatisation', paragraph_fr: 'Du choix de la tâche à l\'outil : la grille de décision, l\'installation de n8n avec Docker, le prix de n8n, un tutoriel Make qui trie les e-mails avec Claude, l\'automatisation comptable et RPA ou agent IA. Le guide pilier donne les critères pour décider quoi automatiser en premier.' },
      { silo: 'agents', paragraph_fr: 'Définition, architecture d\'un agent de SAV, OpenClaw, Hermes Agent, mode agent de ChatGPT et agents Claude, factures fournisseurs automatisées. Le guide pilier pose les mots avant les outils : agent, chatbot, automatisation, et ce que coûte leur usage.' },
      { silo: 'conseil', paragraph_fr: 'Les guides de cadrage : formes d\'accompagnement, coût d\'un projet IA, calcul du ROI et aides au financement, dont le Diag Data IA et le Prêt Boost IA. Le guide pilier compare l\'audit, le sprint de cadrage, la formation et la régie.' },
      { silo: 'conformite', paragraph_fr: 'Le RGPD et l\'AI Act appliqués aux agents, aux chatbots et à n8n : checklist de 12 points, article 50 sur la transparence, hébergement des données. Le pilier pour une PME qui utilise ChatGPT ou Claude est un article du blog, qui détaille ses obligations par usage.' },
    ],
  },
  articles: {
    intro_h2_fr: 'Un blog IA PME écrit depuis le terrain',
    intro_html_fr: `<p>Ce blog IA PME réunit les notes de terrain de Simon Beros sur l'intelligence artificielle et l'automatisation : agents IA, n8n, Claude, CRM, conformité. Chaque article est daté, signé et sourcé, avec les coûts et les limites quand ils comptent.</p>
<p>On y trouve des tutoriels pas à pas, comme la <a href="/blog/automatiser-relance-devis-n8n">relance de devis avec n8n</a> ; des comparatifs d'offres, comme <a href="/blog/claude-chatgpt-mistral-offres-equipe">Claude Team, ChatGPT Business et Mistral Vibe Team</a> ; des grilles de lecture de textes, comme l'<a href="/blog/ai-act-pme-utilisatrice-ia">AI Act pour une PME qui utilise ChatGPT ou Claude</a> ; et des essais, comme le calcul entre développer un outil sur mesure et acheter un SaaS.</p>
<p>Les articles se regroupent par thème, avec un guide pilier pour chacun. Les actualités de l'IA ont leur propre page, avec l'heure et les sources de chaque billet. Une <a href="#newsletter">newsletter</a>, une fois par mois au plus, reprend l'essentiel, sans promotion. Pour savoir ce qui s'applique à votre entreprise, l'<a href="/audit-ia-pme">audit IA gratuit de 45 minutes</a> part de vos tâches réelles.</p>`,
    selection_kicker_fr: '§ La sélection',
    selection_kicker_en: '§ Editor’s picks',
    selection_h2_fr: 'Six articles à lire en premier',
    selection_h2_en: 'Six articles to read first',
    picks: [
      { href: '/blog/agent-ia-entreprise-exemples', phrase_fr: 'Des exemples d\'agents IA par fonction, avec leurs garde-fous et des prix publics datés.', phrase_en: 'Examples of AI agents by function, with their guardrails and dated public prices.' },
      { href: '/blog/automatiser-relance-devis-n8n', phrase_fr: 'Un tutoriel n8n pour relancer un devis à J+3 et J+7, arrêté dès que le client répond.', phrase_en: 'An n8n tutorial to follow up a quote at D+3 and D+7, stopped as soon as the client replies.' },
      { href: '/blog/claude-chatgpt-mistral-offres-equipe', phrase_fr: 'Prix, sièges, crédits API, entraînement et hébergement des offres d\'équipe, comparés.', phrase_en: 'Prices, seats, API credits, training and hosting of team plans, compared.' },
      { href: '/blog/ai-act-pme-utilisatrice-ia', phrase_fr: 'Les obligations d\'une PME qui utilise ChatGPT ou Claude, avec une grille par usage.', phrase_en: 'The obligations of an SME that uses ChatGPT or Claude, with a grid by use.' },
      { href: '/blog/apparaitre-dans-chatgpt-pme', phrase_fr: 'Le robot à autoriser, deux erreurs courantes et six contrôles à faire vous-même.', phrase_en: 'The robot to allow, two common mistakes and six checks to run yourself.' },
      { href: '/blog/audit-site-internet-pme', phrase_fr: 'La grille d\'audit avant une refonte : ce qui se corrige seul, ce qui justifie de refaire.', phrase_en: 'The audit grid before a redesign: what fixes itself, what justifies a rebuild.' },
    ],
    groups_h2_fr: 'Les articles par thème',
    groups: [
      { silo: 'claude', paragraph_fr: 'Le thème le plus fourni : skills de Claude Code, Claude Cowork face à Claude Code, installation de l\'agent de code dans GitHub Actions, offres d\'équipe comparées. Le guide pilier donne la base avant ces cas précis.' },
      { silo: 'agents', paragraph_fr: 'Agent IA 24/7, agent toujours actif, exemples par fonction, agent gratuit, accès sans exposer les identifiants de la PME : ce qu\'un agent traite seul, ce qui attend un humain et comment le superviser. Le guide pilier définit l\'agent avant ces usages.' },
      { silo: 'automatisation', paragraph_fr: 'Des tutoriels n8n, comme la relance de devis ou la veille avec Claude, un avis n8n ou Zapier, et des questions de sécurité, comme le rangement des clés API. Le guide pilier aide à choisir la première tâche à automatiser.' },
      { silo: 'acquisition', paragraph_fr: 'Être trouvé par Google et par les assistants IA : AI Mode et AI Overviews, apparaître dans ChatGPT, bloquer l\'entraînement des IA dans robots.txt, contenu IA et SEO. Le guide pilier est l\'audit GEO à faire soi-même.' },
      { silo: 'conformite', paragraph_fr: 'L\'AI Act appliqué aux visuels publicitaires, le questionnaire AI-CAIQ, l\'analyse d\'avis clients et le RGPD. Le pilier est l\'article sur les obligations d\'une PME qui utilise ChatGPT ou Claude.' },
    ],
  },
};

const escHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function g9Find(items: ResourceItem[], href: string): ResourceItem {
  const item = items.find((i) => i.href === href);
  if (!item) throw new Error(`G9 : ${href} absent des items du hub (page inexistante, noindex ou renommée).`);
  return item;
}

/** Les trois blocs G9 d'un hub : introduction, sélection de six, regroupement par sous-thème. */
export function g9Blocks(view: G9View, items: ResourceItem[]): {
  intro: SectionByType<'editorial-prose'>;
  selection: SectionByType<'article-grid'>;
  groups: SectionByType<'editorial-prose'>;
} {
  const g = G9[view];
  const selection = {
    type: 'article-grid' as const,
    background: 'paper-2' as const,
    columns: '3' as const,
    kicker_fr: g.selection_kicker_fr,
    kicker_en: g.selection_kicker_en,
    h2_fr: g.selection_h2_fr,
    h2_en: g.selection_h2_en,
    articles: g.picks.map((p) => {
      const it = g9Find(items, p.href);
      const kind = RESOURCE_KINDS.find((k) => k.key === it.kind);
      return {
        tag_fr: it.tag_fr ?? kind?.tag_fr,
        tag_en: it.tag_en ?? kind?.tag_en,
        title_fr: it.title_fr,
        title_en: it.title_en,
        excerpt_fr: p.phrase_fr,
        excerpt_en: p.phrase_en,
        href: p.href,
      };
    }),
  } satisfies SectionByType<'article-grid'>;

  const groupsHtml = g.groups
    .map((gr) => {
      const pillar = SILOS[gr.silo].guide;
      if (!pillar) throw new Error(`G9 : le silo ${gr.silo} n'a pas de guide pilier.`);
      const it = g9Find(items, pillar);
      return `<h3>${escHtml(SILOS[gr.silo].label.fr)}</h3>\n<p>${gr.paragraph_fr}</p>\n<p>Pour commencer : <a href="${pillar}">${escHtml(it.title_fr)}</a>.</p>`;
    })
    .join('\n');

  return {
    intro: {
      type: 'editorial-prose' as const,
      background: 'paper' as const,
      maxWidth: 'prose' as const,
      html_fr: `<h2>${g.intro_h2_fr}</h2>\n${g.intro_html_fr}`,
    },
    selection,
    groups: {
      type: 'editorial-prose' as const,
      background: 'paper' as const,
      maxWidth: 'prose' as const,
      html_fr: `<h2>${g.groups_h2_fr}</h2>\n${groupsHtml}`,
    },
  };
}
