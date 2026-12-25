// Parcours de conversion · source unique des URL et libellés partagés entre
// /audit-ia-pme, /contact, le diagnostic et les lead magnets (GLOBAL, pas INSTANCE).
//
// Décision Simon (4 octobre 2026) : le rendez-vous se prend sur la page contact.
// Tout bouton de réservation pointe vers AUDIT_BOOKING_HREF avec le libellé
// AUDIT_BOOKING_LABEL. Les liens « En savoir plus sur l'audit » pointent vers AUDIT_PAGE_HREF.
//
// Décision du 15 octobre 2026 (audit visuel v5) : l'offre passe en paramètres de requête
// (`?offer=…&intent=…`) et non plus en fragment (`#offer=…`), qui n'atteint ni le serveur
// ni la plupart des outils de mesure. La page contact lit les deux formes (anciens liens,
// PDF déjà envoyés) ; le canonical de /contact reste sans paramètre.

// Extensions écrites : scripts/gen-lead-pdf.mjs charge ce fichier sous node seul, sans crochet.
import { AUDIT_DURATION_MIN } from './pricing.ts';
import { PAGES_PDF } from './ressources-envoi.generated.ts';

export const AUDIT_BOOKING_HREF = '/contact?offer=audit-ia-pme&intent=audit';
export const AUDIT_PAGE_HREF = '/audit-ia-pme';
/** Formulaire de contact en premier (sans audit ni offre). */
export const CONTACT_MESSAGE_HREF = '/contact?intent=message';
/** Libellé de référence du bouton de prise de rendez-vous (décision du 15 octobre 2026).
 *  Les pages JSON, qui ne peuvent pas importer, recopient ce texte mot pour mot. */
export const AUDIT_BOOKING_LABEL = { fr: "Réserver l'audit gratuit", en: 'Book the free audit' } as const;
/** Libellé du lien secondaire vers la page qui présente l'audit. */
export const AUDIT_PAGE_LABEL = { fr: "Comment se passe l'audit", en: 'How the audit works' } as const;

/**
 * Promesse de l'audit gratuit, alignée sur /audit-ia-pme (décision Simon du 14 octobre 2026).
 * Noyau commun : 45 minutes, visio, gratuit, sans engagement, un ou deux chantiers classés.
 * Variante `web` pour les pages site web et logiciel (groupe « Site web » de HUB_GROUPS,
 * colonne « Applications métier » du méga-menu) ; variante `general` partout ailleurs.
 * La cartographie arrive par e-mail sous trois jours ouvrés (Simon, 24 décembre 2026).
 * Interdits dans toute promesse d'audit : « trois » chantiers, « au moins deux », « rentables »,
 * « chiffrés » (sauf heures), « plan d'action », « budget », « diagnostic », « offert ».
 * Les pages JSON ne peuvent pas importer : elles recopient ces chaînes mot pour mot.
 */
export const AUDIT_PROMISE = {
  general: {
    short: {
      fr: 'Audit gratuit de 45 minutes en visio. Vous recevez sous trois jours ouvrés une cartographie écrite et un ou deux chantiers classés.',
      en: 'Free 45-minute audit by video call. Within three business days, you receive a written task map and one or two ranked projects.',
    },
    tiny: {
      fr: 'Gratuit, 45 minutes : un ou deux chantiers classés.',
      en: 'Free, 45 minutes: one or two ranked projects.',
    },
    medium: {
      fr: "Quarante-cinq minutes en visio, gratuites et sans engagement. On passe vos process en revue tâche par tâche et vous recevez sous trois jours ouvrés une cartographie écrite et un ou deux chantiers classés. Si rien ne vaut le coup aujourd'hui, on vous le dit.",
      en: "Forty-five minutes on a call, free and with no commitment. We go through your processes task by task and within three business days you receive a written task map and one or two ranked projects. If nothing is worth it today, we tell you.",
    },
  },
  web: {
    short: {
      fr: 'Audit gratuit de 45 minutes en visio : on regarde votre site ou votre outil. Vous recevez sous trois jours ouvrés un ou deux chantiers classés.',
      en: 'Free 45-minute audit by video call: we look at your website or your tool. Within three business days, you receive one or two ranked projects.',
    },
    medium: {
      fr: "Quarante-cinq minutes en visio, gratuites et sans engagement. On regarde votre site ou le circuit que votre outil actuel ne tient plus, et on vous dit s'il faut le corriger, le refaire, le développer sur mesure ou prendre un outil du marché. Vous recevez sous trois jours ouvrés un ou deux chantiers classés. Si rien ne vaut le coup, on vous le dit.",
      en: "Forty-five minutes on a call, free and with no commitment. We look at your website, or at the process your current tool no longer handles, and tell you whether to fix it, rebuild it, build it custom or buy an existing tool. Within three business days, you receive one or two ranked projects. If nothing is worth it, we tell you.",
    },
  },
  /** Méta description de /audit-ia-pme (160 caractères, plafond 160 de `check:head`). */
  meta: {
    fr: "Audit IA entreprise de 45 min pour TPE et PME : process, site ou logiciel passés en revue, cartographie écrite, un ou deux chantiers classés. Gratuit, en visio.",
    en: '45-min AI audit for SMBs: processes, website or software reviewed, a written map and one or two ranked projects. Free, by video call.',
  },
} as const;
/**
 * Les faits de cette promesse, un par un, pour une phrase qui ne la reprend pas entière (e-mails, PDF).
 * Durée : src/data/pricing.ts. scripts/tests/lead-magnet-delivery.test.mjs vérifie que la promesse dit la même chose.
 */
