// Waimia · Template « sector » (hub sectoriel /secteurs/<slug>) en DÉFINITION LOGICIELLE.
//
// Doctrine « template-as-data » (décision nuit 0018) : ce fichier n'est PAS un composant
// monolithique, c'est la DÉFINITION du template de la collection `secteurs` : une liste
// ORDONNÉE de sections cataloguées + les mappings frontmatter→données. Il ÉLÈVE 1:1 la
// séquence composable RICHE que construisait `src/pages/secteurs/[...slug].astro` (data
// builders + défauts partagés + dé-templatisation par secteur). La route fait
// `resolveTemplate(sectorTemplate, ctx)` puis rend la liste via le registry de sections
// (parité pixel avec l'ancien rendu route).
//
// Spécificité de cette vague vs `case-study` : la prose EST rendue (elle ne l'était pas
// pour les cas). Le builder `prose` émet la (les) section(s) `editorial-prose` du champ
// `body_sections`, avec `html_fr` porté par la donnée : PREMIER usage réel du champ
// `html_fr`/`html_en` du composant editorial-prose (rendu via <Fragment set:html>).
//
// Fidélité : mêmes données, mêmes valeurs, mêmes conditions (`when`) que l'ancienne route.
// La grille de cas (async, `sector-cases.ts`) est dérivée au niveau route et injectée au
// contexte (contrat app, pas kernel). Le masthead + le JSON-LD restent chrome de route.

import { AUDIT_BOOKING_HREF } from '../../data/conversion';
import type { CollectionEntry } from 'astro:content';
import { defineTemplate, type TemplateContext } from '@waimia/ds-kernel/templates';
import type { SectionByType, SectionData } from '@waimia/ds-kernel';
import { localizeHref } from '../i18n';
import { meshForSecteur } from '../internal-mesh';
import { secteurHeroIllustration } from '../hero-illustrations';

/** Frontmatter typé d'un secteur (source de vérité = schéma `secteurs` de content.config.ts). */
export type SectorData = CollectionEntry<'secteurs'>['data'];

/**
 * Contexte de résolution du template `sector`. Étend `{ data, lang }` avec le slug (pathname)
 * et la grille de cas injectée (calcul async cross-collection au niveau route). Le MOTEUR
 * reste générique : ces extras sont un contrat app, pas kernel.
 */
export type SectorContext = TemplateContext<SectorData> & {
  /** Slug de la page (d.slug ?? entry.id), pour maillage + illustrations. */
  slug: string;
  /** Grille de cas `case-card-grid` injectée (sector-cases.ts, async). */
  caseGrid: SectionData;
};

// ── Sévérité dérivée par position (le frontmatter secteur ne porte pas de sévérité) :
//    le 1er pain = friction la plus structurante, dégradé ensuite. CMS-safe (3 à 6 items). ──
const SEVERITY_BY_INDEX = ['critical', 'high', 'high', 'medium', 'medium', 'low'] as const;

// ── Mapping workflow → illustration duotone réelle (variante -paper, fond clair).
//    Pool content-matched, assigné par index → 0 répétition dans une page (max 4 rangées). ──
const WORKFLOW_ILLUSTRATIONS = [
  { src: '/images/illustrations/ds/woman-computer-paper.webp', alt_fr: 'Illustration : poste de travail outillé', alt_en: 'Illustration: an equipped workstation' },
  { src: '/images/illustrations/ds/money-money-paper.webp', alt_fr: 'Illustration : flux de revenus', alt_en: 'Illustration: revenue flow' },
  { src: '/images/illustrations/ds/men-on-hand-paper.webp', alt_fr: 'Illustration : transmission entre équipes', alt_en: 'Illustration: handover between teams' },
  { src: '/images/illustrations/ds/chess-paper.webp', alt_fr: 'Illustration : pièces d\'échecs, stratégie', alt_en: 'Illustration: chess pieces, strategy' },
] as const;

// ── Illustrations PAR SECTEUR (skill waimia-illustration, 2026-10-05) : une métaphore par
//    workflow, dans l'ordre de `workflowsCible`. Le pool générique reste le fallback. ──
const ill = (slug: string, alt_fr: string, alt_en: string) => ({ src: `/images/illustrations/ds/${slug}-paper.webp`, alt_fr, alt_en });
const SECTOR_WORKFLOW_ILLUSTRATIONS: Record<string, ReadonlyArray<{ src: string; alt_fr: string; alt_en: string }>> = {
  batiment: [
    ill('batiment-demandes-triees', 'Des enveloppes tombent dans trois caisses de chantier, sous le regard d\'un homme', 'Envelopes drop into three site crates while a man watches'),
    ill('batiment-devis-jour-meme', 'Un artisan tend une feuille à deux clients devant une charpente en bois', 'A craftsman hands a sheet to two clients in front of a timber frame'),
    ill('batiment-avis-chantiers', 'Un homme sur une échelle accroche des tableaux de maisons sur un long mur', 'A man on a ladder hangs pictures of houses on a long wall'),
  ],
  'e-commerce': [
    ill('ecommerce-commandes-synchronisees', 'Un tapis roulant de colis relie un entrepôt à une camionnette sous un ciel bleu', 'A conveyor of parcels links a warehouse to a van under a blue sky'),
    ill('ecommerce-support-client', 'Une file de clients avec des colis passe devant un long guichet', 'A queue of customers with parcels passes a long desk'),
    ill('ecommerce-catalogue-a-jour', 'Un homme range une boîte avec une perche sur un immense mur d\'étagères', 'A man shelves a box with a pole on a huge wall of shelves'),
  ],
  'startup-logiciel': [
    ill('logiciel-demandes-routees', 'Des avions en papier volent vers un panneau indicateur à trois bras', 'Paper planes fly toward a three-armed signpost'),
    ill('logiciel-support-premier-niveau', 'La nuit, des visiteurs repartent avec une page d\'un livre géant servant de comptoir', 'At night, visitors leave with a page from a giant book used as a counter'),
    ill('logiciel-prospection-cible', 'Depuis une falaise, des enveloppes s\'envolent vers trois îles sur une mer bleue', 'From a cliff, envelopes fly toward three islands on a blue sea'),
  ],
};

