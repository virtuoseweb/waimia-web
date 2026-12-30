// src/data/pricing.ts — Référentiel UNIQUE de la grille tarifaire Waimia (P0-1, ADR-003).
//
// Source de vérité figée (RECONCILIATION-REPORT addendum 2026-06-15, décision 4) :
//   grille 2 000 / 4 000 / 7 000 / 10 000 € + sur-mesure, plancher 2 000 € HT, audit gratuit.
//   Périme partout : « dès 1 500 € », « 6 à 25 k€ », « 7 900 € »,
//   « 8 000 € », « 5 à 20 k€ ». Toute page/section qui affiche un montant tire d'ICI.
//
// Honnêteté : ce sont des prix d'entrée indicatifs « à partir de », cadrés au diagnostic gratuit.
// 0 tiret cadratin U+2014 (rule 58). 0 valeur hardcodée dans les composants (rule 60) : la grille
// vit ici, les composants/pages consomment les helpers.

export type PricingTierId = 'essentiel' | 'standard' | 'avance' | 'systeme' | 'sur-mesure';

export interface PricingTier {
  /** id stable kebab-case */
  tier: PricingTierId;
  /** montant numérique en euros HT ; null pour le palier sur-mesure */
  price: number | null;
  /** période / nature de l'engagement (bilingue) */
  period: { fr: string; en: string };
  /** code devise ISO 4217 */
  currency: 'EUR';
  /** libellé court du palier (bilingue) */
  label?: { fr: string; en: string };
}

/** Plancher tarifaire affiché (« à partir de »). Source unique du « dès X € » du site. */
export const PRICE_FLOOR_EUR = 2000 as const;

/** Audit/diagnostic d'entrée : gratuit (décision 4). */
export const AUDIT_IS_FREE = true as const;

/** Grille canonique : 4 paliers chiffrés + sur-mesure. Ordre = montée en maturité. */
export const PRICING_GRID: readonly PricingTier[] = [
  {
    tier: 'essentiel',
    price: 2000,
    currency: 'EUR',
    period: { fr: 'à partir de · HT', en: 'from · excl. VAT' },
    label: { fr: 'Essentiel', en: 'Essential' },
  },
  {
    tier: 'standard',
    price: 4000,
    currency: 'EUR',
    period: { fr: 'indicatif · HT', en: 'indicative · excl. VAT' },
    label: { fr: 'Standard', en: 'Standard' },
  },
  {
    tier: 'avance',
    price: 7000,
    currency: 'EUR',
    period: { fr: 'indicatif · HT', en: 'indicative · excl. VAT' },
    label: { fr: 'Avancé', en: 'Advanced' },
  },
  {
    tier: 'systeme',
    price: 10000,
    currency: 'EUR',
    period: { fr: 'à partir de · HT', en: 'from · excl. VAT' },
    label: { fr: 'Système', en: 'System' },
  },
  {
    tier: 'sur-mesure',
    price: null,
    currency: 'EUR',
    period: { fr: 'sur devis', en: 'on quote' },
    label: { fr: 'Sur-mesure', en: 'Custom' },
  },
];

/** Format FR d'un montant euro avec espace insécable fin (« 2 000 € »). */
export function formatEur(value: number): string {
  return `${value.toLocaleString('fr-FR').replace(/ | |\s/g, ' ')} €`;
}

/** Format EN d'un montant euro (« €2,000 »). */
export function formatEurEn(value: number): string {
  return `€${value.toLocaleString('en-US')}`;
}

/** Étiquette plancher « à partir de 2 000 € HT » (bilingue). */
export const PRICE_FROM_LABEL = {
  fr: `à partir de ${formatEur(PRICE_FLOOR_EUR)} HT`,
  en: `from ${formatEurEn(PRICE_FLOOR_EUR)} excl. VAT`,
} as const;

/** Récupère un palier par id (helper de consommation). */
export function tierById(id: PricingTierId): PricingTier {
  const found = PRICING_GRID.find((t) => t.tier === id);
  if (!found) throw new Error(`pricing tier inconnu: ${id}`);
  return found;
}

/** Prix affichable d'un palier (« 2 000 € » ou « Sur devis »). */
export function tierPriceLabel(id: PricingTierId, lang: 'fr' | 'en' = 'fr'): string {
  const t = tierById(id);
  if (t.price === null) return lang === 'fr' ? 'Sur devis' : 'On quote';
  return lang === 'fr' ? formatEur(t.price) : formatEurEn(t.price);
}

