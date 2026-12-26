// Texte du document envoyé par e-mail : private/telechargements/guide-achat-claude-pme.pdf
// Après une modification : node scripts/gen-lead-pdf.mjs guide-achat-claude-pme
export default {
  slug: 'guide-achat-claude-pme',
  silo: 'claude',
  titre: 'Quelle formule de Claude pour votre équipe ?',
  promesse: "Comptez vos utilisateurs. Vous saurez quelle formule prendre, combien de sièges payer et ce que cela coûte par mois.",
  pour: 'Dirigeants de TPE et PME',
  mois: 'décembre 2026',

  appels: {
    couverture: "{{audit.duree}} en visio, et vos premières tâches, par écrit.",
    fiche: "Montrez ce calcul à Simon : {{audit.duree}} en visio, et vos premières tâches, par écrit.",
  },
  reponse: {
    titre: "Claude Team, en siège Standard, dès deux personnes",
    texte: "Payé à l'année, un siège Standard coûte 21,60 € par personne et par mois, TVA comprise. Prenez-le pour tout le monde. Après un mois, passez en Premium, à 108 €, les personnes que le quota d'usage arrête en pleine journée. La formule Enterprise se choisit pour ses contrôles, comme le journal d'audit.",
    points: [
      "5 personnes, dont un gros utilisateur : 194,40 € par mois.",
      "15 personnes, dont trois gros utilisateurs : 583,20 € par mois.",
      "40 personnes, dont six gros utilisateurs : 1 382,40 € par mois.",
      "Les comptes gratuits, Pro ou Max ne sont pas prévus pour travailler en entreprise.",
      "Un compte Claude stocke vos données aux États-Unis, quelle que soit la formule.",
    ],
  },

  fiche: {
    titre: "Votre calcul",
    consigne: "Comptez seulement les personnes qui se serviront de Claude chaque semaine.",
    champs: [
      {
        type: 'tableau', titre: "Vos utilisateurs",
        colonnes: ['Ce que la personne fera', 'Combien', 'Siège au départ'],
        lignes: [
          ["Quelques demandes par jour", '', 'Standard'],
          ["Claude ouvert toute la journée", '', 'Standard'],
          ["Du code ou de longues tâches, chaque jour", '', 'Standard, puis Premium si le quota bloque'],
        ],
      },
      {
        type: 'tableau', titre: "Votre budget par mois, TVA comprise",
        colonnes: ['Siège', 'Nombre', "Prix à l'année", 'Total'],
        lignes: [['Standard', '', '21,60 €', ''], ['Premium', '', '108 €', ''], ['Total', '', 'par mois', '']],
      },
      { type: 'texte', libelle: "Plafond mensuel pour l'usage au-delà du quota", aide: "Écrivez 0 € si vous n'en voulez pas. Ce dépassement n'existe que si vous l'activez.", lignes: 1 },
      { type: 'case', libelle: "Un client ou un contrat exige que nos données restent en Europe" },
      { type: 'case', libelle: "Claude doit travailler dans l'un de nos logiciels, sans fenêtre de discussion" },
      { type: 'case', libelle: "Nous devons garder un journal de qui a fait quoi, ou choisir la durée de conservation" },
      { type: 'texte', libelle: "Trois tâches qui reviennent chaque semaine, et le temps qu'elles prennent", lignes: 3 },
      { type: 'texte', libelle: "Qui administre le compte, et qui prend le relais en son absence", lignes: 1 },
    ],
  },

  verdicts: {
    titre: 'Votre formule',
    texte: "Le premier cas qui vous ressemble est le bon.",
    cas: [
      {
        si: "Si aucune tâche ne se répète",
        alors: "N'achetez rien pour l'instant.",
        lien: ['Trouver une tâche à confier', '/ressources/outils/grille-taches-a-automatiser'],
        rien: true,
      },
      {
        si: "Si vous avez coché l'Europe ou le logiciel",
        alors: "Pour l'Europe, Amazon Bedrock ou Google Cloud. Pour le logiciel, l'API, l'accès technique à Claude.",
        lien: ['Relier Claude à vos logiciels', '/services/integration-claude'],
      },
      {
        si: "Si vous avez coché le journal, ou dépassez 150 personnes",
        alors: "Prenez Enterprise, à partir de 20 sièges.",
        lien: ['Préparer une organisation Enterprise', '/services/licences-claude-team-enterprise'],
      },
      {
        si: "Si vous travaillez seul",
        alors: "Prenez une clé d'API. Team commence à deux.",
        lien: ["Utiliser Claude par l'API", '/ressources/guides/claude-api'],
      },
      {
        si: "Si vous êtes entre 2 et 150",
        alors: "Prenez Team en Standard, payé au mois. Ajustez après un mois, puis passez à l'année.",
        lien: ['Vérifier les prix du moment', '/ressources/guides/claude-fonctionnalites-pme'],
      },
    ],
  },

  blocs: [
    {
      id: 'prix',
      titre: "Les prix, en décembre 2026",
      chapeau: "Les euros sont ceux qu'Anthropic, l'éditeur de Claude, affiche en France, TVA de 20 % comprise. Enterprise n'est affiché qu'en dollars hors taxes. Relisez la page de prix le jour où vous signez.",
      tableau: {
        colonnes: ['Formule', "Par mois, à l'année", 'Au mois', 'À savoir'],
        lignes: [
          ['Team Standard', '21,60 €', '25,25 €', 'De 2 à 150 sièges'],
          ['Team Premium', '108 €', '126,28 €', "Cinq fois l'usage d'un siège Standard"],
          ['Enterprise', '20 $ HT', 'Non proposé', "20 sièges au moins, tout l'usage en plus"],
          ['API', "À l'usage", "À l'usage", 'Pas de siège, un développement à prévoir'],
        ],
      },
      texte: [
        "Pro, Max et Ultra sont des comptes de particulier. En Europe, leurs conditions excluent l'usage professionnel. L'entreprise n'y administre rien et ne peut pas fermer l'accès d'un salarié qui part.",
      ],
    },
    {
      id: 'budgets',
      titre: "Le budget de 5, 15 et 40 personnes",
      chapeau: "Ces équipes sont fictives. Les montants valent pour un paiement à l'année, TVA comprise.",
      tableau: {
        colonnes: ['Équipe', 'Sièges', 'Par mois', 'Par an'],
        lignes: [
          ['5 personnes', '4 Standard, 1 Premium', '194,40 €', '2 332,80 €'],
          ['15 personnes', '12 Standard, 3 Premium', '583,20 €', '6 998,40 €'],
          ['40 personnes', '34 Standard, 6 Premium', '1 382,40 €', '16 588,80 €'],
        ],
      },
      texte: [
        "À 15 personnes, les trois sièges Premium font plus de la moitié de la facture. Vérifiez pendant le premier mois que ces trois personnes en ont besoin.",
        "À 40 personnes, Enterprise coûte plus cher que Team. Les sièges et l'usage de six développeurs font entre 1 700 et 2 300 $ HT par mois, contre 1 280 $ HT en Team. L'usage est calculé d'après les moyennes d'Anthropic, de 150 à 250 $ par développeur et par mois. Faites estimer le vôtre avant de signer.",
      ],
    },
    {
      id: 'erreurs',
      titre: "Six erreurs qui coûtent cher",
      cartes: [
        { point: "Payer un compte Pro à chacun", comment: "Chaque salarié règle alors seul ce que l'éditeur peut faire de ses conversations.", source: true },
        { point: "Attendre d'être cinq pour prendre Team", comment: "Le minimum est de deux sièges. Beaucoup de pages françaises disent encore cinq.", source: true },
        { point: "Donner un siège Premium à tout le monde", comment: "Il coûte cinq fois plus cher. La majorité des postes de bureau n'en a pas besoin.", source: false },
        { point: "Oublier que le quota est partagé", comment: "Les conversations, les longues tâches de Cowork et Claude Code puisent dans la même réserve. Un développeur peut se retrouver bloqué pour écrire un e-mail.", source: true },
        { point: "S'engager à l'année dès le premier jour", comment: "Un siège retiré n'est déduit qu'au renouvellement. Payez au mois tant que la répartition n'est pas sûre.", source: true },
        { point: "Laisser l'usage sans plafond", comment: "Une fois activé, le dépassement se paie en plus du siège. Fixez le montant maximal pour toute l'organisation.", source: true },
      ],
    },
    {
      id: 'premier-jour',
      titre: "Le premier jour, dans l'ordre",
      chapeau: "Pour une organisation Team. Les menus sont en anglais dans l'aide d'Anthropic, relue le 24 décembre 2026.",
      cartes: [
        { point: "Nommez deux administrateurs", comment: "Un propriétaire et un remplaçant, avec une adresse professionnelle. Les sièges s'achètent chez Anthropic, au nom de votre entreprise.", source: false },
        { point: "Fixez le plafond de dépense", comment: "Dans Organization settings, Usage. Le plafond par personne n'est pas proposé à toutes les organisations.", source: true },
        { point: "Coupez l'approbation automatique", comment: "Dans Capabilities, le mode « Automatically approve » est permis par défaut. Claude peut alors agir sans redemander.", source: true },
        { point: "Décidez pour le navigateur", comment: "Dans Capabilities aussi, Claude in Chrome et le navigateur intégré sont actifs par défaut. Coupez-les, ou limitez la liste des sites autorisés.", source: true },
        { point: "Reliez un ou deux outils", comment: "La messagerie et les fichiers suffisent pour commencer. Dans Connectors, réglez sur « Always ask », toujours demander, tout ce qui peut écrire ou envoyer.", source: true },
        { point: "Faites signer une page de règles", comment: "Les données interdites, la relecture obligatoire et la personne à prévenir en cas d'erreur.", source: false },
        { point: "Donnez un siège à chaque personne", comment: "Un siège appartient à une personne nommée. Un compte partagé entre collègues est interdit.", source: true },
      ],
    },
    {
      id: 'reponses',
      titre: "Ce qu'Anthropic répond aux acheteurs",
      tableau: {
        colonnes: ['Vous demandez', 'Réponse, au 24 décembre 2026'],
        lignes: [
          ["Mélanger Standard et Premium ?", "Oui, dans la même organisation Team."],
          ["Réduire le nombre de sièges ?", "Oui, avec effet au prochain renouvellement, sans remboursement."],
          ["Nos données servent-elles à l'entraînement ?", "Non par défaut en Team et Enterprise. Un avis donné avec le pouce fait exception, et ce bouton se désactive."],
          ["Où sont-elles stockées ?", "Aux États-Unis. Leur traitement peut aussi passer par l'Europe, l'Asie ou l'Australie. Pour tout garder en Europe : Amazon Bedrock ou Google Cloud."],
          ["Combien de temps ?", "Jusqu'à ce que l'utilisateur supprime la conversation, puis 30 jours au plus. Un avis avec le pouce, ou une conversation signalée pour abus, reste plus longtemps. Une durée au choix demande Enterprise."],
          ["Où est le contrat de sous-traitance des données ?", "Il est inclus dans les conditions commerciales, sous le nom de DPA."],
        ],
      },
    },
    {
      id: 'api',
      titre: "Quand l'API remplace les sièges",
      texte: [
        "Un siège donne une application prête à l'emploi. L'API donne le modèle seul, à brancher dans vos logiciels, et se paie selon le volume traité. Elle convient pour classer des e-mails ou lire des factures en série.",
        "Elle n'a pas d'écran de discussion. Si votre équipe veut écrire ou résumer des documents, prenez des sièges.",
      ],
      encadre: { titre: "Un petit budget d'API est déjà compris", texte: "Team donne chaque mois 20 $ de crédits d'API par siège Standard et 100 $ par siège Premium, 500 $ au plus. Ils ne paient ni Claude Code ni les dépassements, et ne se reportent pas." },
    },
  ],

  exemple: {
    titre: "Exemple fictif : un cabinet de cinq personnes",
    texte: "Le premier mois, tout le monde est en Standard, payé au mois. Une consultante, qui confie de longs dossiers à Claude, est arrêtée par son quota presque chaque jour. Elle seule passe en Premium. Le cabinet s'engage alors à l'année et paie 194,40 € par mois, TVA comprise.",
  },

  suite: {
    titre: "Faites relire votre calcul avant d'acheter",
    texte: "{{audit.promesse}} Nous ne revendons pas de licences : nous installons Claude Team à prix fixe, {{prix.claude.team}} € HT jusqu'à {{prix.claude.team.personnes}} personnes.",
    joindre: "Joignez votre fiche en répondant à notre e-mail : Simon la lit.",
    pages: [
      ['Fonctionnalités, formules et prix de Claude', '/ressources/guides/claude-fonctionnalites-pme', "La grille tenue à jour, formule par formule."],
      ['Claude ou ChatGPT pour une PME', '/ressources/comparatifs/claude-vs-chatgpt-pme', "Si vous hésitez encore entre les deux."],
      ['Kit de conformité Claude', '/ressources/outils/kit-conformite-claude-entreprise', "Les réglages et les écrits, avant d'inviter l'équipe."],
    ],
  },

  sources: [
    { qui: 'Anthropic', quoi: 'Prix de Claude en France, TVA comprise', date: 'relevés le 25 décembre 2026', url: 'https://claude.com/fr/pricing' },
    { qui: 'Anthropic', quoi: 'Prix de Claude en dollars hors taxes', date: 'relus le 24 décembre 2026', url: 'https://claude.com/pricing' },
    { qui: 'Anthropic', quoi: 'Formule Team', date: 'lue le 24 décembre 2026', url: 'https://support.claude.com/en/articles/9266767-what-is-the-team-plan' },
    { qui: 'Anthropic', quoi: 'Sièges Team, achat et réduction', date: 'lue le 24 décembre 2026', url: 'https://support.claude.com/en/articles/12004354-purchase-and-manage-seats-on-team-plans' },
    { qui: 'Anthropic', quoi: "Crédits d'usage et plafonds", date: 'lue le 24 décembre 2026', url: 'https://support.claude.com/en/articles/12005970' },
    { qui: 'Anthropic', quoi: "Crédits d'API compris dans Team", date: 'lue le 24 décembre 2026', url: 'https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers' },
    { qui: 'Anthropic', quoi: 'Réglages de Cowork et du navigateur', date: 'lue le 24 décembre 2026', url: 'https://support.claude.com/en/articles/13455879' },
    { qui: 'Anthropic', quoi: 'Lieu de stockage des données', date: 'mise à jour le 15 juin 2026', url: 'https://privacy.claude.com/en/articles/7996890' },
    { qui: 'Anthropic', quoi: 'Claude en Europe, par cloud', date: 'lue le 26 décembre 2026', url: 'https://claude.com/regional-compliance' },
    { qui: 'Anthropic', quoi: "Durée de conservation des données d'une organisation", date: 'mise à jour le 1er juillet 2026', url: 'https://privacy.claude.com/en/articles/7996866' },
    { qui: 'Anthropic', quoi: 'Conditions grand public pour les résidents européens', date: 'lues le 24 décembre 2026', url: 'https://www.anthropic.com/legal/consumer-terms' },
    { qui: 'Anthropic', quoi: 'Coût moyen de Claude Code par développeur', date: 'lue le 24 décembre 2026', url: 'https://code.claude.com/docs/en/costs' },
  ],
  limites: "Anthropic change souvent ses formules et ses prix. Les calculs laissent de côté les dépassements, le taux de change et votre temps de mise en place.",

  email: {
    objet: 'Claude : combien de sièges, et à quel prix ?',
    apercu: "Le calcul pour 5, 15 et 40 personnes, et la fiche pour faire le vôtre.",
    utile: "Avant tout calcul, regardez quels comptes votre équipe utilise déjà. En Europe, les conditions des comptes gratuits et Pro excluent l'usage professionnel. Team commence à deux personnes.",
    question: "Combien de personnes se serviraient de Claude chaque semaine chez vous ?",
  },
};
