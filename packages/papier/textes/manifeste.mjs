export default {
  page: { modele: 'manifeste', route: '/manifesto', requete: '', title: "Manifeste Waimia · L'IA en production, pas en démonstration", description: "Le manifeste de l'agence Waimia\u00a0: automatisations et agents IA mis en production, mesurés, puis remis au client avec le code. Ce qu'on fait, ce qu'on refuse." },

  sections: [
    { id: 'heros', fond: 'rue, jour (clair)', 
      fil: [['Accueil', '/'], ['L’agence', '/agence'], ['Manifeste']],
      h1: "Manifeste Waimia : l'IA en production, pas en démonstration.",
      reponse: "Le manifeste de Waimia tient en une phrase : une intelligence artificielle utile tourne en production, sur votre travail de tous les jours. L'agence refuse trois choses : le prototype qui reste une démonstration, l'agent qui agit sans trace ni validation, la dépendance au prestataire. Le métier reste chez vous, et vous pouvez reprendre le code.",
      suite: 'Un refus gratuit ne vaut rien. Voici sept phrases barrées, et ce que chacune nous coûte.',
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ['Voir la méthode', '/agence/methode']],
      mention: '45 minutes en visio avec Simon. Vous saurez, par écrit, laquelle de vos idées mérite un vrai essai.' },

    { id: 'constat', fond: 'papier', 
      h2: "Pourquoi les prototypes d'IA échouent : le modèle est rarement en cause",
      texte: ["Les abonnements s'empilent, les prototypes impressionnent en réunion, et les équipes ressaisissent toujours les mêmes données."],
      barrees: ['Il nous faudrait un meilleur modèle.', 'Il nous faudrait un abonnement de plus.', 'Il nous faudrait une autre démonstration.'],
      nette: "Le goulot n'est presque jamais le modèle. Ce sont les données, les règles, et l'humain qui sait quand débrancher.",
      suite: [
        "Le centre de recherche RAND a interrogé 65 spécialistes : en tête des échecs, un problème mal compris, puis des données qui manquent ([étude de 2024](https://www.rand.org/pubs/research_reports/RRA2680-1.html), lue le 24 décembre 2026).",
        "Un prototype montre que c'est possible ; un pilote traite vos vraies commandes ([quel test avant de financer](/services/mvp-saas#poc-ou-mvp))."] },

    { id: 'phrases', fond: 'clair', 
      h2: 'Sept phrases qui font signer, et que nous ne dirons pas',
      intro: "Des phrases types, écrites par nous. Barrez celles qu'on vous a servies : notre réponse est dessous.",
      libelles: { nous: 'Le risque, et notre règle', cout: 'Ce que ça nous coûte' },
      choix: [
        { t: '« Vous aurez une démo bluffante jeudi. »', nous: "Vendredi, vos équipes recopient encore à la main. Sans mise en service prévue, nous ne commençons pas.", cout: "Les missions qui s'arrêtent à la démonstration." },
        { t: "« L'agent gère tout seul, oubliez-le. »", nous: "Quand il se trompe, personne ne le voit. Ici, chaque action laisse une trace, et vous validez ce qui vous engage.", cout: "Une démonstration moins spectaculaire : l'agent s'arrête et attend." },
        { t: "« Le code reste chez nous, c'est plus simple. »", nous: "Partir, c'est alors tout refaire. Par défaut, votre système tourne sur nos comptes ; le code et les accès vous suivent sur demande.", cout: "La maintenance s'arrête quand vous voulez. Le référencement s'engage sur trois mois." },
        { t: '« Vous gagnerez deux jours par semaine. »', nous: "Vous signez pour un gain que personne n'a relevé chez vous. Nous mesurons d'abord ; notre [calculateur](/ressources/outils/calculateur-roi-ia) part de vos heures.", cout: "Un beau chiffre à vous promettre. Ceux de nos clients, plus bas, sont des estimations." },
        { t: '« Vous serez cité en premier par ChatGPT. »', nous: "Vous payez une place que personne ne peut promettre. Nous travaillons vos pages, puis nous relevons les réponses.", cout: 'Toutes les signatures que cette phrase obtient.' },
        { t: '« Nous avons une base de contacts, on démarre lundi. »', nous: "Les plaintes tombent, et vos devis partent eux aussi en indésirables. Une liste d'origine inconnue, nous n'y touchons pas.", cout: "Un départ plus lent, le temps de réunir les bons contacts." },
        { t: '« Nos robots commenteront à votre place. »', nous: "Un commentaire que personne n'a relu abîme votre image. Nous refusons, même quand on nous le demande.", cout: 'Une prestation réclamée, et facile à facturer.' }],
      compte: { aucune: 'Aucune ? Gardez la liste pour votre prochain rendez-vous.', toutes: "Les sept ? Racontez-nous ça, l'audit est gratuit." } },

    { id: 'erreur', fond: 'nuit (sombre)', 
      h2: "J'ai fait l'erreur moi-même : 129 écrans, un seul outil branché",
      texte: [
        "VirtuoseOS devait remplacer une pile de logiciels : suivi commercial, factures, prospection, publication. Au 7 décembre 2026, il compte 129 écrans et un seul service extérieur connecté. L'écran de réglage de HubSpot, un logiciel de suivi client, existait. Derrière, il n'y avait rien.",
        "Je l'ai abandonné, puis recommencé de zéro. La leçon : un circuit qui marche du début à la fin, avant de dessiner l'écran suivant. Votre pilote suit la même règle."],
      suite: "Je n'ai pas effacé la preuve : [le bilan de VirtuoseOS](/cas-clients/waimia-os#virtuoseos) est en ligne.",
      signature: 'Simon Beros' },

    { id: 'couche', fond: 'papier', 
      h2: 'Nous faisons le travail qui ne se voit pas',
      intro: "Un seul interlocuteur, du premier appel à la mise en service.",
      lignes: [
        ['[Automatisation IA](/services/systemes-operationnels-ia)', "La commande passe de l'e-mail à votre logiciel de gestion sans être recopiée."],
        ['[Agents IA](/services/agents-ia)', "L'agent lit le message, prépare la réponse et attend votre accord."],
        ['[Intégration de Claude](/services/integration-claude)', 'Comptes ouverts, droits réglés, un référent formé chez vous.'],
        ['[Applications métier](/services/applications-internes)', "Un outil à vous remplace le tableur devenu trop fragile."],
        ['[Données et reporting](/services/donnees-reporting)', 'Un seul tableau, alimenté par vos logiciels, prêt le lundi matin.'],
        ['[Conseil](/services/consultant-ia-claude) et [formations IA](/formations)', "Vos règles d'usage écrites, puis 10 ou 20 heures sur vos documents."]] },

    { id: 'preuves', fond: 'clair', 
      h2: "Quand rien n'est mesuré, nos cas clients l'écrivent",
      table: { legende: 'Quatre clients, avec et sans chiffre', tetes: ['Client', "L'IA livrée", 'Le chiffre'], lignes: [
        ['[Amploi](/cas-clients/amploi)', 'Un agent Claude écrit les pages du site et les met en ligne', 'Douze heures de publication ramenées à une (notre estimation, décembre 2026)'],
        ['[Les Carnets de Montpellier](/cas-clients/les-carnets-de-montpellier)', "Un agent prépare les articles dans le ton de l'historien", 'Plus de six heures gagnées par semaine (notre estimation, décembre 2026)'],
        ['[Createca](/cas-clients/createca)', "Un agent modifie le site, puis attend l'accord de l'équipe", "Aucun gain mesuré, et c'est écrit sur sa page"],
        ['[Inbound Value](/cas-clients/inbound-value)', 'Un serveur relié à une IA monte ses pages de cas clients', "Rien à ce stade, et c'est écrit"],
      ] },
      suite: "Nous aurions pu taire les deux dernières lignes. Ce que valent les chiffres de nos [cas clients](/cas-clients) : [Sources et méthodologie](/sources-methodologie)." },

    { id: 'cloture', fond: 'rue, nuit (sombre)', 
      h2: 'Quarante-cinq minutes pour barrer ce qui ne vous sert pas',
      texte: ["Apportez vos idées d'IA, même les mauvaises."],
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: '45 minutes en visio, puis un compte rendu écrit : ce que nous gardons, ce que nous écartons, et pourquoi.',
      signature: 'Signé [Simon Beros](/equipe/simon-beros), ingénieur en systèmes IA, à Bordeaux, le 24 décembre 2026. À lire aussi : [nos guides et outils](/ressources).' },
  ],
};