// ── DÉ-TEMPLATISATION (décision 7, audit SEO final) · variantes PAR SECTEUR des blocs
//    injectés autrement identiques entre sœurs (feature-zigzag lede + corps de rangée,
//    sous-titre du climax CTA). Le défaut générique reste le FALLBACK ci-dessous → 0
//    régression sur les secteurs noindex, qui ne sont pas cadrés ici. Chaque tableau
//    `workflowBodies_fr` est indexé sur `workflowsCible` du frontmatter (même ordre). ──
const SECTOR_COPY: Record<string, {
  zigzagLede_fr: string; zigzagLede_en: string;
  ctaSubtitle_fr: string; ctaSubtitle_en: string;
  workflowBodies_fr: string[]; workflowBodies_en: string[];
}> = {
  agence: {
    zigzagLede_fr: "Une agence vend sa façon de penser : nous outillons ce qui la montre, ce qui accélère la production et ce qui nourrit les briefs. Vos créatifs gardent la main sur le rendu.",
    zigzagLede_en: 'An agency sells how it thinks: we tool what shows it, what speeds up production and what feeds the briefs. Your creatives keep control of the output.',
    ctaSubtitle_fr: "Nous regardons en 45 minutes un projet IA que vos clients vous demandent, et nous vous disons ce que nous pouvons fabriquer pour vous en marque blanche.",
    ctaSubtitle_en: 'We look in 45 minutes at an AI project your clients are asking you for, and tell you what we can build for you in white label.',
    workflowBodies_fr: [
      "Vos cas, votre méthode et vos démonstrations sur un site que l'équipe met à jour sans développeur. Un prospect voit ce que vous faites avant de vous appeler.",
      "Déclinaisons, adaptations de formats, premières versions : l'IA prépare à partir de votre charte et de vos exemples validés, vos créatifs reprennent et signent.",
      "Un agent suit les sources de vos clients (actualité, concurrents, publications) et prépare une note avant chaque brief. Vous arrivez en réunion avec le contexte déjà lu.",
    ],
    workflowBodies_en: [
      'Your cases, method and demos on a site your team updates without a developer. A prospect sees what you do before calling.',
      'Variations, format adaptations, first drafts: AI prepares them from your brand guide and approved examples, your creatives take over and sign off.',
      "An agent follows your clients' sources (news, competitors, publications) and prepares a note before each brief. You walk into the meeting with the context already read.",
    ],
  },
  conseil: {
    zigzagLede_fr: "Un cabinet vend son expertise et sa mémoire : nous outillons ce qui les rend visibles et réutilisables, sans exposer les dossiers de vos clients.",
    zigzagLede_en: "A consulting firm sells its expertise and its memory: we tool what makes them visible and reusable, without exposing your clients' files.",
    ctaSubtitle_fr: "Montrez à l'écran une demande et un livrable, noms masqués, sans rien nous envoyer. Après 45 minutes, vous recevez par écrit ce qui peut être préparé avant que le consultant s'en saisisse.",
    ctaSubtitle_en: 'Show us one request and one deliverable on your screen, names hidden, with nothing sent to us. After 45 minutes, you receive in writing what can be prepared before a consultant picks it up.',
    workflowBodies_fr: [
      "Votre démarche expliquée pas à pas et des cas anonymisés que vous validez un par un. Le site parle comme vos consultants, sans révéler qui sont vos clients.",
      "Chaque demande passe par quelques questions (taille, enjeu, délai, budget) avant d'arriver chez vous. Vous ne prenez l'appel qu'une fois le besoin compris.",
      "Propositions, rapports et notes de mission indexés avec leurs droits d'accès : un consultant retrouve en une question ce que le cabinet a déjà écrit sur un sujet.",
      "Recherche documentaire, synthèse de sources, premier jet de livrable : l'agent prépare, cite ses sources et laisse la conclusion au consultant.",
    ],
    workflowBodies_en: [
      'Your approach explained step by step and anonymised cases you approve one by one. The site speaks like your consultants without revealing who your clients are.',
      'Each request goes through a few questions (size, stakes, timing, budget) before it reaches you. You take the call only once the need is understood.',
      'Proposals, reports and engagement notes indexed with their access rights: a consultant finds in one question what the firm has already written on a topic.',
      'Desk research, source synthesis, first draft of a deliverable: the agent prepares, cites its sources and leaves the conclusion to the consultant.',
    ],
  },
  esn: {
    zigzagLede_fr: "Une ESN recrute et vend des compétences : nous outillons ce qui les prouve en ligne, puis l'usage de l'IA chez vos consultants, avec un cadre.",
    zigzagLede_en: 'An IT services firm hires and sells skills: we tool what proves them online, then AI use among your consultants, with a framework.',
    ctaSubtitle_fr: "Racontez-nous une réponse à appel d'offres, du dépôt au dossier envoyé, sans nommer le client ni ouvrir le cahier des charges. Après 45 minutes, vous recevez par écrit ce qu'un agent peut préparer et ce qui doit rester à une personne.",
    ctaSubtitle_en: 'Tell us about one tender response, from the notice to the file sent, without naming the client or opening the specifications. After 45 minutes, you receive in writing what an agent can prepare and what must stay with a person.',
    workflowBodies_fr: [
      "Les projets, la stack et la façon de travailler racontés par vos équipes. Un candidat sait à quoi ressemblera sa mission avant le premier entretien.",
      "Des cas détaillés et des articles techniques écrits avec vos consultants, publiés sans passer par un développeur. Vos commerciaux ont une page à envoyer pour chaque compétence.",
      "Claude Code installé chez les consultants qui le veulent, avec des règles d'accès au code client et une revue humaine avant chaque livraison.",
      "Un référent IA interne recense les tâches répétitives (comptes rendus, staffing, reporting) ; les agents les prennent une par une, avec validation.",
    ],
    workflowBodies_en: [
      'Projects, stack and ways of working told by your teams. A candidate knows what the assignment will look like before the first interview.',
      'Detailed cases and technical articles written with your consultants, published without a developer. Your sales team has a page to send for each skill.',
      "Claude Code installed for the consultants who want it, with access rules for client code and human review before each delivery.",
      'An internal AI lead lists the repetitive tasks (minutes, staffing, reporting); agents take them on one by one, with approval.',
    ],
  },
  'industrie-logistique': {
    zigzagLede_fr: "Un industriel vend des capacités et des délais tenus : nous outillons ce qui les montre aux acheteurs, ce qui capte leurs demandes, ce qui retrouve la bonne fiche technique et ce qui fait circuler les commandes jusqu'à l'expédition.",
    zigzagLede_en: 'A manufacturer sells capabilities and kept deadlines: we tool what shows them to buyers, captures their requests, finds the right technical sheet and moves orders through to shipping.',
    ctaSubtitle_fr: "Nous regardons vos demandes de prix, votre documentation technique et vos flux de commandes en 45 minutes, et nous vous disons ce qui peut être chiffré, retrouvé ou automatisé plus vite.",
    ctaSubtitle_en: 'We look at your price requests, technical documentation and order flows in 45 minutes, and tell you what can be quoted, found or automated faster.',
    workflowBodies_fr: [
      "Procédés, parc machine, tolérances et certifications présentés comme un acheteur les cherche. Il sait si vous pouvez faire la pièce avant d'envoyer son plan.",
      "Demandes de prix et appels d'offres arrivent dans une seule file, avec plan, quantités et échéance extraits. Le chargé d'affaires voit d'abord celles qui correspondent à vos capacités.",
      "Fiches techniques, gammes, procédures qualité : réunies et interrogeables en langage courant, avec la référence du document source à chaque réponse.",
      "Une commande passe de l'ERP au stock, au transporteur et à la facture sans copier-coller. Si une étape échoue, une alerte part avant que le client ne s'en aperçoive ; le reporting hebdomadaire se remplit depuis les mêmes sources.",
    ],
    workflowBodies_en: [
      'Processes, machine park, tolerances and certifications presented the way a buyer looks for them. They know whether you can make the part before sending the drawing.',
      'Price requests and tenders land in a single queue, with drawing, quantities and deadline extracted. The account manager sees first the ones that match your capabilities.',
      'Technical sheets, routings, quality procedures: gathered and searchable in plain language, with the source document reference in every answer.',
      'An order moves from the ERP to stock, the carrier and the invoice with no copy-paste. If a step fails, an alert goes out before the customer notices; the weekly report fills itself from the same sources.',
    ],
  },
  batiment: {
    zigzagLede_fr: 'Nous outillons ce qui fait signer : capter la demande, chiffrer vite, relancer, faire parler les chantiers finis. Branché sur vos outils, tenu par votre équipe.',
    zigzagLede_en: 'We tool what gets quotes signed: capture the request, quote fast, follow up, let finished jobs speak. Wired to your tools, run by your team.',
    ctaSubtitle_fr: 'Nous regardons vos demandes entrantes et vos devis en 45 minutes, et nous vous disons vite ce qui s\'automatise.',
    ctaSubtitle_en: 'We look at your inbound requests and quotes in 45 minutes, and tell you quickly what can be automated.',
    workflowBodies_fr: [
      'Formulaire, email, message vocal transcrit : chaque demande arrive dans une liste unique, avec le type de travaux, la commune, le budget et l\'urgence. Vous rappelez d\'abord celles qui valent le déplacement.',
      'Les prestations courantes sont pré-chiffrées à partir de votre grille de prix. Vous ajustez, vous validez, le devis part le jour même depuis votre outil habituel. L\'IA prépare, vous décidez du prix.',
      'Relance automatique à J+3 puis à J+10 tant que le client n\'a pas répondu, puis demande d\'avis Google une fois le chantier réceptionné. Vous n\'avez plus à y penser.',
    ],
    workflowBodies_en: [
      'Form, email, transcribed voicemail: every request lands in a single list, with type of work, town, budget and urgency. You call back first the ones worth the trip.',
      'Standard services are pre-priced from your price list. You adjust, you approve, the quote goes out the same day from your usual tool. AI prepares, you set the price.',
      'Automatic follow-up on day 3 then day 10 while the client has not replied, then a Google review request once the job is handed over. You no longer have to think about it.',
    ],
  },
  'e-commerce': {
    zigzagLede_fr: 'Nous automatisons l\'arrière-boutique, pas la vitrine : commandes, support, catalogue. Branché sur votre boutique actuelle, sans migration imposée.',
    zigzagLede_en: 'We automate the back office, not the storefront: orders, support, catalogue. Wired to your current shop, no forced migration.',
    ctaSubtitle_fr: 'Nous suivons une commande et une question client chez vous en 45 minutes, et nous vous disons vite ce qui s\'automatise.',
    ctaSubtitle_en: 'We follow an order and a customer question in 45 minutes, and tell you quickly what can be automated.',
    workflowBodies_fr: [
      'Chaque commande part de la boutique vers la facturation, le stock et le transporteur sans copier-coller. Si une étape échoue, une alerte arrive avant que le client ne s\'en aperçoive.',
      'Un agent prépare la réponse aux questions récurrentes depuis vos vraies sources : suivi de colis, conditions de retour, délais. Une personne la valide avant l\'envoi ; ce qu\'il ne sait pas traiter part à l\'équipe avec le contexte déjà rempli.',
      'Les fiches produits sont complétées et mises en forme à partir des données fournisseurs, puis relues avant publication. Vos nouveautés sont en ligne quand elles arrivent en stock.',
    ],
    workflowBodies_en: [
      'Every order flows from the shop to invoicing, stock and the carrier with no copy-paste. If a step fails, an alert arrives before the customer notices.',
      'An agent prepares the answer to recurring questions from your real sources: parcel tracking, return terms, lead times. A person approves it before it is sent; what the agent cannot handle goes to the team with the context already filled in.',
      'Product pages are completed and formatted from supplier data, then reviewed before publishing. New products are online when they arrive in stock.',
    ],
  },
  'liberal-independant': {
    zigzagLede_fr: 'Nous construisons l\'autorité, pas la brochure : être trouvé sur vos requêtes métier, rassurer, ouvrir un contact simple. Un actif qui vous appartient, hors plateformes.',
    zigzagLede_en: 'We build authority, not a brochure: get found on your trade queries, reassure, open a simple contact. An asset you own, off-platform.',
    ctaSubtitle_fr: 'Racontez-nous un dossier, de l\'ouverture à la facture, sans nommer le client ni montrer de pièce. Après 45 minutes, vous recevez par écrit les tâches qui peuvent sortir de vos soirées.',
    ctaSubtitle_en: 'Tell us about one file, from opening to invoice, without naming the client or showing any document. After 45 minutes, you receive in writing which tasks can leave your evenings.',
    workflowBodies_fr: [
      'Un site qui prouve votre expertise plutôt qu\'une fiche d\'annuaire interchangeable : votre angle, vos publications, vos références. Il travaille pendant vos rendez-vous.',
      'Être trouvé sur vos requêtes métier sur Google, et cité dans les réponses des moteurs IA où une part croissante de vos clients cherche désormais un nom.',
      'Un chemin de contact clair, sans formulaire à rallonge ni intermédiaire qui prend sa commission. Le prospect vous joint directement, quand il est décidé.',
    ],
    workflowBodies_en: [
      'A site that proves your expertise rather than an interchangeable directory listing: your angle, your publications, your references. It works while you are in meetings.',
      'Get found on your trade queries on Google, and cited in AI engine answers where a growing share of your clients now look for a name.',
      'A clear contact path, no endless form and no intermediary taking a cut. The prospect reaches you directly, the moment they have decided.',
    ],
  },
  therapeutes: {
    zigzagLede_fr: 'Nous travaillons la confiance et le créneau, pas le décor : expliquer votre approche, rassurer, rendre la prise de rendez-vous évidente. Sans dépendre d\'une plateforme.',
    zigzagLede_en: 'We work trust and the booking slot, not the decor: explain your approach, reassure, make booking obvious. Without depending on a platform.',
    ctaSubtitle_fr: 'En 45 minutes, nous reprenons les appels d\'une semaine type, nous listons les données qu\'un assistant verrait et nous vous disons ce qui peut s\'automatiser.',
    ctaSubtitle_en: 'In 45 minutes, we go through the calls of a typical week, list the data an assistant would see and tell you what can be automated.',
    workflowBodies_fr: [
      'Votre approche expliquée sans jargon, votre cadre, vos avis : le nouveau patient hésitant est rassuré avant le premier échange, là où la décision se prend.',
      'Des créneaux visibles et réservables en quelques clics. Fini le téléphone qui sonne dans le vide et les allers-retours par mail qui découragent.',
      'Ressortir sur la recherche locale et la fiche Google, avec les avis en évidence. C\'est là que le patient choisit un praticien près de chez lui.',
    ],
    workflowBodies_en: [
      'Your approach explained without jargon, your setting, your reviews: the hesitant new patient is reassured before the first exchange, where the decision is made.',
      'Visible slots, bookable in a few clicks. No more calls going unanswered and discouraging email back-and-forth.',
      'Surface on local search and the Google listing, with reviews up front. That is where the patient picks a practitioner near them.',
    ],
  },
  'startup-logiciel': {
    zigzagLede_fr: 'Nous outillons le trajet du revenu : la demande, le support, la prospection. Branché sur votre CRM et votre documentation, transféré à votre équipe.',
    zigzagLede_en: 'We tool the revenue path: the request, support, prospecting. Wired to your CRM and documentation, handed over to your team.',
    ctaSubtitle_fr: 'Racontez-nous le trajet d\'une demande de démo, sans nommer le prospect. Après 45 minutes, vous recevez par écrit l\'endroit où elle se perd.',
    ctaSubtitle_en: 'Tell us the path of one demo request, without naming the prospect. After 45 minutes, you receive in writing where it gets lost.',
    workflowBodies_fr: [
      'Chaque demande de démonstration crée une fiche dans le CRM, enrichie, notée et affectée au bon interlocuteur le jour même. Le prospect reçoit un créneau, pas un simple accusé de réception.',
      'Un agent répond aux questions de prise en main depuis votre documentation et ouvre un ticket propre pour le reste. L\'équipe produit ne voit plus que ce qui demande vraiment un humain.',
      'Des séquences régulières vers vos comptes cibles, personnalisées à partir de signaux publics, avec les réponses qui remontent dans le CRM. Le suivi des comptes ne dépend plus des creux de l\'agenda.',
    ],
    workflowBodies_en: [
      'Every demo request creates a CRM record, enriched, scored and assigned to the right person the same day. The prospect gets a slot, not just an acknowledgement.',
      'An agent answers onboarding questions from your documentation and opens a clean ticket for the rest. The product team only sees what truly needs a human.',
      'Regular sequences to your target accounts, personalised from public signals, with replies flowing back into the CRM. The pipeline no longer depends on the founder\'s calendar.',
    ],
  },
};

