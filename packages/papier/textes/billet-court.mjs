// textes/billet-court.mjs : /blog/claude-duet-ou-claude-cowork. Importé tel quel par gen/scenes/billet-importe.mjs depuis l'article servi, mis à jour le 2026-12-23.
// Faits, ressource et dates repris à la main le 25/12/2026, d'après la page servie : un nouvel import les effacerait.
// Ce que le modèle remplit seul : affiche, teinte, nom de l'arrêt, titre court, durée, date, sommaire, ressource du milieu, affiches et raisons du quai, correspondances, clôture.
// Décidé à la main, trois champs : requete ; heros.bande, la phrase qui dit ce que montre l'affiche ; reponse.bref, quatre repères tirés des phrases de l'article (la page servie n'en donne aucun). Tout le reste est mot pour mot celui de la page servie.
export default {
  page: { modele: 'billet', route: '/blog/claude-duet-ou-claude-cowork', requete: 'claude duet ou cowork', title: 'Claude Duet ou Cowork : différences et choix en PME', ressource: 'guide-achat-claude-pme', theme: 'claude', publie: '2026-10-24', maj: '2026-12-24', affiche: 'choisir-agence-ia-drapeaux' },
  faits: [
    ["Premier système dès 2 000 € HT sur devis, mise en service et formation du référent comprises ; cadrage de 10 heures à 999 € HT facultatif ; 99 € HT de l'heure = évolutions après la livraison", "décision du 23/12/2026"],],
  sections: [
    { id: 'heros', h1: 'Claude Duet ou Cowork : lequel choisir ?',
      lede: "Pour une PME française, je choisis Cowork : c'est la seule des trois voies disponible en France sans développeur.",
      bande: 'Entre ces trois outils, une question suffit : qui décide que le travail commence ?' },
    { id: 'reponse', h2: "Cowork pour la tâche que vous décrivez, Duet pour le suivi que vous n'avez pas le temps de faire",
      reponse: "Pour une PME française, prenez Cowork : vous lancez la tâche, et c'est la seule des trois voies disponible en France sans développeur. Claude Duet, où l'agent prend l'initiative, n'est pas encore ouvert dans l'Espace économique européen. Managed Agents, déclenché par votre application, suppose un développeur.",
      bref: [
        "**Cowork** : vous lancez la tâche. Praticable aujourd'hui en France, sur macOS comme sur Windows.",
        "**Duet** : l'agent prend l'initiative. Pas encore ouvert dans l'Espace économique européen.",
        "**Managed Agents** : votre application le déclenche, par API. Il suppose un développeur.",
        "Mon ordre : Cowork d'abord, un agent d'équipe ensuite, Duet en dernier."],
      corps: [
        { p: "Managed Agents ne se justifie que pour un agent qui doit tourner seul pour l'entreprise, avec un développeur pour le maintenir. Les autres fonctions sont détaillées dans notre guide [Claude IA](/ressources/guides/claude-ia)." },
        { p: "Ces trois outils ne se distinguent pas par ce qu'ils savent faire, mais par qui déclenche le travail : vous avec Cowork, aujourd'hui fondu dans Claude ; l'agent lui-même avec Claude Duet, lancé le 21 octobre 2026 ; votre application avec Claude Managed Agents, par API." },
        { p: 'Le cadre général est dans notre [guide pour déployer Claude en PME](/ressources/guides/claude-pme), et les fonctions de Duet dans le [guide Claude Duet](/ressources/guides/claude-duet).' }] },
    { id: 'trois-produits', h2: 'Trois outils en une phrase chacun',
      corps: [
        { p: "Cowork, c'était l'agent de [Claude Desktop](/ressources/guides/claude-desktop) qui travaille dans vos fichiers et vos outils. Depuis le 16 septembre 2026, il se fond dans la conversation sur Pro et Max : vous formulez une demande et Claude choisit de répondre ou de prendre la tâche. Sur Team, la fusion s'est activée d'office le 1er décembre, sauf refus du propriétaire ; sur Enterprise, elle dépend d'un réglage de l'organisation." },
        { p: "Duet est une application séparée, sortie de l'aperçu de recherche le 10 décembre 2026, présentée dans [notre guide de Claude Duet](/ressources/guides/claude-duet)." },
        { p: "Managed Agents est un service d'API, en bêta publique depuis le 8 avril 2026. Anthropic y héberge la boucle d'agent, c'est-à-dire le programme qui enchaîne les étapes et appelle les outils, et un bac à sable, un environnement isolé où l'agent lit, écrit et exécute du code. Un événement de votre système ou un calendrier le déclenche." }] },
    { id: 'tableau', h2: 'Duet, Cowork, Managed Agents : le tableau',
      corps: [
        { table: { tetes: ['Sujet', 'Cowork dans Claude', 'Claude Duet', 'Managed Agents'], lignes: [
              [
                'Qui déclenche le travail',
                'Vous, par une demande ou une tâche planifiée (/schedule)',
                'Duet lui-même, en surveillant vos applications, et vous',
                'Votre application, par API, ou un calendrier'],
              [
                'Où il travaille',
                'Dossiers de confiance de Claude Desktop, outils connectés ; le cloud pour les tâches planifiées',
                'Sa propre machine virtuelle avec navigateur, appareils éteints possible',
                'Bac à sable hébergé par Anthropic, ou chez vous'],
              [
                "Accord avant d'agir",
                "Auto d'origine sur Pro, Max, Ultra et Team, Manual sur Enterprise ; en Team et Enterprise, l'administrateur contrôle l'approbation automatique",
                "Conçu pour demander avant une action importante (message sensible, paiement, suppression) ; certaines étapes autorisées d'avance si vous le voulez ; certaines actions interdites même avec accord",
                'Outils exécutés sans confirmation par défaut ; politiques de permission à régler'],
              [
                'Qui y a accès',
                'Toutes les offres payantes ; fusion ouverte sur Pro, Max et Ultra, faite d\'office sur Team le 1er décembre 2026, selon un réglage sur Enterprise',
                "Pro, Max, Ultra et Team, sans liste d'attente, dans plus de 150 pays, sauf Espace économique européen, Royaume-Uni et Suisse ; Enterprise en bêta privée sur demande",
                "Toute entreprise avec une clé d'API et un développeur"],
              [
                'Prix',
                'Inclus dans les offres payantes',
                "Inclus dans Pro, Max, Ultra et Team, mêmes limites d'usage que Claude",
                'Jetons du modèle, plus 0,08 $ par heure de session active'],
              [
                'Administration',
                "Réglages d'organisation en Team et Enterprise",
                "Sur Team, le propriétaire l'active ou le coupe et règle son accès aux conversations et projets Claude ; sur Pro, Max et Ultra, un compte individuel",
                'Par API, côté développeur'],
              [
                'Données',
                'Applications Claude : stockage aux États-Unis par défaut ; historique local hors politique de rétention',
                "Historique et mémoire conservés jusqu'à suppression ; rien sur la localisation ni sur un accord de traitement",
                "Stockage « us » seulement, sessions conservées jusqu'à suppression, pas de rétention zéro"],
              [
                'Maturité',
                'Disponibilité générale depuis le 9 avril 2026',
                "Sorti de l'aperçu de recherche le 10 décembre 2026 (lancé le 21 octobre 2026)",
                'Bêta publique depuis le 8 avril 2026']] } },
        { p: 'Les prix des abonnements sont comparés dans [Claude Max ou Team pour une petite équipe](/ressources/guides/claude-fonctionnalites-pme#max-ou-team).' }] },
    { id: 'initiative', h2: 'La vraie différence : qui décide que le travail commence',
      corps: [
        { p: 'Je range ces outils selon la réponse à une seule question : qui a décidé que ce travail devait commencer ? Avec Cowork, vous. Même planifiée chaque lundi, la tâche existe parce que vous avez écrit la consigne et choisi la cadence, et sans consigne, rien ne bouge.' },
        { p: "Avec Managed Agents, c'est votre système d'information : un formulaire reçu, un fichier déposé, une heure fixe, et un développeur a écrit, testé et versionné la logique." },
        { p: "Avec Duet, l'agent juge seul qu'un sujet vous concerne. Il repère la facture qui échoue avant vous, et c'est tout son intérêt. Mais Anthropic reconnaît qu'il peut mal interpréter une conversation ou mal juger l'urgence." },
        { p: "Entre un agent dont je connais le déclencheur et un agent dont il faudrait auditer le jugement, je prends le premier, et c'est pourquoi Duet passe en dernier pour une équipe." },
        { p: "Deux autres critères tranchent vite. L'administration d'abord : un administrateur Team ou Enterprise règle Cowork ; Duet reste l'assistant d'une personne, même si le propriétaire d'un compte Team peut l'activer ou le couper ; Managed Agents se pilote dans le code." },
        { p: "Les données ensuite : chez Anthropic, aucune des trois voies ne stocke en Europe, et pour Duet, ni l'annonce ni la page de sécurité ne mentionnent la localisation. Managed Agents existe aussi [sur Amazon Bedrock](/ressources/guides/claude-managed-agents), en aperçu, avec un stockage dans la région européenne choisie." },
        { p: "Duet et Managed Agents partagent une brique : selon Anthropic, Duet reprend la conception des identifiants de Managed Agents, ce qui l'empêche de voir directement vos mots de passe et vos jetons. Les deux produits ont cela en commun, pas leur usage." }] },
    { id: 'quand-cowork', h2: 'Cowork, le choix par défaut',
      corps: [
        { p: "Prenez-le dès que vous savez décrire le résultat : le rapport du lundi bâti sur trois exports, la première lecture d'un lot de contrats, une réunion résumée en actions. Il convient aussi à une équipe Team ou Enterprise qui veut des réglages partagés, un administrateur et des droits par dossier." },
        { p: 'Garder la main sur le déclenchement est déjà une protection : rien ne part sans demande.' },
        { p: "Il est praticable aujourd'hui en France, sur macOS comme sur Windows (voir [notre guide de Claude Cowork](/ressources/guides/claude-cowork)). Passez en mode Manual, et gardez-le jusqu'à ce que l'équipe ait vu plusieurs tâches se dérouler sans accroc." }] },
    { id: 'quand-duet', h2: "Duet, le jour où l'accès s'ouvre",
      corps: [
        { p: "Il répond à un problème précis : non pas une tâche, mais trop de sujets à suivre entre la boîte de réception, l'agenda, les relances et les alertes de paiement. Vous l'adoptez en connaissance de cause, comme l'assistant d'une personne et non d'une équipe, dans un produit dont le périmètre bougera." },
        { p: "Mon protocole : un compte de test, une ou deux applications en lecture seule, et un journal tenu à la main de ce que l'agent propose, fait et rate. Et aucun processus d'entreprise bâti dessus tant qu'il n'est pas ouvert en France." }] },
    { id: 'quand-managed-agents', h2: 'Managed Agents, quand le développeur est déjà là',
      corps: [
        { p: "Il convient aux tâches longues, récurrentes ou qui exécutent du code (convertir des documents, remplir un tableur, extraire des tableaux de PDF), et à celles qui servent l'entreprise plutôt qu'une personne. Il suppose un développeur qui accepte de maintenir une intégration en bêta, de régler le réseau du bac à sable et d'exiger une confirmation sur les outils sensibles." },
        { p: "Les quatre façons de construire un agent autour de Claude, celle-ci comprise, sont comparées dans [Agent IA Claude : quatre façons d'en construire un](/blog/creer-agent-ia-claude)." }] },
    { id: 'combiner', h2: 'Peut-on les combiner ?',
      corps: [
        { p: "Oui, et c'est le plus sage. Un skill est une consigne métier réutilisable : votre ton, vos conditions de vente, votre procédure de relance." },
        { p: "Ceux que vous écrivez aujourd'hui pour Claude (voir le guide [skills Claude](/ressources/guides/claude-skills)) serviront à Duet, qui reprend la mémoire, les skills et les applications connectées de votre compte, et Managed Agents les reçoit par API, avec ses serveurs MCP." },
        { p: "Mon ordre : Cowork d'abord, sur une ou deux tâches, avec des skills écrits puis relus. Si une tâche doit ensuite tourner sans personne derrière l'écran, un agent d'équipe sur Managed Agents ou sur un moteur ouvert, un choix discuté dans [agents IA toujours actifs : propriétaire ou open source](/blog/agents-ia-toujours-actifs-pme)." },
        { p: "Duet en dernier, pour le dirigeant qui veut un assistant personnel, une fois l'accès et le cadre de données connus ; le concurrent d'OpenAI est comparé dans [Claude Duet et ChatGPT dots](/ressources/comparatifs/claude-duet-vs-chatgpt-dots)." }] },
    { id: 'prochaine-etape', h2: 'Quelle voie pour vos tâches',
      corps: [
        { p: "Pour installer Claude et ses tâches dans votre équipe, avec les réglages d'administration, le service [Claude en entreprise](/services/integration-claude) s'en charge. Pour un agent d'équipe qui tourne seul, avec validation humaine et journal, nos [agents IA pour entreprise](/services/agents-ia) commencent à 2 000 € HT, sur devis." },
        { p: "Pour trancher entre les trois voies sur vos propres tâches, l'[audit IA gratuit](/audit-ia-pme) dure 45 minutes en visio, et vous recevez sous trois jours ouvrés une cartographie écrite et un ou deux chantiers classés. Avant d'acheter des abonnements, lisez [Claude pour une TPE](/ressources/guides/claude-pme)." }] },
    { id: 'sources', sources: [
        [
          'Anthropic, « Work has a new rhythm with Claude Duet » (10 décembre 2026), lu le 22 décembre 2026',
          'https://claude.com/resources/articles/claude-duet-waitlist-lifted'],
        ['Anthropic, « Claude Duet » (article de lancement), lu le 22 décembre 2026', 'https://claude.com/fr/resources/articles/claude-duet'],
        [
          'Anthropic, aide « Get started with Claude Duet » (accès, administration sur Team, accords), lue le 22 décembre 2026',
          'https://support.claude.com/en/articles/17631495-get-started-with-claude-duet'],
        [
          'Anthropic, « Cowork is now Claude » (16 septembre 2026), relu le 5 octobre 2026 pour notre guide Claude Cowork',
          'https://claude.com/blog/cowork-is-now-claude'],
        [
          "Centre d'aide Claude, « Claude Cowork and chat are one Claude », lu le 5 octobre 2026",
          'https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude'],
        [
          "Centre d'aide Claude, Cowork sur les offres Team et Enterprise, lu le 5 octobre 2026",
          'https://support.claude.com/en/articles/13455879-use-claude-cowork-on-team-and-enterprise-plans'],
        ["Anthropic, Claude Managed Agents : vue d'ensemble, lue le 15 octobre 2026", 'https://platform.claude.com/docs/en/managed-agents/overview'],
        [
          "Anthropic, tarification de l'API Claude, section Claude Managed Agents, lue le 15 octobre 2026",
          'https://platform.claude.com/docs/en/about-claude/pricing'],
        [
          'Anthropic, Managed Agents : politiques de permission, lues le 15 octobre 2026',
          'https://platform.claude.com/docs/en/managed-agents/permission-policies'],
        ['Anthropic, résidence des données, lue le 15 octobre 2026', 'https://platform.claude.com/docs/en/manage-claude/data-residency']] },
    { id: 'suites', affiches: [{ href: '/blog/creer-agent-ia-claude' }, { href: '/ressources/guides/claude-cowork' }, { href: '/blog/agents-ia-toujours-actifs-pme' }] },
    { id: 'questions', questions: [
        { q: 'Quelle différence entre Claude Duet et Claude Cowork ?', r: [
            "Cowork, aujourd'hui fondu dans Claude, exécute la tâche que vous lui donnez, dans vos fichiers et vos outils, y compris selon un calendrier. Duet prend l'initiative : il surveille vos applications, vous écrit quand c'est utile et travaille sur sa propre machine virtuelle.",
            "Duet est une application séparée, ouverte sans liste d'attente aux abonnés Pro, Max, Ultra et Team dans plus de 150 pays, mais pas encore dans l'Espace économique européen, au Royaume-Uni ni en Suisse, donc pas en France."] },
        { q: 'Claude Duet remplace-t-il Cowork ?', r: [
            "Non. Cowork a fusionné dans Claude le 16 septembre 2026 et reste disponible dans toutes les offres payantes. Duet, lancé le 21 octobre 2026 et sorti de l'aperçu de recherche le 10 décembre 2026, est un produit distinct, avec son application. Rien dans l'annonce d'Anthropic n'indique la fin des tâches de Claude au profit de Duet."] },
        { q: 'Quelle différence entre Claude Duet et Claude Managed Agents ?', r: [
            "Duet est une application pour une personne, prête à l'emploi, incluse dans Pro, Max, Ultra et Team. Managed Agents est un service d'API en bêta, que votre développeur intègre à un processus d'entreprise et qui se paie aux jetons plus 0,08 $ par heure de session active. Duet s'appuie sur la gestion des identifiants de Managed Agents, selon Anthropic."] },
        { q: "Lequel choisir pour une PME française aujourd'hui ?", r: [
            "Cowork dans Claude pour les tâches de bureau que vous savez décrire : c'est la seule des trois voies disponible en France sans développement. Managed Agents quand une tâche doit tourner seule pour l'entreprise et qu'un développeur la maintient.",
            "Duet se prépare : sorti de l'aperçu le 10 décembre 2026, il n'est pas encore ouvert dans l'Espace économique européen : depuis la France, vous pouvez seulement rejoindre la liste d'attente, et Anthropic ne donne pas de date."] },
        { q: 'Mes skills et connecteurs Claude fonctionneront-ils dans Duet ?', r: [
            "Selon Anthropic, Duet reprend la mémoire, les skills et les applications connectées de votre compte Claude : les consignes métier que vous écrivez aujourd'hui pour Claude serviront donc à Duet. Managed Agents, lui, reçoit ses skills et ses serveurs MCP par API, dans la définition de l'agent."] },
        { q: 'Lequel protège le mieux contre une action non voulue ?', r: [
            "Aucun ne dispense d'une règle interne. Duet est conçu pour attendre votre accord avant une action importante, comme envoyer un message sensible, payer ou supprimer ; vous pouvez autoriser certaines étapes d'avance, et une tâche planifiée ne demande pas toujours. Cowork démarre en mode Auto, sauf sur Enterprise : passez en Manual pour qu'il demande avant chaque action. Managed Agents exécute ses outils sans confirmation par défaut : il faut régler les permissions.",
            "Dans les trois cas, je recommande une validation humaine sur tout ce qui engage l'entreprise."] }] },
  ],
};
