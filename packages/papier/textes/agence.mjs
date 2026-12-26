import cat from '../donnees/catalogue.mjs';

// Les villes qui ont leur page, par ordre alphabétique, sans les prestations de Bordeaux (bordeaux/agence-web) ; le nom vient de l'adresse : « aix-en-provence » s'écrit « Aix-en-Provence »
const nomDe = (slug) => slug.split('-').map((m) => (/^(?:en|sur|sous|la|le|les|de|du|des|aux?)$/.test(m) ? m : m[0].toUpperCase() + m.slice(1))).join('-');
const VILLES = cat.filter((c) => c.genre === 'implantations' && !c.noindex && !c.slug.includes('/')).map((c) => [nomDe(c.slug), c.url]).sort(([a], [b]) => a.localeCompare(b, 'fr')).map(([nom, u]) => `[${nom}](${u})`).join(', ');

export default {
  page: { modele: 'agence', route: '/agence', requete: '', title: "Waimia, agence IA indépendante\u00a0: de l'audit au code remis", description: 'Waimia, agence IA indépendante à Bordeaux\u00a0: Simon Beros audite, construit et transfère code et workflows. Audit gratuit de 45 min en visio.' },


  sections: [
    { id: 'heros', fond: 'rue, nuit (sombre)', img: '/images/simon/simon-beros.webp',
      fil: [['Accueil', '/'], ['L’agence']],
      h1: 'Une agence IA indépendante. Solo, et assumé.',
      reponse: "Waimia est une [agence IA](/) pour TPE et PME, basée à Bordeaux et active à distance partout en France. Simon Beros y travaille seul : il audite vos processus, construit vos outils d'intelligence artificielle et les met en production. **Vous pouvez reprendre le code, le modifier et le confier à quelqu'un d'autre.**",
      suite: "Automatisations, agents IA et applications métier pour TPE et PME. Nous vous remettons les clés en cours de route.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ['Voir la méthode', '/agence/methode']],
      qui: '**Appel direct avec Simon, sans commercial.** 45 minutes en visio, puis une cartographie écrite.',
      legende: "Simon Beros, ingénieur en systèmes IA",
      reperes: [['Un seul interlocuteur', '#seul'], ['Quatre projets refusés', '#refus'], ["Si l'agence s'arrête", '#arret'], ['Les quatre clés et le prix', '#cles']] },

    { id: 'prototype', fond: 'papier', 
      h2: 'Nous commençons par la corvée du lundi',
      annonce: 'Scène type, pas un cas client.',
      temps: [
        { h3: 'Jeudi, en comité', p: 'Un assistant IA résume un contrat en direct. La salle applaudit.' },
        { h3: 'Un mois plus tard, lundi', p: "Il n'a pas resservi : il ne connaît pas vos prix. Les commandes du week-end se recopient toujours à la main." }],
      texte: [
        "Nous regardons faire la personne qui recopie, puis nous branchons un outil sur ce qu'elle utilise déjà : Excel, HubSpot, votre logiciel de gestion.",
        "Il part en production sur de vraies commandes, avec une validation humaine là où une erreur coûte cher. Un prototype sans suite, nous le refusons : lisez [le manifeste de l'agence](/manifesto)."] },

    { id: 'seul', ancres: ['refus'], fond: 'clair', 
      h2: "Je construis moi-même, et je dis non à quatre projets",
      texte: [
        "Vous racontez votre métier une fois. Ce que votre comptable m'explique de ses relances arrive dans le code sans passer par un autre bureau.",
        "En contrepartie, je prends peu de missions à la fois : demandez-moi une date de départ pendant l'appel. Pour un autre savoir-faire, j'appelle un partenaire."],
      parcours: "Classe préparatoire HEC au lycée Ozenne, puis DUT Métiers du multimédia et de l'internet ; indépendant depuis le 15 octobre 2020.",
      signature: "Signé Simon. Quand cette page dit « nous », c'est Waimia, donc encore moi. [Le parcours de Simon Beros](/equipe/simon-beros), [mes articles](/blog).",
      table: { legende: 'Quatre projets que je refuse, et qui appeler à la place', tetes: ['Votre projet', 'Pourquoi je dis non', 'Qui appeler'], lignes: [
        ['Une application critique, ouverte jour et nuit', "Il faut une équipe de garde", 'Une société de services informatiques (ESN)'],
        ['Un vieux logiciel de gestion (ERP) à relier', 'Il faut plusieurs personnes', 'Une ESN, ou le partenaire de votre éditeur'],
        ['Un besoin couvert par un logiciel du marché', 'Je referais ce qui existe déjà', "L'éditeur : achetez son logiciel"],
        ['Un projet sans responsable chez vous', "Il me faut quelqu'un du métier, deux heures par semaine", "D'abord quelqu'un de chez vous"],
      ] } },

    { id: 'cles', fond: 'papier', 
      h2: 'Audit, premier système, mesure, transfert : chaque étape vous laisse une clé',
      intro: "Chacune est à vous, même si vous vous arrêtez là.",
      libelles: { cle: 'La clé', ouvre: 'Ce que cela ouvre' },
      etapes: [
        { h3: "L'audit, gratuit", cle: 'La cartographie', p: ['Vous recevez sous trois jours ouvrés une cartographie écrite, avec un ou deux chantiers classés.'],
          doc: ['Qui fait quoi', 'Dans quel outil', 'Avec quelle donnée', 'Où part le temps'], ouvre: "La discussion avec n'importe quel prestataire." },
        { h3: 'Le premier système, dès 2 000 € HT', cle: 'Le code', p: ["Ce prix vaut pour une seule tâche. Il monte avec le nombre de logiciels à brancher et l'état de vos données.", "Le délai est écrit dans votre devis. Repère : chez Amploi, le site, le lien avec HubSpot et les consignes de l'agent ont pris six semaines."],
          doc: ["Le code et les workflows, les suites d'actions entre vos logiciels.", "Faites avec n8n ou Make, elles s'exportent en un fichier et se rouvrent ailleurs, connexions à refaire."],
          comptes: { q: 'Et les comptes, à quel nom ?', prix: "Hébergement et suivi : même forfait dans les deux cas, dès 99 € HT par mois, et nous en restons responsables.", jour: "Si l'agence s'arrête", choix: [
            { nom: 'Chez nous', quand: 'par défaut', p: 'Vous attendez le transfert.' },
            { nom: 'À votre nom', quand: 'sur demande', p: 'Vous les avez déjà.' }] },
          ouvre: "La reprise par un autre développeur." },
        { h3: 'La mesure, sur vos données', cle: 'Le journal', p: [],
          doc: ["Ce que l'agent a fait", 'Quand', 'Sur quelle donnée', 'Le temps rendu', "Ce que l'IA a coûté"], ouvre: "La décision d'étendre, de corriger ou d'en rester là." },
        { h3: 'Le transfert, à votre référent', cle: 'La documentation', p: ["Une personne de chez vous apprend à s'en servir. Nous visons qu'elle opère seule avant la fin."],
          doc: ['Le mode opératoire'], ouvre: "Les réglages, jusqu'à l'arrêt complet de l'agent." }],
      suite: "Un exemple de cartographie est dans [comment se passe l'audit](/audit-ia-pme) ; les paiements, dans [la méthode en quatre étapes](/agence/methode).",
      appel: 'La première clé est gratuite.',
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: '45 minutes en visio. La cartographie écrite est à vous, même sans suite.' },

    { id: 'arret', fond: 'nuit (sombre)', 
      h2: "Si l'agence s'arrête, le code et les comptes vous sont transférés",
      blocs: [
        { h3: 'Ce qui continue', p: "Simon travaille avec des partenaires à qui il peut confier un travail s'il est indisponible. Leur nom n'est pas publié. Ce qui ne dépend pas d'eux : le code, la documentation et, sur demande, des comptes à votre nom." },
        { h3: "Ce qui s'arrête", p: "Le chantier en cours, le temps qu'un partenaire le reprenne. Sa seconde moitié ne se paie qu'à la livraison. Ce qui tourne sur nos comptes attend le transfert." }],
      gens: ['Vous', 'Simon'], plaques: ['Simon Beros', 'Un partenaire'],
      comptes: { q: 'Où sont les comptes ce jour-là ?', cle: 'Les comptes' },
      attente: "Ce transfert n'a pas de délai promis. Pour ne pas l'attendre : des comptes à votre nom, au même prix, ou le code et les accès, quand vous le demandez.",
      devis: { h3: "Trois lignes à faire écrire sur votre devis", l: [
        "**L'endroit où tourne votre système.** Nos comptes, ou les vôtres.",
        "**La documentation écrite.** Un autre prestataire part de là.",
        "**La personne qui reçoit le code.** Elle peut le confier à un autre."] },
      phrase: { p: '« Un prestataire qui disparaît ne doit rien emporter. »', qui: 'Simon Beros' } },

    { id: 'preuves', fond: 'clair', 
      h2: "Amploi, Createca, Inbound Value : l'équipe a la main sur l'outil",
      cartes: [
        { h3: 'Amploi publie sans nous', secteur: 'RH et santé au travail', p: "L'équipe confie un sujet à un agent Claude, il écrit, et le site se met à jour. Douze heures de publication tiennent en une heure d'échange (notre estimation, décembre 2026).", lien: "[Le cas Amploi](/cas-clients/amploi)" },
        { h3: "Createca demande en français, l'agent corrige", secteur: 'Art-thérapie et formation', p: "L'agent IA modifie le site, vérifie, puis attend l'accord de l'équipe. Un guide sans jargon dit comment annuler.", lien: '[Le site de Createca](/cas-clients/createca)' },
        { h3: "Inbound Value a l'outil chez elle", secteur: 'Agence B2B, cliente et partenaire', p: "La photo montre son site, fait par d'autres. Notre travail : une IA qui fabrique des pages de preuves.", lien: '[Le cas Inbound Value](/cas-clients/inbound-value)' }],
      suite: "Chaque projet livré porte le nom de son client : [tous les cas clients](/cas-clients). Vous êtes une agence ? Confiez-nous un projet en [marque blanche](/secteurs/agence).",
      avis: "Vous voulez l'avis d'un client ? Demandez-le à Simon : il lui pose la question, puis vous met en relation." },

    { id: 'questions', ancres: ['prix'], fond: 'papier', 
      h2: "Vous signez avec Simon Beros, à Bordeaux, un projet dès 2 000 € HT",
      table: { legende: "Fiche d'identité", tetes: ['Repère', 'Réponse'], lignes: [
        ['Forme', 'Entreprise individuelle ([mentions légales](/mentions-legales))'],
        ['Nom', "Waimia depuis 2024, VirtuoseWeb avant, d'où notre e-mail"],
        ['Outils', 'n8n, Make, Claude et OpenAI : [la stack, couche par couche](/technologies)'],
        ['Référencé', "Activateur [France Num](https://www.francenum.gouv.fr/activateurs/beros-simon), portail de l'État pour le numérique des PME"],
      ] },
      villes: ['Un bureau à Bordeaux, une page par ville', VILLES],
      questions: [
        { q: "Faut-il tout payer d'avance ?", r: ["Non. La moitié à la commande, l'autre moitié à la livraison."] },
        { q: 'Peut-on arrêter le forfait mensuel ?', r: ["Oui, quand vous voulez. Il comprend 30 € d'hébergement par mois : voir [les tarifs](/tarifs)."] },
        { q: 'Qui répond en cas de panne ?', r: ["Simon ; s'il est absent, un partenaire. Au forfait de 449 € HT par mois, un problème est pris en charge en moins de 24 heures."] },
        { q: 'Comment savoir si une agence IA est fiable ?', r: ["Demandez-lui : « Si vous disparaissez demain, que reste-t-il chez moi ? » Une réponse floue suffit à l'écarter. Neuf autres questions sont dans notre guide pour [choisir une agence IA](/ressources/guides/choisir-agence-ia-pme)."] },
        { q: 'Waimia ou Wimea ?', r: ["Waimia, parfois écrit Wimea. Vous cherchiez l'agence IA de Bordeaux, vous y êtes."] }] },

    { id: 'cloture', fond: 'rue, nuit (sombre)', 
      h2: "Voyons si une agence d'une personne suffit à votre projet",
      texte: ["Décrivez-nous votre corvée du lundi. Si un logiciel ou une équipe plus grande fait mieux l'affaire, vous le saurez."],
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: "Choisissez un créneau : 45 minutes en visio, puis votre cartographie écrite, même si c'est non." },
  ],
};
