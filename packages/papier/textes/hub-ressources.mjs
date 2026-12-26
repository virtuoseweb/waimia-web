import { duSite, euros } from '../donnees/code.mjs';
import { entrees, derniere, jour } from '../gen/scenes/bibliotheque.mjs';
const { PRICE_FLOOR_EUR: PREMIER, MAINTENANCE_TIERS_EUR: [ENTRETIEN] } = await duSite();

// Un outil n'a pas de thème dans son contenu : le sien est choisi ici, ou deviné à son adresse
export const RESSOURCES = entrees(['guides', 'comparatifs', 'outils', 'diagnostics', 'article', 'actualite'], { 'choisir-agence-ia-pme': 'conseil', 'claude-rgpd-pme': 'conformite', 'calculateur-roi-ia': 'conseil', 'calendrier-sorties-claude': 'claude', 'charte-ia-entreprise': 'conformite', 'checklist-90-jours-claude': 'claude', 'checklist-systeme-commercial-automatise': 'commercial', 'grille-audit-site-internet': 'web', 'grille-audit-visibilite-ia-geo': 'acquisition', 'grille-cadrage-agent-ia': 'agents', 'grille-taches-a-automatiser': 'automatisation', 'guide-achat-claude-pme': 'claude', 'kit-conformite-claude-entreprise': 'conformite', 'modele-cahier-des-charges-application-metier': 'applications', 'modele-tableau-de-bord-pme': 'donnees', 'pack-skills-claude-pme': 'claude', 'plan-montee-en-competence-ia-equipe': 'formation', 'prix-llm-pme': 'claude' });
const total = RESSOURCES.length, minutes = RESSOURCES.filter((e) => e.genre === 'article').map((e) => e.minutes).filter(Boolean).sort((a, z) => a - z);

