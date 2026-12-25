// Texte du document envoyé par e-mail : private/telechargements/grille-audit-visibilite-ia-geo.pdf
// Après une modification : node scripts/gen-lead-pdf.mjs grille-audit-visibilite-ia-geo
const ETAT = ["Oui", "Non", "Je ne sais pas"];

export default {
  slug: "grille-audit-visibilite-ia-geo",
  silo: "acquisition",
  titre: "Visibilité IA : êtes-vous cité ?",
  promesse: "Vous saurez si ChatGPT, Claude, Perplexity et Google parlent de vous, et quoi corriger en premier sur votre site.",
  pour: "Dirigeants de TPE et PME",
  duree: "Une séance de travail, avec les personnes concernées",
  mois: "décembre 2026",

  appels: {
    couverture: "{{audit.duree}} en visio. Vous saurez, par écrit, si votre visibilité passe en premier.",
    fiche: "Montrez-la à Simon : {{audit.duree}} en visio. Vous saurez, par écrit, si ce chantier passe en premier.",
  },
  reponse: {
    titre: "Vérifiez d'abord que les robots peuvent lire votre site",
    texte: "Un assistant ne peut pas citer comme source une page que son robot n'a pas le droit de lire. Commencez par l'accès. Vérifiez ensuite que votre page d'offre dit clairement ce que vous vendez. Finissez par dix questions de client, posées aux assistants.",
    points: [
      "L'accès se contrôle sans outil payant.",
      "Reprenez une page avant d'en écrire d'autres : celle qui porte votre chiffre d'affaires.",
      "Le relevé des dix questions prend environ deux heures (notre estimation, décembre 2026).",
      "Personne ne peut garantir une citation, ni ce document ni un prestataire.",
    ],
  },

  fiche: {
    titre: "Vos trois contrôles",
    consigne: "Tapez l'adresse de votre site suivie de /robots.txt. Un robot absent est autorisé, sauf si une règle ferme tout. Ensuite, cochez ce qu'un client lit dans votre offre.",
    champs: [
      { type: "texte", libelle: "Date de ce relevé, et du suivant un mois après", lignes: 1 },
      { type: "choix", libelle: "Votre fichier robots.txt laisse passer OAI-SearchBot, Claude-SearchBot et PerplexityBot.", options: ETAT },
      { type: "choix", libelle: "Votre hébergeur et votre pare-feu laissent passer ces trois robots.", options: ETAT },
      { type: "choix", libelle: "Votre site est inclus dans le réglage « IA générative dans la Recherche » de la Search Console de Google.", options: ETAT },
      { type: "choix", libelle: "Une phrase de votre offre se retrouve dans le code source de la page (clic droit, puis « code source »).", options: ETAT },
      { type: "case", libelle: "Page d'offre : ce que vous faites, pour qui et où." },
      { type: "case", libelle: "Page d'offre : la question en titre, la réponse dessous." },
      { type: "case", libelle: "Page d'offre : prix ou fourchette, délais, contenu." },
      { type: "case", libelle: "Page d'offre : une preuve datée, avec un nom." },
      { type: "case", libelle: "Page d'offre : à qui l'offre ne convient pas." },
      {
        type: "tableau",
        titre: "Dix questions, posées trois fois à quatre assistants",
        colonnes: ["La question, avec vos mots", "Cité, sur 12", "Autres noms cités", "Erreur sur vous"],
        lignes: [
          ["Qui choisir pour [service] ?", "", "", ""],
          ["Qui peut régler [problème] ?", "", "", ""],
          ["Quel pro pour [client type] ?", "", "", ""],
          ["C'est quoi, [service] ?", "", "", ""],
          ["À quoi sert [service] ?", "", "", ""],
          ["[Service] ou [alternative] ?", "", "", ""],
          ["[Marque] ou [concurrent] ?", "", "", ""],
          ["[Service] à [ville]", "", "", ""],
          ["Que propose [marque] ?", "", "", ""],
          ["Que vaut [marque] ?", "", "", ""],
        ],
      },
    ],
  },

  verdicts: {
    titre: "Ce que votre fiche vous dit",
    texte: "La première ligne qui vous correspond est la bonne.",
    cas: [
      {
        si: "Si une des quatre réponses n'est pas « Oui »",
        alors: "Réglez ce point avec la personne qui gère votre site. Contrôlez de nouveau 24 heures après.",
        lien: ["Audit GEO (visibilité IA) : les contrôles", "/ressources/guides/audit-geo-pme"],
      },
      {
        si: "Si un assistant se trompe sur vous",
        alors: "Retrouvez la page ou l'annuaire d'où vient l'erreur et faites-la corriger.",
        lien: ["Être recommandé par les IA", "/blog/geo-local-recommande-par-les-ia"],
      },
      {
        si: "Si des cases de la page d'offre restent vides",
        alors: "Réécrivez cette page. Vos clients y gagneront aussi.",
        lien: ["Référencement naturel et contenu", "/services/seo-geo-contenu"],
      },
      {
        si: "Si vous êtes rarement ou jamais cité",
        alors: "Écrivez une page par question manquante.",
        lien: ["Référencement IA : être cité par ChatGPT", "/services/referencement-ia"],
      },
      {
        si: "Si vous êtes cité, sans erreur",
        alors: "Rien à corriger pour l'instant. Refaites le relevé dans un mois.",
        rien: true,
        lien: ["Mesurer sa visibilité IA", "/ressources/guides/mesurer-visibilite-ia-chatgpt"],
      },
    ],
  },

  blocs: [
    {
      id: "acces",
      titre: "Qui lit votre site",
      chapeau: "Un éditeur a plusieurs robots : certains lisent pour répondre, d'autres pour entraîner un modèle. Refuser l'entraînement ne vous retire pas des réponses de ChatGPT ou de Claude. Chez Google, ce refus coupe aussi les citations dans Gemini.",
      cartes: [
        { point: "Lire votre fichier robots.txt", comment: "Sous le nom d'un robot, « Disallow » suivi d'une barre seule lui ferme tout le site. Sous une étoile, la ligne vaut pour les robots non nommés.", alerte: "Une règle générale, héritée d'une refonte, ferme tout le site.", source: false },
        { point: "ChatGPT : OAI-SearchBot", comment: "Sans lui, votre site n'est pas affiché dans les réponses de la recherche de ChatGPT. Comptez environ 24 heures pour un changement.", source: true },
        { point: "Claude : Claude-SearchBot", comment: "Le bloquer peut réduire votre visibilité et l'exactitude de ce que Claude dit de vous.", source: true },
        { point: "Perplexity : PerplexityBot", comment: "Autorisez-le, ainsi que ses adresses publiées, pour apparaître dans ses résultats.", source: true },
        { point: "Google : un réglage dans la Search Console", comment: "Votre site est inclus par défaut dans les Aperçus IA et le Mode IA. La page doit aussi être indexée.", alerte: "Quelqu'un a choisi « Exclure ».", source: true },
        { point: "Cloudflare, si votre site passe par lui", comment: "Dans Security, puis Settings, filtrez sur « Bot traffic » et ouvrez les règles des robots IA. Search doit être sur « Allow ».", alerte: "Le réglage Training est sur « Block » : les robots qui servent aussi à la recherche sont bloqués avec.", source: true },
      ],
      encadre: {
        titre: "La question à envoyer à votre hébergeur",
        texte: "« Nos réglages et notre pare-feu laissent-ils passer OAI-SearchBot, Claude-SearchBot et PerplexityBot ? Merci de me répondre robot par robot. »",
      },
    },
    {
      id: "relever",
      titre: "Poser les dix questions",
      texte: [
        "Interrogez ChatGPT, Claude, Perplexity et Google en Mode IA dans une session sans historique. Posez chaque question trois fois à chacun : une réponse isolée ne prouve rien. Si les réponses changent beaucoup d'une fois à l'autre, recommencez un autre jour avant de conclure.",
        "Notez chaque correction avec sa date et la page touchée. Sans ce journal, vous ne saurez pas ce qui a joué.",
      ],
      encadre: {
        titre: "Pas de recette spéciale pour Google",
        texte: "Google écrit que son moteur ne demande ni fichier spécial, ni balisage particulier, ni façon d'écrire réservée à l'IA. Les cinq points de la page d'offre servent d'abord au client qui la lit.",
      },
    },
    {
      id: "prestataire",
      titre: "Cinq signaux d'alerte chez un prestataire",
      chapeau: "Faites le contrôle d'accès vous-même avant d'acheter un audit.",
      cartes: [
        { point: "Il garantit une première place ou une date de résultat." },
        { point: "Son rapport aligne des positions, sans une seule demande reçue." },
        { point: "Votre Search Console, vos statistiques ou votre site sont à son nom." },
        { point: "Il achète des liens sans vous dire d'où ils viennent." },
        { point: "Le contrat vous engage longtemps, sans sortie facile." },
      ],
    },
  ],

  suite: {
    titre: "Ce chantier passe-t-il en premier ?",
    texte: "L'audit est gratuit : {{audit.duree}} en visio avec Simon, sur votre site et la façon dont vos demandes arrivent. Vous saurez ensuite par écrit, sous {{audit.delai}}, si votre visibilité est le premier chantier à payer. Si rien ne vaut le coup, il vous le dit.",
    joindre: "Joignez votre fiche en répondant à notre e-mail : Simon la lit.",
    pages: [
      ["Comment apparaître dans ChatGPT", "/blog/apparaitre-dans-chatgpt-pme", "ce qu'une PME contrôle, et ce qui lui échappe"],
      ["Grille d'audit d'un site internet", "/ressources/outils/grille-audit-site-internet", "pour contrôler tout le site avant de refaire une page"],
    ],
  },

  sources: [
    { qui: "OpenAI", quoi: "« Overview of OpenAI Crawlers »", date: "lu le 24 décembre 2026", url: "https://developers.openai.com/api/docs/bots" },
    { qui: "Anthropic", quoi: "Aide de Claude, article 8896518 sur ses robots", date: "4 novembre 2026", url: "https://support.claude.com/en/articles/8896518" },
    { qui: "Perplexity", quoi: "« Perplexity Crawlers »", date: "lu le 24 décembre 2026", url: "https://docs.perplexity.ai/guides/bots" },
    { qui: "Google", quoi: "Aide de la Search Console, « Contrôle de l'IA générative dans la Recherche »", date: "réglage ouvert à tous depuis le 31 août 2026", url: "https://support.google.com/webmasters/answer/16908024?hl=fr" },
    { qui: "Google Search Central", quoi: "Guide d'optimisation pour l'IA générative", date: "2 décembre 2026", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" },
    { qui: "Waimia", quoi: "Article « Bloquer l'entraînement des IA dans robots.txt », pour Google et Gemini", date: "11 novembre 2026", url: "https://waimia.com/blog/bloquer-entrainement-ia-robots-txt" },
    { qui: "Cloudflare", quoi: "« AI Crawler and Agent access policies »", date: "2 novembre 2026", url: "https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/" },
  ],
  limites: "Les éditeurs changent leurs robots et leurs réglages : relisez leur page avant d'agir. Les critères de la page d'offre, les signaux d'alerte et les verdicts viennent de notre pratique et n'ont pas été mesurés. Cette grille ne remplace pas un audit technique du site.",

  email: {
    objet: "Votre grille : les IA peuvent-elles vous citer ?",
    apercu: "Quatre réglages à vérifier, une page à relire, dix questions à poser.",
    utile: "Un contrôle à faire tout de suite : tapez l'adresse de votre site suivie de /robots.txt et cherchez OAI-SearchBot. S'il y est interdit, votre site n'est pas affiché dans les réponses de la recherche de ChatGPT.",
    suite: "L'audit est gratuit : {{audit.duree}} en visio avec moi, sur votre site et la façon dont vos demandes arrivent. Vous saurez ensuite par écrit, sous {{audit.delai}}, si votre visibilité est le premier chantier à payer. Si rien ne vaut le coup, je vous le dis.",
    question: "Que tapent vos clients quand ils cherchent une entreprise comme la vôtre ?",
  },
};