// ── DÉFAUT PARTAGÉ · 5 stades de maturité IA (génériques, crédibles, sentence case).
//    S'affiche toujours (jamais de fausse donnée client chiffrée). ──
const defaultDiagnosticStages = [
  {
    title_fr: 'Exploration',
    title_en: 'Exploration',
    body_fr: "Curiosité sans passage à l'action. Aucun outil IA en routine, données peu structurées. On se demande encore ce que l'IA pourrait changer concrètement.",
    body_en: 'Curiosity without action. No AI tool in routine use, loosely structured data. You are still wondering what AI could concretely change.',
    phase_fr: 'Niveau 1',
    phase_en: 'Level 1',
  },
  {
    title_fr: 'Expérimentation',
    title_en: 'Experimentation',
    body_fr: "Quelques personnes utilisent un assistant, sans cadre ni objectif partagé. Des essais isolés, aucun cas d'usage encore tenu en production.",
    body_en: 'A few people use an assistant, with no shared frame or goal. Isolated trials, no use case held in production yet.',
    phase_fr: 'Niveau 2',
    phase_en: 'Level 2',
  },
  {
    title_fr: 'Adoption',
    title_en: 'Adoption',
    body_fr: "Une à trois automatisations en service, avec des résultats mesurés. Premières formations, données en partie structurées. L'IA produit de la valeur sur un périmètre cadré.",
    body_en: 'One to three automations in service, with measured results. First training, partly structured data. AI produces value on a framed scope.',
    phase_fr: 'Niveau 3',
    phase_en: 'Level 3',
  },
  {
    title_fr: 'Intégration',
    title_en: 'Integration',
    body_fr: "L'IA est branchée sur vos process principaux. Gouvernance posée, équipes formées, mesure systématique. Le déploiement passe à l'échelle.",
    body_en: 'AI is wired into your main processes. Governance in place, trained teams, systematic measurement. Deployment scales up.',
    phase_fr: 'Niveau 4',
    phase_en: 'Level 4',
  },
  {
    title_fr: 'Transformation',
    title_en: 'Transformation',
    body_fr: "L'IA est au cœur du métier et procure un avantage durable. Vos logiciels se parlent, et l'équipe les améliore mois après mois. Le très petit nombre d'entreprises au sommet.",
    body_en: 'AI sits at the heart of the trade and gives a lasting edge. Full stack, continuous iteration. The very few companies at the top.',
    phase_fr: 'Niveau 5',
    phase_en: 'Level 5',
  },
];

