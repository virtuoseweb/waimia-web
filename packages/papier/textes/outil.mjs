export default {
  page: { modele: 'outil', route: '/ressources/outils/charte-ia-entreprise', requete: 'charte ia entreprise', title: "Charte IA d'entreprise : modèle gratuit pour PME (PDF, Word)" },


  sections: [
    { id: 'heros', fond: 'jour, conseil', slug: 'charte-ia-piscine',
      fil: [['Accueil', '/'], ['Outils', '/ressources/outils'], ['Charte IA entreprise']],
      h1: "Charte IA d'entreprise : un modèle à adapter pour PME",
      lede: "Votre équipe utilise déjà ChatGPT, avec ou sans votre accord. Tant que rien n'est écrit, chacun décide seul de ce qu'il y colle.",
      reponse: "Une charte IA d'entreprise est la règle écrite qui dit quels outils d'intelligence artificielle utiliser, avec quelles données, et qui relit avant l'envoi. Ce modèle gratuit, en neuf articles, vaut pour ChatGPT, Claude, Gemini ou l'IA de vos logiciels. Vous lisez ici des extraits à votre nom ; le texte entier arrive par e-mail, en Word et en PDF.",
      boutons: [['Recevoir ma charte', '#pdf'], ['15 min avec Simon', 'APPEL']],
      mention: 'Appel gratuit de 15 minutes, pour trancher sur les outils à autoriser.',
      signature: { nom: 'Simon Beros, ingénieur en systèmes IA', maj: 'Mis à jour le 24 décembre 2026' },
      sommaire: [['À votre nom', '#remplir'], ['Les 9 articles', '#articles'], ['Données interdites', '#interdits'], ['Obligation', '#loi'], ['Questions', '#questions']],
      reperes: [['Texte entier', 'Word et PDF, par e-mail'], ['À votre nom', 'Cinq champs à remplir'], ['À lire ici', "L'article 3, en entier"]] },

    { id: 'remplir', fond: 'papier', 
      h2: 'Cinq champs, et la charte est à votre nom',
      p: ["Ce que vous tapez prend la place des crochets, dans tout le texte. Rien ne quitte votre navigateur tant que vous ne demandez pas la charte."],
      champs: [
        { t: "Nom de l'entreprise", vide: "[Nom de l'entreprise]" },
        { t: 'Référent IA (nom ou fonction)', vide: '[Nom ou fonction du référent IA]', aide: "La personne à qui l'équipe pose ses questions." },
        { t: "Outils d'IA autorisés", vide: '[Liste des outils autorisés]', aide: 'Avec leur formule, ChatGPT Business ou Claude Team par exemple.' },
        { t: 'Adresse pour signaler un incident', vide: '[adresse e-mail de signalement]' },
        { t: "Date d'entrée en vigueur", vide: "[date d'entrée en vigueur]", aide: 'Une fois la charte relue par votre conseil.' }],
      charte: { t: "Charte d'utilisation de l'intelligence artificielle", preambule: "[Nom de l'entreprise] autorise et encourage l'usage d'outils d'intelligence artificielle quand ils font gagner du temps sans exposer l'entreprise, ses clients ou ses salariés. Cette charte fixe les règles communes. Elle s'applique à toute personne qui travaille pour [Nom de l'entreprise] : salariés, alternants, stagiaires, prestataires. Elle entre en vigueur le [date d'entrée en vigueur].",
        extraits: [
          ['Article 2', 'Seuls les outils suivants sont autorisés pour un usage professionnel : [Liste des outils autorisés].'],
          ['Article 8', "[Nom ou fonction du référent IA] est le référent IA de [Nom de l'entreprise] : il tient la liste des outils autorisés, répond aux questions d'usage et reçoit les signalements."],
          ['Article 9', "Toute saisie par erreur d'une donnée interdite, toute réponse d'IA ayant conduit à une erreur envoyée à l'extérieur, tout comportement anormal d'une automatisation est signalé sans délai à [adresse e-mail de signalement]."]],
        suite: 'Extraits. Le texte entier des neuf articles arrive par e-mail.' },
      etats: {
        vide: "Rien n'est rempli pour l'instant. Vous pouvez aussi recevoir la charte ainsi, avec ses crochets.",
        enCours: "Les crochets qui restent attendent encore une réponse.",
        complet: "Plus un seul crochet : c'est votre charte. Il reste à la faire relire." },
      bouton: ['Recevoir ma charte', '#pdf'],
      apres: ["Cette charte règle l'usage au quotidien. Données personnelles et règlement européen sur l'IA : [conformité AI Act et RGPD](/conformite-ia)."] },

    { id: 'articles', fond: 'papier', 
      h2: "Que doit contenir une charte IA d'entreprise ?",
      p: ["Ce qui est permis, ce qui est interdit, qui relit et qui prévenir. Voici les neuf articles, résumés."],
      articles: [
        ["Champ d'application", "Tous les outils d'IA, y compris sur un téléphone personnel."],
        ['Outils autorisés', "Votre liste, avec les comptes de l'entreprise. Un nouvel outil a sa réponse sous cinq jours ouvrés."],
        ["Données qui ne passent jamais par un outil d'IA", 'Cinq familles, à lire juste après.'],
        ["Ce qui sort d'une IA est un brouillon", "La personne qui l'envoie le relit en entier et en reste l'auteur."],
        ['Agents et automatisations', "Un responsable nommé, et une validation humaine avant tout envoi à un client. À compléter par [les 12 points RGPD des agents IA](/ressources/guides/rgpd-agents-ia-checklist)."],
        ['Transparence', 'Un client qui parle à un assistant automatisé le sait dès le début.'],
        ['Propriété intellectuelle', "Ni marque, ni œuvre protégée à reproduire. Le code généré est relu."],
        ['Formation et référent', "Une formation au départ, un rappel par an ([formation IA en entreprise](/formations/ia-entreprise))."],
        ['Incidents et révision', 'Où signaler une erreur, et quand relire la charte.']] },

    { id: 'interdits', fond: 'papier', 
      h2: 'Quelles données ne jamais saisir dans une IA ?',
      p: ["Cinq familles. Voici l'article 3, tel que vos équipes le liront."],
      extrait: { intro: "Quel que soit l'outil, y compris autorisé, les informations suivantes ne sont ni saisies, ni collées, ni téléversées :", l: [
        "Les données de santé, les données bancaires, les numéros de sécurité sociale, les pièces d'identité.",
        'Les données personnelles de salariés ou de candidats : dossiers RH, évaluations, bulletins de paie, CV nominatifs.',
        "Les mots de passe, clés d'API, jetons d'accès et tout secret technique.",
        'Les contrats, offres commerciales et documents couverts par un accord de confidentialité avec un client ou un fournisseur, sauf accord écrit de ce dernier.',
        "Les informations financières non publiées de l'entreprise."] },
      apres: ["Ajoutez les vôtres : vos plans, vos formules, votre fichier clients. Pour le reste, l'équipe remplace les noms par des rôles avant de coller."] },

    { id: 'pourqui', fond: 'pâle', 
      h2: 'Dix personnes ou deux cents : est-ce le même modèle ?',
      p: ["Le modèle reste le même. Le référent change et, dès 50 salariés, le comité social et économique (CSE) donne d'abord son avis."],
      cas: [
        { h3: 'Dans une TPE', p: "Le référent, c'est souvent vous. Une réunion suffit pour présenter la charte, en commençant par les données interdites." },
        { h3: 'Dans une PME à plusieurs services', p: "Je vous conseille un référent hors de la direction. Il reçoit les signalements et tient la liste des outils." },
        { h3: "Quand elle ne suffit pas", p: "Elle ne remplace ni un avis juridique, ni l'analyse de vos traitements de données. Faites-la relire par votre conseil." }] },

    { id: 'pdf', fond: 'nuit', 
      h2: 'Recevez votre charte, en Word et en PDF',
      p: ["Le texte entier, en deux fichiers. Le Word porte vos réponses : c'est la version à signer, une fois relue. Le PDF, vierge, sert à en discuter : sous chaque article, une note dit quoi décider."],
      couverture: 'Charte IA pour PME',
      champs: ['E-mail professionnel'],
      bouton: 'Recevoir ma charte',
      mention: 'Neuf articles, cinq pages au format A4.',
      relance: "Simon vous écrit une fois, trois jours plus tard, sauf refus ici ou dans l'e-mail. Aucune liste sans votre accord.",
      refus: "Je préfère que Simon ne m'écrive pas trois jours plus tard." },

    { id: 'loi', fond: 'papier', 
      h2: 'Une charte IA est-elle obligatoire ?',
      p: ["Non, le règlement européen sur l'IA n'en parle pas. Il veut que vos équipes comprennent l'IA qu'elles utilisent, ne serait-ce que pour traduire avec ChatGPT. Une charte datée garde la trace de vos consignes."],
      lignes: [
        ['Exigé', "Prendre des mesures pour développer la maîtrise de l'IA par votre personnel (article 4 du règlement), depuis le 2 février 2025."],
        ['Contrôlé', 'Par les autorités nationales, depuis le 2 août 2026.'],
        ['Non exigé', 'Un certificat, un niveau garanti pour chacun, un référent, une instance dédiée.']],
      note: "Lus le 24 décembre 2026 : le [règlement (UE) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) et les [questions et réponses de la Commission](https://digital-strategy.ec.europa.eu/fr/faqs/ai-literacy-questions-answers).",
      apres: ["Les autres dates : [AI Act et PME, vos obligations](/blog/ai-act-pme-utilisatrice-ia)."] },

    { id: 'suites', fond: 'rue, jour', 
      h2: "Après la charte : conformité, formation, calendrier de l'AI Act",
      portes: [
        { href: '/conformite-ia', slug: 'conformite-ia-v3-balisage', metier: 'conseil', type: 'Conformité', titre: 'Conformité AI Act et RGPD pour PME', raison: 'Votre IA répond à des clients ou lit leurs données.' },
        { href: '/formations/ia-entreprise', slug: 'forward-deployed-engineer-passerelle', metier: 'conseil', type: 'Formation', titre: 'Formation IA en entreprise', raison: "L'article 8 promet une formation à ceux qui s'en servent." },
        { href: '/blog/ai-act-pme-utilisatrice-ia', slug: 'ai-act-pme-utilisatrice-conductrice', metier: 'auto', type: 'Article', titre: 'AI Act et PME : vos obligations', raison: 'Vous voulez savoir ce qui vous concerne, et quand.' }] },

    { id: 'questions', fond: 'papier', 
      h2: 'Une question avant de la faire signer ?',
      questions: [
        { q: 'Existe-t-il un exemple de charte IA pour une TPE ?', r: ["Celui-ci convient à une TPE. Sans automatisation, gardez quand même l'article 5 : il servira dès votre premier agent."] },
        { q: 'La même charte vaut-elle pour ChatGPT, Claude et Gemini ?', r: ["Oui, car elle ne cite aucun produit. Votre liste, à l'article 2, nomme les outils et leur formule."] },
        { q: 'Un salarié peut-il utiliser son compte ChatGPT personnel ?', r: ["Pas pour le travail, selon l'article 2. Ce compte est à lui, et vous ne pourrez pas le fermer le jour où il part ([quoi demander avant](/blog/comptes-ia-personnels-depart-salarie))."] },
        { q: 'Et si un salarié refuse de signer ?', r: ["Sa signature prouve seulement qu'il l'a lue. Annexée au règlement intérieur dans les formes, avis du CSE compris, la charte s'impose à tous les salariés ([Service-Public](https://entreprendre.service-public.gouv.fr/vosdroits/F1905), lu le 24 décembre 2026). Votre conseil vérifie ces formes."] },
        { q: 'Faut-il consulter le CSE ?', r: ["À partir de 50 salariés, oui, avant d'ouvrir un outil d'IA générative à tout ou partie du personnel. Le 2 septembre 2025, le tribunal judiciaire de Paris a [suspendu le déploiement d'une plateforme d'IA](https://cf-files.open.lefebvre-dalloz.fr/f95c09666-3b5d-46bc-800f-c47ef858ff77/f95c09666-3b5d-46bc-800f-c47ef858ff77.pdf) déjà utilisée par près de 800 salariés, faute de consultation. Voir aussi [consultation du CSE et IA](/blog/consultation-cse-ia)."] },
        { q: "Que faire si quelqu'un a déjà collé une donnée interdite ?", r: ["Le signaler sans délai à l'adresse inscrite dans la charte. L'article 9 écarte toute sanction pour un signalement de bonne foi. Des données personnelles, et un risque pour quelqu'un ? Vous avez 72 heures au plus pour prévenir la CNIL ([sa règle](https://www.cnil.fr/fr/violations-de-donnees-personnelles-les-regles-suivre), lue le 24 décembre 2026)."] }] },

    { id: 'cloture', fond: 'jour, conseil', 
      h2: "Datez-la, faites-la relire, puis lisez-la avec l'équipe",
      p: ["Une charte rangée dans un dossier n'arrête personne."],
      boutons: [['Recevoir ma charte', '#pdf'], ['15 min avec Simon', 'APPEL']],
      mention: "Appel gratuit de 15 minutes, votre liste d'outils sous les yeux." },
  ],
};
