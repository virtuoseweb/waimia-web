export default {
  page: { modele: 'modeles-ia', route: '/modeles-ia', requete: 'modèles ia', title: "Modèles d'IA en entreprise : texte, image, vidéo, voix", description: "Modèles d'IA en entreprise, usage par usage : lequel choisir pour un texte, une image, une vidéo ou une voix, à quel prix, et ce qu'il faut vérifier avant." },


  sections: [
    { id: 'heros', fond: 'rue, tombée du jour (sombre)', 
      fil: [['Accueil', '/'], ["Modèles d'IA"]],
      h1: "Modèles d'IA en entreprise, usage par usage",
      lede: "Texte, image, vidéo, voix : partez de ce que vous devez rendre. Souvent, un e-mail suffit, et vous payez peut-être déjà l'outil qui l'écrit.",
      boutons: [['15 min avec Simon', 'APPEL']],
      mention: "Au bout de l'appel gratuit de 15 minutes : le nom d'un outil, ou une bonne raison de ne rien acheter.",
      signature: { nom: 'Simon Beros', maj: 'Prix et règles relus le 24 décembre 2026', lecture: '9 min de lecture' } },

    { id: 'reponse', fond: 'papier', 
      h2: "Quel modèle d'IA choisir pour une PME ?",
      reponse: "Pour une PME, commencez par l'assistant d'intelligence artificielle (IA) de la suite que vous payez déjà : Gemini avec Google Workspace, Copilot avec Microsoft 365. Sans contrat, prenez Claude Team ou ChatGPT Business, dès 21 € par personne et par mois à l'année (tarifs du 25 décembre 2026). La vidéo et la voix s'achètent à part, une fois la tâche choisie.",
      suite: "Pour le texte, j'installe [Claude en entreprise](/services/integration-claude) : c'est mon outillage de tous les jours. Je n'ai classé aucun de ces modèles ; vos documents le feront mieux que moi.",
      bref: [['Texte', "L'assistant de votre suite ; sans contrat, Claude ou ChatGPT, dès 21 € par personne et par mois", '#texte'], ['Image', "ChatGPT Business, sans supplément ; Midjourney, dès 10 $ par mois", '#image'], ['Vidéo', "Synthesia pour un présentateur de synthèse, 19 € par mois ; un geste, lui, se filme", '#video'], ['Voix', "Google Meet en réunion ; ElevenLabs au téléphone, 0,08 $ la minute", '#voix']],
      sommaire: [['Essayer une consigne', '#consigne'], ['Texte', '#texte'], ['Image', '#image'], ['Vidéo', '#video'], ['Voix', '#voix'], ["Ce qu'il faut vérifier", '#verifier'], ['Questions', '#questions']] },

    { id: 'consigne', fond: 'rue, nuit (sombre)', 
      h2: "Quatre consignes : e-mail, image, vidéo ou voix ?",
      annonce: "Des exemples inventés. Prenez le plus proche du vôtre.",
      choix: [
        { t: '« Nous fermons du 24 au 31 décembre. »', vitrine: 'Texte', verdict: 'Un e-mail suffit.', p: "L'assistant que vous avez déjà l'écrit en trois phrases, vous le relisez. L'affiche, le film et la voix de synthèse n'ajouteraient rien." },
        { t: '« La nouvelle gamme sort en mars. »', vitrine: 'Image', verdict: 'Une vraie photo, retouchée.', p: "L'IA change le décor et la lumière. Elle n'invente pas le produit : votre client recevra le vrai." },
        { t: '« Voici comment nettoyer la machine en fin de poste. »', vitrine: 'Vidéo', verdict: 'Un film court, sous-titré.', p: "Filmez la machine, et la personne qui la connaît. L'IA ajoute les sous-titres, puis une autre langue si l'atelier en parle deux." },
        { t: '« Où en est ma commande ? »', vitrine: 'Voix', verdict: 'Un agent au téléphone, peut-être.', p: "Seulement si vos clients la posent tous les jours, et si votre logiciel connaît la réponse. Au premier doute, il passe l'appel à quelqu'un." }] },

    { id: 'texte', fond: 'papier', 
      h2: 'Texte : quel assistant, selon ce que vous payez déjà ?',
      intro: 'Rédiger, résumer, analyser un document : commencez par là, le reste attendra.',
      table: { legende: 'Un choix par défaut, et ce qui le ferait changer', tetes: ['Votre situation', 'Par défaut', "Par personne et par mois, lu chez l'éditeur fin décembre 2026", 'Sauf si'], lignes: [
        ['Vous êtes sous Google Workspace', 'Gemini, déjà compris', '[13,60 €](https://workspace.google.com/intl/fr/pricing) pour toute la suite, en Business Standard', 'Vos documents sont rangés ailleurs'],
        ['Vous êtes sous Microsoft 365', 'Copilot Chat, selon votre licence, puis Copilot Business', '[18,20 € HT](https://www.microsoft.com/fr-fr/copilot/pricing/business) pour Copilot Business seul', 'Vos dossiers SharePoint sont ouverts à tout le monde'],
        ['Vos équipes sont habituées à ChatGPT', 'ChatGPT Business', '[21 €](https://openai.com/fr-FR/business/pricing/), dès une personne', 'Vos documents sont déjà chez Google ou Microsoft'],
        ['Aucun contrat encore, et des logiciels à relier', 'Claude Team', '[21,60 € TTC](https://claude.com/fr/pricing), dès deux personnes', "Aucun connecteur n'existe pour votre logiciel"],
        ['Un client exige un éditeur européen', 'Mistral Vibe Team', '[24,99 € HT](https://mistral.ai/fr/pricing/), au mois', "Vous n'avez personne pour couper l'entraînement"],
      ] },
      note: "Seul le prix de Google comprend la messagerie et les documents : les autres s'ajoutent à votre suite. Engagement d'un an, sauf Mistral. Payés au mois, ChatGPT Business passe à 26 €, Claude Team à 25,25 €. « HT » ou « TTC » figure quand l'éditeur le précise ; les promotions ne sont pas comptées.",
      apres: [
        "Je n'ai mesuré la qualité d'aucun d'eux. Testez-en deux chez vous, sur dix documents réels, avec la même personne pour juger. Gardez celui qu'elle corrige le moins.",
        "Le détail est dans [les quatre assistants comparés](/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme), [Copilot, prix et limites](/blog/microsoft-365-copilot-avis-prix), [Gemini en entreprise](/ressources/guides/gemini) et [Mistral AI](/ressources/guides/mistral-ai)."] },

    { id: 'image', fond: 'pâle', 
      h2: 'Image : que pouvez-vous publier, et que faut-il signaler ?',
      defaut: "Par défaut, prenez l'outil déjà sous contrat : ChatGPT Business crée des images sans supplément, Google Workspace aussi, selon l'offre. Sauf si vos équipes travaillent dans Photoshop, qui intègre Adobe Firefly.",
      colonnes: [['Publiez', 'Une illustration qu’on ne prendra pas pour une photo'], ['Signalez', "Une scène réaliste qui n'a jamais eu lieu"], ['Évitez', 'Un faux client, un faux salarié, un chantier inventé']],
      p: [
        "Un texte à écrire dans l'image, un fond à retirer : ChatGPT. Un objet à changer sans toucher au reste : Gemini. Une ambiance : Midjourney, dès 10 $ par mois. Au-delà d'un million de dollars de chiffre d'affaires, il impose au moins l'offre Pro, à 60 $ ([Midjourney](https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans), lu le 24 décembre 2026).",
        "Droits et données sont comparés dans [IA image en entreprise](/ressources/guides/ia-image-entreprise). Pour une publicité, voyez [quelle mention afficher](/ressources/guides/chatbot-transparence-article-50#mention-image)."] },

    { id: 'video', fond: 'papier', 
      h2: 'Vidéo : faut-il un plan, un avatar ou un doublage ?',
      defaut: "Un geste se filme, avec un téléphone. Une explication qui change souvent se confie à un avatar, un présentateur de synthèse. Une vidéo que vous avez déjà se double.",
      table: { legende: "Trois métiers qui ne s'achètent pas ensemble", tetes: ['Métier', 'Outil et prix par mois (24 décembre 2026)', 'Prenez-le si', 'Laissez-le si'], lignes: [
        ['Le doublage', '[ElevenLabs Starter, 6 $ HT](https://elevenlabs.io/pricing) : dix minutes doublées', 'Une vidéo existe et doit parler une autre langue', 'Vous ne pouvez pas faire relire cette langue'],
        ["L'avatar", '[Synthesia Starter, 19 €](https://www.synthesia.io/pricing), ou [HeyGen Creator, 29 $](https://www.heygen.com/pricing)', 'Une formation change souvent et se rejoue à chaque arrivée', "La personne imitée n'a pas donné son accord écrit"],
        ['Le plan généré', '[Runway Standard, 15 $](https://runway.com/pricing) : 52 ou 104 secondes, ratés compris', "Il faut quelques secondes d'ambiance pour une publicité", 'Vous attendez un spot entier en une seule fois'],
      ] },
      apres: [
        "Pour vous faire la main, Google Flow offre environ 16 secondes de film par jour ([aide de Google](https://support.google.com/flow/answer/16526234), lue le 24 décembre 2026).",
        "Un devis qui cite encore Sora est à refaire : OpenAI l'a arrêté en 2026 ([aide d'OpenAI](https://help.openai.com/en/articles/20001152), lue le 24 décembre 2026). Droits et autres outils sont dans [IA vidéo en entreprise](/ressources/guides/ia-video-entreprise)."] },

    { id: 'voix', fond: 'rue, nuit (sombre)', 
      h2: 'Voix : en réunion ou au téléphone, qui faut-il prévenir ?',
      colonnes: [
        { t: 'En réunion', p: [
          "Par défaut, la prise de notes automatique reste coupée. Sauf si chaque salarié a été informé avant : le Code du travail l'exige (article L1222-4, lu le 24 décembre 2026).",
          "Vérifiez aujourd'hui. Google Meet l'active d'office depuis le 21 septembre 2026 en Business Standard et Business Plus, dès trois participants ([aide de Google](https://knowledge.workspace.google.com/admin/meet/upcoming-changes-to-automatic-note-taking), lue le 24 décembre 2026).",
          "Dès 50 salariés, le comité social et économique est consulté si l'outil permet de contrôler l'activité (article L2312-38). La marche à suivre est dans [transcrire les réunions avec l'IA](/blog/transcription-reunions-ia-salaries)."] },
        { t: 'Au téléphone', p: [
          "Par défaut, décrochez vous-même. Sauf si la même question revient chaque jour, et que la réponse est écrite quelque part.",
          "ElevenLabs facture un agent 0,08 $ la minute, modèle d'IA et ligne en plus ([tarif](https://elevenlabs.io/pricing/agents), lu le 24 décembre 2026). Cent appels de trois minutes font 24 $.",
          "Relié à votre agenda ou à vos commandes, un [agent vocal IA](/services/agent-vocal-ia) se construit sur devis, dès 2 000 € HT. L'appelant sait dès la première phrase qu'il parle à une IA."] }],
      boutons: [['15 min avec Simon', 'APPEL']],
      mention: 'Réunion ou standard : en 15 minutes, vous saurez qui prévenir et quoi acheter.' },

    { id: 'verifier', fond: 'papier', 
      h2: "Que vérifier avant de s'en servir ?",
      cases: [
        ['Le compte', "Il est au nom de l'entreprise. Avec un compte personnel, OpenAI peut entraîner ses modèles sur vos textes ([page d'OpenAI](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance), lue le 24 décembre 2026)."],
        ["L'entraînement", "Sur leurs offres d'équipe, ChatGPT, Claude, Gemini et Copilot l'écartent par défaut, écrivent leurs éditeurs. Chez Mistral, votre administrateur doit [le couper](https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training). Pages lues le 24 décembre 2026."],
        ['Les droits', "Sans vrai travail humain, une image n'est pas protégée et un concurrent peut la reprendre. C'est l'avis d'un [rapport publié par le ministère de la Culture](https://www.culture.gouv.fr/nous-connaitre/organisation-du-ministere/conseil-superieur-de-la-propriete-litteraire-et-artistique-cspla/travaux-et-publications-du-cspla/missions-du-cspla/publication-du-rapport-de-mission-sur-le-statut-des-productions-de-l-intelligence-artificielle) en juillet 2026."],
        ['La mention', "Une personne, un lieu ou un objet qui paraît vrai sans l'être : la loi parle d'hypertrucage. Signalez-le au plus tard quand votre public le découvre. Le filigrane de l'outil ne suffit pas (article 50 du règlement européen sur l'IA, [Commission européenne](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act), lue le 24 décembre 2026)."],
        ['Les personnes', "Un visage ou une voix se demande par écrit, avec l'usage et la durée."]],
      suite: "Écrivez ces règles une fois, dans une [charte IA](/ressources/outils/charte-ia-entreprise)." },

    { id: 'brancher', fond: 'pâle', 
      h2: 'Quand faut-il brancher le modèle à vos logiciels ?',
      p: [
        "Quand quelqu'un passe ses journées à copier de l'un vers l'autre. Sinon, un abonnement suffit.",
        "Un premier branchement commence à 2 000 € HT, sur devis. Avant, j'écris ce que l'assistant a le droit de lire, et de faire. Même méthode avec [Claude](/services/integration-claude) ou [ChatGPT et OpenAI](/services/integration-chatgpt-openai).",
        "J'ai livré trois agents de ce genre, tous sur du texte : chez Amploi, Createca et Les Carnets de Montpellier ([cas clients](/cas-clients))."],
      aveu: "Je n'ai pas encore publié de cas client sur l'image, la vidéo ou le téléphone. Ces trois sections sont une lecture des contrats et des règles. Essayez les offres gratuites avant de payer." },

    { id: 'questions', fond: 'papier', 
      h2: "Vos questions sur les modèles d'IA",
      questions: [
        { q: "Un modèle d'IA et un LLM, est-ce la même chose ?", r: ["Un modèle d'IA est un programme entraîné sur de grands volumes de données : d'une consigne, il tire un texte, une image, une vidéo ou une voix. Un LLM, grand modèle de langage, est celui qui écrit : il fait tourner ChatGPT, Claude ou Vibe, l'assistant de Mistral. Pour le reste, voyez [les définitions utiles à un dirigeant](/ressources/guides/llm-rag-dirigeant)."] },
        { q: "Combien coûte un modèle d'IA par l'API ?", r: [
          "L'API relie le modèle à votre propre outil et se paie au jeton, un morceau de mot. Prix d'un million de jetons lus, puis écrits, relevés le 24 décembre 2026 :",
          "Trier et classer : Haiku 5.5 d'Anthropic ou GPT-6 Luna d'OpenAI, dès 0,10 et 0,50 $. Rédiger et répondre : Sonnet 5.6 ou GPT-6.2 Sol, 2 et 10 $. Le travail long : Opus 5.6, 4 et 20 $, ou GPT-6.3 Astra, 8 et 40 $. Fable 5.2 coûte aussi 8 et 40 $, et Opus 5.6 passe devant lui aux dix épreuves où [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) note les deux.",
          "À prix égal, vos essais départagent. Pour 300 messages par mois, un [agent IA](/services/agents-ia) consomme moins de 10 dollars. Le [simulateur de prix des LLM](/ressources/outils/prix-llm-pme) fait le calcul sur votre volume."] },
        { q: 'Gemini ou Claude ?', r: ["Gemini si vos documents sont dans Google Workspace : un seul contrat, et rien à installer. Claude si vous voulez relier d'autres logiciels, puis confier une tâche entière à un agent."] },
        { q: 'Quelle IA pour générer des vidéos ?', r: ["Google Flow ou Runway pour un plan de quelques secondes, Synthesia ou HeyGen pour un présentateur. Les quatre s'essaient gratuitement. Pour publier, payez : [les conditions de HeyGen](https://www.heygen.com/terms), lues le 24 décembre 2026, interdisent l'usage commercial de l'offre gratuite."] },
        { q: "Quels sont les derniers modèles d'OpenAI ?", r: [
          "GPT-6.3 Astra, sorti le 11 décembre 2026, pour le travail le plus difficile ; il comprend aussi le son et la vidéo sans transcription ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra)). GPT-6.2 Sol, quatre fois moins cher par l'API, pour tous les jours.",
          "Dans ChatGPT Plus, Pro et Business, OpenAI a triplé l'usage d'Astra par rapport à la version précédente. Par l'API, une demande de plus de 272 000 jetons passe en entier au tarif fort : 16 $ le million de jetons lus, 60 $ écrits ([tarifs d'OpenAI](https://developers.openai.com/api/docs/pricing)).",
          "Deux défauts relevés par OpenAI dans certains de ses tests : Astra passe plus souvent outre un avertissement, et la [génération 6.2](https://openai.com/index/introducing-gpt-6-2-astra-sol) tait plus souvent un fichier introuvable. Donnez-leur peu d'accès, et contrôlez le résultat : ne les croyez pas sur parole."] },
        { q: 'Faut-il changer à chaque nouveau modèle ?', r: [
          "Non. Opus 5.6 et Sonnet 5.6 sont sortis le 21 décembre 2026 ; les noms changent, votre contrat reste. Payez d'abord au mois, puis à l'année quand l'équipe s'en sert chaque jour. Les [sorties de Claude](/ressources/outils/calendrier-sorties-claude) ont leur calendrier.",
          "Un outil branché par l'API se change après essai : vingt cas réels sur l'ancien modèle et sur le nouveau, puis vous gardez le moins cher qui réussit."] }] },

    { id: 'cloture', fond: 'rue, nuit (sombre)', 
      h2: "Vous hésitez encore entre deux outils ?",
      p: ["Posez-moi la question en 15 minutes. [L'audit gratuit](/audit-ia-pme), 45 minutes, regarde votre entreprise et finit par un document écrit. Vous préférez chercher seul ? Prenez le [diagnostic de maturité IA](/ressources/diagnostics/maturite-ia) : dix questions, sans e-mail."],
      boutons: [['15 min avec Simon', 'APPEL']],
      mention: 'Gratuit. Le lien de la visio arrive dès que vous avez choisi un créneau.',
      suites: [
        { titre: 'ChatGPT, Claude, Gemini ou Perplexity', raison: "Vous hésitez entre deux assistants.", href: '/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme' },
        { titre: "L'IA image en entreprise", raison: 'Vous allez publier des visuels générés.', href: '/ressources/guides/ia-image-entreprise' },
        { titre: "Transcrire les réunions avec l'IA", raison: 'Des notes se prennent déjà dans vos réunions.', href: '/blog/transcription-reunions-ia-salaries' }] },
  ],
};
