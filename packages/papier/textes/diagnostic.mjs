export default {
  page: { modele: 'diagnostic', route: '/ressources/diagnostics/maturite-ia', requete: 'diagnostic ia', title: 'Diagnostic IA gratuit : votre maturité IA en 10 questions', description: 'Diagnostic IA gratuit pour PME : dix questions, un niveau de maturité de 1 à 5 et le point à traiter en premier. Résultat immédiat, sans e-mail.' },


  sections: [
    { id: 'heros', fond: 'conseil, nuit', slug: 'outil-diagnostic-maturite-ia',
      fil: [['Accueil', '/'], ['Ressources', '/ressources'], ['Diagnostic de maturité IA']],
      h1: 'Diagnostic IA gratuit : la maturité de votre entreprise en dix questions',
      lede: "Chaque semaine, quelqu'un veut vous vendre de l'intelligence artificielle. Avant de lui répondre, un test : combien de devis attendent ce matin ? S'il faut interroger trois personnes pour le savoir, ce chantier passe avant l'IA.",
      boutons: [['Faire le diagnostic', '#questionnaire'], ['15 min avec Simon', 'APPEL']],
      mention: "Quatre minutes, un niveau, une priorité. Si vous avez déjà un cas précis, prenez plutôt l'appel gratuit de 15 minutes.",
      reponse: "Le diagnostic IA situe votre entreprise sur cinq niveaux de maturité, de l'exploration à la transformation, à partir de cinq dimensions : données, process, compétences, gouvernance et direction. Dix questions, quatre minutes : vous obtenez un niveau de 1 à 5, une note par dimension et le point à traiter en premier.",
      franc: "Je suis [consultant IA indépendant pour PME](/services/consultant-ia-claude), et pourtant, au niveau 1, je vous dis de ne pas lancer de projet. Au niveau 5, de vous passer d'audit.",
      signature: { nom: 'Simon Beros', maj: 'Mis à jour le 25 décembre 2026' },
      reperes: [['Le résultat', 'À l’écran, sans e-mail'], ['Le rapport en PDF', 'Par e-mail, si vous le demandez'], ['Vos réponses', 'Gardées dans votre navigateur']] },

    { id: 'questionnaire', fond: 'papier', 
      h2: "Répondez pour l'entreprise telle qu'elle est aujourd'hui",
      p: ["Vous hésitez entre deux réponses ? Prenez la plus basse. Vous pourrez revenir en arrière."],
      dimensions: [
        { t: 'Données', pourquoi: "Un agent ou une automatisation travaille avec ce qu'on lui donne. Des données éparpillées donnent des résultats faux, quel que soit l'outil.",
          items: [
            { q: 'Où vivent vos données clients et commandes ?', r: ['Dans des tableurs et des boîtes mail, chacun les siens', 'Dans un outil (CRM, ERP), mais incomplet ou avec des doublons', "Dans un outil central, à jour pour l'essentiel", 'Dans un outil central, à jour, accessible par API ou export automatique'] },
            { q: "Pour obtenir la liste des devis en attente aujourd'hui, il faut…", r: ['Demander à plusieurs personnes et recouper', 'Faire un export et le retravailler dans un tableur', "Appliquer un filtre dans l'outil, et le résultat est fiable", 'Rien : un tableau de bord la donne en continu'] }] },
        { t: 'Process', pourquoi: "On n'automatise bien que ce qui est décrit. Automatiser une tâche floue revient à l'accélérer telle quelle.",
          items: [
            { q: 'Vos tâches récurrentes (devis, relances, saisie, reporting) sont…', r: ['Dans la tête de ceux qui les font', 'Connues, mais chacun a sa méthode', 'Décrites par écrit pour les principales', 'Décrites, avec leurs exceptions et un responsable'] },
            { q: 'Savez-vous combien de temps ces tâches prennent chaque mois ?', r: ['Non', 'Une impression générale', 'Une estimation tâche par tâche pour les principales', 'Une mesure suivie dans le temps'] }] },
        { t: 'Compétences', pourquoi: "L'adoption suit la compétence. Un outil que personne ne sait vérifier reste sur l'étagère ou produit des erreurs qui passent inaperçues.",
          items: [
            { q: "Comment vos équipes utilisent-elles l'IA générative (ChatGPT, Claude, Copilot) ?", r: ['Pas du tout, ou on ne sait pas', 'Quelques personnes, avec leurs comptes personnels', "Régulièrement, avec un outil fourni par l'entreprise", 'Régulièrement, après une formation, avec des pratiques partagées'] },
            { q: "Qui, chez vous, sait vérifier une réponse d'IA et repérer une erreur ?", r: ["Personne d'identifié", 'Une personne, par goût personnel', 'Plusieurs personnes, chacune dans son métier', 'Un référent désigné, avec du temps prévu pour ça'] }] },
        { t: 'Gouvernance', pourquoi: "Quelles données peuvent passer par une IA, et qui valide ce qu'elle fait : sans réponse écrite, chacun improvise.",
          items: [
            { q: "Existe-t-il une règle sur les données qu'on peut saisir dans un outil d'IA ?", r: ['Non', 'Une consigne orale', 'Une règle écrite et diffusée (charte)', 'Une charte, une liste des outils autorisés et un rappel régulier'] },
            { q: 'Si une IA agit dans vos outils (envoyer un e-mail, modifier une fiche), qui valide ?', r: ["La question n'a jamais été posée", 'On verrait au cas par cas', 'Les actions sensibles sont validées par un humain', "Les validations sont définies par type d'action et tracées"] }] },
        { t: 'Direction', pourquoi: "Sans cas en production, sans budget et sans responsable, l'IA reste une série d'essais.",
          items: [
            { q: "Avez-vous un cas d'usage IA ou une automatisation en production ?", r: ['Non', "Des essais, rien d'utilisé chaque semaine", 'Un cas utilisé chaque semaine', 'Plusieurs, avec un résultat mesuré'] },
            { q: "L'IA a-t-elle un budget et un responsable dans l'entreprise ?", r: ["Ni l'un ni l'autre", 'Un responsable officieux, pas de budget', 'Un responsable et un budget ponctuel', 'Un responsable, un budget annuel et des objectifs'] }] }],
      progression: ['0 réponse sur 10', '1 réponse sur 10', '7 réponses sur 10', '10 réponses sur 10'],
      messages: {
        retour: 'Vos réponses de la dernière fois sont encore là. Changez celles qui ont bougé.',
        sansReponse: 'Choisissez la réponse la plus proche de votre situation.',
        manqueUne: 'Il manque 1 réponse (question 7).',
        manquePlusieurs: 'Il manque 3 réponses (questions 2, 5, 7).' },
      commandes: ['Question précédente', 'Question suivante', 'Voir mon niveau'] },

    { id: 'resultat', fond: 'conseil, nuit', 
      h2: 'Utiliser ChatGPT tous les jours suffit-il pour être avancé ?',
      p: ["Cela ne suffit pas. Dans cet exemple, l'équipe se sert bien de l'IA, et l'entreprise n'est qu'au niveau 2 sur 5. Son fichier clients est rempli de doublons."],
      exemple: {
        legende: 'Exemple inventé',
        niveau: 'Niveau 2 sur 5, Expérimentation',
        score: 'Score : 11 sur 30',
        notes: [['Données', '1 sur 6'], ['Process', '2 sur 6'], ['Compétences', '4 sur 6'], ['Gouvernance', '2 sur 6'], ['Direction', '2 sur 6']],
        premier: 'Le point à traiter en premier : Données',
        ordre: "D'abord le fichier clients. Le premier cas d'usage vient ensuite." },
      libelles: ['Votre niveau de maturité IA', '[niveau] sur 5', 'Score : [total] sur 30', 'Portrait type', 'Par dimension', 'Le point à traiter en premier : [dimension]', 'La prochaine étape à votre niveau'],
      etats: {
        avant: 'Répondez aux dix questions, puis touchez « Voir mon niveau ». Votre résultat remplacera cet exemple.',
        ordre: "Commencez par ce point. L'étape de votre niveau vient ensuite.",
        niveau1: "Aucun projet pour l'instant. Préparez d'abord ce point.",
        egalite: "D'autres points ont la même note : traitez-les dans l'ordre du questionnaire.",
        rienDeFaible: 'Aucune note à 2 ou moins : rien ne bloque.' },
      commandes: ['Modifier mes réponses'] },

    { id: 'rapport', fond: 'pâle', 
      h2: 'Un rapport à montrer à votre associé ou à votre équipe',
      p: ["Un PDF avec votre niveau, vos cinq notes, vos dix réponses et la prochaine étape. Le résultat s'affiche plus haut, avec ou sans rapport."],
      couverture: 'Votre rapport de maturité IA',
      etats: {
        avant: "Il s'écrit avec vos réponses : commencez par [les dix questions](#questionnaire).",
        pret: 'Vos dix réponses sont prêtes. Il ne manque que votre e-mail.' },
      slug: 'diagnostic-maturite-ia', bouton: 'Recevoir mon rapport',
      mention: "PDF joint à l'e-mail.",
      incomplet: "Il manque des réponses : le rapport s'écrit avec les dix. Reprenez le diagnostic, puis demandez-le." },

    { id: 'niveaux', fond: 'papier', 
      h2: 'Que faire à chaque niveau de maturité IA ?',
      p: ['Une étape à la fois. Lisez votre niveau, puis le suivant : il décrit ce que vous visez.'],
      libelles: ['Portrait type', 'À faire'],
      niveaux: [
        { t: 'Niveau 1, Exploration', points: '0 à 6 points', lecture: "Curiosité sans passage à l'action. Pas d'outil utilisé régulièrement, des données et des process peu formalisés.",
          suite: "Ne lancez pas de projet IA maintenant. Écrivez vos tâches récurrentes, centralisez les données clients, et testez un assistant sur un seul métier. Pour l'assistant, j'ai comparé [Claude et ChatGPT en entreprise](/ressources/comparatifs/claude-vs-chatgpt-pme)." },
        { t: 'Niveau 2, Expérimentation', points: '7 à 13 points', lecture: 'Des usages individuels, sans cadre ni objectif. Des essais isolés, rien en production.',
          suite: "Passez d'essais dispersés à un seul cas cadré : une tâche répétitive, mesurée avant, automatisée avec validation humaine, mesurée après. Cinq critères aident à trouver [quelles tâches automatiser en premier](/ressources/guides/taches-a-automatiser-pme). Vous pouvez aussi choisir avec moi, pendant [l'audit gratuit](/audit-ia-pme)." },
        { t: 'Niveau 3, Adoption', points: '14 à 20 points', lecture: "Un à trois cas d'usage actifs, des premiers résultats mesurés, des données en partie structurées.",
          suite: "Cartographiez l'ensemble des tâches, puis choisissez les deux chantiers suivants d'après leur volume. L'[audit IA pour PME](/audit-ia-pme) commence ce travail : 45 minutes en visio, gratuit, un ou deux chantiers classés." },
        { t: 'Niveau 4, Intégration', points: '21 à 26 points', lecture: "L'IA est intégrée aux process principaux, avec une gouvernance, des équipes formées et une mesure régulière.",
          suite: "L'enjeu devient la fiabilité et le coût : supervision des agents, traçabilité des actions, revue des validations humaines. Passez en revue [les accès et les droits de chaque agent IA](/blog/acces-agent-ia-identifiants-pme), un par un." },
        { t: 'Niveau 5, Transformation', points: '27 à 30 points', lecture: "L'IA est présente dans toute l'activité, pilotée avec des objectifs et un budget.",
          suite: "Vous n'avez pas besoin d'un audit de découverte. Si un sujet précis bloque, décrivez-le directement par [le formulaire de contact](/contact?intent=message)." }] },

    { id: 'conseils', fond: 'papier', 
      h2: 'Quel point faible traiter en premier ?',
      p: ['Celui qui a la note la plus basse : à lui seul, il peut bloquer un projet.'],
      lignes: [
        { t: 'Données', p: "Tant que les données clients et commandes ne vivent pas dans un outil central et à jour, une automatisation ne fera que propager les erreurs. Le premier chantier est un nettoyage et une source unique, pas un agent. Voyez [reporting PME et pilotage par la donnée](/services/donnees-reporting)." },
        { t: 'Process', p: "Avant tout outil, écrivez vos tâches récurrentes : qui, à quelle fréquence, combien de temps, quelles exceptions. C'est exactement ce que fait la [grille des tâches à automatiser](/ressources/outils/grille-taches-a-automatiser), et c'est le point de départ de l'audit." },
        { t: 'Compétences', p: "Le frein est humain. Fournissez un outil d'entreprise à la place des comptes personnels, formez une première équipe sur ses propres cas et désignez une personne référente, avec du temps dédié. La [formation IA en entreprise](/formations/ia-entreprise) se fait sur vos tâches." },
        { t: 'Gouvernance', p: "Posez la règle avant d'étendre les usages : une charte qui dit quelles données ne passent jamais par une IA, quels outils sont autorisés et quelles actions exigent une validation humaine. Le [modèle de charte IA pour PME](/ressources/outils/charte-ia-entreprise) est fait pour ça." },
        { t: 'Direction', p: "Il manque un cap. Choisissez un seul cas d'usage, donnez-lui un responsable et une enveloppe, et mesurez avant et après. Le [calculateur de temps récupérable](/ressources/outils/calculateur-roi-ia) donne l'ordre de grandeur du budget à ne pas dépasser.",
          niveau1: "Il manque un cap. Nommez une personne responsable, et demandez-lui d'écrire vos tâches récurrentes. Le cas d'usage et le budget viendront après." }] },

    { id: 'limite', fond: 'pâle', 
      h2: 'Que vaut un diagnostic IA rempli par vous-même ?',
      p: ["C'est un repère. Rien n'est vérifié, et utiliser ChatGPT chaque jour donne l'impression d'être avancé, même si aucun cas n'est en production. Il ne vous compare à personne : je n'ai aucune moyenne pour ces cinq niveaux."],
      conseil: { h3: 'Faites-le remplir par une deuxième personne', p: "Envoyez le lien à celle qui fait les devis ou les relances. Là où vos réponses diffèrent, parlez-en avant d'acheter quoi que ce soit." } },

    { id: 'suites', fond: 'rue, à l’aube', 
      h2: 'Et maintenant : quelle tâche, quelle aide, quel budget ?',
      affiches: [
        { href: '/ressources/outils/grille-taches-a-automatiser', slug: 'grille-taches-bocaux', metier: 'automatisation', arret: 'Outil', court: 'Quelle tâche', titre: 'Grille des tâches à automatiser : le modèle à remplir', raison: "Vous savez que du temps se perd, mais pas où." },
        { href: '/ressources/guides/accompagnement-ia-pme', slug: 'accompagnement-ia-pme-tuteur', metier: 'conseil', arret: 'Guide', court: 'Quelle aide', titre: "Accompagnement IA en PME : quelle forme choisir, et où s'arrêter", raison: 'Vous ne ferez pas tout seul, et vous voulez savoir ce qui se paie.' },
        { href: '/ressources/guides/cout-projet-ia-pme', slug: 'guide-achat-claude-pme-balance', metier: 'bleu', arret: 'Guide', court: 'Quel budget', titre: 'Combien coûte un projet IA en PME ? Les huit postes', raison: 'Votre associé vous demandera un chiffre.' }] },

    { id: 'questions', fond: 'papier', 
      h2: "Le score, vos réponses, l'audit : que voulez-vous savoir ?",
      questions: [
        { q: "Qu'est-ce qu'un diagnostic IA ?", r: ["Un diagnostic IA évalue ce que votre entreprise peut déjà confier à l'intelligence artificielle, et ce qui l'en empêche. Il se fait avant d'acheter un outil, pour savoir ce qu'il faut réparer d'abord."] },
        { q: "Combien d'entreprises de ma taille utilisent déjà l'IA ?", r: ["En 2026, 27,5 % des entreprises françaises de 10 à 49 salariés utilisent l'IA, et 45,5 % de 50 à 249, selon [Eurostat](https://ec.europa.eu/eurostat/databrowser/view/isoc_e_aits/default/table?lang=fr) (15 décembre 2026). Ces chiffres comptent des usages. Ils ne disent pas si l'entreprise en tire quelque chose."] },
        { q: 'Comment le score est-il calculé ?', r: ["Chaque réponse vaut de 0 à 3 points, de la première à la dernière proposée. Vous obtenez un total sur 30 et une note sur 6 par dimension. Aucune question ne compte plus qu'une autre."] },
        { q: 'Que deviennent mes réponses ?', r: ["Elles restent dans votre navigateur, et vous les retrouvez à la visite suivante. Elles n'en sortent que si vous demandez le rapport, puisqu'il les reprend."] },
        { q: 'Quelle différence avec un audit IA ?', r: ["Le diagnostic vous situe, seul, en quatre minutes. L'audit se fait avec moi, en 45 minutes, et descend aux tâches : leur fréquence, leur durée, ce qui s'automatise et dans quel ordre."] },
        { q: "Faut-il être mûr pour que l'IA soit utile ?", r: ["Non. Dès le niveau 1, un assistant testé sur un seul métier a sa place. Ce sont les projets qui attendent : d'abord des données fiables et des tâches écrites."] }] },

    { id: 'cloture', fond: 'conseil, jour', 
      h2: 'Traitez le point le plus faible, puis refaites le diagnostic',
      p: ["Vos réponses resteront dans ce navigateur : vous ne changerez que ce qui a bougé. Si le premier geste ne va pas de soi, parlons-en."],
      boutons: [['Faire le diagnostic', '#questionnaire'], ['15 min avec Simon', 'APPEL']],
      etats: { apresReponses: ['Recevoir mon rapport', '#rapport'] },
      mention: 'Résultat sans e-mail. Appel gratuit de 15 minutes.' },
  ],
};