// ─── Taux horaire et maintenance (décision Simon 2026-10) · SOURCE UNIQUE ────────────────
// Le taux horaire et les paliers de maintenance ne s'écrivent NULLE PART en dur : le contenu
// (JSON des collections, src/data/pages/tarifs.json) porte des jetons `{{prix.*}}`, résolus au
// chargement (loader des collections dans src/content.config.ts, et src/pages/tarifs.astro).
// Changer un prix = changer une valeur ici. Gate : `node scripts/check-pricing.mjs`.

/** Taux horaire unique, en euros HT : évolutions et interventions après la livraison. La réalisation, elle, est au prix du devis. */
export const HOURLY_RATE_EUR = 99 as const;

/** Paliers mensuels de maintenance, en euros HT par mois (ordre croissant). */
export const MAINTENANCE_TIERS_EUR = [99, 249, 449] as const;

/**
 * Frais d'hébergement compris dans chaque forfait de maintenance, en euros par mois (décision Simon du
 * 24 décembre 2026) : Vercel et base de données. Au-delà, le client paie le coût réel, sans marge.
 */
export const HOSTING_INCLUDED_EUR = { vercel: 20, base: 10 } as const;

// ─── Maintenance : contenu des trois paliers (précisions Simon 2026-10) · SOURCE UNIQUE ──
// Nom, résumé et lignes incluses de chaque palier. /tarifs, la page maintenance, la FAQ,
// /llms.txt et le JSON-LD `OfferCatalog` lisent ce tableau (directement ou par jetons).
// Rien n'est promis ici que Simon n'ait formulé : ni nombre de systèmes, ni pénalité.

export interface MaintenancePlan {
  /** Identifiant de jeton : p1, p2, p3. */
  id: 'p1' | 'p2' | 'p3';
  /** Forfait mensuel, en euros HT. */
  price: number;
  name: { fr: string; en: string };
  /** Résumé d'une phrase (FAQ, llms.txt, description de l'offre en JSON-LD). */
  summary: { fr: string; en: string };
  /** Lignes incluses, telles qu'affichées dans la grille. */
  includes: { fr: readonly string[]; en: readonly string[] };
}

export const MAINTENANCE_PLANS: readonly MaintenancePlan[] = [
  {
    id: 'p1',
    price: MAINTENANCE_TIERS_EUR[0],
    name: { fr: 'Suivi', en: 'Monitoring' },
    summary: {
      fr: `Analyse mensuelle, reporting et contrôle des coûts. Les interventions sont facturées ${HOURLY_RATE_EUR} € HT de l'heure.`,
      en: `Monthly analysis, reporting and cost control. Interventions are billed ${HOURLY_RATE_EUR} € ex VAT an hour.`,
    },
    includes: {
      fr: [
        'Analyse mensuelle',
        'Reporting',
        'Contrôle des coûts',
        `Interventions facturées ${HOURLY_RATE_EUR} € HT de l'heure`,
      ],
      en: [
        'Monthly analysis',
        'Reporting',
        'Cost control',
        `Interventions billed ${HOURLY_RATE_EUR} € ex VAT an hour`,
      ],
    },
  },
  {
    id: 'p2',
    price: MAINTENANCE_TIERS_EUR[1],
    name: { fr: 'Suivi et interventions', en: 'Monitoring and interventions' },
    summary: {
      fr: `Tout ce qui est inclus dans le palier à ${MAINTENANCE_TIERS_EUR[0]} €, plus 2 heures d'intervention par mois et un traitement des demandes en moins de 72 heures.`,
      en: `Everything in the ${MAINTENANCE_TIERS_EUR[0]} € tier, plus 2 hours of intervention a month and requests handled in under 72 hours.`,
    },
    includes: {
      fr: [
        `Tout le palier à ${MAINTENANCE_TIERS_EUR[0]} € : analyse mensuelle, reporting, contrôle des coûts`,
        "2 heures d'intervention par mois",
        'Demandes traitées en moins de 72 heures',
      ],
      en: [
        `Everything in the ${MAINTENANCE_TIERS_EUR[0]} € tier: monthly analysis, reporting, cost control`,
        '2 hours of intervention a month',
        'Requests handled in under 72 hours',
      ],
    },
  },
  {
    id: 'p3',
    price: MAINTENANCE_TIERS_EUR[2],
    name: { fr: 'Optimisation continue', en: 'Continuous optimisation' },
    summary: {
      fr: "Optimisation en continu ; nouveaux scénarios et nouvelles automatisations IA pertinentes pour votre activité, évolutions ; jusqu'à 5 heures d'intervention par mois ; priorité dans la file de traitement des erreurs, du débogage et de l'adaptation des scénarios aux nouvelles contraintes (nouveau modèle, nouvelles interfaces des applications tierces, etc.) ; intervention y compris le dimanche ; prise en charge des problèmes en moins de 24 heures.",
      en: 'Continuous optimisation; new scenarios and new AI automations relevant to your business, upgrades; up to 5 hours of intervention a month; priority in the queue for errors, debugging and adapting scenarios to new constraints (new model, new interfaces of third-party applications, etc.); intervention including on Sundays; problems picked up in under 24 hours.',
    },
    includes: {
      fr: [
        'Optimisation en continu',
        'Nouveaux scénarios et nouvelles automatisations IA pertinentes pour votre activité, évolutions',
        "Jusqu'à 5 heures d'intervention par mois",
        'Priorité dans la file de traitement : erreurs, débogage, adaptation des scénarios aux nouvelles contraintes (nouveau modèle, nouvelles interfaces des applications tierces, etc.)',
        'Intervention y compris le dimanche',
        'Problèmes pris en charge en moins de 24 heures',
      ],
      en: [
        'Continuous optimisation',
        'New scenarios and new AI automations relevant to your business, upgrades',
        'Up to 5 hours of intervention a month',
        'Priority in the processing queue: errors, debugging, adapting scenarios to new constraints (new model, new interfaces of third-party applications, etc.)',
        'Intervention including on Sundays',
        'Problems picked up in under 24 hours',
      ],
    },
  },
];

