// Texte du document envoyé par e-mail : private/telechargements/plan-montee-en-competence-ia-equipe.pdf
// Après une modification : node scripts/gen-lead-pdf.mjs plan-montee-en-competence-ia-equipe
export default {
  slug: "plan-montee-en-competence-ia-equipe",
  silo: "formation",
  titre: "Former à l'IA : qui d'abord, et à quoi",
  promesse: "Vous saurez qui former en premier, sur quelle tâche, et comment voir à 30 et 90 jours si la formation a servi.",
  pour: "Dirigeants de TPE et PME",
  duree: "Une séance de travail, avec les personnes concernées",
  mois: "décembre 2026",

  appels: {
    couverture: "{{audit.duree}} en visio. Vous saurez, par écrit, si une formation est la bonne réponse.",
    fiche: "Montrez-la à Simon : {{audit.duree}} en visio, et par écrit qui former d'abord, sur quel outil.",
  },
  reponse: {
    titre: "D'abord la personne qui refait la même tâche chaque semaine",
    texte: "Choisissez une tâche fréquente, sans donnée sensible, et formez la personne qui la fait. Pour vérifier que cela sert, regardez-la refaire cette tâche avec l'assistant. Comparez le temps passé au départ, à 30 et à 90 jours.",
    points: [
      "Choisissez l'assistant et ouvrez un compte professionnel par participant avant la session.",
      "Écrivez vos règles d'usage avant la session, sinon chacun repartira avec les siennes.",
      "Nommez un référent. Il lui faut une demi-journée par mois.",
      "Gardez pour plus tard les tâches qui touchent la santé, les salariés ou un secret d'affaires.",
    ],
  },

  fiche: {
    titre: "Votre tâche de départ",
    consigne: "Remplissez cette fiche avec un responsable d'équipe et quelqu'un qui se sert déjà d'un assistant IA, même s'il ne l'a jamais dit. Une tâche s'écrit avec un verbe : « répondre aux demandes de devis ».",
    champs: [
      { type: "tableau", titre: "Les tâches qui reviennent chaque semaine", colonnes: ["Qui", "Tâche", "Temps par semaine", "Donnée sensible ?"], lignes: 5 },
      { type: "texte", libelle: "La tâche par laquelle vous commencez, et qui la fait", aide: "Fréquente, répétitive, sans donnée sensible.", lignes: 2 },
      { type: "choix", libelle: "Ce qu'il faut pour cette tâche", options: ["Mieux se servir d'un assistant", "Relier l'IA à nos logiciels"] },
      { type: "choix", libelle: "Aujourd'hui, avec un assistant IA, cette personne", options: ["ne s'en sert pas", "s'en sert et vérifie", "écrit des consignes reprises par d'autres"] },
      { type: "case", libelle: "Un compte professionnel est prévu pour chaque participant." },
      { type: "case", libelle: "Les données à ne jamais coller dans l'outil sont écrites." },
      { type: "case", libelle: "Quelqu'un relit tout texte avant qu'il parte chez un client." },
      { type: "case", libelle: "Un référent est nommé, avec une demi-journée par mois." },
      {
        type: "tableau",
        titre: "La preuve que cela sert",
        colonnes: ["À relever", "Départ", "30 jours", "90 jours"],
        lignes: [
          ["Temps passé sur la tâche", "", "", ""],
          ["Personnes qui s'en servent chaque semaine", "", "", ""],
          ["Consignes reprises par un collègue", "", "", ""],
        ],
      },
    ],
  },

  verdicts: {
    titre: "Ce que votre fiche vous dit",
    texte: "La première ligne qui vous correspond est la bonne.",
    cas: [
      {
        si: "Si aucune tâche ne convient",
        alors: "Rien à acheter pour l'instant. Une formation n'y changerait rien.",
        rien: true,
        lien: ["Diagnostic IA en dix questions", "/ressources/diagnostics/maturite-ia"],
      },
      {
        si: "S'il faut relier l'IA à vos logiciels",
        alors: "Former ne suffira pas. Faites d'abord relier les outils, sur un devis à part.",
        lien: ["Implémentation IA en PME", "/services/implementation-ia-pme"],
      },
      {
        si: "Si une des quatre cases reste vide",
        alors: "Réglez ce point. Pour les règles, une page suffit.",
        lien: ["Charte IA d'entreprise, le modèle", "/ressources/outils/charte-ia-entreprise"],
      },
      {
        si: "Si cette personne écrit déjà des consignes",
        alors: "Faites-en votre référent, puis formez un collègue.",
        lien: ["Formation IA générative : le programme à exiger", "/blog/formation-ia-generative-pme"],
      },
      {
        si: "Si la tâche est choisie et tout est coché",
        alors: "Formez cette personne maintenant et notez la date des 30 jours.",
        lien: ["Formation IA en entreprise", "/formations/ia-entreprise"],
      },
    ],
  },

  blocs: [
    {
      id: "niveaux",
      titre: "Quatre niveaux, et la preuve de chacun",
      chapeau: "Tout le monde n'a pas besoin du même niveau. Un dirigeant qui valide des usages n'apprend pas comme la personne qui rédige vingt réponses par jour.",
      tableau: {
        colonnes: ["Niveau", "La preuve"],
        lignes: [
          ["Spectateur", "Cite les règles de l'entreprise, sans utiliser d'assistant."],
          ["Utilisateur", "Refait une de ses tâches devant vous et vérifie la réponse."],
          ["Praticien", "A écrit une consigne qu'au moins un collègue utilise."],
          ["Référent", "Tient un point d'usage à date fixe et en garde un compte rendu."],
        ],
      },
    },
    {
      id: "organisme",
      titre: "Six questions à poser à l'organisme",
      chapeau: "Un bon parcours part de vos vraies tâches, laisse quelques semaines de pratique, puis revient sur les blocages.",
      cartes: [
        { point: "La session part-elle de nos tâches, ou d'un support identique pour tous ?" },
        { point: "Le programme est-il daté, avec ses objectifs, sa durée et son public ?" },
        { point: "Votre certification Qualiopi est-elle en cours de validité ?" },
        { point: "Le prix est-il par session ou par participant, et que comprend-il ?" },
        { point: "Que gardons-nous : consignes, supports, feuilles de présence ?" },
        { point: "Qui répond à nos questions le mois suivant ?" },
      ],
      encadre: {
        titre: "Et chez Waimia",
        texte: "Simon anime des sessions de huit personnes au plus. La session coûte {{prix.formation.f1}} € HT pour {{prix.formation.f1.heures}} heures, {{prix.formation.f2}} € HT pour {{prix.formation.f2.heures}} heures. Elle est portée par Akigora, organisme certifié Qualiopi.",
      },
    },
    {
      id: "opco",
      titre: "Faire financer la formation",
      chapeau: "Votre OPCO, ou opérateur de compétences, gère les fonds de formation de votre branche. Lui seul peut vous dire oui, et personne ne connaît le montant avant sa réponse.",
      cartes: [
        { point: "Trouvez votre OPCO", comment: "Passez par le moteur de France compétences, avec votre SIRET ou l'IDCC, le code de votre convention collective.", source: true },
        { point: "Vérifiez Qualiopi", comment: "Cette certification qualité est exigée depuis le 1er janvier 2022 pour accéder aux fonds publics ou mutualisés.", alerte: "On vous la présente comme une garantie de prise en charge. Elle n'en est pas une.", source: true },
        { point: "Déposez le dossier avant le début", comment: "Au moins 15 jours calendaires avant chez Constructys (bâtiment), deux mois chez OPCO Santé pour une réponse garantie.", alerte: "Vous signez avant d'avoir la réponse.", source: true },
        { point: "Prévoyez d'avancer l'argent", comment: "Depuis le 1er octobre 2026, vous payez en principe l'organisme, puis l'OPCO vous rembourse. Sous 50 salariés, l'OPCO peut encore payer directement une formation du plan de développement des compétences.", source: true },
      ],
    },
    {
      id: "suite-90",
      titre: "À 90 jours, trois issues",
      tableau: {
        colonnes: ["Ce que vous voyez", "Ce que vous faites"],
        lignes: [
          ["La tâche se fait avec l'assistant", "Passez à la personne ou à l'équipe suivante."],
          ["Cela marche pour une partie du travail", "Demandez un accompagnement sur le reste, sans refaire une session."],
          ["Plus personne ne s'en sert", "Regardez le référent et les règles avant de racheter une formation."],
        ],
      },
    },
  ],

  suite: {
    titre: "Former, ou commencer par autre chose",
    texte: "L'audit est gratuit : {{audit.duree}} en visio avec Simon, sur votre liste de tâches. Vous saurez ensuite par écrit, sous {{audit.delai}}, si une formation est la bonne réponse et sur quel outil. Si rien ne vaut le coup, il vous le dit.",
    joindre: "Joignez votre fiche en répondant à notre e-mail : Simon la lit.",
    pages: [
      ["Financer une formation IA par l'OPCO", "/ressources/guides/financement-formation-ia-opco", "le devis, la convention et les délais du dossier"],
      ["Formations IA", "/formations", "les programmes, leur durée et leur prix"],
    ],
  },

  sources: [
    { qui: "France compétences", quoi: "« Qualiopi : l'obligation qualité en vigueur depuis le 1er janvier 2022 »", date: "lu le 24 décembre 2026", url: "https://www.francecompetences.fr/fiche/qualiopi-lobligation-qualite-en-vigueur-depuis-le-1er-janvier-2022/" },
    { qui: "Constructys", quoi: "Modalités de participation financière 2027", date: "17 décembre 2026", url: "https://www.constructys.fr/decouvrez-les-modalites-de-participation-financiere-2027/" },
    { qui: "OPCO Santé", quoi: "Conditions générales de gestion 2026", date: "applicables au 1er janvier 2026", url: "https://www.opco-sante.fr/app/uploads/2026/01/opco0235_conditions-generales-de-gestion-hp-2026_pdf_site.pdf" },
    { qui: "Atlas", quoi: "Réforme de la TVA : le financement de vos formations", date: "1er octobre 2026", url: "https://www.opco-atlas.fr/actualites/reforme-de-la-tva-ce-qui-change-pour-le-financement-de-vos-formations.html" },
    { qui: "AKTO", quoi: "Facturation électronique et TVA", date: "mis à jour le 26 novembre 2026", url: "https://www.akto.fr/facturation-electronique-tva/" },
  ],
  limites: "Aucune source lue ne chiffre l'effet d'une formation IA sur la productivité d'une PME, et ce plan n'en promet aucun. Les niveaux sont un repère de Waimia. Les règles de financement changent selon l'OPCO, la branche et l'année : confirmez-les avec votre conseiller. Si vous avez des représentants du personnel, vérifiez avec votre conseil s'il faut les consulter.",

  email: {
    objet: "Votre plan de formation IA : par qui commencer",
    apercu: "Une fiche à remplir, et deux dates pour voir si la formation a servi.",
    utile: "Un premier geste pour aujourd'hui : demandez à chacun la tâche qu'il refait chaque semaine et le temps qu'elle lui prend. La plus longue qui ne touche aucune donnée sensible fait un bon point de départ.",
    suite: "L'audit est gratuit : {{audit.duree}} en visio avec moi, sur votre liste de tâches. Vous saurez ensuite par écrit, sous {{audit.delai}}, si une formation est la bonne réponse et sur quel outil. Si rien ne vaut le coup, je vous le dis.",
    question: "Qui, dans votre équipe, se sert déjà d'un assistant IA ?",
  },
};
