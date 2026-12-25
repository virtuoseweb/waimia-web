import cat from '../donnees/catalogue.mjs';

// Derrière chaque porte, les cas d'usage servis. Une page publiée demain n'a pas encore sa ligne plus bas : elle prend son titre et sa description,
// et la porte de sa famille (une page qui cite des entreprises d'un même service parle d'un service).
const PORTE = { 'support-sav': 'service', 'finance-comptabilite': 'service', rh: 'service', 'generer-plus-de-leads': 'entre-deux', 'centraliser-donnees': 'entre-deux', 'standardiser-processus': 'entre-deux' };
const PAGES = cat.filter((c) => c.genre === 'cas-usages' && !c.noindex);
// Un usage dont la page a rejoint celle qui vend la réponse, ou celle du métier, y mène
const CHEZ = { 'finance-comptabilite': '/secteurs/comptabilite', 'generer-plus-de-leads': '/services/crm-scoring-routing', 'centraliser-donnees': '/services/donnees-reporting', 'standardiser-processus': '/services/systemes-operationnels-ia' };
const ou = (slug) => PAGES.find((c) => c.slug === slug)?.url || cat.find((c) => c.url === CHEZ[slug] && !c.noindex)?.url;
const CAS = [...Object.keys(PORTE).filter(ou), ...PAGES.map((c) => c.slug).filter((s) => !PORTE[s])];
const porteDe = (slug) => PORTE[slug] || (PAGES.find((c) => c.slug === slug)?.marche?.length ? 'service' : 'entre-deux'), derriere = (p) => CAS.filter((s) => porteDe(s) === p), regle = (p) => `slug dans [${derriere(p).join(', ')}]`;
const court = (c) => c.titre.split(/ : | · /)[0].trim(), phrase = (t) => (t.match(/^.{20,}?[.!?](?=\s|$)/) || [t])[0];
const L = (n) => ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'][n] || String(n); const M = (n) => L(n)[0].toUpperCase() + L(n).slice(1); const rang = ['', 'première', 'deuxième', 'troisième', 'quatrième', 'cinquième', 'sixième', 'septième', 'huitième', 'neuvième', 'dixième', 'onzième', 'douzième', 'treizième'];
const pese = (n) => `${L(n)} ${n > 1 ? 'pèsent' : 'pèse'} sur un service`, perdu = (n) => `${L(n)} se ${n > 1 ? 'perdent' : 'perd'} entre deux bureaux`;

const ENTREES = {
  'support-sav': ['Service client', 'Les mêmes questions, reposées tous les jours.'],
  'finance-comptabilite': ['Comptabilité', 'Des pièces à réclamer avant chaque clôture.'],
  rh: ['Ressources humaines', "L'arrivée d'un salarié, préparée la veille en courant."],
  'generer-plus-de-leads': ['Suivi commercial', "Une demande que chacun croyait traitée par l'autre."],
  'centraliser-donnees': ['Données', "Deux chiffres d'affaires pour le même mois."],
  'standardiser-processus': ['Procédures', "Une manière de faire que seule une personne connaît."],
};
const LIGNES = {
  'support-sav': { cas: 'Automatisation du service client', premiere: 'Trier les messages qui arrivent.', erreur: "Un message atterrit dans la mauvaise pile. Le client n'a rien reçu.", reste: 'Rembourser, faire un geste, répondre à un litige.' },
  'finance-comptabilite': { cas: "L'IA en comptabilité", premiere: 'Réclamer les pièces qui manquent.', erreur: "Une relance de trop est dans la liste. Vous la rayez avant qu'elle parte.", reste: 'Valider, déclarer, payer.' },
  rh: { cas: 'Automatisation RH', premiere: "Préparer l'arrivée d'un salarié.", erreur: "Un accès manque le premier matin. Vous l'ouvrez.", reste: 'Choisir un candidat, évaluer un salarié.' },
  'generer-plus-de-leads': { cas: 'Automatiser le suivi commercial', premiere: 'Créer une fiche pour chaque demande.', erreur: 'Une demande part au mauvais commercial. Il la passe au bon.', reste: "Le prix, la priorité et l'envoi." },
  'centraliser-donnees': { cas: 'Centraliser ses données pour le reporting', premiere: 'Définir chaque chiffre, puis relier deux ou trois logiciels.', erreur: "Un même client est compté deux fois. L'écart se voit, vous corrigez la règle.", reste: 'Trancher entre deux définitions.' },
  'standardiser-processus': { cas: 'Automatiser les procédés administratifs', premiere: 'Ouvrir un dossier avec un seul formulaire.', erreur: 'La même faute revient à chaque dossier. Une règle à corriger, une fois.', reste: 'Accorder une exception, valider un paiement.' },
};
const entrees = CAS.map((slug) => { const c = PAGES.find((x) => x.slug === slug), [nom, dit] = ENTREES[slug] || [court(c), phrase(c.meta || c.titre)]; return { slug, nom, dit, ou: ou(slug) }; });
const lignes = Object.fromEntries(CAS.map((slug) => { const c = PAGES.find((x) => x.slug === slug); const l = LIGNES[slug] || { cas: court(c) }; return [slug, { ...l, cas: `[${l.cas}](${ou(slug)})` }]; }));

