import cat from '../donnees/catalogue.mjs';

// « Par où commencer » : [adresse, titre, ce qu'on y trouve, les rôles à qui la page sert]. Une page retirée du site sort de la liste ; son type vient du catalogue
const ROLES = ['Je dirige', 'Je tiens les comptes', 'Je gère les équipes', "Je m'occupe des outils"];
const TYPE = { cases: 'Cas client', services: 'Service', secteurs: 'Métier', 'cas-usages': "Cas d'usage", formations: 'Formation', comparatifs: 'Comparatif', diagnostics: 'Diagnostic', guides: 'Guide', outils: 'Outil', article: 'Article' };
const SERVIES = new Map([['/audit-ia-pme', 'services'], ...cat.filter((c) => !c.noindex).map((c) => [c.url, c.genre])]); // la page de l'audit n'est dans aucune collection
const LIGNES = [
  ['/cas-clients/amploi', 'Cas client Amploi', 'Du formulaire à HubSpot en six semaines.', [0, 3]],
  ['/audit-ia-pme', "Comment se passe l'audit", 'Le déroulé minute par minute, et ce que vous recevez.', [0, 1]],
  ['/secteurs/comptabilite', "L'IA en comptabilité", 'De la pièce réclamée à la révision : sept tâches, leur outil et leur risque.', [1]],
  ['/cas-usages/rh', 'Ressources humaines', 'Arrivées, départs, rappels, paie et congés.', [2]],
  ['/formations/automatisation', 'Formation automatisation', 'Relier vos logiciels vous-même, sans prestataire.', [2, 3]],
  ['/ressources/comparatifs/n8n-vs-make', 'n8n, Make ou Zapier', 'Deux scénarios chiffrés dans les trois outils, et un verdict par cas.', [3]],
  ['/ressources/diagnostics/maturite-ia', 'Diagnostic de maturité IA', 'Votre niveau, et le point à traiter en premier.', [0, 1, 2]],
].filter(([u]) => SERVIES.has(u));
const CHOIX = ROLES.map((_, r) => LIGNES.flatMap(([, , , roles], i) => (roles.includes(r) ? [i] : [])));
const VILLES = cat.filter((c) => c.genre === 'implantations' && !c.noindex && !c.slug.includes('/')).length; // une ville, sans les prestations de Bordeaux (bordeaux/agence-web)
const L = (n) => ['zéro', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'][n] || String(n);

export default {
  page: { modele: 'accueil', route: '/', requete: 'agence ia', title: 'Agence IA pour PME\u00a0: automatisation, agents, logiciels', description: 'Agence IA pour PME\u00a0: on audite vos processus, puis on met en production automatisations, agents IA et applications métier. Code remis. Audit gratuit 45 min.' },


  sections: [
    { id: 'heros', fond: 'nuit', ancres: ['contenu'],
      h1: "Agence IA pour TPE et PME : studio de développement et cabinet d'automatisation.",
      lede: "Vos équipes ressaisissent les mêmes données d'un outil à l'autre. Waimia, agence d'intelligence artificielle à Bordeaux, met en service ce qui s'en charge : automatisations, agents IA, applications métier. [Premier système dès 2 000 € HT](#prix), sur devis, code remis.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ['Calculer mon ROI', '/ressources/outils/calculateur-roi-ia']],
      roi: 'votre retour sur investissement',
      qui: ['45 minutes en visio avec Simon Beros, sans commercial.', 'Cartographie écrite sous trois jours ouvrés.', 'Déjà livré : [Amploi, Balzeo, Les Carnets de Montpellier](#cas).'],
      soir: ['20 h 10', "Quelqu'un ressaisit encore des factures."],
      visiteur: 'Vous aussi, vous êtes encore au bureau ?',
      apres: ['17 h 45', 'Les mêmes factures, déjà saisies. La journée est finie.'] },

    { id: 'reponse', fond: 'papier', 
      h2: 'Que fait une agence IA comme Waimia ?',
      reponse: "**Waimia est une agence IA pour TPE et PME, [basée à Bordeaux](/implantations/bordeaux)** et active partout en France. Vous parlez à celui qui construit : Simon Beros met en production une automatisation, un agent IA ou une application métier, puis vous remet le code. **L'audit de 45 minutes est gratuit, le premier système démarre à 2 000 € HT, sur devis.**",
      suite: 'À voir tout de suite : [les prix](#prix) et [trois cas clients](#cas).',
      table: { legende: 'Trois façons de supprimer la ressaisie', tetes: ['Ce que nous construisons', 'Comment ça travaille', 'Quand le choisir'], lignes: [
        ['Automatisation', 'Elle suit des règles fixes. Un devis est accepté, sa facture part.', 'La tâche revient souvent, et toujours de la même façon.'],
        ['Agent IA', 'Il lit, choisit la prochaine étape, la prépare et vous la soumet.', "Chaque cas diffère, et il faut lire avant d'agir."],
        ['Application métier', 'Un logiciel sur mesure, fait pour une seule tâche, branché à vos données.', 'Le tableur ne suffit plus, et aucun logiciel du marché ne convient.'],
      ] },
      note: 'À résultat égal, nous prenons le plus simple.' },

    { id: 'prix', fond: 'papier', 
      h2: 'Les prix de départ sont publiés, le prix exact est dans votre devis',
      parts: [['Audit', 'Gratuit', '45 minutes en visio, réponse par écrit.'], ['Premier système', 'dès 2 000 € HT', 'En service chez vous, avec une personne de votre équipe formée.'], ['Chaque mois ensuite', 'dès 99 € HT', "Hébergement et maintenance, sans engagement de durée. L'usage de l'IA se paie au coût réel."]],
      option: ['Facultatif', '999 € HT', 'Dix heures de cadrage quand le projet est encore flou, déduites si vous signez sous 30 jours.'],
      p: "Plus il y a de logiciels à brancher, plus le prix monte. Votre devis est établi après l'audit et reste valable 30 jours. Le détail est sur [la page des tarifs](/tarifs).",
      date: 'Prix en vigueur en décembre 2026.' },

    { id: 'preuve', fond: 'bleu', ancres: ['cas'],
      h2: 'Trois cas clients, et chez chacun une étape à la main en moins',
      intro: "Trois métiers, un même résultat : celui qui a l'information la saisit une fois, et personne ne la reprend derrière lui.",
      cas: [
        { nom: 'Amploi', secteur: 'RH et santé au travail, livré en 6 semaines', fort: 'Zéro ressaisie', quoi: 'Chaque demande envoyée depuis le site arrive dans HubSpot, son logiciel de suivi client, sans que personne la recopie.', mesure: "Pour publier, l'équipe discute avec un agent Claude : douze heures de travail tiennent en une heure (notre estimation, décembre 2026).", lien: ['Lire le cas Amploi', '/cas-clients/amploi'], site: ['Ouvrir amploi.fr', 'https://amploi.fr'] },
        { nom: 'Les Carnets de Montpellier', secteur: 'Patrimoine et média local, livré en 6 semaines', fort: 'Zéro inscription à la main', quoi: "Le lecteur s'inscrit seul, gratuitement, sans saisie manuelle : 2 000\u00a0membres en décembre 2026.", mesure: "Un agent IA prépare aussi les textes, d'après les documents de l'historien : plus de six heures gagnées par semaine (notre estimation, décembre 2026).", lien: ['Lire le cas Les Carnets de Montpellier', '/cas-clients/les-carnets-de-montpellier'], site: ['Ouvrir lescarnetsdemontpellier.fr', 'https://lescarnetsdemontpellier.fr'] },
        { nom: 'Balzeo', secteur: 'E-commerce, livré en 8 semaines', fort: 'Zéro technicien à appeler', dit: ['Le site est enfin rapide, en dessous de 3 secondes, la navigation est agréable et je gère tout moi-même.', 'Le fondateur de Balzeo'], mesure: "L'équipe a été formée. Maintenance : de 500 € à 80 € par mois. Chargement sur mobile : de 5,2 s à 2,4 s (PageSpeed, relevé en 2026).", lien: ['Lire le cas Balzeo', '/cas-clients/balzeo'], site: ['Ouvrir balzeo.com', 'https://balzeo.com'] },
      ],
      essai: { h3: 'Et vos factures ?', p: "Aucun de nos projets publiés ne porte encore sur des factures. Commençons par essayer sur les vôtres : dix heures de cadrage, un premier résultat testé sur vos documents, et la suite chiffrée par écrit.", prix: '999 € HT, facultatif, déduit du projet signé sous 30 jours.' },
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      dit: "45 minutes en visio d'abord. Vous saurez, par écrit, si vos factures s'y prêtent.",
      suite: '[Voir tous les cas clients](/cas-clients)' },

    { id: 'offres', fond: 'jaune', 
      h2: 'Choisissez la corvée dont vous ne voulez plus',
      intro: 'Automatisation, agents IA, applications, formation ou sites web : les cinq métiers démarrent au même prix, 2 000 € HT.' },

    { id: 'trajet', fond: 'les cinq métiers', ancres: ['trajet-1', 'trajet-2', 'trajet-3', 'trajet-4', 'trajet-5'],
      arrets: [
        { corvee: 'Recopier un devis en facture', nom: 'Automatisation', h3: 'Un devis accepté crée sa facture',
          p: "Vos logiciels se transmettent les données, sans nouvelle saisie. Nous les relions avec [n8n](/services/automatisation-n8n) ou Make, deux outils faits pour cela, et vous gardez les enchaînements, documentés.",
          liens: [["Agence d'automatisation IA", '/services/systemes-operationnels-ia'], ['Automatisation Make', '/services/automatisation-make']] },
        { corvee: 'Répondre aux mêmes messages', nom: 'Agents IA', h3: 'La réponse est prête, reste à la valider',
          p: "L'agent s'appuie sur l'IA générative, Claude ou OpenAI : il lit vos messages, trie les demandes et rédige la réponse. Rien ne part sans votre accord. Vous seul payez et signez.",
          preuve: "Chez [Brow.X](/cas-clients/brow-x-professionnel), une boutique en ligne, l'agent de service après-vente est en test, en conditions réelles. Simon le corrige encore.",
          liens: [['Agents IA', '/services/agents-ia'], ['Support client', '/services/agent-support-client']] },
        { corvee: 'Rafistoler un tableur', nom: 'Applications métier', h3: 'Un outil fait pour une tâche de votre équipe',
          p: "Votre tableur est devenu un logiciel, et vous n'osez plus y toucher. Nous développons des applications IA sur mesure, avec vos étapes et vos mots, branchées à vos données.",
          prix: 'De 3 à 5 écrans avec un premier agent : 4 000 € HT, à titre indicatif.',
          liens: [['Applications internes', '/services/applications-internes'], ['Tableaux de bord', '/services/donnees-reporting']] },
        { corvee: 'Chercher seul comment faire', nom: 'Conseil et formation', h3: 'Vos équipes reprennent la main',
          p: "Nous cherchons où l'IA vous est utile avant de lancer un projet. Puis vos équipes apprennent n8n, Make ou Claude sur leurs propres tâches, avec Akigora, organisme certifié Qualiopi (la\u00a0certification qualité des formations).",
          prix: 'Dix heures : 2 000 € HT, vingt heures : 4 000 € HT, pour huit personnes au plus.',
          preuve: `À distance, ou sur site dans [${L(VILLES)} villes en France](/implantations).`,
          liens: [['Conseil IA', '/services/consultant-ia-claude'], ['Formations IA', '/formations']] },
        { corvee: 'Appeler pour changer le site', nom: 'Sites web', h3: 'Rapides et reliés à votre CRM',
          p: 'Un site que votre équipe modifie en parlant à un assistant IA, ou Shopify pour vendre. En option, chaque demande arrive dans votre CRM, le logiciel de suivi client.',
          prix: 'Site vitrine : 2 000 € HT. Boutique en ligne : 5 000 € HT.',
          preuve: "Chez Createca, un centre d'art-thérapie, l'équipe demande en français, un agent modifie le site, attend l'accord, puis publie.",
          liens: [['Création de site internet', '/services/site-web-ia'], ['Intégration CRM', '/services/crm-scoring-routing']] },
      ] },

    { id: 'methode', fond: 'papier, table bleue', 
      h2: 'Vous gardez le résultat de chacune des quatre étapes',
      etapes: [
        { h3: "Audit : repérer ce qui mérite d'être automatisé", p: 'En visio, tâche par tâche : où part le temps, quelles données se ressaisissent. **Vous gardez une cartographie écrite** : vos tâches triées, et par laquelle commencer.', boutons: [["Réserver l'audit gratuit", 'AUDIT']], dit: '45 minutes en visio, sans questionnaire à remplir avant.' },
        { h3: 'Premier système : la mise en production', p: 'Le plus simple qui fait le travail, branché à vos outils et testé sur vos données. **Vous gardez ce système, en service.**' },
        { h3: 'Mesure : relever le gain', p: "La même tâche, avant et après, coût de l'IA compris : c'est votre retour sur investissement. **Vous gardez le relevé.**" },
        { h3: 'Transfert : vous remettre le code', p: "Une personne de chez vous apprend à le faire évoluer. **Vous gardez le code, les enchaînements et la documentation.** Le détail est dans [la méthode, étape par étape](/agence/methode)." },
      ] },

    { id: 'simon', fond: 'pâle', 
      h2: 'Simon Beros conçoit, branche et suit chaque projet IA',
      p: "Waimia, c'est lui, depuis 2024. S'il faut un autre savoir-faire, il fait appel à un partenaire, qui prend aussi le relais en son absence. Voici [le parcours de Simon Beros](/equipe/simon-beros).",
      legende: '**Simon Beros**, ingénieur en systèmes IA',
      garanties: [
        ['Vous signez un prix écrit', 'Le prix de départ est publié ici. Le prix exact et le délai sont dans votre devis.'],
        ['Vous savez vous en servir', "Une personne de chez vous est formée. Vous pouvez reprendre le code, le modifier et le confier à quelqu'un d'autre."],
        ['Vous pouvez vérifier', "Des sites à ouvrir, trois agents livrés. Vous voulez l'avis d'un client ? Demandez-le à Simon : il lui pose la question, puis vous met en relation."],
      ],
      label: ['Activateur France Num', 'Voir la fiche officielle', 'https://www.francenum.gouv.fr/activateurs/beros-simon'],
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      dit: '45 minutes avec lui, en visio, puis un compte rendu écrit.' },

    { id: 'gare', fond: 'nuit', 
      h2: 'Par où commencer votre projet IA',
      intro: `Choisissez votre rôle : voici les ${CHOIX.every((l) => l.length === 3) ? 'trois ' : ''}pages à lire en premier.`,
      roles: ROLES, choix: CHOIX,
      lignes: LIGNES.map(([u, titre, dit]) => [titre, dit, TYPE[SERVIES.get(u)], u]) },

    { id: 'questions', fond: 'papier', ancres: [],
      h2: "Ce qu'on demande à une agence IA avant un premier appel",
      questions: [
        { q: 'Comment choisir une agence IA ?', r: ['Demandez trois choses avant de signer : des prix publiés, des projets nommés que vous pouvez ouvrir, et la remise du code à la fin. Le reste est dans notre guide pour [choisir une agence IA](/ressources/guides/choisir-agence-ia-pme).'] },
        { q: "Pourquoi pas un logiciel du marché, un indépendant ou quelqu'un en interne ?", r: ["Si votre façon de travailler est courante, un logiciel du marché suffit : achetez-le. Avec un indépendant, comme avec nous, demandez par écrit la documentation, les accès et le nom d'un remplaçant. En interne, une formation peut suffire à quelqu'un qui a le temps."] },
        { q: "Pour qui c'est fait, et pour qui ce n'est pas fait ?", r: ["Pour les TPE et PME françaises, jusqu'à 250 personnes, dont les outils ne se parlent pas. Un grand groupe déjà entouré de prestataires n'a pas besoin de nous. Dans le doute, demandez à l'audit : la réponse peut être non."] },
        { q: 'Faut-il remplacer nos outils actuels ?', r: ["Non. Nous relions ceux que vous avez, vos tableurs et votre ERP compris (le logiciel qui réunit ventes, stocks et compta). Simon a déjà branché HubSpot, Pipedrive, Odoo, PayFit et Graneet. Vos équipes gardent leurs écrans."] },
        { q: 'Avec quelles IA travaillez-vous ?', r: ["Avec Claude, l'IA d'Anthropic, ou avec les modèles d'OpenAI et de Mistral, selon la tâche et l'endroit où vos données doivent rester. Nous pouvons [brancher Claude à vos outils](/services/integration-claude) ou [former votre équipe à Claude](/formations/claude). Pour vous faire un avis avant, essayez [Claude gratuitement](/ressources/guides/claude-gratuit)."] },
        { q: 'À quel nom sont les comptes ?', r: ["Au nôtre par défaut : le forfait mensuel s'en occupe, dès 79 € HT pour un site, dès 99 € HT pour un système. Vous préférez des comptes à votre nom ? Nous les gérons au même prix, dès 79 € par mois, et nous en restons responsables. Le code, vous pouvez le reprendre quand vous voulez."] },
        { q: "Comment traitez-vous le RGPD et l'AI Act ?", r: ["Dès la conception. Chaque agent n'ouvre que ce que vous autorisez et note ce qu'il fait. Le niveau de risque au sens de l'AI Act, la loi européenne sur l'IA, est regardé avant de construire. Tout est écrit sur [la page conformité](/conformite-ia)."] },
      ] },

    { id: 'cloture', fond: 'nuit', 
      h2: 'Quarante-cinq minutes pour savoir quoi automatiser',
      p: "C'est gratuit et sans engagement. Vous montrez comment le travail circule aujourd'hui. Si rien ne vaut le coup, Simon vous le dit aussi.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      dit: 'Vous choisissez un créneau, vous recevez le lien de la visio. 45 minutes avec Simon Beros, puis sa réponse par écrit.',
      fin: ['18 h 30', 'À table.'] },
  ],
};