// ─── Formations : deux formats (précisions Simon 2026-10) · SOURCE UNIQUE ────────────────
// Durée en heures et prix en euros HT (le site annonce ses prix hors taxes, note de /tarifs).
// Les pages /formations/*, la ligne Formation de /tarifs, /llms.txt et le JSON-LD `Course`
// (offers + hasCourseInstance.courseWorkload) lisent ce tableau.

export interface TrainingFormat {
  /** Identifiant de jeton : f1, f2. */
  id: 'f1' | 'f2';
  hours: number;
  price: number;
}

export const TRAINING_FORMATS: readonly TrainingFormat[] = [
  { id: 'f1', hours: 10, price: 2000 },
  { id: 'f2', hours: 20, price: 4000 },
];

// Base du prix (précision Simon 2026-10) : le prix d'un format s'entend par session, pour le
// groupe formé, pas par participant. Libellé court à accoler au prix, et phrase complète (sans
// point final : le contenu le pose). Jetons `{{prix.formation.base}}` et `{{prix.formation.note}}`.
export const TRAINING_PRICE_BASIS = { fr: 'par session', en: 'per session' } as const;
export const TRAINING_PRICE_NOTE = {
  fr: 'Prix par session, pas par participant',
  en: 'Price per session, not per participant',
} as const;

// ─── Système commercial / prospection (précisions Simon 2026-10) · SOURCE UNIQUE ─────────
/** Prix d'entrée de l'abonnement, en euros HT par mois (« dès 980 € HT/mois »). */
// Fusion VirtuoseWeb (2026-11-23) : aligné sur l'option « Prospection » de la grille unique
// (virtuoseweb.fr/tarifs : 790 € HT/mois, engagement 3 mois). Même valeur que WEB_PRICING_EUR.option.prospection.
export const SALES_SYSTEM_FLOOR_EUR = 790 as const;
/** Essai gratuit : nombre de leads offerts, pour 0 €. C'est un essai, pas le prix. */
export const SALES_SYSTEM_TRIAL_LEADS = 30 as const;

