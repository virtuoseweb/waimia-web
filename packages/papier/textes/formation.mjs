export default {
  page: { modele: 'formation', route: '/formations/claude', requete: 'formation claude', title: 'Formation Claude en entreprise : 10 h ou 20 h, en équipe' },


  sections: [
    { id: 'heros', fond: 'conseil, jour', 
      h1: 'Formation Claude et agents IA',
      lede: "Une licence que personne n'a apprise finit en correcteur d'e-mails.",
      reponse: "La formation Claude de Waimia apprend à une équipe à confier ses tâches à l'assistant d'intelligence artificielle d'Anthropic, sur ses propres dossiers. Elle compte trois niveaux. **Une session de huit personnes au plus dure 10 heures (2 000 € HT) ou 20 heures (4 000 € HT).** Elle passe par Akigora, organisme certifié Qualiopi.",
      boutons: [['Recevoir un programme sur mes tâches et un devis', '/contact?offer=formation-claude&intent=formation'], ['Voir les trois niveaux', '#niveaux']],
      qui: "**Appel direct avec Simon, sans commercial.** Vous décrivez une tâche, vous en parlez 45 minutes en visio, sans frais. Le programme et son prix suivent par écrit.",
      reperes: [['Pour qui', 'Équipes métier, référents, développeurs', '#niveaux'], ['Sur quoi', 'Vos tâches et vos documents', '#tache'], ['Où', 'À distance, ou chez vous si le devis le prévoit', '#deroule'], ['Et le gratuit', "Ce que valent les cours d'Anthropic", '#academy']] },

    { id: 'consigne', fond: 'papier', 
      h2: 'Une bonne consigne tient en trois champs : contexte, exemple, format attendu',
      champs: [
        ['Contexte', "Qui vous êtes, ce que vous voulez faire, avec quels documents."],
        ['Exemple', "Un travail déjà fait, dont vous étiez content."],
        ['Format attendu', "Un tableau à quatre colonnes, une lettre d'une page."],
      ],
      p: "Au niveau 1, chacun remplit ces trois champs sur une de ses tâches, puis corrige le résultat en deux ou trois échanges. Pour un autre outil que Claude, regardez [nos neuf formations IA](/formations)." },

    { id: 'niveaux', ancres: ['niveau-1', 'niveau-2', 'niveau-3'], fond: 'clair', 
      h2: 'Trois niveaux : demander, déléguer, construire',
      invitation: 'Où en est votre équipe ?',
      choix: [
        { t: "Les licences sont payées et servent à peine", niveau: 'Niveau 1, en 10 heures', p: "Chacun repart avec un projet réglé sur son travail, et l'équipe avec ses premières consignes communes." },
        { t: "Plusieurs s'en servent chaque semaine, chacun à sa manière", niveau: 'Niveau 2, en 10 heures', p: "Les meilleures consignes deviennent des skills, des modes d'emploi que Claude reprend à l'identique pour toute l'équipe." },
        { t: 'Des débutants et des habitués, mélangés', niveau: 'Niveaux 1 et 2 à la suite, en 20 heures', p: "Tout le monde apprend à demander avant de brancher Claude à vos outils." },
        { t: 'Nous avons des développeurs', niveau: 'Niveau 3, en 20 heures', p: "Un prototype sur un cas de l'entreprise, testé. En 10 heures, c'est une initiation. Pour partir de l'agent, voyez [la formation agents IA](/formations/agents-ia)." },
        { t: "L'outil n'est pas encore choisi", niveau: "D'abord l'outil, ensuite la formation", p: "L'audit gratuit sert à choisir. ChatGPT est déjà ouvert chez vous ? Prenez [la formation ChatGPT](/formations/chatgpt). Pour toute l'entreprise, direction comprise : la [formation IA en entreprise](/formations/ia-entreprise)." },
      ],
      table: { legende: 'Les trois niveaux, côte à côte', tetes: ['Niveau, durée et prix HT', 'Pour qui', "L'équipe saura", 'Elle garde'], lignes: [
        ['1. Demander : 10 heures, 2 000 €', 'Équipes métier, même débutantes', 'Écrire une consigne, repérer une réponse inventée', 'Des consignes, un projet par personne, une fiche de règles'],
        ['2. Déléguer : 10 heures, 2 000 €', 'Habitués de Claude, référents', 'Brancher Claude à vos outils, lui confier une tâche entière', "Un projet d'équipe, un mode d'emploi (skill) par participant"],
        ['3. Construire : 20 heures, 4 000 €', 'Développeurs, avec Git et un terminal', 'Cadrer un agent, le coder, le tester', 'Un prototype, ses cas de test, ce qui manque avant la mise en service'],
      ] },
      programme: [
        { h3: 'Programme du niveau 1', l: ["Ce que Claude fait bien, et ce qu'il invente", 'Écrire une consigne, puis la corriger', 'Ranger son travail en projets', 'Tirer une note ou un tableau de ses fichiers', 'Chercher sur le web et lire les sources', 'Les données à ne pas partager'] },
        { h3: 'Programme du niveau 2', l: ["Les connecteurs, entre Claude et vos logiciels : qui les active", "Un skill par personne : le mode d'emploi d'une tâche réelle", 'Les plugins, des lots de skills et de connecteurs : lesquels garder', 'Une tâche complète : dossiers autorisés, validations, planification', 'Les consignes partagées, et qui les tient', "Les règles d'usage, base de votre charte IA"] },
        { h3: 'Programme du niveau 3', l: ['Cadrer un agent avant de coder', "Parcours plateforme : appeler Claude depuis votre logiciel (API), lui ouvrir vos outils (protocole MCP)", 'Parcours Claude Code : votre dépôt, les permissions, la relecture', 'Tester sur des cas réels', 'Ce qui manque encore avant la mise en service'] },
      ],
      suite: 'Le détail est dans notre guide : [objectifs et programme de chaque niveau](/ressources/guides/claude-ia).' },

    { id: 'tache', fond: 'conseil, nuit', 
      h2: 'La même tâche, trois fois : une consigne, un skill, un prototype',
      annonce: "Exemple d'une menuiserie : comparer trois devis de quincaillerie.",
      fiches: [
        { niveau: 'Niveau 1', h3: 'Une consigne', champs: [['Contexte', "« Je suis acheteuse dans une menuiserie. Voici trois devis pour les mêmes charnières. »"], ['Exemple', '« Ma dernière comparaison, faite à la main. »'], ['Format attendu', "« Un tableau, une ligne par article. Si un devis ne dit rien, laisse la case vide. »"]], p: "L'acheteuse relit le tableau, les trois devis sous les yeux, et garde la consigne." },
        { niveau: 'Niveau 2', h3: 'Un skill', p: "La consigne est écrite une fois pour tout le service. Claude lit les devis dans le dossier partagé, et chacun obtient les mêmes colonnes. L'acheteuse, elle, choisit et passe la commande." },
        { niveau: 'Niveau 3', h3: 'Un prototype', p: "Un développeur branche la comparaison au logiciel d'achat. Il l'essaie sur d'anciens devis déjà comparés à la main, puis écrit ce qui manque avant de s'en servir tous les jours." },
      ],
      boutons: [['Recevoir un programme sur mes tâches et un devis', '/contact?offer=formation-claude&intent=formation']],
      mention: '10 ou 20 heures, avec une tâche à vous à la place des devis de quincaillerie. Trois phrases suffisent.' },

    { id: 'preuves', fond: 'conseil, jour', 
      h2: 'Votre formateur installe Claude chez des clients',
      citation: { t: "Je forme sur ce que j'utilise en mission.", signe: 'Simon Beros, ingénieur en systèmes IA', lien: ['Son parcours', '/equipe/simon-beros'] },
      cas: [
        { nom: 'Createca', p: "Cinq skills tiennent le site à jour. L'équipe écrit ce qu'elle veut en français, Claude prépare, elle confirme.", lien: ['Createca et ses cinq skills', '/cas-clients/createca'] },
        { nom: 'Amploi', p: "Un agent Claude suit les consignes de l'équipe, écrit la page et la publie. Une heure d'échange, au lieu de douze heures de publication (notre estimation, décembre 2026).", lien: ['Amploi et ses skills de contenu', '/cas-clients/amploi'] },
      ],
      precision: "Voilà des skills en service, comme ceux que vous écrirez au niveau 2. Une équipe formée par nous ? Celle de [Balzeo](/cas-clients/balzeo), qui tient seule sa boutique en ligne. Simon a aussi animé deux sessions de groupe, de vingt personnes chacune, et il forme en tête-à-tête ou à deux quand il livre un projet. Sur Claude, aucun avis de stagiaire n'est encore publié : jugez Simon pendant l'audit gratuit, sur une de vos tâches." },

    { id: 'academy', fond: 'clair', 
      h2: "Les cours gratuits d'Anthropic ne parlent pas de vos dossiers",
      p: "Claude Academy, ou Anthropic Academy selon les pages, est une bonne école. Son cours Claude 101 tient en 9 leçons et 1 h 30 : le texte existe en français, les vidéos restent en anglais (page lue le 25 décembre 2026). Si chacun chez vous apprend volontiers seul, commencez par là.",
      table: { legende: 'Payer, ou non', tetes: ['Votre cas', 'Notre conseil', 'Ce qui manquera'], lignes: [
        ["Chacun apprend volontiers seul", '[Claude Academy](https://academy.claude.com/)', "Vos méthodes, vos données, vos règles d'usage"],
        ['Une personne à former tout de suite', 'Une session inter-entreprises, que nous ne proposons pas', "Vos documents, car les cas viennent d'ailleurs"],
        ['Une équipe, sur ses propres tâches', '**Une session réservée à votre équipe (intra-entreprise)**', "Une date au catalogue, puisqu'elle se fixe avec vous"],
        ["Deux ou trois personnes déjà à l'aise", 'Pas de formation : [la checklist des 90 jours](/ressources/outils/checklist-90-jours-claude)', "Quelqu'un pour corriger les mauvaises habitudes"],
      ] } },

    { id: 'deroule', fond: 'papier', 
      h2: 'Avant le devis, nous vous disons si une formation est utile',
      etapes: [
        { t: "L'audit gratuit, 45 minutes", p: "Nous repérons les tâches à confier à Claude, et le niveau de départ. Sans outil choisi, nous commençons par ce choix. Voici [comment se passe l'audit](/audit-ia-pme)." },
        { t: 'Le programme et le devis', p: "Le niveau, vos tâches, les séances et leurs dates, choisies avec vous : tout est écrit avant de signer." },
        { t: 'La réponse sur le financement', p: "Nous regardons la prise en charge avec vous et Akigora. Attendez la réponse de votre opérateur de compétences (OPCO) pour signer." },
        { t: 'Les séances', p: "Huit personnes au plus, entre collègues, sur vos documents. Dix heures font un jour et demi environ ; vingt heures, trois jours." },
        { t: 'La suite, sans nous', p: "Consignes, skills et règles restent écrits. Un référent de chez vous les fait vivre, et relève les progrès à 30 et 90 jours avec [le plan de montée en compétence](/ressources/outils/plan-montee-en-competence-ia-equipe)." },
      ],
      suivi: { h3: "Aucun suivi n'est compris après la session", p: "C'est pour cela que tout s'écrit, et qu'un référent est formé. S'il vous faut un suivi, demandez-le avant le devis." } },

    { id: 'prix', fond: 'clair', 
      h2: 'Formation Claude : 2 000 € HT les 10 heures, 4 000 € HT les 20 heures',
      base: "C'est le prix de la session entière, pour trois personnes comme pour huit, le maximum. Vous êtes douze ? Comptez deux sessions.",
      formats: [
        { h3: '10 heures', prix: '2 000 € HT', p: 'Un niveau, ou une initiation au niveau 3.' },
        { h3: '20 heures', prix: '4 000 € HT', p: 'Les niveaux 1 et 2 enchaînés, ou le niveau 3 avec son prototype.' },
      ],
      prerequis: { h3: 'Ce que vous préparez', l: [
        ['Niveau 1', 'Un compte Claude Team ou Enterprise par participant. Rien de technique.'],
        ['Niveau 2', "Une pratique régulière, et le droit d'activer des connecteurs."],
        ['Niveau 3', 'Git et un terminal. Selon le parcours, un accès à Claude Code, ou un compte Claude Platform avec Python ou TypeScript.'],
      ] },
      financement: "Akigora est certifié Qualiopi, ce que les financeurs exigent. La décision reste à votre OPCO. Notre guide explique comment [financer une formation IA](/ressources/guides/financement-formation-ia-opco).",
      boutons: [['Recevoir un programme sur mes tâches et un devis', '/contact?offer=formation-claude&intent=formation']],
      mention: "Simon répond sous 24 heures ouvrées. Nos autres prix sont dans [les tarifs](/tarifs)." },

    { id: 'questions', fond: 'papier', 
      h2: 'Abonnement, données, code : six réponses avant de vous lancer',
      questions: [
        { q: 'Faut-il un abonnement payant à Claude ?', r: ["Oui. En Europe, les conditions de Free, Pro et Max [excluent l'usage professionnel](/ressources/guides/claude-gratuit) : une entreprise prend Team ou Enterprise. Vos [licences](/services/licences-claude-team-enterprise) ne sont pas réglées ? Commençons par là. Claude Code, au niveau 3, n'est pas compris dans l'offre gratuite."] },
        { q: 'Quelles données utiliser pendant la formation ?', r: ["De vrais documents, sans rien de sensible ou rendus anonymes. Par défaut, ni santé, ni paie, ni clients nommés. Le reste se décide avec vous avant la première séance."] },
        { q: 'La formation couvre-t-elle Claude Cowork ?', r: ["Oui, au niveau 2. Cowork, réuni à Claude en septembre 2026, lui confie une tâche entière dans les dossiers que vous autorisez. Nous travaillons sur l'écran que vos équipes ont le jour de la séance."] },
        { q: 'Aurons-nous un agent IA en service à la fin ?', r: ["Non, et c'est voulu. Au niveau 3, vous gardez un prototype. Le mettre en service demande des tests et un suivi : c'est un projet, celui de [l'intégration de Claude en entreprise](/services/integration-claude)."] },
        { q: 'Et si personne ne sait coder ?', r: ["Les niveaux 1 et 2 se font sans une ligne de code. Pour mener un projet logiciel avec l'IA sans être développeur, [la formation Claude Code](/formations/claude-code) a un parcours ouvert à tous."] },
        { q: 'Claude change souvent : la formation reste-t-elle à jour ?', r: ["Nous revoyons le programme avant chaque session. Les écrans bougent. Savoir demander, vérifier et refuser une réponse sert avec toutes les versions."] },
      ] },

    { id: 'cloture', fond: 'conseil, nuit', 
      h2: 'Le programme se monte sur vos tâches',
      texte: "Citez une tâche que votre équipe refait chaque semaine, et combien de personnes la font.",
      boutons: [['Recevoir un programme sur mes tâches et un devis', '/contact?offer=formation-claude&intent=formation']],
      mention: "Simon répond sous 24 heures ouvrées et vous propose [l'audit gratuit de 45 minutes](/audit-ia-pme). Le programme écrit et son prix suivent.",
      maj: 'Mise à jour le 24 décembre 2026 par Simon Beros.' },
  ],
};
