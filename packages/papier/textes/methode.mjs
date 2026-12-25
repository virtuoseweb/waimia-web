export default {
  page: { modele: 'methode', route: '/agence/methode', requete: '', title: 'Mission IA en 4 étapes\u00a0: audit gratuit, pilote, transfert', description: "Les 4 étapes d'une mission IA Waimia\u00a0: audit gratuit de 45 min, pilote en production, mesure sur vos données, transfert du code et des workflows." },

  sections: [
    { id: 'heros', fond: 'nuit (sombre)', 
      fil: [['Accueil', '/'], ['Le studio', '/agence'], ['Méthode']],
      h1: 'Mission IA en 4 étapes : audit, pilote, mesure, transfert.',
      gloses: ['gratuit, 45 minutes', 'votre premier système, dès 2 000 € HT', 'avant, puis après la mise en service', 'votre équipe reprend la main'],
      reponse: "Le pilote, c'est votre premier système : un outil d'intelligence artificielle (IA) en service sur une de vos tâches. Vous nous la passez au départ, vous la reprenez à la fin, avec quelqu'un chez vous qui sait régler l'outil. Waimia travaille pour les TPE et les PME, et Simon Beros mène le tout.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ['Voir les tarifs', '/tarifs']],
      mention: "45 minutes en visio, gratuites. Vous saurez, par écrit, quelle tâche nous confier en premier." },

    { id: 'relais', fond: 'papier', 
      h2: 'Comptez deux heures par semaine : voici ce que chaque étape vous demande',
      intro: "Un projet s'enlise quand les questions restent sans réponse : sans quelqu'un du métier, nous refusons la mission.",
      libelles: { etape: 'Étape', nous: 'Nous', vous: 'Vous', decision: 'Votre décision' },
      choix: [
        { t: "L'audit", temps: '45 minutes', nous: 'Nous posons les questions et nous écrivons la cartographie.', vous: 'Vous venez à deux : la direction, et la personne qui fait la tâche.', decision: 'Y a-t-il un chantier, et est-ce le moment ?' },
        { t: 'Le premier système', temps: 'Deux heures par semaine', nous: "Nous montrons un prototype sur vos dossiers. S'il tient, il part en production sur un périmètre réduit.", vous: "Quelqu'un du métier répond à nos questions, ouvre les accès et note le temps que la tâche prend aujourd'hui.", decision: 'Le prototype tient-il ?' },
        { t: 'La mesure', temps: 'Deux semaines après la mise en service', nous: "Nous relevons les erreurs et ce que l'IA a coûté.", vous: 'La même personne recompte ses minutes, et les corrections faites à la main.', decision: 'Étendre, corriger, ou en rester là ?' },
        { t: 'Le transfert', temps: 'Un référent, nommé dès le départ', nous: 'Nous remettons le code et sa documentation, puis nous formons ce référent.', vous: "Il apprend à régler l'outil, jusqu'à pouvoir se passer de nous.", decision: "Qui fait évoluer l'outil, vous ou nous ?" }] },

    { id: 'prix', fond: 'clair', 
      h2: 'Audit gratuit, puis un premier système dès 2 000 € HT, payé en deux fois',
      intro: "Vous aurez tout payé avant la fin du second relevé. Votre garde-fou, c'est le prototype : sans votre accord, la suite ne part pas.",
      saut: { legende: 'Exemple pour un premier système à 2 000 € HT, sans cadrage', question: 'Où vous arrêtez-vous ?', verse: 'Versé en tout', reste: 'Pas dû',
        etapes: [
          { t: "Après l'audit", p: 'Vous ne devez rien, et le compte rendu reste à vous.', verse: '0 €', paie: ['La moitié à la commande', '1 000 €'] },
          { t: 'Devant le prototype', p: "Il ne vous convient pas ? Vous arrêtez : l'acompte reste acquis, le solde n'est pas dû.", verse: '1 000 €' },
          { t: 'À la livraison', p: 'Vous avez tout payé, et 15 jours ouvrés pour vérifier et signaler ce qui ne convient pas.', verse: '2 000 €', paie: ["L'autre moitié à la livraison", '1 000 €'] },
          { t: 'Au second relevé', p: "Rien n'a bougé ? Nous arrêtons, sans rien de plus à payer.", verse: '2 000 €' }] },
      table: { legende: 'Les prix hors taxes, étape par étape', tetes: ['Étape', 'Prix HT', 'Ce que vous recevez'], lignes: [
        ['Audit', '0 €', 'Un ou deux chantiers classés, par écrit'],
        ['Cadrage, facultatif', '999 € pour 10 heures', 'Un premier résultat testé et la suite chiffrée, si le périmètre est flou'],
        ['Premier système', 'Dès 2 000 €, sur devis', "L'outil en service, sur de vrais dossiers"],
        ['Mesure', 'Comprise', 'Les deux relevés, comparés'],
        ['Transfert', 'Compris', 'Un référent formé, le code et sa documentation'],
      ] },
      apres: { legende: "Une fois l'outil en service", lignes: [
        ['Hébergement et maintenance', '99, 249 ou 449 € par mois', "Sans engagement. À 249 €, 2 h d'intervention comprises ; à 449 €, jusqu'à 5 h."],
        ["Usage de l'IA", 'Au coût réel, sans marge', 'Estimé avant le lancement : [moins de 10 dollars par mois pour 300 messages](/services/agents-ia).'],
        ['Évolutions, si vous en demandez', "99 € de l'heure", 'Une demande nouvelle, estimée, puis validée par vous.'],
      ] },
      note: "Le cadrage se paie en une fois. Si vous signez sous 30 jours, il est déduit de la première facture du projet, celle de la commande. Le devis, gratuit, vaut 30 jours ([conditions de vente](/cgv)).",
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      appel: 'Votre tâche mérite-t-elle un devis ?',
      mention: "45 minutes en visio, et la réponse écrite part sous trois jours ouvrés." },

    { id: 'audit', fond: 'papier', 
      etape: "Étape 1, l'audit",
      h2: "Un projet échoue souvent sur le cas oublié",
      question: "« Et quand le client a deux adresses ? »",
      texte: [
        "La direction pose rarement cette question. La personne qui saisit les commandes, elle, la pose tout de suite. Invitez-la à l'audit.",
        "Nous déroulons deux ou trois process avec leurs exceptions, puis nous trions : ce qui s'automatise, ce qui attend une validation, ce qu'il faut laisser tranquille. Le reste est dans [comment se passe l'audit](/audit-ia-pme)."] },

    { id: 'pilote', fond: 'clair', 
      etape: 'Étape 2, le premier système',
      h2: "Ce que l'agent a le droit de faire est écrit avant la première ligne de code",
      annonce: "Un cas livré en octobre 2026 : [Createca](/cas-clients/createca), centre d'art-thérapie à Bordeaux. L'équipe écrit ce qu'elle veut changer sur son site, un agent IA s'en charge.",
      colonnes: ["L'agent fait seul", "Il attend l'accord de l'équipe"],
      paires: [
        ['Modifier un texte, placer une photo', 'Mettre le changement en ligne'],
        ['Chercher les liens cassés et les oublis', 'Revenir en arrière après une publication'],
        ["Résumer ce qu'il a changé", "Compléter une annonce : s'il manque une date, il la demande"]],
      texte: [
        "Vous relisez votre liste. Ce qui n'y figure pas ne se fait pas.",
        "Rien à migrer, si vos logiciels laissent sortir leurs données. L'outil se branche à Excel, HubSpot, Outlook ou votre logiciel de gestion. Selon la tâche, ce sera [une automatisation](/services/systemes-operationnels-ia), un agent ou [une intégration de Claude](/services/integration-claude)."] },

    { id: 'mesure', fond: 'papier', 
      etape: 'Étape 3, la mesure',
      h2: "Vous comptez avant, vous comptez après : c'est le relevé qui décide",
      texte: [
        "Les deux semaines avant la mise en service, quelqu'un note les minutes passées sur la tâche. Les deux semaines après, la même personne recommence, et compte les corrections faites à la main.",
        "Sans le premier relevé, comment savoir si l'outil a servi ?"],
      releves: { etiquette: 'Exemple', trait: 'Un trait vaut 5 minutes', feuilles: [
        { t: 'Avant', total: '4 h 10', jours: [[6, 4, 5, 6, 4], [5, 6, 4, 5, 5]], corrections: [] },
        { t: 'Après', total: '2 h 05', note: 'dont 15 minutes de corrections', jours: [[4, 3, 2, 2, 2], [2, 2, 2, 1, 2]], corrections: [[1, 0, 1, 0, 0], [0, 1, 0, 0, 0]] }] },
      issues: [
        ['Les minutes baissent', 'Nous passons à la tâche voisine.'],
        ['Elles baissent, mais les corrections montent', "Nous corrigeons avant d'aller plus loin."],
        ['Rien ne bouge', 'Nous arrêtons là.']],
      preuve: "Aux [Carnets de Montpellier](/cas-clients/les-carnets-de-montpellier), un agent cherche dans les documents d'un historien et prépare ses textes : plus de six heures gagnées par semaine (notre estimation, décembre 2026).",
      aveu: "Une estimation ne vaut pas un relevé : comptez avant de commencer." },

    { id: 'transfert', fond: 'nuit (sombre)', 
      etape: 'Étape 4, le transfert',
      h2: "Le but du transfert : votre référent règle l'outil sans nous",
      texte: [
        "Un jour, un de vos formulaires change. Votre référent ouvre la documentation, modifie la règle et relance l'outil. Nous regardons, sans toucher au clavier.",
        "Voilà ce que nous visons avant la fin. Le code, vous pouvez le reprendre, le modifier et le confier à quelqu'un d'autre."],
      exemple: "Chez [Amploi](/cas-clients/amploi), l'équipe publie déjà sans nous. Une heure de discussion avec son agent remplace douze heures de publication (notre estimation, décembre 2026)." },

    { id: 'questions', fond: 'papier', 
      h2: "Durée, comptes, sécurité : cinq réponses avant le devis",
      questions: [
        { q: 'Combien de temps dure une mission ?', r: ["Le délai est écrit dans votre devis. Repère : chez Amploi, le site, le lien avec HubSpot et les consignes de l'agent ont pris six semaines."] },
        { q: 'Les comptes peuvent-ils être à mon nom ?', r: ["Oui : nous les gérons au même prix, dès 79 € par mois pour un site, et nous en restons responsables. Chaque forfait comprend 30 € de frais d'hébergement ; un site et un agent n'en demandent qu'un."] },
        { q: "Comment intégrer l'IA dans une entreprise ?", r: ["Par une seule tâche, qui revient souvent et dont la règle ne change pas toutes les semaines. Notre guide compare [les formes d'accompagnement IA en PME](/ressources/guides/accompagnement-ia-pme)."] },
        { q: "Comment sécuriser un projet d'IA d'entreprise ?", r: ["Avec trois écrits : ce que l'outil a le droit de faire, qui valide les actions sensibles, et le journal de ce qu'il a fait. Le RGPD et l'AI Act, la loi européenne sur l'IA, comptent dès la conception : [IA et conformité](/conformite-ia)."] },
        { q: "Qui fait le travail ?", r: ["[Simon Beros](/equipe/simon-beros), ingénieur en systèmes IA ([forward deployed engineer](/services/consultant-ia-claude#forward-deployed-engineer), en anglais), du premier appel à la remise du code. S'il faut un autre savoir-faire, il fait appel à un partenaire. Avec Desangles Peinture, tout s'est fait à distance ; avec Les Carnets de Montpellier, à distance et en atelier sur place."] }] },

    { id: 'cloture', fond: 'nuit (sombre)', 
      h2: 'Passez-nous une première tâche en 45 minutes',
      texte: ["Choisissez celle dont votre équipe se plaint le plus. Si elle ne mérite pas un projet, vous le saurez avant d'avoir dépensé un euro."],
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: "Vous choisissez un créneau, le lien de la visio suit. 45 minutes avec Simon, sans commercial, puis un compte rendu écrit." },
  ],
};
