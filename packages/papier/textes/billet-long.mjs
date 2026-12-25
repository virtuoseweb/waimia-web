// textes/billet-long.mjs : /blog/ai-act-pme-utilisatrice-ia. Importé tel quel par gen/scenes/billet-importe.mjs depuis l'article servi, mis à jour le 2026-12-20.
// Faits, ressource et dates repris à la main le 25/12/2026, d'après la page servie : un nouvel import les effacerait.
// Ce que le modèle remplit seul : affiche, teinte, nom de l'arrêt, titre court, durée, date, sommaire, ressource du milieu, affiches et raisons du quai, correspondances, clôture.
// Décidé à la main, trois champs : requete ; heros.bande, la phrase qui dit ce que montre l'affiche ; reponse.bref, les trois repères de la page servie, ramenés de cinquante mots à vingt-cinq (le détail coupé est redit dans le corps). Tout le reste est mot pour mot celui de la page servie.
export default {
  page: { modele: 'billet', route: '/blog/ai-act-pme-utilisatrice-ia', requete: 'ai act pme', title: 'AI Act et PME : vos obligations avec ChatGPT ou Claude', ressource: 'charte-ia-entreprise', theme: 'conformite', publie: '2026-10-16', maj: '2026-12-23', affiche: 'ai-act-pme-utilisatrice-conductrice' },
  faits: [],
  sections: [
    { id: 'heros', h1: 'AI Act et PME : vos obligations avec ChatGPT ou Claude',
      lede: "L'AI Act s'applique aux PME : aucune taille d'entreprise n'en est exemptée.",
      bande: "Une usine a fabriqué la voiture, vous la conduisez. L'AI Act fait la même différence : l'éditeur de l'outil est le fournisseur, vous êtes le déployeur." },
    { id: 'reponse', h2: 'Une PME a trois choses à faire, pas trente',
      reponse: "Pour une PME qui utilise ChatGPT ou Claude, l'AI Act demande de former les salariés à l'outil, de signaler certains contenus générés, et de ne pas confier un tri de CV ou une évaluation de salariés à une IA sans cadre.",
      bref: [
        "**Former** : depuis le 2 février 2025, vous prenez des mesures pour développer la maîtrise de l'IA de votre personnel ([article 4](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4)). Aucun certificat n'est nécessaire.",
        "**Signaler** : depuis le 2 août 2026, un hypertrucage et certains textes publiés pour informer le public se signalent ([article 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50)).",
        "**Encadrer** : trier des CV ou évaluer des salariés avec une IA relève du haut risque ([annexe III](https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3)). Vos obligations commencent le 2 décembre 2027 ([article 26](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26))."],
      corps: [
        { p: "Le marquage CE et la documentation technique restent à la charge de l'éditeur. Une PME qui utilise ChatGPT ou Claude tels quels est un déployeur au sens de l'[article 3](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-3) de l'AI Act : elle utilise un système d'IA sous sa propre autorité, dans un cadre professionnel." },
        { p: "Elle devient fournisseur si elle développe un système, ou le fait développer, et le met en service sous son nom, ou si elle change la destination d'un outil de sorte qu'il devienne à haut risque. Le texte de référence est le règlement (UE) 2024/1689 dans sa version consolidée du 27 juillet 2026, qui intègre l'omnibus IA." },
        { p: "Rien de ce qui suit n'est un avis juridique : pour qualifier un usage précis, adressez-vous à un avocat ou à votre délégué à la protection des données." }] },
    { id: 'votre-role', h2: 'Votre rôle : déployeur, sauf deux bascules',
      corps: [
        { p: "Selon l'[article 3](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-3), le fournisseur développe un système d'IA, ou le fait développer, et le met sur le marché ou en service sous son propre nom ou sa propre marque, à titre payant ou gratuit. Le déployeur utilise un système d'IA sous son autorité, sauf pour une activité personnelle non professionnelle." },
        { p: "Ouvrir un compte ChatGPT ou Claude pour votre équipe, c'est être déployeur de cet outil." },
        { p: "Deux situations vous rapprochent du rôle de fournisseur, et ce sont les deux que je surveille en priorité. Vous faites développer un système, par exemple un assistant branché sur l'API d'un modèle, et vous le mettez en service sous votre nom." },
        { p: "Ou vous modifiez la destination d'un système qui n'était pas à haut risque, y compris un outil généraliste, pour qu'il le devienne : l'[article 25](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-25), paragraphe 1, point c, vous traite alors comme fournisseur. Dans les deux cas, la qualification exacte revient à un juriste ; c'est ma lecture du texte." },
        { p: "Le [calendrier complet](#calendrier) est en fin d'article ; les sanctions et le détail des obligations suivent plus bas. Ici, on part de ce que votre équipe fait réellement avec ChatGPT ou Claude, et l'on dit, pour chaque usage, ce que le texte demande." }] },
    { id: 'article-4', h2: "Ce qui vaut pour tous vos usages : l'article 4",
      corps: [
        { p: "L'[article 4](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4) demande aux fournisseurs et aux déployeurs de prendre des mesures pour développer la maîtrise de l'IA de leur personnel et des autres personnes qui utilisent l'IA pour leur compte, en tenant compte de leurs connaissances, de leur expérience, de leur formation et du contexte d'usage." },
        { p: "Depuis l'omnibus, le texte précise que cette obligation n'impose pas de garantir un niveau donné de maîtrise à chaque personne. Il s'applique depuis le 2 février 2025 ([article 113](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113), troisième alinéa, point a)." },
        { p: "La [FAQ de la Commission sur la maîtrise de l'IA](https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers) (mise à jour le 27 juillet 2026) répond aux questions que se posent les PME. Pour des salariés qui utilisent ChatGPT pour rédiger de la publicité ou traduire, l'entreprise doit les informer des risques propres à l'outil, par exemple l'hallucination." },
        { p: "Aucun certificat n'est exigé : une entreprise peut tenir un registre interne des formations ou des autres actions d'accompagnement. Aucune obligation non plus de mesurer le niveau des salariés, ni de créer un référent ou un comité. L'obligation vise les salariés, mais aussi les personnes placées sous votre responsabilité, par exemple un prestataire, un sous-traitant, voire un client." },
        { p: "Et renvoyer les équipes à la notice de l'outil peut, dans beaucoup de cas, être inefficace, selon la Commission." },
        { p: "Ces formulations sont traduites de l'anglais de la FAQ, qui explique la position de la Commission : seul le règlement fait foi. L'article 4 est l'obligation qui atteint même un usage aussi banal que traduire un e-mail, et c'est pourquoi je la mets en premier." },
        { p: "Elle se remplit avec une session adaptée aux usages réels et une trace datée de qui a été formé sur quoi. Le [modèle de charte IA](/ressources/outils/charte-ia-entreprise) fixe les règles d'usage ; pour la formation, voir [la formation ChatGPT en entreprise](/formations/chatgpt) et [celle sur Claude](/formations/claude)." }] },
    { id: 'grille-par-usage', h2: 'Usage par usage : ce que le texte demande',
      corps: [
        { p: "Le tableau applique les articles 4, 5, 25, 26 et 50, l'annexe III et la [FAQ de la Commission sur l'article 50](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act) (mise à jour le 24 juillet 2026). Les colonnes « Votre rôle » et « Votre geste » sont ma lecture." },
        { table: { tetes: ['Usage courant', 'Votre rôle', 'Ce que dit le texte', 'Votre geste'], lignes: [
              [
                'Rédiger des e-mails, fiches produit, textes commerciaux, relus avant envoi',
                'Déployeur',
                "Article 4. Pour le texte, l'article 50, paragraphe 4 ne vise que les textes publiés pour informer le public sur des questions d'intérêt public : selon la Commission, trois critères cumulatifs (publié, destiné à informer le public, sujet d'intérêt public).",
                'Former, tracer. Un e-mail commercial ou une fiche produit ne remplit pas ces trois critères à ma lecture.'],
              [
                'Traduire, résumer, chercher, analyser des documents',
                'Déployeur',
                "Article 4 : la Commission cite elle-même la traduction avec ChatGPT et le risque d'hallucination.",
                "Règles d'usage écrites, relecture des résultats importants. Si des données personnelles passent par l'outil, le RGPD s'ajoute (voir [conformité IA en PME](/conformite-ia))."],
              [
                'Générer des images ou des vidéos pour le site, les réseaux, une publicité',
                'Déployeur',
                "Article 50, paragraphe 4 : un contenu qui ressemble à des personnes, objets, lieux, entités ou événements existants et paraîtrait authentique (un hypertrucage, article 3, point 60) doit être signalé, au plus tard à la première exposition. Selon la FAQ, « existants » couvre aussi ce qui pourrait exister. Elle précise que le marquage technique du fournisseur ne remplace pas votre mention visible, et que le public visé compte dans l'appréciation.",
                "Signaler visiblement une image réaliste d'une personne ou d'une scène qui pourrait passer pour une photo. Une illustration que personne ne prendra pour une photo est moins exposée ; en cas de doute, signalez. Détail pour la publicité : [images publicitaires générées par IA](/ressources/guides/chatbot-transparence-article-50#mention-image)."],
              [
                "Publier un article, un communiqué, une newsletter écrits avec l'IA",
                'Déployeur',
                "Article 50, paragraphe 4, second alinéa : un texte publié pour informer le public sur des questions d'intérêt public est à signaler, sauf s'il a subi une relecture humaine ou un contrôle éditorial et qu'une personne en porte la responsabilité éditoriale. Selon la FAQ, une correction orthographique ne suffit pas.",
                "Désignez qui répond de la publication et qui relit le fond. Un article qui présente votre offre n'est pas, à ma lecture, un sujet d'intérêt public ; un texte sur la santé, l'environnement ou la sécurité des consommateurs peut l'être."],
              [
                "Un assistant ou un chatbot sur votre site, bâti sur l'API d'un modèle",
                'Fournisseur possible de cet assistant, si vous le mettez en service sous votre nom',
                "Article 50, paragraphe 1 : le système doit être conçu pour que la personne sache qu'elle échange avec une IA, sauf si c'est évident ; l'information est donnée au plus tard à la première interaction (paragraphe 5).",
                "Annoncez l'IA dès le premier message. Détail et formulations : [guide chatbot et article 50](/ressources/guides/chatbot-transparence-article-50)."],
              [
                'Trier des CV, évaluer des candidats, suivre la performance de salariés',
                "Déployeur, ou fournisseur si vous changez la destination d'un outil généraliste",
                "Annexe III, point 4 : haut risque. L'article 26 s'applique à partir du 2 décembre 2027 (article 113, troisième alinéa, point c). L'article 6, paragraphe 3 prévoit des exceptions, jamais en cas de profilage de personnes.",
                "Je déconseille de brancher un assistant généraliste sur du tri de candidatures sans faire qualifier l'usage. Voir [le chatbot RH](/cas-usages/rh) et [la formation IA en entreprise](/formations/ia-entreprise)."],
              [
                'Déduire les émotions de salariés, par exemple depuis leur voix ou leur visage',
                'Déployeur',
                'Article 5, paragraphe 1, point f : interdit sur le lieu de travail, sauf raisons médicales ou de sécurité, depuis le 2 février 2025.',
                "Ne l'utilisez pas. Un outil d'analyse d'appels qui « mesure l'humeur » est à examiner."]] } },
        { p: "Un complément sur la transparence : l'[article 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50), paragraphe 3, oblige aussi le déployeur d'un système de reconnaissance des émotions ou de catégorisation biométrique à informer les personnes exposées. Ce cas est rare en PME." },
        { p: "Un détail de lecture sur le chatbot : la FAQ de la Commission renvoie à « l'article 50(2) » pour l'information d'une personne qui échange avec une IA, alors que le texte consolidé place cette obligation au paragraphe 1. Je suis le texte." }] },
    { id: 'haut-risque', h2: 'Le haut risque : les obligations à date fixe',
      corps: [
        { p: "L'[annexe III](https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3), point 4, range dans le haut risque les systèmes destinés au recrutement et à la sélection (annonces ciblées, tri et filtrage des candidatures, évaluation des candidats) et ceux qui servent à décider de conditions de travail, de promotion ou de rupture, à répartir des tâches selon le comportement individuel, ou à suivre et évaluer la performance et le comportement des salariés." },
        { p: "La Commission cite comme exemple un logiciel de tri de CV. Plus près du quotidien d'une PME de services, un outil qui choisit les remplaçants en classant les agents selon leurs absences passées peut relever du même point : c'est le cas que nous détaillons pour une [entreprise de propreté](/secteurs/services-b2b#proprete)." },
        { p: "Ce qu'une PME peut automatiser en recrutement sans entrer dans cette catégorie est décrit sur la page [IA recrutement en PME](/secteurs/rh-recrutement)." },
        { p: "Côté date, c'est l'[article 113](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113), troisième alinéa, point c, i : le 2 décembre 2027 pour les systèmes classés haut risque au titre de l'annexe III, après report par l'omnibus." },
        { p: "À cette date, l'[article 26](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26) demande notamment au déployeur d'utiliser le système selon la notice, d'y affecter une supervision humaine compétente, de conserver les journaux au moins six mois quand il les contrôle, et d'informer les représentants du personnel et les salariés avant un usage au travail. La liste complète figure dans l'article 26." },
        { p: "L'[article 6](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-6), paragraphe 3, écarte le haut risque pour un système de l'annexe III qui ne pose pas de risque important, par exemple parce qu'il se limite à une tâche procédurale étroite ou à une tâche préparatoire ; il reste à haut risque s'il fait du profilage de personnes." },
        { p: "Savoir si votre usage entre dans l'exception est une question de qualification : faites-la trancher par un juriste avant de décider." }] },
    { id: 'hors-sujet', h2: 'Ce qui ne vous concerne pas, tant que vous restez déployeur',
      corps: [
        { puces: [
            "Le marquage technique des contenus générés ([article 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50), paragraphe 2) vise les fournisseurs de systèmes d'IA qui génèrent du son, de l'image, de la vidéo ou du texte. Ceux qui étaient déjà sur le marché avant le 2 août 2026 avaient jusqu'au 2 décembre 2026 ([article 111](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111), paragraphe 4). Votre mention visible d'un hypertrucage reste due, elle : une agence immobilière qui meuble virtuellement une pièce le signale sur la photo, comme nous le détaillons pour [l'IA en agence immobilière](/secteurs/immobilier).",
            "Les obligations de l'article 26 ne vous concernent pas si aucun de vos usages n'est à haut risque.",
            "Le marquage CE et l'évaluation de conformité d'un système à haut risque sont des obligations du fournisseur."] }] },
    { id: 'allegements-pme', h2: "Ce que l'AI Act allège pour une PME, et ce qu'il n'allège pas",
      corps: [
        { p: "Le régime PME existe, mais il vise surtout celles qui développent de l'IA. [L'article 62](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-62) leur réserve un accès prioritaire aux bacs à sable réglementaires et des frais d'évaluation de conformité réduits selon leur taille." },
        { p: "Si vous vous contentez d'utiliser un assistant, retenez les actions de formation que les États doivent organiser pour les PME et les déployeurs, et le plafond d'amende." },
        { p: "Ce plafond change l'ordre de grandeur. [L'article 99](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-99) retient pour une PME le plus faible des deux montants, quand une grande entreprise encourt le plus élevé. Exemple illustratif : avec 4 millions d'euros de chiffre d'affaires, un manquement à l'article 50 serait plafonné à 120 000 € (3 %), et non à 15 millions. C'est un maximum, pas un tarif." }] },
    { id: 'amendes', h2: 'Les amendes, sans dramatiser',
      corps: [
        { p: "L'[article 99](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-99) fixe des plafonds : jusqu'à 35 millions d'euros ou 7 % du chiffre d'affaires mondial pour une pratique interdite, jusqu'à 15 millions d'euros ou 3 % pour un manquement à l'article 26 ou à l'article 50. Pour une PME, c'est le plus faible des deux montants qui s'applique ; l'article 4 ne figure pas dans la liste de ces plafonds." },
        { p: "Qui contrôle en France, et avec quelles règles de sanction, évolue : relisez les textes publiés avant de vous appuyer sur une désignation d'autorité (voir [ce qui a bougé depuis l'omnibus](#depuis-l-omnibus))." }] },
    { id: 'cette-semaine', h2: 'Cette semaine',
      corps: [
        { p: "Listez vos usages de ChatGPT, de Claude et des autres outils, y compris ceux installés sans vous. Faites qualifier les usages RH et arrêtez toute analyse des émotions de salariés. Formez sur les cas réels et notez qui, quand, sur quoi : c'est votre trace pour l'article 4. Désignez qui répond de ce que vous publiez avec l'IA." },
        { p: "Le calendrier des dates qui comptent est [en fin d'article](#calendrier)." }] },
    { id: 'et-apres', h2: 'Faire passer vos usages en revue',
      corps: [
        { p: "Pour savoir lesquels de vos usages demandent quelque chose, et lesquels non, commencez par [l'audit IA gratuit](/contact?offer=audit-ia-pme&intent=audit) ([comment se passe l'audit de 45 minutes](/audit-ia-pme)). L'audit repère les tâches où l'IA intervient ; leur qualification revient à un juriste." },
        { p: "Pour cadrer l'usage de Claude dans l'équipe, voir [Claude en entreprise](/services/integration-claude) ; pour un assistant sur votre site, [agents IA pour entreprise](/services/agents-ia). Le [modèle de charte IA](/ressources/outils/charte-ia-entreprise) est à adapter et à faire signer." }] },
    { id: 'calendrier', h2: "Le calendrier de l'AI Act, date par date",
      corps: [
        { p: "Dates tirées de l'article 113 du texte consolidé au 27 juillet 2026 (AI Act Service Desk de la Commission européenne), recoupées avec l'article 111, la page de la Commission européenne et celle de la CNIL (mise à jour le 17 août 2026), qui donnent les mêmes dates. Ligne du 14 octobre 2026 : décision d'exécution (UE) 2026/2274." },
        { table: { tetes: ['Date', "Ce qui s'applique", 'Statut', "Pour une PME qui utilise l'IA"], lignes: [
              [
                '2 février 2025',
                "Pratiques interdites (article 5) et maîtrise de l'IA (article 4)",
                'En application',
                "PME : vérifier qu'aucun usage n'est interdit, former les équipes"],
              [
                '2 août 2025',
                "Modèles d'IA à usage général, gouvernance, sanctions",
                'En application',
                'PME : rien de direct, cela vise les fournisseurs de modèles'],
              ['27 juillet 2026', "Entrée en vigueur de l'omnibus IA, qui modifie le calendrier", 'Passé', 'PME : les dates du haut risque changent'],
              [
                '2 août 2026',
                'Application générale du règlement, dont la transparence (article 50)',
                'En application',
                'PME : signaler les hypertrucages, annoncer un agent conversationnel'],
              [
                '14 octobre 2026',
                "Publication de la première norme harmonisée de l'AI Act (EN 18286, système de gestion de la qualité de l'article 17), d'application volontaire",
                'Publiée',
                'PME : rien de direct, elle vise les fournisseurs de systèmes à haut risque'],
              [
                '2 décembre 2026',
                'Nouvelles interdictions (contenus intimes non consentis, contenus pédocriminels) ; marquage des contenus pour les outils génératifs déjà sur le marché',
                'En application',
                "PME : rien de direct, le marquage vise les fournisseurs d'outils"],
              ['2 août 2027', 'Mise en conformité des modèles à usage général mis sur le marché avant le 2 août 2025', 'À venir', 'PME : rien de direct'],
              [
                '2 décembre 2027',
                "Systèmes à haut risque de l'annexe III : emploi, éducation, crédit, biométrie, entre autres",
                'À venir, date reportée',
                'PME : obligations du déployeur si vous avez un tel usage'],
              [
                '2 août 2028',
                "Systèmes à haut risque de l'annexe I : IA intégrée à des produits réglementés",
                'À venir, date reportée',
                'PME : concerne les fabricants de ces produits']] } }] },
    { id: 'depuis-l-omnibus', h2: "Ce qui a bougé depuis l'omnibus",
      corps: [
        { p: "La première norme harmonisée est parue. La [décision d'exécution (UE) 2026/2274 du 12 octobre 2026](https://eur-lex.europa.eu/eli/dec_impl/2026/2274/oj), entrée en vigueur le 14 octobre 2026, publie au Journal officiel la référence de la norme EN 18286:2026, qui traduit en exigences vérifiables le système de gestion de la qualité de l'article 17 ([annonce du CEN-CENELEC](https://www.cencenelec.eu/news-events/news/2026/en-in-the-spotlight/2026-10-15-en-18286-2026-published-in-ojeu/) du 15 octobre 2026)." },
        { p: "Une norme harmonisée est une norme européenne dont le respect vaut présomption de conformité aux exigences qu'elle couvre. Celle-ci vise les fournisseurs de systèmes à haut risque : pour une PME qui utilise des outils d'IA sans en vendre, elle ne crée aucune obligation et ne change aucune date." },
        { p: "Si vous achetez un jour un système à haut risque, un tri de candidatures par exemple, demandez au fournisseur s'il suit EN 18286." },
        { p: 'Deux autres éléments comptent pour une PME.' },
        { puces: [
            "Le code de bonnes pratiques sur la transparence du contenu généré par IA a une version finale datée du 10 juin 2026. La Commission et le Comité IA l'ont jugé adéquat comme outil volontaire pour démontrer la conformité aux règles de marquage et d'étiquetage. Le signer est facultatif : l'[article 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50) reste une obligation légale.",
            "Le contrôle en France. Un [amendement du Gouvernement](https://www.senat.fr/enseance/2025-2026/348/Amdt_442.html) désigne la CNIL comme l'une des autorités compétentes pour l'AI Act ; il a été adopté par le Sénat dans le projet de loi d'adaptation au droit de l'Union européenne (texte du Sénat du 18 février 2026, transmis à l'Assemblée nationale le 20 février). Tant que la loi n'est pas promulguée, n'écrivez pas « la loi désigne la CNIL » : lisez le texte publié avant de l'affirmer."] }] },
    { id: 'sources', sources: [
        [
          'Règlement (UE) 2024/1689, version consolidée au 27 juillet 2026, EUR-Lex, lu le 16 octobre 2026',
          'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:02024R1689-20260727'],
        [
          'Commission européenne, AI Act Service Desk, article 3, définitions (texte consolidé au 27 juillet 2026), lu le 16 octobre 2026',
          'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-3'],
        [
          "Commission européenne, AI Act Service Desk, article 4, maîtrise de l'IA (texte consolidé au 27 juillet 2026), lu le 16 octobre 2026",
          'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4'],
        [
          'Commission européenne, AI Act Service Desk, article 5, pratiques interdites (texte consolidé au 27 juillet 2026), lu le 16 octobre 2026',
          'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5'],
        [
          'Commission européenne, AI Act Service Desk, article 6, classification à haut risque (texte consolidé au 27 juillet 2026), lu le 16 octobre 2026',
          'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-6'],
        [
          'Commission européenne, AI Act Service Desk, article 25, chaîne de valeur (texte consolidé au 27 juillet 2026), lu le 16 octobre 2026',
          'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-25'],
        [
          'Commission européenne, AI Act Service Desk, article 26, obligations des déployeurs (texte consolidé au 27 juillet 2026), lu le 16 octobre 2026',
          'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26'],
        [
          'Commission européenne, AI Act Service Desk, article 50, transparence (texte consolidé au 27 juillet 2026), lu le 16 octobre 2026',
          'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50'],
        [
          'Commission européenne, AI Act Service Desk, article 99, sanctions (texte consolidé au 27 juillet 2026), lu le 20 décembre 2026',
          'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-99'],
        [
          'Commission européenne, AI Act Service Desk, article 62, mesures en faveur des PME, lu le 20 décembre 2026',
          'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-62'],
        [
          'Commission européenne, AI Act Service Desk, article 111, systèmes déjà sur le marché (texte consolidé au 27 juillet 2026), lu le 16 octobre 2026',
          'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111'],
        [
          'Commission européenne, AI Act Service Desk, article 113, application (texte consolidé au 27 juillet 2026), lu le 20 décembre 2026',
          'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113'],
        [
          'Commission européenne, AI Act Service Desk, annexe III (texte consolidé au 27 juillet 2026), lu le 16 octobre 2026',
          'https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3'],
        [
          'Commission européenne, AI Literacy, questions et réponses (mise à jour le 27 juillet 2026), lu le 16 octobre 2026',
          'https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers'],
        [
          "Commission européenne, questions et réponses sur les obligations de transparence de l'article 50 (mise à jour le 24 juillet 2026), lu le 23 décembre 2026",
          'https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act'],
        [
          'Commission européenne, AI Act (page mise à jour le 3 août 2026), lu le 16 octobre 2026',
          'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai'],
        [
          'Commission européenne, AI Omnibus enters into force (27 juillet 2026), lu le 16 octobre 2026',
          'https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force'],
        [
          "Commission européenne, lignes directrices sur la transparence de l'article 50 (page mise à jour le 6 août 2026), lu le 16 octobre 2026",
          'https://digital-strategy.ec.europa.eu/en/policies/guidelines-transparency-ai-generated-content'],
        [
          "CNIL, questions-réponses sur le règlement européen sur l'IA",
          'https://www.cnil.fr/fr/entree-en-vigueur-du-reglement-europeen-sur-lia-les-premieres-questions-reponses-de-la-cnil'],
        [
          'Commission européenne, Code of Practice on Transparency of AI-generated Content (version finale du 10 juin 2026, page mise à jour le 12 octobre 2026)',
          'https://digital-strategy.ec.europa.eu/en/policies/code-practice-ai-generated-content'],
        [
          "Sénat, projet de loi d'adaptation au droit de l'Union européenne, amendement n° 442 du Gouvernement (12 février 2026)",
          'https://www.senat.fr/enseance/2025-2026/348/Amdt_442.html'],
        [
          "Commission européenne, décision d'exécution (UE) 2026/2274 du 12 octobre 2026 sur les normes harmonisées des systèmes d'IA à haut risque (EUR-Lex), lue le 26 octobre 2026",
          'https://eur-lex.europa.eu/eli/dec_impl/2026/2274/oj'],
        [
          "CEN-CENELEC, EN 18286:2026 publiée au Journal officiel de l'UE (15 octobre 2026), lu le 26 octobre 2026",
          'https://www.cencenelec.eu/news-events/news/2026/en-in-the-spotlight/2026-10-15-en-18286-2026-published-in-ojeu/']] },
    { id: 'suites', affiches: [{ href: '/formations/ia-entreprise' }, { href: '/blog/agent-ia-entreprise-exemples' }] },
    { id: 'questions', questions: [
        { q: "Une PME qui utilise ChatGPT ou Claude est-elle concernée par l'AI Act ?", r: [
            "Oui, comme déployeur : l'article 3 désigne ainsi qui utilise un système d'IA sous sa propre autorité, dans un cadre professionnel. Ses obligations sont plus légères que celles d'un fournisseur : maîtrise de l'IA du personnel (article 4), transparence ciblée (article 50) et, pour un usage à haut risque comme le tri de CV, l'article 26 à partir du 2 décembre 2027."] },
        { q: "Les PME sont-elles exemptées de l'AI Act ?", r: [
            "Non, le règlement ne prévoit aucune exemption liée à la taille. Il allège certaines charges, surtout pour les PME qui développent de l'IA : accès prioritaire aux bacs à sable, frais d'évaluation réduits. Pour les amendes, une PME encourt le plus faible des deux plafonds, en montant ou en pourcentage du chiffre d'affaires."] },
        { q: 'Puis-je traduire ou rédiger un e-mail avec ChatGPT sans rien afficher ?', r: [
            "Aucune mention n'est exigée, à notre lecture : l'article 50, paragraphe 4 ne vise que les textes publiés pour informer le public sur des questions d'intérêt public, ce que ne sont pas un e-mail ou une fiche produit. L'article 4 reste dû : la Commission cite ce cas et demande d'informer les salariés des risques propres à l'outil, comme l'hallucination."] },
        { q: 'Une image générée pour un réseau social doit-elle porter une mention ?', r: [
            "Si elle ressemble à une personne, un lieu ou un événement existants, ou plausibles selon la Commission, et pourrait passer pour authentique, c'est un hypertrucage : l'article 50, paragraphe 4 oblige le déployeur à le signaler au plus tard à la première exposition. Le marquage technique du fournisseur ne remplace pas cette mention. Une illustration que personne ne prendra pour une photo est moins exposée."] },
        { q: "Mon assistant bâti sur l'API d'un modèle, à ma marque : suis-je fournisseur ?", r: [
            "Possiblement : l'article 3 qualifie de fournisseur qui fait développer un système et le met en service sous son nom. L'article 50, paragraphe 1 demande alors que la personne sache qu'elle parle à une IA, au plus tard à la première interaction. Annoncer l'IA dans le premier message règle le point ; la qualification exacte revient à un juriste."] },
        { q: "L'article 4 exige-t-il un certificat ou un référent IA ?", r: [
            "Non, selon la FAQ de la Commission : aucun certificat, aucune obligation de mesurer le niveau des salariés, aucune structure de gouvernance imposée. Une entreprise peut tenir un registre interne des formations. Le texte précise aussi qu'il ne faut pas garantir un niveau donné à chaque personne."] }] },
  ],
};