// ── TITRES PAR SECTEUR · la section des difficultés et la bande d'engagements nomment le métier de la
//    page, au lieu d'un intitulé d'atelier commun aux 15 (« Là où ça bloque. », « Réassurance »). ──
const SECTOR_TITLES: Record<string, { pains_fr: string; pains_en: string; public_fr: string; public_en: string }> = {
  agence: {
    pains_fr: 'Ce qui bloque une agence à qui l\'on demande de l\'IA.', pains_en: 'What holds back an agency when clients ask for AI.',
    public_fr: 'les agences', public_en: 'agencies',
  },
  batiment: {
    pains_fr: 'Ce qui fait perdre des chantiers à un artisan.', pains_en: 'What costs a craftsman jobs.',
    public_fr: 'les artisans du bâtiment', public_en: 'craftsmen',
  },
  comptabilite: {
    pains_fr: 'Ce qui prend du temps dans un cabinet comptable.', pains_en: 'What takes up time in an accounting firm.',
    public_fr: 'les cabinets comptables', public_en: 'accounting firms',
  },
  conseil: {
    pains_fr: 'Ce qui éloigne vos consultants du conseil.', pains_en: 'What keeps your consultants away from advising.',
    public_fr: 'les cabinets de conseil', public_en: 'consulting firms',
  },
  'e-commerce': {
    pains_fr: 'Ce qui fait perdre du temps à une boutique en ligne.', pains_en: 'What costs an online shop time.',
    public_fr: 'les boutiques en ligne', public_en: 'online shops',
  },
  esn: {
    pains_fr: 'Ce qui ralentit une ESN, de l\'appel d\'offres à l\'usage de l\'IA.', pains_en: 'What slows down an IT services firm, from tenders to AI use.',
    public_fr: 'les ESN', public_en: 'IT services firms',
  },
  formation: {
    pains_fr: 'Ce qui alourdit le travail d\'un organisme de formation.', pains_en: 'What weighs on a training provider.',
    public_fr: 'les organismes de formation', public_en: 'training providers',
  },
  immobilier: {
    pains_fr: 'Ce qui se perd dans une agence immobilière.', pains_en: 'What gets lost in an estate agency.',
    public_fr: 'les agences immobilières', public_en: 'estate agencies',
  },
  'industrie-logistique': {
    pains_fr: 'Ce qui freine une PME industrielle, du site web à l\'ERP.', pains_en: 'What holds back an industrial SMB, from the website to the ERP.',
    public_fr: 'les PME industrielles', public_en: 'industrial SMBs',
  },
  juridique: {
    pains_fr: 'Ce qui pèse sur un cabinet d\'avocats ou une étude notariale.', pains_en: 'What weighs on a law firm or a notary\'s office.',
    public_fr: 'les avocats et les notaires', public_en: 'lawyers and notaries',
  },
  'liberal-independant': {
    pains_fr: 'Ce qui prend vos soirées quand vous exercez seul.', pains_en: 'What takes up your evenings when you work alone.',
    public_fr: 'les indépendants', public_en: 'independent professionals',
  },
  'rh-recrutement': {
    pains_fr: 'Ce qui ralentit un recrutement, et ce qui vous engage.', pains_en: 'What slows down hiring, and what you answer for.',
    public_fr: 'les recruteurs', public_en: 'recruiters',
  },
  'services-b2b': {
    pains_fr: 'Ce qui retarde vos devis et vos relances.', pains_en: 'What delays your quotes and follow-ups.',
    public_fr: 'les sociétés de services', public_en: 'service companies',
  },
  'startup-logiciel': {
    pains_fr: 'Ce qui freine une startup ou un éditeur de logiciel.', pains_en: 'What holds back a startup or a software vendor.',
    public_fr: 'les éditeurs de logiciel', public_en: 'software vendors',
  },
  therapeutes: {
    pains_fr: 'Ce que le téléphone coûte à un thérapeute.', pains_en: 'What the phone costs a therapist.',
    public_fr: 'les thérapeutes', public_en: 'therapists',
  },
};
const DEFAULT_TITLES = {
  pains_fr: 'Ce qui vous fait perdre du temps.', pains_en: 'What costs you time.',
  public_fr: 'les PME', public_en: 'SMBs',
};

