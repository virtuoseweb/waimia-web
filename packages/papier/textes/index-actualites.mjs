import { entrees, nu, Lettres, jour, derniere } from '../gen/scenes/bibliotheque.mjs';
import { typo } from '../gen/scenes/liste15.mjs';

const JOUR = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Paris' }).format(new Date()); // le jour de la construction
const REVU = '2026-12-23'; // le jour où les dates du tableau ont été relues chez les éditeurs

// Ce qu'une ligne dit de plus que le billet : son outil, le jour de l'annonce, qui elle concerne.
// `dit` : le billet en deux phrases, pour l'ouverture ; `fait` : l'annonce en une phrase ; `marque` : l'outil, quand ce n'est pas l'un des quatre
const b = (outil, annonce, si, plus = {}) => ({ outil, annonce, si, ...plus });
const LIGNES = {
  'claude-opus-5-6-sonnet-5-6': b('claude', '2026-12-21', 'une de vos automatisations appelle Claude, ou si vous êtes sur Claude Enterprise.', { fait: 'Anthropic a sorti Opus 5.6 et Sonnet 5.6 le 21 décembre 2026, au même prix que les versions 5.5', dit: "Sonnet 5.6 passe dans l'offre gratuite. Vos automatisations, elles, gardent leur version tant que vous n'y touchez pas." }),
  'gemini-helium-pme': b('gemini', '2026-12-18', 'une automatisation lit vos PDF avec Gemini.', { dit: "Il coûte le prix de l'ancien, mais ne lit plus vos PDF de la même façon." }),
  'mistral-5-nano-flash-pme': b('autre', '2026-12-17', 'un développeur vous propose Mistral pour son prix.', { marque: 'Mistral', dit: "Pas chers, et libres de s'entraîner sur ce que vous leur envoyez." }),
  'chatgpt-skydive-mac-entreprise': b('chatgpt', '2026-12-14', 'vous avez des Mac et un abonnement ChatGPT Business.', { dit: 'ChatGPT clique à votre place sur un Mac. En France, il faut le siège Business Premium.' }),
  'claude-enterprise-auto-routeur-modeles': b('claude', '2026-12-14', 'vous êtes sur Claude Enterprise, où chaque demande se paie.', { dit: 'Claude Enterprise peut choisir le modèle à votre place. Allumé, ce réglage efface vos limites de modèle.' }),
  'gpt-6-3-astra-pme': b('chatgpt', '2026-12-11', "vous payez ChatGPT, ou l'API d'OpenAI.", { dit: 'Trois fois plus d\'usage dans ChatGPT, au même prix. Deux réglages restent à garder éteints.' }),
  'gemini-agent-minis-workspace-pme': b('gemini', '2026-12-09', 'vous êtes sur Google Workspace Business Standard ou Plus.'),
  'claude-managed-agents-amazon-bedrock': b('claude', '2026-12-01', "vous avez déjà un compte chez AWS, le cloud d'Amazon. Sinon, n'en ouvrez pas un pour cela."),
  'n8n-3-stable-migration': b('n8n-make', '2026-12-01', "n8n tourne sur votre serveur et que personne n'en connaît la version."),
  'n8n-self-healing-workflows': b('n8n-make', '2026-12-01', "vos automatisations n8n tombent en panne et que quelqu'un peut relire le correctif."),
  'claude-projets-coordinateur-team': b('claude', '2026-11-30', "vous êtes sur Claude Team et que personne n'a cliqué sur « Keep disabled » avant le 17 décembre."),
  'plugin-make-claude': b('n8n-make', '2026-11-26', 'vous voulez lancer vos scénarios Make depuis une conversation.'),
  'claude-artefacts-applications-bureau': b('claude', '2026-11-24', 'vos salariés se passent des outils faits dans Claude.'),
  'claude-ship-pme': b('claude', '2026-11-23', 'vos développeurs travaillent sur GitHub.'),
  'gpt-6-2-astra-sol-pme': b('chatgpt', '2026-11-17', "un de vos logiciels appelle Sol, le modèle courant d'OpenAI. Pour Astra, lisez plutôt le billet du 12 décembre."),
  'cepd-interet-legitime-ia-lignes-directrices': b('autre', '2026-11-10', "chez vous, une IA traite des données personnelles sans l'accord des gens.", { marque: 'un dossier RGPD' }),
  'claude-design-standalone-fermeture-14-decembre-2026': b('claude', null, "vous avez encore des projets sur l'ancien site. Il est fermé : sortez-les avant leur suppression."),
  'claude-meetings-pme': b('claude', '2026-11-12', 'votre équipe a Claude Team et se réunit sur Google Meet.'),
  'claude-sheets-whiteboards-data': b('claude', '2026-11-10', 'vos tableurs portent des chiffres que tout le monde ne doit pas voir.'),
  'fiche-entreprise-chatgpt-business-hub': b('chatgpt', '2026-11-10', 'vous vendez en ligne et que ChatGPT se trompe sur vous.'),
  'claude-fable-5-2-mythos-5-2': b('claude', '2026-11-09', "vous payez à l'usage Fable, le modèle de Claude pour les gros travaux techniques. Sinon, ne changez rien."),
  'claude-duet-lancement-21-octobre-2026': b('claude', '2026-10-21', "vous attendiez Duet. En France, seule la liste d'attente est ouverte."),
  'hermes-agent-v0-22-modeles-locaux-connecteurs': b('autre', '2026-10-13', 'vous faites tourner Hermes sur votre propre serveur. Testez la mise à jour sur une copie.', { marque: 'Hermes' }),
};

