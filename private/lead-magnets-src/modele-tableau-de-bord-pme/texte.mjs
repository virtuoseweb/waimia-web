// Texte du document envoyé par e-mail : private/telechargements/modele-tableau-de-bord-pme.pdf
// Après une modification : node scripts/gen-lead-pdf.mjs modele-tableau-de-bord-pme
const COLONNES = ["Chiffre", "Outil qui fait foi", "Qui le présente", "Dernière valeur"];

export default {
  slug: "modele-tableau-de-bord-pme",
  silo: "donnees",
  titre: "Tableau de bord : quels chiffres suivre",
  promesse: "À la fin, vous savez quels chiffres lire et quand, dans quel outil les prendre et qui les présente.",
  pour: "Dirigeants de TPE et PME",
  duree: "Une séance de travail, avec les personnes concernées",
  mois: "décembre 2026",

  appels: {
    couverture: "{{audit.duree}} en visio. Vous saurez, par écrit, quelles sources relier en premier.",
    fiche: "Montrez cette fiche à Simon : {{audit.duree}} en visio, et par écrit le premier chiffre à fiabiliser.",
  },
  reponse: {
    titre: "Trois chiffres par semaine, quatre par mois",
    texte: "Chaque semaine, lisez les ventes en cours, la trésorerie à venir et le délai de paiement. Ils peuvent se dégrader sans que personne le voie. Une fois par mois suffit pour les quatre autres : coût d'un nouveau client, marge par offre, clients gardés, prospects qui signent.",
    points: [
      "Chaque chiffre vient d'un seul outil, celui qui fait foi quand deux totaux se contredisent.",
      "Une personne le présente et sait d'où il sort. Sans nom en face, retirez-le.",
      "S'il ne change aucune décision, il quitte l'écran, comme le nombre d'abonnés.",
      "Un tableur partagé suffit pour commencer.",
    ],
  },

  fiche: {
    titre: "Vos sept chiffres",
    consigne: "Remplissez ces lignes avec ceux qui saisissent les données. Laissez vide ce que personne ne sait.",
    champs: [
      {
        type: "tableau",
        titre: "Chaque semaine",
        colonnes: COLONNES,
        lignes: [
          ["Ventes en cours", "", "", ""],
          ["Trésorerie à venir", "", "", ""],
          ["Délai de paiement", "", "", ""],
        ],
      },
      {
        type: "tableau",
        titre: "Chaque mois",
        colonnes: COLONNES,
        lignes: [
          ["Coût d'un nouveau client", "", "", ""],
          ["Marge par offre", "", "", ""],
          ["Clients gardés", "", "", ""],
          ["Prospects qui signent", "", "", ""],
        ],
      },
      { type: "choix", libelle: "Comment ces chiffres arrivent-ils jusqu'à vous ?", options: ["Exports refaits à la main", "Tableur tenu à jour", "Lecture dans les outils", "Personne ne les relève"] },
      { type: "choix", libelle: "Deux outils donnent-ils le même total ?", options: ["Oui", "Non", "Jamais comparé"] },
      { type: "choix", libelle: "Quand comptez-vous un nouveau client ?", options: ["Commande", "Facture", "Paiement"] },
      { type: "choix", libelle: "Quand comptez-vous une vente ?", options: ["Devis signé", "Commande", "Facture", "Paiement"] },
      { type: "texte", libelle: "Le chiffre qui vous coûte le plus de réunions", lignes: 1 },
      { type: "tableau", titre: "Ce que vous faites quand il bouge", colonnes: ["S'il monte", "S'il baisse"], lignes: 1 },
      { type: "texte", libelle: "La valeur à partir de laquelle vous en parlez", aide: "Fixez-la d'après vos propres relevés.", lignes: 1 },
      { type: "texte", libelle: "Jour et heure de la lecture", lignes: 1 },
    ],
  },

  verdicts: {
    titre: "Ce que votre fiche vous dit",
    texte: "La première ligne qui vous correspond est la bonne.",
    cas: [
      {
        si: "Si la ligne « Ventes en cours » reste vide",
        alors: "Remettez d'abord en ordre votre CRM, le logiciel qui suit vos clients.",
        lien: ["Configurer son CRM en 10 jours", "/blog/cabler-son-crm-en-10-jours"],
      },
      {
        si: "Si deux outils se contredisent, ou si vous n'avez jamais comparé",
        alors: "Désignez l'outil qui fait foi pour chaque chiffre.",
        lien: ["Centraliser ses données", "/cas-usages/centraliser-donnees"],
      },
      {
        si: "Si personne ne relève un de ces chiffres",
        alors: "Nommez quelqu'un ou retirez ce chiffre.",
        lien: ["Tableau de bord PME : quels indicateurs suivre", "/blog/tableau-de-bord-pme-quelles-donnees-suivre"],
      },
      {
        si: "Si quelqu'un refait les exports à la main",
        alors: "Branchez vos sources une à une.",
        lien: ["Données et reporting", "/services/donnees-reporting"],
      },
      {
        si: "Si tout est rempli, sans effort",
        alors: "Rien à acheter pour l'instant. Gardez votre façon de faire.",
        rien: true,
        lien: ["Quelles tâches automatiser en premier", "/ressources/guides/taches-a-automatiser-pme"],
      },
    ],
  },

  blocs: [
    {
      id: "semaine",
      titre: "Les trois chiffres de la semaine",
      cartes: [
        { point: "Ventes en cours : faut-il prospecter davantage ?", comment: "Additionnez vos affaires ouvertes, chacune multipliée par sa chance d'être signée. Source : le CRM.", alerte: "Des affaires ouvertes dont l'étape n'est plus à jour.", source: false },
        { point: "Trésorerie à venir : pouvez-vous investir ou embaucher ?", comment: "Solde actuel, plus les encaissements attendus, moins les paiements prévus, à 30, 60 et 90 jours. Sources : comptabilité et facturation.", alerte: "L'entreprise est rentable sur le papier et le solde prévu passe sous zéro.", source: false },
        { point: "Délai de paiement : faut-il relancer plus tôt ?", comment: "Moyenne des jours entre la facture et l'encaissement, sur les factures réglées. Source : la facturation.", alerte: "La moyenne dépasse le délai écrit dans vos contrats.", source: false },
      ],
      encadre: {
        titre: "Délai de paiement : ce que dit la loi",
        texte: "Entre entreprises, un contrat ne peut pas prévoir plus de 60 jours après la facture, ou 45 jours fin de mois. Sans clause, c'est 30 jours après la livraison ou la prestation. Certains secteurs ont leurs propres délais.",
      },
    },
    {
      id: "mois",
      titre: "Les quatre chiffres du mois",
      cartes: [
        { point: "Coût d'un nouveau client : quel canal garder ?", comment: "Publicité, outils et temps commercial, divisés par le nombre de nouveaux clients. Sources : publicité, CRM, comptabilité.", alerte: "Le temps de vos vendeurs n'y est pas compté.", source: false },
        { point: "Marge par offre : laquelle pousser ?", comment: "Chiffre d'affaires de l'offre moins ses coûts directs, divisé par ce chiffre d'affaires. Sources : facturation, comptabilité.", alerte: "L'offre la plus vendue est aussi celle qui gagne le moins.", source: false },
        { point: "Clients gardés : faut-il mieux suivre les clients actuels ?", comment: "Clients présents au début et à la fin de la période, divisés par ceux du début. Sources : CRM, facturation.", source: false },
        { point: "Prospects qui signent : où perdez-vous les autres ?", comment: "Clients signés, divisés par les prospects qualifiés de la période. Sources : CRM, site, formulaires.", source: false },
      ],
    },
    {
      id: "mots",
      titre: "Trois mots à définir par écrit",
      chapeau: "« Client » et « vente » sont déjà dans votre fiche. Restent ces trois-là, à trancher avec les personnes qui saisissent.",
      tableau: {
        colonnes: ["Le mot", "La question à trancher"],
        lignes: [
          ["Prospect qualifié", "À partir d'un budget, d'un besoin daté ou d'un contact qui décide ?"],
          ["Période", "Où commence la semaine, où finit le mois, et tous vos outils comptent-ils pareil ?"],
          ["Offre", "Où ranger une facture qui en mélange plusieurs ?"],
        ],
      },
    },
    {
      id: "ecran",
      titre: "Passer du tableur à l'écran",
      texte: [
        "Remplissez les sept chiffres à la main pendant quelques semaines : vous verrez quelles définitions ne tiennent pas. Branchez ensuite une source à la fois et comparez avec votre saisie. Gardez un total de contrôle, connu d'avance, qui doit toujours tomber juste.",
        "L'IA vient en dernier. Elle peut résumer l'écart de la semaine, et la personne qui présente le chiffre relit ce résumé. Si les chiffres sont faux, le résumé sera faux et convaincant.",
      ],
    },
  ],

  suite: {
    titre: "Parlons de votre premier chiffre",
    texte: "L'audit est gratuit : {{audit.duree}} en visio avec Simon, sur le chiffre qui vous coûte le plus de réunions. Vous saurez ensuite par écrit, sous {{audit.delai}}, quelles sources relier en premier. Si votre tableur suffit, il vous le dit.",
    joindre: "Joignez votre fiche en répondant à notre e-mail : Simon la lit.",
    pages: [
      ["Relancer les factures impayées", "/blog/relance-factures-impayees-automatique-pme", "si votre délai de paiement s'allonge"],
      ["Calculateur de temps récupérable", "/ressources/outils/calculateur-roi-ia", "pour chiffrer les heures passées en exports"],
    ],
  },

  sources: [
    { qui: "Service-Public, espace entreprises", quoi: "Fiche « Délais de paiement entre professionnels » (F23211), qui applique l'article L441-10 du Code de commerce", date: "vérifiée le 7 août 2026, lue le 24 décembre 2026", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F23211" },
    { qui: "Waimia", quoi: "Article « Tableau de bord PME : quels indicateurs suivre » : formules et sources des sept chiffres", date: "lu le 24 décembre 2026", url: "https://waimia.com/blog/tableau-de-bord-pme-quelles-donnees-suivre" },
  ],
  limites: "Ces formules sont les définitions de travail de Waimia : adaptez-les à votre plan comptable avec votre expert-comptable. Ce modèle ne donne aucune valeur de marché et ne relie pas vos outils entre eux.",

  email: {
    objet: "Votre tableau de bord : trois chiffres par semaine",
    apercu: "Sept chiffres, l'outil où les prendre et la personne qui les présente.",
    utile: "Un tri à faire dès maintenant : devant chaque chiffre que vous suivez, demandez-vous ce que vous feriez s'il doublait demain. Si la réponse est « rien », retirez-le de votre écran.",
    suite: "L'audit est gratuit : {{audit.duree}} en visio avec moi, sur le chiffre qui vous coûte le plus de réunions. Vous saurez ensuite par écrit, sous {{audit.delai}}, quelles sources relier en premier. Si votre tableur suffit, je vous le dis.",
    question: "Quel chiffre vous coûte le plus de réunions en ce moment ?",
  },
};