// ── DÉFAUT PARTAGÉ · stack Waimia (2 groupes : modèles Claude + intégration/infra).
//    Génériques, vrais composants de la stack, jamais de claim client chiffré. ──
const defaultStackPills = [
  { label_fr: 'Claude Opus', label_en: 'Claude Opus', kind: 'primary' as const },
  { label_fr: 'Claude Sonnet', label_en: 'Claude Sonnet', kind: 'primary' as const },
  { label_fr: 'Branchements vers vos logiciels (MCP)', label_en: 'Connections to your software (MCP)', kind: 'open' as const },
  { label_fr: 'Fichier clients (CRM) et e-mail', label_en: 'Customer records (CRM) and email', kind: 'neutral' as const },
  { label_fr: 'PostgreSQL', label_en: 'PostgreSQL', kind: 'open' as const },
  { label_fr: 'Vercel', label_en: 'Vercel', kind: 'neutral' as const },
  { label_fr: 'Journal d\'audit', label_en: 'Audit trail', kind: 'open' as const },
];

// ── DÉFAUT PARTAGÉ · badges de réassurance finale (génériques, pas de claim non détenu). ──
const defaultTrustBadges = [
  // Pivot IA 2026-10 : uniquement le référencement détenu + des engagements factuels.
  // Retirés : « Claude certified », « AI Act ready », « RGPD », « ISO 27001 » (non détenus).
  { glyph: '◉', label_fr: 'Activateur France Num', label_en: 'France Num activator' },
  { glyph: '✓', label_fr: 'Audit gratuit de 45 min', label_en: 'Free 45-min audit' },
  { glyph: '⚿', label_fr: 'Code et workflows transférés', label_en: 'Code and workflows handed over' },
  { glyph: '⚖', label_fr: 'Validation humaine sur les actions sensibles', label_en: 'Human validation on sensitive actions' },
];