export const AUDIT_DUREE = { fr: `${AUDIT_DURATION_MIN} minutes`, en: `${AUDIT_DURATION_MIN} minutes` } as const;
export const AUDIT_DELAI = { fr: 'trois jours ouvrés', en: 'three business days' } as const;
/** Délai de réponse à une demande, annoncé sur /contact et dans l'accusé de réception. */
export const REPONSE_DELAI = { fr: '24 heures ouvrées', en: '24 business hours' } as const;
/** Rythme de la lettre, annoncé sous chaque case à cocher et dans l'e-mail de bienvenue. */
export const LETTRE_RYTHME = { fr: 'une fois par mois au plus', en: 'once a month at most' } as const;
/** Ancre de la section « site web et logiciel » de /audit-ia-pme. */
export const AUDIT_WEB_ANCHOR = 'site-web-logiciel';
export const DIAGNOSTIC_HREF = '/ressources/diagnostics/maturite-ia';
export const ROI_HREF = '/ressources/outils/calculateur-roi-ia';
export const CHARTE_HREF = '/ressources/outils/charte-ia-entreprise';
export const GRILLE_HREF = '/ressources/outils/grille-taches-a-automatiser';
export const CHECKLIST_HREF = '/ressources/outils/checklist-90-jours-claude';
export const GUIDE_ACHAT_CLAUDE_HREF = '/ressources/outils/guide-achat-claude-pme';
export const GRILLE_AUDIT_SITE_HREF = '/ressources/outils/grille-audit-site-internet';
export const PACK_SKILLS_CLAUDE_HREF = '/ressources/outils/pack-skills-claude-pme';
export const KIT_CONFORMITE_CLAUDE_HREF = '/ressources/outils/kit-conformite-claude-entreprise';
export const GRILLE_CADRAGE_AGENT_HREF = '/ressources/outils/grille-cadrage-agent-ia';
export const MODELE_CDC_APPLICATION_HREF = '/ressources/outils/modele-cahier-des-charges-application-metier';
export const CHECKLIST_COMMERCIAL_HREF = '/ressources/outils/checklist-systeme-commercial-automatise';
export const MODELE_TABLEAU_BORD_HREF = '/ressources/outils/modele-tableau-de-bord-pme';
export const PLAN_COMPETENCE_IA_HREF = '/ressources/outils/plan-montee-en-competence-ia-equipe';
export const GRILLE_VISIBILITE_IA_HREF = '/ressources/outils/grille-audit-visibilite-ia-geo';

/** Objets de demande proposés dans le formulaire de contact (`subject`). */
export const CONTACT_SUBJECTS = [
  { value: 'audit', label: 'Audit IA gratuit (45 min)' },
  { value: 'projet', label: 'Un projet : site web, automatisation, agent IA, application métier' },
  { value: 'formation', label: 'Une formation IA ou automatisation' },
  { value: 'autre', label: 'Autre demande' },
] as const;

export type ContactSubject = (typeof CONTACT_SUBJECTS)[number]['value'];

/**
 * Pièce jointe d'une ressource VERROUILLÉE : fichier PRIVÉ (hors `public/`, jamais servi par
 * le site), lu par POST /api/lead-magnet et envoyé en pièce jointe Resend.
 * `file` : chemin relatif à la racine du projet, sous `private/telechargements/`.
 */
export interface LeadMagnetAttachment {
  file: string;
  filename: string;
  /** Par où le prendre, en une phrase. Pour un PDF, l'e-mail le lit dans ./ressources-envoi.generated.ts. */
  depart?: string;
}

export interface LeadMagnetEntry {
  /** Nom de la ressource sur le site et dans l'alerte à l'équipe. L'e-mail, lui, dit le titre de la couverture du PDF. */
  title: string;
  path: string;
  attachments?: readonly LeadMagnetAttachment[];
  /** Précision propre à cette ressource, reprise dans l'e-mail de livraison. */
  note?: Readonly<Record<'fr' | 'en', string>>;
}

/** Le PDF de la charte part vierge : la version à signer est le fichier Word, rempli sur la page de la charte. */
const CHARTE_A_SIGNER = {
  fr: 'La version à compléter puis à faire signer est le fichier Word, à télécharger sur la page du modèle.',
  en: 'The version to complete and then have signed is the Word file, to download from the template page.',
} as const;