// ─── Marketing digital : site web, SEO, publicité (fusion VirtuoseWeb, décision Simon 2026-11-23) ──
// SOURCE UNIQUE des prix web. Sites et options : grille validée par Simon le 24 décembre 2026 pour les
// TPE et les PME, un prix fixe par type de site, plus aucun prix par taille d'entreprise. Le reste vient
// de virtuoseweb.fr/tarifs/ (lue le 23 novembre 2026). Aucun devis, sauf l'application mobile. Les pages
// /services du marketing digital portent des jetons `{{prix.web.*}}` (montant seul, sans devise ;
// suffixe `.en` en anglais).
// Quatre montants affichés en carte sur /tarifs/ sont repris des pages FAQ, maintenance-site-web,
// site-web-par-abonnement et referencement-seo de virtuoseweb.fr (même date).
export const WEB_PRICING_EUR = {
  /** Site internet, payé une fois : un prix fixe par type de site, le même pour une TPE et une PME. */
  site: { vitrine: 2000, boutique: 5000, complet: 8900 },
  /** Options d'un site, à prix fixe. Leurs mots sont dans WEB_OPTIONS. */
  extra: { page: 150, contenu: 100, langue: 600, produits: 400, outil: 500, maquette: 400, retouches: 200, seo: 990, illustration: 250, illustrations: 900, motion: 500, reseaux: 600 },
  /**
   * Site web par abonnement, par mois, engagement 24 mois : 5 pages, 6 à 12 pages, boutique, environ 20 pages.
   * Le site reste à Waimia ; `rachat` est le prix, payé une fois, pour l'acheter après les 24 mois (25 décembre 2026).
   */
  waas: { vitrine: 149, pages12: 349, boutique: 449, pages20: 790, rachat: 1000 },
  /** Maintenance légère de site, par mois, sans engagement. */
  maintenance: { essentielle: 79, boutique: 149, serenite: 249 },
  /** Développement et maintenance en abonnement, par mois. */
  dev: { standard: 1490, pro: 2290 },
  /**
   * SEO et GEO Léger, par mois, engagement 3 mois : `articles` articles par mois et le suivi par les données.
   * `articlesVisibilite` : articles par mois du pack Visibilité (26 décembre 2026).
   */
  seo: { leger: 300, articles: 5, articlesVisibilite: 30 },
  /** Packs tout compris, par mois, engagement 3 mois. */
  pack: { visibilite: 649, acquisition: 2290, toutenun: 3290 },
  /**
   * Gestion de la publicité, par mois, hors budget des annonces. `leger` : budget d'annonces de moins de `budgetLeger`
   * euros par mois, `reglage` payé une fois au départ, trois mois d'engagement (25 décembre 2026 ; ils partent à la première annonce diffusée, 29 décembre 2026).
   */
  ads: { leger: 400, essentiel: 990, croissance: 1490, reglage: 200, budgetLeger: 400 },
  /** Options à ajouter à un pack : prospection (par mois), netlinking (lot de 3 liens sponsorisés). */
  option: { prospection: 790, netlinking: 390 },
  /**
   * Application sur mesure. MVP web ou SaaS (logiciel revendu à ses propres clients) : prix fixe.
   * Application mobile : prix d'entrée, sur devis (décision Simon du 24 décembre 2026) ; toujours
   * l'afficher « à partir de », « dès » ou « démarre à ». Espace client et intranet : `prix.pilote` à `prix.systeme`.
   */
  app: { mvp: 12900, mobile: 3000 },
  /** SaaS construit puis exploité en abonnement, par mois. */
  saas: { build: 2990, manage: 1990 },
} as const;

/** Les mots des options, une seule fois : nom et contenu, en français puis en anglais (jetons `.nom` et `.recu`). */
export const WEB_OPTIONS: Record<keyof typeof WEB_PRICING_EUR.extra, readonly [string, string, string, string]> = {
  page: ['Une page de plus', 'Une page ajoutée à celles de votre offre', 'One more page', 'A page added to those in your plan'],
  contenu: ['Une page faite par nous', "Ses textes, son illustration et son animation, au lieu des vôtres", 'One page made by us', 'Its copy, its illustration and its animation, instead of yours'],
  langue: ['Une langue de plus', 'Votre site dans une langue supplémentaire', 'One more language', 'Your site in an additional language'],
  produits: ['100 produits de plus', 'Un lot de 100 produits ajouté à votre boutique', '100 more products', 'A batch of 100 products added to your shop'],
  outil: ['Un outil relié', 'Votre CRM (le fichier de vos clients), votre ERP (ventes, stocks et compta) ou votre agenda, branché au site', 'One connected tool', 'Your CRM (your customer file), your ERP (sales, stock and accounts) or your calendar, connected to the site'],
  maquette: ['Une maquette de plus', 'Une autre proposition de design, avant la construction', 'One more mock-up', 'Another design proposal, before the build'],
  retouches: ['Un tour de retouches de plus', 'Un tour ajouté à ceux de votre offre : vous relisez, nous corrigeons', 'One more round of changes', 'A round added to those in your plan: you review, we correct'],
  seo: ['SEO et GEO', "L'étude, et jusqu'à dix pages de votre site réécrites, pour être trouvé sur Google (SEO) et cité par les assistants IA (GEO)", 'SEO and GEO', 'The study, and up to ten pages of your site rewritten, to be found on Google (SEO) and cited by AI assistants (GEO)'],
  illustration: ['Une illustration', 'Un dessin fait pour votre site', 'One illustration', 'A drawing made for your site'],
  illustrations: ['Cinq illustrations', 'Cinq dessins faits pour votre site', 'Five illustrations', 'Five drawings made for your site'],
  motion: ['Un écran animé', "Le motion design d'un écran de votre site", 'One animated screen', 'The motion design of one screen of your site'],
  reseaux: ['Un kit pour les réseaux sociaux', 'Des visuels pour vos réseaux, au style de votre site', 'A social media kit', 'Visuals for your social networks, in the style of your site'],
};

