// Texte du document envoyé par e-mail : private/telechargements/pack-skills-claude-pme.pdf
// Après une modification : node scripts/gen-lead-pdf.mjs pack-skills-claude-pme
export default {
  slug: 'pack-skills-claude-pme',
  silo: 'claude',
  titre: "Huit consignes pour Claude : laquelle installer d'abord ?",
  promesse: "Comptez le temps que prend chaque tâche. Vous saurez laquelle confier à Claude, et comment l'installer.",
  pour: 'Dirigeants de TPE et PME',
  mois: 'décembre 2026',

  appels: {
    couverture: "{{audit.duree}} en visio, et vos tâches classées, par écrit.",
    fiche: "Montrez ce relevé à Simon : {{audit.duree}} en visio, et vos tâches classées, par écrit.",
  },
  reponse: {
    titre: "Celle de la tâche qui vous prend le plus de temps",
    texte: "Une consigne prête à l'emploi est une procédure écrite que Claude suit chaque fois que la tâche revient. Anthropic appelle cela un skill. Le pack en contient huit. Installez-en une seule. Essayez-la trois fois avant de passer à la suivante.",
    points: [
      "Seul compte le nombre d'heures par mois.",
      "En cas d'égalité, prenez la charte rédactionnelle. Le tri des e-mails s'en sert aussi.",
      "L'adaptation demande 15 à 45 minutes, selon notre estimation.",
      "Si la tâche n'a pas de procédure écrite, écrivez-la avant d'installer quoi que ce soit.",
    ],
  },

  fiche: {
    titre: "Votre tâche la plus lourde",
    consigne: "Notez combien de fois la tâche revient par mois, et sa durée. Multipliez. Le plus grand total passe en premier.",
    champs: [
      {
        type: 'tableau', titre: "Vos huit tâches",
        colonnes: ['La tâche', 'Fois par mois', 'Minutes', 'Total'],
        lignes: [
          ['Préparer un devis', '', '', ''],
          ['Rédiger un compte rendu', '', '', ''],
          ['Relancer une facture impayée', '', '', ''],
          ['Écrire une fiche de poste', '', '', ''],
          ['Suivre vos concurrents', '', '', ''],
          ['Faire le rapport du mois', '', '', ''],
          ['Écrire ou relire un texte public', '', '', ''],
          ['Trier les e-mails reçus', '', '', ''],
        ],
      },
      { type: 'texte', libelle: "La tâche choisie, et la personne qui relira", lignes: 1 },
      { type: 'choix', libelle: "Deux personnes feraient cette tâche de la même façon", options: ['Oui', 'Non'] },
      { type: 'choix', libelle: "Vos comptes Claude aujourd'hui", options: ['Team ou Enterprise', 'Gratuit, Pro ou Max', 'Aucun'] },
      { type: 'choix', libelle: "La tâche doit lire ou remplir un de vos logiciels", options: ['Oui', 'Non'] },
      { type: 'case', libelle: "Essai 1, une demande normale : le format est bon et chaque chiffre est juste" },
      { type: 'case', libelle: "Essai 2, une information manque : Claude la demande" },
      { type: 'case', libelle: "Essai 3, une autre demande : la consigne ne se déclenche pas" },
    ],
  },

  verdicts: {
    titre: 'Installer ou attendre',
    texte: "Le premier cas qui vous ressemble est le bon.",
    cas: [
      {
        si: "Si chacun s'y prend à sa façon",
        alors: "N'installez rien pour l'instant. Écrivez d'abord la procédure.",
        lien: ['Choisir et décrire une tâche', '/ressources/guides/taches-a-automatiser-pme'],
        rien: true,
      },
      {
        si: "Si vous n'avez ni Team ni Enterprise",
        alors: "Ouvrez d'abord un compte Team. En Europe, Gratuit, Pro et Max excluent l'usage professionnel.",
        lien: ['Choisir votre formule', '/ressources/outils/guide-achat-claude-pme'],
      },
      {
        si: "Si la tâche passe par un logiciel",
        alors: "Reliez-le aussi à Claude, avec des droits limités.",
        lien: ['Relier Claude à vos logiciels', '/services/integration-claude'],
      },
      {
        si: "Si l'un des trois essais échoue",
        alors: "Corrigez la consigne. Les causes sont plus loin.",
        lien: ['Corriger une consigne', '/ressources/guides/claude-skills'],
      },
      {
        si: "Si aucun de ces cas n'est le vôtre",
        alors: "Installez la consigne cette semaine. Servez-vous-en dix fois avant la suivante.",
        lien: ['Prévoir les semaines suivantes', '/ressources/outils/checklist-90-jours-claude'],
      },
    ],
  },

  blocs: [
    {
      id: 'huit-consignes',
      titre: "Les huit consignes du pack",
      chapeau: "Chacune prépare un brouillon, qu'une personne relit avant l'envoi.",
      cartes: [
        { point: "Devis", comment: "Demande d'abord ce qui manque, puis calcule avec votre grille de prix. À remplir : grille-tarifaire.md, et l'en-tête de modele-devis.md.", alerte: "Une prestation absente de la grille reste sans prix. C'est à vous de le fixer.", source: false },
        { point: "Compte rendu de réunion", comment: "Sépare ce qui est décidé de ce qui reste ouvert. Chaque action porte un responsable. Rien à remplir.", alerte: "Prévenez les participants avant de donner une transcription à Claude.", source: false },
        { point: "Relance d'une facture impayée", comment: "Choisit le ton selon le retard, puis rédige. S'arrête si le client conteste la facture. À remplir : modeles-relance.md.", alerte: "Faites relire la mise en demeure par votre avocat ou votre expert-comptable.", source: false },
        { point: "Fiche de poste", comment: "Pose sept questions avant d'écrire. L'annonce suit, si vous la demandez. Aucun fichier à remplir : ajoutez trois lignes sur votre entreprise à la fin de SKILL.md.", alerte: "Relisez chaque critère. Aucun ne doit être discriminatoire, même de façon implicite.", source: false },
        { point: "Veille sur vos concurrents", comment: "Rédige une note où chaque fait porte sa source et sa date, avec trois questions à trancher. À remplir : concurrents.md.", alerte: "Sans la recherche web, Claude ne travaille que sur les documents que vous lui donnez.", source: false },
        { point: "Rapport du mois", comment: "Calcule vos indicateurs à partir de vos exports. Les trois plus gros écarts avec le mois précédent sont commentés. À remplir : indicateurs.md.", alerte: "C'est le fichier le plus long à préparer. Deux personnes doivent y lire le même chiffre.", source: false },
        { point: "Charte rédactionnelle", comment: "Écrit ou relit vos textes publics avec votre ton, et cite la règle appliquée. À remplir : charte.md, avec deux ou trois textes que vous trouvez réussis.", source: false },
        { point: "Tri des e-mails", comment: "Classe les messages et prépare des réponses. Les suspects sont mis à part, comme une demande de changement de RIB. À remplir : categories.md.", alerte: "Ne lui donnez le droit ni d'envoyer, ni de supprimer.", source: false },
      ],
    },
    {
      id: 'installer',
      titre: "L'installer, pas à pas",
      chapeau: "Pour un compte Claude Team. Les menus sont ceux de l'aide d'Anthropic, en anglais, relue le 24 décembre 2026.",
      cartes: [
        { point: "Remplissez le fichier", comment: "Dans le dossier de la consigne, remplacez chaque [À COMPLÉTER]. Si un champ reste vide, Claude a pour ordre de le dire au lieu d'inventer.", source: false },
        { point: "Refaites le zip", comment: "Compressez le dossier entier, sans changer son nom. Sur Mac, clic droit puis Compresser. Sur Windows, clic droit, Envoyer vers, Dossier compressé.", source: true },
        { point: "Ajoutez-la dans Claude", comment: "Dans la colonne de gauche, ouvrez Plugins, puis Add et Upload plugin. Choisissez le zip, la consigne apparaît dans Your plugins. Si vous voyez encore Customize, passez par Skills et Upload a skill.", source: true },
        { point: "Essayez-la trois fois", comment: "Commencez par une vraie demande récente, sans nom de client. Vérifiez chaque chiffre, puis faites les deux autres essais.", source: false },
        { point: "Donnez-la à l'équipe", comment: "Un propriétaire ouvre Organization settings, Plugins & skills, puis Add et Upload a skill. Toute l'organisation la reçoit, déjà activée.", source: true },
      ],
      encadre: { titre: "Une seule installation suffit", texte: "Une consigne activée dans Claude sert aussi dans ses modules pour Word, Excel, PowerPoint et Outlook. Elle se charge dans Claude Code, l'outil des développeurs, avec le même compte." },
    },
    {
      id: 'pannes',
      titre: "Quand ça ne marche pas",
      tableau: {
        colonnes: ['Ce que vous voyez', 'La cause probable', 'Ce que vous faites'],
        lignes: [
          ["Le fichier est refusé", "Le zip ne contient pas le dossier, ou son nom a changé", "Compressez à nouveau le dossier d'origine"],
          ["La consigne ne se déclenche pas", "Sa description n'emploie pas vos mots", "Ajoutez-les, par exemple « chiffrage » ou « estimation »"],
          ["Elle se déclenche à tort", "Sa description est trop large", "Nommez le document qu'elle produit"],
          ["Claude invente un prix", "Le fichier à remplir est incomplet", "Complétez votre grille"],
          ["Un collègue n'a pas la même version", "Chacun a modifié la sienne", "Nommez un responsable et diffusez une seule version"],
        ],
      },
    },
    {
      id: 'confiance',
      titre: "Lisez toute consigne avant de l'installer",
      texte: [
        "Une consigne donne des ordres à Claude, et contient parfois un programme. Un fichier malveillant peut faire sortir vos données. Cherchez les adresses web et les mots « envoie », « transfère » ou « ignore ».",
        "Les huit consignes du pack sont du texte seul, sans programme ni appel à un site. Lisez-les quand même.",
        "N'y écrivez ni mot de passe, ni nom de client ou de salarié. Vos prix peuvent y figurer si vos comptes sont en Team ou Enterprise.",
      ],
    },
  ],

  exemple: {
    titre: "Exemple fictif : un devis d'entretien",
    texte: "Un client demande l'entretien de 2 500 m² d'espaces verts, deux passages par mois d'avril à octobre. Claude demande la taille des haies et le sort des déchets. Il prépare ensuite 14 passages au prix de votre grille, avec une note sur ce qui reste à valider.",
  },

  suite: {
    titre: "Choisissons la première ensemble",
    texte: "{{audit.promesse}}",
    joindre: "Joignez votre relevé en répondant à notre e-mail : Simon le lit.",
    pages: [
      ['Écrire vos propres consignes', '/ressources/guides/claude-skills', "La méthode complète, quand une tâche manque dans le pack."],
      ["Partager des consignes dans l'équipe", '/ressources/guides/claude-plugins-entreprise', "Une version pour tous, et des droits par outil."],
      ["Le kit de conformité Claude", '/ressources/outils/kit-conformite-claude-entreprise', "Les réglages à faire avant de partager une consigne."],
    ],
  },

  sources: [
    { qui: 'Anthropic', quoi: 'Ajouter et utiliser un skill dans Claude', date: 'lue le 24 décembre 2026', url: 'https://support.claude.com/en/articles/12512180-use-skills-in-claude' },
    { qui: 'Anthropic', quoi: 'Écrire un skill, forme du zip et de la description', date: 'lue le 24 décembre 2026', url: 'https://support.claude.com/en/articles/12512198-how-to-create-custom-skills' },
    { qui: 'Anthropic', quoi: "Fournir un skill à toute l'organisation", date: 'lue le 24 décembre 2026', url: 'https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization' },
    { qui: 'Anthropic', quoi: 'Risques des skills venus de tiers', date: 'lue le 24 décembre 2026', url: 'https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview' },
    { qui: 'Anthropic', quoi: 'Conditions grand public pour les résidents européens', date: 'lues le 24 décembre 2026', url: 'https://www.anthropic.com/legal/consumer-terms' },
  ],
  limites: "Ces consignes ne remplacent ni votre expert-comptable ni votre avocat. L'interface de Claude change souvent. Si un menu a bougé, cherchez « Skills » dans les réglages.",

  email: {
    objet: 'Quelle tâche confier à Claude en premier ?',
    apercu: "Huit consignes prêtes à adapter, et la fiche pour choisir la première.",
    utile: "N'installez qu'une consigne cette semaine. Notez combien de fois chaque tâche revient par mois et sa durée, puis prenez le plus grand total.",
    question: "Quelle tâche vous prend le plus de temps chaque mois ?",
  },
};
