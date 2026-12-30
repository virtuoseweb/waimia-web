// textes/guide-long.mjs : /ressources/guides/claude-pme. Importé tel quel par gen/scenes/guide-importe.mjs depuis la page servie, mise à jour le 2026-12-23. Mot pour mot : aucune phrase n'a été écrite.
// Faits, ressource et dates repris à la main le 25/12/2026, ce que laisse le cadrage le 30/12/2026 : un nouvel import les effacerait.
// Ce que le modèle remplit seul : affiche et sa place, teinte, corps du titre, durée, date, onglets, ressource du milieu, affiches et raisons de la suite, pages voisines.
// Prix de l'installation de Claude Team : src/data/pricing.ts, comme sur les pages montées par le contenu.
// À DÉCIDER · questions : 18 (5 à 7)
// À DÉCIDER · titre de 72 signes : « Diagnostic Claude en PME ou TPE : six questions avant d'ouvrir un compte »
// À DÉCIDER · titre de 93 signes : « Utiliser Claude au quotidien : sept bonnes pratiques à montrer à l'équipe la première semaine »
import { duSite, euros } from '../donnees/code.mjs';
const { CLAUDE_TEAM_SETUP } = await duSite(), INSTALLATION = `${euros(CLAUDE_TEAM_SETUP.price)} HT`;

