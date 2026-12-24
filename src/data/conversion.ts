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
      fr: 'Audit gratuit de 45 minutes en visio : on regarde votre site ou votre outil, et vous repartez avec un ou deux chantiers classés.',
      en: 'Free 45-minute audit by video call: we look at your website or your tool, and you leave with one or two ranked projects.',
    },
    medium: {
      fr: "Quarante-cinq minutes en visio, gratuites et sans engagement. On regarde votre site ou le circuit que votre outil actuel ne tient plus, et on vous dit s'il faut le corriger, le refaire, le développer sur mesure ou prendre un outil du marché. Vous repartez avec un ou deux chantiers classés. Si rien ne vaut le coup, on vous le dit.",
      en: "Forty-five minutes on a call, free and with no commitment. We look at your website, or at the process your current tool no longer handles, and tell you whether to fix it, rebuild it, build it custom or buy an existing tool. You leave with one or two ranked projects. If nothing is worth it, we tell you.",
    },
  },
  /** Méta description de /audit-ia-pme (160 caractères, plafond 160 de `check:head`). */
  meta: {
    fr: "Audit IA entreprise de 45 min pour TPE et PME : process, site ou logiciel passés en revue, cartographie écrite, un ou deux chantiers classés. Gratuit, en visio.",
    en: '45-min AI audit for SMBs: processes, website or software reviewed, a written map and one or two ranked projects. Free, by video call.',
  },
} as const;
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
}

