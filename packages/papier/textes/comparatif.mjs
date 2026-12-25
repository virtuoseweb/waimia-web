import { duSite, euros } from '../donnees/code.mjs';
const { CLAUDE_TEAM_SETUP } = await duSite(), INSTALLATION = `${euros(CLAUDE_TEAM_SETUP.price)} HT`;

export default {
  page: { modele: 'comparatif', route: '/ressources/comparatifs/claude-vs-chatgpt-pme', requete: '', title: 'Claude vs ChatGPT en entreprise 2026 : prix, données, outils' },


  sections: [
    { id: 'heros', fond: 'jour, bleu', slug: 'claude-vs-chatgpt-pme-v2-niveau',
      fil: [['Accueil', '/'], ['Comparatifs', '/ressources/comparatifs'], ['Claude vs ChatGPT']],
      h1: 'Claude ou ChatGPT : lequel choisir en entreprise ?',
      lede: "J'installe Claude par défaut, alors méfiez-vous un peu de moi. Le 23 décembre 2026, j'ai relu les pages officielles des deux éditeurs : même prix, même engagement sur vos données. **Voici quatre cas où je vous dirais de prendre ChatGPT**, et ceux où Claude gagne.",
      boutons: [['15 min avec Simon', 'APPEL']],
      mention: "Appel gratuit de 15 minutes : un choix et sa raison, même si c'est « ChatGPT ». L'audit, 45 minutes, couvre toute l'entreprise, compte rendu écrit compris.",
      signature: { nom: 'Simon Beros', maj: 'Mis à jour le 25 décembre 2026', lecture: '11 min de lecture' } },

    { id: 'reponse', fond: 'papier', 
      h2: 'Claude vs ChatGPT : lequel gagne dans votre cas ?',
      reponse: "Claude ou ChatGPT en entreprise : gardez celui que votre équipe ouvre déjà le plus, et passez à l'offre d'équipe. Le prix est le même, 20 dollars par personne et par mois à l'année, hors taxes. ChatGPT gagne pour les images, Microsoft Teams et, sous condition, le stockage en Europe. Claude gagne pour relier votre propre logiciel, même sur téléphone.",
      suite: `Vous partez de zéro ? Prenez Claude, c'est mon avis d'utilisateur : je m'en sers chaque jour et je le trouve meilleur. Pour dix personnes au plus, j'[installe Claude Team](/services/licences-claude-team-enterprise) à prix fixe, ${INSTALLATION}. Relier vos logiciels, c'est [un projet d'intégration](/services/integration-claude), sur devis.`,
      bref: [['Le budget', "Toute l'équipe en Standard, le Premium pour quelques-uns", '#prix'], ['Vos données', 'Le danger vient des comptes personnels', '#donnees'], ['Vos logiciels', 'Cinq à vérifier avant de payer', '#outils'], ['Un doute', 'Deux semaines, trois tâches, 150 dollars', '#essai']],
      sommaire: [['Votre cas', '#peser'], ['Ligne par ligne', '#criteres'], ['Le prix', '#prix'], ['Vos données', '#donnees'], ["Le guide d'achat", '#guide'], ['Vos logiciels', '#outils'], ["L'essai", '#essai'], ['Questions', '#questions']] },

    { id: 'peser', fond: 'pâle', 
      h2: "Europe, images, outil déjà en place : qu'est-ce qui décide chez vous ?",
      intro: "Cochez ce qui est vrai chez vous. Votre équipe a les deux ? Cochez les deux premières lignes. Vous lirez lequel gagne, et pourquoi.",
      criteres: [
        { t: 'Mon équipe utilise déjà ChatGPT', cote: 'ChatGPT' },
        { t: 'Mon équipe utilise déjà Claude', cote: 'Claude' },
        { t: 'Nos données doivent être stockées en Europe', cote: 'ChatGPT, sous condition' },
        { t: "Nous avons besoin d'images", cote: 'ChatGPT', p: 'ChatGPT en crée. Claude dessine des schémas, ni photo ni illustration.' },
        { t: 'Nous voulons un agent qui travaille aussi la nuit', cote: 'ChatGPT', p: "ChatGPT dots est ouvert en France depuis le 2 décembre 2026. Claude Duet n'y est pas encore." },
        { t: 'Notre équipe vit dans Microsoft Teams', cote: 'ChatGPT', p: "ChatGPT y répond quand vous l'appelez ; ces réponses se paient en crédits, en plus de l'abonnement. Claude ne le fait encore que dans Slack." },
        { t: 'Nous voulons relier notre propre logiciel, même sur téléphone', cote: 'Claude', p: 'Une liaison faite pour vous marche aussi sur téléphone avec Claude. Avec ChatGPT, elle reste sur le web.' },
        { t: "C'est Simon qui l'installera", cote: 'Claude', p: "C'est celui que je règle le mieux. Si ChatGPT est déjà chez vous, je travaille avec. Avec un autre prestataire, prenez celui qu'il connaît." }],
      etiquette: 'Ce que cela donne',
      etats: {
        vide: { t: 'Rien de coché : les deux se valent', p: "Regardez alors dans cet ordre, qui est le mien : vos données, vos logiciels, vos équipes." },
        europe: { t: 'Commencez par le stockage', p: "Claude Team stocke aux États-Unis. ChatGPT Business peut proposer l'Europe, au moment de souscrire seulement ; ChatGPT Enterprise, sur devis. [Lisez les limites](#donnees) avant de payer." },
        doublon: { t: "Gardez-en un, celui que l'équipe ouvre le plus", p: "Deux assistants, ce sont deux règles, deux formations et deux contrats. Demandez à chacun lequel il ouvre en premier, puis arrêtez l'autre à la fin de la période payée." },
        garderChatgpt: { t: 'Gardez ChatGPT', p: "Passez à l'offre d'équipe et écrivez la règle. Changer d'assistant coûte en habitudes plus qu'en abonnements." },
        garderClaude: { t: 'Gardez Claude', p: "Même conseil : l'offre d'équipe, une règle écrite, et aucune habitude à changer." },
        garderMais: { t: "Gardez celui de l'équipe, et testez l'autre", p: "Vous cochez aussi un point où l'autre gagne. [Deux semaines d'essai](#essai) diront s'il pèse assez pour changer les habitudes de tous." },
        chatgpt: { t: 'Prenez ChatGPT', p: "Claude ne fait pas, aujourd'hui, ce que vous cochez." },
        claude: { t: 'Prenez Claude', p: "Rien de ce que vous cochez ne tire de l'autre côté." },
        egalite: { t: 'Chacun a un argument', p: "[Deux semaines d'essai](#essai) vous départageront mieux que moi." } },
      apres: ["Vous ne savez pas encore à quoi il servirait ? Commencez par le [diagnostic de maturité IA](/ressources/diagnostics/maturite-ia), en dix questions."] },

    { id: 'criteres', fond: 'papier', 
      h2: 'Prix et engagements identiques : où sont les écarts ?',
      p: ["Cinq écarts peuvent vous faire pencher. Quatre vont à ChatGPT : les images, l'agent permanent, les conversations Teams et le stockage, sous condition. Un va à Claude, celui de votre propre logiciel. Au-delà de 150 personnes, il y en a un sixième : Claude Team s'arrête là, ChatGPT Business va jusqu'à 200."],
      table: { legende: "Ce qu'écrivent les deux éditeurs, relu le 23 décembre 2026", tetes: ['Critère', 'Claude Team', 'ChatGPT Business'], lignes: [
        ['Siège Standard, par mois', "20 $ à l'année, 25 $ au mois", "20 $ à l'année, 25 $ au mois"],
        ['Siège Premium, par mois', "100 $ ou 125 $, pour cinq fois l'usage", '100 $ ou 125 $, sans limite sur cinq heures'],
        ["Taille de l'équipe", 'De 2 à 150 personnes', 'De 1 à 200 personnes'],
        ["Au-dessus, l'offre Enterprise", "20 $ par siège, plus l'usage ; 20 sièges au moins", 'Sur devis'],
        ['Entraînement sur vos données', 'Non par défaut', 'Non par défaut'],
        ['Stockage', 'États-Unis', 'États-Unis, ou une autre région si elle est proposée'],
        ["Création d'images", 'Non, des schémas', 'Oui'],
        ['Agent permanent, en France', 'Claude Duet, pas encore ouvert', 'ChatGPT dots, ouvert'],
        ['Appelé dans vos conversations', 'Dans Slack ; Teams annoncé', 'Dans Slack et Microsoft Teams'],
        ['Connecteur fait pour votre logiciel', 'Web, ordinateur et téléphone', 'Web seulement'],
        ['Outil des développeurs', 'Claude Code, inclus', 'Codex, inclus'],
        ["Ce que j'installe", 'Par défaut', "Sur demande, ou s'il est déjà en place"],
      ], note: "Un siège est l'abonnement d'une personne. Prix publics en dollars, hors taxes : [Anthropic](https://claude.com/pricing), [OpenAI](https://openai.com/business/pricing/). Les prix en euros suivent ; le montant exact, selon votre numéro de TVA, s'affiche au paiement." } },

    { id: 'prix', fond: 'papier', 
      h2: 'Combien coûte une équipe de dix, et faut-il du Premium ?',
      p: ["Dix sièges Standard coûtent 2 400 dollars par an, hors taxes, chez les deux. En euros, depuis la France, le siège payé à l'année s'affiche à 21,60 € par mois chez Claude, TVA comprise ([relevé du 25 décembre 2026](/ressources/guides/claude-fonctionnalites-pme)). Chez ChatGPT, il est à [21 €](https://openai.com/fr-FR/business/pricing/), sans que la page précise la TVA (lue le 23 décembre 2026) : soixante centimes d'écart ne prouvent rien.", "Commencez tous en Standard. Les deux limitent l'usage par tranche de cinq heures et par semaine ; une fois au bout, il faut attendre ou payer des crédits. Après un mois, réservez le Premium à ceux qui s'y cognent souvent."],
      table: { legende: 'Exemple pour dix personnes en siège Standard', tetes: ['Facturation', 'Calcul', 'Par an'], lignes: [
        ["À l'année", '10 personnes × 20 $ × 12', '2 400 $'],
        ['Au mois', '10 personnes × 25 $ × 12', '3 000 $'],
      ] },
      apres: ["Pendant l'essai, payez au mois. Chez OpenAI, un siège ajouté à l'année vous engage jusqu'au terme.", "Le détail est dans [les offres et prix de Claude](/ressources/guides/claude-fonctionnalites-pme), et dans [ce que contient l'offre d'équipe de chaque éditeur](/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme#offres-equipe).", `Reste la mise en place. Pour une équipe de dix sur Claude, comptez ${INSTALLATION}, une fois : l'[installation](/services/licences-claude-team-enterprise) comprend les sièges, la sécurité, les règles d'usage, trois skills et deux heures de prise en main. Relier vos logiciels se chiffre à part, sur devis, dès 2 000 € HT ([mes tarifs](/tarifs)).`] },

    { id: 'donnees', fond: 'papier', 
      h2: "Vos données entraînent-elles l'IA, et où sont-elles stockées ?",
      p: ["Avec une offre d'équipe, ni Anthropic ni OpenAI n'entraînent leurs modèles sur vos données par défaut. Le risque le plus proche est dans vos bureaux : quelqu'un qui colle un devis dans son compte personnel."],
      gestes: [
        { h3: 'Fermez les comptes personnels', p: "Le contrat de l'entreprise ne les couvre pas. Invitez chacun dans l'offre d'équipe. Si l'adresse e-mail est la même, ChatGPT peut [copier l'historique](/ressources/guides/chatgpt-business#migrer) et laisse le compte personnel ouvert ; Claude [en transfère l'essentiel](https://support.claude.com/fr/articles/9267400-deplacer-votre-compte-claude-personnel-vers-une-organisation-team-ou-enterprise), puis ferme ce compte, sans retour. Écrivez ensuite la règle avec mon [modèle de charte IA](/ressources/outils/charte-ia-entreprise)." },
        { h3: 'Coupez le bouton « pouce »', p: "Chez Claude, un pouce levé ou baissé envoie la conversation à Anthropic, qui la garde jusqu'à [cinq ans](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training) et peut entraîner ses modèles avec. Dans Claude Team, le réglage « Rate chats » le retire à toute l'équipe. Chez ChatGPT Business, un pouce [n'autorise pas l'entraînement](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance), sauf accord de votre organisation." },
        { h3: "Pour l'Europe, lisez l'écran de commande", p: "ChatGPT Business y stocke-t-il vos échanges ? La page tarifs d'OpenAI répond non, [son aide répond oui](https://help.openai.com/en/articles/20001418-where-your-chatgpt-business-content-is-stored), si la région vous est proposée. Elle ne se change plus ensuite, et une copie reste un temps aux États-Unis. Côté Claude, un compte stocke vos échanges aux États-Unis. Pour l'Europe, il faut le faire tourner chez [Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-sonnet-5-5.html) ou [Google Cloud](https://docs.cloud.google.com/gemini/platform/resources/data-residency), une installation à part." }],
      marge: [['Un message supprimé', 'Il quitte les serveurs sous 30 jours chez les deux, sauf obligation légale ou de sécurité. Aides des éditeurs, lues le 23 décembre 2026.']] },

    { id: 'guide', fond: 'nuit', 
      h2: "Avant d'acheter Claude, lisez les six erreurs qui coûtent cher",
      p: ["Le guide d'achat donne les prix en euros et dit quelle formule prendre, dans cinq cas. Il calcule trois budgets, pour 5, 15 et 40 personnes, avec une fiche pour faire le vôtre, puis montre ce qu'Anthropic répond aux acheteurs."],
      couverture: "Guide d'achat Claude pour PME",
      champs: ['E-mail professionnel', 'Entreprise (facultatif)'],
      bouton: 'Recevoir le guide Claude',
      mention: 'PDF de 15 pages, envoyé par e-mail.',
      relance: "Simon vous écrit une fois, trois jours plus tard, sauf refus ici ou dans l'e-mail. Aucune liste sans votre accord.",
      refus: "Je préfère que Simon ne m'écrive pas trois jours plus tard." },

    { id: 'outils', fond: 'papier', 
      h2: 'Se relient-ils à votre CRM, votre messagerie, votre logiciel métier ?',
      p: ["Oui pour Google, Microsoft 365, Slack et GitHub, chez les deux. Pour votre CRM (le logiciel qui suit vos clients) et le reste, vérifiez avant de payer : listez vos cinq logiciels clés et cherchez chacun dans les deux catalogues.", "Le vôtre n'y est pas ? Son connecteur, la prise entre lui et l'assistant, se construit. Les deux éditeurs acceptent le même standard ouvert, le protocole MCP. Une prise faite pour l'un peut donc resservir avec l'autre.", "Une différence demeure : ce connecteur marche aussi sur téléphone [chez Claude](https://support.claude.com/en/articles/11175166), et seulement sur le web [chez ChatGPT](https://help.openai.com/en/articles/12584461)."],
      regles: { h3: 'Trois règles avant de connecter quoi que ce soit', l: ['Désignez qui valide chaque connecteur.', 'Il reçoit les droits de sa tâche, et aucun autre.', 'Il commence en lecture seule.'], p: "Un connecteur non vérifié peut glisser des consignes à votre assistant. Les deux éditeurs l'écrivent eux-mêmes." },
      client: { h3: 'Livré chez un client, pour les deux', p: "Chez [Createca](/cas-clients/createca), un centre d'art-thérapie à Bordeaux, l'équipe écrit en français ce qu'elle veut changer sur son site. L'agent le fait, vérifie, puis attend son accord pour publier. Ses consignes se lisent dans Claude comme dans Codex, l'agent d'OpenAI : changer d'éditeur ne ferait pas tout recommencer." } },

    { id: 'essai', fond: 'papier', 
      h2: 'Deux semaines sur vos documents diront lequel répond le mieux',
      p: ["Un classement vieillit vite. En dix jours, les deux éditeurs ont changé de modèle, le 11 puis le 21 décembre 2026. Je ne connais qu'une mesure fiable : vos tâches, vos documents."],
      etapes: [
        { quand: 'Jour 1', t: 'Choisissez trois tâches de la semaine', d: 'Une rédaction, une synthèse, une recherche dans vos fichiers.' },
        { quand: 'Jours 2 et 3', t: 'Préparez dix cas par tâche', d: 'La personne qui fait le travail écrit la bonne réponse. Aucun document sensible.' },
        { quand: 'Semaine 1', t: 'Faites passer les deux', d: 'Mêmes consignes, mêmes documents. Deux ou trois personnes notent.' },
        { quand: 'Semaine 2', t: 'Reliez un logiciel', d: 'En lecture seule, avec un compte à part. L’écart apparaît souvent ici.' },
        { quand: 'Dernier jour', t: 'Décidez et écrivez la règle', d: "Un outil, une offre, une charte. Pour Claude, la suite est dans [mon plan sur 90 jours](/ressources/guides/claude-pme)." }],
      apres: ["À trois personnes, un mois des deux offres coûte 150 dollars hors taxes. C'est peu pour éviter de changer d'outil dans un an.", "Formez ensuite l'équipe sur ses propres cas, avec une [formation Claude](/formations/claude) ou une [formation ChatGPT](/formations/chatgpt). Comptez 2 000 € HT pour 10 heures, par session de huit personnes au plus, via Akigora, organisme certifié Qualiopi."] },

    { id: 'suites', fond: 'rue, jour', 
      h2: "Ensuite : Claude, ChatGPT, ou aucun des deux",
      affiches: [
        { href: '/services/integration-claude', slug: 'integration-claude-v2-guichets', metier: 'agents', arret: 'Claude', court: 'Claude en entreprise', titre: "Agence d'intégration de Claude dans votre entreprise", raison: 'Vous choisissez Claude et voulez le relier à vos logiciels.' },
        { href: '/services/integration-chatgpt-openai', slug: 'integration-chatgpt-openai-prise', metier: 'agents', arret: 'ChatGPT', court: 'ChatGPT en entreprise', titre: 'Intégrer ChatGPT et OpenAI en entreprise, dans vos outils métier', raison: 'Vous gardez ChatGPT, avec des règles et des accès bien réglés.' },
        { href: '/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme', slug: 'chatgpt-claude-gemini-perplexity-pme-chaussures', metier: 'bleu', arret: 'Comparatif', titre: 'ChatGPT, Claude, Gemini ou Perplexity : quelle IA choisir en 2026 pour une PME ?', raison: "Vous travaillez sur Google, ou aucun des deux ne vous convient." }] },

    { id: 'questions', fond: 'papier', 
      h2: 'Claude ou ChatGPT : sept autres questions de dirigeants',
      questions: [
        { q: 'Est-ce que Claude est mieux que ChatGPT ?', r: ["Pour rédiger, résumer ou analyser, aucun ne gagne à tous les coups : l'écart dépend de vos documents et change à chaque nouveau modèle. Pour créer une image, prenez ChatGPT. Pour le code, faites essayer [Claude Code](/ressources/guides/claude-code-entreprise) et Codex à vos développeurs, sur votre propre projet."] },
        { q: 'Combien coûte Claude pour une équipe de 40 personnes ?', r: ["9 600 dollars par an en siège Standard, hors taxes (40 × 20 × 12). La même équipe en Premium coûterait 48 000 dollars. D'où mon conseil : du Standard pour tous, puis quelques Premium."] },
        { q: 'Claude et ChatGPT respectent-ils le RGPD ?', r: ["Cela dépend de ce que vous y mettez : aucun outil n'est conforme à lui seul. Les deux éditeurs proposent un contrat de sous-traitance, à faire relire par votre juriste ou votre délégué à la protection des données. Mes repères sont dans [conformité AI Act et RGPD](/conformite-ia)."] },
        { q: 'Comment passer de ChatGPT à Claude ?', r: ["Pour la mémoire, Claude fournit une consigne à coller dans ChatGPT. Vous recopiez ensuite la réponse dans Claude ([mode d'emploi](https://support.claude.com/en/articles/12123587), fonction encore expérimentale). Vos conversations, elles, ne suivent pas. Gardez l'ancien accès le temps de récupérer ce qui compte."] },
        { q: 'Faut-il utiliser les deux ?', r: ["Je ne le conseille pas à une PME. Un seul assistant bien encadré et relié à vos logiciels rend plus de services que deux abonnements sans règle."] },
        { q: 'Et les agents permanents, Claude Duet et ChatGPT dots ?', r: ["C'est un second choix, à faire après celui de l'assistant. Au 23 décembre 2026, seul ChatGPT dots est ouvert aux entreprises françaises. Je les oppose point par point dans [Claude Duet vs ChatGPT dots](/ressources/comparatifs/claude-duet-vs-chatgpt-dots)."] },
        { q: 'Et Copilot ou Gemini ?', r: ["Ils se posent si toute l'entreprise vit déjà dans Microsoft 365 ou dans Google Workspace. J'ai écrit [ce que paie une PME pour Microsoft 365 Copilot](/blog/microsoft-365-copilot-avis-prix), et [ce que fait Gemini en entreprise](/ressources/guides/gemini)."] }] },

    { id: 'cloture', fond: 'nuit', 
      h2: 'Choisissez celui que vous saurez encadrer',
      p: ["La différence se fera chez vous, avec une offre d'équipe, une charte, et quelqu'un à qui poser ses questions."],
      boutons: [['Recevoir le guide Claude', '#guide'], ['15 min avec Simon', 'APPEL']],
      mention: "PDF de 15 pages, par e-mail. Vous penchez pour ChatGPT, ou pour aucun des deux ? Prenez plutôt l'appel, gratuit, de 15 minutes." },
  ],
};
