// textes/actualite-long.mjs : /blog/gemini-agent-minis-workspace-pme. Importé tel quel par gen/scenes/guide-importe.mjs depuis la page servie, mise à jour le 2026-12-11. Mot pour mot : aucune phrase n'a été écrite.
// Faits, ressource et dates repris à la main le 25/12/2026, d'après la page servie : un nouvel import les effacerait.
// Ce que le modèle remplit seul : affiche et sa place, teinte, corps du titre, durée, date, onglets, ressource du milieu, affiches et raisons de la suite, pages voisines.
// À DÉCIDER · titre de 72 signes : « Ce que l'aide administrateur dit, et ce qui concerne une PME en Business »
export default {
  page: { modele: 'actualite', route: '/blog/gemini-agent-minis-workspace-pme', title: 'Gemini agent et minis Workspace : le guide PME', ressource: 'grille-cadrage-agent-ia', theme: 'agents', publie: '2026-12-11', maj: '2026-12-25', affiche: 'gemini-agent-porte-cle' },
  faits: [],
  sections: [
    { id: 'heros',
      h1: "Gemini agent et minis dans Google Workspace : ce qu'une PME doit décider avant d'activer",
      lede: "Gemini agent et minis dans Workspace : qui y a accès, mini personnel ou d'équipe, réglages admin à trancher avant d'activer, et quand s'abstenir." },
    { id: 'reponse', h2: 'Gemini agent et minis : ce que Google a lancé le 9 décembre 2026',
      reponse: "Le 9 décembre 2026, Google a intégré le Gemini agent aux applications Google Workspace (Gmail, Docs, Sheets, Slides, Drive, Chat) et lancé en préversion les minis, des agents spécialisés qui travaillent soit sous l'identité d'un salarié, soit avec leur propre compte Workspace.",
      corps: [
        { p: "Le déploiement commence par les nouveaux clients Business Standard et Business Plus ; les clients existants suivent dans les semaines qui viennent, ou plus tôt par le programme Gemini Beta. Pour une PME, la décision utile porte sur une seule chose : qui aura le droit de créer un mini d'équipe, et avec quels accès. Si Gemini Team est sur votre compte, elle attendra : Google n'y laisse encore créer aucun mini, seul son propre agent y travaille ([aide de Google](https://knowledge.workspace.google.com/admin/generative-ai/gemini-for-business/about-the-gemini-admin-console))." },
        { p: "Je laisserais vos équipes essayer le Gemini agent sur leur propre travail, et je garderais les minis d'équipe fermés tant qu'aucun responsable n'est nommé par mini et que vos partages Drive n'ont pas été relus." },
        { p: "L'aide administrateur de Google le dit elle-même : pendant la bêta, ces agents sont fournis sans engagement de service ni support technique, et ils ne sont pas prévus pour des données sensibles." },
        { p: "L'annonce tient dans [un billet du blog Google Workspace](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace) signé Yulie Kwon Kim et Chandu Thota, complété le même jour par [Sundar Pichai](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/) et par [Thomas Kurian, chez Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent). Le prix des offres Team est sur [la page de Google Cloud](https://cloud.google.com/gemini) : 20 $ par personne et par mois à l'année en Standard, 100 $ en Premium, ou 25 et 125 $ au mois. Pour les nouveaux clients Workspace Business, Google Cloud écrit que l'agent est intégré aux applications, sans module complémentaire." },
        { p: "Google parle d'un déploiement mondial par étapes, sans liste de pays, et le point qui freine une PME française se trouve dans la résidence des données." }] },
    { id: 'aide-admin', h2: "Ce que l'aide administrateur dit, et ce qui concerne une PME en Business",
      corps: [
        { p: "Le billet de Google insiste sur la sécurité : identité vérifiée pour chaque agent, passerelle qui inspecte le trafic vers les outils externes, journaux d'audit, aucun contenu Workspace utilisé pour entraîner les modèles Gemini sans permission explicite. La page [« About the beta »](https://knowledge.workspace.google.com/p/gemini-agent-beta) de l'aide administrateur liste les limites de la préversion." },
        { p: "Une partie d'entre elles porte sur des outils que les éditions Business n'ont pas : le tableau dit, limite par limite, si elle vous touche, d'après [la comparaison des éditions Business de Google](https://knowledge.workspace.google.com/admin/getting-started/editions/compare-business-editions)." },
        { table: { tetes: ['Limite pendant la bêta', 'Business Standard', 'Business Plus'], lignes: [
              ['Ni engagement de service ni support technique ; pas prévu pour les charges critiques', 'Vous concerne', 'Vous concerne'],
              [
                "Activer Gemini Beta active toutes les fonctions bêta du groupe choisi ; la désactiver n'arrête pas les agents existants",
                'Vous concerne',
                'Vous concerne'],
              ['Aucun réglage unique ne coupe tous les agents ; un agent supprimé ne se restaure pas', 'Vous concerne', 'Vous concerne'],
              [
                "Les régions de données ne s'appliquent pas aux agents ni à leurs conversations",
                "Vous concerne si vous avez fixé une région : Business Standard permet une règle de stockage unique pour toute l'organisation, selon [Google](https://knowledge.workspace.google.com/admin/compliance/compare-data-region-features-across-google-workspace-editions)",
                'Vous concerne, pour la même raison'],
              [
                'Google Vault ne couvre ni les tâches, ni les consignes, ni les planifications des agents',
                "Ne vous concerne pas : Vault n'est pas inclus dans Business Standard",
                'Vous concerne : [Vault est inclus dans Business Plus](https://knowledge.workspace.google.com/vault/getting-started/vault-overview)'],
              [
                "La DLP de Workspace n'analyse ni les consignes, ni la mémoire, ni les productions des agents",
                "Ne vous concerne pas : [la DLP de Workspace](https://support.google.com/a/answer/9646351?hl=en) n'existe qu'à partir des éditions Enterprise",
                'Ne vous concerne pas'],
              [
                "L'accès contextuel ne s'applique pas aux actions des agents ; les fichiers chiffrés côté client leur sont illisibles",
                "Ne vous concerne pas : aucune des deux fonctions n'existe en Business, et le [chiffrement côté client](https://knowledge.workspace.google.com/admin/security/about-client-side-encryption) est réservé à Enterprise Plus, Frontline Plus et à l'éducation",
                'Ne vous concerne pas'],
              [
                'Les certifications ISO et SOC ne couvrent pas les agents',
                'Vous concerne si un client ou un contrat les exige',
                'Vous concerne si un client ou un contrat les exige']] } },
        { p: "Pour une PME en Business, trois limites comptent vraiment : l'absence de support, l'impossibilité de tout couper d'un coup, et la résidence des données. Business Plus ajoute Vault. En cliquant sur « activer », vous entrez dans une préversion, pas dans un outil de production." }] },
    { id: 'comparatif', h2: "Mini personnel ou mini d'équipe : ce qui les sépare",
      corps: [
        { p: "Le Gemini agent est l'agent de Google pour le travail : on lui donne un objectif, et il enchaîne seul les étapes d'une application à l'autre, avec une validation avant ce qui sort de l'entreprise. Un mini personnel est un agent spécialisé qui travaille sous l'identité Workspace de son créateur, avec seulement les outils et fichiers que ce salarié lui ouvre." },
        { p: "Un mini d'équipe est un agent spécialisé qui a son propre compte Workspace et démarre sans aucun accès aux données privées. Si la notion d'agent reste floue chez vous, notre [guide pour comprendre ce qu'est un agent IA](/ressources/guides/agent-ia-definition) pose les bases." },
        { p: "Google parle d'un modèle à deux agents, où chacun reçoit l'identité et le périmètre de données de son rôle. Dans l'aide administrateur, les mêmes objets s'appellent « personal agents » et « coworker agents », et c'est sous ces noms que vous les trouverez dans la console." },
        { table: { tetes: ['Critère', 'Mini personnel', "Mini d'équipe"], lignes: [
              ['Identité', 'Celle du salarié qui le crée', 'Un compte Workspace à lui, avec une adresse du type nom@agents.votredomaine, un Drive et un agenda'],
              [
                'Accès au départ',
                'Les outils et fichiers que le salarié lui ouvre, dans la limite de ses propres droits',
                "Aucun : seulement ce qu'on lui partage, dossier Drive ou espace Chat"],
              [
                'Avec qui il travaille',
                'Uniquement son créateur, selon Google Cloud',
                "L'équipe, qui le mentionne avec @ dans Chat ou dans un commentaire Docs ; ses modifications apparaissent sous son nom dans l'historique"],
              [
                'Garde-fous annoncés',
                'Aucun envoi externe sans accord explicite',
                'Responsable humain désigné, inscription au registre des agents, validation humaine avant les actions sensibles'],
              [
                'Réglage administrateur',
                "Création encadrée dans les réglages d'agents de la console",
                'Création [désactivée par défaut dans les organisations Enterprise](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace), activable groupe par groupe'],
              [
                'Calendrier',
                "Après le mini d'équipe : sous dix jours selon Google Cloud, dans les semaines à venir selon le blog Workspace",
                'En cours de déploiement en préversion depuis le 9 décembre']] } },
        { p: "L'annonce montre une adresse en @agents.votredomaine, mais [l'aide de la bêta](https://knowledge.workspace.google.com/p/gemini-agent-beta) précise que choisir un domaine séparé pour ces agents n'est pas encore possible, et qu'un agent créé dans le domaine principal peut entrer en conflit de nom avec un compte utilisateur. Fixez une convention de nommage pour les agents avant le premier mini." }] },
    { id: 'acces', h2: 'Qui y a accès, et quand',
      corps: [
        { p: "Le mini d'équipe est en cours de déploiement en préversion depuis le 9 décembre ; le mini personnel suit, sous dix jours selon Google Cloud, dans les semaines à venir selon le blog Workspace. Pour le Gemini agent, le calendrier dépend de votre édition et de l'ancienneté de votre abonnement." },
        { table: { tetes: ['Votre situation', 'Ce que Google annonce', 'Ce que je ferais'], lignes: [
              [
                'Nouveau client Business Standard ou Business Plus',
                'Gemini agent dans les applications et en version autonome sur le web et le mobile, déploiement progressif depuis le 9 décembre',
                "Décider qui créera des minis. Si Gemini Team est sur le compte, vous avez le temps : la création y est encore fermée."],
              ['Nouveau client Business Starter', 'Gemini agent autonome sur le web et le mobile seulement, pas dans les applications', "Rien d'urgent."],
              [
                'Client existant Business ou Enterprise',
                "Arrivée « dans les semaines à venir », ou plus tôt par le programme Gemini Beta. Selon [l'aide sur Gemini Beta](https://knowledge.workspace.google.com/admin/generative-ai/workspace-with-gemini/turn-access-to-google-workspace-with-gemini-beta-on-or-off), la bêta des agents vise d'abord Business Plus et Enterprise Plus ; Business Standard et Enterprise Standard sont annoncés « bientôt ».",
                "Activer la bêta pour un groupe pilote, jamais pour toute l'organisation."],
              [
                'Équipe sans Workspace, sur Microsoft 365 par exemple',
                "Deux offres nouvelles, de 1 à 200 utilisateurs : Team Standard, 20 $ par mois à l'année, avec un essai gratuit de 30 jours, et Team Premium, 100 $, qui donne [cinq fois le quota hebdomadaire de Team Standard](https://docs.cloud.google.com/gemini-enterprise/client/team)",
                "Comparer avec les abonnements d'IA déjà payés avant d'en ajouter un."]] } },
        { p: "Pour une PME européenne, le point dur reste la résidence des données. Pendant la bêta, les régions de données de Workspace ne s'appliquent ni aux agents ni à leurs conversations, selon [l'aide de Google](https://knowledge.workspace.google.com/p/gemini-agent-beta)." },
        { p: "L'offre Team incluse dans Workspace Business tourne dans la seule région mondiale, d'après [le centre de confidentialité de Workspace](https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub), et la documentation des offres Team annonce un traitement sans contrôle de résidence. Google promet des contrôles de résidence et de conformité supplémentaires pour les organisations réglementées début 2027." },
        { p: "Si un contrat vous oblige à garder les données en Europe, ces agents n'y répondent pas aujourd'hui." },
        { p: "Les limites d'usage des agents sont promotionnelles jusqu'au 31 janvier 2027, selon [la page de Google sur les limites d'usage](https://knowledge.workspace.google.com/admin/generative-ai/workspace-with-gemini/about-ai-usage-limits), et l'aide sur Gemini Beta prévient seulement que ces fonctions pourront être soumises à des limites à leur disponibilité générale. Google n'a pas dit ce qui remplace les limites promotionnelles : ne branchez rien de critique avant février." }] },
    { id: 'identite', h2: "Un mini d'équipe est une identité à gouverner",
      corps: [
        { p: "Un mini d'équipe a une adresse, une boîte, un Drive et un agenda, et il agit sous son propre nom. Pour l'administrateur, c'est un compte de service qui prend des initiatives : il lui faut un propriétaire et une date de revue." },
        { p: "Google Cloud indique que chaque mini a un responsable humain désigné et figure dans un registre des agents ; encore faut-il que quelqu'un consulte ce registre." },
        { p: "Ce qui casse en premier, ce sont vos partages. Un mini d'équipe voit ce qu'on lui partage : si le dossier « Commercial » est ouvert à toute l'entreprise depuis trois ans, le premier salarié qui y ajoute le mini lui ouvre tout le dossier. Avant le premier mini, relisez les dossiers partagés et les espaces Chat de l'équipe pilote." },
        { p: "Le deuxième point fragile, c'est le départ du responsable. Un mini créé par un salarié qui quitte l'entreprise garde ses accès tant que personne ne s'en occupe. Ajoutez une ligne à votre procédure de départ : lister les minis dont la personne est responsable, récupérer les fichiers utiles, puis bloquer leur accès ou les supprimer." },
        { p: "C'est le même réflexe que pour [les comptes d'IA personnels d'un salarié qui part](/blog/comptes-ia-personnels-depart-salarie)." }] },
    { id: 'lundi', h2: 'Lundi matin, côté administrateur Workspace',
      corps: [
        { etapes: [
            "Repérer votre édition, votre date d'abonnement et votre console. Deux consoles coexistent, selon [l'aide de Google](https://knowledge.workspace.google.com/admin/generative-ai/gemini-enterprise/add-and-set-up-gemini-enterprise-business-edition) : la console d'administration Google et la nouvelle console Gemini (gemini.admin.google.com), qui gère l'offre Team incluse dans Workspace Business. La bêta des agents se règle dans la console d'administration Google, menu AI and agents, puis Settings, Gemini in Workspace, panneau Gemini Beta features, avec un compte super-administrateur.",
            "Décider qui crée des minis d'équipe. Google ne précise le réglage par défaut que pour les organisations Enterprise, où [la création est désactivée](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace). Sur une édition Business sans Gemini Team, vérifiez le réglage au lieu de le supposer, et ouvrez-le à un groupe pilote de deux ou trois personnes. Avec Gemini Team, la création de minis n'est pas encore ouverte.",
            "Nommer un responsable par mini, avec une phrase de mission et la liste de ce qu'il a le droit de voir. Si la mission ne tient pas en une phrase, ce sont deux minis, ou aucun.",
            "Nettoyer les partages de l'équipe pilote : dossiers ouverts à toute l'organisation, espaces Chat aux membres périmés.",
            "Laisser les modèles tiers fermés tant que personne n'a lu leurs conditions. Google laisse l'administrateur [ajouter Claude Opus 5.5 et Claude Sonnet 5.5 d'Anthropic, puis les modèles d'OpenAI en préversion](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent) ; sur les offres Team, ces modèles partenaires [demandent d'activer une facturation à l'usage](https://docs.cloud.google.com/gemini-enterprise/client/team).",
            "Mesurer la consommation du pilote avant le 31 janvier 2027, fin des limites promotionnelles, puis seulement décider d'élargir."] },
        { p: "Si vous n'avez pas d'administrateur en interne et passez par un infogérant, demandez-lui si Gemini Beta est activé chez vous et qui peut créer des minis d'équipe, puis faites-vous remettre la liste des agents existants et de leurs responsables." },
        { p: "Côté salariés, une consigne suffit pour commencer : on essaie le Gemini agent sur son propre travail, et on ne partage à un mini que ce qu'on partagerait à un stagiaire arrivé le matin même. Notre [modèle de charte IA pour PME](/ressources/outils/charte-ia-entreprise) donne la trame pour l'écrire." },
        { p: 'Les agents externes, eux, changent de régime le 1er février 2027 : Claude, ChatGPT ou un workflow n8n qui fait lire Gmail à une IA devront passer par les serveurs MCP de Google. Le guide de Gemini donne [la règle, montage par montage](/ressources/guides/gemini#agents-mcp).' }] },
    { id: 'ne-pas-activer', h2: "Ne l'activez pas si…",
      corps: [
        { puces: [
            "un contrat ou un client vous impose de garder les données en Europe : les régions de données ne s'appliquent pas aux agents pendant la bêta ;",
            "vous êtes en Business Plus et vous comptez sur Vault pour produire des échanges lors d'un litige : Vault ne conserve ni les tâches ni les consignes des agents ;",
            'un client exige des certifications ISO ou SOC sur tout ce qui touche ses données ;',
            "personne chez vous n'a le temps de tenir la liste des minis et de leurs responsables."] },
        { p: "Évitez aussi d'activer Gemini Beta pour toute l'organisation d'un coup, de laisser chaque salarié créer son mini d'équipe pour voir, ou de brancher un processus client sur une préversion sans support. Pour un agent qui tourne sur vos données avec des journaux que vous gardez, notre page [agents IA](/services/agents-ia) décrit comment nous travaillons." },
        { p: 'Pour comparer les agents toujours actifs du marché, notre comparatif [Duet, dots, Hermes ou OpenClaw pour une PME](/blog/agents-ia-toujours-actifs-pme) pose les critères.' },
        { p: "Si vos salariés se servent déjà de Gems, Google les remplace par des compétences réutilisables : le guide de Gemini dit [quoi faire de vos Gems avant mars 2027](/ressources/guides/gemini#gems). Pour trier les tâches de votre équipe qui méritent un mini, l'[audit IA gratuit](/audit-ia-pme) passe vos processus en revue." }] },
    { id: 'suites', h2: 'À lire ensuite',
      affiches: [
        { href: '/blog/agents-ia-toujours-actifs-pme', titre: 'Agent IA toujours actif : open source ou propriétaire ?', raison: "Claude Duet, ChatGPT dots, Hermes ou OpenClaw : les missions à confier, le coût par mois, et ce que l'agent ne fait jamais la nuit." },
        { href: '/ressources/guides/gemini', titre: 'Gemini en entreprise : prix, réglages et données', raison: "Ce que coûte Gemini par personne, quatre réglages avant de l'ouvrir à l'équipe, et la règle de Google pour les agents en février 2027." },
        { href: '/blog/comptes-ia-personnels-depart-salarie', titre: "Départ d'un salarié : que faire de ses comptes d'IA personnels", raison: "ChatGPT, Claude, Mistral : ce que deviennent les conversations d'un salarié qui part, les 4 questions à poser avant son départ, ce qu'on ne peut pas exiger." }] },
    { id: 'questions', h2: 'Questions fréquentes',
      questions: [
        { q: "Qu'est-ce qu'un mini dans Google Workspace ?", r: [
            "Un mini est un agent Gemini spécialisé dans une fonction, un rôle ou un projet, que l'on crée en langage courant, sans code. Google l'a lancé en préversion le 9 décembre 2026. Il existe en deux formes : le mini personnel, qui travaille sous l'identité de son créateur, et le mini d'équipe, qui a son propre compte Workspace."] },
        { q: "Quelle différence entre un mini personnel et un mini d'équipe ?", r: [
            "Le mini personnel agit sous l'identité du salarié, n'accède qu'à ce qu'il lui ouvre et ne travaille qu'avec lui. Le mini d'équipe reçoit son propre compte Workspace, une adresse e-mail, un Drive et un agenda, et démarre sans aucun accès aux données privées. L'équipe le sollicite dans Chat ou dans un commentaire Docs, comme un collègue."] },
        { q: "Le Gemini agent est-il inclus dans l'abonnement Google Workspace ?", r: [
            "Pour les nouveaux clients Workspace Business, Google Cloud indique que l'agent est intégré aux applications sans module complémentaire. Business Starter n'a que la version autonome sur le web et le mobile. Les équipes sans Workspace peuvent passer par les nouvelles offres Team, à 20 $ par personne et par mois à l'année en Standard et 100 $ en Premium, d'après Google Cloud."] },
        { q: 'Le Gemini agent et les minis sont-ils disponibles en France ?', r: [
            "Google annonce un déploiement mondial progressif, sans liste de pays. Le frein pour une entreprise européenne est la résidence des données : pendant la bêta, les régions de données de Workspace ne s'appliquent pas aux agents. Google annonce des contrôles de résidence supplémentaires début 2027."] },
        { q: 'Google entraîne-t-il ses modèles sur les données des minis ?', r: [
            "Non, selon Google : le contenu Workspace n'est ni relu par des humains ni utilisé pour entraîner les modèles Gemini sans permission explicite, et Google Cloud précise que les données de l'entreprise ne servent pas à entraîner ou affiner ses modèles."] },
        { q: "Peut-on désactiver tous les minis d'un coup ?", r: [
            "Pas pendant la bêta, selon l'aide administrateur de Google. Désactiver Gemini Beta empêche d'en créer de nouveaux, mais n'arrête pas les agents existants. Il faut bloquer leur accès aux données, puis les supprimer, et un agent supprimé ne se restaure pas."] }] },
    { id: 'sources',
      sources: [
        [
          'Google Workspace Blog, « Welcome to the agentic workspace: introducing the Gemini agent and minis in Google Workspace » (9 décembre 2026), lu le 11 décembre 2026',
          'https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace'],
        [
          'Google, Sundar Pichai, « Bringing the Gemini agent to businesses everywhere » (9 décembre 2026), lu le 11 décembre 2026',
          'https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/'],
        [
          'Google Cloud Blog, Thomas Kurian, « Scaling the Gemini agent for every business » (9 décembre 2026), lu le 11 décembre 2026',
          'https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent'],
        [
          'Google Workspace, aide administrateur, « About the beta: Personal and coworker agent features of Gemini in Workspace », lu le 11 décembre 2026',
          'https://knowledge.workspace.google.com/p/gemini-agent-beta'],
        [
          'Google Workspace, aide administrateur, « Turn access to Google Workspace with Gemini Beta on or off » (mise à jour du 10 décembre 2026), lu le 11 décembre 2026',
          'https://knowledge.workspace.google.com/admin/generative-ai/workspace-with-gemini/turn-access-to-google-workspace-with-gemini-beta-on-or-off'],
        [
          'Google Workspace, aide administrateur, « About AI usage limits » (mise à jour du 10 décembre 2026), lu le 11 décembre 2026',
          'https://knowledge.workspace.google.com/admin/generative-ai/workspace-with-gemini/about-ai-usage-limits'],
        [
          'Google Workspace, « Generative AI in Google Workspace Privacy Hub » (mise à jour du 10 décembre 2026), lu le 11 décembre 2026',
          'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub'],
        [
          'Google Workspace, aide administrateur, « Add & set up Gemini Enterprise - Business edition », lu le 11 décembre 2026',
          'https://knowledge.workspace.google.com/admin/generative-ai/gemini-enterprise/add-and-set-up-gemini-enterprise-business-edition'],
        [
          'Google Cloud Documentation, « Gemini Team Standard and Premium plans », lu le 11 décembre 2026',
          'https://docs.cloud.google.com/gemini-enterprise/client/team'],
        ['Google Cloud, Gemini pour les entreprises (prix des offres Team), lu le 25 décembre 2026', 'https://cloud.google.com/gemini'],
        [
          'Google Workspace, aide administrateur, « About the Gemini Admin console » (création de minis fermée avec Gemini Team), lue le 25 décembre 2026',
          'https://knowledge.workspace.google.com/admin/generative-ai/gemini-for-business/about-the-gemini-admin-console'],
        [
          'Google Workspace, aide administrateur, « Compare Business editions », lu le 11 décembre 2026',
          'https://knowledge.workspace.google.com/admin/getting-started/editions/compare-business-editions'],
        [
          'Google Workspace, aide, « Google Vault » (licences et éditions), lu le 11 décembre 2026',
          'https://knowledge.workspace.google.com/vault/getting-started/vault-overview'],
        [
          'Google Workspace, aide administrateur, « Use Workspace DLP to prevent data loss », lu le 11 décembre 2026',
          'https://support.google.com/a/answer/9646351?hl=en'],
        [
          'Google Workspace, aide administrateur, « About client-side encryption », lu le 11 décembre 2026',
          'https://knowledge.workspace.google.com/admin/security/about-client-side-encryption'],
        [
          'Google Workspace, aide administrateur, « Compare data region features across Google Workspace editions », lu le 11 décembre 2026',
          'https://knowledge.workspace.google.com/admin/compliance/compare-data-region-features-across-google-workspace-editions']] },
  ],
};