/** Totaux des deux exemples affichés, calculés ici pour suivre les prix : jetons `prix.web.exemple.*`. */
const { site, extra } = WEB_PRICING_EUR;
export const WEB_EXAMPLES_EUR = {
  /** Vitrine de cinq pages, trois pages de plus, une langue de plus. */
  vitrine: site.vitrine + 3 * extra.page + extra.langue,
  /** Boutique, cinq illustrations, un écran animé, SEO et GEO. */
  boutique: site.boutique + extra.illustrations + extra.motion + extra.seo,
};

/**
 * Date de dernière vérification de la grille tarifaire (ISO, jour UTC). Source unique de
 * « Prix en vigueur au… » : jetons `{{prix.maj}}` (fr) et `{{prix.maj.en}}` (en). À mettre à
 * jour à chaque changement de prix ou relecture de la grille.
 */
export const PRICING_UPDATED_AT = '2026-12-29' as const;

/** Date longue d'un jour ISO : « 14 octobre 2026 » (fr) ou « 14 October 2026 » (en). */
const longDate = (iso: string, lang: 'fr' | 'en') =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** (Déclaré avant PRICING_TOKENS qui le lit.) Sprint de cadrage : prix fixe, en euros HT, et durée en heures. */
export const SCOPING_SPRINT_EUR = 999 as const;
export const SCOPING_SPRINT_HOURS = 10 as const;

/** (Déclaré avant PRICING_TOKENS qui le lit.) Installation de Claude Team : prix fixe, en euros HT, jusqu'à `people` personnes (25 décembre 2026). */
export const CLAUDE_TEAM_SETUP = { price: 999, people: 10, hours: 10 } as const;

/** Assistant IA branché sur le site que le client garde (WordPress, Wix, Webflow, Shopify, Lovable) : prix fixe, en euros HT (Simon, 27/12/2026). */
export const SITE_ASSISTANT_SETUP_EUR = 999;

/** Pilote : prix d'entrée (= plancher de la grille). (Déclaré avant PRICING_TOKENS qui le lit.) */
export const PILOT_FLOOR_EUR = PRICE_FLOOR_EUR;
/** Prix de départ d'un CRM complet (Simon, 26/12/2026) ; un ERP ou un système complet part du palier `systeme`. */
export const CRM_FLOOR_EUR = 4000;

/** Montant en toutes lettres typographiques, sans devise : « 2 000 » (fr) ou « 2,000 » (en). */
const amount = (value: number, lang: 'fr' | 'en') =>
  lang === 'fr' ? value.toLocaleString('fr-FR').replace(/[\u00a0\u202f\s]/g, '\u00a0') : value.toLocaleString('en-US');

/**
 * Jetons reconnus dans le contenu → texte affiché. Les jetons de montant donnent le nombre
 * seul, sans devise ; un suffixe `.en` donne la version anglaise quand elle diffère.
 */
