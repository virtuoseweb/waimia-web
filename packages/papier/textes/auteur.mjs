import cat from '../donnees/catalogue.mjs';

// Les articles du site, le plus récent d'abord. Leur date vient de leur page ; leur titre aussi, sauf ceux que nous raccourcissons plus bas.
const enClair = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).replace(/^1 /, '1er ');
const ARTICLES = cat.filter((c) => c.genre === 'article' && !c.noindex).sort((a, b) => b.publie.localeCompare(a.publie));
const lien = (a, titre = a.titre) => `[${titre}](${a.url})`, article = (slug, titre) => ARTICLES.filter((a) => a.slug === slug).map((a) => [lien(a, titre), enClair(a.publie)]);
const DERNIER = ARTICLES[0];

export default {
  page: { modele: 'auteur', route: '/equipe/simon-beros', requete: 'simon beros', title: 'Simon Beros, ingénieur en systèmes IA · Waimia' },

  sections: [
    { id: 'heros', fond: 'rue, jour (clair)', img: '/images/simon/simon-beros.webp',
      fil: [['Accueil', '/'], ['Le studio', '/agence'], ['Simon Beros']],
      h1: 'Simon Beros, ingénieur en systèmes IA',
      reponse: "Je suis Simon Beros, fondateur de [Waimia](/). Je conçois et je construis des systèmes d'intelligence artificielle pour les TPE et PME : des automatisations, des agents IA, des applications métier, que je mets en production moi-même. Waimia est une agence IA basée à Bordeaux et active à distance partout en France.",
      suite: "Vous venez sans doute d'un article que j'ai signé. Avant de me croire, lisez [ce que je vous déconseille de m'acheter](#contre).",
      boutons: [['15 min avec Simon', 'APPEL']],
      mention: 'Appel direct avec Simon, sans commercial. Gratuit, 15 minutes, pour une question précise.',
      profils: '[LinkedIn](https://www.linkedin.com/in/simon-beros/) et [GitHub](https://github.com/virtuoseweb).',
      legende: "C'est moi que vous aurez au rendez-vous.",
      acces: [['Où me vérifier', '#verifier'], ["D'où je viens", '#parcours'], ['Mes articles, par question', '#ecrits']] },

    { id: 'theatre', fond: 'nuit (sombre)', 
      h2: 'Le théâtre IA fait applaudir. Je ne le vends pas.',
      texte: ["J'appelle théâtre IA ce qui impressionne en réunion et ne traite pas une seule demande de client le mois suivant."],
      colonnes: ['Ce qui fait applaudir', 'Ce que je fais à la place'],
      paires: [
        ['Une démonstration qui fait waouh', "La tâche la plus répétitive, celle que quelqu'un refait chaque matin"],
        ["Un gain annoncé avant d'avoir compté", 'Un relevé avant, un relevé après, sur vos données'],
        ['Des agents qui se parlent entre eux', 'Un travail précis, et votre accord pour ce qui vous engage']],
      exemple: { h3: "Chez Amploi, l'agent publie, l'équipe choisit", p: "L'équipe donne un sujet. L'agent IA écrit la page et la met en ligne : une heure d'échange, au lieu de douze heures de publication (notre estimation, décembre 2026). Voir [la mission d'Amploi](/cas-clients/amploi)." },
      suite: 'Mes autres refus sont dans [le manifeste](/manifesto).' },

    { id: 'contre', fond: 'papier', 
      h2: "Ce que j'ai écrit contre mes propres services",
      intro: "Je vends ce dont je parle, vous avez raison de vous méfier. Voici, pour chaque service, la phrase où je vous en dissuade.",
      question: "Que pensiez-vous m'acheter ?",
      libelles: { appel: 'Appelez-moi quand même si…' },
      choix: [
        { t: 'Un agent IA', citation: '« Je déconseille de commencer par un agent. Si les étapes sont toujours les mêmes, une automatisation avec une étape de modèle sera plus fiable et moins chère ».', origine: "« Une étape de modèle » : l'IA lit un texte, une fois, entre deux règles fixes. [Agent IA Claude : quatre façons d'en construire un](/blog/creer-agent-ia-claude), 6 octobre 2026", appel: "le chemin change d'une demande à l'autre." },
        { t: 'Un logiciel sur mesure', citation: '« Si un logiciel du marché fait le travail sans contournement, achetez-le. Si le process bouge encore, vous financeriez un outil à refaire. »', origine: '[Combien coûte un logiciel métier sur mesure](/blog/combien-coute-logiciel-metier-sur-mesure), 7 décembre 2026', appel: 'votre équipe contourne déjà le logiciel que vous payez.' },
        { t: 'Une formation', citation: "« Je déconseille de former tant que l'entreprise n'a pas choisi son outil ni ouvert de compte professionnel ».", origine: '[Formation IA générative : le programme à exiger](/blog/formation-ia-generative-pme), 5 novembre 2026', appel: 'les comptes sont ouverts et vos règles sur les données sont écrites.' },
        { t: 'Être cité par ChatGPT', citation: '« Je déconseille donc de payer une « position garantie dans ChatGPT ». Personne ne peut la vendre ».', origine: '[Apparaître dans ChatGPT](/blog/apparaitre-dans-chatgpt-pme), 19 octobre 2026', appel: 'vos relevés montrent un concurrent cité à votre place.' },
        { t: 'Claude, branché à vos outils', citation: '« Je déploie Claude chez mes clients, ce qui biaise mon regard : faites donc tourner deux offres pendant une semaine sur les mêmes cinq tâches réelles ».', origine: '[Claude Team, ChatGPT Business ou Mistral Vibe Team](/blog/claude-chatgpt-mistral-offres-equipe), 1er novembre 2026', appel: "l'essai est fait, et qu'il reste à brancher le gagnant." }] },

    { id: 'verifier', fond: 'clair', 
      h2: "Quatre faits à vérifier, et une certification que je n'ai pas",
      table: { legende: 'À contrôler vous-même', tetes: ["Ce que j'affirme", 'Où le contrôler'], lignes: [
        ['Mon entreprise existe depuis le 15 octobre 2020', 'Date et SIREN dans les [mentions légales](/mentions-legales)'],
        ['Je suis référencé comme Activateur France Num', '[Ma fiche sur francenum.gouv.fr](https://www.francenum.gouv.fr/activateurs/beros-simon)'],
        ["J'ai livré un agent IA à trois clients", 'Amploi, [Createca](/cas-clients/createca), [Les Carnets de Montpellier](/cas-clients/les-carnets-de-montpellier)'],
        ["Je dis quand et comment un chiffre est mesuré, ou s'il est estimé", "[Sources et méthodologie](/sources-methodologie), où un chiffre est suivi jusqu'au bout"],
        ["La certification Claude Certified Architect, d'Anthropic : je la prépare", "Pas encore obtenue, et [mon article sur le métier](/blog/architecte-ia-role-pme) le dit"],
      ] } },

    { id: 'parcours', fond: 'papier', 
      h2: 'Simon Beros : VirtuoseWeb en 2020, Waimia en 2024, une seule entreprise',
      dates: [
        ['Avant 2020', "Classe préparatoire HEC au lycée Ozenne, puis DUT Métiers du multimédia et de l'internet, option développement web, avec les mathématiques qui préparent au cycle d'ingénieur."],
        ['2020', "Le 15 octobre, après le Covid, je deviens indépendant. Je crée VirtuoseWeb à Montpellier, pour construire les sites web de PME."],
        ['2024', "Je lance Waimia : automatisations, agents IA et logiciels métier."]],
      texte: ["Mon e-mail et mon GitHub portent encore l'ancien nom. Je travaille depuis [Bordeaux](/implantations/bordeaux), et je me déplace au besoin."] },

    { id: 'ecrits', fond: 'clair', 
      h2: 'Mes articles, selon la question que vous vous posez',
      groupes: [
        { h3: 'Par où commencer ?', l: [
          ...article('ia-pme-guide-complet-2026', 'IA pour PME : le guide complet'),
          ...article('agent-ia-vs-automatisation-classique-2026', 'Agent IA ou automatisation : choisir étape par étape')] },
        { h3: 'Quel abonnement payer ?', l: [
          ...article('claude-pro-vs-team', 'Claude Pro ou Team pour une équipe'),
          ...article('microsoft-365-copilot-avis-prix', 'Microsoft 365 Copilot : prix, avis et limites')] },
        { h3: 'Ai-je le droit ?', l: [
          ...article('ai-act-pme-utilisatrice-ia', 'AI Act : vos obligations avec ChatGPT ou Claude'),
          ...article('transcription-reunions-ia-salaries', "Transcrire une réunion avec l'IA : ce que l'employeur fait avant")] }],
      suite: `Une autre question ? Cherchez dans [tous les articles](/blog). Le dernier paru, le ${enClair(DERNIER.publie)} : ${lien(DERNIER)}.` },

    { id: 'questions', fond: 'papier', 
      h2: "Je décide avec vous ce que l'IA fera ou non",
      questions: [
        { q: 'À quoi juger votre travail ?', r: ["À six documents, que je conseille d'exiger de tout prestataire, moi compris. La carte des usages, le schéma d'architecture, le registre des données, la matrice des droits, le plan de mesure, la charte d'usage."] },
        { q: 'Qui fait le travail pendant la mission ?', r: ["Moi, du premier appel à la mise en production, avec le RGPD et l'AI Act, la loi européenne sur l'IA. S'il faut un autre savoir-faire, j'appelle un partenaire. [La méthode en quatre étapes](/agence/methode) dit ce que je vous demande en retour."] },
        { q: 'Avec quels outils ?', r: ["n8n et Make relient vos logiciels, Claude et OpenAI lisent et rédigent, TypeScript sert aux applications. Je choisis d'abord selon la personne qui s'en occupera chez vous. Voir [la stack, couche par couche](/technologies)."] },
        { q: 'Qui anime les formations ?', r: ["Moi, sur vos outils et vos documents. Le reste du temps, je construis des agents. Voir les [formations IA](/formations)."] }] },

    { id: 'cloture', fond: 'rue, nuit (sombre)', 
      h2: 'Quinze minutes pour savoir par où commencer',
      texte: ["Dites-moi quelle corvée revient chaque semaine. Si la bonne réponse est de ne rien m'acheter, vous l'aurez aussi. Pour faire le tour de l'entreprise et recevoir un document écrit, prenez plutôt l'audit gratuit de 45 minutes."],
      boutons: [['15 min avec Simon', 'APPEL']],
      mention: 'Choisissez un créneau : appel gratuit de 15 minutes, et un premier geste à faire avec ou sans moi.' },
  ],
};