export default {
  page: { modele: 'hub-ressources', route: '/ressources', requete: '', title: 'Ressources IA pour PME\u00a0: guides, comparatifs, outils',
    description: "Guides pratiques, comparatifs d'outils IA, calculateur ROI, checklists et modèles gratuits pour PME. Chaque contenu est daté, signé et relu.",
    collection: { nom: 'Ressources IA pour PME · Waimia', dit: 'Index de toutes les ressources Waimia\u00a0: guides, comparatifs, outils gratuits et articles, triés par date.' } },

  sections: [
    { id: 'heros', fond: 'bleu, jour', 
      h1: 'Ressources IA pour PME.',
      lede: "Vous avez le temps d'une seule page. Choisissez-la d'après ce que vous voulez en la refermant.",
      reponse: `Waimia publie ${total} ressources sur l'intelligence artificielle pour les PME, de cinq sortes. Un guide déroule un sujet en entier, étape par étape. Un comparatif tranche entre plusieurs options. Un outil rend un chiffre, un niveau ou un document. Un article répond à une question. Une actualité dit ce qu'une annonce change pour vous.`,
      boutons: [['Faire le diagnostic', '/ressources/diagnostics/maturite-ia']],
      mention: "Dix questions, seul et sans e-mail : un niveau de 1 à 5 et le point à traiter en premier. [L'audit gratuit](/audit-ia-pme), lui, se fait avec Simon.",
      presentoir: {
        annonce: "Exemple : la moitié de l'équipe passe déjà par ChatGPT, sur des comptes personnels. Que voulez-vous faire ?",
        faces: [
          { t: 'Un guide', p: "Ouvrir des comptes d'entreprise, du prix du siège aux premiers réglages.", slug: 'chatgpt-business' },
          { t: 'Un comparatif', p: "Ne garder qu'un assistant, et savoir dire pourquoi.", slug: 'chatgpt-claude-gemini-perplexity-pme' },
          { t: 'Un outil', p: 'Écrire la règle. Neuf articles déjà rédigés, à mettre à votre nom, en Word ou en PDF.', slug: 'charte-ia-entreprise' },
          { t: 'Un article', p: 'Savoir ce que ces comptes emportent le jour où un salarié part.', slug: 'comptes-ia-personnels-depart-salarie' },
          { t: 'Une actualité', p: "Vérifier en trois questions que l'IA a le droit de lire vos fichiers clients.", slug: 'cepd-interet-legitime-ia-lignes-directrices' },
        ],
      } },

    { id: 'six', fond: 'papier', 
      h2: 'Six ressources à ouvrir en premier, selon ce qui vous arrive',
      choisis: [
        { slug: 'maturite-ia', pour: 'Si vous ne savez pas par où commencer', raison: "Quatre minutes. Au niveau 1, le résultat vous dit de ne pas lancer de projet." },
        { slug: 'taches-a-automatiser-pme', pour: 'Si tout vous paraît bon à automatiser', raison: 'Cinq critères pour choisir la première tâche, et celles à laisser tranquilles. Moins de dix minutes.' },
        { slug: 'calculateur-roi-ia', pour: 'Si votre associé demande ce que ça rapporte', raison: 'Vos propres chiffres, et le budget à ne pas dépasser pour vous y retrouver en 12 mois.' },
        { slug: 'cout-projet-ia-pme', pour: "Si un devis vient d'arriver", raison: "Huit postes de coût. Regardez lesquels il a oubliés. Moins de dix minutes." },
        { slug: 'claude-pme', pour: "Si toute l'équipe réclame un assistant", raison: "Ce qu'il faut régler avant d'ouvrir les comptes, puis un plan sur 90 jours. Une demi-heure de lecture." },
        { slug: 'claude-vs-chatgpt-pme', pour: 'Si la réunion bloque sur « Claude ou ChatGPT »', raison: "Le verdict part de celui que vos équipes ont déjà ouvert. Une dizaine de minutes." },
      ] },

    { id: 'franchise', fond: 'bleu, nuit', 
      h2: 'Nous vendons du sur mesure, et certaines de ces pages vous en dissuadent',
      intro: "Ce sont les conseils d'une agence, lisez-les comme tels. Voici trois phrases que nous avons publiées et qui ne nous rapportent rien.",
      citations: [
        { sur: 'Les logiciels sur mesure', q: '« Si un logiciel du marché fait le travail sans contournement, achetez-le. »', ou: '[Combien coûte un logiciel métier sur mesure](/blog/combien-coute-logiciel-metier-sur-mesure)' },
        { sur: 'Les agents IA', q: "« Et si les étapes sont toujours les mêmes, je déconseille l'agent : une automatisation classique coûte moins cher et se vérifie mieux. »", ou: '[Claude Managed Agents, prix et limites](/ressources/guides/claude-managed-agents)' },
        { sur: "L'automatisation", q: "« Mon repère : en dessous d'un devis par semaine, un bon modèle suffit. »", ou: '[Automatiser ses devis](/ressources/guides/devis-automatise)' },
      ],
      signature: 'Chaque contenu est daté et relu. Les articles sont signés [Simon Beros](/equipe/simon-beros).' },

    { id: 'liste', fond: 'papier', 
      h2: `${total} ressources, deux questions pour en garder quelques-unes`,
      filtre: {
        invitation: 'Que cherchez-vous ? Triez la liste',
        criteres: [
          { nom: "Ce que j'en attends", choix: [
            ['Un sujet en entier, étape par étape', 'genre=guides'],
            ['Un choix fait entre plusieurs options', 'genre=comparatifs'],
            ['Un chiffre, un niveau ou un document', 'genre=outils, diagnostics'],
            ['La réponse à une question', 'genre=article'],
            ['Savoir si une annonce me concerne', 'genre=actualite'],
          ] },
          { nom: 'À propos de', choix: [
            ['Claude, ChatGPT et les autres assistants', 'sujet=claude'],
            ['Un agent qui travaille seul', 'sujet=agents'],
            ['Une tâche à ne plus faire à la main', 'sujet=automatisation'],
            ['Ce que dit la loi', 'sujet=conformite'],
            ['Mon métier, mon budget', 'sujet=conseil'],
            ['Être trouvé par Google et par les IA', 'sujet=acquisition'],
            ['Un logiciel à nous', 'sujet=applications'],
            ["Former l'équipe", 'sujet=formation'],
            ['Prospecter, relancer, tenir le fichier clients', 'sujet=commercial'],
            ['Le site internet', 'sujet=web'],
            ['Nos chiffres', 'sujet=donnees'],
          ] },
        ],
        defaut: 'Tout est là, rangé par sorte. Dans chacune, les plus récentes en tête.',
        compte: ['une ressource', 'ressources'],
        vide: "Nous n'avons encore rien écrit à ce croisement. Gardez le sujet et prenez un guide ou un article : ces deux-là couvrent les onze sujets.",
        toutVoir: 'Tout revoir',
      },
      sortes: {
        intro: 'Chaque sorte a aussi sa page, rangée à sa manière.',
        l: [
          ['[Les guides pratiques](/ressources/guides)', 'Par étape du projet, avec ce qui casse en premier. Souvent une dizaine de minutes.'],
          ["[Les comparatifs d'outils IA](/ressources/comparatifs)", 'Avec le critère qui a tranché.'],
          ['[Les outils IA gratuits](/ressources/outils)', "Avec ce que chacun vous demande, e-mail compris."],
          ['[Les articles de terrain](/blog)', `Par durée de lecture, de ${minutes[0]} à ${minutes.at(-1)} minutes.`],
          ["[L'actualité de l'IA](/actualites)", 'Billets datés à la minute, sources citées.'],
        ],
      } },

    { id: 'sujets', fond: 'pâle', 
      h2: "Ce qu'il faut trancher d'abord, sujet par sujet",
      lignes: [
        { t: 'Claude et ChatGPT', q: 'Quel compte ?', p: "Dès que deux personnes y déposent des documents de l'entreprise, prenez un compte d'équipe. [Claude IA, le guide complet](/ressources/guides/claude-ia) dit où poser la limite. Pour le relier à vos logiciels, nous pouvons [intégrer Claude](/services/integration-claude)." },
        { t: 'Les agents IA', q: 'Que fera-t-il sans vous demander ?', p: "Lisez d'abord ce qui sépare [un agent IA d'un chatbot](/ressources/guides/agent-ia-definition). Une tâche s'y prête ? Voyez nos [agents IA pour PME](/services/agents-ia)." },
        { t: "L'automatisation", q: 'Quelle tâche, avant quel outil ?', p: "Le guide des [tâches à automatiser](/ressources/guides/taches-a-automatiser-pme) la fait choisir avec une grille. Pas le temps ? Notre [agence d'automatisation IA](/services/systemes-operationnels-ia) s'en charge." },
        { t: 'La loi', q: 'Qui utilise quoi, et pour quoi faire ?', p: "Vos obligations changent avec l'usage. L'article sur [l'AI Act pour une PME](/blog/ai-act-pme-utilisatrice-ia) donne une grille à remplir." },
        { t: 'Le budget', q: "De quelle aide avez-vous besoin ?", p: "Audit, conseil, formation ou construction : [choisir un accompagnement IA](/ressources/guides/accompagnement-ia-pme) les compare, prix compris, et dit où s'arrêter." },
      ] },

    { id: 'absent', fond: 'papier', 
      h2: 'Nos réponses à quatre questions posées à Google',
      intro: "La réponse, puis la page à lire.",
      cas: [
        { q: 'Agent IA sur mesure ou logiciel SaaS du marché : lequel revient le moins cher sur un an ?', r: `L'abonnement : Dust, par exemple, coûte 1 440 € HT par an à cinq personnes, 2 880 € à dix. Un premier agent sur mesure part de ${euros(PREMIER + 12 * ENTRETIEN)} HT la première année : ${euros(PREMIER)} pour le construire, ${euros(ENTRETIEN)} par mois pour l'héberger et le maintenir. L'usage du modèle d'IA s'ajoute. L'un aide chacun, l'autre travaille seul : voyez [ce que vaut Dust en PME](/blog/dust-avis-prix).` },
        { q: 'Quelle alternative no-code pour créer un logiciel métier sur mesure ?', r: "Un artefact Claude, une base Airtable ou un scénario Make, selon la tâche : notre [agence no-code](/services/agence-no-code) dit lequel prendre et ce qu'il ne fera pas. Lovable montre une idée plus vite encore ; avant d'y mettre de vrais clients, faites [reprendre le prototype par un développeur](/services/mvp-saas)." },
        { q: 'Quel logiciel de GED avec IA pour une PME ?', r: "Pour interroger quelques dizaines de pages, un projet Claude suffit. Au-delà, une [base de connaissance IA](/services/base-de-connaissance-ia) répond d'après vos documents et cite ses sources." },
        { q: 'Quelle agence no-code pour une PME B2B ?', r: "Celle qui montre un outil en service, vous remet les accès sur demande et déconseille parfois le sien. Nos outils : Claude d'abord, puis Make ou n8n pour relier vos logiciels, Airtable ou Notion pour ranger. Pour comparer : [huit agences, la nôtre à part, et dix questions à poser](/ressources/guides/choisir-agence-ia-pme)." },
      ],
      fin: "Posez la vôtre à Simon.",
      boutons: [['15 min avec Simon', 'APPEL']],
      mention: 'Appel gratuit de 15 minutes. Vous aurez la réponse, ou la page à lire.' },

    { id: 'cloture', ancres: ['newsletter'], fond: 'bleu, nuit', 
      h2: 'Une page ne connaît pas votre entreprise',
      texte: "Elle ne sait ni ce que vous refaites à la main, ni ce que cela vous coûte. En 45 minutes de visio, Simon regarde une tâche de votre semaine, et vous recevez par écrit ce qu'il ferait en premier. Vous préférez commencer seul ? Le [diagnostic de maturité](/ressources/diagnostics/maturite-ia) prend quatre minutes.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      maj: `Mise à jour le ${jour(derniere(RESSOURCES))}.` },
  ],
};