export interface LeadMagnetEntry {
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
      { file: 'private/telechargements/pack-skills-claude-pme.zip', filename: 'pack-skills-claude-pme.zip' },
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
 * Comptes de pages mesurés sur les PDF de private/telechargements/ le 6 octobre 2026.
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
        "Les notes d'adaptation pour l'ajuster à votre entreprise",
        'Envoyé par e-mail, sans inscription à une liste',
      ],
      submit: 'Recevoir le PDF',
      cover: { kicker: 'Modèle PDF · A4', title: 'Charte IA pour PME', meta: '9 articles · 5 pages' },
    },
    en: {
      kicker: 'PDF · sent by email',
      h2: 'Get the AI policy template as a PDF, with its adaptation notes',
      body: `You receive the blank template by email, as a PDF. ${CHARTE_A_SIGNER.en}`,
      benefits: [
        'The full template in nine articles, to complete in its Word version before you have it signed',
        'Adaptation notes to fit it to your company',
        'Sent by email, no mailing list',
      ],
      submit: 'Get the PDF',
      cover: { kicker: 'PDF template · A4', title: 'AI policy for SMBs', meta: '9 articles · 5 pages' },
    },
  },
  'checklist-90-jours-claude': {
    mode: 'required',
    fr: {
      kicker: 'PDF · envoyé par e-mail',
      h2: "Suivez le déploiement semaine après semaine : recevez la checklist des 90 jours",
      body: "Vous recevez la version vierge par e-mail, en PDF, prête à imprimer pour la réunion.",
      benefits: [
        'Les six prérequis et les douze semaines, une case par action',
        'Les indicateurs à suivre et les signaux d\'alerte',
        'Une version vierge à imprimer et à distribuer en réunion',
        "Votre avancement sur la page, s'il y en a un, repris dans l'e-mail",
      ],
      submit: 'Recevoir le PDF',
      cover: { kicker: 'Checklist PDF · A4', title: 'Déployer Claude en PME en 90 jours', meta: '6 prérequis · 12 semaines · 5 pages' },
    },
    en: {
      kicker: 'PDF · sent by email',
      h2: 'Get the checklist as a PDF for your kick-off meeting',
      body: 'You receive the blank version by email, as a PDF, ready to print for the meeting.',
      benefits: [
        'The six prerequisites and twelve weeks, one box per action',
        'The indicators to track and the warning signs',
        'A blank version to print and hand out in the meeting',
        'Your progress on the page, if any, repeated in the email',
      ],
      submit: 'Get the PDF',
      cover: { kicker: 'PDF checklist · A4', title: 'Rolling out Claude in an SMB in 90 days', meta: '6 prerequisites · 12 weeks · 5 pages' },
    },
  },
  'guide-achat-claude-pme': {
    mode: 'required',
    fr: {
      kicker: 'PDF · 14 pages · envoyé par e-mail',
      h2: "Choisissez la formule et le nombre de sièges : recevez le guide d'achat Claude",
      body: "Vous le recevez par e-mail, en PDF.",
      benefits: [
        'La grille Claude en une page, prix en dollars',
        'Trois budgets calculés pour 5, 15 et 40 personnes, formules comprises',
        "Douze pièges d'achat et ce qu'ils coûtent",
        'La configuration du jour 1, en douze étapes',
      ],
      submit: 'Recevoir le guide',
      cover: { kicker: 'Guide PDF · A4', title: "Guide d'achat Claude pour PME", meta: 'Plan, coût, configuration · 14 pages' },
    },
    en: {
      kicker: 'PDF · 14 pages · sent by email',
      h2: "Get the Claude buyer's guide in your inbox",
      body: 'You receive it by email, as a PDF.',
      benefits: [
        'The Claude price list on one page, dollar prices',
        'Three budgets worked out for 5, 15 and 40 people, formulas included',
        'Twelve buying traps and what they cost',
        'Day-one setup, in twelve steps',
      ],
      submit: 'Get the guide',
      cover: { kicker: 'PDF guide · A4', title: "Claude buyer's guide for SMBs", meta: 'Plan, cost, setup · 14 pages' },
    },
  },
  'grille-audit-site-internet': {
    mode: 'required',
    fr: {
      kicker: 'PDF · 10 pages · envoyé par e-mail',
      h2: "Décidez s'il faut corriger ou refaire votre site : recevez la grille d'audit",
      body: "Vous la recevez par e-mail, en PDF.",
      benefits: [
        'Huit axes à cocher, du formulaire de contact à la citabilité par les IA',
        'Pour chaque point, le geste ou l\'outil gratuit pour le vérifier',
        'Les signaux d\'alerte, et ce qui se corrige sans refonte',
        'Une règle de décision : corriger ou refaire',
      ],
      submit: 'Recevoir la grille',
      cover: { kicker: 'Grille PDF · A4', title: "Grille d'audit de site internet", meta: 'Huit axes · corriger ou refaire · 10 pages' },
    },
    en: {
      kicker: 'PDF · 10 pages · sent by email',
      h2: 'Get the website audit grid in your inbox',
      body: 'You receive it by email, as a PDF.',
      benefits: [
        'Eight axes to tick, from the contact form to AI citability',
        'For each point, the gesture or free tool to check it',
        'The warning signs, and what can be fixed without a rebuild',
        'A decision rule: fix it or rebuild it',
      ],
      submit: 'Get the grid',
      cover: { kicker: 'PDF grid · A4', title: 'Website audit grid', meta: 'Eight axes · fix or rebuild · 10 pages' },
    },
  },
  'pack-skills-claude-pme': {
    mode: 'required',
    fr: {
      kicker: 'ZIP et PDF · envoyés par e-mail',
      h2: "Installez une première consigne toute prête : recevez le pack de huit skills",
      body: "Vous le recevez par e-mail : les skills en ZIP et le mode d'emploi en PDF.",
      benefits: [
        'Huit skills en ZIP : devis, compte rendu, relance de facture, fiche de poste, veille et trois autres',
        "Le mode d'emploi PDF de 11 pages : installer, adapter, tester",
        'Les erreurs fréquentes et les règles de sécurité',
        'Envoyé par e-mail, sans inscription à une liste',
      ],
      submit: 'Recevoir le pack',
      cover: { kicker: 'ZIP + PDF', title: 'Pack de 8 skills Claude pour PME', meta: "8 skills · mode d'emploi de 11 pages" },
    },
    en: {
      kicker: 'ZIP and PDF · sent by email',
      h2: 'Get the 8 Claude skills, ready to install',
      body: 'You receive it by email: the skills as a ZIP and the guide as a PDF.',
      benefits: [
        'Eight skills in a ZIP: quotes, meeting notes, invoice reminders, job descriptions, monitoring and three more',
        'The 11-page PDF guide: install, adapt, test',
        'Common mistakes and security rules',
        'Sent by email, no mailing list',
      ],
      submit: 'Get the pack',
      cover: { kicker: 'ZIP + PDF', title: '8 Claude skills for SMBs', meta: '8 skills · 11-page guide' },
    },
  },
  'kit-conformite-claude-entreprise': {
    mode: 'required',
    fr: {
      kicker: 'PDF · 11 pages · envoyé par e-mail',
      h2: "Vérifiez les réglages avant d'inviter l'équipe : recevez le kit d'administration de Claude",
      body: "Vous le recevez par e-mail, en PDF.",
      benefits: [
        "Les réglages d'administration à vérifier, avec la valeur par défaut et notre recommandation",
        "Les points RGPD et une mini trame d'analyse d'impact",
        "Un registre des usages et un modèle de politique d'usage d'une page",
        'Douze questions à poser au fournisseur avant de signer',
      ],
      submit: 'Recevoir le kit',
      cover: { kicker: 'Kit PDF · A4', title: 'Conformité et administration de Claude', meta: 'Réglages, RGPD, registre · 11 pages' },
    },
    en: {
      kicker: 'PDF · 11 pages · sent by email',
      h2: 'Get the Claude compliance kit for your administrator',
      body: 'You receive it by email, as a PDF.',
      benefits: [
        'The admin settings to check, with the default value and our recommendation',
        'GDPR points and a short impact assessment frame',
        'A usage register and a one-page usage policy template',
        'Twelve questions to ask the vendor before signing',
      ],
      submit: 'Get the kit',
      cover: { kicker: 'PDF kit · A4', title: 'Claude compliance and administration', meta: 'Settings, GDPR, register · 11 pages' },
    },
  },
  "grille-cadrage-agent-ia": {
    mode: 'required',
    fr: {
      kicker: "PDF · 9 pages · envoyé par e-mail",
      h2: "Écrivez ce que l'agent fait seul et ce que vous validez : recevez la grille de cadrage",
      body: "Vous la recevez par e-mail, en PDF.",
      benefits: [
        "Cinq blocs : le cas, les données, les droits, les garde-fous, la mesure",
        "Le test qui distingue un agent d'une automatisation",
        "Un tableau des droits, de la lecture seule à l'action autonome",
        "Une règle de décision et un exemple illustratif",
      ],
      submit: "Recevoir la grille",
      cover: { kicker: "Grille PDF · A4", title: "Grille de cadrage d'un premier agent IA", meta: "Cinq blocs · prêt ou pas · 9 pages" },
    },
    en: {
      kicker: "PDF · 9 pages · sent by email",
      h2: "Get the first-AI-agent scoping grid in your inbox",
      body: "You receive it by email, as a PDF.",
      benefits: [
        "Five blocks: use case, data, permissions, guardrails, measurement",
        "The test that tells an agent from an automation",
        "A permissions table, from read-only to autonomous",
        "A decision rule and an illustrative example",
      ],
      submit: "Get the grid",
      cover: { kicker: "PDF grid · A4", title: "First AI agent scoping grid", meta: "Five blocks · ready or not · 9 pages" },
    },
  },
  "modele-cahier-des-charges-application-metier": {
    mode: 'required',
    fr: {
      kicker: "PDF · 8 pages · envoyé par e-mail",
      h2: "Décrivez votre besoin avant de demander un devis : recevez le modèle de cahier des charges",
      body: "Vous le recevez par e-mail, en PDF.",
      benefits: [
        "Dix rubriques à remplir avec les futurs utilisateurs",
        "Le test pour acheter ou faire développer",
        "Les exigences de propriété et de réversibilité",
        "Neuf questions à poser au prestataire ou à l'éditeur",
      ],
      submit: "Recevoir le modèle",
      cover: { kicker: "Modèle PDF · A4", title: "Cahier des charges d'une application métier", meta: "Dix rubriques · à remplir · 8 pages" },
    },
    en: {
      kicker: "PDF · 8 pages · sent by email",
      h2: "Get the business app specification template in your inbox",
      body: "You receive it by email, as a PDF.",
      benefits: [
        "Ten sections to fill in with the future users",
        "The buy-or-build test",
        "Ownership and reversibility requirements",
        "Nine questions for the vendor or the publisher",
      ],
      submit: "Get the template",
      cover: { kicker: "PDF template · A4", title: "Business app specification", meta: "Ten sections · to fill in · 8 pages" },
    },
  },
  "checklist-systeme-commercial-automatise": {
    mode: 'required',
    fr: {
      kicker: "PDF · 9 pages · envoyé par e-mail",
      h2: "Trouvez l'étape commerciale à réparer en premier : recevez la checklist",
      body: "Vous la recevez par e-mail, en PDF.",
      benefits: [
        "Cinq maillons : demandes, CRM, relances, devis, mesure",
        "Pour chaque point, la vérification et le signal d'alerte",
        "Les mentions obligatoires d'un devis, selon Service-Public",
        "Une règle pour décider par où commencer",
      ],
      submit: "Recevoir la checklist",
      cover: { kicker: "Checklist PDF · A4", title: "Système commercial automatisé", meta: "Cinq maillons · à vérifier · 9 pages" },
    },
    en: {
      kicker: "PDF · 9 pages · sent by email",
      h2: "Get the automated sales system checklist in your inbox",
      body: "You receive it by email, as a PDF.",
      benefits: [
        "Five links: requests, CRM, follow-ups, quotes, measurement",
        "For each point, the check and the warning sign",
        "Mandatory quote mentions, per Service-Public",
        "A rule for deciding where to start",
      ],
      submit: "Get the checklist",
      cover: { kicker: "PDF checklist · A4", title: "Automated sales system", meta: "Five links · to check · 9 pages" },
    },
  },
  "modele-tableau-de-bord-pme": {
    mode: 'required',
    fr: {
      kicker: "PDF · 7 pages · envoyé par e-mail",
      h2: "Décidez quels chiffres suivre chaque semaine : recevez le modèle de tableau de bord",
      body: "Vous le recevez par e-mail, en PDF.",
      benefits: [
        "La fiche d'un indicateur en huit lignes",
        "Sept indicateurs de départ, avec formule, source et décision",
        "Les définitions communes à trancher par écrit",
        "Un calendrier de lecture et le passage du papier à l'écran",
      ],
      submit: "Recevoir le modèle",
      cover: { kicker: "Modèle PDF · A4", title: "Tableau de bord PME", meta: "Sept indicateurs · fiches à remplir · 7 pages" },
    },
    en: {
      kicker: "PDF · 7 pages · sent by email",
      h2: "Get the SMB dashboard template in your inbox",
      body: "You receive it by email, as a PDF.",
      benefits: [
        "The indicator sheet in eight lines",
        "Seven starter indicators, with formula, source and decision",
        "Shared definitions to settle in writing",
        "A reading calendar and the move from paper to screen",
      ],
      submit: "Get the template",
      cover: { kicker: "PDF template · A4", title: "SMB dashboard", meta: "Seven indicators · sheets to fill in · 7 pages" },
    },
  },
  "plan-montee-en-competence-ia-equipe": {
    mode: 'required',
    fr: {
      kicker: "PDF · 9 pages · envoyé par e-mail",
      h2: "Décidez qui former, et sur quelle tâche : recevez le plan de montée en compétence",
      body: "Vous le recevez par e-mail, en PDF.",
      benefits: [
        "Un inventaire des tâches et quatre niveaux cibles par rôle",
        "Un parcours en cinq temps et six questions pour choisir un organisme",
        "Les sept étapes du dossier OPCO, avec Qualiopi et les délais",
        "Les relevés à 30, 60 et 90 jours",
      ],
      submit: "Recevoir le plan",
      cover: { kicker: "Plan PDF · A4", title: "Montée en compétence IA d'une équipe", meta: "Sept chapitres · à remplir · 9 pages" },
    },
    en: {
      kicker: "PDF · 9 pages · sent by email",
      h2: "Get the team AI upskilling plan in your inbox",
      body: "You receive it by email, as a PDF.",
      benefits: [
        "A task inventory and four target levels per role",
        "A five-step path and six questions to choose a provider",
        "The seven OPCO file steps, with Qualiopi and deadlines",
        "Readings at 30, 60 and 90 days",
      ],
      submit: "Get the plan",
      cover: { kicker: "PDF plan · A4", title: "Team AI upskilling", meta: "Seven chapters · to fill in · 9 pages" },
    },
  },
  "grille-audit-visibilite-ia-geo": {
    mode: 'required',
    fr: {
      kicker: "PDF · 8 pages · envoyé par e-mail",
      h2: "Vérifiez si les assistants vous citent : recevez la grille d'audit de visibilité",
      body: "Vous la recevez par e-mail, en PDF.",
      benefits: [
        "Trois blocs : accès des robots, contenu, réponses des assistants",
        "Ce que dit chaque éditeur de ses robots, et six contrôles",
        "Une feuille de relevé pour dix questions et quatre assistants",
        "Un tableau pour lire les écarts et décider",
      ],
      submit: "Recevoir la grille",
      cover: { kicker: "Grille PDF · A4", title: "Visibilité dans les moteurs IA", meta: "Trois blocs · sans outil payant · 8 pages" },
    },
    en: {
      kicker: "PDF · 8 pages · sent by email",
      h2: "Get the AI search visibility audit grid in your inbox",
      body: "You receive it by email, as a PDF.",
      benefits: [
        "Three blocks: crawler access, content, assistant answers",
        "What each publisher says about its crawlers, and six checks",
        "A reading sheet for ten questions and four assistants",
        "A table to read the gaps and decide",
      ],
      submit: "Get the grid",
      cover: { kicker: "PDF grid · A4", title: "AI search visibility", meta: "Three blocks · no paid tool · 8 pages" },
    },
  },
};
