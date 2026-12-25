import { entrees, lettres as L, Lettres as M } from '../gen/scenes/bibliotheque.mjs';

export const ARTICLES = entrees('article', { 'ia-editeur-saas': 'conseil' }); // rangé avec les autres métiers
const articles = ARTICLES, n = articles.length;
// « la plupart se lisent en six à dix minutes » : huit articles sur dix, mesurés
const minutes = articles.map((e) => e.minutes).filter(Boolean).sort((a, z) => a - z), au = (part) => minutes[Math.round((minutes.length - 1) * part)];
// Les articles écrits pour un métier : le nom de la page de ce métier, quand elle existe
const METIERS = {
  'ia-agence-immobiliere': ['immobilier', '[Immobilier](/secteurs/immobilier)'],
  'ia-entreprise-de-proprete': ['proprete'],
  'ia-agence-communication': ['communication'],
  'ia-esn': ['esn', '[ESN](/secteurs/esn)'],
  'ia-editeur-saas': ['saas', '[Logiciel](/secteurs/startup-logiciel)'],
  'ia-organisme-de-formation': ['formation', '[Formation](/secteurs/formation)'],
  'ia-cabinet-conseil': ['conseil', '[Conseil](/secteurs/conseil)'],
  'ia-cabinet-comptable': ['comptable', '[Comptabilité](/secteurs/comptabilite)'],
};
const metiers = Object.keys(METIERS).filter((s) => articles.some((e) => e.slug === s)).length;
const THEMES = ['claude', 'agents', 'automatisation', 'acquisition', 'conformite'], compte = (t) => articles.filter((e) => e.theme === t).length, ranges = THEMES.reduce((a, t) => a + compte(t), 0);
const premier = THEMES.every((t) => compte(t) <= compte('claude')) ? 'Le thème le plus fourni : quel' : 'Quel';