// ── Illustration duotone de la prose (habillage editorial) · pool DISJOINT du pool
//    workflow : 0 répétition dans la page. Assignée par slug (content-matched), 1 figure/page. ──
const PROSE_ILLUSTRATIONS: Record<string, { src: string; alt_fr: string; alt_en: string }> = {
  agence: { src: '/images/illustrations/ds/man-and-woman-hi-paper.webp', alt_fr: 'Illustration : deux personnes se saluent, collaboration', alt_en: 'Illustration: two people greeting, collaboration' },
  batiment: { src: '/images/illustrations/ds/gentleman-craftsman-go-work-paper.webp', alt_fr: 'Illustration : artisan en route vers le chantier', alt_en: 'Illustration: a craftsman heading to work' },
  comptabilite: { src: '/images/illustrations/ds/money-in-the-pig-paper.webp', alt_fr: 'Illustration : tirelire, gestion des chiffres', alt_en: 'Illustration: piggy bank, managing the numbers' },
  conseil: { src: '/images/illustrations/ds/woman-and-people-paper.webp', alt_fr: 'Illustration : une intervenante face a un groupe', alt_en: 'Illustration: a speaker facing a group' },
  'e-commerce': { src: '/images/illustrations/ds/fruits-paper.webp', alt_fr: 'Illustration : etal de produits', alt_en: 'Illustration: a display of products' },
  esn: { src: '/images/illustrations/ds/computer-health-paper.webp', alt_fr: 'Illustration : poste informatique sain, services IT', alt_en: 'Illustration: a healthy workstation, IT services' },
  formation: { src: '/images/illustrations/ds/super-girl-paper.webp', alt_fr: 'Illustration : montee en competence', alt_en: 'Illustration: building up skills' },
  'industrie-logistique': { src: '/images/illustrations/ds/no-no-yes-paper.webp', alt_fr: 'Illustration : controle qualite, tri des options', alt_en: 'Illustration: quality control, sorting options' },
  'liberal-independant': { src: '/images/illustrations/ds/pretty-woman-paper.webp', alt_fr: 'Illustration : professionnelle independante', alt_en: 'Illustration: an independent professional' },
  'services-b2b': { src: '/images/illustrations/ds/band-showing-tv-paper.webp', alt_fr: 'Illustration : demonstration face a un public', alt_en: 'Illustration: a demonstration in front of an audience' },
};
const DEFAULT_PROSE_ILLUSTRATION = { src: '/images/illustrations/ds/style-8-paper.webp', alt_fr: 'Illustration de marque', alt_en: 'Brand illustration' };

/**
 * Workflows câblés (feature-zigzag) : 1 rangée par workflow cible (max 4), média réel.
 * Le frontmatter ne porte que le libellé du workflow ; le corps décrit l'approche Waimia
 * (générique, crédible, jamais de chiffre client inventé). Dé-templatisé par secteur.
 */
function workflowRowsFor(data: SectorData, slug: string) {
  const sectorCopy = SECTOR_COPY[slug];
  const pool = SECTOR_WORKFLOW_ILLUSTRATIONS[slug] ?? WORKFLOW_ILLUSTRATIONS;
  return data.workflowsCible.slice(0, 4).map((wf, i) => {
    const img = pool[i % pool.length];
    return {
      kicker_fr: String(i + 1).padStart(2, '0'),
      kicker_en: String(i + 1).padStart(2, '0'),
      h3_fr: wf.charAt(0).toUpperCase() + wf.slice(1),
      h3_en: wf.charAt(0).toUpperCase() + wf.slice(1),
      body_fr: sectorCopy?.workflowBodies_fr[i] ?? "Nous branchons cette tâche sur vos outils actuels, avec votre équipe. Tout reste lisible et modifiable : vous gardez la main.",
      body_en: sectorCopy?.workflowBodies_en[i] ?? 'We connect this task to your current tools, with your team. Everything stays readable and editable: you keep control.',
      media_src: img.src,
      media_alt_fr: img.alt_fr,
      media_alt_en: img.alt_en,
    };
  });
}

