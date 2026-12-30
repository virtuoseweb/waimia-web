// textes/guide-court.mjs : /ressources/guides/claude-desktop. Importé tel quel par gen/scenes/guide-importe.mjs depuis la page servie, mise à jour le 2026-12-06. Mot pour mot : aucune phrase n'a été écrite.
// Repris à la main le 30/12/2026 : où sont traités les fichiers ouverts par Cowork, sa source, la fin de page. Un nouvel import les effacerait.
// Ce que le modèle remplit seul : affiche et sa place, teinte, corps du titre, durée, date, onglets, ressource du milieu, affiches et raisons de la suite, pages voisines.
// À DÉCIDER · titre de 67 signes : « En entreprise : déployer, figer les versions, cadrer les extensions »
export default {
  page: { modele: 'guide', route: '/ressources/guides/claude-desktop', title: "Claude Desktop : télécharger, installer, bien l'utiliser", ressource: 'guide-achat-claude-pme', theme: 'claude', publie: '2026-12-06', maj: '2026-12-30', affiche: 'claude-desktop-maison-ouverte' },
  faits: [],
  sections: [
    { id: 'heros',
      h1: "Claude Desktop : télécharger, installer, bien s'en servir",
      lede: "Claude Desktop est l'application de bureau de Claude, l'assistant d'intelligence artificielle d'Anthropic, disponible sur macOS, Windows et Linux (bêta). C'est le même compte et les mêmes conversations que sur le web, avec en plus l'accès à vos dossiers, des extensions locales et un raccourci pour appeler Claude de n'importe où." },
    { id: 'reponse', h2: 'Faut-il un abonnement payant pour Claude Desktop ?',
      reponse: "Non pour l'application : elle se télécharge et se connecte avec un compte de toute offre, Free comprise, et le chat y est inclus partout. Oui pour aller plus loin : Claude Code et Claude Cowork dans l'application demandent Pro, Max, Ultra, Team ou Enterprise, d'après l'aide d'Anthropic au 6 décembre 2026.",
      corps: [],
      bref: ['Mac, Windows, Linux (bêta)', 'Sources officielles Anthropic', 'État au 6 décembre 2026'] },
    { id: 'ce-que-l-application-ajoute', h2: "Ce que l'application ajoute au navigateur",
      corps: [
        { p: "Claude Desktop n'est pas un autre produit. Votre compte, vos conversations, vos projets, votre mémoire et vos préférences se synchronisent entre le bureau, le web et le mobile ; les bases sont dans notre guide [Claude IA](/ressources/guides/claude-ia). Seules les sessions locales de Claude Cowork restent sur l'appareil." },
        { p: "Tout ce qui touche à vos fichiers ou à vos applications demande que l'application reste ouverte : c'est la ligne du tableau que je retiens. Une tâche longue continue dans le cloud si vous fermez l'ordinateur ; celle qui range votre dossier Ventes, non." },
        { p: "Hors session locale, un fichier que Cowork ouvre sur votre poste est traité sur les serveurs d'Anthropic, [d'après son aide](https://support.claude.com/fr/articles/13364135-utiliser-claude-cowork-en-toute-securite). Prenez un compte Team avant d'y ouvrir un dossier de clients." }] },
    { id: 'ce-que-claude-desktop-change', h2: 'Ce que Claude Desktop change par rapport au navigateur',
      corps: [
        { table: { tetes: ['Besoin', 'Dans le navigateur', 'Dans Claude Desktop'], lignes: [
              ['Conversations, projets, mémoire', 'Synchronisés', 'Synchronisés'],
              ['Connecteurs distants (Google Drive, Slack)', 'Oui', 'Oui'],
              ['Extensions de bureau (fichiers locaux, base sur localhost)', 'Non : ni web ni mobile', 'Oui, ainsi que dans Claude Code'],
              ['Dossier de votre ordinateur ouvert à Claude', "Réservé à l'application", 'Oui, application ouverte, offres payantes'],
              [
                "Utilisation de l'ordinateur (Claude clique et tape)",
                "Réservé à l'application",
                'Pro, Max, Ultra ; Team et Enterprise en bêta, activée par un propriétaire'],
              ['Accès rapide', 'Un onglet', 'Dock et raccourci global (Quick Entry)']] } },
        { p: "D'après la page de téléchargement de Claude et les articles d'aide « Claude Cowork and chat are one Claude » et « When to use desktop and web connectors », au 6 décembre 2026." }] },
    { id: 'installer-claude-desktop-sur-mac', h2: 'Installer Claude Desktop sur Mac ou Windows en quatre étapes',
      corps: [
        { p: 'Il faut macOS 13 (Ventura) ou plus, ou Windows 10 ou plus. Linux est traité plus bas.' },
        { forme: 'marches', liste: [
            { t: 'Télécharger', p: ['Sur claude.com/download, choisissez macOS ou Windows (version standard, Arm 64 ou Microsoft Store).'] },
            { t: 'Ouvrir le fichier', p: ["L'ouverture du fichier téléchargé termine l'installation."] },
            { t: 'Lancer Claude', p: ['Depuis le dossier Applications sur Mac, depuis le menu Démarrer sous Windows.'] },
            { t: 'Se connecter', p: ["Avec le compte Claude de la personne : c'est lui qui porte l'offre, donc les fonctions disponibles."] }] }] },
    { id: 'linux-canaux-de-version-et', h2: 'Linux, canaux de version et mises à jour',
      corps: [
        { p: "Sous Linux, Anthropic recommande son dépôt apt plutôt qu'un fichier .deb téléchargé : le fichier ne vous inscrit pas aux mises à jour. L'application ne se met pas à jour seule, c'est la commande apt upgrade qui s'en charge." },
        { p: "Aujourd'hui, l'utilisation de l'ordinateur et la dictée n'y sont pas disponibles, et le raccourci global fonctionne sous X11 mais passe par le portail GlobalShortcuts sous Wayland." },
        { p: "Sur Mac et Windows, deux canaux existent, réglables dans Settings > Desktop app, rubrique Release channel. Stable est le défaut : moins de versions, plus de tests. Latest livre une version environ par jour, et peut être moins fiable. Pour une PME, je laisse Stable partout : une correction qui arrive quelques jours plus tard coûte moins qu'une régression un lundi matin." },
        { p: "Pas de choix de canal avec une installation Microsoft Store, ni sur un poste où votre IT a posé une politique Claude : l'application suit alors Stable." }] },
    { id: 'extensions-connecteurs-et-mcp-sur', h2: 'Extensions, connecteurs et MCP sur le poste',
      corps: [
        { p: "Claude se branche à vos outils de deux façons, d'après l'aide d'Anthropic. Les connecteurs distants (Slack, Notion, Linear, GitHub, vos services en ligne) marchent partout : web, mobile, bureau, Claude Code. Les extensions de bureau font tourner un serveur MCP en local et ne fonctionnent que dans Claude Desktop et Claude Code." },
        { p: "On les choisit quand l'outil est sur la machine : un dossier, une base sur localhost, une application de bureau. Pour comprendre MCP et les droits à lui donner, lisez notre [guide MCP de Claude](/ressources/guides/mcp-claude)." },
        { p: "Une extension s'installe depuis Settings > Desktop app, bouton Manage à côté d'Extensions. Un fichier .mcpb s'ajoute par Advanced settings, puis Install Extension. Elle tourne sur votre poste avec vos droits : je l'installe comme un logiciel, en sachant qui l'édite et ce qu'elle lit, et je n'en ajoute qu'une à la fois." },
        { p: 'Pour confier à Claude des tâches dans vos dossiers, voir le guide [Claude Cowork](/ressources/guides/claude-cowork).' }] },
    { id: 'installer-l-application-ou-rester', h2: "Installer l'application, ou rester sur le navigateur",
      corps: [
        { forme: 'choisir', oui: { t: "Installez l'application si", l: [
              'Claude doit lire ou ranger un dossier de votre poste',
              'Un outil tourne sur la machine et demande une extension de bureau',
              "Un développeur veut Claude Code, avec revue des changements locaux dans l'application",
              'Vous voulez piloter les versions sur un parc de postes'] }, non: { t: 'Restez sur le navigateur si', l: [
              'Vos besoins tiennent en questions et relectures',
              "Le poste est partagé ou non géré, et vous ne contrôlez pas ce qui s'y installe",
              "Personne n'a encore écrit quels dossiers et quelles extensions sont admis",
              "Vous êtes en Team ou Enterprise et la liste d'autorisation n'est pas activée : tout le registre est ouvert"] } },
        { p: "Ces recommandations sont celles de Waimia, pas celles d'Anthropic." }] },
    { id: 'en-entreprise-deployer-figer-les', h2: 'En entreprise : déployer, figer les versions, cadrer les extensions',
      corps: [
        { p: 'Anthropic décrit un déploiement standard : installeurs MSIX sous Windows et PKG sous Mac, contrôle des versions pour tester et valider à votre rythme, authentification SSO automatique sur les appareils gérés, pré-approbation des extensions. Quelle offre prendre, et ce que chacune coûte : voir les [prix de Claude pour une PME](/ressources/guides/claude-fonctionnalites-pme).' },
        { p: "Le point qui surprend est la liste d'autorisation des extensions, réservée aux propriétaires des offres Team et Enterprise. Elle est désactivée par défaut : tant que personne ne l'active, chaque utilisateur accède à tout le registre. Elle se règle dans Organization settings > Connectors, onglet Desktop." },
        { p: "Une fois active, elle supprime de force les extensions déjà installées et bloque toute nouvelle extension absente de la liste. Elle ne protège pas contre la modification locale des fichiers d'une extension. Anthropic conseille de la configurer hors des heures de travail ; une politique posée sur la machine l'emporte sur ces réglages." },
        { p: "Pour une équipe, j'active la liste, vide, avant que les postes ne s'installent, je garde Stable, et j'écris en une page quels dossiers Claude peut ouvrir et quelles extensions sont admises. Poser ces réglages sur vos postes, avec la règle d'usage qui va avec, c'est le travail de notre [intégration de Claude en entreprise](/services/integration-claude)." }] },
    { id: 'suites', h2: 'Pour aller plus loin',
      affiches: [
        { href: '/ressources/guides/mcp-claude', titre: 'MCP expliqué aux dirigeants', raison: "Ce qu'un serveur MCP peut lire et faire, et les droits à donner." },
        { href: '/ressources/guides/claude-cowork', titre: 'Cowork et Claude réunis', raison: "Tâches, dossiers de confiance et réglages d'administration." },
        { href: '/ressources/guides/claude-fonctionnalites-pme', titre: 'Les offres de Claude pour une PME', raison: 'Quelle offre pour quel usage, avec les prix.' }] },
    { id: 'questions', h2: 'Questions fréquentes sur Claude Desktop',
      questions: [
        { q: 'Claude Desktop est-il gratuit ?', r: [
            "L'application se télécharge et se connecte avec un compte de n'importe quelle offre, Free comprise, et le chat y est disponible partout. Claude Code et Claude Cowork dans l'application demandent une offre payante : Pro, Max, Ultra, Team ou Enterprise. Les prix sont dans notre guide des abonnements Claude."] },
        { q: 'Comment installer Claude Desktop sur Windows ou sur Mac ?', r: [
            'Téléchargez le fichier sur claude.com/download, ouvrez-le, lancez Claude depuis Applications (Mac) ou le menu Démarrer (Windows), puis connectez-vous. Il faut macOS 13 (Ventura) ou plus, ou Windows 10 ou plus. Une version Windows Arm 64 et une version Microsoft Store existent aussi.'] },
        { q: 'Claude Desktop existe-t-il sur Linux ?', r: [
            "Oui, en bêta au 6 décembre 2026, sur Ubuntu 22.04 LTS ou plus et Debian 12 ou plus, en x64 et en arm64. Anthropic recommande de l'installer depuis son dépôt apt, pour que les mises à jour arrivent avec celles du système. L'utilisation de l'ordinateur et la dictée ne sont pas disponibles."] },
        { q: 'Quelle différence entre Claude Desktop et claude.ai dans le navigateur ?', r: [
            "Le compte, les conversations, les projets et la mémoire sont les mêmes. L'application ajoute le dock avec un raccourci global et les extensions de bureau. Selon l'offre, elle donne aussi accès à un dossier de votre ordinateur, au navigateur intégré et à l'utilisation de l'ordinateur, application ouverte."] },
        { q: 'Peut-on utiliser MCP et des connecteurs dans Claude Desktop ?', r: [
            "Oui. Les connecteurs distants (Google Drive, Slack, Notion) marchent partout. Les extensions de bureau font tourner un serveur MCP en local et ne marchent que dans Claude Desktop et Claude Code : Settings > Desktop app, bouton Manage à côté d'Extensions."] },
        { q: "Comment déployer Claude Desktop sur les postes d'une entreprise ?", r: [
            "Anthropic propose des installeurs MSIX pour Windows et PKG pour Mac, le contrôle des versions, le SSO automatique sur les appareils gérés et la pré-approbation des extensions. Sur Team et Enterprise, un propriétaire peut aussi activer la liste d'autorisation des extensions, désactivée par défaut."] }] },
    { id: 'sources',
      sources: [
        ['Anthropic, Download Claude (page de téléchargement et FAQ), lu le 6 décembre 2026', 'https://claude.com/download'],
        ["Centre d'aide Claude, Install Claude Desktop, lu le 6 décembre 2026", 'https://support.claude.com/en/articles/10065433-install-claude-desktop'],
        [
          "Centre d'aide Claude, When to use desktop and web connectors, lu le 6 décembre 2026",
          'https://support.claude.com/en/articles/11725091-when-to-use-desktop-and-web-connectors'],
        [
          "Centre d'aide Claude, Getting Started with Local MCP Servers on Claude Desktop, lu le 6 décembre 2026",
          'https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop'],
        [
          "Centre d'aide Claude, Enabling and using the desktop extension allowlist, lu le 6 décembre 2026",
          'https://support.claude.com/en/articles/12592343-enabling-and-using-the-desktop-extension-allowlist'],
        [
          "Centre d'aide Claude, Deploying enterprise-grade MCP servers with desktop extensions, lu le 6 décembre 2026",
          'https://support.claude.com/en/articles/12702546-deploying-enterprise-grade-mcp-servers-with-desktop-extensions'],
        [
          "Centre d'aide Claude, Claude Cowork and chat are one Claude, lu le 6 décembre 2026",
          'https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude'],
        ["Centre d'aide Claude, Use Claude Cowork safely, lu le 30 décembre 2026",
          'https://support.claude.com/en/articles/13364135-use-claude-cowork-safely']] },
    { id: 'cloture', h2: 'Savoir quoi installer, sur quels postes, avec quelles règles.',
      p: ["L'audit de 45 minutes est gratuit. Nous repérons ce que Claude doit faire chez vous et les réglages à poser avant d'installer quoi que ce soit. Vous recevez notre avis par écrit."],
      boutons: [["Réserver l'audit gratuit", '/contact?offer=audit-ia-pme&intent=audit']],
      minutes: 45 },
  ],
};