// Trois projets à ouvrir. L'un d'eux dépublié, la section le perd et ne compte plus que les autres
const PROJETS = [
  { slug: 'amploi', etiquette: 'Projet réalisé', cas: 'Suivi commercial', p: "Chez [Amploi](/cas-clients/amploi), chaque demande du site va droit dans HubSpot, le fichier clients. Un agent rédige aussi les contenus : douze heures de publication tiennent en une heure d'échange." },
  { slug: 'createca', etiquette: 'Projet réalisé', cas: 'Site internet', p: "Chez [Createca](/cas-clients/createca), un centre d'art-thérapie, l'équipe écrit ce qu'elle veut changer sur son site ; l'agent prépare, attend son accord, puis publie." },
  { slug: 'les-carnets-de-montpellier', etiquette: 'Projet réalisé', cas: 'Documents', p: "Aux [Carnets de Montpellier](/cas-clients/les-carnets-de-montpellier), un agent cherche dans les documents de l'historien avant de répondre. Plus de six heures gagnées par semaine." },
];
const projets = PROJETS.filter((p) => cat.some((c) => c.genre === 'cases' && c.slug === p.slug && !c.noindex));

const attentes = [
  ["Moins d'une dizaine de messages par semaine au service client", 'Une page de questions à jour et des réponses types font le travail.'],
  ['Un logiciel comptable qui ne laisse rien entrer ni sortir', "Demandez à l'éditeur s'il prévoit un import ou un export. Nous le vérifions aussi, avant tout devis."],
  ['Des congés et des dossiers du personnel encore dans des tableurs', "Prenez d'abord un logiciel de ressources humaines du commerce."],
  ['Des commerciaux qui ne remplissent pas le fichier clients', "Réduisez d'abord ce que vous leur demandez de saisir. Sans cela, le nouvel outil restera vide lui aussi."],
  ['Un seul logiciel, avec de bons rapports dedans', "Il n'y a rien à centraliser. Servez-vous de ces rapports."],
  ['Une procédure qui change tous les mois', "Écrivez-la et laissez-la se poser. Un collègue pourra déjà la reprendre."],
];