// Un billet publié depuis n'a pas encore sa ligne : son outil se lit à son adresse, et ses premières phrases disent ce qu'il annonce
const OUTILS = [['n8n-make', /n8n|(?:^|-)make(?:-|$)/], ['chatgpt', /chatgpt|(?:^|-)gpt|openai|codex/], ['gemini', /gemini|google|workspace|notebooklm|gmail/], ['claude', /claude|anthropic/]];
const outilDe = (slug) => (OUTILS.find(([, r]) => r.test(slug)) || ['autre'])[0];
const aLHeure = (iso) => (iso.length > 10 ? `${Number(iso.slice(11, 13))} h ${iso.slice(14, 16)}` : '');
export const BILLETS = entrees('actualite').map((e) => { const x = LIGNES[e.slug] || {}, ecrit = e.paru || e.publie;
  return { ...e, ...x, outil: x.outil || outilDe(e.slug), si: x.si && typo(x.si), dit: x.dit || nu(e.raison), court: e.bref || e.titre.replace(/(?:&nbsp;| ):.*$/, ''), ecrit, mois: ecrit.slice(0, 7),
    dates: { annonce: x.annonce && jour(x.annonce, 0), ecrit: [jour(ecrit, 0), aLHeure(ecrit)].filter(Boolean).join(', '), revu: e.maj > e.publie && jour(e.maj, 0) } }; }).sort((x, z) => z.ecrit.localeCompare(x.ecrit));

const total = BILLETS.length, [dernier] = BILLETS, claude = BILLETS.find((e) => e.outil === 'claude'), tous = BILLETS.every((e) => e.si);
const revus = BILLETS.filter((e) => e.dates.revu).length;
const delais = BILLETS.filter((e) => e.annonce).map((e) => Math.round((Date.parse(e.ecrit.slice(0, 10)) - Date.parse(e.annonce)) / 864e5)), vite = delais.filter((n) => n <= 2).length;
const mois = [...new Set(BILLETS.map((e) => e.mois))], nomMois = (m) => jour(`${m}-01`, 0).slice(4), Maj = (t) => t[0].toUpperCase() + t.slice(1);
// « Hermes, Mistral ou un dossier RGPD » : ce que réunit le dernier choix du tri
const marques = [...new Set(BILLETS.filter((e) => e.outil === 'autre').map((e) => e.marque || 'autre chose'))].sort((x, z) => /^(?:un|autre) /.test(x) - /^(?:un|autre) /.test(z) || (x === 'autre chose') - (z === 'autre chose'));
const autres = marques.length > 1 ? `${marques.slice(0, -1).join(', ')} ou ${marques.at(-1)}` : marques[0] || 'autre chose';

