// Texte du document envoyé par e-mail : private/telechargements/modele-cahier-des-charges-application-metier.pdf
// Après une modification : node scripts/gen-lead-pdf.mjs modele-cahier-des-charges-application-metier
export default {
  slug: "modele-cahier-des-charges-application-metier",
  silo: "applications",
  titre: "Cahier des charges : votre besoin est-il clair ?",
  promesse: "Deux pages à remplir. À la fin, vous savez si votre besoin est assez clair pour un devis, et vous avez de quoi le demander.",
  pour: "Dirigeants de TPE et PME",
  duree: "Une séance de travail, avec les personnes concernées",
  mois: "décembre 2026",

  appels: {
    couverture: "{{audit.duree}} en visio. Vous saurez, par écrit, s'il faut corriger, acheter ou développer.",
    fiche: "Montrez-la à Simon : {{audit.duree}} en visio, et par écrit ce qui manque avant un devis.",
  },
  reponse: {
    titre: "Cinq choses écrites, et vous pouvez demander un devis",
    texte: "Écrivez ce que l'outil doit permettre, ce qu'il suit, vos règles, qui voit quoi, et trois cas réels pour le tester. Avec ces cinq réponses, un prestataire peut chiffrer votre besoin. S'il en manque une, son prix sera une supposition.",
    points: [
      "Achetez par défaut. Faites développer quand aucun logiciel du marché ne fait ce travail.",
      "Recueillez les règles auprès de ceux qui font le travail.",
      "Décrivez le besoin et laissez la technique au prestataire.",
      "Exigez une maquette à valider avant tout développement.",
    ],
  },

  fiche: {
    titre: "Votre besoin",
    consigne: "Remplissez ces deux pages avec ceux qui utiliseront l'outil. Une phrase par case suffit.",
    champs: [
      { type: "choix", libelle: "Aujourd'hui, ce travail se fait sur", options: ["Papier", "Tableur", "Logiciel"] },
      { type: "texte", libelle: "Ce que l'outil doit permettre, en une phrase", aide: "Dites aussi à quoi vous verrez que c'est réussi.", lignes: 2 },
      { type: "tableau", titre: "Ce que vous suivez, comme un chantier ou un devis", colonnes: ["Quoi", "Ses étapes", "Qui le crée", "Qui le voit"], lignes: 3 },
      { type: "tableau", titre: "Vos règles", colonnes: ["La règle", "L'exception", "Qui peut déroger"], lignes: 3 },
      { type: "case", libelle: "Aucun logiciel du marché ne fait ce travail tel quel." },
      { type: "case", libelle: "L'outil doit se brancher à d'autres logiciels." },
      { type: "case", libelle: "Chaque semaine, quelqu'un recopie des données d'un outil à l'autre." },
      { type: "texte", libelle: "Un parcours, du déclencheur au résultat", aide: "Exemple : le technicien clôt une intervention et la facture se prépare.", lignes: 2 },
      { type: "texte", libelle: "Les logiciels à relier, et ce qui passe de l'un à l'autre", lignes: 2 },
      { type: "texte", libelle: "Où sont les données aujourd'hui, et qui les tient à jour", lignes: 2 },
      { type: "tableau", titre: "Trois cas qui ont mal tourné, pour tester l'outil", colonnes: ["Le cas", "Le résultat attendu"], lignes: 3 },
    ],
  },

  verdicts: {
    titre: "Ce que votre fiche vous dit",
    texte: "La première ligne qui vous correspond est la bonne.",
    cas: [
      {
        si: "Si aucune case n'est cochée",
        alors: "Rien à faire développer pour l'instant. Gardez votre outil s'il tient, sinon cherchez un logiciel du marché.",
        rien: true,
        lien: ["Développer ou acheter un outil métier", "/blog/applications-internes-build-vs-buy-pme"],
      },
      {
        si: "Si vous avez déjà un logiciel et que quelqu'un recopie des données à côté",
        alors: "Décidez d'abord du sort de ce logiciel. Le nouvel outil en dépend.",
        lien: ["Refonte de logiciel métier", "/ressources/guides/refonte-logiciel-metier"],
      },
      {
        si: "S'il manque une des cinq réponses",
        alors: "Attendez avant de demander un prix. Écrivez ce qui manque avec deux utilisateurs.",
        lien: ["Application métier : des exemples par service", "/blog/application-metier-exemples-pme"],
      },
      {
        si: "Si vos cinq réponses sont écrites",
        alors: "Votre besoin est assez clair. Demandez votre devis avec ces deux pages. Chez Waimia, premier système dès {{prix.pilote}} € HT, sur devis.",
        lien: ["Agence de logiciel métier", "/services/applications-internes"],
      },
    ],
  },

  exemple: {
    titre: "Une règle bien écrite",
    texte: "« Pas de facture de chantier avant la réception des travaux. » Exception : l'acompte prévu au devis. Qui peut déroger : le gérant. Pour la tester, essayez de facturer un chantier encore ouvert : l'outil doit refuser. L'exception et la dérogation sont inventées pour montrer la forme.",
  },

  blocs: [
    {
      id: "acheter",
      titre: "Acheter ou faire développer",
      texte: [
        "Sans case cochée sur votre fiche, regardez un logiciel du marché ou une plateforme sans code, comme Power Apps de Microsoft. Lisez les conditions de licence le jour où vous décidez, elles changent.",
        "Avec une ou deux cases, faites chiffrer les deux options sur la même fiche : un logiciel du marché et un développement.",
        "Avec les trois, un développement se justifie. Comparez son prix au temps que votre équipe passe à recopier et à corriger.",
      ],
    },
    {
      id: "contrat",
      titre: "Ce qui doit être écrit au contrat",
      chapeau: "Ce que vous n'écrivez pas se négocie mal le jour d'un désaccord.",
      cartes: [
        { point: "Vous pouvez tout reprendre", comment: "Le code, la documentation, les données et les accès vous sont remis quand vous les demandez.", alerte: "Aucun autre prestataire ne pourrait prendre la suite.", source: false },
        { point: "Vous savez où sont les données", comment: "Demandez chez quel hébergeur, dans quel pays et avec quel contrat de sous-traitance.", alerte: "On vous répond seulement « dans le cloud ».", source: false },
        { point: "Une sauvegarde a déjà été restaurée", comment: "Demandez la date du dernier essai.", alerte: "Personne n'a jamais essayé.", source: false },
        { point: "Les droits suivent le rôle de chacun", comment: "Faites écrire qu'un salarié qui part perd son accès le jour même.", source: false },
      ],
    },
    {
      id: "questions",
      titre: "Six questions à poser au prestataire",
      cartes: [
        { point: "Que se passe-t-il si vous arrêtez votre activité ?" },
        { point: "Comment se règle un désaccord à la livraison ?" },
        { point: "Qui met les règles à jour quand elles changent ?" },
        { point: "Quelles connexions à nos logiciels sont comprises, et lesquelles en option ?" },
        { point: "Les licences se paient-elles par utilisateur, par module ou par volume ?" },
        { point: "Puis-je voir un cas semblable au mien et parler à son client ?" },
      ],
    },
    {
      id: "deroule",
      titre: "Le déroulé à exiger",
      texte: [
        "Le besoin est écrit, puis relu par les utilisateurs. Ils parcourent ensuite une maquette et la valident avant le premier développement. L'outil arrive par étapes, chacune testée sur vos cas réels.",
        "La reprise des données commence par un échantillon, qu'une personne vérifie. L'ancien outil reste consultable jusqu'à la validation complète.",
      ],
      encadre: {
        titre: "À joindre à votre demande",
        texte: "Votre tableur ou votre outil actuel, avec des données réelles rendues anonymes. Trois documents types, comme un devis, un bon d'intervention et une facture. La liste des logiciels à relier.",
      },
    },
  ],

  suite: {
    titre: "Corriger, acheter ou développer",
    texte: "L'audit est gratuit : {{audit.duree}} en visio avec Simon, sur ce que votre outil actuel ne tient plus. Vous saurez ensuite par écrit, sous {{audit.delai}}, lequel des trois choisir. Si rien ne vaut le coup, il vous le dit.",
    joindre: "Joignez votre fiche en répondant à notre e-mail : Simon la lit.",
    pages: [
      ["Remplacer Excel par une application sur mesure", "/blog/remplacer-excel-par-une-application", "si votre tableur commence à coincer"],
      ["Combien coûte un logiciel métier sur mesure", "/blog/combien-coute-logiciel-metier-sur-mesure", "pour situer un prix avant de le demander"],
    ],
  },

  sources: [
    { qui: "Microsoft Learn", quoi: "« Qu'est-ce que Power Apps ? »", date: "mis à jour le 24 novembre 2026, lu le 24 décembre 2026", url: "https://learn.microsoft.com/fr-fr/power-apps/powerapps-overview" },
    { qui: "Waimia", quoi: "Article « Développer ou acheter un outil métier » : les trois cas où développer se défend", date: "lu le 24 décembre 2026", url: "https://waimia.com/blog/applications-internes-build-vs-buy-pme" },
  ],
  limites: "Cette fiche ne chiffre pas votre projet et ne choisit pas la technique. La règle « acheter par défaut » et les exigences de contrat viennent de la pratique de Waimia et n'ont pas été mesurées. Si l'outil contient des données personnelles, listez-les et faites vérifier la base légale par votre conseil.",

  email: {
    objet: "Votre cahier des charges en deux pages",
    apercu: "Cinq choses à écrire avant de demander un devis, et une fiche pour les réunir.",
    utile: "Avant de remplir la fiche, notez trois cas qui ont mal tourné avec votre outil actuel. Un prestataire comprendra plus vite ce que vous cherchez, et vous aurez déjà de quoi tester l'outil à la livraison.",
    suite: "L'audit est gratuit : {{audit.duree}} en visio avec moi, sur ce que votre outil actuel ne tient plus. Vous saurez ensuite par écrit, sous {{audit.delai}}, s'il faut le corriger, acheter un logiciel ou en faire développer un. Si rien ne vaut le coup, je vous le dis.",
    question: "Avec quoi faites-vous ce travail aujourd'hui : un tableur, un logiciel ou du papier ?",
  },
};