export default {
  page: { modele: 'guide', route: '/ressources/guides/claude-pme', title: 'Déployer Claude en PME : guide, coût et plan sur 90 jours', ressource: 'guide-achat-claude-pme', theme: 'claude', publie: '2026-06-29', maj: '2026-12-30', affiche: 'claude-pme-hub-carrefour' },
  faits: [
    ["Premier système dès 2 000 € HT sur devis, mise en service et formation du référent comprises ; cadrage de 10 heures à 999 € HT facultatif ; 99 € HT de l'heure = évolutions après la livraison", "décision du 23/12/2026"],
    [`Installation de Claude Team : ${INSTALLATION}, prix fixe, dix personnes au plus, dix heures dont deux de prise en main`, "décision du 25/12/2026"],],
  sections: [
    { id: 'heros',
      h1: 'Déployer Claude dans votre PME : le guide complet',
      lede: "Pour déployer Claude dans une PME, on part d'un process, pas de l'outil : une tâche répétée chaque semaine, à faible risque et mesurable, sur des comptes professionnels (Team dès deux personnes), avec une règle d'usage écrite. Comptez environ 90 jours pour un usage d'équipe." },
    { id: 'reponse', h2: 'Comment déployer Claude dans une PME ?',
      reponse: "**Déploiement de Claude.** Claude, l'assistant d'Anthropic, se déploie en PME à partir d'un process, pas de l'outil : une tâche répétée chaque semaine, à faible risque et mesurable. On ouvre des comptes professionnels (Team dès deux personnes), on écrit une règle d'usage, on mesure le temps passé avant et après.",
      corps: [
        { p: `Vous êtes dix au plus et personne n'a le temps d'ouvrir les comptes ? L'[installation de Claude Team](/services/licences-claude-team-enterprise) coûte ${INSTALLATION}, à prix fixe : sièges, sécurité, règles d'usage, trois skills écrits avec vous et deux heures de prise en main. L'abonnement se paie en plus, à Anthropic.` },
        { p: "Une fois ce premier cas tenu, on forme l'équipe et on étend. Comptez environ 90 jours pour un usage d'équipe." }],
      bref: ['7 guides détaillés, un par sujet', 'Faits sourcés, prix datés', '4 ressources gratuites par e-mail'] },
    { id: 'diagnostic-claude-en-pme-ou', h2: "Diagnostic Claude en PME ou TPE : six questions avant d'ouvrir un compte",
      corps: [
        { forme: 'cocher', liste: [
            'Vos données métier sont-elles centralisées et à jour, ou éparpillées entre plusieurs outils ?',
            'Avez-vous repéré une tâche précise et récurrente où Claude ferait gagner du temps ?',
            "Vos process récurrents sont-ils écrits, ou restent-ils dans la tête de l'équipe ?",
            "Vos équipes savent-elles vérifier une réponse de Claude, et ce qu'on ne lui confie jamais ?",
            "Une règle d'usage dit-elle quelles données peuvent passer par Claude ?",
            'La direction a-t-elle un cap et un budget, ou attend-elle un résultat sans cadrage ?'], signe: 'oui' },
        { p: "Un seul « non » sur ces six questions peut faire échouer un déploiement : les données, les process, les compétences, la gouvernance et le cas d'usage tiennent ensemble, et le maillon faible bloque les autres. Brancher Claude sur un terrain flou ne fait qu'accélérer le désordre. Posez d'abord ce point, puis connectez Claude à vos outils. Six « oui » : passez au plan d'action plus bas." },
        { p: '**Pour aller plus loin que ces six questions,** le [diagnostic de maturité IA](/ressources/diagnostics/maturite-ia) situe votre PME en 10 questions, avec un résultat immédiat, et le [calculateur de ROI](/ressources/outils/calculateur-roi-ia) chiffre les heures récupérables et le budget à ne pas dépasser pour un retour en 12 mois. Les deux sont gratuits, et sans e-mail.' },
        { p: "Vous êtes moins de dix et sans service informatique ? La section [Claude pour une TPE](#claude-tpe), plus bas, va droit à l'abonnement et aux premiers usages." },
        { p: "Vous découvrez Claude ? Le [guide Claude IA](/ressources/guides/claude-ia) dit ce que c'est, où l'ouvrir et comment lui parler, avant qu'on parle de déploiement." }] },
    { id: 'sept-guides-detailles-une-question', h2: "Sept guides détaillés, une question d'acheteur chacun",
      corps: [
        { p: "Ici, la méthode d'ensemble. Chaque guide détaillé répond à une question d'acheteur précise, avec les faits d'Anthropic, les limites et le coût." },
        { forme: 'dossiers', liste: [
            { t: "Prix de l'abonnement Claude", genre: 'Choisir et chiffrer', d: '« Quelle offre prendre, et combien ça coûte vraiment ? » Free, Pro, Max, Team et Enterprise : ce que chacune ouvre, le quota partagé, et la note pour 3, 5 ou 10 personnes.', format: 'Guide', lien: ['Lire le guide', '/ressources/guides/claude-fonctionnalites-pme'] },
            { t: 'Claude Code en entreprise', genre: 'Équipe technique', d: '« Faut-il équiper nos développeurs, et à quel coût par poste ? » Dix fonctions, coût par jour actif, droits à poser et modules à refuser.', format: 'Guide', lien: ['Lire le guide', '/ressources/guides/claude-code-entreprise'] },
            { t: 'Skills Claude : créer et partager', genre: 'Procédures', d: "« Comment écrire nos procédures une fois pour toute l'équipe ? » Création sans coder, limites de partage, sécurité, trois skills à recopier.", format: 'Guide', lien: ['Lire le guide', '/ressources/guides/claude-skills'] },
            { t: 'Plugins Claude en entreprise', genre: 'Diffusion et administration', d: '« Comment diffuser skills et connecteurs à toute une équipe, en sécurité ? » Marketplaces, quatre niveaux de diffusion, plugin privé.', format: 'Guide', lien: ['Lire le guide', '/ressources/guides/claude-plugins-entreprise'] },
            { t: 'Claude Design en PME', genre: 'Supports visuels', d: "« Peut-on produire nos decks et maquettes sans agence ? » Ce qu'il produit, son prix réel, ses limites, quand un designer reste utile.", format: 'Guide', lien: ['Lire le guide', '/ressources/guides/claude-design'] },
            { t: 'Claude Cowork est désormais Claude', genre: 'Changement 2026', d: "« Qu'est devenu Cowork, et que doit vérifier l'administrateur ? » La fusion du 16 septembre 2026, où retrouver chaque fonction, les réglages.", format: 'Guide', lien: ['Lire le guide', '/ressources/guides/claude-cowork'] },
            { t: 'Claude et RGPD en PME', genre: 'Données et conformité', d: '« Claude est-il conforme au RGPD, et où vont mes données ? » Entraînement, DPA, stockage aux États-Unis, registre, données à ne pas envoyer.', format: 'Guide', lien: ['Lire le guide', '/ressources/guides/claude-rgpd-pme'] }] }] },
    { id: 'guide-achat', h2: "Le guide d'achat Claude pour PME : plan, coût, configuration",
      forme: 'ressource',
      source: 'guide-achat-claude-pme' },
    { id: 'un-plan-pas-une-promesse', h2: 'Un plan, pas une promesse',
      corps: [
        { forme: 'chiffres', liste: [
            ['6', 'Prérequis à poser avant le premier compte'],
            ['1', 'Cas pilote pour commencer, pas dix'],
            ['90 jours', "Pour passer du test à l'usage d'équipe"],
            ['7', 'Guides détaillés, un par sujet']] }] },
    { id: 'ce-qui-a-change-en', h2: 'Ce qui a changé en 2026, et ce qui reste vrai',
      corps: [
        { p: 'Entre janvier et septembre 2026, Anthropic a lancé Cowork, les plugins et Claude Design, puis fondu Cowork dans Claude. Pour une PME, quatre de ces changements comptent.' },
        { h3: 'Cowork est désormais intégré à Claude' },
        { p: "Cowork, l'agent de Claude qui exécute des tâches dans vos fichiers et vos outils, est désormais intégré à Claude. Anthropic l'a annoncé le 16 septembre 2026. Sur Team, la bascule s'est faite d'office le 1er décembre, sauf refus du propriétaire du compte ; sur Enterprise, un administrateur l'active." },
        { p: "Sur les comptes déjà migrés, vous ne choisissez plus entre « discuter » et « confier une tâche » : vous demandez, et Claude décide s'il répond ou s'il prend la tâche. Les tâches planifiées, les dossiers locaux de confiance et le réglage d'autonomie restent. Ce qui change, et ce que l'administrateur doit vérifier, est dans le guide [Claude Cowork est désormais Claude](/ressources/guides/claude-cowork)." },
        { h3: 'Des livrables, plus seulement du texte' },
        { p: "Claude produit de vrais fichiers Word, Excel, PowerPoint et PDF. La même annonce de septembre a lancé Claude Docs et Claude Slides en bêta, et intégré Claude Design aux conversations : maquettes, decks et fiches d'une page aux couleurs de votre marque, sans quota séparé." },
        { p: "Ce que Design fait bien, et où il s'arrête, est dans le guide [Claude Design en PME](/ressources/guides/claude-design)." },
        { h3: "Des procédures et des accès partagés à l'échelle d'une équipe" },
        { p: "Les skills (des procédures écrites que Claude charge à la demande) et les plugins (des paquets de skills, de connecteurs et de sous-agents) sont sortis de l'expérimentation pour entrer dans l'administration. En Team et Enterprise, une marketplace privée diffuse vos plugins à ceux qui doivent les avoir." },
        { p: "Si vous voulez que toute l'équipe travaille de la même façon, c'est le changement à regarder en premier : voir [les plugins Claude en entreprise](/ressources/guides/claude-plugins-entreprise)." },
        { h3: 'Une grille qui ne se lit plus en sièges seuls' },
        { p: "Team s'ouvre dès deux sièges, avec deux types de siège. Enterprise se paie au siège plus l'usage. Et le quota d'un siège est partagé entre la conversation, les tâches et Claude Code. Les montants datés et sourcés sont dans le guide des [prix de Claude pour une PME](/ressources/guides/claude-fonctionnalites-pme)." },
        { h3: 'Et Claude for Small Business ?' },
        { p: "Anthropic l'a annoncé le 13 mai 2026. Ce n'est pas une offre à part : c'est un plugin qui s'installe dans Cowork, depuis l'application de bureau, sur Pro, Max, Team ou Enterprise." },
        { p: "Au lancement, il apportait 15 workflows (clôture du mois, [relance des impayés](/services/sequences-de-suivi#factures), tri des prospects, analyse de marge) et 15 skills, avec des connecteurs vers QuickBooks, PayPal, HubSpot, Canva, Docusign, Google Workspace et Microsoft 365 ; Claude présente son plan et attend votre accord avant d'envoyer, publier ou payer." },
        { p: 'Mon avis : utile si vos outils sont dans cette liste, beaucoup moins si votre comptabilité tourne sur un logiciel français ou un [logiciel métier](/blog/application-metier-exemples-pme), qui demandera un connecteur sur mesure. Le détail est dans notre guide [Claude for Small Business](/ressources/guides/claude-for-small-business).' },
        { h3: 'Ce qui ne change pas' },
        { p: "La méthode, et elle passe avant la nouveauté. Un cas d'usage choisi, des données propres, une règle d'usage écrite, une mesure avant et après. Aucune nouveauté produit ne dispense de ces quatre points, et c'est par là que je commence un audit." }] },
    { id: 'par-ou-commencer-selon-votre', h2: 'Par où commencer selon votre profil',
      corps: [
        { p: "Trois profils, trois points d'entrée. Chacun a le sien, sa première erreur à éviter et sa page à lire ensuite." },
        { forme: 'profils', liste: [
            { t: "Dirigeant d'une PME sans équipe technique", p: [
                "Vous voulez savoir si Claude vaut l'investissement, sans y passer vos soirées. Commencez petit : une organisation Team pour vous et une ou deux personnes, une tâche que vous faites vous-même chaque semaine (comptes rendus, relances, synthèse de devis) et une règle d'usage d'une page. Première erreur probable : acheter des licences pour tout le monde avant d'avoir un cas qui marche.",
                "Première lecture : le guide des offres et prix, pour choisir sans surpayer, puis le guide d'achat pour chiffrer."], points: ['Team dès deux personnes', 'Une tâche à vous, mesurée', 'Aucune licence de masse avant un cas prouvé'], lien: ["Choisir l'offre et le budget", '/ressources/guides/claude-fonctionnalites-pme'], img: '/images/illustrations/ds/claude-pme-hub-premiere-marche-paper.webp' },
            { t: "Responsable d'équipe ou de service", p: [
                "Vos collègues utilisent déjà Claude, chacun à sa façon, parfois sur des comptes personnels. Votre enjeu est l'homogénéité : les mêmes consignes, les mêmes modèles, les mêmes garde-fous. Écrivez d'abord les deux ou trois procédures qui comptent (devis, compte rendu, réponse client) sous forme de skills, nommez un référent, puis passez au plugin dès que plus de trois personnes s'en servent.",
                "Laisser chacun bricoler ses propres consignes est l'erreur classique : elles divergent en un mois."], points: ['Procédures écrites en skills', 'Un référent nommé', 'Plugin au-delà de trois personnes'], lien: ['Écrire vos procédures en skills', '/ressources/guides/claude-skills'], img: '/images/illustrations/ds/claude-pme-hub-lanternes-paper.webp' },
            { t: 'DSI ou responsable informatique', p: [
                "Vous décidez ce qui se connecte à quoi, qui y a accès et ce qui reste tracé. Vos sujets : Team ou Enterprise, l'authentification unique, la marketplace privée de plugins et ses niveaux de diffusion, des connecteurs MCP en lecture seule d'abord, les réglages Cowork et leur historique local, la résidence des données.",
                "Si des développeurs sont concernés, ajoutez les permissions et les secrets de Claude Code. Ne cédez pas à la tentation d'ouvrir un connecteur en écriture avant d'avoir listé les actions permises."], points: ["Lecture seule d'abord", 'Plugins diffusés par groupe', 'Rétention et résidence vérifiées'], lien: ['Administrer plugins et connecteurs', '/ressources/guides/claude-plugins-entreprise'], img: '/images/illustrations/ds/claude-pme-hub-vannes-paper.webp' }] }] },
    { id: 'les-six-prerequis-a-poser', h2: 'Les six prérequis à poser avant le premier compte',
      corps: [
        { p: 'Six points conditionnent la réussite, dans cet ordre. Sauter une étape ne fait pas gagner de temps : le problème revient plus loin, là où il coûte plus cher à corriger.' },
        { h3: '1. Les données' },
        { p: "Listez ce que Claude devra lire : CRM, documents, e-mails, agenda. Où vivent ces données, dans quel état, et lesquelles ne doivent jamais sortir ? Des données éparpillées et périmées donnent des réponses floues, quel que soit le modèle. Inutile de tout ranger d'un coup : rangez ce que le premier cas va lire. Nous montrons aussi [comment réunir ses données dans une seule base](/services/donnees-reporting#centraliser-les-donnees)." },
        { h3: '2. La sécurité et la confidentialité' },
        { p: "Décidez quelles données peuvent passer dans Claude, et écrivez-le. Le risque tient moins au modèle qu'à l'usage : des comptes personnels gratuits où circulent des fichiers clients. Cadrez les accès plutôt que d'interdire : une interdiction se contourne. Le [modèle de charte IA pour PME](/ressources/outils/charte-ia-entreprise) donne une base à adapter en une heure." },
        { h3: '3. Le cas pilote' },
        { p: "Un seul cas, pas dix, et jamais le plus impressionnant. Le bon coche trois cases : un volume répété chaque semaine, un risque faible en cas d'erreur, un résultat mesurable. Comptes rendus, tri des e-mails, première réponse au support : de bons candidats. Gardez les décisions irréversibles pour plus tard." },
        { h3: '4. La formation' },
        { p: "Un outil que personne ne maîtrise reste sur l'étagère. Comptez une demi-journée pour les bons réflexes (formuler, vérifier, savoir ce qu'on ne colle jamais), puis nommez un référent interne qui répond aux questions et entretient les consignes partagées. Sans cette personne, personne ne tient les consignes à jour." },
        { h3: '5. La mesure' },
        { p: "[Notez le temps passé et le taux d'erreur actuels sur le cas pilote](/blog/ia-pme-guide-complet-2026) avant de commencer. Sans cette base, vous ne pourrez pas montrer le gain à votre direction." },
        { h3: '6. La gouvernance' },
        { p: "Qui valide un nouveau cas d'usage, qui révise la règle, qui installe un plugin ou ouvre un connecteur. Ces quatre décisions écrites permettent de passer du pilote à l'équipe sans que chaque service invente ses propres règles. Le cadre réglementaire à garder en tête est dans le [calendrier AI Act pour les PME](/blog/ai-act-pme-utilisatrice-ia)." }] },
    { id: 'quatre-outils-pour-poser-les', h2: 'Quatre outils pour poser les prérequis',
      corps: [
        { p: "Trois s'utilisent en ligne, sans inscription. Le modèle de charte se lit à l'écran ; sa version PDF arrive par e-mail." },
        { forme: 'dossiers', liste: [
            { t: 'Charte IA pour PME', genre: 'Modèle', d: "La règle d'usage du prérequis 2 : données autorisées, comptes, validation humaine, à adapter.", format: 'PDF par e-mail', lien: ['Voir le modèle', '/ressources/outils/charte-ia-entreprise'] },
            { t: 'Grille des tâches à automatiser', genre: 'Grille', d: 'Notez vos tâches sur le volume, le risque et le gain pour choisir le cas pilote du prérequis 3.', format: 'En ligne', lien: ['Remplir la grille', '/ressources/outils/grille-taches-a-automatiser'] },
            { t: 'Calculateur de ROI IA', genre: 'Calculateur', d: 'La base du prérequis 5 : heures récupérables et gain annuel estimé sur votre cas pilote.', format: 'En ligne', lien: ['Calculer mon ROI', '/ressources/outils/calculateur-roi-ia'] },
            { t: 'Diagnostic de maturité IA', genre: 'Diagnostic', d: 'Dix questions pour savoir quels prérequis sont déjà posés et par où commencer.', format: '5 min', lien: ['Faire le diagnostic', '/ressources/diagnostics/maturite-ia'] }] }] },
    { id: 'cinq-usages-qui-se-mesurent', h2: 'Cinq usages qui se mesurent vite',
      corps: [
        { table: { tetes: ['Usage', 'Exemple en PME', 'Ce que Claude doit recevoir', "L'étape suivante"], lignes: [
              [
                'Rédaction et reformulation',
                'Devis, relances, réponses clients, fiches produit, dans votre ton',
                'Vos modèles, votre ton, vos mots interdits',
                'Un skill de charte rédactionnelle'],
              [
                'Synthèse de documents et de réunions',
                "Compte rendu avec décisions et actions, première lecture d'un contrat ou d'un appel d'offres",
                'Notes ou transcription, documents de référence',
                'Un projet par sujet récurrent'],
              [
                'Support client de premier niveau',
                'Brouillon de réponse à un ticket, tiré de vos procédures',
                'Base de procédures, réponses déjà validées',
                "Connecteur en lecture vers l'outil de tickets"],
              [
                'Extraction de données',
                'Factures, bons de commande, formulaires transformés en tableau propre',
                'Le format de sortie, des exemples corrects',
                'Contrôle automatique des totaux'],
              [
                'Tâches sur fichiers et outils',
                'Rapport hebdomadaire assemblé à partir de trois exports, dossier partagé rangé',
                'Un dossier de confiance dédié, le format du livrable',
                'Tâche planifiée, relue avant diffusion']] } },
        { p: "Cinq familles d'usages courantes en PME. Exemples illustratifs : le gain dépend de votre volume et de la qualité du contexte fourni. Au démarrage, aucune de ces tâches ne part sans relecture humaine." },
        { forme: 'document', t: 'Recevez le pack de 8 skills Claude pour PME', textes: [
            'Un fichier ZIP avec huit procédures prêtes à adapter : devis commercial, compte rendu de réunion, relance de facture impayée, fiche de poste, veille concurrentielle, rapport mensuel de pilotage, charte rédactionnelle et tri des e-mails entrants. Six skills ont leurs fichiers à compléter, et un zip par skill est prêt à ajouter à Claude.',
            "S'y ajoute un mode d'emploi PDF de 14 pages : choisir le premier skill, remplir son fichier, l'installer, l'essayer trois fois, corriger ce qui ne marche pas."], couverture: 'Pack de 8 skills Claude pour PME', lien: ['Recevoir le pack', '/ressources/outils/pack-skills-claude-pme'] }] },
    { id: 'ou-claude-travaille-de-la', h2: 'Où Claude travaille : de la conversation aux agents',
      corps: [
        { p: "« Claude » désigne aujourd'hui un ensemble de briques. Les confondre mène à acheter la mauvaise chose, ou à attendre d'un outil ce qu'il ne fait pas. De la plus simple à la plus technique :" },
        { puces: [
            "**La conversation**, avec les projets (documents de référence et consignes permanentes), la mémoire et les fichiers produits. C'est le point d'entrée le plus simple.",
            "**Les tâches** (Cowork) : Claude planifie, travaille dans vos dossiers de confiance et vos outils connectés, puis rend un livrable. Une tâche peut être planifiée et tourner dans le cloud, ordinateur éteint. Elle consomme plus de quota qu'une question.",
            "**Les skills** : vos procédures écrites, chargées seulement quand la tâche s'y prête. Le guide [skills Claude](/ressources/guides/claude-skills) explique comment les écrire, les tester et ce qui bloque quand on les partage.",
            "**Les connecteurs** : l'accès à vos logiciels par le protocole MCP. Anthropic examine les connecteurs de son annuaire mais n'audite pas la sécurité des serveurs MCP : chaque connecteur se choisit comme un fournisseur. Le [guide MCP pour dirigeants](/ressources/guides/mcp-claude) détaille le tri.",
            "**Les plugins** : le paquet qui réunit skills, connecteurs et sous-agents. C'est l'unité de diffusion à une équipe, administrée en Team et Enterprise.",
            "**Claude Code** : l'agent de développement, dans le terminal, l'éditeur, l'application de bureau ou le web ([comparé à Codex et à Cursor](/ressources/comparatifs/claude-code-vs-codex-vs-vibe#cursor)). Inclus dans les offres payantes, il sert d'abord à ceux qui maintiennent du code. Son coût par poste et ses réglages de sécurité sont dans [Claude Code en entreprise](/ressources/guides/claude-code-entreprise)."] },
        { p: "**Trois niveaux d'agent chez Anthropic.** Au-delà de la conversation, Anthropic propose aujourd'hui trois façons de faire travailler un agent, qui ne s'achètent pas au même endroit. [Cowork](/ressources/guides/claude-cowork), fondu dans Claude, exécute une tâche que vous déclenchez, dans vos fichiers et vos outils connectés." },
        { p: "[Claude Managed Agents](/ressources/guides/claude-managed-agents) est un service d'API en bêta qui héberge la boucle de l'agent et un bac à sable : votre application ou un calendrier le déclenche, et il demande un développeur." },
        { p: "[Claude Duet](/ressources/guides/claude-duet), sorti de l'aperçu de recherche le 10 décembre 2026, prend l'initiative : il surveille vos applications, vous prévient quand un sujet compte et attend votre accord avant une action importante, comme envoyer un message sensible, payer ou supprimer." },
        { p: "Il est inclus dans Pro, Max, Ultra et Team dans plus de 150 pays, mais pas dans l'Espace économique européen : depuis la France, vous pouvez seulement rejoindre la liste d'attente. Il reste aussi l'assistant d'une seule personne : pour une équipe, il ne remplace ni l'un ni l'autre." },
        { p: "La règle pratique : montez d'un étage seulement quand le précédent tient. Une équipe qui n'utilise pas encore bien la conversation ne gagnera rien à un plugin, et un connecteur en écriture ne rattrape pas une procédure floue." }] },
    { id: 'trois-phases-de-30-jours', h2: "Trois phases de 30 jours, du test à l'usage d'équipe",
      corps: [
        { p: "Pas de grand chantier : trois phases de 30 jours. Chacune se ferme sur un point de passage où l'on décide d'avancer, de corriger ou d'arrêter." },
        { forme: 'marches', liste: [
            { t: 'Jours 1 à 30 : cadrer et lancer', p: [
                "**Point J30 : le cas tient-il ?** Un seul cas d'usage, les données et le contexte qu'il demande, une règle d'usage d'une page, des comptes professionnels. Le pilote tourne en conditions réelles avec deux ou trois personnes, et on note le temps passé avant et après. Objectif : un résultat mesurable, pas un projet parfait."] },
            { t: 'Jours 31 à 60 : fiabiliser et former', p: [
                "**Point J60 : l'équipe s'en sert-elle seule ?** On corrige ce qui dérape sur les cas réels, on écrit la procédure en skill, on forme l'équipe à formuler et à vérifier. Le référent interne prend la main. La confiance se gagne sur des résultats répétés, pas sur une démonstration."] },
            { t: 'Jours 61 à 90 : étendre et gouverner', p: [
                "**Bilan J90 : étendre, ajuster ou arrêter.** Le premier cas prouvé, on ouvre un deuxième usage, on branche un premier connecteur en lecture seule si besoin, et on écrit qui valide quoi. On compare le coût complet au temps gagné avant de renouveler ou d'ajouter des sièges."] }] },
        { forme: 'document', t: 'Le plan des 90 jours, case par case', textes: [
            "Vous recevez « Claude en 90 jours : où en êtes-vous ? », un PDF de 11 pages : six préalables à régler avant la semaine 1, douze semaines en trois périodes de 30 jours, une case par étape, un résultat à montrer chaque semaine, vos mesures au départ, à 30, 60 et 90 jours, et quatre signes qu'il faut s'arrêter. La fiche se remplit à l'écran ou s'imprime."], couverture: 'Déployer Claude en PME en 90 jours', lien: ['Recevoir le PDF', '/ressources/outils/checklist-90-jours-claude'] }] },
    { id: 'combien-ca-coute-en-vrai', h2: 'Combien ça coûte, en vrai',
      corps: [
        { p: "Le prix d'un siège n'est que la partie visible de la facture. Chiffrez les quatre postes séparément avant de signer." },
        { h3: '1. Les sièges' },
        { p: "Le poste le plus facile à lire. Team s'ouvre dès deux sièges, en version Standard ou Premium ; Enterprise se paie au siège plus l'usage ; Pro et Max sont des comptes individuels aux conditions grand public. Les montants bougent : nous les tenons à jour, avec leur source et leur date, dans le guide des [prix de Claude](/ressources/guides/claude-fonctionnalites-pme)." },
        { p: "Ne recopiez pas une grille trouvée sur un blog : le modèle Enterprise et le minimum de sièges Team ne sont plus ceux d'avant." },
        { h3: "2. L'usage au-delà du quota" },
        { p: "En Team et Enterprise, chaque siège a un quota mesuré sur une fenêtre glissante de 5 heures et sur la semaine, partagé entre la conversation, les tâches et Claude Code. Au-delà, l'organisation achète des crédits d'usage, avec des plafonds par organisation, par groupe ou par membre." },
        { p: "Fixez ces plafonds le premier jour : sans eux, un seul utilisateur enthousiaste fait déraper le mois. Le modèle choisi (Haiku, Sonnet, Opus) change aussi la vitesse à laquelle le quota s'épuise : voir [quel modèle Claude choisir](/ressources/guides/quel-modele-claude-choisir). Pour un poste de développeur, Anthropic publie un repère de coût par jour actif, repris dans le guide Claude Code." },
        { h3: '3. Le temps interne' },
        { p: "C'est le poste que personne ne budgète. Choisir le cas, écrire la règle d'usage, préparer le contexte, former, mesurer : comptez le temps d'un référent pendant trois mois, et celui des personnes qui écrivent les procédures avec lui. Mon estimation, qui n'est pas une mesure : quelques heures par semaine pour le référent pendant le pilote, davantage s'il faut nettoyer des données." },
        { h3: "4. L'accompagnement, si vous en prenez un" },
        { p: `Il n'est pas obligatoire, et la section suivante dit quand il ne sert à rien. Chez Waimia, l'audit est gratuit. L'installation de Claude Team coûte ${INSTALLATION} jusqu'à dix personnes. Un premier système, relié à vos logiciels, se chiffre sur devis, dès 2 000 € HT. Si son périmètre est flou, un cadrage facultatif de 10 heures, à 999 € HT lui aussi, vous laisse un premier résultat essayé sur vos données et la suite chiffrée. Après la livraison, une évolution se paie 99 € HT de l'heure. Tous les prix sont publics sur la page [tarifs](/tarifs).` },
        { p: 'Les [licences Claude](/services/licences-claude-team-enterprise), elles, se paient directement à Anthropic.' },
        { p: "Pour poser ces quatre postes sur votre cas, le [guide d'achat Claude pour PME](/ressources/outils/guide-achat-claude-pme) calcule trois budgets types, pour 5, 15 et 40 personnes, et compare Team à Enterprise pour 40 personnes." }] },
    { id: 'claude-tpe', h2: 'Claude pour une TPE : quel compte, quels premiers usages',
      corps: [
        { p: "Pour une TPE, le contrat compte plus que le prix. Payés à l'année, deux comptes Pro coûtent 36 € par mois et deux sièges Team Standard 43,20 € : 7,20 € d'écart, TVA comprise (calcul de Waimia sur la page tarifs française d'Anthropic)." },
        { p: "Mais Free, Pro et Max relèvent des conditions grand public ; leur version européenne, conclue avec Anthropic Ireland, Limited et en vigueur au 8 octobre 2025, contient une clause « Usage non commercial uniquement ». Team, Enterprise et l'API relèvent des conditions commerciales, et sur Team Anthropic n'utilise pas vos entrées et sorties pour entraîner ses modèles, sauf choix contraire de votre organisation." },
        { table: { tetes: ['Situation', 'Compte', 'À vérifier'], lignes: [
              ["Tester sans donnée d'entreprise", 'Free, à 0 €', 'Textes publics ou fictifs uniquement'],
              [
                'Dirigeant seul, au-delà du test',
                "Cas à part : Team commence à 2 membres et n'est pas prévu pour un usage individuel",
                'Validation par un conseil juridique avant tout document client'],
              [
                '2 à 10 personnes qui travaillent avec Claude',
                "Team Standard : 21,60 € par siège à l'année, 25,25 € au mois",
                "Adresse e-mail professionnelle pour créer l'organisation"],
              [
                "Un gros utilisateur dans l'équipe",
                "Siège Premium : 108 € à l'année, 126,28 € au mois, cinq fois l'usage d'un siège Standard",
                'Chat, Cowork et Claude Code puisent dans le même quota'],
              ['Une personne qui sature Pro', "Siège Team Premium, 108 € à l'année", "Pas Max : comme Pro, ses conditions européennes excluent l'usage professionnel"]] } },
        { p: "Pour les premiers usages, je conseille de démarrer avec une tâche, deux au plus, et de la mesurer avant d'en ajouter une : rédiger et répondre (un brouillon que vous relisez), lire un document (résumé, points à vérifier, passages cités, chiffres et dates revérifiés dans l'original) ou préparer un tableau avec Claude pour Excel, disponible avec Pro, Max, Team et Enterprise, sur une copie du fichier." },
        { p: "Anthropic ne recommande pas ce module pour des calculs d'audit critiques ni pour un livrable client sans relecture." },
        { p: "La CNIL recommande d'encadrer l'usage par une charte : pour une TPE, une page de cinq lignes suffit (qui a un compte, ce qu'on y met ou non, qui relit avant tout envoi, où l'on note une erreur, qui met la règle à jour)." }] },
    { id: 'les-risques-a-cadrer-avant', h2: "Les risques à cadrer avant d'ouvrir les comptes",
      corps: [
        { p: "Claude se cadre comme n'importe quel logiciel en ligne. Ce qui expose une PME, c'est l'usage sans règle. Cinq points à régler, par ordre d'urgence." },
        { puces: [
            "Les comptes personnels. Sur Free, Pro et Max, les conditions grand public s'appliquent : chaque utilisateur règle lui-même si ses échanges servent à l'entraînement (conservation jusqu'à 5 ans s'il accepte, 30 jours sinon). Sur Team, Enterprise et l'API, pas d'entraînement par défaut. Des fichiers clients sur un compte gratuit personnel : c'est le premier risque à fermer. Les limites de l'offre gratuite et la clause d'usage non commercial des conditions européennes sont détaillées dans le guide [Claude gratuit](/ressources/guides/claude-gratuit).",
            "Le lieu de stockage. Avec un compte Claude, quelle que soit l'offre, les données sont stockées aux États-Unis. Anthropic affiche SOC 2 Type 2, ISO 27001 et un accord de traitement des données (DPA). Si vos contrats imposent l'Europe, Claude peut tourner chez [Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-sonnet-5-5.html) ou [Google Cloud](https://docs.cloud.google.com/gemini/platform/resources/data-residency), réglé pour l'Union européenne : c'est un autre contrat, facturé à l'usage, et une installation à prévoir.",
            "Les connecteurs. Un connecteur donne des droits réels sur un outil. Lecture seule d'abord, un compte de service dédié plutôt que celui d'un dirigeant, et l'option « Always allow » laissée désactivée tant que les actions permises ne sont pas listées.",
            "L'agent qui agit. Une tâche confiée à Claude modifie de vrais fichiers. Sur Team, le réglage d'origine est Auto : il enchaîne les étapes sans vous interroger. Passez en Manual, où il demande avant d'agir, pour tout ce qui envoie un message, paie ou supprime.",
            "L'historique local de Cowork. Il n'est pas soumis à la politique de rétention standard, et les administrateurs ne peuvent ni le gérer ni le supprimer centralement. Si votre registre prévoit une durée de conservation, il faut une consigne écrite côté postes."] },
        { p: "Le cadre légal (RGPD, AI Act, registre des traitements) est résumé sur notre page [conformité IA](/conformite-ia), et le [guide Claude et RGPD](/ressources/guides/claude-rgpd-pme) détaille les sources d'Anthropic, le DPA et le registre. Le détail des réglages d'administration, offre par offre, est dans le kit ci-dessous." }] },
    { id: 'bonnes-pratiques', h2: "Utiliser Claude au quotidien : sept bonnes pratiques à montrer à l'équipe la première semaine",
      corps: [
        { p: "Les habitudes comptent plus que les consignes savantes. Voici celles que je fais installer dès l'ouverture des comptes, sur les vrais dossiers de l'équipe." },
        { etapes: [
            "**Un projet par tâche récurrente.** Un projet Claude est un espace de travail avec ses propres conversations, ses documents de référence et ses instructions, qui s'appliquent à chaque conversation du projet, selon [l'aide d'Anthropic](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects). Le projet « Devis » contient votre grille et deux devis types ; personne ne recolle le contexte chaque matin. Gardez ce projet commun en projet classique : la nouvelle version des projets, qui s'active d'office sur l'offre Team depuis le 17 décembre 2026, ne se partage pas entre collègues (voir [ce qui s'est activé sur Team en décembre](/ressources/guides/claude-ia#nouveautes-team)).",
            "**Mettre le contexte dans le projet, pas dans la conversation.** Une conversation ne voit pas les autres conversations du projet : ce qui doit servir à toute l'équipe va dans les documents du projet. Nommez les fichiers clairement, « grille-tarifaire-2026.pdf » plutôt que « doc1.pdf ».",
            "**Isoler la mémoire des projets sensibles.** Chaque projet a sa propre mémoire, mais Claude y mêle par défaut la mémoire de vos conversations hors projet, et ce qu'il retient dans le projet peut ressortir ailleurs si la mémoire est activée. Pour un projet RH ou un dossier client confidentiel, désactivez « Use account memory » dans les réglages du projet.",
            "**Donner la source, puis demander.** Joignez le contrat, la fiche produit ou l'export, et demandez à Claude de citer le passage qui fonde sa réponse : une réponse sans passage cité se traite comme un brouillon.",
            "**Relire les chiffres, les noms et les dates avant tout envoi.** La règle à afficher : ce qui sort de l'entreprise est relu par une personne, et c'est elle qui signe.",
            "**Savoir ce qui ne se colle jamais.** Données de santé, identifiants et mots de passe, pièces d'un dossier RH, informations couvertes par un accord de confidentialité client. La liste tient sur une page : c'est la charte d'usage, et le [kit conformité et administration de Claude](/ressources/outils/kit-conformite-claude-entreprise) en donne un modèle.",
            "**Noter le temps gagné dès le premier mois.** Un tableur partagé avec cinq colonnes suffit : la date, la tâche, le temps qu'elle prenait sans Claude, le temps avec, et ce qu'il a fallu corriger. La dernière colonne est la plus utile : elle dit quelles tâches confier et lesquelles reprendre."] },
        { p: "Pour la sensibilisation, une heure sur le poste de chacun vaut mieux qu'une matinée de présentation : un quart d'heure sur la charte, une demi-heure pendant laquelle chaque personne crée son premier projet sur une tâche de sa semaine, un quart d'heure pour partager ce qui a marché." },
        { p: 'Sur Team et Enterprise, les projets qui servent se partagent ensuite, en lecture ou en écriture. Si vous voulez une session construite sur vos tâches, notre [formation Claude](/formations/claude) part de vos dossiers ; pour une très petite équipe, la section [Claude pour une TPE](#claude-tpe) va plus vite.' },
        { forme: 'document', t: 'Recevez le kit conformité et administration de Claude', textes: [
            "Un PDF de 19 pages, envoyé en pièce jointe : une fiche de dix cases à cocher avant d'inviter l'équipe, les réglages un par un avec leur menu (approbation automatique, navigateur, tâches planifiées, accès aux ordinateurs, connecteurs, modules), ce qui demande Enterprise, ce que deviennent vos données, une page de règles à faire signer, un registre des usages à remplir, huit questions avant un usage sensible, cinq questions à votre prestataire et les dates de l'AI Act."], couverture: 'Conformité et administration de Claude', lien: ['Recevoir le kit', '/ressources/outils/kit-conformite-claude-entreprise'] }] },
    { id: 'faire-seul-se-faire-accompagner', h2: 'Faire seul, se faire accompagner ou faire faire',
      corps: [
        { p: "Trois options existent. Aucune n'est meilleure dans l'absolu : le bon choix dépend de ce qui vous manque." },
        { p: "**Faire seul** marche quand le besoin est simple et que quelqu'un a du temps : moins de cinq personnes, de la rédaction et de la synthèse, aucune donnée sensible, aucun connecteur métier. Nos guides gratuits, la [checklist des 90 jours](/ressources/outils/checklist-90-jours-claude) et les guides détaillés suffisent. Si c'est votre cas, nous vous le dirons." },
        { p: "**Se faire accompagner** sert quand vous savez où aller mais pas dans quel ordre, ou quand l'équipe doit monter en compétence. C'est le rôle d'un [consultant IA indépendant](/services/consultant-ia-claude) (état des lieux, cas d'usage chiffrés, feuille de route, règles d'usage) ou d'une [formation Claude](/formations/claude) construite sur vos propres tâches plutôt que sur un catalogue." },
        { p: "**Faire faire** se justifie quand Claude doit [lire ou écrire dans votre CRM](/services/crm-scoring-routing), votre ERP ou votre messagerie, quand il faut un plugin privé diffusé par groupe, ou quand personne en interne n'a le temps. C'est l'[intégration de Claude en entreprise](/services/integration-claude) : offre, connecteurs, consignes partagées, charte et référent formé, livrés et documentés." },
        { p: "Dans les trois cas, le premier pas peut être l'[audit IA gratuit](/audit-ia-pme) : 45 minutes pour savoir laquelle de ces voies vous concerne, y compris quand la réponse est « faites-le vous-même »." }] },
    { id: 'ce-que-chaque-option-demande', h2: "Ce que chaque option demande, et ce qu'elle coûte",
      corps: [
        { table: { tetes: ['Option', 'Le bon choix si', 'Ce que ça coûte', 'Ce que vous gardez'], lignes: [
              [
                'Faire seul',
                "Moins de cinq personnes, rédaction et synthèse, aucune donnée sensible, quelqu'un a du temps",
                'Les licences et le temps du référent ; les guides, la checklist et le pack de skills sont gratuits',
                'La compétence, tant que le référent reste'],
              [
                'Installation de Claude Team',
                "Dix personnes au plus, aucun logiciel à relier, personne n'a le temps de tout régler",
                `${INSTALLATION}, prix fixe, licences en plus`,
                "Des comptes réglés, une page de règles d'usage, trois skills"],
              [
                'Conseil',
                'Vous ne savez pas par où commencer ni dans quel ordre ; plusieurs services sont concernés',
                'Un devis, dès 2 000 € HT ; cadrage facultatif à 999 € HT pour 10 heures',
                "Une feuille de route chiffrée et une charte d'usage"],
              [
                'Formation',
                "L'outil est en place mais peu ou mal utilisé",
                '10 heures pour 2 000 € HT ou 20 heures pour 4 000 € HT, par session, via Akigora (Qualiopi)',
                'Des équipes autonomes sur leurs propres cas'],
              [
                'Intégration',
                'Connecteurs vers vos outils, plugin privé, données sensibles, personne de disponible en interne',
                'Un devis, dès 2 000 € HT ; cadrage facultatif à 999 € HT pour 10 heures',
                'Comptes, configuration, consignes, documentation']] } },
        { p: 'Prix Waimia hors taxes, publics sur la page tarifs. Licences Claude en sus, payées directement à Anthropic.' }] },
    { id: 'six-cas-ou-vous-n', h2: "Six cas où vous n'avez pas besoin de Waimia",
      corps: [
        { forme: 'cocher', liste: [
            'Vous êtes moins de cinq, sans connecteur métier, et vos usages sont la rédaction et la synthèse : Team Standard, nos guides gratuits et la checklist suffisent.',
            "Vous cherchez un ou deux skills personnels : le pack gratuit de [huit skills prêts](/ressources/outils/pack-skills-claude-pme) et une demi-journée font l'affaire.",
            "Un développeur relit déjà chaque changement et vos secrets sont protégés : la formation gratuite d'Anthropic sur Claude Code et le guide dédié suffisent pour démarrer.",
            'Vous faites trois decks par an avec un modèle PowerPoint propre : une offre Team et une prise en main suffisent pour Claude Design.',
            "La tâche visée revient moins d'une fois par mois : le gain ne couvrira pas la mise en place.",
            "Votre vrai sujet est un process mal défini : écrivez-le d'abord, l'outil viendra après."], signe: 'non' }] },
    { id: 'du-premier-rendez-vous-a', h2: "Du premier rendez-vous à l'équipe autonome",
      corps: [
        { p: 'Cinq étapes, chacune avec un livrable que vous gardez, même si vous arrêtez après.' },
        { forme: 'marches', liste: [
            { t: 'Audit gratuit de 45 minutes', p: [
                '**Gratuit.** Vos usages actuels, vos données, vos outils. On vous dit si Claude est le bon outil, quelle offre prendre et si vous avez besoin de nous. Parfois, la réponse est non.'] },
            { t: "Sprint de cadrage, si le périmètre est flou", p: [
                "**999 € HT, 10 h.** Cartographie des cas d'usage, choix du cas pilote, un premier résultat essayé sur vos données, la suite chiffrée. L'installation de Claude Team est au même prix, mais c'est un autre travail : elle met les comptes en service."] },
            { t: 'Pilote en conditions réelles', p: [
                "**Dès 2 000 € HT, sur devis.** Configuration de l'organisation, consignes et skills du cas pilote, connecteurs en lecture seule si besoin, mesure avant et après."] },
            { t: 'Formation et référent', p: [
                "**Sur vos cas réels.** Les personnes qui vont s'en servir apprennent sur ce qui vient d'être construit. Un référent interne sait modifier les consignes et ajouter un cas."] },
            { t: 'Mesure et décision', p: [
                '**Avant de renouveler.** Usage par siège, quota consommé, temps gagné. On ajuste les sièges, on étend à un deuxième cas ou on arrête. Vous gardez les accès et la documentation.'] }] },
        { forme: 'document', t: 'Claude change chaque mois. Recevez seulement ce qui touche une PME.', textes: [
            "Une lettre courte, une fois par mois au plus, quand une offre, un prix, un réglage d'administration ou une règle de données change : ce que ça change pour vous, avec la source."], couverture: 'La lettre Waimia', lien: ["S'abonner", '#pied-email'] }] },
    { id: 'suites', h2: 'Pour aller plus loin',
      affiches: [
        { href: '/services/integration-claude', titre: 'Intégration de Claude en entreprise', raison: 'Offre, connecteurs, consignes partagées, charte et référent formé, livrés et documentés.' },
        { href: '/formations/claude', titre: 'Formation Claude et agents IA', raison: "Trois niveaux, de l'application à Claude Code, sur les tâches réelles de vos équipes." },
        { href: '/ressources/comparatifs/claude-vs-chatgpt-pme', titre: 'Claude ou ChatGPT pour une PME', raison: "Les critères pour choisir entre les deux avant de déployer l'un ou l'autre." }] },
    { id: 'questions', h2: 'Déployer Claude en PME : les questions des acheteurs',
      questions: [
        { q: 'Comment déployer Claude dans une PME, concrètement ?', r: [
            "En partant d'un process, pas de l'outil. Choisissez une tâche répétée chaque semaine, à faible risque et mesurable, et notez le temps qu'elle prend aujourd'hui. Ouvrez des comptes professionnels (Team dès deux personnes) avec une règle d'usage écrite, donnez à Claude le contexte nécessaire, puis mesurez après quatre à six semaines.",
            "Une fois ce premier cas tenu, formez l'équipe et étendez à un deuxième usage. Le plan des 90 jours, plus haut, détaille chaque étape."] },
        { q: 'Combien coûte Claude pour une PME, tout compris ?', r: [
            "Quatre postes : les sièges, l'usage au-delà du quota, le temps interne de mise en place, et l'[accompagnement](/ressources/guides/accompagnement-ia-pme) si vous en prenez un. En décembre 2026, Anthropic affiche en France Team Standard à 21,60 € par siège et par mois à l'année (25,25 € au mois), TVA comprise.",
            "Le détail des offres est dans notre guide des prix de Claude ; trois budgets calculés pour 5, 15 et 40 personnes sont dans le guide d'achat en PDF."] },
        { q: 'Quelle offre Claude choisir pour une petite équipe ?', r: [
            "Dès deux personnes qui mettent des documents de travail dans Claude, Team plutôt que des comptes Pro individuels : conditions commerciales (pas d'entraînement sur vos données par défaut), administration et authentification unique. Premium seulement pour les profils intensifs. Enterprise quand il faut provisionner les comptes, auditer les accès et régler la rétention.",
            "Si vos données doivent rester en Europe, aucune de ces offres ne convient : il faut faire tourner Claude chez Amazon Bedrock ou Google Cloud, réglé pour l'Union européenne. L'application de bureau peut s'y brancher."] },
        { q: 'Claude Enterprise (Claude entreprise) : est-ce utile à une PME ?', r: [
            "Souvent, Team suffit : l'offre s'ouvre dès 2 sièges. Claude Enterprise se justifie quand il faut provisionner les comptes, auditer les accès et régler la rétention. En décembre 2026, Anthropic l'affiche en dollars, hors taxes : 20 $ par siège et par mois à l'année, plus l'usage au tarif de l'API.",
            "La comparaison de Team et d'Enterprise, chiffrée pour 40 personnes, est dans notre guide d'achat en PDF."] },
        { q: 'Claude Cowork existe-t-il encore ?', r: [
            "Oui, sous une autre forme. Cowork, l'agent de Claude qui exécute des tâches dans vos fichiers et vos outils, est désormais intégré à Claude. Anthropic l'a annoncé le 16 septembre 2026. Sur Team, la bascule s'est faite d'office le 1er décembre, sauf refus du propriétaire du compte ; sur Enterprise, un administrateur l'active.",
            "Le nom Cowork reste dans l'aide officielle et dans les réglages d'administration, et ses fonctions demeurent : tâches, dossiers locaux de confiance, tâches planifiées, réglage d'autonomie. Notre guide dédié explique où retrouver chacune."] },
        { q: 'Faut-il un profil technique pour déployer Claude ?', r: [
            "Non pour les premiers usages : rédaction, synthèse, tâches sur des fichiers. Il faut surtout quelqu'un qui connaît le métier et sait décrire un résultat attendu. Un profil technique devient utile pour brancher un connecteur à un outil interne, construire un plugin privé ou utiliser Claude Code. À ce stade, se faire accompagner va plus vite que d'apprendre en production."] },
        { q: "Par quel cas d'usage commencer ?", r: [
            "Celui qui coche trois cases : un volume répété chaque semaine, un risque faible en cas d'erreur, un résultat qu'on sait mesurer. Les comptes rendus de réunion, le tri des e-mails entrants, la première réponse au support, la synthèse de documents et l'extraction de données de factures sont de bons candidats.",
            "Gardez pour plus tard les envois au nom de quelqu'un, et pour vous les paiements et les décisions irréversibles."] },
        { q: 'Nos données sont-elles protégées, et restent-elles en Europe ?', r: [
            "Sur Team, Enterprise et l'API, Anthropic n'entraîne pas ses modèles sur vos données par défaut, et un DPA est disponible. Sur Free, Pro et Max, cela dépend d'un réglage de chaque utilisateur.",
            "Avec un compte Claude, elles sont stockées aux États-Unis. Elles peuvent rester en Europe si Claude tourne chez Amazon Bedrock ou Google Cloud, ou dans Microsoft Copilot avec le bon réglage, possible depuis le 9 décembre 2026. Autre point : l'historique local de Cowork échappe à la rétention gérée par les administrateurs."] },
        { q: 'Combien de temps avant de voir un résultat ?', r: [
            "Sur un cas bien choisi, un premier gain se mesure après quatre à six semaines d'usage réel, à condition d'avoir noté le temps passé avant. Le plan ci-dessus compte 90 jours pour passer d'un premier cas à un usage d'équipe, gouverné et mesuré."] },
        { q: 'Faut-il former les équipes ?', r: [
            "Oui, c'est ce qui décide de l'adoption. Une demi-journée pour les bons réflexes (formuler une demande, vérifier une réponse, savoir ce qu'on ne colle jamais) et un référent interne qui répond aux questions et tient les consignes partagées. Pour les développeurs, Anthropic propose une formation gratuite à Claude Code (Claude Academy).",
            "Pour une équipe métier, une formation sur ses propres tâches s'oublie moins vite qu'un exemple générique."] },
        { q: 'Quelles bonnes pratiques pour utiliser Claude en PME ?', r: [
            "Un projet Claude par tâche récurrente, avec ses documents et ses instructions ; la mémoire du compte désactivée sur les projets sensibles ; une source jointe à chaque demande, avec le passage cité ; une relecture humaine de ce qui sort de l'entreprise ; une charte d'une page.",
            "Notez aussi, dès le premier mois, le temps gagné et ce qu'il a fallu corriger, tâche par tâche."] },
        { q: 'Quelle différence entre skills, plugins et connecteurs ?', r: [
            "Un skill est une procédure écrite que Claude charge quand la tâche s'y prête : votre façon de chiffrer un devis ou de relancer un impayé. Un connecteur relie Claude à un outil (CRM, messagerie, stockage) par le protocole MCP.",
            "Un plugin est le paquet qui regroupe skills, connecteurs et sous-agents pour les diffuser à une équipe ; en Team et Enterprise, l'administrateur choisit qui le reçoit. Chacun a son guide détaillé."] },
        { q: 'Claude ou ChatGPT pour une PME ?', r: [
            "Les deux font l'essentiel du travail de bureau. La différence se joue sur vos outils, vos règles de données et l'usage visé : rédaction, analyse, code, tâches dans des fichiers. Choisissez sur un cas réel, testé deux semaines par les personnes concernées, plutôt que sur un classement.",
            'Notre comparatif Claude ou ChatGPT pour une PME pose les critères ; ici, on part du principe que vous avez retenu Claude.'] },
        { q: 'Intégrateur, consultant ou formation : que choisir ?', r: [
            "Cela dépend de ce qui vous manque. Si vous savez quoi faire mais pas comment le brancher, c'est de l'intégration. Si vous ne savez pas encore par où commencer ni dans quel ordre, c'est du conseil. Si l'outil est en place mais peu utilisé, c'est de la formation.",
            'Et si vous êtes moins de cinq, sans connecteur métier ni donnée sensible, nos guides gratuits et la checklist des 90 jours suffisent souvent.'] },
        { q: 'Qui fait quoi si Waimia déploie Claude chez nous ?', r: [
            `Nous commençons par un audit gratuit de 45 minutes. Dix personnes au plus et aucun logiciel à relier ? Nous installons Claude Team pour ${INSTALLATION}, à prix fixe. Pour un système relié à vos outils, c'est un devis, dès 2 000 € HT ; si son périmètre est flou, un cadrage facultatif de 10 heures, au même prix que l'installation, vous laisse un premier résultat essayé et la suite chiffrée. Après la livraison, une évolution se paie 99 € HT de l'heure.`,
            'Vous gardez les comptes, la configuration, les consignes et la documentation : vous pouvez changer de prestataire.'] },
        { q: 'Comment mesurer le retour sur investissement ?', r: [
            "En notant, avant de déployer, le temps passé et le taux d'erreur sur le cas pilote, puis en comparant après quatre à six semaines d'usage réel. Le gain se lit en heures rendues, en délais raccourcis et en tâches qui ne reviennent plus. Mettez-le en face du coût complet : sièges, usage, temps de mise en place.",
            'Le calculateur de ROI de Waimia donne un ordre de grandeur avant même de commencer.'] },
        { q: 'Quel abonnement Claude choisir pour une TPE ?', r: [
            "Pour du travail d'entreprise à deux personnes ou plus, Team : 21,60 € par siège et par mois à l'année, 25,25 € au mois, TVA comprise, 2 sièges au minimum, avec les conditions commerciales d'Anthropic. Un siège Premium (108 € à l'année, 126,28 € au mois) convient à un gros utilisateur. Max reste un compte individuel sous conditions grand public."] },
        { q: 'Combien coûte Claude pour une TPE de cinq personnes ?', r: [
            "Cinq sièges Team Standard coûtent 108 € par mois à l'année (5 × 21,60 €) ou 126,25 € au mois, TVA comprise. Si l'un des cinq prend un siège Premium, le total passe à 194,40 € à l'année (4 × 21,60 € + 108 €). Calcul de Waimia à partir de la page tarifs française d'Anthropic."] }] },
    { id: 'sources',
      sources: [
        ['Anthropic, page tarifs de Claude en France, lue le 25 décembre 2026', 'https://claude.com/fr/pricing'],
        ['Anthropic, Cowork is now Claude', 'https://claude.com/blog/cowork-is-now-claude'],
        ["Centre d'aide Claude, Claude Cowork and chat are one Claude", 'https://support.claude.com/en/articles/16761823'],
        ["Centre d'aide Claude, Cowork sur les offres Team et Enterprise", 'https://support.claude.com/en/articles/13455879'],
        ["Centre d'aide Claude, plugins", 'https://support.claude.com/en/articles/13837440'],
        ['Anthropic, Agent Skills (documentation développeurs)', 'https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview'],
        ["Anthropic, documentation Claude Code : vue d'ensemble", 'https://code.claude.com/docs/en/overview'],
        ['Anthropic, documentation Claude Code : coûts', 'https://code.claude.com/docs/en/costs'],
        ['Anthropic, documentation Claude Code : sécurité', 'https://code.claude.com/docs/en/security'],
        ["Centre d'aide Claude, Claude Design", 'https://support.claude.com/en/articles/14604416'],
        ['Anthropic, conformité régionale et résidence des données', 'https://claude.com/regional-compliance'],
        ['Anthropic, confidentialité : lieu de stockage des données', 'https://privacy.claude.com/en/articles/7996890'],
        ['Anthropic, mise à jour des conditions grand public', 'https://www.anthropic.com/news/updates-to-our-consumer-terms'],
        ["Centre d'aide Claude, notes de version", 'https://support.claude.com/en/articles/12138966-release-notes'],
        ['Anthropic, Claude for Small Business, annonce du 13 mai 2026, lue le 6 octobre 2026', 'https://www.anthropic.com/news/claude-for-small-business'],
        [
          'Claude Academy, installer le plugin Claude for Small Business, lu le 6 octobre 2026',
          'https://academy.claude.com/tutorials/how-to-install-the-claude-for-small-business-plugin'],
        [
          'Anthropic, Claude Help Center, « How can I create and manage projects? », lu le 30 novembre 2026',
          'https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects'],
        ['Anthropic, Claude Help Center, « What are projects? », lu le 30 novembre 2026', 'https://support.claude.com/en/articles/9517075-what-are-projects'],
        [
          "Centre d'aide Claude, What is the Team plan ? (minimum deux membres, 150 sièges, quota par siège), lu le 15 octobre 2026",
          'https://support.claude.com/en/articles/9266767'],
        [
          "Centre d'aide Claude, Get started with the Team plan (adresse e-mail professionnelle, pas d'usage individuel), lu le 15 octobre 2026",
          'https://support.claude.com/en/articles/9267247'],
        [
          "Anthropic, conditions grand public pour l'Espace économique européen et la Suisse (en vigueur au 8 octobre 2025), clause « Non-commercial use only », lues le 15 octobre 2026",
          'https://www.anthropic.com/legal/consumer-terms'],
        [
          'Anthropic, documentation Claude for Excel (offres, limites, bonnes pratiques), lue le 15 octobre 2026',
          'https://claude.com/docs/office-agents/excel'],
        [
          "CNIL, questions-réponses sur l'utilisation d'un système d'IA générative (18 juillet 2024), lues le 15 octobre 2026",
          'https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative']] },
    { id: 'cloture', h2: 'Vous savez par où commencer. Cadrons votre premier cas.',
      p: [
        "L'audit de 45 minutes est gratuit. On part de vos tâches, de vos données et de vos outils, et vous recevez sous trois jours ouvrés une cartographie écrite et un ou deux chantiers classés. Sans engagement."],
      boutons: [["Réserver l'audit gratuit", '/contact?offer=audit-ia-pme&intent=audit'], ['Faire déployer Claude par Waimia', '/services/integration-claude']],
      minutes: 45 },
  ],
};