/** Lead magnets servis par POST /api/lead-magnet (clé = `slug` du payload). */
export const LEAD_MAGNETS = {
  'diagnostic-maturite-ia': {
    title: 'Votre diagnostic de maturité IA',
    path: DIAGNOSTIC_HREF,
  },
  'calculateur-roi-ia': {
    title: 'Votre estimation de temps récupérable',
    path: ROI_HREF,
  },
  'charte-ia-entreprise': {
    title: 'Modèle de charte IA pour PME',
    path: CHARTE_HREF,
    attachments: [
      { file: 'private/telechargements/charte-ia-pme-modele-waimia.pdf', filename: 'charte-ia-pme-modele-waimia.pdf' },
    ],
    note: { fr: `Le PDF joint est le modèle vierge. ${CHARTE_A_SIGNER.fr}`, en: `The attached PDF is the blank template. ${CHARTE_A_SIGNER.en}` },
  },
  'grille-taches-a-automatiser': {
    title: 'Votre grille des tâches à automatiser',
    path: GRILLE_HREF,
  },
  'checklist-90-jours-claude': {
    title: 'Checklist 90 jours pour déployer Claude en PME',
    path: CHECKLIST_HREF,
    attachments: [
      { file: 'private/telechargements/checklist-90-jours-claude-pme-waimia.pdf', filename: 'checklist-90-jours-claude-pme-waimia.pdf' },
    ],
  },
  'guide-achat-claude-pme': {
    title: "Guide d'achat Claude pour PME : plan, coût, configuration",
    path: GUIDE_ACHAT_CLAUDE_HREF,
    attachments: [
      { file: 'private/telechargements/guide-achat-claude-pme.pdf', filename: 'guide-achat-claude-pme.pdf' },
    ],
  },
  'grille-audit-site-internet': {
    title: "Grille d'audit de site internet : corriger ou refaire",
    path: GRILLE_AUDIT_SITE_HREF,
    attachments: [
      { file: 'private/telechargements/grille-audit-site-internet.pdf', filename: 'grille-audit-site-internet.pdf' },
    ],
  },
  'pack-skills-claude-pme': {
    title: 'Pack de 8 skills Claude pour PME',
    path: PACK_SKILLS_CLAUDE_HREF,
    attachments: [
      { file: 'private/telechargements/pack-skills-claude-pme.pdf', filename: 'pack-skills-claude-pme.pdf' },
      { file: 'private/telechargements/pack-skills-claude-pme.zip', filename: 'pack-skills-claude-pme.zip', depart: 'Les huit consignes. À ouvrir sur un ordinateur.' },
    ],
  },
  'kit-conformite-claude-entreprise': {
    title: 'Kit conformité et administration de Claude en entreprise',
    path: KIT_CONFORMITE_CLAUDE_HREF,
    attachments: [
      { file: 'private/telechargements/kit-conformite-claude-entreprise.pdf', filename: 'kit-conformite-claude-entreprise.pdf' },
    ],
  },
  "grille-cadrage-agent-ia": {
    title: "Grille de cadrage d'un premier agent IA",
    path: GRILLE_CADRAGE_AGENT_HREF,
    attachments: [
      { file: 'private/telechargements/grille-cadrage-agent-ia.pdf', filename: 'grille-cadrage-agent-ia.pdf' },
    ],
  },
  "modele-cahier-des-charges-application-metier": {
    title: "Modèle de cahier des charges d'une application métier",
    path: MODELE_CDC_APPLICATION_HREF,
    attachments: [
      { file: 'private/telechargements/modele-cahier-des-charges-application-metier.pdf', filename: 'modele-cahier-des-charges-application-metier.pdf' },
    ],
  },
  "checklist-systeme-commercial-automatise": {
    title: "Checklist d'un système commercial automatisé",
    path: CHECKLIST_COMMERCIAL_HREF,
    attachments: [
      { file: 'private/telechargements/checklist-systeme-commercial-automatise.pdf', filename: 'checklist-systeme-commercial-automatise.pdf' },
    ],
  },
  "modele-tableau-de-bord-pme": {
    title: "Modèle de tableau de bord PME",
    path: MODELE_TABLEAU_BORD_HREF,
    attachments: [
      { file: 'private/telechargements/modele-tableau-de-bord-pme.pdf', filename: 'modele-tableau-de-bord-pme.pdf' },
    ],
  },
  "plan-montee-en-competence-ia-equipe": {
    title: "Plan de montée en compétence IA d'une équipe",
    path: PLAN_COMPETENCE_IA_HREF,
    attachments: [
      { file: 'private/telechargements/plan-montee-en-competence-ia-equipe.pdf', filename: 'plan-montee-en-competence-ia-equipe.pdf' },
    ],
  },
  "grille-audit-visibilite-ia-geo": {
    title: "Grille d'audit de visibilité dans les moteurs IA",
    path: GRILLE_VISIBILITE_IA_HREF,
    attachments: [
      { file: 'private/telechargements/grille-audit-visibilite-ia-geo.pdf', filename: 'grille-audit-visibilite-ia-geo.pdf' },
    ],
  },
} as const satisfies Record<string, LeadMagnetEntry>;

export type LeadMagnetSlug = keyof typeof LEAD_MAGNETS;

/**
 * Appel vers un OUTIL interactif depuis une autre page (article de blog) : pas de formulaire,
 * le résultat n'existe que sur la page de l'outil. Texte GLOBAL par ressource (clé = slug de
 * LEAD_MAGNETS), rendu par la section catalogue `cta-final` (bloc `lead` du template essay).
 * Une ressource absente d'ici est traitée comme verrouillée (PDF) si elle a des pièces jointes.
 */
export interface ToolEntryCopy {
  href: string;
  h2: string;
  body: string;
  label: string;
}

export const TOOL_ENTRY_COPY = {
  'grille-taches-a-automatiser': {
    href: GRILLE_HREF,
    h2: 'Classez vos tâches avant de choisir le premier cas',
    body: 'Dix minutes, un classement par priorité en heures par mois : la grille vous le donne tout de suite, sans inscription. Vous pouvez ensuite la recevoir par e-mail pour la garder.',
    label: 'Classer mes tâches',
  },
  'calculateur-roi-ia': {
    href: ROI_HREF,
    h2: 'Chiffrez le gain avant de vous engager',
    body: 'Entrez vos heures et vos coûts : le calculateur donne le temps récupérable tout de suite, sans inscription. Vous pouvez ensuite recevoir le détail par e-mail.',
    label: 'Calculer mon gain',
  },
  'diagnostic-maturite-ia': {
    href: DIAGNOSTIC_HREF,
    h2: "Où en est votre entreprise avec l'IA ?",
    body: "Le diagnostic de maturité prend quelques minutes et donne un niveau et une première piste. Le résultat s'affiche tout de suite ; vous pouvez le recevoir par e-mail.",
    label: 'Faire le diagnostic',
  },
} as const satisfies Partial<Record<LeadMagnetSlug, ToolEntryCopy>>;

/**
 * Bande finale « audit » des pages outil (section catalogue `cta-final`).
 * Source unique : même boutons partout, seul le texte d'accroche varie par page.
 */