export default {
  page: { modele: 'index-blog', route: '/blog', requete: 'blog ia', title: 'Blog IA pour PME\u00a0: automatisation et notes de terrain',
    description: "Blog IA pour PME\u00a0: notes de terrain de Simon Beros sur l'intelligence artificielle et l'automatisation. Agents IA, n8n, Claude, CRM, coûts datés et sourcés.",
    collection: { nom: 'Blog IA et automatisation pour PME\u00a0: notes de terrain', dit: "Notes de terrain de Simon Beros sur l'IA et l'automatisation en PME\u00a0: agents IA, n8n, Claude, CRM, pilotage. Méthodes, comparatifs, coûts datés et sourcés." } },

  sections: [
    { id: 'heros', fond: 'rue, nuit',
      h1: 'Blog IA et automatisation en PME.',
      lede: `Le blog IA de Waimia réunit ${n} articles sur l'intelligence artificielle et l'automatisation en PME, écrits par Simon Beros, datés et sourcés. Cherchez par sujet ou par durée : la plupart se lisent en ${L(au(.1))} à ${L(au(.9))} minutes, et ${L(metiers)} partent d'un métier précis.`,
      boutons: [[`Voir les ${n} articles`, '#tous']],
      signature: ['Écrit et signé', 'par [Simon Beros](/equipe/simon-beros)'],
      question: 'Combien de minutes avez-vous ?',
      consigne: 'Touchez une durée : la liste, plus bas, ne garde que ces articles.' },

    { id: 'tous', fond: 'papier',
      h2: 'Tous les articles du blog IA',
      intro: "Choisissez une durée ou un sujet : la liste ne garde que les articles qui y répondent." },

    { id: 'selection', fond: 'pâle',
      h2: 'Six articles à lire en premier',
      intro: ['Un par sujet, du plus court au plus long :', 'de lecture.'],
      choisis: [
        { slug: 'application-metier-exemples-pme', court: 'Application métier', cale: -2 },
        { slug: 'claude-pro-vs-team', court: 'Claude Pro ou Team' },
        { slug: 'comptes-ia-personnels-depart-salarie', court: "Départ d'un salarié et\u00a0IA" },
        { slug: 'agent-ia-entreprise-exemples', court: 'Agents\u00a0IA par\u00a0fonction' },
        { slug: 'facture-electronique-reception-pme', court: 'Facture électronique' },
        { slug: 'refonte-site-seo-sans-perdre-trafic', court: 'Refonte de site' },
      ] },

    { id: 'metiers', fond: 'bleu, nuit',
      source: { metiers: METIERS },
      h2: 'Votre métier est-il traité ?',
      legende: `**${M(metiers)} articles partent d'un métier précis.** Chacun donne cinq consignes à copier. La page du secteur est à côté, quand elle existe.`,
      tetes: ['Métier', "Ce que l'article traite", 'Lecture', 'Le secteur'],
      absent: { h3: "Votre métier n'y est pas ?", p: "Il a peut-être déjà [sa page parmi les métiers](/secteurs). Sinon, partez de la tâche, elle se ressemble de l'un à l'autre :",
        portes: [['relancer un devis', '/blog/automatiser-relance-devis-n8n'], ['déléguer la saisie comptable', '/ressources/guides/automatisation-comptable'], ['trier les e-mails', '/blog/trier-emails-entrant-claude-n8n']] } },

    { id: 'genres', fond: 'papier',
      h2: "Un blog d'intelligence artificielle, quatre sortes d'articles",
      girouette: `${n} articles`,
      intro: "Selon que vous voulez faire, choisir, vérifier ou réfléchir, vous n'ouvrirez pas le même. Tous citent leurs sources ; quand une méthode a un coût ou une limite, ils les donnent.",
      sortes: [
        { t: 'Des tutoriels pas\u00a0à\u00a0pas', slug: 'automatiser-relance-devis-n8n', p: 'La relance de devis avec n8n' },
        { t: "Des comparatifs d'offres", slug: 'chatgpt-pro-ou-business-petite-equipe', p: 'ChatGPT Pro ou Business, pour une petite équipe' },
        { t: 'Des grilles de lecture', slug: 'ai-act-pme-utilisatrice-ia', p: "L'AI\u00a0Act pour une PME qui utilise ChatGPT ou Claude" },
        { t: 'Et des essais', slug: 'remplacer-excel-par-une-application', p: 'Garder son tableur, ou en faire une application' },
      ],
      fin: [
        "Les articles se regroupent par [thème](#themes), avec un guide pour commencer. Les [actualités de l'IA](/actualites) ont leur propre page, avec l'heure et les sources de chaque\u00a0billet.",
        "Une [newsletter mensuelle](#newsletter) reprend l'essentiel, sans promotion. Pour savoir ce qui s'applique à votre entreprise, l'[audit IA gratuit de 45 minutes](/audit-ia-pme) part de vos tâches réelles et finit par un compte rendu\u00a0écrit.",
      ] },

    { id: 'themes', fond: 'papier',
      h2: 'Les articles par thème',
      intro: `${M(THEMES.length)} thèmes réunissent ${ranges} des ${n} articles. Pour une vue d'ensemble, ouvrez d'abord [IA pour PME en 2026 : le guide complet](/blog/ia-pme-guide-complet-2026).`,
      lignes: [
        { theme: 'claude', couleur: 'var(--b52)', p: `${premier} abonnement prendre, quoi confier à Claude au bureau, comment écrire une consigne que toute l'équipe réutilise. ChatGPT, Copilot et Gemini y sont aussi traités.`, guide: { type: 'Commencer par le guide', t: 'Claude IA : le guide complet', slug: 'claude-ia' } },
        { theme: 'agents', couleur: 'var(--c-agents)', p: "Ce qu'un agent traite seul, la nuit et le week-end compris, ce qui attend un humain, et comment lui ouvrir vos logiciels sans donner vos mots de passe.", guide: { type: 'Commencer par le guide', t: "Définition d'un agent IA", slug: 'agent-ia-definition' } },
        { theme: 'automatisation', couleur: 'var(--b76)', p: "Des tutoriels avec n8n, un outil qui relie vos logiciels : la relance de devis, la veille, le tri des e-mails. Et deux questions avant de commencer : ce que coûte Make, et combien laisser dépenser à l'IA. Pour confier le travail : [notre agence d'automatisation IA](/services/systemes-operationnels-ia).", guide: { type: 'Commencer par le guide', t: "Les tâches à automatiser d'abord", slug: 'taches-a-automatiser-pme' } },
        { theme: 'acquisition', couleur: 'var(--c-sites)', p: 'Être trouvé par Google, cité par ChatGPT et par Perplexity, et demander aux IA de ne pas apprendre sur vos pages.', guide: { type: 'Commencer par le guide', t: "L'audit GEO à faire soi-même", slug: 'audit-geo-pme' } },
        { theme: 'conformite', couleur: 'var(--c-conseil)', p: "Les deux règlements européens, sur l'IA (AI\u00a0Act) et sur les données personnelles (RGPD), cas par cas : une réunion à transcrire, des avis clients à analyser, un questionnaire de sécurité à remplir.", guide: { type: "Commencer par l'article", t: "L'AI\u00a0Act pour une PME qui utilise ChatGPT ou Claude", slug: 'ai-act-pme-utilisatrice-ia' } },
      ] },

    { id: 'newsletter', fond: 'bleu, jour',
      h2: 'Un essai par mois, au plus',
      texte: "Tout ce que nous aurions voulu lire avant de commencer un chantier. Jamais de promotion.",
      champ: 'Votre e-mail', envoyer: 'Recevoir la lettre', mention: 'Désinscription en un clic. [Confidentialité](/politique-confidentialite).' },

    { id: 'fin', fond: 'rue, nuit',
      h2: "Une question que l'article ne règle pas ?",
      texte: "Posez-la à Simon en 15 minutes, gratuitement. Vous repartez avec une réponse, même si c'est d'attendre.",
      boutons: [['15 min avec Simon', 'APPEL']],
      suite: '[Faire le diagnostic](/ressources/diagnostics/maturite-ia) : dix questions pour savoir par où commencer, sans donner votre e-mail.' },
  ],
};