export const sectorTemplate = defineTemplate<SectorContext>({
  id: 'sector',
  sections: [
    // 1 · hero-sector variante editorial (masthead single-colonne, directive Simon 2026-06-29)
    {
      id: 'hero',
      build: ({ data, lang, slug }) => ({
        type: 'hero-sector',
        background: 'paper',
        hero_variant: 'editorial',
        dept_fr: 'Secteur',
        dept_en: 'Sector',
        h1_fr: data.title_fr,
        h1_en: data.title_en,
        lead_fr: data.description_fr,
        lead_en: data.description_en,
        tags: (data.kpis_fr ?? []).slice(0, 3).map((label, i) => ({
          label_fr: label,
          label_en: (data.kpis_en ?? [])[i] ?? label,
        })),
        cta: {
          label_fr: data.ctaPrimary_fr,
          label_en: data.ctaPrimary_en,
          href: AUDIT_BOOKING_HREF,
          variant: 'primary',
        },
        cta_secondary: {
          label_fr: 'Voir les cas clients',
          label_en: 'See case studies',
          href: localizeHref('/cas-clients', lang),
          variant: 'ghost',
        },
        // Habillage editorial : illustration hero content-matched, DISJOINTE de la figure
        // de prose et du pool workflow de cette page (0 doublon page).
        illustration: secteurHeroIllustration(slug),
      } satisfies SectionByType<'hero-sector'>),
    },

    // 2 · pain-severity-list (ink) · friction, bascule contraste tôt
    {
      id: 'pains',
      build: ({ data, slug }) => ({
        type: 'pain-severity-list',
        background: 'ink',
        kicker_fr: 'Les difficultés',
        kicker_en: 'The difficulties',
        h2_fr: (SECTOR_TITLES[slug] ?? DEFAULT_TITLES).pains_fr,
        h2_en: (SECTOR_TITLES[slug] ?? DEFAULT_TITLES).pains_en,
        items: data.pains_fr.slice(0, 6).map((p, i) => ({
          severity: SEVERITY_BY_INDEX[i] ?? 'medium',
          title_fr: p.title,
          title_en: data.pains_en[i]?.title ?? p.title,
          desc_fr: p.body,
          desc_en: data.pains_en[i]?.body ?? p.body,
        })),
      } satisfies SectionByType<'pain-severity-list'>),
    },

    // 3 · feature-zigzag (paper) · ce que Waimia câble · CONDITIONNEL (>= 2 workflows)
    {
      id: 'workflows',
      when: ({ data, slug }) => workflowRowsFor(data, slug).length >= 2,
      build: ({ data, slug }) => {
        const sectorCopy = SECTOR_COPY[slug];
        return {
          type: 'feature-zigzag',
          background: 'paper',
          kicker_fr: 'Ce que nous mettons en place',
          kicker_en: 'What we set up',
          h2_fr: 'Ce qui change <i>au quotidien</i>.',
          h2_en: 'What changes <i>day to day</i>.',
          lede_fr: sectorCopy?.zigzagLede_fr ?? 'Nous mettons en place ce qui compte pour votre métier, relié à vos outils actuels et repris ensuite par votre équipe.',
          lede_en: sectorCopy?.zigzagLede_en ?? 'We set up what matters for your trade, connected to your current tools and then taken over by your team.',
          rows: workflowRowsFor(data, slug),
        } satisfies SectionByType<'feature-zigzag'>;
      },
    },

    // 3 bis · method-timeline (paper-2) · déroulé d'engagement · CONDITIONNEL (`methodSteps`)
    {
      id: 'method',
      when: ({ data }) => (data.methodSteps?.length ?? 0) >= 3,
      build: ({ data }) => ({
        type: 'method-timeline',
        background: 'paper-2',
        kicker_fr: 'Déroulé',
        kicker_en: 'How it runs',
        h2_fr: 'Comment nous travaillons, étape par étape.',
        h2_en: 'How we work, step by step.',
        steps: data.methodSteps ?? [],
      } satisfies SectionByType<'method-timeline'>),
    },

    // 4 · metric-callout-band (paper-2) · preuve marché chiffrée · CONDITIONNEL
    {
      id: 'market',
      when: ({ data }) => data.metricsHero.length > 0,
      build: ({ data }) => ({
        type: 'metric-callout-band',
        background: 'paper-2',
        context_fr: 'Chiffres de marché issus de sources tierces, nommées plus bas. Ce ne sont pas des résultats de nos clients.',
        context_en: 'Market figures from third-party sources, named below. These are not our clients\' results.',
        metrics: data.metricsHero.slice(0, 3).map((m) => ({
          value: m.value,
          label_fr: m.label_fr,
          label_en: m.label_en,
        })),
      } satisfies SectionByType<'metric-callout-band'>),
    },

    // 5 · grille de cas injectée (paper) · preuve client (état vide géré dans le composant)
    {
      id: 'cases',
      build: ({ caseGrid }) => ({ ...caseGrid, background: 'paper' }) as SectionData,
    },

    // 5 bis · offre et prix (sections cataloguées portées par la donnée, ex. pricing-cards).
    //    Quand un secteur porte son offre, elle remplace le diagnostic générique (intention
    //    commerciale : le prix et le premier livrable plutôt qu'une grille de maturité).
    {
      id: 'offer',
      when: ({ data }) => (data.offer_sections?.length ?? 0) > 0,
      build: ({ data }) => (data.offer_sections ?? []) as SectionData[],
    },

    // 6 · diagnostic-stages (paper-2) · orientation « où en êtes-vous » · défaut partagé
    {
      id: 'diagnostic',
      when: ({ data }) => !(data.offer_sections?.length),
      build: () => ({
        type: 'diagnostic-stages',
        background: 'paper-2',
        kicker_fr: 'Les 5 niveaux',
        kicker_en: 'The 5 levels',
        h2_fr: 'Où en est <i>votre entreprise</i> ?',
        h2_en: 'Where does <i>your company</i> stand?',
        lede_fr: 'Les référentiels convergent vers cinq niveaux. Situez-vous franchement : surestimer son niveau nuit à la suite.',
        lede_en: 'Frameworks converge on five levels. Place yourself honestly: overestimating your level harms what follows.',
        stages: defaultDiagnosticStages,
      } satisfies SectionByType<'diagnostic-stages'>),
    },

    // 7 · tech-stack-band (paper-3) · réassurance technique · défaut partagé.
    //    Fond `paper-3` (preset catalogue `tech-stack-band--paper-3`) : ancre la bande stack
    //    dans le ton papier le plus dense et casse la seule adjacence même-fond de la page
    //    (tech-stack + editorial-prose étaient tous deux `paper` sur les 12 secteurs).
    {
      id: 'stack',
      build: () => ({
        type: 'tech-stack-band',
        background: 'paper-3',
        kicker_fr: 'Les outils',
        kicker_en: 'The tools',
        lead_fr: 'Des modèles Claude reliés à vos outils actuels par des connecteurs : pas de refonte quand un connecteur suffit.',
        lead_en: 'Claude models connected to your current tools through connectors: no rebuild when a connector is enough. Your data stays in your own accounts, and every action is logged.',
        pills: defaultStackPills,
      } satisfies SectionByType<'tech-stack-band'>),
    },

    // 8 · editorial-prose (paper) · corps de page GEO (PREMIER usage réel de html_fr).
    //    Émet la (les) section(s) du champ `body_sections` ; la figure duotone est dérivée
    //    du slug (habillage editorial, template concern) et posée sur la 1re prose (float droite).
    {
      id: 'prose',
      build: ({ data, slug }) => {
        const fig = PROSE_ILLUSTRATIONS[slug] ?? DEFAULT_PROSE_ILLUSTRATION;
        return (data.body_sections ?? []).map((p, i) => ({
          type: 'editorial-prose',
          ...(p.background ? { background: p.background } : {}),
          ...(p.maxWidth ? { maxWidth: p.maxWidth } : {}),
          // Float droite : la figure se niche en marge haute, le texte coule autour (desktop).
          ...(i === 0 ? { figures: [{ ...fig, side: 'right' as const }] } : {}),
          html_fr: p.html_fr,
          ...(p.html_en ? { html_en: p.html_en } : {}),
        } satisfies SectionByType<'editorial-prose'>));
      },
    },

    // 9 · faq-accordion (paper-2) · questions fréquentes · conditionnel (>= 2 items)
    {
      id: 'faq',
      when: ({ data }) => Array.isArray(data.faq_fr) && data.faq_fr.length >= 2,
      build: ({ data }) => ({
        type: 'faq-accordion',
        background: 'paper-2',
        kicker_fr: 'Questions fréquentes',
        kicker_en: 'Frequently asked',
        h2_fr: 'Ce que les dirigeants nous demandent.',
        h2_en: 'What leaders ask us.',
        open_first: true,
        items: (data.faq_fr ?? []).map((f, i) => ({
          q_fr: f.q,
          q_en: (data.faq_en ?? [])[i]?.q ?? f.q,
          a_fr: f.a,
          a_en: (data.faq_en ?? [])[i]?.a ?? f.a,
        })),
      } satisfies SectionByType<'faq-accordion'>),
    },

    // 10 · related-links (paper-3) · maillage interne · source unique internal-mesh
    {
      id: 'mesh',
      build: ({ slug, lang }) =>
        ({ ...meshForSecteur(slug, lang), background: 'paper-3' }) as unknown as SectionByType<'related-links'>,
    },

    // 11 · footer-cta-band (ink) · climax conversion · h2 avec fragment <i> (coloré accent)
    {
      id: 'cta',
      build: ({ data, lang, slug }) => {
        const sectorCopy = SECTOR_COPY[slug];
        return {
          type: 'footer-cta-band',
          background: 'ink',
          kicker_fr: 'Premier échange',
          kicker_en: 'First conversation',
          h2_fr: `${data.icp_fr} : nous regardons votre <i>quotidien</i>.`,
          h2_en: `${data.icp_en}: we look at your <i>daily work</i>.`,
          subtitle_fr: sectorCopy?.ctaSubtitle_fr ?? "Nous regardons votre contexte en 45 minutes, sur des exemples sans nom. Vous recevez par écrit ce qui peut s'automatiser.",
          subtitle_en: sectorCopy?.ctaSubtitle_en ?? 'We look at your context in 45 minutes, using examples without names. You receive in writing what can be automated.',
          buttons: [
            {
              label_fr: data.ctaPrimary_fr,
              label_en: data.ctaPrimary_en,
              href: AUDIT_BOOKING_HREF,
              variant: 'accent',
            },
          ],
        } satisfies SectionByType<'footer-cta-band'>;
      },
    },

    // 12 · trust-badges-band (paper-3) · réassurance finale · badges partagés, titre au nom du métier
    {
      id: 'trust',
      build: ({ slug }) => ({
        type: 'trust-badges-band',
        background: 'paper-3',
        variant: 'strip',
        kicker_fr: `Nos engagements envers ${(SECTOR_TITLES[slug] ?? DEFAULT_TITLES).public_fr}`,
        kicker_en: `Our commitments to ${(SECTOR_TITLES[slug] ?? DEFAULT_TITLES).public_en}`,
        badges: defaultTrustBadges,
      } satisfies SectionByType<'trust-badges-band'>),
    },
  ],
});