export function auditCtaFinal(h2: string, body: string) {
  return {
    type: 'cta-final' as const,
    background: 'ink' as const,
    h2_fr: h2,
    h2_en: h2,
    body_fr: body,
    body_en: body,
    cta_primary: { label_fr: AUDIT_BOOKING_LABEL.fr, label_en: AUDIT_BOOKING_LABEL.en, href: AUDIT_BOOKING_HREF, variant: 'primary' as const },
    cta_secondary: { label_fr: AUDIT_PAGE_LABEL.fr, label_en: AUDIT_PAGE_LABEL.en, href: AUDIT_PAGE_HREF, variant: 'ghost' as const },
  };
}

/**
 * Un billet porte trois emplacements d'audit : après l'introduction (`top`), dans le pied
 * d'article (`middle`), puis la bande finale (`siloCtaText`, dans taxonomies.ts). Un texte
 * distinct par emplacement : le même énoncé n'apparaît jamais deux fois sur la page.
 */
export const AUDIT_CTA_TEXT = {
  top: {
    fr: 'Vérifiez ce que ce sujet change chez vous : 45 minutes, gratuit, sans engagement.',
    en: 'Check what this changes for you: 45 minutes, free, no commitment.',
  },
  middle: {
    fr: 'Ce que vous recevez sous trois jours ouvrés : une cartographie écrite de vos tâches, avec les chantiers à lancer en premier.',
    en: 'What you receive within three business days: a written map of your tasks, with the projects to start first.',
  },
} as const;

/**
 * Bande CTA de milieu de page (section catalogue `cta-band` ; dans une colonne de lecture,
 * `{ ...auditCtaBand(), type: 'cta-inline' }`, préréglage boîte du même composant). Source unique : libellé et lien de réservation, accroche
 * reprise d'AUDIT_PROMISE (`short` ou `tiny`), aucune phrase propre à la page.
 * Utilisée là où la preuve arrive sans CTA de page (audit v5, point 4) : fiches cas après
 * `metric-shift`, hub ressources après la 12e carte, billets après l'introduction, /agence
 * et page auteur après la 2e section.
 */
export function auditCtaBand(
  options: { promise?: 'short' | 'tiny' | 'top'; background?: 'paper-2' | 'paper-3' | 'ink' | 'accent' } = {},
) {
  const { promise = 'short', background = 'paper-2' } = options;
  const text = promise === 'tiny' ? AUDIT_PROMISE.general.tiny : promise === 'top' ? AUDIT_CTA_TEXT.top : AUDIT_PROMISE.general.short;
  return {
    type: 'cta-band' as const,
    text_fr: text.fr,
    text_en: text.en,
    cta: {
      label_fr: `${AUDIT_BOOKING_LABEL.fr} →`,
      label_en: `${AUDIT_BOOKING_LABEL.en} →`,
      href: AUDIT_BOOKING_HREF,
      variant: 'primary' as const,
    },
    background,
  };
}

/**
 * Texte par défaut de la section catalogue `lead-capture-band`, par ressource (GLOBAL).
 * Une page (outil, guide, article) qui pose la section avec seulement `lead_magnet` reçoit ce
 * texte ; tout champ écrit dans la section le remplace (override d'instance).
 * Règle : `benefits` ne liste QUE ce que l'e-mail apporte réellement (src/lib/lead-magnet-delivery.ts :
 * fichier en pièce jointe pour les ressources verrouillées ; pour les outils, récapitulatif de ce
 * qui a été saisi et calculé, lien de retour vers la page, prochaine étape audit). Ne jamais y écrire
 * « un seul e-mail » : la relance J+3 peut suivre et ces textes ignorent son état (src/lib/relance.ts).
 * Comptes de pages : PAGES_PDF, lu dans les PDF livrés à chaque génération.
 */
export interface LeadCaptureCopyLang {
  kicker: string;
  h2: string;
  body: string;
  benefits: readonly string[];
  submit: string;
  cover: { kicker: string; title: string; meta: string };
}
export interface LeadCaptureCopy {
  mode: 'required' | 'open';
  fr: LeadCaptureCopyLang;
  en: LeadCaptureCopyLang;
}

