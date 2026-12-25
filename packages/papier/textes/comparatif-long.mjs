// textes/comparatif-long.mjs : /ressources/comparatifs/claude-duet-vs-chatgpt-dots. Importé tel quel par gen/scenes/guide-importe.mjs depuis la page servie, mise à jour le 2026-12-23. Mot pour mot : aucune phrase n'a été écrite.
// Faits, ressource et dates repris à la main le 25/12/2026, d'après la page servie : un nouvel import les effacerait.
// Ce que le modèle remplit seul : affiche et sa place, teinte, corps du titre, durée, date, onglets, ressource du milieu, affiches et raisons de la suite, pages voisines.
// À DÉCIDER · questions : 8 (5 à 7)
// À DÉCIDER · titre de 73 signes : « Claude Duet vs ChatGPT dots : 15 critères, avec la source de chaque ligne »
// À DÉCIDER · titre de 74 signes : « Contrôle et approbations : un cadre à assouplir contre des règles à écrire »
// À DÉCIDER · titre de 64 signes : « Connecteurs et écosystème : des chiffres qui ne se comparent pas »
// À DÉCIDER · titre de 63 signes : « Sécurité et injection de prompt : ce que chaque éditeur déclare »
// À DÉCIDER · titre de 63 signes : « Limites d'usage et coût réel : le quota compte plus que le prix »
// À DÉCIDER · titre de 65 signes : « Travail d'équipe : deux produits pensés d'abord pour une personne »
// À DÉCIDER · titre de 95 signes : « Avant de laisser un agent agir en votre nom, écrivez ses limites : recevez la grille de cadrage »
export default {
  page: { modele: 'comparatif', route: '/ressources/comparatifs/claude-duet-vs-chatgpt-dots', title: 'Claude Duet vs ChatGPT dots : comparatif pour une PME', ressource: 'grille-cadrage-agent-ia', theme: 'agents', publie: '2026-10-24', maj: '2026-12-24', affiche: 'claude-duet-metronomes' },
  faits: [
    ["Premier système dès 2 000 € HT sur devis, mise en service et formation du référent comprises ; cadrage de 10 heures à 999 € HT facultatif ; 99 € HT de l'heure = évolutions après la livraison", "réponses de Simon du 23/12/2026"],],
  sections: [
    { id: 'heros',
      h1: 'Claude Duet vs ChatGPT dots : lequel pour une PME ?',
      lede: "En France, ChatGPT dots (OpenAI) est ouvert depuis le 2 décembre 2026, avec un abonnement Plus, Pro ou Business ; Claude Duet (Anthropic) ne l'est pas encore. Ce sont deux agents IA toujours actifs : chacun travaille sur sa propre machine dans le cloud, avec son navigateur. Reste la vraie question : ce qu'il peut faire sans vous." },
    { id: 'reponse', h2: 'Claude Duet ou ChatGPT dots : lequel choisir pour une PME ?',
      reponse: "**Claude Duet vs ChatGPT dots.** Depuis le 2 décembre 2026, les dots sont ouverts en France, pas Duet ; je ne bâtirais pourtant aucun processus critique dessus pour l'instant. Il vous faut un abonnement ChatGPT Plus (ouverture par étapes) ou Pro, dès 18 ans, ou un siège Business si votre espace de travail est éligible.",
      corps: [
        { p: "Claude Duet est sorti de l'aperçu de recherche le 10 décembre 2026 dans plus de 150 pays, mais pas dans l'Espace économique européen : depuis la France, vous pouvez seulement rejoindre la liste d'attente." },
        { p: "Le critère décisif est l'accès réel sur votre compte, puis le contrôle des actions faites en votre nom : Duet convient à une personne seule qui veut un cadre prudent sans écrire de règles, dots à une équipe qui veut régler l'autonomie action par action." }],
      bref: ["Accès, prix et règles d'approbation", 'Source de chaque ligne', 'Recommandations PME'] },
    { id: 'claude-duet-vs-chatgpt-dots', h2: 'Claude Duet vs ChatGPT dots : 15 critères, avec la source de chaque ligne',
      corps: [
        { table: { tetes: ['Critère', 'Claude Duet', 'ChatGPT dots', 'Source et niveau de preuve'], lignes: [
              ['Éditeur', 'Anthropic', 'OpenAI', 'Éditeurs'],
              ['Lancement', '21 octobre 2026, en aperçu de recherche', '29 septembre 2026, annonce « Introducing dots »', 'Duet [P] ; dots : OpenAI (annonce)'],
              [
                'État du produit',
                "Sorti de l'aperçu de recherche le 10 décembre 2026 ; plus de liste d'attente dans les pays ouverts",
                "Ouvert aux abonnés Pro et Business, par étapes sur Plus ; actif par défaut sur Enterprise, Edu et Healthcare depuis le 18 novembre 2026, sauf refus de l'espace",
                'Duet [P] ; dots : OpenAI (aide, documentation)'],
              [
                'Accès et région',
                "Pas encore ouvert en France. Pro, Max, Ultra et Team dans plus de 150 pays, sauf l'Espace économique européen, le Royaume-Uni et la Suisse, qui n'ont que la liste d'attente ; c'est le pays de facturation qui compte",
                "Ouvert en France depuis le 2 décembre 2026 : Plus (par étapes) et Pro, dès 18 ans ; Business Standard et Premium si l'espace de travail est éligible",
                'Duet [P] ; dots : OpenAI (aide)'],
              [
                'Prix',
                'Inclus dans Pro, Max, Ultra et Team, sans supplément',
                'Dot inclus dans Plus, Pro et Business ; siège Business Standard à 21 € par mois en annuel, 26 € au mois ; siège Premium à 105 € et 130 €',
                'Duet [P] ; dots : OpenAI (aide, page de prix)'],
              [
                'Modèle',
                'Claude Opus par défaut ; modèle au choix dans les réglages depuis le 21 décembre 2026',
                'Famille GPT-6, dont GPT-6 Astra et GPT-6.1 Terra',
                'Duet [P] ; dots : OpenAI (FAQ)'],
              [
                "Ordinateur et navigateur de l'agent",
                'Machine virtuelle avec son navigateur, active téléphone et ordinateur éteints',
                'Machine cloud et navigateur propres à chaque dot ; votre ordinateur en option, connecté, en ligne et application ChatGPT ouverte',
                'Duet [P] ; dots : OpenAI (aide)'],
              [
                'Connecteurs annoncés',
                'Plus de 15 000 connecteurs et plug-ins, dont Gmail, Slack, QuickBooks, HubSpot, Shopify',
                "Plus de 10 000 plugins, choisis par l'utilisateur",
                'Chiffres annoncés par chaque éditeur, non comparables entre eux'],
              [
                "Canaux d'usage",
                "Applications iOS, Android et Mac, et web ; un fil principal et des canaux par sujet, à l'écrit ou à la voix",
                'ChatGPT sur le web, ordinateur et mobile ; appel vocal, Slack, Microsoft Teams, e-mail',
                'Duet [P] ; dots : OpenAI (aide, page produit)'],
              [
                "Règles d'approbation",
                "Accord demandé avant les actions importantes (message sensible, paiement, suppression), sauf étapes autorisées d'avance ; une tâche planifiée ne demande pas toujours ; certaines actions interdites même avec accord",
                'Règles intégrées et règles personnalisées à quatre valeurs (agir sans demander, agir quand vous le dites, demander avant, passer la main) ; pas de valeur « bloquer »',
                'Duet [P] ; dots : OpenAI (annonce, documentation)'],
              [
                "Visibilité de l'ordinateur",
                'Navigateur visible, reprenable à tout moment',
                'Ordinateur consultable et reprenable',
                'Duet [P] ; dots : OpenAI (aide)'],
              [
                "Limites d'usage",
                'Celles du forfait ; les grosses tâches consomment davantage',
                "Pro et Business Premium : conversations hors limites, allocation pour le travail approfondi ; Plus et Business Standard : limites d'usage ; tâches Codex et ChatGPT Work décomptées partout ; usage étendu pour une durée limitée",
                'Duet [P] ; dots : OpenAI (documentation, page de prix)'],
              [
                "Offres d'équipe",
                'Claude Team, dans les pays ouverts : pas en France ; Enterprise en bêta privée, sur demande',
                "Business Standard et Premium, un dot par membre ; Enterprise, Edu et Healthcare : accès par défaut depuis le 18 novembre 2026, sauf refus de l'espace",
                'Duet [P] ; dots : OpenAI (aide, documentation)'],
              [
                'Sécurité déclarée',
                "Conçu pour ne pas voir vos identifiants, contrôle automatique des actions importantes, défenses contre l'injection, red team, test d'intrusion externe, bug bounty",
                'Protections intégrées non contournables, recherche proactive en lecture seule, revue automatique des actions sensibles, entraînement à résister aux instructions cachées, surveillance de sécurité',
                'Duet [P] ; dots : OpenAI (FAQ, page sécurité)'],
              [
                'Limites déclarées',
                "Peut mal interpréter ou mal juger l'urgence ; moins bon sur les tâches personnelles ; application séparée",
                "Plusieurs dots et équipes de dots annoncés pour plus tard ; pauses « prévention d'abus » rapportées par des utilisateurs",
                'Duet [P] ; dots : OpenAI (aide, forum)']] } }] },
    { id: 'deux-agents-toujours-actifs-et', h2: "Deux agents toujours actifs, et ce qu'ils ont en commun",
      corps: [
        { p: "Un agent « toujours actif », ou proactif, est un agent IA qui garde un objectif entre deux conversations, surveille vos applications et vient vers vous quand une décision est nécessaire. C'est la promesse commune de [Claude Duet](/ressources/guides/claude-duet) et de [ChatGPT dots](/ressources/guides/chatgpt-dots). La définition complète est dans le guide [agent IA : définition, coût et limites](/ressources/guides/agent-ia-definition)." },
        { p: "Le tableau donne la source de chaque ligne. Pour Duet, [P] (source primaire) désigne les pages d'Anthropic : l'[annonce du 10 décembre 2026](https://claude.com/resources/articles/claude-duet-waitlist-lifted), l'[article de présentation](https://claude.com/fr/resources/articles/claude-duet), l'article sur la sécurité et le [centre d'aide](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet). Pour dots, ce sont les pages d'OpenAI : annonces du 29 septembre et du 2 décembre 2026, centre d'aide, documentation, page de prix." },
        { p: "Ce qui vient de la presse (le prix des dots supplémentaires) ou des utilisateurs (les pauses « prévention d'abus ») est signalé comme tel. Quand deux sources se contredisent, je le signale plutôt que de choisir." }] },
    { id: 'acces-et-prix-la-question', h2: 'Accès et prix : la question qui tranche avant les fonctions',
      corps: [
        { p: "Claude Duet n'est pas encore ouvert en France." },
        { p: "Anthropic l'a lancé le 21 octobre 2026 en aperçu de recherche (research preview, une version d'essai encore en évolution), puis l'en a sorti [le 10 décembre 2026](https://claude.com/resources/articles/claude-duet-waitlist-lifted) : depuis, les abonnés Pro, Max, Ultra et Team y ont accès sans liste d'attente dans plus de 150 pays, sauf l'Espace économique européen, le Royaume-Uni et la Suisse." },
        { p: "C'est le pays de facturation de l'abonnement qui compte, d'après [l'aide d'Anthropic](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet). Depuis la France, vous pouvez seulement rejoindre la liste d'attente ; Anthropic dit travailler à l'ouverture de ces pays, sans donner de date." },
        { p: "Là où il est ouvert, Duet est une application pour iOS, Android et Mac, aussi accessible sur le web, incluse dans ces abonnements avec les mêmes limites d'usage que le reste de Claude. Sur Enterprise, il faut demander l'accès à une bêta privée." },
        { p: "ChatGPT dots, lui, est ouvert en France depuis le 2 décembre 2026. OpenAI l'avait annoncé le 29 septembre 2026 ([« Introducing dots »](https://openai.com/index/introducing-dots/)), d'abord hors d'Europe, avant de [l'étendre à l'Espace économique européen, à la Suisse et au Royaume-Uni](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/). D'après son [centre d'aide](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot), il faut un abonnement Plus ou Pro, dès 18 ans, ou un siège ChatGPT Business, Standard ou Premium." },
        { p: "Sur Plus, l'ouverture se fait par étapes : votre compte peut ne pas l'avoir encore. Sur Business, elle dépend de l'éligibilité de l'espace de travail ; paramètres, chiffrement et exigences de résidence des données peuvent jouer." },
        { p: "Sur Enterprise, Edu et Healthcare, les membres ont accès aux dots par défaut depuis le 18 novembre 2026, sauf si l'espace s'y oppose ; sur Enterprise, l'usage est gratuit jusqu'au 13 janvier 2027 et la facturation commence le 14, selon [l'aide d'OpenAI](https://help.openai.com/en/articles/20001641-pricing-and-billing-for-dots-in-chatgpt-enterprise)." },
        { p: 'Un premier dot est inclus sans surcoût dans Plus, Pro et Business ; plusieurs dots viendront plus tard, en options payantes selon TechCrunch.' },
        { p: "Côté prix, la page « Meet dots » d'OpenAI nomme les paliers Pro concernés : Pro 100, Pro 200 et Pro 500. Pour une entreprise, la [page de prix de ChatGPT Business](https://openai.com/business/pricing/) affiche en France le siège Standard à 21 € par mois en annuel et 26 € au mois, le siège Premium à 105 € et 130 €." },
        { p: "Les deux types de sièges se mélangent dans un même espace de travail, et un seul siège payant suffit pour l'ouvrir, d'après [l'aide d'OpenAI](https://help.openai.com/en/articles/8792828-chatgpt-business-overview). Une page de sa [documentation](https://learn.chatgpt.com/docs/pricing) indique pourtant encore « 2+ users », deux utilisateurs au moins : vérifiez-le au moment de souscrire." },
        { p: "Exemple de calcul : à ces prix, une équipe de deux personnes en annuel paierait 2 × 21 × 12 = 504 € par an sur Business Standard, ou 2 × 105 × 12 = 2 520 € sur Business Premium. Duet, lui, ne s'achète pas à part : il vit dans l'abonnement Claude de chaque personne." },
        { p: "Relisez les pages tarifs officielles avant tout budget, et vérifiez si la TVA s'ajoute." },
        { p: "Pour une PME française, la porte est donc dots, sur ChatGPT Business : un siège Standard suffit pour essayer. Encore faut-il que votre espace de travail soit éligible : demandez-le à OpenAI par écrit avant d'acheter plusieurs sièges. Pour Duet, Anthropic ne donne aucune date pour l'Europe." },
        { p: "Je déconseille de contourner la restriction en faisant travailler un agent sur la messagerie ou la comptabilité de l'entreprise depuis un compte personnel ouvert ailleurs : avant même la technique, cela pose une question de contrat, de données personnelles et de responsabilité." },
        { p: 'Les repères RGPD propres aux agents sont dans la [checklist RGPD des agents IA](/ressources/guides/rgpd-agents-ia-checklist), et ceux de Claude dans [Claude et le RGPD en PME](/ressources/guides/claude-rgpd-pme).' }] },
    { id: 'controle-et-approbations-un-cadre', h2: 'Contrôle et approbations : un cadre à assouplir contre des règles à écrire',
      corps: [
        { p: "Duet part d'un cadre prudent, que vous assouplissez. Selon [Anthropic](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security), avant une action importante, comme envoyer un message sensible, payer ou supprimer, il est conçu pour montrer l'action prévue, sa destination et son contenu, destinataires compris, puis attendre votre accord." },
        { p: "Vous pouvez autoriser certaines étapes d'avance, et une tâche planifiée ne demande pas toujours ; avant un paiement, en revanche, il est conçu pour vous consulter à chaque fois. Certaines actions restent interdites même approuvées, comme la négociation de titres ou le transfert d'argent entre comptes. Un contrôle automatique distinct du modèle qui travaille vérifie que l'action correspond à votre demande." },
        { p: 'Vous pouvez déconnecter une application à tout moment. Pour les achats, Duet passe par Link, le portefeuille de Stripe, ou par Shop Pay, avec une carte à usage unique, dans quelques pays dont la France ne fait pas partie.' },
        { p: "Dots se règle action par action. D'après l'annonce et l'aide d'OpenAI, des règles intégrées décident quand le dot agit seul et quand il demande, et une revue automatique confronte les actions sensibles à vos instructions et aux permissions des applications." },
        { p: "Vous complétez ce cadre par des règles personnalisées à quatre valeurs : « Take action without asking » (le dot agit sans demander), « Take action when you say so » (il agit quand vous le demandez explicitement), « Ask before taking action » (il demande avant d'agir) et « Hand off to you » (il vous demande de faire l'action)." },
        { p: "Il n'existe pas de valeur « bloquer » : « Hand off to you » s'en rapproche, puisque le dot ne fait pas l'action lui-même." },
        { p: "Ces règles ne peuvent pas contourner les protections intégrées, et les désactiver ne soumet pas toute action à approbation. Certaines tâches sensibles, comme changer un mot de passe, restent à l'utilisateur. La recherche proactive du dot se fait en lecture seule." },
        { p: "L'accès à votre ordinateur local est optionnel ; sur un espace Enterprise, il demande une autorisation distincte de l'administrateur, comme les règles personnalisées." },
        { p: "Le cadre de Duet est simple à expliquer : il demande par défaut, et vous ne formulez que les exceptions. Les règles de dots sont plus fines, mais quelqu'un doit les écrire et les tenir à jour : une règle mal posée (« autoriser l'envoi d'e-mails ») ouvre plus que prévu." },
        { p: "Je préfère les secondes pour une équipe, à condition qu'une personne en réponde ; pour un indépendant seul, le cadre de Duet le protège mieux de lui-même, tant qu'il n'accorde pas trop d'exceptions." },
        { p: "Voir ce que fait l'agent compte autant que pouvoir l'arrêter. Sur ce point, les deux se valent désormais : vous suivez le navigateur de l'agent, vous prenez la main pour une étape, puis vous la rendez, d'après les pages d'aide des deux éditeurs." },
        { p: "Méfiez-vous de la fatigue d'approbation. Un agent qui demande votre accord quarante fois par jour finit par être approuvé sans lecture. Choisissez des tâches où les demandes d'accord sont rares et lisibles, et tenez à côté un journal simple : quelle action, quand, validée par qui." },
        { p: "C'est le principe que nous appliquons sur les [agents IA que nous construisons](/services/agents-ia) : validation humaine sur ce qui engage l'entreprise, journal de chaque action." },
        { note: ['', 'Un agent qui demande votre accord quarante fois par jour finit par être approuvé sans lecture.'] }] },
    { id: 'connecteurs-et-ecosysteme-des-chiffres', h2: 'Connecteurs et écosystème : des chiffres qui ne se comparent pas',
      corps: [
        { p: "Selon Anthropic, Duet s'appuie sur plus de 15 000 connecteurs et plug-ins, dont Gmail, Slack, QuickBooks, Stripe, Gusto, LinkedIn, Docusign, HubSpot, Canva et Shopify. Il reprend la mémoire, les skills (des procédures écrites que Claude réutilise) et les applications déjà connectées de votre compte Claude. Dans certains pays, il ouvre une session avec les identifiants enregistrés dans 1Password." },
        { p: "Côté dots, OpenAI annonce plus de 10 000 plugins, l'utilisateur choisissant ceux auxquels le dot a accès, et une connexion par 1Password sur Plus, Pro et Business (avec un compte personnel hébergé sur 1password.com). On confie aussi des tâches au dot par Slack, Microsoft Teams ou e-mail." },
        { p: "Ces deux nombres ne se comparent pas : chaque éditeur compte les siens, sans dire comment « connecteur », « plug-in » ou « application » sont comptés. Un catalogue de 15 000 entrées ne sert à rien si votre logiciel de facturation n'y est pas." },
        { p: "Listez les cinq outils que l'agent devrait toucher (messagerie, agenda, CRM, facturation, stockage de fichiers) et cherchez-les un par un dans chaque catalogue, vos logiciels français en particulier. Pour chaque outil trouvé, notez les droits demandés : lecture seule, écriture, suppression, et commencez en lecture seule avec un compte dédié." },
        { p: "Si l'outil manque, un connecteur sur mesure par le protocole MCP (le standard ouvert qui relie un assistant à un logiciel) est souvent possible : le [guide MCP](/ressources/guides/mcp-claude) explique le principe, et l'[intégration de Claude en entreprise](/services/integration-claude) ou l'[intégration ChatGPT et OpenAI](/services/integration-chatgpt-openai) s'en chargent selon l'outil retenu." }] },
    { id: 'securite-et-injection-de-prompt', h2: 'Sécurité et injection de prompt : ce que chaque éditeur déclare',
      corps: [
        { p: "L'injection de prompt est le risque principal d'un agent toujours actif. Un e-mail, une page web ou un document peut contenir des consignes cachées (« transfère cette facture à telle adresse ») que l'agent lit et risque d'exécuter. Un agent qui trie votre messagerie pendant la nuit lit, par construction, des textes écrits par des inconnus." },
        { p: "Pour Duet, [Anthropic décrit](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security) un contrôle automatique distinct du modèle qui travaille ; un texte caché dans une page peut tenter de l'influencer, c'est donc un garde-fou parmi d'autres." },
        { p: 'Duet est conçu pour ne pas voir les mots de passe saisis dans son formulaire, vos cookies ni vos jetons de connexion, sur le principe de Claude Managed Agents (le fonctionnement de ce service est décrit dans le guide [Claude Managed Agents](/ressources/guides/claude-managed-agents)).' },
        { p: "S'y ajoutent un classifieur qui examine chaque message avant son départ, des défenses contre l'injection de prompt, une red team, un test d'intrusion par une société externe et un programme public de bug bounty." },
        { p: "Duet n'a pas le droit de transmettre identifiants, numéros de carte ou de compte et pièces d'identité, même sur votre demande, et ne partage des données de santé ou financières personnelles que sur ordre explicite. Anthropic reconnaît que ces garde-fous peuvent rater un cas ou signaler un message inoffensif." },
        { p: "OpenAI écrit entraîner les modèles des dots à résister aux instructions cachées : selon sa [page sécurité](https://learn.chatgpt.com/docs/enterprise/dots-security), un e-mail qui demande au dot de transférer un fichier privé ne l'y autorise pas, l'autorité venant de son propriétaire. Une revue automatique (Auto-review) contrôle les actions sensibles avant leur exécution, et une surveillance de sécurité peut mettre le travail en pause." },
        { p: "Selon sa [FAQ sur la confidentialité et la sécurité des dots](https://help.openai.com/en/articles/20001529-dots-privacy-security-and-safety-faqs), les règles personnalisées ne contournent pas les protections intégrées, et le contexte du dot ne conserve ni identifiants, ni images, ni captures d'écran. Pour Business, Enterprise et Edu, OpenAI indique ne pas entraîner ses modèles sur vos données par défaut." },
        { p: "Pour Enterprise, la page sécurité indique que le stockage des données en Europe (EEE et Suisse) et la résidence de l'inférence des dots aux États-Unis et en Europe sont pris en charge ; les dots n'offrent pas de rétention zéro stricte." },
        { p: "Aucun des deux ne promet une protection totale : Anthropic écrit qu'aucune défense n'est parfaite, OpenAI que ses protections réduisent le risque sans l'éliminer. Mon avis vaut pour les deux : un agent qui lit des contenus extérieurs n'a aucun droit d'action sans validation humaine sur ce qui engage l'entreprise." },
        { p: "Reste à votre charge de connecter seulement les applications utiles à la mission, jamais de compte administrateur, et de déconnecter ce qui ne sert plus. Un agent qui lit les e-mails de vos clients traite des données personnelles : registre, information des personnes et contrat avec l'éditeur restent vos obligations, quel que soit le produit." }] },
    { id: 'limites-d-usage-et-cout', h2: "Limites d'usage et coût réel : le quota compte plus que le prix",
      corps: [
        { p: "Duet partage les limites de votre forfait. Selon Anthropic, il utilise les mêmes limites d'usage que le reste de Claude ; le travail de fond, comme le récapitulatif du matin, compte dans la limite hebdomadaire mais pas dans celle de cinq heures, et les grosses tâches (un modèle financier, une présentation) consomment davantage." },
        { p: 'Un agent qui surveille vos applications toute la journée prend donc sur le quota que vous utilisez aussi pour discuter avec Claude.' },
        { p: "Dots suit des règles qui changent avec l'offre. D'après la [documentation d'OpenAI](https://learn.chatgpt.com/docs/dots), sur Pro et Business Premium, les conversations avec un dot ne comptent pas dans les limites de ChatGPT, et une allocation couvre le travail approfondi ; sur Plus et Business Standard, des limites d'usage s'appliquent." },
        { p: "Dans tous les cas, les tâches qu'il lance ou gère dans Codex ou dans ChatGPT Work comptent dans les limites habituelles de ces produits." },
        { p: "OpenAI annonce aussi un usage étendu « pour une durée limitée », sans date de fin, et prévient que la limite quotidienne de Plus pourra baisser : ce que vous observez pendant l'essai ne dit donc pas ce que vous aurez dans trois mois." },
        { p: "Sur le forum d'OpenAI, des utilisateurs décrivent encore, en décembre 2026, des pauses « prévention d'abus » sans heure de reprise : un retour d'utilisateurs, pas une documentation d'OpenAI." },
        { p: "Le coût réel ajoute à l'abonnement la configuration, la lecture des demandes d'accord et la vérification des résultats. Une tâche qui fait gagner une heure mais demande quarante minutes de relecture rapporte peu. Pendant deux semaines d'essai, comptez trois choses : le nombre de demandes d'accord par jour, le temps de relecture, et la part du quota consommée." },
        { p: "Les postes de coût d'un agent, abonnement ou sur mesure, sont détaillés dans le guide [combien coûte un agent IA en PME](/ressources/guides/cout-projet-ia-pme#cout-agent-ia)." }] },
    { id: 'travail-d-equipe-deux-produits', h2: "Travail d'équipe : deux produits pensés d'abord pour une personne",
      corps: [
        { p: "Duet vise, selon Anthropic, les professionnels et les petits entrepreneurs qui ont trop de sujets à suivre. Il fonctionne comme un fil principal, écrit ou vocal, auquel vous ajoutez des canaux par sujet, avec un bref récapitulatif quotidien tiré de vos applications et des notifications à la fin d'une tâche ou quand une revue est nécessaire." },
        { p: "Dans les pays où il est ouvert, il est inclus dans Claude Team : le propriétaire de l'espace l'active ou le coupe pour toute l'organisation, et l'agent travaille dans le compte Claude de chaque personne. Enterprise n'y accède qu'en bêta privée, sur demande." },
        { p: "Dots a un pied dans l'équipe, sur le papier. ChatGPT Business s'achète par sièges, Standard ou Premium, chaque membre a son propre dot, et on lui confie des tâches par Slack, Microsoft Teams ou e-mail." },
        { p: "Sur Enterprise, Edu et Healthcare, les membres y ont accès par défaut depuis le 18 novembre 2026, sauf refus de l'espace ; un administrateur peut réserver cet accès à certains rôles. En revanche, un seul dot est inclus par personne : plusieurs dots, puis des équipes de dots, sont annoncés pour plus tard." },
        { p: "Un agent personnel branché sur les outils de l'entreprise pose des questions que l'abonnement ne règle pas : qui le paie, qui le coupe au départ d'un salarié, où sont ses journaux. Avant d'en autoriser un, écrivez-le dans votre charte d'usage. Le [modèle gratuit de charte IA](/ressources/outils/charte-ia-entreprise) prévoit les outils autorisés et la validation humaine." }] },
    { id: 'ce-qui-peut-changer-vite', h2: 'Ce qui peut changer vite',
      corps: [
        { table: { tetes: ['Point', 'État actuel', "Ce que vous vérifiez avant d'acheter"], lignes: [
              [
                'Accès à Duet depuis la France',
                "Pas encore ouvert : plus de 150 pays depuis le 10 décembre 2026, sauf l'Espace économique européen, le Royaume-Uni et la Suisse, qui n'ont que la liste d'attente",
                "La page Duet d'Anthropic, puis votre propre compte"],
              [
                'Accès à dots depuis la France',
                "Ouvert depuis le 2 décembre 2026 sur Plus (par étapes), Pro, Business Standard et Premium ; Business sous conditions d'éligibilité",
                "L'éligibilité de votre espace de travail, au moment de souscrire"],
              [
                'Prix',
                'Duet inclus dans Pro, Max, Ultra et Team ; premier dot inclus dans Plus, Pro et Business ; siège Business à 21 € (Standard) ou 105 € (Premium) par mois en annuel',
                'Les pages tarifs officielles, montant en euros et taxes'],
              [
                "Offres d'équipe",
                'Duet : Claude Team dans les pays ouverts, Enterprise en bêta privée ; dots : Business Standard et Premium, et Enterprise, Edu et Healthcare avec accès par défaut depuis le 18 novembre 2026',
                "Les conditions de l'offre et le contrat de traitement des données"],
              [
                "Limites d'usage",
                'Dots : usage étendu pour une durée limitée, sans date de fin ; sur Plus, la limite quotidienne pourra baisser',
                "Le compteur de votre compte après un mois d'usage"],
              [
                'Fonctions annoncées',
                'Duet : enregistrement des mots de passe en bêta, aux États-Unis seulement ; dots : plusieurs dots et équipes de dots plus tard, iMessage et RCS en bêta pour des abonnés Pro aux États-Unis, au Canada et au Mexique',
                'Les notes de version de chaque éditeur']] } },
        { p: "Deux produits lancés à l'automne 2026 : relisez chaque ligne avant d'acheter." }] },
    { id: 'la-troisieme-voie-un-moteur', h2: 'La troisième voie : un moteur ouvert ou un agent sur mesure',
      corps: [
        { p: "Si aucun des deux n'est ouvert sur votre compte, ou si vous voulez décider où tournent les données et ce que l'agent a le droit de faire, deux options existent hors des abonnements." },
        { p: "La première est un moteur ouvert, installé chez vous. Hermes Agent, de Nous Research, et OpenClaw, gouverné par une fondation, sont deux agents open source sous licence MIT. Ils tournent sur votre matériel, se pilotent depuis une messagerie et utilisent le modèle de votre choix. Le logiciel est gratuit ; vous payez le modèle, l'hébergement et l'exploitation." },
        { p: "Chez OpenClaw, le bac à sable (sandbox, un espace isolé de votre système) est désactivé par défaut, et Hermes Agent n'a pas atteint de version 1.0. Les différences entre les deux sont dans le comparatif [Hermes Agent vs OpenClaw](/ressources/comparatifs/hermes-agent-vs-openclaw), et chaque moteur a son guide : [Hermes Agent](/ressources/guides/hermes-agent), [OpenClaw](/ressources/guides/openclaw)." },
        { p: "La seconde est un agent sur mesure, construit pour une mission, et c'est ce que nous faisons : un agent par mission, branché à vos outils par MCP, par API ou par [n8n](/services/automatisation-n8n), sur le modèle adapté à la tâche (Claude par défaut, OpenAI ou Mistral)." },
        { p: "La validation humaine porte sur ce qui engage l'entreprise, et chaque action est journalisée. Vous pouvez reprendre vos agents, vos accès et la documentation quand vous le demandez." },
        { p: "Nous construisons aussi des agents autour d'outils ouverts comme Hermes Agent et OpenClaw : choix du moteur selon le besoin, déploiement durci (bac à sable, droits minimaux, secrets, journal, validation humaine), connexion à vos outils, exploitation et mises à jour. Le détail est sur la page [agents IA open source](/services/agents-ia-open-source)." },
        { p: "Un premier système se chiffre sur devis, dès 2 000 € HT. Un sprint de cadrage de 10 heures, à 999 € HT, le précède quand le périmètre est flou. Cette voie demande plus de mise en place qu'un abonnement : je ne la recommande que pour un processus de l'entreprise, partagé et répété." },
        { p: 'Pour le panorama complet, lisez le billet [agent IA toujours actif : que choisir en PME](/blog/agents-ia-toujours-actifs-pme).' }] },
    { id: 'choisir-selon-votre-situation', h2: 'Choisir selon votre situation',
      corps: [
        { forme: 'cocher', liste: [
            "Vous avez déjà Claude et vous travaillez seul : Duet n'est pas encore ouvert en France. Rejoignez la liste d'attente ; le jour où il s'ouvre sur votre compte, essayez-le d'abord sur votre propre organisation (agenda, récapitulatif du matin), sans connecter la comptabilité.",
            "Votre entreprise travaille déjà dans ChatGPT et veut un agent pour une équipe : dots l'emporte, parce qu'il est ouvert en France et que ses règles se règlent action par action. Commencez par un siège Business Standard, après avoir vérifié chez OpenAI que votre espace de travail est éligible.",
            "Aucun des deux n'est ouvert sur votre compte : ne contournez pas par un compte personnel ouvert ailleurs ; attendez, ou passez par la troisième voie.",
            "L'agent toucherait des paiements, des contrats ou des données clients : payez et signez vous-même, et exigez un accord avant chaque envoi ou suppression. Avec dots, écrivez-le dans les règles (« Ask before taking action » au minimum, « Hand off to you » pour le paiement et la suppression) ; avec Duet, n'autorisez rien d'avance et ne confiez pas ces gestes à une tâche planifiée.",
            'Vous voulez que les données restent sur votre matériel ou chez votre hébergeur : moteur ouvert (Hermes Agent, OpenClaw) durci, ou agent sur mesure.',
            "La tâche suit toujours les mêmes étapes : pas besoin d'agent, une automatisation classique sera plus fiable et moins chère."], signe: 'oui' }] },
    { id: 'trancher-en-deux-semaines-sur', h2: 'Trancher en deux semaines, sur une vraie tâche',
      corps: [
        { p: "Le protocole que je recommande dès qu'un des deux agents s'ouvre sur votre compte." },
        { forme: 'marches', liste: [
            { t: "Vérifier l'accès réel", p: [
                "**Jour 1.** Depuis votre compte, ouvrez la page de chaque offre. Notez la date, l'offre proposée et le pays. Si rien n'est ouvert, la décision est prise pour l'instant."] },
            { t: 'Choisir une tâche et ses interdits', p: ["**Jour 2.** Une tâche récurrente, les applications strictement nécessaires, et la liste écrite des actions que l'agent ne fera jamais seul."] },
            { t: "Préparer un terrain d'essai", p: [
                "**Jours 3 et 4.** Comptes dédiés, boîte de réception de test, données fictives ou non sensibles, droits en lecture seule partout où c'est possible."] },
            { t: 'Faire tourner et compter', p: ["**Semaines 1 et 2.** Demandes d'accord par jour, erreurs repérées, temps de relecture, part du quota consommée. Une personne tient le relevé."] },
            { t: 'Décider par écrit', p: ["**Fin de semaine 2.** Garder, élargir à une deuxième tâche, ou passer à la troisième voie. Mettez la charte d'usage à jour dans tous les cas."] }] }] },
    { id: 'recevoir-claude-duet-vs-chatgpt-dots', h2: 'Avant de laisser un agent agir en votre nom, écrivez ses limites : recevez la grille de cadrage',
      forme: 'ressource',
      source: 'grille-cadrage-agent-ia' },
    { id: 'articles-lies', h2: 'Articles pour aller plus loin',
      corps: [
        { puces: [
            "[Le lancement du 21 octobre 2026 : ce qu'Anthropic a annoncé](/blog/claude-duet-lancement-21-octobre-2026)",
            '[Claude Duet ou Claude Cowork : la différence](/blog/claude-duet-ou-claude-cowork)',
            '[Le guide ChatGPT dots, France et Europe comprises](/ressources/guides/chatgpt-dots)',
            '[Règles personnalisées et approbations : comment cadrer un dot](/blog/chatgpt-dots-regles-personnalisees-approbations)',
            '[Combien coûte un agent toujours actif](/blog/cout-agent-ia-toujours-actif)'] }] },
    { id: 'suites', h2: 'Pour aller plus loin',
      affiches: [
        { href: '/ressources/guides/claude-duet', titre: 'Claude Duet', raison: "Ce que fait l'agent d'Anthropic, ses garde-fous déclarés et ses limites." },
        { href: '/ressources/guides/chatgpt-dots', titre: 'ChatGPT dots', raison: "Les agents toujours actifs d'OpenAI, d'après ses pages d'aide et de documentation." },
        { href: '/services/agents-ia', titre: 'Agents IA pour entreprise', raison: 'Un agent par mission, validation humaine, journal, moteur propriétaire ou ouvert.' }] },
    { id: 'questions', h2: 'Claude Duet vs ChatGPT dots : vos questions',
      questions: [
        { q: 'Claude Duet ou ChatGPT dots : lequel choisir pour une PME ?', r: [
            "Celui qui est réellement ouvert sur votre compte, puis celui dont vous contrôlez le mieux les actions. En France, c'est ChatGPT dots, ouvert depuis le 2 décembre 2026 sur Plus, Pro et Business ; Claude Duet, sorti de l'aperçu de recherche le 10 décembre 2026, n'est pas encore ouvert dans l'Espace économique européen.",
            "Sur les sièges Business, faites confirmer l'éligibilité de votre espace. Si votre besoin est un processus d'entreprise, regardez aussi un agent sur mesure ou un moteur ouvert."] },
        { q: 'Claude Duet est-il disponible en France ?', r: [
            "Non, pas encore. Depuis le 10 décembre 2026, Duet est ouvert aux abonnés Pro, Max, Ultra et Team dans plus de 150 pays, sauf dans l'Espace économique européen, au Royaume-Uni et en Suisse. C'est le pays de facturation de l'abonnement qui compte.",
            "Depuis la France, vous pouvez seulement rejoindre la liste d'attente ; Anthropic dit travailler à l'ouverture de ces pays, sans donner de date."] },
        { q: 'ChatGPT dots est-il disponible en France ?', r: [
            "Oui, depuis le 2 décembre 2026 : OpenAI a ouvert les dots dans l'Espace économique européen, en Suisse et au Royaume-Uni, sur Plus (déploiement progressif) et Pro, dès 18 ans, et sur les sièges Business Standard et Premium. Sur Business, l'accès dépend de l'éligibilité de l'espace de travail : faites-la confirmer par OpenAI avant de souscrire.",
            "Sur Enterprise, Edu et Healthcare, les membres ont accès aux dots par défaut depuis le 18 novembre 2026, sauf refus de l'espace."] },
        { q: 'Combien coûtent Claude Duet et ChatGPT dots ?', r: [
            "Duet est inclus dans Claude Pro, Max, Ultra et Team, sans supplément, selon Anthropic. Un premier dot est inclus sans surcoût dans Plus, Pro et Business, d'après l'aide d'OpenAI.",
            "En France, le siège Business Standard est affiché à 21 € par mois en annuel et 26 € au mois, le siège Premium à 105 € et 130 € ; les paliers Pro concernés sont Pro 100, Pro 200 et Pro 500. Sur Enterprise, les dots sont gratuits jusqu'au 13 janvier 2027 et la facturation commence le 14 janvier 2027. Vérifiez chaque montant à l'achat."] },
        { q: "Lequel demande votre accord avant d'agir ?", r: [
            "Les deux, différemment. Selon Anthropic, Duet est conçu pour attendre votre accord avant une action importante, comme envoyer un message sensible, payer ou supprimer, et refuse certaines actions même approuvées ; vous pouvez autoriser certaines étapes d'avance, et une tâche planifiée ne demande pas toujours.",
            "D'après OpenAI, dots applique des règles intégrées que vous complétez par des règles personnalisées à quatre valeurs : agir sans demander, agir quand vous le dites, demander avant d'agir, vous passer la main. Il n'existe pas de valeur « bloquer », et ces règles ne contournent pas les protections intégrées."] },
        { q: 'Peut-on les utiliser en équipe ?', r: [
            "Dots, oui : sur ChatGPT Business, chaque membre peut créer le sien avec un siège Standard ou Premium, si l'espace est éligible ; sur Enterprise, Edu et Healthcare, les membres y ont accès par défaut depuis le 18 novembre 2026, sauf refus de l'espace.",
            "Duet est inclus dans Claude Team, mais pas en France ni dans le reste de l'Espace économique européen, et Enterprise n'y accède qu'en bêta privée. Plusieurs dots et des équipes de dots sont annoncés pour plus tard."] },
        { q: "Sont-ils protégés contre l'injection de prompt ?", r: [
            "Les deux disent s'en protéger, aucun ne le garantit. L'injection de prompt, ce sont des consignes cachées dans un e-mail ou une page que l'agent risque d'exécuter. Anthropic décrit pour Duet un contrôle automatique distinct du modèle, des défenses dédiées, une red team et un bug bounty.",
            'OpenAI dit entraîner les dots à résister aux instructions cachées, et ajoute une revue automatique des actions sensibles. Gardez une validation humaine sur ce qui engage.'] },
        { q: "Que faire si aucun des deux n'est accessible ?", r: [
            "Ne passez pas par un compte personnel ouvert ailleurs. Deux voies restent : un moteur ouvert comme Hermes Agent ou OpenClaw, installé chez vous et durci, ou un agent sur mesure sur le modèle de votre choix, avec validation humaine et journal. L'audit gratuit de 45 minutes aide à choisir."] }] },
    { id: 'sources',
      sources: [
        [
          "OpenAI, documentation ChatGPT, « Meet dots » (offres, paliers Pro 100, 200 et 500, régions, limites d'usage), lu le 22 décembre 2026",
          'https://learn.chatgpt.com/docs/dots'],
        [
          'Anthropic, « Claude Duet » (article de lancement, mis à jour le 10 décembre 2026), lu le 22 décembre 2026',
          'https://claude.com/fr/resources/articles/claude-duet'],
        [
          'OpenAI, « Introducing dots », annonce du 29 septembre 2026, mise à jour le 14 décembre 2026, lue le 22 décembre 2026',
          'https://openai.com/index/introducing-dots/'],
        [
          "Anthropic, centre d'aide, « Get started with Claude Duet » (pays, offres, liste d'attente, accords, limites d'usage), lu le 22 décembre 2026",
          'https://support.claude.com/en/articles/17631495-get-started-with-claude-duet'],
        [
          "OpenAI, centre d'aide, « ChatGPT Business overview » (sièges Standard et Premium, un siège pour ouvrir un espace), lu le 22 décembre 2026",
          'https://help.openai.com/en/articles/8792828-chatgpt-business-overview'],
        [
          "OpenAI, centre d'aide, « Dots privacy, security, and safety FAQs », lue le 22 décembre 2026",
          'https://help.openai.com/en/articles/20001529-dots-privacy-security-and-safety-faqs'],
        [
          'Anthropic, notes de version de Claude Duet (aperçu du 21 octobre, sortie du 10 décembre, choix du modèle le 21 décembre 2026), lues le 22 décembre 2026',
          'https://claude.com/changelog?product=claude-duet'],
        ['OpenAI, page de prix de ChatGPT Business, en euros depuis la France, lue le 22 décembre 2026', 'https://openai.com/business/pricing/'],
        [
          'Anthropic, « Claude Duet safety, privacy, and security » (23 octobre 2026, mis à jour le 10 décembre 2026), lu le 22 décembre 2026',
          'https://claude.com/resources/articles/claude-duet-safety-privacy-and-security'],
        [
          "Forum d'OpenAI, fil d'utilisateurs du 19 décembre 2026 sur les pauses « prévention d'abus », lu le 23 décembre 2026",
          'https://community.openai.com/t/your-dot-is-on-a-break-congrats-you-are-in-the-very-top-users-and-have-hit-our-abuse-prevention-limit-check-back-in-a-bit/1442232'],
        [
          'TechCrunch, « OpenAI launches dots, its bubbly agentic avatar », 29 septembre 2026 (lu le 24 octobre 2026)',
          'https://techcrunch.com/2026/09/29/openai-launches-dots-its-bubbly-agentic-avatar/'],
        [
          "Anthropic, « Work has a new rhythm with Claude Duet » (sortie de l'aperçu, 10 décembre 2026), lu le 22 décembre 2026",
          'https://claude.com/resources/articles/claude-duet-waitlist-lifted'],
        ['OpenAI, documentation ChatGPT, « Control your dot », lu le 22 décembre 2026', 'https://learn.chatgpt.com/docs/dots/controls'],
        [
          'OpenAI, documentation ChatGPT, « Manage dots permissions and capabilities », lu le 22 décembre 2026',
          'https://learn.chatgpt.com/docs/enterprise/dots-admin-guide'],
        ['OpenAI, documentation ChatGPT, « Safety and security in dots », lu le 22 décembre 2026', 'https://learn.chatgpt.com/docs/enterprise/dots-security'],
        ['OpenAI, page produit de ChatGPT dots (Slack et Microsoft Teams), lue le 22 décembre 2026', 'https://chatgpt.com/dots/'],
        [
          'OpenAI, « Bringing dots to more people in ChatGPT » (2 décembre 2026), lu le 22 décembre 2026',
          'https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/'],
        [
          "OpenAI, centre d'aide, « Getting started with your dot » (offres, régions, facturation Enterprise), lu le 22 décembre 2026",
          'https://help.openai.com/en/articles/20001530-getting-started-with-your-dot']] },
    { id: 'cloture', h2: "L'agent compte moins que ce qu'il a le droit de faire.",
      p: [
        "Audit gratuit de 45 minutes en visio, sans engagement : on regarde les tâches que vous voudriez confier à un agent et les accès qu'elles demandent. Vous recevez sous trois jours ouvrés une cartographie écrite et un ou deux chantiers classés."],
      boutons: [["Réserver l'audit gratuit", '/contact?offer=audit-ia-pme&intent=audit'], ['Agents IA pour entreprise', '/services/agents-ia']],
      minutes: 45 },
  ],
};