export const PRICING_TOKENS: Readonly<Record<string, string>> = {
  'prix.horaire': String(HOURLY_RATE_EUR),
  'prix.site.assistant': String(SITE_ASSISTANT_SETUP_EUR),
  'prix.claude.team': String(CLAUDE_TEAM_SETUP.price),
  'prix.claude.team.personnes': String(CLAUDE_TEAM_SETUP.people),
  'prix.maj': longDate(PRICING_UPDATED_AT, 'fr'),
  'prix.maj.en': longDate(PRICING_UPDATED_AT, 'en'),
  'prix.maintenance.p1': String(MAINTENANCE_TIERS_EUR[0]),
  'prix.maintenance.p2': String(MAINTENANCE_TIERS_EUR[1]),
  'prix.maintenance.p3': String(MAINTENANCE_TIERS_EUR[2]),
  // Hébergement compris dans chaque forfait : total et détail, montants seuls.
  'prix.hebergement': String(HOSTING_INCLUDED_EUR.vercel + HOSTING_INCLUDED_EUR.base),
  'prix.hebergement.vercel': String(HOSTING_INCLUDED_EUR.vercel),
  'prix.hebergement.base': String(HOSTING_INCLUDED_EUR.base),
  // Contenu des paliers : nom, résumé, lignes incluses (numérotées à partir de 1).
  ...Object.fromEntries(
    MAINTENANCE_PLANS.flatMap((plan) => [
      [`prix.maintenance.${plan.id}.nom`, plan.name.fr],
      [`prix.maintenance.${plan.id}.nom.en`, plan.name.en],
      [`prix.maintenance.${plan.id}.resume`, plan.summary.fr],
      [`prix.maintenance.${plan.id}.resume.en`, plan.summary.en],
      ...plan.includes.fr.map((line, i) => [`prix.maintenance.${plan.id}.inclus.${i + 1}`, line]),
      ...plan.includes.en.map((line, i) => [`prix.maintenance.${plan.id}.inclus.${i + 1}.en`, line]),
    ]),
  ),
  // Formations : durée (heures) et prix de chaque format.
  ...Object.fromEntries(
    TRAINING_FORMATS.flatMap((f) => [
      [`prix.formation.${f.id}.heures`, String(f.hours)],
      [`prix.formation.${f.id}`, amount(f.price, 'fr')],
      [`prix.formation.${f.id}.en`, amount(f.price, 'en')],
    ]),
  ),
  // Sprint de cadrage : montant seul, sans devise.
  'prix.sprint': amount(SCOPING_SPRINT_EUR, 'fr'),
  'prix.sprint.en': amount(SCOPING_SPRINT_EUR, 'en'),
  // Pilote : prix d'entrée (plancher de la grille), montant seul, sans devise.
  'prix.pilote': amount(PILOT_FLOOR_EUR, 'fr'),
  'prix.pilote.en': amount(PILOT_FLOOR_EUR, 'en'),
  'prix.crm': amount(CRM_FLOOR_EUR, 'fr'),
  'prix.crm.en': amount(CRM_FLOOR_EUR, 'en'),
  // Déploiement et système complet : prix d'entrée (paliers « avancé » et « système » de la grille).
  'prix.deploiement': amount(tierById('avance').price as number, 'fr'),
  'prix.deploiement.en': amount(tierById('avance').price as number, 'en'),
  'prix.systeme': amount(tierById('systeme').price as number, 'fr'),
  'prix.systeme.en': amount(tierById('systeme').price as number, 'en'),
  'prix.formation.base': TRAINING_PRICE_BASIS.fr,
  'prix.formation.base.en': TRAINING_PRICE_BASIS.en,
  'prix.formation.note': TRAINING_PRICE_NOTE.fr,
  'prix.formation.note.en': TRAINING_PRICE_NOTE.en,
  // Marketing digital (grille VirtuoseWeb) : `prix.web.<groupe>.<offre>` et `.en`.
  ...Object.fromEntries(
    Object.entries({ ...WEB_PRICING_EUR, exemple: WEB_EXAMPLES_EUR }).flatMap(([group, offers]) =>
      Object.entries(offers).flatMap(([offer, value]) => [
        [`prix.web.${group}.${offer}`, amount(value as number, 'fr')],
        [`prix.web.${group}.${offer}.en`, amount(value as number, 'en')],
      ]),
    ),
  ),
  ...Object.fromEntries(
    Object.entries(WEB_OPTIONS).flatMap(([id, [nom, recu, nomEn, recuEn]]) => [
      [`prix.web.extra.${id}.nom`, nom],
      [`prix.web.extra.${id}.recu`, recu],
      [`prix.web.extra.${id}.nom.en`, nomEn],
      [`prix.web.extra.${id}.recu.en`, recuEn],
    ]),
  ),
  // Système commercial : prix d'entrée mensuel et volume de l'essai gratuit.
  'prix.commercial': String(SALES_SYSTEM_FLOOR_EUR),
  'prix.commercial.essai': String(SALES_SYSTEM_TRIAL_LEADS),
};

/** Empreinte des valeurs : sale le digest du cache de contenu (un prix change → tout est relu). */
export const PRICING_TOKENS_SIGNATURE = JSON.stringify(PRICING_TOKENS);

const PRICING_TOKEN_RE = /\{\{\s*(prix\.[a-zA-Z0-9.]+)\s*\}\}/g;