export const LEAD_CAPTURE_COPY: Record<LeadMagnetSlug, LeadCaptureCopy> = {
  'diagnostic-maturite-ia': {
    mode: 'open',
    fr: {
      kicker: 'Votre résultat, à garder',
      h2: 'Recevez votre rapport PDF complet par e-mail',
      body: "Le résultat reste affiché sur cette page. Le rapport PDF, joint à l'e-mail, vous en garde le détail, à relire ou à transférer avant d'en parler en interne.",
      benefits: [
        'Votre niveau sur 5, votre score total et la note de chaque dimension',
        "Le point à traiter en premier, s'il y en a un, et la prochaine étape à votre niveau",
        'Vos dix réponses, telles que vous les avez données',
        "Le lien pour revenir au diagnostic et, du niveau 1 au niveau 4, l'audit gratuit de 45 minutes, réservable depuis le PDF",
      ],
      submit: 'Recevoir mon rapport',
      cover: { kicker: 'PDF · diagnostic', title: 'Votre rapport de maturité IA', meta: 'Niveau, scores, lecture par dimension, prochaine étape' },
    },
    en: {
      kicker: 'Your result, to keep',
      h2: 'Get your full PDF report by email',
      body: 'The result stays on this page. The PDF report attached to the email keeps the detail for you, to reread or forward before discussing it internally.',
      benefits: [
        'Your level out of 5, your total score and the score of each dimension',
        'The first point to work on, if there is one, and the next step at your level',
        'Your ten answers, as you gave them',
        'The link back to the assessment and, from level 1 to level 4, the free 45-minute audit, bookable from the PDF',
      ],
      submit: 'Get my report',
      cover: { kicker: 'PDF · assessment', title: 'Your AI maturity report', meta: 'Level, scores, reading by dimension, next step' },
    },
  },
  'calculateur-roi-ia': {
    mode: 'open',
    fr: {
      kicker: 'Votre calcul, à garder',
      h2: 'Recevez votre rapport PDF par e-mail',
      body: "Les chiffres restent affichés ci-dessus. Le rapport PDF, joint à l'e-mail, les garde pour vous, prêts à transférer à un associé ou à votre expert-comptable.",
      benefits: [
        'Vos hypothèses, ligne par ligne, telles que vous les avez saisies',
        'Les résultats calculés : heures récupérables, valeur de ce temps, budget de mise en place à ne pas dépasser',
        'Le lien pour revenir au calculateur et refaire le calcul',
        "L'audit gratuit de 45 minutes, réservable depuis le PDF, pour vérifier ces chiffres sur vos vraies tâches",
      ],
      submit: 'Recevoir mon rapport',
      cover: { kicker: 'PDF · estimation', title: 'Votre rapport de temps récupérable', meta: 'Hypothèses, calcul pas à pas, prochaine étape' },
    },
    en: {
      kicker: 'Your calculation, to keep',
      h2: 'Get your PDF report by email',
      body: 'The figures stay on screen above. The PDF report attached to the email keeps them for you, ready to forward to a partner or your accountant.',
      benefits: [
        'Your assumptions, line by line, as you entered them',
        'The calculated results: recoverable hours, value of that time, maximum setup budget',
        'The link back to the calculator to run it again',
        'The free 45-minute audit, bookable from the PDF, to check these figures on your real tasks',
      ],
      submit: 'Get my report',
      cover: { kicker: 'PDF · estimate', title: 'Your recoverable time report', meta: 'Assumptions, step-by-step calculation, next step' },
    },
  },
  'grille-taches-a-automatiser': {
    mode: 'open',
    fr: {
      kicker: 'Votre classement, à garder',
      h2: 'Recevez votre grille classée par e-mail',
      body: "Le classement reste affiché ici. L'e-mail vous le garde, prêt à partager avec l'équipe ou à apporter à l'audit.",
      benefits: [
        'Vos tâches classées par priorité, jusqu\'à vingt lignes',
        'Pour chacune : fréquence, durée, heures par mois et score',
        'Le total des heures recensées par mois',
        "Le lien pour revenir à la grille, et l'audit gratuit de 45 minutes pour trancher les cas limites",
      ],
      submit: 'Recevoir mon classement',
      cover: { kicker: 'E-mail · grille', title: 'Votre grille des tâches à automatiser', meta: 'Tâches classées, heures par mois' },
    },
    en: {
      kicker: 'Your ranking, to keep',
      h2: 'Get your ranked grid by email',
      body: 'The ranking stays on screen here. The email keeps it for you, ready to share with the team or bring to the audit.',
      benefits: [
        'Your tasks ranked by priority, up to twenty lines',
        'For each one: frequency, duration, hours per month and score',
        'The total hours listed per month',
        'The link back to the grid, and the free 45-minute audit to settle borderline cases',
      ],
      submit: 'Get my ranking',
      cover: { kicker: 'Email · grid', title: 'Your grid of tasks to automate', meta: 'Ranked tasks, hours per month' },
    },
  },
  'charte-ia-entreprise': {
    mode: 'required',
    fr: {
      kicker: 'PDF · envoyé par e-mail',
      h2: "Écrivez ce que l'équipe peut confier à l'IA : recevez le modèle de charte",
      body: `Vous recevez par e-mail le modèle vierge, en PDF. ${CHARTE_A_SIGNER.fr}`,
      benefits: [
        'Le modèle complet en neuf articles, à compléter dans sa version Word avant de le faire signer',
        "Une fiche à remplir d'abord : une décision par article",
        'Envoyé par e-mail, sans inscription à une liste',
      ],
      submit: 'Recevoir le PDF',
      cover: { kicker: 'Modèle PDF', title: 'Charte IA pour PME', meta: `9 articles · ${PAGES_PDF['charte-ia-entreprise']} pages` },
    },
    en: {
      kicker: 'PDF · sent by email',
      h2: 'Get the AI policy template as a PDF, with the decisions to make first',
      body: `You receive the blank template by email, as a PDF. ${CHARTE_A_SIGNER.en}`,
      benefits: [
        'The full template in nine articles, to complete in its Word version before you have it signed',
        'A sheet to fill in first: one decision per article',
        'Sent by email, no mailing list',
      ],
      submit: 'Get the PDF',
      cover: { kicker: 'PDF template', title: 'AI policy for SMBs', meta: `9 articles · ${PAGES_PDF['charte-ia-entreprise']} pages` },
    },
  },
  'checklist-90-jours-claude': {
    mode: 'required',
    fr: {
      kicker: 'PDF · envoyé par e-mail',
      h2: 'Suivez le déploiement semaine après semaine : recevez la checklist des 90 jours',
      body: "Vous recevez la version vierge par e-mail, en PDF. Elle se remplit à l'écran ou s'imprime pour la réunion.",
      benefits: [
        'Les six préalables et les douze semaines, une case par étape',
        'Votre étape de la semaine : la première case vide',
        "Quatre signes qu'il faut s'arrêter",
        "Votre avancement sur la page, s'il y en a un, repris dans l'e-mail",
      ],
      submit: 'Recevoir le PDF',
      cover: { kicker: 'Checklist PDF', title: 'Déployer Claude en PME en 90 jours', meta: `6 préalables · 12 semaines · ${PAGES_PDF['checklist-90-jours-claude']} pages` },
    },
    en: {
      kicker: 'PDF · sent by email',
      h2: 'Get the checklist as a PDF for your kick-off meeting',
      body: 'You receive the blank version by email, as a PDF. Fill it in on screen or print it for the meeting.',
      benefits: [
        'The six prerequisites and twelve weeks, one box per step',
        'Your step of the week: the first empty box',
        'Four signs that you should stop',
        'Your progress on the page, if any, repeated in the email',
      ],
      submit: 'Get the PDF',
      cover: { kicker: 'PDF checklist', title: 'Rolling out Claude in an SMB in 90 days', meta: `6 prerequisites · 12 weeks · ${PAGES_PDF['checklist-90-jours-claude']} pages` },
    },
  },
  'guide-achat-claude-pme': {
    mode: 'required',
    fr: {
      kicker: `PDF · ${PAGES_PDF['guide-achat-claude-pme']} pages · envoyé par e-mail`,
      h2: "Choisissez la formule et le nombre de sièges : recevez le guide d'achat Claude",
      body: 'Vous le recevez par e-mail, en PDF.',
      benefits: [
        'Les prix de chaque formule, en euros et TVA comprise pour Team',
        'Le budget calculé pour 5, 15 et 40 personnes, et la fiche pour faire le vôtre',
        "Six erreurs d'achat qui coûtent cher",
        "Les réglages du premier jour, dans l'ordre",
      ],
      submit: 'Recevoir le guide',
      cover: { kicker: 'Guide PDF', title: "Guide d'achat Claude pour PME", meta: `Formule, sièges, budget · ${PAGES_PDF['guide-achat-claude-pme']} pages` },
    },
    en: {
      kicker: `PDF · ${PAGES_PDF['guide-achat-claude-pme']} pages · sent by email`,
      h2: "Get the Claude buyer's guide in your inbox",
      body: 'You receive it by email, as a PDF.',
      benefits: [
        'The price of each plan, in euros and VAT included for Team',
        'The budget worked out for 5, 15 and 40 people, and the sheet to work out yours',
        'Six buying mistakes that cost a lot',
        'The settings for day one, in order',
      ],
      submit: 'Get the guide',
      cover: { kicker: 'PDF guide', title: "Claude buyer's guide for SMBs", meta: `Plan, seats, budget · ${PAGES_PDF['guide-achat-claude-pme']} pages` },
    },
  },
  'grille-audit-site-internet': {
    mode: 'required',
    fr: {
      kicker: `PDF · ${PAGES_PDF['grille-audit-site-internet']} pages · envoyé par e-mail`,
      h2: "Décidez s'il faut corriger ou refaire votre site : recevez la grille d'audit",
      body: 'Vous la recevez par e-mail, en PDF.',
      benefits: [
        'Une fiche à remplir, votre site ouvert sur un téléphone',
        'Pour chaque point, comment le vérifier',
        'Ce qui se corrige sans refonte, et ce qui vient de la plateforme',
        'Une règle de décision : corriger ou refaire',
      ],
      submit: 'Recevoir la grille',
      cover: { kicker: 'Grille PDF', title: "Grille d'audit de site internet", meta: `Corriger ou refaire · ${PAGES_PDF['grille-audit-site-internet']} pages` },
    },
    en: {
      kicker: `PDF · ${PAGES_PDF['grille-audit-site-internet']} pages · sent by email`,
      h2: 'Get the website audit grid in your inbox',
      body: 'You receive it by email, as a PDF.',
      benefits: [
        'A sheet to fill in, with your website open on a phone',
        'For each point, how to check it',
        'What can be fixed without a rebuild, and what comes from the platform',
        'A decision rule: fix it or rebuild it',
      ],
      submit: 'Get the grid',
      cover: { kicker: 'PDF grid', title: 'Website audit grid', meta: `Fix or rebuild · ${PAGES_PDF['grille-audit-site-internet']} pages` },
    },
  },
  'pack-skills-claude-pme': {
    mode: 'required',
    fr: {
      kicker: 'ZIP et PDF · envoyés par e-mail',
      h2: 'Installez une première consigne toute prête : recevez le pack de huit skills',
      body: "Vous le recevez par e-mail : les skills en ZIP et le mode d'emploi en PDF.",
      benefits: [
        'Huit skills en ZIP : devis, compte rendu, relance de facture, fiche de poste, veille et trois autres',
        `Le mode d'emploi PDF de ${PAGES_PDF['pack-skills-claude-pme']} pages : choisir la première, l'installer, l'essayer`,
        "Quoi faire quand une consigne ne marche pas, et quoi lire avant de l'installer",
        'Envoyé par e-mail, sans inscription à une liste',
      ],
      submit: 'Recevoir le pack',
      cover: { kicker: 'ZIP + PDF', title: 'Pack de 8 skills Claude pour PME', meta: `8 skills · mode d'emploi de ${PAGES_PDF['pack-skills-claude-pme']} pages` },
    },
    en: {
      kicker: 'ZIP and PDF · sent by email',
      h2: 'Get the 8 Claude skills, ready to install',
      body: 'You receive it by email: the skills as a ZIP and the guide as a PDF.',
      benefits: [
        'Eight skills in a ZIP: quotes, meeting notes, invoice reminders, job descriptions, monitoring and three more',
        `The ${PAGES_PDF['pack-skills-claude-pme']}-page PDF guide: choose the first one, install it, try it`,
        'What to do when a skill does not work, and what to read before you install one',
        'Sent by email, no mailing list',
      ],
      submit: 'Get the pack',
      cover: { kicker: 'ZIP + PDF', title: '8 Claude skills for SMBs', meta: `8 skills · ${PAGES_PDF['pack-skills-claude-pme']}-page guide` },
    },
  },
  'kit-conformite-claude-entreprise': {
    mode: 'required',
    fr: {
      kicker: `PDF · ${PAGES_PDF['kit-conformite-claude-entreprise']} pages · envoyé par e-mail`,
      h2: "Vérifiez les réglages avant d'inviter l'équipe : recevez le kit d'administration de Claude",
      body: 'Vous le recevez par e-mail, en PDF.',
      benefits: [
        "Six réglages d'administration à faire, avec leur menu",
        'Quatre écrits à garder, dont un registre des usages à remplir',
        'Une page de règles à adapter à votre entreprise',
        'Huit questions avant un usage sensible, et cinq pour votre prestataire',
      ],
      submit: 'Recevoir le kit',
      cover: { kicker: 'Kit PDF', title: 'Conformité et administration de Claude', meta: `Réglages, données, règles · ${PAGES_PDF['kit-conformite-claude-entreprise']} pages` },
    },
    en: {
      kicker: `PDF · ${PAGES_PDF['kit-conformite-claude-entreprise']} pages · sent by email`,
      h2: 'Get the Claude compliance kit for your administrator',
      body: 'You receive it by email, as a PDF.',
      benefits: [
        'Six admin settings to make, with their menu',
        'Four records to keep, including a usage register to fill in',
        'A page of rules to adapt to your company',
        'Eight questions before a sensitive use, and five for your provider',
      ],
      submit: 'Get the kit',
      cover: { kicker: 'PDF kit', title: 'Claude compliance and administration', meta: `Settings, data, rules · ${PAGES_PDF['kit-conformite-claude-entreprise']} pages` },
    },
  },
  'grille-cadrage-agent-ia': {
    mode: 'required',
    fr: {
      kicker: `PDF · ${PAGES_PDF['grille-cadrage-agent-ia']} pages · envoyé par e-mail`,
      h2: "Écrivez ce que l'agent fait seul et ce que vous validez : recevez la grille de cadrage",
      body: 'Vous la recevez par e-mail, en PDF.',
      benefits: [
        'Cinq parties à noter : le cas, les données, les garde-fous, les droits, la mesure',
        "Le test qui distingue un agent d'une automatisation",
        'Les droits à donner au départ : lire, préparer, jamais agir seul',
        'Une règle de décision et un exemple rempli',
      ],
      submit: 'Recevoir la grille',
      cover: { kicker: 'Grille PDF', title: "Grille de cadrage d'un premier agent IA", meta: `Agent, automatisation ou attendre · ${PAGES_PDF['grille-cadrage-agent-ia']} pages` },
    },
    en: {
      kicker: `PDF · ${PAGES_PDF['grille-cadrage-agent-ia']} pages · sent by email`,
      h2: 'Get the first-AI-agent scoping grid in your inbox',
      body: 'You receive it by email, as a PDF.',
      benefits: [
        'Five parts to score: use case, data, guardrails, permissions, measurement',
        'The test that tells an agent from an automation',
        'The permissions to start with: read, prepare, never act alone',
        'A decision rule and a filled-in example',
      ],
      submit: 'Get the grid',
      cover: { kicker: 'PDF grid', title: 'First AI agent scoping grid', meta: `Agent, automation or wait · ${PAGES_PDF['grille-cadrage-agent-ia']} pages` },
    },
  },
  'modele-cahier-des-charges-application-metier': {
    mode: 'required',
    fr: {
      kicker: `PDF · ${PAGES_PDF['modele-cahier-des-charges-application-metier']} pages · envoyé par e-mail`,
      h2: 'Décrivez votre besoin avant de demander un devis : recevez le modèle de cahier des charges',
      body: 'Vous le recevez par e-mail, en PDF.',
      benefits: [
        'Une fiche à remplir avec les futurs utilisateurs',
        'Trois cases pour choisir entre un logiciel du marché et un développement',
        'Ce qui doit être écrit au contrat pour tout reprendre un jour',
        'Six questions à poser au prestataire',
      ],
      submit: 'Recevoir le modèle',
      cover: { kicker: 'Modèle PDF', title: "Cahier des charges d'une application métier", meta: `Une fiche à remplir · ${PAGES_PDF['modele-cahier-des-charges-application-metier']} pages` },
    },
    en: {
      kicker: `PDF · ${PAGES_PDF['modele-cahier-des-charges-application-metier']} pages · sent by email`,
      h2: 'Get the business app specification template in your inbox',
      body: 'You receive it by email, as a PDF.',
      benefits: [
        'A sheet to fill in with the future users',
        'Three boxes to choose between off-the-shelf software and custom development',
        'What must be written in the contract so that you can take everything back',
        'Six questions to ask the provider',
      ],
      submit: 'Get the template',
      cover: { kicker: 'PDF template', title: 'Business app specification', meta: `One sheet to fill in · ${PAGES_PDF['modele-cahier-des-charges-application-metier']} pages` },
    },
  },
  'checklist-systeme-commercial-automatise': {
    mode: 'required',
    fr: {
      kicker: `PDF · ${PAGES_PDF['checklist-systeme-commercial-automatise']} pages · envoyé par e-mail`,
      h2: "Trouvez l'étape commerciale à réparer en premier : recevez la checklist",
      body: 'Vous la recevez par e-mail, en PDF.',
      benefits: [
        'Cinq tests à faire sur vos vraies demandes : arrivée, suivi, relances, devis, mesure',
        "Pour chaque point, la vérification et le signal d'alerte",
        'Combien de relances envoyer sur un devis, et quand arrêter',
        'Une règle pour décider par où commencer',
      ],
      submit: 'Recevoir la checklist',
      cover: { kicker: 'Checklist PDF', title: 'Système commercial automatisé', meta: `Cinq tests · ${PAGES_PDF['checklist-systeme-commercial-automatise']} pages` },
    },
    en: {
      kicker: `PDF · ${PAGES_PDF['checklist-systeme-commercial-automatise']} pages · sent by email`,
      h2: 'Get the automated sales system checklist in your inbox',
      body: 'You receive it by email, as a PDF.',
      benefits: [
        'Five tests to run on your real requests: arrival, tracking, follow-ups, quotes, measurement',
        'For each point, the check and the warning sign',
        'How many follow-ups to send on a quote, and when to stop',
        'A rule for deciding where to start',
      ],
      submit: 'Get the checklist',
      cover: { kicker: 'PDF checklist', title: 'Automated sales system', meta: `Five tests · ${PAGES_PDF['checklist-systeme-commercial-automatise']} pages` },
    },
  },
  'modele-tableau-de-bord-pme': {
    mode: 'required',
    fr: {
      kicker: `PDF · ${PAGES_PDF['modele-tableau-de-bord-pme']} pages · envoyé par e-mail`,
      h2: 'Décidez quels chiffres suivre chaque semaine : recevez le modèle de tableau de bord',
      body: 'Vous le recevez par e-mail, en PDF.',
      benefits: [
        'Sept chiffres de départ : trois par semaine, quatre par mois',
        "Pour chacun, la question à laquelle il répond, son calcul et l'outil où le prendre",
        'Trois mots à définir par écrit avant de mesurer',
        "Le passage du tableur à l'écran",
      ],
      submit: 'Recevoir le modèle',
      cover: { kicker: 'Modèle PDF', title: 'Tableau de bord PME', meta: `Sept chiffres · une fiche à remplir · ${PAGES_PDF['modele-tableau-de-bord-pme']} pages` },
    },
    en: {
      kicker: `PDF · ${PAGES_PDF['modele-tableau-de-bord-pme']} pages · sent by email`,
      h2: 'Get the SMB dashboard template in your inbox',
      body: 'You receive it by email, as a PDF.',
      benefits: [
        'Seven figures to start with: three a week, four a month',
        'For each one, the question it answers, how to work it out and the tool to take it from',
        'Three words to define in writing before you measure',
        'The move from spreadsheet to screen',
      ],
      submit: 'Get the template',
      cover: { kicker: 'PDF template', title: 'SMB dashboard', meta: `Seven figures · one sheet to fill in · ${PAGES_PDF['modele-tableau-de-bord-pme']} pages` },
    },
  },
  'plan-montee-en-competence-ia-equipe': {
    mode: 'required',
    fr: {
      kicker: `PDF · ${PAGES_PDF['plan-montee-en-competence-ia-equipe']} pages · envoyé par e-mail`,
      h2: 'Décidez qui former, et sur quelle tâche : recevez le plan de montée en compétence',
      body: 'Vous le recevez par e-mail, en PDF.',
      benefits: [
        "Une fiche pour lister les tâches de l'équipe et choisir la première",
        'Quatre niveaux, avec la preuve de chacun',
        "Six questions à poser à l'organisme, et comment demander le financement à votre OPCO",
        'Le temps passé au départ, à 30 et à 90 jours',
      ],
      submit: 'Recevoir le plan',
      cover: { kicker: 'Plan PDF', title: "Montée en compétence IA d'une équipe", meta: `Une fiche à remplir · ${PAGES_PDF['plan-montee-en-competence-ia-equipe']} pages` },
    },
    en: {
      kicker: `PDF · ${PAGES_PDF['plan-montee-en-competence-ia-equipe']} pages · sent by email`,
      h2: 'Get the team AI upskilling plan in your inbox',
      body: 'You receive it by email, as a PDF.',
      benefits: [
        "A sheet to list the team's tasks and choose the first one",
        'Four levels, with the proof of each',
        'Six questions to ask the training provider, and how to ask your OPCO for funding',
        'Time spent at the start, at 30 and at 90 days',
      ],
      submit: 'Get the plan',
      cover: { kicker: 'PDF plan', title: 'Team AI upskilling', meta: `One sheet to fill in · ${PAGES_PDF['plan-montee-en-competence-ia-equipe']} pages` },
    },
  },
  'grille-audit-visibilite-ia-geo': {
    mode: 'required',
    fr: {
      kicker: `PDF · ${PAGES_PDF['grille-audit-visibilite-ia-geo']} pages · envoyé par e-mail`,
      h2: "Vérifiez si les assistants vous citent : recevez la grille d'audit de visibilité",
      body: 'Vous la recevez par e-mail, en PDF.',
      benefits: [
        'Quatre réglages qui laissent les assistants lire votre site',
        "Cinq choses que votre page d'offre doit dire",
        'Dix questions de client à poser à ChatGPT, Claude, Perplexity et Google',
        "Cinq signaux d'alerte chez un prestataire",
      ],
      submit: 'Recevoir la grille',
      cover: { kicker: 'Grille PDF', title: 'Visibilité dans les moteurs IA', meta: `Trois contrôles · ${PAGES_PDF['grille-audit-visibilite-ia-geo']} pages` },
    },
    en: {
      kicker: `PDF · ${PAGES_PDF['grille-audit-visibilite-ia-geo']} pages · sent by email`,
      h2: 'Get the AI search visibility audit grid in your inbox',
      body: 'You receive it by email, as a PDF.',
      benefits: [
        'Four settings that let assistants read your website',
        'Five things your offer page must say',
        'Ten customer questions to ask ChatGPT, Claude, Perplexity and Google',
        'Five warning signs in a provider',
      ],
      submit: 'Get the grid',
      cover: { kicker: 'PDF grid', title: 'AI search visibility', meta: `Three checks · ${PAGES_PDF['grille-audit-visibilite-ia-geo']} pages` },
    },
  },
};