export default {
  page: { modele: 'index-cas-usages', route: '/cas-usages', requete: "cas d'usage ia", title: "Cas d'usage IA en TPE et PME : fonctions, limites, sources", description: "Cas d'usage IA pour TPE et PME, par problème et par fonction : administratif, données, suivi commercial, support, comptabilité, RH. Limites et sources." },


  sections: [
    { id: 'heros', fond: 'agents, jour', 
      h1: "Cas d'usage IA en TPE et PME : le gain réel, pas une démo.",
      lede: "La démonstration, vous l'avez déjà vue. Reste à choisir la première tâche que vous oserez lâcher.",
      reponse: "Un cas d'usage IA est une tâche confiée à l'intelligence artificielle : trier les messages du service client, réclamer des pièces comptables, préparer une relance. Chez un de nos clients, un agent rend plus de six heures par semaine (notre estimation, décembre 2026). Commencez par une tâche fréquente dont l'erreur se voit et se corrige. Gardez l'argent et les litiges.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ['Classer mes tâches', '/ressources/outils/grille-taches-a-automatiser']],
      mention: '45 minutes en visio, une cartographie écrite.',
      filtre: {
        invitation: 'Chez vous, qui se plaint ?',
        criteres: [{ nom: 'Pousser une porte', choix: [
          ['Un service, chaque semaine', regle('service')],
          ['Personne, et ça se perd entre deux bureaux', regle('entre-deux')],
        ] }],
        defaut: `${M(CAS.length)} cas : ${pese(derriere('service').length)}, ${perdu(derriere('entre-deux').length)}. Cochez pour trier.`,
        compte: ['un cas', 'cas'],
        toutVoir: `Revoir les ${L(CAS.length)} cas`,
      },
      entrees },

    { id: 'choisir', fond: 'papier', 
      h2: "Commencez là où vous verrez l'erreur avant votre client",
      texte: "Une IA se trompera, un jour ou l'autre. Avant de compter les heures gagnées, demandez qui découvrira l'erreur.",
      niveaux: [
        { h3: 'Vous la voyez le premier', p: "Un message est rangé dans la mauvaise pile. Vous le déplacez, et rien n'est parti. C'est par là qu'il faut commencer." },
        { h3: 'Votre client la voit', p: "Une réponse fausse part à votre nom. Gardez une relecture avant l'envoi, tant que le taux d'erreur n'est pas mesuré." },
        { h3: 'Elle ne se rattrape pas', p: "Un virement, un remboursement, un candidat écarté. Décidez vous-même. La machine, au mieux, prépare le dossier." },
      ] },

    { id: 'cas', fond: 'clair', 
      h2: `${M(CAS.length)} cas d'usage IA, jugés sur leur première erreur`,
      tetes: ["Le cas d'usage", 'La première tâche à confier', 'Si la machine se trompe', 'Ce que vous gardez'],
      groupes: [
        { h3: 'Un service en souffre', dit: "Ici, l'IA sert d'abord à gagner du temps.", slug: derriere('service') },
        { h3: 'Perdu entre deux bureaux', dit: "Ici, l'IA sert d'abord à améliorer la qualité : moins d'oublis, des chiffres qui s'accordent.", slug: derriere('entre-deux') },
      ],
      lignes,
      apres: [
        "Le temps passé compte ensuite. La tâche la plus lourde fait d'ailleurs un mauvais début : c'est elle qui cache le plus d'exceptions. Notre guide classe [les tâches à automatiser en premier](/ressources/guides/taches-a-automatiser-pme) sur cinq critères.",
        "Quand la règle s'écrit sans exception, une automatisation simple suffit. S'il faut lire un texte libre, voyez [ce qu'est un agent IA](/ressources/guides/agent-ia-definition).",
        "Côté budget, un premier système commence à 2 000 € HT, sur devis. Le prix monte avec le nombre de logiciels à brancher et l'état de vos données ; le délai est écrit dans le devis. Seules les données utiles à la tâche circulent : c'est [notre démarche RGPD et AI Act](/conformite-ia).",
      ] },

    { id: 'attendre', fond: 'papier', 
      h2: `${M(attentes.length)} raisons d'attendre, et quoi faire d'ici là`,
      attentes },

    { id: 'preuve', fond: 'agents, nuit', 
      h2: `${M(projets.length)} de nos projets à ouvrir`,
      texte: projets.length === PROJETS.length ? 'Amploi se range dans la liste. Createca et Les Carnets de Montpellier, non : ce sont déjà deux autres idées.' : "Chaque page dit ce que fait l'IA, et ce qu'une personne garde.",
      projets,
      mesure: "Ces heures gagnées sont notre estimation, décembre 2026. Nous n'avons encore rien livré en comptabilité ni en ressources humaines. Chez vous, tout commence par un comptage : combien de demandes en un mois, combien de minutes pour chacune. Les 45 minutes d'audit gratuit servent à choisir quoi compter, et la liste vous reste par écrit.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT']] },

    { id: 'ailleurs', fond: 'clair', 
      h2: 'Chez les autres, le gain réel se compte en heures',
      texte: "Voici ce qu'annoncent cinq entreprises, chacune par la voix de l'éditeur de son outil. Les deux premières ont pris une IA, les trois autres un logiciel de gestion : regardez donc aussi ce que le vôtre fait déjà. Ces gains paraissent petits. Deux heures par semaine font pourtant près de cent heures par an.",
      etiquette: 'Cas documenté, non réalisé par Waimia',
      table: { legende: 'Gains annoncés, sources relues en décembre 2026', tetes: ['Entreprise', 'Gain annoncé', "Ce qu'il faut savoir", 'Source'], lignes: [
        ['UKLASH, cosmétiques en ligne', "21 % des annulations d'abonnement traitées seules, sur 60 jours", 'Les autres passent encore par une personne', '[Gorgias](https://www.gorgias.com/customers/uklash)'],
        ['Bella Santé, spa près de Boston', 'Environ 75 % des questions du chat traitées sans personne', 'Rien ne dit si la réponse était la bonne', '[Tidio](https://www.tidio.com/blog/bella-sante-case-study/)'],
        ['Envie Autonomie, 115 salariés', '2 heures par semaine sur les factures', 'Le témoignage du responsable financier', '[Lucca](https://www.lucca.fr/cas-clients/envie-autonomie-simplifie-sa-gestion-des-factures-avec-cleemy-achats/)'],
        ['Claranet, 650 salariés', '30 minutes par nouvel arrivant', 'Utile surtout à qui recrute beaucoup', '[HeyTeam](https://www.heyteam.com/clients/claranet-onboarding-automatise-et-securise)'],
        ['SIPA Automobiles, 25 concessions', 'Environ 3 heures par mois dans une concession de 50 personnes', 'Une estimation, sur le suivi des absences', '[Lucca](https://www.lucca.fr/cas-clients/sipa-automobiles-gestion-rh-simplifiee/)'],
      ] },
      suite: "D'autres cas documentés, et tous nos projets, sont dans [la liste des cas clients](/cas-clients)." },

    { id: 'septieme', fond: 'papier', 
      h2: `Une ${rang[CAS.length + 1]} idée ? Trois questions avant de la lancer`,
      questionsAvant: [
        { h3: 'Revient-elle chaque semaine ?', p: "Une tâche rare ne rembourse pas ce qu'elle coûte à construire." },
        { h3: 'La règle tient-elle sur une page, sans « ça dépend » ?', p: "Faites-la écrire par la personne qui fait le travail. Vous saurez vite." },
        { h3: "Verrez-vous l'erreur avant votre client ?", p: 'Sinon, prévoyez une relecture à chaque envoi.' },
      ],
      suite: "Trois oui, et elle mérite sa place. [La grille des tâches à automatiser](/ressources/outils/grille-taches-a-automatiser) vous dira laquelle de vos idées passe en premier : dix minutes, sans e-mail. Les devis ont déjà [leur guide](/ressources/guides/devis-automatise), les artisans [leur page](/secteurs/batiment)." },

    { id: 'cloture', fond: 'agents, jour', 
      h2: 'Un cas qui ressemble au vôtre ?',
      texte: "Racontez-le, même en vrac. L'audit dit lequel attaquer en premier, que nous travaillions ensemble ou non. Nos prix sont publiés : [tous les tarifs](/tarifs), dès 2 000 € HT pour un premier système.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: "45 minutes en visio, gratuites et sans engagement. Vous recevez par écrit le premier cas à lancer, et celui qu'il vaut mieux laisser.",
      qui: '**Appel direct avec Simon, sans commercial.**',
      maj: 'Page mise à jour le 24 décembre 2026 par [Simon Beros](/equipe/simon-beros).' },
  ],
};
