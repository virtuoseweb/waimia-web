// Texte du document envoyé par e-mail : private/telechargements/checklist-90-jours-claude-pme-waimia.pdf
// Après une modification : node scripts/gen-lead-pdf.mjs checklist-90-jours-claude
export default {
  slug: 'checklist-90-jours-claude',
  silo: 'claude',
  titre: 'Claude en 90 jours : où en êtes-vous ?',
  promesse: "Cochez ce qui est fait. La première case vide vous donne l'étape de cette semaine.",
  pour: 'Dirigeants de TPE et PME',
  mois: 'décembre 2026',

  appels: {
    couverture: "{{audit.duree}} en visio, et la tâche à lancer, par écrit.",
    fiche: "Montrez cette fiche à Simon : {{audit.duree}} en visio, et la tâche à lancer, par écrit.",
  },
  reponse: {
    titre: "Votre étape de la semaine est la première case vide",
    texte: "Le plan compte six préalables, puis douze semaines. Chaque semaine se termine par un résultat que l'on peut montrer. Cochez dans l'ordre ce qui existe déjà. La première case vide passe avant tout le reste.",
    points: [
      "Jours 1 à 30 : une seule tâche, 2 à 5 personnes, et chaque réponse contrôlée.",
      "Jours 31 à 60 : l'équipe se forme, et le contrôle s'allège sur les cas simples.",
      "Jours 61 à 90 : une deuxième tâche démarre, avec des règles écrites.",
      "Notez d'abord le temps passé aujourd'hui. Sans lui, aucun gain ne se prouve.",
    ],
  },

  fiche: {
    titre: "Votre point d'étape",
    consigne: "Cochez seulement ce qui existe, écrit ou en service. Les six premières cases se règlent avant la semaine 1.",
    champs: [
      { type: 'texte', libelle: "La tâche choisie pour commencer, et la date du premier jour", lignes: 2 },
      { type: 'texte', libelle: "La personne qui répond aux questions de l'équipe, et celle qui décide", lignes: 1 },
      { type: 'case', libelle: "Les documents utiles et les données interdites sont listés" },
      { type: 'case', libelle: "La règle d'usage est écrite, les comptes sont professionnels" },
      { type: 'case', libelle: "Une seule tâche est choisie" },
      { type: 'case', libelle: "Une demi-journée de prise en main est à l'agenda" },
      { type: 'case', libelle: "Le temps passé et les erreurs d'aujourd'hui sont notés" },
      { type: 'case', libelle: "Chacun sait qui accepte une nouvelle tâche" },
      { type: 'case', libelle: "Semaine 1 : la tâche est décrite sur une page" },
      { type: 'case', libelle: "Semaine 2 : les consignes ont passé dix essais" },
      { type: 'case', libelle: "Semaine 3 : chaque erreur est notée dans un journal" },
      { type: 'case', libelle: "Semaine 4 : le bilan à 30 jours est écrit" },
      { type: 'case', libelle: "Semaine 5 : l'équipe concernée est formée" },
      { type: 'case', libelle: "Semaine 6 : les demandes qui marchent sont partagées" },
      { type: 'case', libelle: "Semaine 7 : la règle de contrôle est écrite" },
      { type: 'case', libelle: "Semaine 8 : le bilan à 60 jours est écrit" },
      { type: 'case', libelle: "Semaine 9 : une deuxième tâche tourne" },
      { type: 'case', libelle: "Semaine 10 : les accès aux logiciels sont fixés" },
      { type: 'case', libelle: "Semaine 11 : un registre dit qui répond de quoi" },
      { type: 'case', libelle: "Semaine 12 : le bilan à 90 jours est écrit" },
      {
        type: 'tableau', titre: "Vos mesures sur la tâche choisie",
        colonnes: ['Date', 'Heures par semaine', 'Réponses à reprendre (%)', 'Personnes actives'],
        lignes: [['Départ', '', '', ''], ['Jour 30', '', '', ''], ['Jour 60', '', '', ''], ['Jour 90', '', '', '']],
      },
    ],
  },

  verdicts: {
    titre: 'Votre étape de la semaine',
    texte: "Cherchez où se trouve votre première case vide.",
    cas: [
      {
        si: "Si elle est parmi les six premières",
        alors: "Réglez ce préalable avant tout lancement, en commençant par la règle d'usage.",
        lien: ["Partir d'une règle d'usage prête", '/ressources/outils/charte-ia-entreprise'],
      },
      {
        si: "Si elle est entre les semaines 1 et 4",
        alors: "Gardez une seule tâche et contrôlez tout.",
        lien: ['Écrire de bonnes consignes', '/ressources/guides/claude-skills'],
      },
      {
        si: "Si elle est entre les semaines 5 et 8",
        alors: "Formez l'équipe avant d'alléger le contrôle.",
        lien: ['Voir la formation à Claude', '/formations/claude'],
      },
      {
        si: "Si elle est entre les semaines 9 et 12",
        alors: "Lancez la deuxième tâche, puis reliez vos logiciels, en lecture seule au départ.",
        lien: ['Relier Claude à vos logiciels', '/services/integration-claude'],
      },
      {
        si: "Si tout est coché",
        alors: "Rien à faire pour l'instant. Relisez la règle d'usage au prochain outil.",
        lien: ['Choisir la prochaine tâche, plus tard', '/ressources/outils/grille-taches-a-automatiser'],
        rien: true,
      },
    ],
  },

  blocs: [
    {
      id: 'avant',
      titre: "Avant de commencer",
      cartes: [
        { point: "Les données", comment: "Listez ce que Claude devra lire : documents, e-mails, fichier clients, agenda. Marquez ce qui ne sort jamais de l'entreprise.", source: false },
        { point: "La règle d'usage", comment: "Elle dit quelles données passent dans Claude, et sur quels comptes. En Europe, les comptes gratuits, Pro et Max excluent l'usage professionnel.", source: true },
        { point: "La tâche", comment: "Prenez-en une qui revient chaque semaine, où une erreur coûte peu et dont le résultat se compte.", source: false },
        { point: "Le point de départ", comment: "Notez le temps passé et la part de travail à reprendre aujourd'hui, avant d'ouvrir Claude.", source: false },
      ],
    },
    {
      id: 'jours-1-a-30',
      titre: "Jours 1 à 30 : une tâche, peu de monde",
      cartes: [
        { point: "Semaine 1, cadrer", comment: "Écrivez la tâche en une phrase et l'objectif à 30 jours. Réunissez dix exemples réels, bons et mauvais. Ouvrez les comptes des 2 à 5 premières personnes.", source: false },
        { point: "Semaine 2, préparer", comment: "Rassemblez les procédures et les modèles, sans doublon ni version périmée. Écrivez les consignes, avec ce que Claude ne touche jamais. Essayez-les sur les dix exemples.", source: false },
        { point: "Semaine 3, travailler", comment: "Les premières personnes s'en servent sur de vrais dossiers. Quelqu'un contrôle chaque réponse et note les erreurs avec leur correction.", source: false },
        { point: "Semaine 4, mesurer", comment: "Comparez le temps et les erreurs au point de départ. Demandez ce qui aide et ce qui gêne, puis corrigez les consignes.", source: false },
      ],
      encadre: { titre: "Vous pouvez continuer si", texte: "Le gain se mesure et aucune erreur grave n'est restée sans correction." },
    },
    {
      id: 'jours-31-a-60',
      titre: "Jours 31 à 60 : former, puis alléger le contrôle",
      cartes: [
        { point: "Semaine 5, former", comment: "Prévoyez une demi-journée pour apprendre à demander et à vérifier. Chacun doit savoir à qui signaler une erreur. Ouvrez ensuite l'accès au reste de l'équipe concernée.", source: false },
        { point: "Semaine 6, partager", comment: "Rangez au même endroit les demandes qui marchent. Écrivez quoi faire quand une réponse est fausse ou touche un sujet sensible.", source: false },
        { point: "Semaine 7, alléger", comment: "Sur les cas simples, contrôlez un échantillon. Ce qui touche aux clients, aux chiffres ou au juridique reste contrôlé en entier. Celui qui envoie une réponse la relit toujours.", source: false },
        { point: "Semaine 8, mesurer encore", comment: "Relevez le gain, les erreurs et l'usage par personne. Choisissez la deuxième tâche avec les critères de la première.", source: false },
      ],
      encadre: { titre: "Vous pouvez continuer si", texte: "L'équipe s'en sert chaque semaine, et la personne qui répond à ses questions s'en sort sans aide extérieure." },
    },
    {
      id: 'jours-61-a-90',
      titre: "Jours 61 à 90 : une deuxième tâche, des règles",
      cartes: [
        { point: "Semaine 9, recommencer", comment: "Refaites les semaines 1 à 3 plus vite, avec les consignes et les documents déjà prêts.", source: false },
        { point: "Semaine 10, relier", comment: "Listez les logiciels où Claude doit agir. Lecture seule au départ, écriture seulement là où vous l'avez validée.", source: false },
        { point: "Semaine 11, tenir un registre", comment: "Pour chaque usage, notez le rôle, les données lues, les accès et le responsable. Relisez la règle d'usage au moins une fois par an, et à chaque nouvel outil.", source: false },
        { point: "Semaine 12, décider", comment: "Chiffrez les heures rendues par mois et leur valeur. Choisissez les prochaines tâches d'après ces chiffres.", source: false },
      ],
      encadre: { titre: "Claude est installé quand", texte: "Deux tâches tournent et sont mesurées. Les règles sont écrites, et quelqu'un répond aux questions de l'équipe." },
    },
    {
      id: 'arreter',
      titre: "Arrêtez-vous si vous voyez ceci",
      cartes: [
        { point: "Depuis deux semaines, plus aucune action n'a de responsable ni de date." },
        { point: "Des données sensibles passent par des comptes personnels." },
        { point: "L'équipe refait le travail derrière Claude sans le signaler." },
        { point: "Une troisième tâche s'ouvre alors que la première n'est pas fiable." },
      ],
    },
  ],

  suite: {
    titre: "Montrez-nous la case qui bloque",
    texte: "{{audit.promesse}}",
    joindre: "Joignez votre fiche, même incomplète, en répondant à notre e-mail : Simon la lit.",
    pages: [
      ['Claude dans une PME, le guide complet', '/ressources/guides/claude-pme', "La méthode en détail, avec les coûts et les limites."],
      ['Pack de consignes prêtes à l\'emploi', '/ressources/outils/pack-skills-claude-pme', "Huit tâches courantes, pour gagner la semaine 2."],
      ['Kit de conformité Claude', '/ressources/outils/kit-conformite-claude-entreprise', "Pour régler les préalables avant d'inviter l'équipe."],
    ],
  },

  sources: [
    { qui: 'Waimia', quoi: 'Guide Claude pour les PME, trame de cette méthode', date: 'relu le 24 décembre 2026', url: 'https://waimia.com/ressources/guides/claude-pme' },
    { qui: 'Anthropic', quoi: "Conditions grand public pour les résidents européens, clause sur l'usage professionnel", date: 'lues le 24 décembre 2026', url: 'https://www.anthropic.com/legal/consumer-terms' },
  ],
  limites: "Ce plan vient de notre pratique. Il ne garantit aucun gain et ne remplace pas un avis juridique.",

  email: {
    objet: 'Claude en 90 jours : où en êtes-vous ?',
    apercu: "Cochez ce qui est fait. La première case vide est votre étape de la semaine.",
    utile: "Avant toute chose, notez le temps que la tâche vous prend aujourd'hui. Sans ce chiffre, personne ne saura dire dans 90 jours ce que Claude a changé.",
    question: "Quelle tâche avez-vous choisie pour commencer ?",
  },
};