/**
 * Résout les jetons `{{prix.*}}` dans toutes les chaînes d'une valeur (parcours profond,
 * sans muter l'entrée). Un jeton inconnu fait échouer le build : jamais de jeton brut en prod.
 */
export function applyPricingTokens<T>(value: T): T {
  if (typeof value === 'string') {
    if (!value.includes('{{')) return value;
    return value.replace(PRICING_TOKEN_RE, (_m, key: string) => {
      const resolved = PRICING_TOKENS[key];
      if (resolved === undefined) throw new Error(`jeton de prix inconnu : {{${key}}}`);
      return resolved;
    }) as T;
  }
  if (Array.isArray(value)) return value.map((v) => applyPricingTokens(v)) as T;
  // Objets simples uniquement : une Date (frontmatter YAML) ou toute autre instance passe telle quelle.
  if (value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) out[k] = applyPricingTokens(v);
    return out as T;
  }
  return value;
}

// ─── Parcours d'engagement (page /tarifs) · SOURCE UNIQUE des montants balisés ───────────
// Les cinq étapes affichées sur /tarifs et les deux formats de formation, avec leur prix. Le JSON-LD `OfferCatalog`
// de la page (src/lib/seo/schema-builder.ts → buildPricingCatalog) et le résumé de
// /llms.txt lisent ces valeurs ; le gate check-jsonld vérifie que chaque montant balisé est
// bien affiché sur la page.

/** Durée de l'audit gratuit, en minutes. */
export const AUDIT_DURATION_MIN = 45 as const;

/** Déploiement sur mesure : prix d'entrée (= palier « avancé » de la grille). */
export const DEPLOYMENT_FLOOR_EUR = tierById('avance').price as number;

export type EngagementPricing =
  /** Prix ferme. */
  | { kind: 'fixed'; price: number }
  /** « Dès X € » : prix d'entrée, devis ferme après audit. */
  | { kind: 'from'; price: number }
  /** Forfait mensuel. */
  | { kind: 'monthly'; price: number }
  /** Taux horaire. */
  | { kind: 'hourly'; price: number };

export interface EngagementOffer {
  id: string;
  /** Le nom que /tarifs lui donne, à la lettre : un nom absent de la page est refusé par le gate check-jsonld. */
  name: string;
  /** Ce que l'offre comprend, en une phrase. */
  description?: string;
  pricing: EngagementPricing;
}

/** Lignes de /tarifs, dans l'ordre du parcours. Tous les montants sont hors taxes. */
export const ENGAGEMENT_OFFERS: readonly EngagementOffer[] = [
  {
    id: 'audit',
    name: 'Audit IA',
    pricing: { kind: 'fixed', price: 0 },
  },
  {
    id: 'sprint-cadrage',
    name: `Cadrage, ${SCOPING_SPRINT_HOURS} heures`,
    pricing: { kind: 'fixed', price: SCOPING_SPRINT_EUR },
  },
  {
    id: 'pilote',
    name: 'Premier système',
    pricing: { kind: 'from', price: PILOT_FLOOR_EUR },
  },
  {
    id: 'deploiement',
    name: 'Relier plusieurs services',
    pricing: { kind: 'from', price: DEPLOYMENT_FLOOR_EUR },
  },
  ...MAINTENANCE_PLANS.map(
    (plan): EngagementOffer => ({
      id: `maintenance-${plan.id}`,
      name: plan.name.fr,
      description: plan.summary.fr,
      pricing: { kind: 'monthly', price: plan.price },
    }),
  ),
  {
    id: 'taux-horaire',
    name: 'Évolutions',
    description: "À l'heure, après la livraison.",
    pricing: { kind: 'hourly', price: HOURLY_RATE_EUR },
  },
  ...TRAINING_FORMATS.map(
    (format): EngagementOffer => ({
      id: `formation-${format.id}`,
      name: 'Formations IA',
      description: `Session de ${format.hours} heures. ${TRAINING_PRICE_NOTE.fr}.`,
      pricing: { kind: 'fixed', price: format.price },
    }),
  ),
];

/** Ligne du parcours par id (échec de build si l'id n'existe pas). */
export function engagementOffer(id: string): EngagementOffer {
  const found = ENGAGEMENT_OFFERS.find((o) => o.id === id);
  if (!found) throw new Error(`offre du parcours inconnue : ${id}`);
  return found;
}

