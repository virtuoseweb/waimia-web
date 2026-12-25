// Waimia · site.config.ts · SOURCE UNIQUE de l'identité de marque (fondation forkabilité)
//
// Fiche 0027 D4 : ce fichier TS versionné est la source de vérité de la marque.
// Les variables d'environnement (.env) restent réservées aux SECRETS et à la
// config runtime (clés API, tokens). Tout ce qui identifie la marque (URL, nom,
// coordonnées, réseaux) vit ICI pour qu'un fork ne modifie qu'un seul fichier.
//
// Règle : ne jamais réintroduire un littéral `https://waimia.com` ni « Waimia »
// dans le code applicatif. Importer `SITE` et dériver.
//
// ⚠️ Les valeurs ci-dessous sont EXACTEMENT celles précédemment en dur dans le
// code (src/lib/seo.ts, src/lib/seo/schema-builder.ts, src/layouts/Base.astro,
// .env.example). Le rendu ne doit pas changer d'un octet lors du câblage.

export const SITE = {
  /** URL canonique de production (sans slash final). */
  url: 'https://waimia.com',
  /** Nom de marque public (H1, watermark OG, JSON-LD `name`). */
  name: 'Waimia',
  /** Dénomination légale (JSON-LD `legalName` / `alternateName`) : entrepreneur individuel, extrait URSSAF du 02/11/2026. */
  legalName: 'Simon Beros',
  /** Email de contact public (JSON-LD Organization `email`). */
  email: 'contact@virtuoseweb.fr',
  /** Expéditeur transactionnel par défaut (env `EMAIL_FROM` prime au runtime). */
  emailFrom: 'Waimia <noreply@virtuoseweb.fr>',
  /** Téléphone format lisible international (JSON-LD Organization `telephone`). */
  tel: '+33 6 20 61 56 93',
  /** Téléphone format E.164 (JSON-LD LocalBusiness `telephone`). */
  telE164: '+33620615693',
  /** Numéro de TVA intracommunautaire (JSON-LD `vatID`). */
  vatID: 'FR07890426307',
  /** Date de fondation ISO (JSON-LD `foundingDate`). */
  foundingDate: '2020-10-15',
  /** SIRET de l'établissement principal (extrait URSSAF du 02/11/2026, formalité validée). */
  siret: '89042630700058',
  /**
   * Siège et établissement principal (JSON-LD PostalAddress, page /implantations/bordeaux,
   * contact). Même adresse que les mentions légales (src/content/legal/mentions-legales.json).
   */
  streetAddress: '221 avenue de la République',
  postalCode: '33200',
  city: 'Bordeaux',
  region: 'Nouvelle-Aquitaine',
  country: 'FR',
  /** Couleur de la barre du navigateur (`<meta name="theme-color">`) : le bleu nuit de l'en-tête. */
  themeColor: '#0B194F',
  /** Profils sociaux (JSON-LD `sameAs`). */
  sameAs: [
    'https://www.linkedin.com/company/waimia',
    'https://share.google/nmlHLC5wQak9TWRPl',
  ],
  /** Raccourci LinkedIn (premier `sameAs`). */
  linkedin: 'https://www.linkedin.com/company/waimia',
  // Pas de compte X ni de chaîne YouTube : aucun lien ni meta n'est émis pour ces réseaux.
  /** Cal.com · défauts de réservation (cf .env.example PUBLIC_CAL_*). */
  cal: {
    username: 'simonberos',
    event: 'audit',
    namespace: 'audit',
    /**
     * Appel court de 15 minutes (gratuit, vérifié le 6 décembre 2026), proposé en tête des
     * articles, guides et ressources. Autre compte que `username` ci-dessus : le `15min` de
     * `simonberos` est PAYANT, ne jamais l'utiliser ici.
     */
    quick: {
      username: 'simon-beros-eg1hc4',
      event: '15min',
    },
  },
} as const;

export type SiteConfig = typeof SITE;