// Le fil à reprendre : six billets au plus, parmi ceux qui sont en ligne. Un billet fondu dans un guide sort de la liste, le suivant prend sa place
const FIL = Object.entries({
  'gpt-6-3-astra-pme': ['Si votre équipe travaille dans ChatGPT', 'Un essai à faire sur un vrai livrable, et ce que nous laisserions fermé en attendant.'],
  'n8n-3-stable-migration': ['Si vos automatisations tournent sur n8n', 'Migrer ou rester en 2.x : un avis par situation, puis la marche à suivre.'],
  'claude-projets-coordinateur-team': ['Si vous payez Claude Team', "Laissez votre base commune dans un projet classique, puisqu'un nouveau projet ne se partage pas."],
  'claude-meetings-pme': ['Si vos réunions passent par Google Meet', "Claude peut y prendre des notes devant un client. Décidez-le, et prévenez vos salariés d'abord."],
  'cepd-interet-legitime-ia-lignes-directrices': ["Si l'IA lit des données de clients", 'Trois questions à écrire sur une page, avec la date et une signature.'],
  'fiche-entreprise-chatgpt-business-hub': ['Si vous vendez en ligne', 'Réclamez votre fiche dans ChatGPT, et ne payez personne qui vous promet une meilleure place.'],
  'claude-design-standalone-fermeture-14-decembre-2026': ["Si vous avez dessiné sur l'ancien site de Claude Design", "Il est fermé : sortez vos projets avant qu'Anthropic ne les efface."],
}).filter(([slug]) => BILLETS.some((e) => e.slug === slug)).slice(0, 6).map(([slug, [pour, raison]]) => ({ slug, pour, raison }));
const avant = BILLETS.filter((e) => e !== dernier && !FIL.some((x) => x.slug === e.slug)).slice(0, 3), copilot = BILLETS.find((e) => /copilot/.test(e.slug));

