// Texte du document envoyé par e-mail : private/telechargements/kit-conformite-claude-entreprise.pdf
// Après une modification : node scripts/gen-lead-pdf.mjs kit-conformite-claude-entreprise
export default {
  slug: 'kit-conformite-claude-entreprise',
  silo: 'claude',
  titre: "Avant d'ouvrir Claude à votre équipe",
  promesse: "Six réglages à faire, quatre écrits à garder. Vous saurez ce qui manque avant d'inviter la première personne.",
  pour: 'Dirigeants de TPE et PME, et la personne qui administre Claude',
  mois: 'décembre 2026',

  appels: {
    couverture: "{{audit.duree}} en visio, et la première tâche, par écrit.",
    fiche: "Quelle tâche en premier ? {{audit.duree}} en visio avec Simon, et la réponse par écrit.",
  },
  reponse: {
    titre: "Réglez le compte avant d'inviter la première personne",
    texte: "Dans un compte Team neuf, Claude peut agir sans demander d'accord et se servir d'un navigateur. Chacun peut aussi publier des consignes pour toute l'équipe. Commencez par six réglages. Quatre écrits gardent ensuite la trace de vos décisions.",
    points: [
      "Coupez l'approbation automatique, permise par défaut.",
      "Coupez le navigateur, ou limitez-le à une liste de sites.",
      "Fixez un plafond de dépense pour toute l'organisation.",
      "Faites signer une page de règles à chaque utilisateur.",
      "Rangez le contrat sur les données et commencez un registre des usages.",
    ],
  },

  fiche: {
    titre: "Ce qui est réglé, ce qui est écrit",
    consigne: "Cochez avec le compte administrateur ouvert devant vous. Les six premières cases sont des réglages, les quatre suivantes des écrits. Le chemin de chaque réglage est donné plus loin.",
    champs: [
      { type: 'texte', libelle: "La personne qui administre Claude, et son remplaçant", lignes: 1 },
      { type: 'case', libelle: "Un plafond de dépense mensuel est fixé pour toute l'organisation" },
      { type: 'case', libelle: "L'approbation automatique est coupée" },
      { type: 'case', libelle: "Claude demande un accord avant d'écrire ou d'envoyer dans un outil relié" },
      { type: 'case', libelle: "Le navigateur est coupé, ou limité à une liste de sites" },
      { type: 'case', libelle: "Les tâches planifiées et l'accès aux ordinateurs sont coupés, ou suivis par quelqu'un" },
      { type: 'case', libelle: "Une consigne publiée pour tous est relue avant" },
      { type: 'case', libelle: "Le contrat sur les données (DPA) est rangé, avec sa date" },
      { type: 'case', libelle: "Chaque utilisateur a signé la page de règles" },
      { type: 'case', libelle: "La liste des personnes formées est à jour" },
      { type: 'case', libelle: "Le registre des usages est commencé" },
      { type: 'tableau', titre: "Registre des usages", colonnes: ['Usage et service', 'Données', 'Outils reliés', 'Qui relit'], lignes: 4 },
      { type: 'choix', libelle: "Un client exige que ses données restent en Europe", options: ['Oui', 'Non'] },
      { type: 'choix', libelle: "Un client exige un journal d'audit ou une durée de conservation précise", options: ['Oui', 'Non'] },
      { type: 'choix', libelle: "Un usage touche au recrutement, à l'évaluation de salariés, au crédit ou à la santé", options: ['Oui', 'Non'] },
    ],
  },

  verdicts: {
    titre: 'Ouvrir ou attendre',
    cas: [
      {
        si: "Si un client exige l'Europe",
        alors: "Un compte Claude ne suffit pas. Prenez Amazon Bedrock ou Google Cloud, réglés pour l'Europe.",
        lien: ['Où vont vos données avec Claude', '/ressources/guides/claude-rgpd-pme'],
      },
      {
        si: "Si un client exige un journal d'audit ou une durée de conservation",
        alors: "Prenez Enterprise, à partir de 20 sièges.",
        lien: ['Préparer une organisation Enterprise', '/services/licences-claude-team-enterprise'],
      },
      {
        si: "Si vous visez un usage sensible",
        alors: "Recrutement, évaluation, crédit, santé : demandez d'abord l'avis de votre conseil.",
        lien: ['Voir ce que la loi demande', '/conformite-ia'],
      },
      {
        si: "Si une case reste vide",
        alors: "N'invitez personne avant de l'avoir cochée.",
        lien: ["Partir d'un modèle de charte à compléter", '/ressources/outils/charte-ia-entreprise'],
      },
      {
        si: "Si les dix cases sont cochées",
        alors: "Rien d'autre à faire pour l'instant. Invitez l'équipe.",
        lien: ['Suivre les 90 premiers jours', '/ressources/outils/checklist-90-jours-claude'],
        rien: true,
      },
    ],
  },

  blocs: [
    {
      id: 'reglages',
      titre: "Les réglages, un par un",
      chapeau: "Pour une organisation Team, d'après l'aide d'Anthropic relue le 24 décembre 2026. Tout se trouve dans Organization settings, avec le compte du propriétaire. Nous gardons les noms anglais des menus. Les deux derniers points s'ajoutent à ceux de la fiche.",
      cartes: [
        { point: "Plafond de dépense", comment: "Menu Usage. Le dépassement du quota n'existe que si vous l'activez. Fixez alors un maximum par mois.", source: true },
        { point: "Approbation automatique", comment: "Menu Capabilities, mode « Automatically approve ». Il est permis par défaut. Coupez-le, et Claude demandera l'accord de la personne.", alerte: "Sur Team, ce mode devient peu à peu celui des nouvelles tâches.", source: true },
        { point: "Accord avant d'écrire", comment: "Menu Connectors. Réglez sur « Always ask » les actions qui écrivent ou envoient. Dans Capabilities, « Always allow » est coupé par défaut, laissez-le ainsi.", alerte: "Couper « Always allow » ne freine ni les tâches planifiées, ni l'approbation automatique.", source: true },
        { point: "Navigateur", comment: "Menu Capabilities. Le navigateur intégré et l'extension Chrome y sont actifs par défaut. Une même liste de sites autorisés vaut pour les deux.", alerte: "L'extension voit ce que voit la personne connectée.", source: true },
        { point: "Tâches planifiées", comment: "Menu Capabilities, « Scheduled tasks ». Elles tournent en ligne, ordinateur éteint. Coupez-les tant que personne n'en a besoin.", alerte: "Elles gardent les accords donnés une fois pour toutes.", source: true },
        { point: "Accès aux ordinateurs", comment: "Menu Capabilities, « Computer access ». Claude peut agir sur un ordinateur relié, depuis un téléphone ou une tâche planifiée. Coupez ce réglage au départ.", source: true },
        { point: "Consignes et modules", comment: "Menu Plugins & skills, onglet Policy. La publication est ouverte à tous par défaut. Passez-la sur « Requires review ».", alerte: "Un module mal choisi peut faire sortir des données. Quelqu'un doit le lire avant de l'installer.", source: true },
        { point: "Avis avec le pouce", comment: "Noter une réponse envoie toute la conversation à Anthropic, qui peut s'en servir pour l'entraînement. Coupez « Rate chats » dans Data and privacy.", source: true },
        { point: "Historique sur les ordinateurs", comment: "Les tâches de Cowork lancées sur un poste y laissent leur historique. Vous ne pouvez ni le gérer ni l'effacer à distance.", alerte: "N'y mettez aucune donnée sensible.", source: true },
      ],
      encadre: { titre: "Deux dates à connaître", texte: "Depuis le 1er décembre 2026, Team réunit la discussion et Cowork, qui mène les longues tâches, sauf refus d'un propriétaire. Le 1er février 2027, l'ancienne version s'arrête et l'exécution en ligne s'active pour tous." },
    },
    {
      id: 'formules',
      titre: "Team ou Enterprise, contrôle par contrôle",
      chapeau: "Si l'un de ces contrôles vous est imposé, il décide de la formule.",
      tableau: {
        colonnes: ['Contrôle', 'Team', 'Enterprise'],
        lignes: [
          ["Connexion unique avec l'annuaire de l'entreprise (SSO)", 'Oui', 'Oui'],
          ["Création et retrait automatiques des comptes (SCIM)", 'Non', 'Oui'],
          ["Journaux d'audit", 'Non', 'Oui'],
          ["Durée de conservation au choix", 'Non', 'Oui'],
          ["Droits différents selon le rôle", 'Non', 'Oui'],
        ],
      },
    },
    {
      id: 'donnees',
      titre: "Où vont vos données",
      tableau: {
        colonnes: ['Sujet', 'Ce que dit Anthropic', 'Ce que vous faites'],
        lignes: [
          ['Stockage', "Aux États-Unis. Le traitement peut passer par l'Europe, l'Asie ou l'Australie.", "Écrivez-le dans votre registre RGPD. Pour l'Europe : Amazon Bedrock ou Google Cloud."],
          ['Entraînement', "Non par défaut en Team et Enterprise.", "Interdisez les comptes personnels, où chacun règle ce point seul."],
          ['Conservation', "Jusqu'à la suppression de la conversation, puis 30 jours au plus. Un avis avec le pouce, ou une conversation signalée pour abus, reste plus longtemps.", "Demandez à l'équipe de supprimer ce qui ne sert plus."],
          ['Contrat', "Le DPA est inclus dans les conditions commerciales, sans signature à part.", "Gardez une copie datée."],
          ['Transfert hors Europe', "Encadré par les clauses types de la Commission européenne.", "Faites-les lire à votre conseil."],
          ['Sous-traitants', "Liste publique. Vous avez 15 jours pour refuser un nouveau nom.", "Joignez la liste à votre registre."],
          ['Incident', "Anthropic prévient par écrit sous 48 heures au plus.", "Prévoyez qui prévient la CNIL, si possible sous 72 heures."],
        ],
      },
    },
    {
      id: 'regles',
      titre: "Les règles à faire signer",
      chapeau: "Copiez ce texte et remplacez les crochets par vos noms. Relisez-le chaque année, et à chaque nouvel outil.",
      texte: [
        "Claude s'utilise avec le compte de l'entreprise, jamais un compte personnel.",
        "Ne passent jamais par Claude : données de santé ou bancaires, numéros de sécurité sociale, pièces d'identité, dossiers de salariés ou de candidats, mots de passe, informations financières non publiées.",
        "Un document sous accord de confidentialité n'y passe qu'avec l'accord écrit de l'autre partie.",
        "Une réponse de Claude est un brouillon. Celui qui l'utilise la relit et en répond.",
        "Rien ne part à l'extérieur sans l'accord d'une personne. Claude ne paie ni ne signe.",
        "Tout nouvel outil ou module se demande à [nom de l'administrateur].",
        "Un e-mail ou une page web peut cacher des consignes. On relit avant de laisser Claude agir.",
        "Un doute, une erreur ou une fuite se signale aussitôt à [nom et adresse].",
      ],
    },
    {
      id: 'usage-sensible',
      titre: "Avant un usage sensible, huit questions",
      chapeau: "Le RGPD demande une analyse d'impact quand un traitement présente un risque élevé pour les personnes. Votre conseil dit si c'est votre cas. Ces réponses lui feront gagner du temps.",
      cartes: [
        { point: "Quelle tâche, dans quel service ?" },
        { point: "Quelles données, dont lesquelles sont sensibles ?" },
        { point: "Combien de personnes sont concernées, et qui sont-elles ?" },
        { point: "La tâche marche-t-elle avec moins de données, ou des noms masqués ?" },
        { point: "Quels outils sont reliés, en lecture ou en écriture ?" },
        { point: "Que se passe-t-il si Claude se trompe, ou si une donnée sort ?" },
        { point: "Quels réglages et quelle relecture réduisent ce risque ?" },
        { point: "Qui a décidé, et à quelle date revoit-on la décision ?" },
      ],
    },
    {
      id: 'prestataire',
      titre: "Cinq questions à votre prestataire",
      cartes: [
        { point: "Quels modules installez-vous, et qui en a lu le contenu ?" },
        { point: "Avec quel compte chaque outil relié agit-il, et avec quels droits ?" },
        { point: "Quelles actions attendent l'accord d'une personne ?" },
        { point: "Qu'est-ce qui est enregistré, où, et combien de temps ?" },
        { point: "Que récupérons-nous si nous arrêtons : consignes, documentation, accès ?" },
      ],
    },
    {
      id: 'ai-act',
      titre: "Les dates du règlement européen sur l'IA (AI Act)",
      tableau: {
        colonnes: ['Date', "Ce qui s'applique", 'Pour vous'],
        lignes: [
          ['2 février 2025', "Usages interdits, et mesures pour former ceux qui se servent de l'IA", "Former, puis garder une trace datée"],
          ['2 août 2026', "Transparence", "Signaler une image qui pourrait passer pour vraie, et annoncer un assistant automatique"],
          ['2 décembre 2027', "Usages à haut risque, dont l'emploi et le crédit", "Vérifier avant de trier des CV ou d'évaluer des salariés"],
          ['2 août 2028', "IA intégrée à des produits réglementés", "Concerne surtout les fabricants"],
        ],
      },
    },
  ],

  exemple: {
    titre: "Une ligne de registre remplie",
    texte: "Réponses aux clients, service support. Données : nom, e-mail et demande du client. Outil relié : la boîte partagée, en lecture. Relecture : la personne du support, avant chaque envoi.",
  },

  suite: {
    titre: "Choisissons la première tâche à confier à Claude",
    texte: "{{audit.promesse}} Ce n'est pas un audit de conformité.",
    joindre: "Joignez votre fiche en répondant à notre e-mail : Simon la lit.",
    pages: [
      ['Modèle de charte IA', '/ressources/outils/charte-ia-entreprise', "Les règles complètes, en Word, pour tous vos outils d'IA."],
      ['Claude et le RGPD', '/ressources/guides/claude-rgpd-pme', "Le contrat, le registre et l'analyse d'impact en détail."],
      ['Les plugins Claude en entreprise', '/ressources/guides/claude-plugins-entreprise', "Partager des consignes à toute l'équipe sans perdre le contrôle."],
    ],
  },

  sources: [
    { qui: 'Anthropic', quoi: 'Réglages de Cowork, Team et Enterprise', date: 'lue le 24 décembre 2026', url: 'https://support.claude.com/en/articles/13455879-use-claude-cowork-on-team-and-enterprise-plans' },
    { qui: 'Anthropic', quoi: 'Discussion et Cowork réunis, organisations Team', date: 'lue le 24 décembre 2026', url: 'https://support.claude.com/en/articles/18342806-set-up-and-manage-the-new-unified-claude-experience-for-your-team-organization' },
    { qui: 'Anthropic', quoi: 'Contrôles de Claude in Chrome', date: 'lue le 24 décembre 2026', url: 'https://support.claude.com/en/articles/13065128-claude-in-chrome-admin-controls' },
    { qui: 'Anthropic', quoi: "Crédits d'usage et plafonds", date: 'lue le 24 décembre 2026', url: 'https://support.claude.com/en/articles/12005970-manage-usage-credits-for-team-and-seat-based-enterprise-plans' },
    { qui: 'Anthropic', quoi: 'Consignes partagées et publication', date: 'lue le 24 décembre 2026', url: 'https://support.claude.com/en/articles/13119606' },
    { qui: 'Anthropic', quoi: 'Comparaison de Team et Enterprise', date: 'lue le 24 décembre 2026', url: 'https://claude.com/pricing' },
    { qui: 'Anthropic', quoi: 'Lieu de stockage des données', date: 'mise à jour le 15 juin 2026', url: 'https://privacy.claude.com/en/articles/7996890' },
    { qui: 'Anthropic', quoi: 'Claude en Europe, par cloud', date: 'lue le 26 décembre 2026', url: 'https://claude.com/regional-compliance' },
    { qui: 'Anthropic', quoi: "Durée de conservation des données d'une organisation", date: 'mise à jour le 1er juillet 2026', url: 'https://privacy.claude.com/en/articles/7996866' },
    { qui: 'Anthropic', quoi: 'Contrat de sous-traitance des données (DPA)', date: 'en vigueur depuis le 24 février 2025', url: 'https://www.anthropic.com/legal/data-processing-addendum' },
    { qui: 'CNIL', quoi: "Analyse d'impact relative à la protection des données", date: 'lue le 6 octobre 2026', url: 'https://www.cnil.fr/fr/RGPD-analyse-impact-protection-des-donnees-aipd' },
    { qui: 'Union européenne', quoi: "Règlement (UE) 2024/1689 sur l'IA, version consolidée au 27 juillet 2026", date: 'lu le 16 octobre 2026', url: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02024R1689-20260727' },
  ],
  limites: "Ce kit ne remplace pas un avis juridique. Les réglages de Claude changent souvent. Vérifiez chacun dans votre propre compte.",

  email: {
    objet: "Claude : les réglages à faire avant l'équipe",
    apercu: "Six réglages, quatre écrits, et une page de règles à faire signer.",
    utile: "Un réglage à vérifier dès aujourd'hui : dans Organization settings, menu Capabilities, le mode « Automatically approve » est permis par défaut. Coupez-le tant que vos règles ne sont pas écrites.",
    question: "Qui administre Claude chez vous aujourd'hui ?",
  },
};