// ─── Sur mesure : estimation en heures (Q24, Q26, Q27 du 2026-12-07) · SOURCE UNIQUE ─────
// Le sur mesure se vend sur devis, sans prix par module (Q26). Depuis le 2026-12-23, l'heure à
// 99 € HT ne vend que les évolutions après la livraison : la réalisation est au prix du devis.
// Le calcul ci-dessous reste interne, il ne se montre pas au client comme une facturation à
// l'heure. Une fourchette de prix n'est JAMAIS un montant saisi :
//
//   fourchette de prix = fourchette d'heures × HOURLY_RATE_EUR   (99 € HT de l'heure)
//
// Le sprint de cadrage (SCOPING_SPRINT_EUR, 999 € HT, 10 h) reste la porte d'entrée à prix
// fixe ; il est déduit du projet signé sous 30 jours (Q25). Il ne s'ajoute donc pas à la
// fourchette de réalisation : il est affiché à côté (voir src/lib/custom-estimate.ts).
//
// Les heures sont la SEULE donnée propre à cette grille : des estimations internes, un ordre de
// grandeur par réponse, additionné sur les trois questions. Deux planchers s'appliquent au prix
// affiché (src/lib/custom-estimate.ts) : jamais sous PILOT_FLOOR_EUR (le « dès 2 000 € » du
// pilote, qui dépasse les 20 h × 99 € du type « outil interne » sans outil branché), et un MVP
// SaaS jamais sous WEB_PRICING_EUR.app.mvp (une seule grille pour le MVP). Au-dessus de ces
// planchers, le prix reste heures × HOURLY_RATE_EUR. Aucun montant n'est écrit ici : tout vient
// des heures et des constantes ci-dessus. Gate : `node scripts/check-pricing.mjs`.

export type EstimateQuestionId = 'type' | 'integrations' | 'volume';

export interface EstimateOption {
  /** Identifiant stable de la réponse (kebab-case). */
  id: string;
  label: { fr: string; en: string };
  /** Heures de projet attribuées à cette réponse (bornes basse et haute, entières). */
  hours: { min: number; max: number };
}

export interface EstimateQuestion {
  id: EstimateQuestionId;
  label: { fr: string; en: string };
  /** Réponse retenue pour la fourchette par défaut (rendu serveur, sans JavaScript). */
  defaultId: string;
  options: readonly EstimateOption[];
}

export const CUSTOM_ESTIMATE_QUESTIONS: readonly EstimateQuestion[] = [
  {
    id: 'type',
    label: { fr: 'Quel type d’outil ?', en: 'What kind of tool?' },
    defaultId: 'outil-interne',
    options: [
      {
        id: 'outil-interne',
        label: { fr: 'Outil interne (suivi, formulaires, tableau de bord)', en: 'Internal tool (tracking, forms, dashboard)' },
        hours: { min: 20, max: 40 },
      },
      {
        id: 'portail',
        label: { fr: 'Espace client ou extranet', en: 'Client portal or extranet' },
        hours: { min: 20, max: 80 },
      },
      {
        id: 'crm',
        label: { fr: 'CRM (vos clients, vos ventes)', en: 'CRM (your customers, your sales)' },
        hours: { min: 40, max: 100 },
      },
      {
        id: 'back-office',
        label: { fr: 'ERP ou système complet', en: 'ERP or full system' },
        hours: { min: 101, max: 160 },
      },
      {
        id: 'mvp-saas',
        label: { fr: 'MVP SaaS', en: 'SaaS MVP' },
        hours: { min: 80, max: 160 },
      },
    ],
  },
  {
    id: 'integrations',
    label: { fr: 'Combien d’outils à brancher ?', en: 'How many tools to connect?' },
    defaultId: 'un-deux',
    options: [
      { id: 'aucun', label: { fr: 'Aucun', en: 'None' }, hours: { min: 0, max: 0 } },
      { id: 'un-deux', label: { fr: '1 à 2', en: '1 to 2' }, hours: { min: 8, max: 20 } },
      { id: 'trois-plus', label: { fr: '3 ou plus', en: '3 or more' }, hours: { min: 20, max: 50 } },
    ],
  },
  {
    id: 'volume',
    label: { fr: 'Combien d’utilisateurs ?', en: 'How many users?' },
    defaultId: 'jusqu-a-10',
    options: [
      { id: 'jusqu-a-10', label: { fr: 'Jusqu’à 10', en: 'Up to 10' }, hours: { min: 0, max: 0 } },
      { id: '11-a-50', label: { fr: '11 à 50', en: '11 to 50' }, hours: { min: 4, max: 12 } },
      { id: 'plus-de-50', label: { fr: 'Plus de 50', en: 'More than 50' }, hours: { min: 12, max: 30 } },
    ],
  },
];