// Ce qui change sans rien faire : le jour, le changement, ce qui reste à faire. `apres` : ce qui reste à faire une fois ce jour passé ; `attend` : la date peut encore bouger
const DATES = [
  ['2026-11-10', "**Claude Team** : [Sheets, Whiteboards et Data](/ressources/guides/claude-ia#nouveautes-team) s'ouvrent à toute l'équipe", 'Choisir lesquels garder : tout couper casse les liens déjà partagés.'],
  ['2026-11-12', '**Claude Team** : [Claude Meetings](/blog/transcription-reunions-ia-salaries#claude-meetings) peut entrer dans un appel avec un client', 'Passer, ou non, en « réunions internes uniquement ».'],
  ['2026-11-24', "**Claude Team** : [un outil fait dans Claude](/blog/claude-artefacts-applications-bureau) (artefact) s'installe sur l'ordinateur", 'Nommer qui peut le modifier : il change alors sur tous les postes.'],
  ['2026-12-01', "**n8n sur votre serveur** : [la version 3](/blog/n8n-3-stable-migration) a pu s'installer seule", 'Lire son numéro. Si c\'est la 3, contrôler vos automatisations planifiées.'],
  ['2026-12-14', "**Claude Design** : [l'ancien site](/blog/claude-design-standalone-fermeture-14-decembre-2026) a fermé, et ce qui y reste sera supprimé", "Sortir vos projets maintenant : Anthropic ne dit pas quand il effacera."],
  ['2026-12-17', '**Claude Team** : les nouveaux projets travaillent même ordinateur fermé', 'Les garder ou les éteindre : ils usent votre forfait plus vite.', { note: 'peu à peu' }],
  ['2026-12-18', '**Claude Team** : Claude peut lire [un code de vérification](/blog/acces-agent-ia-identifiants-pme) reçu, si vous acceptez', 'Le couper si un compte sensible envoie ses codes par e-mail.', { note: 'Enterprise le 19 janvier' }],
  ['2027-01-01', '**API de Google** : [Gemini 3.6 et 3.8 Flash](/blog/gemini-helium-pme) doublent de prix', 'Chercher aussi vos appels à Gemini 2.5 Pro : ils passent par la 3.8.'],
  ['2027-01-05', "**Claude Enterprise** : [l'accès aux modèles](/blog/claude-opus-5-6-sonnet-5-6) et le choix par défaut changent", 'Accepter, ou refuser avant cette date.', { apres: ['2027-01-05', 'Relire la liste des modèles ouverts, rubrique « Models ».'] }],
  ['2027-01-06', "**Claude Enterprise** : Sheets, Whiteboards et Motion s'activent d'office", 'Cliquer avant sur « Keep disabled », ou laisser venir.', { apres: ['2027-01-06', 'Garder ou couper chacun : les fichiers déjà créés restent.'] }],
  ['2027-01-14', '**ChatGPT Enterprise** : [les dots](/ressources/guides/chatgpt-dots), ses agents permanents, deviennent payants', "Choisir qui en garde un : tous y ont accès d'office depuis novembre."],
  ['2027-01-31', "**n8n 1.x** : le support s'arrête (l'article est celui du 1er décembre)", "Passer d'abord en 2.x : aucun chemin direct ne mène à la 3."],
  ['2027-02-01', '**Gmail et Drive** : [les agents IA externes](/blog/google-workspace-agents-ia-mcp) passent par les serveurs de Google', "Demander à votre éditeur s'il sera prêt. Sinon, gare aux lenteurs.", { apres: ['2027-02-01', "Demander à votre éditeur s'il a migré. Sinon, gare aux lenteurs."] }],
  ['2027-03-01', "**Google Workspace** : [les Gems](/blog/gems-gemini-competences-workspace), assistants réglés dans Gemini, s'arrêtent", 'Refaire ceux de Gmail et Docs : il n\'en restera que des brouillons.', { note: 'au plus tôt', attend: true }],
  ['2027-04-30', "**API de Mistral** : [Large 3 et Medium 3.5](/ressources/guides/mistral-ai#mistral-5) s'arrêtent", 'Changer le nom du modèle dans vos automatisations, puis retester.'],
];
const passee = ([d, , , o = {}]) => d <= JOUR && !o.attend, rangees = [...DATES.filter(passee), ...DATES.filter((x) => !passee(x))], faites = DATES.filter(passee).length;
const reste = ([, , r, o = {}]) => (o.apres && JOUR >= o.apres[0] ? o.apres[1] : r);

export default {
  page: { modele: 'index-actualites', route: '/actualites', requete: 'actualité claude', title: 'Actualité Claude et IA pour PME\u00a0: agents, ChatGPT',
    description: "Actualité Claude et IA vue par une PME\u00a0: annonces, ce qui est confirmé, ce que ça change. Billets datés à la minute, signés, sources citées.",
    collection: { nom: 'Actualités IA pour PME\u00a0: agents, Claude, ChatGPT, open source', dit: "Actualités de l'IA vues par une PME\u00a0: ce qui est annoncé, ce qui est confirmé, ce que ça change. Billets datés à la minute, signés Simon Beros, sources citées." } },

  sections: [
    { id: 'heros', fond: 'rue, à l’aube', 
      h1: 'Actualité Claude et IA pour PME.',
      lede: "Une nouveauté à essayer peut attendre. Celle qui s'est activée sans vous demander se règle aujourd'hui.",
      renvoi: ["Voir ce qui s'est activé tout seul", '#dates'],
      reponse: `Dernière actualité de Claude vérifiée par Waimia : ${claude.fait ? `${claude.fait}.` : `[${nu(claude.court)}](${claude.url}), billet du ${jour(claude.ecrit)}.`} Depuis ${nomMois(mois.at(-1))} ${mois.at(-1).slice(0, 4)}, ${total} billets disent à une PME ce qu'une annonce change pour elle, et ce que l'éditeur n'a pas confirmé. Chacun est daté, signé, avec ses sources.`,
      boutons: [['Trier les billets par outil', '#liste'], ['15 min avec Simon', 'APPEL']],
      mention: tous ? 'Chaque ligne dit qui elle concerne.' : 'Presque chaque ligne dit qui elle concerne.',
      appel: "L'appel est gratuit, avec celui qui écrit ces billets : apportez l'annonce qui vous inquiète.",
      une: { etiquette: 'Le dernier billet', slug: dernier.slug, dates: `${dernier.annonce ? `Annoncé le ${dernier.dates.annonce}, écrit` : 'Écrit'} le ${dernier.dates.ecrit.replace(', ', ' à ')}.`, p: `${dernier.si ? `Vous concerne si ${dernier.si} ` : ''}${dernier.dit}` },
      entrees: { annonce: "Les jours d'avant", l: avant.map((e) => ({ slug: e.slug, p: `Le ${jour(e.ecrit, 0)}. ${e.dit}` })) } },

    { id: 'verifier', fond: 'papier', 
      h2: "Nous vérifions chaque annonce avant d'en parler",
      p: [
        "Une annonce dit ce qui sort. Elle dit rarement ce qui est ouvert en France, ni ce qu'une équipe de dix personnes paiera. Encore moins ce qui cessera de marcher dans une automatisation en place.",
        `Nous cherchons ces réponses sur les pages de l'éditeur, et chaque source porte sa date de lecture. S'il ne répond pas, le billet l'écrit. Sur ${delais.length} annonces datées, ${vite} ont eu leur billet en un ou deux jours. La plus lente a attendu ${Math.max(...delais)} jours.`,
        "Claude revient souvent, parce que nous l'installons par défaut. Les autres billets suivent ChatGPT, Gemini, Mistral, les textes européens sur l'intelligence artificielle, et deux outils qui relient vos logiciels : n8n et Make.",
        `Une actualité vieillit vite : GPT-6.2 Astra a été remplacé en moins d'un mois. ${Lettres(revus)} billets ont été revus depuis leur parution.`,
        "Pour retrouver une date, ouvrez le [calendrier des sorties de Claude](/ressources/outils/calendrier-sorties-claude).",
      ],
      signature: 'Billets signés Simon Beros.' },

    { id: 'six', fond: 'clair', 
      h2: `Reprenez le fil en ${Lettres(FIL.length).toLowerCase()} billets`,
      choisis: FIL },

    { id: 'dates', fond: 'bleu, nuit', 
      h2: 'Ce qui change chez vous même si vous ne faites rien',
      intro: `Cherchez le nom de votre outil. ${Lettres(faites)} de ces changements sont déjà en place, sans un clic de votre part. Ceux de Claude Team se coupent encore : un propriétaire du compte ouvre « Paramètres de l'organisation ».`,
      groupes: ['Déjà en place', 'Bientôt'],
      table: { legende: `Dates relues chez les éditeurs le ${jour(REVU)}`, tetes: ['Date', 'Ce qui change', 'Ce qui vous reste à faire'],
        lignes: rangees.map((x, i) => [`${jour(x[0], i === 0 || x[0].slice(0, 4) !== rangees[i - 1][0].slice(0, 4))}${x[3]?.note ? `, ${x[3].note}` : ''}`, x[1], reste(x)]),
        note: "API : l'accès par lequel vos logiciels appellent un modèle. L'article lié donne les montants connus et cite la page de l'éditeur.",
        auto: { jours: rangees.map(([d]) => d), faites } } },

    { id: 'liste', fond: 'papier', 
      h2: "L'actualité de Claude, de ChatGPT et des autres, mois par mois",
      intro: tous ? "Chaque ligne dit d'abord qui elle concerne. Si ce n'est pas vous, passez." : "Une ligne dit d'abord qui elle concerne. Si ce n'est pas vous, passez.",
      filtre: {
        invitation: 'Quel outil utilisez-vous ? Triez les billets',
        criteres: [
          { nom: 'Votre outil', choix: [['Claude', 'outil=claude'], ['ChatGPT', 'outil=chatgpt'], ['Gemini ou Google Workspace', 'outil=gemini'], ['n8n ou Make', 'outil=n8n-make'], [Maj(autres), 'outil=autre']].filter(([, q]) => BILLETS.some((e) => `outil=${e.outil}` === q)) },
          { nom: 'Paru en', choix: mois.slice(0, 3).map((m) => [Maj(nomMois(m)), `mois=${m}`]) },
        ],
        defaut: `Les ${total} billets, le plus récent en haut.`,
        compte: ['un billet', 'billets'],
        vide: "Rien sur cet outil ce mois-là. Gardez l'outil, enlevez le mois : ses billets reviennent.",
        toutVoir: `Revoir les ${total}`,
      },
      etiquettes: { si: 'Vous concerne si', annonce: 'Annoncé le', ecrit: 'Écrit le', revu: 'Revu le' },
      mois: mois.map((m) => `${Maj(nomMois(m))} ${m.slice(0, 4)}`) },

    { id: 'outils', fond: 'pâle', 
      h2: "Un guide par outil, même sans actualité",
      intro: "Un billet dit ce qui change, un guide dit comment s'en servir. Celui de Gemini a été revu le lendemain de Helium, celui de Mistral AI le lendemain de Mistral 5.",
      lignes: [
        { t: 'Microsoft Copilot', p: `${copilot ? `Le dernier billet : [${nu(copilot.court)}](${copilot.url}).` : `Aucun billet depuis ${nomMois(mois.at(-1))} ${mois.at(-1).slice(0, 4)}.`} Le prix des licences et leurs limites sont dans [Microsoft 365 Copilot en PME](/blog/microsoft-365-copilot-avis-prix).` },
        { t: 'Claude', p: "[Claude IA, le guide complet](/ressources/guides/claude-ia) part de zéro. Dix personnes s'en servent déjà ? Voyez comment [déployer Claude en entreprise](/services/integration-claude)." },
        { t: 'ChatGPT', p: '[ChatGPT, le guide complet](/ressources/guides/chatgpt) compare les offres et dit où partent vos messages.' },
        { t: 'Gemini', p: "Vous êtes sur Google Workspace ? Il est peut-être déjà payé. Vérifiez dans [le guide de Gemini](/ressources/guides/gemini)." },
        { t: 'Mistral AI', p: "Son assistant, Vibe (ex-Le Chat), apprend de vos échanges si vous ne dites rien. [Le guide Mistral AI](/ressources/guides/mistral-ai) montre comment refuser." },
        { t: 'Un agent IA', p: "Un vendeur vous en propose un ? Lisez [la définition d'un agent IA](/ressources/guides/agent-ia-definition) avant sa démonstration." },
        { t: 'Une obligation légale', p: "La page [conformité IA](/conformite-ia) réunit le RGPD et le règlement européen sur l'IA." },
        { t: "Rien d'installé", p: "Partez de votre semaine. Cinq critères disent [quelles tâches automatiser d'abord](/ressources/guides/taches-a-automatiser-pme)." },
      ],
      fin: "Une annonce vous inquiète encore ? Lisons-la ensemble.",
      boutons: [['15 min avec Simon', 'APPEL']],
      mention: 'Appel gratuit de 15 minutes.' },

    { id: 'suivre', fond: 'papier', 
      h2: 'Pour suivre sans revenir ici : le flux ou la lettre',
      lignes: [{ t: 'Le flux RSS', p: 'Chaque billet, en entier, dans votre lecteur : [ouvrir le flux](/actualites/rss.xml).' }],
      lettre: { t: 'La lettre', p: 'Nos notes de terrain, une fois par mois au plus.', champ: 'Votre e-mail', envoyer: 'Recevoir la lettre', mention: 'Désinscription en un clic. [Confidentialité](/politique-confidentialite).' } },

    { id: 'cloture', fond: 'rue, matin', 
      h2: 'Aucune de ces annonces ne dit par où commencer chez vous',
      texte: "L'appel de 15 minutes répond à une question sur un billet. L'audit gratuit, 45 minutes en visio, regarde votre entreprise : vous recevez par écrit la première tâche à confier à l'IA. Seul, commencez par [le diagnostic](/ressources/diagnostics/maturite-ia), en quatre minutes.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      signature: `Page mise à jour le ${jour(derniere(BILLETS))} par [Simon Beros](/equipe/simon-beros).` },
  ],
};
