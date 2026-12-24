import cat from '../donnees/catalogue.json' with { type: 'json' };
const JOUR = '2026-12-24';
const REVU = '2026-12-23';
const MAJ = '2026-12-24';
const actus = cat.filter((e) => e.genre === 'actualite' && !e.noindex);

const b = (outil, annonce, ecrit, si, plus = {}) => ({ outil, annonce, ecrit, si, ...plus });
const BILLETS = {
  'claude-opus-5-6-sonnet-5-6': b('claude', '2026-12-21', '2026-12-22T08:04', 'une de vos automatisations appelle Claude, ou si vous êtes sur Claude Enterprise.', { fait: 'Anthropic a sorti Opus 5.6 et Sonnet 5.6 le 21 décembre 2026, au même prix que les versions 5.5', bref: "Sonnet 5.6 passe dans l'offre gratuite. Vos automatisations, elles, gardent leur version tant que vous n'y touchez pas." }),
  'gemini-helium-pme': b('gemini', '2026-12-18', '2026-12-19T08:09', 'une automatisation lit vos PDF avec Gemini.', { bref: "Il coûte le prix de l'ancien, mais ne lit plus vos PDF de la même façon." }),
  'mistral-5-nano-flash-pme': b('autre', '2026-12-17', '2026-12-18T08:05', 'un développeur vous propose Mistral pour son prix.', { nom: 'Mistral', bref: "Pas chers, et libres de s'entraîner sur ce que vous leur envoyez." }),
  'chatgpt-skydive-mac-entreprise': b('chatgpt', '2026-12-14', '2026-12-16T07:56', 'vous avez des Mac et un abonnement ChatGPT Business.', { bref: 'ChatGPT clique à votre place sur un Mac. En France, il faut le siège Business Premium.' }),
  'claude-enterprise-auto-routeur-modeles': b('claude', '2026-12-14', '2026-12-15T08:00', 'vous êtes sur Claude Enterprise, où chaque demande se paie.', { bref: 'Claude Enterprise peut choisir le modèle à votre place. Allumé, ce réglage efface vos limites de modèle.' }),
  'gpt-6-3-astra-pme': b('chatgpt', '2026-12-11', '2026-12-12T08:20', "vous payez ChatGPT, ou l'API d'OpenAI.", { bref: 'Trois fois plus d\'usage dans ChatGPT, au même prix. Deux réglages restent à garder éteints.' }),
  'gemini-agent-minis-workspace-pme': b('gemini', '2026-12-09', '2026-12-11T08:21', 'vous êtes sur Google Workspace Business Standard ou Plus.'),
  'claude-managed-agents-amazon-bedrock': b('claude', '2026-12-01', '2026-12-04T08:02', "vous avez déjà un compte chez AWS, le cloud d'Amazon. Sinon, n'en ouvrez pas un pour cela."),
  'n8n-3-stable-migration': b('n8n-make', '2026-12-01', '2026-12-03T08:01', "n8n tourne sur votre serveur et que personne n'en connaît la version."),
  'n8n-self-healing-workflows': b('n8n-make', '2026-12-01', '2026-12-02T08:07', "vos automatisations n8n tombent en panne et que quelqu'un peut relire le correctif."),
  'claude-projets-coordinateur-team': b('claude', '2026-11-30', '2026-12-01T07:58', "vous êtes sur Claude Team et que personne n'a cliqué sur « Keep disabled » avant le 17 décembre."),
  'plugin-make-claude': b('n8n-make', '2026-11-26', '2026-11-27T07:52', 'vous voulez lancer vos scénarios Make depuis une conversation.'),
  'claude-artefacts-applications-bureau': b('claude', '2026-11-24', '2026-11-25T08:01', 'vos salariés se passent des outils faits dans Claude.'),
  'claude-ship-pme': b('claude', '2026-11-23', '2026-11-24T08:00', 'vos développeurs travaillent sur GitHub.'),
  'gpt-6-2-astra-sol-pme': b('chatgpt', '2026-11-17', '2026-11-19T19:03', "un de vos logiciels appelle Sol, le modèle courant d'OpenAI. Pour Astra, lisez plutôt le billet du 12 décembre."),
  'cepd-interet-legitime-ia-lignes-directrices': b('autre', '2026-11-10', '2026-11-17T07:58', "chez vous, une IA traite des données personnelles sans l'accord des gens.", { nom: 'un dossier RGPD' }),
  'claude-design-standalone-fermeture-14-decembre-2026': b('claude', null, '2026-11-16T10:15', "vous avez encore des projets sur l'ancien site. Il est fermé : sortez-les avant leur suppression."),
  'claude-meetings-pme': b('claude', '2026-11-12', '2026-11-13T08:02', 'votre équipe a Claude Team et se réunit sur Google Meet.'),
  'claude-sheets-whiteboards-data': b('claude', '2026-11-10', '2026-11-12T08:06', 'vos tableurs portent des chiffres que tout le monde ne doit pas voir.'),
  'fiche-entreprise-chatgpt-business-hub': b('chatgpt', '2026-11-10', '2026-11-12T08:06', 'vous vendez en ligne et que ChatGPT se trompe sur vous.'),
  'claude-fable-5-2-mythos-5-2': b('claude', '2026-11-09', '2026-11-11T11:00', "vous payez à l'usage Fable, le modèle de Claude pour les gros travaux techniques. Sinon, ne changez rien."),
  'claude-duet-lancement-21-octobre-2026': b('claude', '2026-10-21', '2026-10-24T15:36', "vous attendiez Duet. En France, seule la liste d'attente est ouverte."),
  'hermes-agent-v0-22-modeles-locaux-connecteurs': b('autre', '2026-10-13', '2026-10-24T15:36', 'vous faites tourner Hermes sur votre propre serveur. Testez la mise à jour sur une copie.', { nom: 'Hermes' }),
};

const non = (t) => { throw new Error(`index-actualites : ${t}`); };
for (const e of actus) { const x = BILLETS[e.slug] || non(`${e.slug} n'a pas sa ligne`); if (x.ecrit.slice(0, 10) !== e.publie) non(`${e.slug} : ${e.publie} au catalogue, ${x.ecrit} ici`); }
for (const s of Object.keys(BILLETS)) if (!actus.some((e) => e.slug === s)) non(`${s} n'est plus au catalogue`);
if (actus.some((e) => /copilot/i.test(e.slug))) non('un billet parle de Copilot : la première ligne de la section « outils » est à réécrire');

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const jour = (iso, an) => { const [a, m, j] = iso.slice(0, 10).split('-').map(Number); return `${j === 1 ? '1er' : j} ${MOIS[m - 1]}${an ? ` ${a}` : ''}`; };
const heure = (iso) => `${Number(iso.slice(11, 13))} h ${iso.slice(14, 16)}`;
const Maj = (t) => t[0].toUpperCase() + t.slice(1);
const lettres = (n) => ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze'][n] || String(n);
const tri = Object.keys(BILLETS).sort((x, z) => BILLETS[z].ecrit.localeCompare(BILLETS[x].ecrit));
const revus = actus.filter((e) => e.maj > e.publie).length;
const dernier = tri[0], claude = tri.filter((s) => BILLETS[s].outil === 'claude');
const delai = (x) => Math.round((Date.parse(x.ecrit.slice(0, 10)) - Date.parse(x.annonce)) / 864e5);
const delais = tri.filter((s) => BILLETS[s].annonce).map((s) => delai(BILLETS[s])), vite = delais.filter((n) => n <= 2).length;
const mois = [...new Set(tri.map((s) => BILLETS[s].ecrit.slice(0, 7)))], nomMois = (m) => MOIS[Number(m.slice(5)) - 1];
const autres = [...new Set(tri.filter((s) => BILLETS[s].outil === 'autre').map((s) => BILLETS[s].nom || non(`${s} : « nom » manque`)))].sort((x, z) => /^un /.test(x) - /^un /.test(z));

const SIX = ['gpt-6-3-astra-pme', 'n8n-3-stable-migration', 'claude-projets-coordinateur-team', 'claude-meetings-pme', 'cepd-interet-legitime-ia-lignes-directrices', 'fiche-entreprise-chatgpt-business-hub'];
const entrees = tri.filter((s) => s !== dernier && !SIX.includes(s)).slice(0, 3);
for (const s of [dernier, ...entrees]) if (!BILLETS[s].bref) non(`${s} : « bref » manque`);
if (!BILLETS[claude[0]].fait) non(`${claude[0]} : « fait » manque`);

const DATES = [
  ['2026-11-10', "**Claude Team** : [Sheets, Whiteboards et Data](/blog/claude-sheets-whiteboards-data) s'ouvrent à toute l'équipe", 'Choisir lesquels garder : tout couper casse les liens déjà partagés.'],
  ['2026-11-12', '**Claude Team** : [Claude Meetings](/blog/claude-meetings-pme) peut entrer dans un appel avec un client', 'Passer, ou non, en « réunions internes uniquement ».'],
  ['2026-11-24', "**Claude Team** : [un outil fait dans Claude](/blog/claude-artefacts-applications-bureau) (artefact) s'installe sur l'ordinateur", 'Nommer qui peut le modifier : il change alors sur tous les postes.'],
  ['2026-12-01', "**n8n sur votre serveur** : [la version 3](/blog/n8n-3-stable-migration) a pu s'installer seule", 'Lire son numéro. Si c\'est la 3, contrôler vos automatisations planifiées.'],
  ['2026-12-14', "**Claude Design** : [l'ancien site](/blog/claude-design-standalone-fermeture-14-decembre-2026) a fermé, et ce qui y reste sera supprimé", "Sortir vos projets maintenant : Anthropic ne dit pas quand il effacera."],
  ['2026-12-17', '**Claude Team** : [les nouveaux projets](/blog/claude-projets-coordinateur-team) travaillent même ordinateur fermé', 'Les garder ou les éteindre : ils usent votre forfait plus vite.', { note: 'peu à peu' }],
  ['2026-12-18', '**Claude Team** : Claude peut lire [un code de vérification](/blog/acces-agent-ia-identifiants-pme) reçu, si vous acceptez', 'Le couper si un compte sensible envoie ses codes par e-mail.', { note: 'Enterprise le 19 janvier' }],
  ['2027-01-01', '**API de Google** : [Gemini 3.6 et 3.8 Flash](/blog/gemini-helium-pme) doublent de prix', 'Chercher aussi vos appels à Gemini 2.5 Pro : ils passent par la 3.8.'],
  ['2027-01-05', "**Claude Enterprise** : [l'accès aux modèles](/blog/claude-opus-5-6-sonnet-5-6) et le choix par défaut changent", 'Accepter, ou refuser avant cette date.', { apres: ['2027-01-05', 'Relire la liste des modèles ouverts, rubrique « Models ».'] }],
  ['2027-01-06', "**Claude Enterprise** : [Sheets, Whiteboards](/blog/claude-sheets-whiteboards-data) et Motion s'activent d'office", 'Cliquer avant sur « Keep disabled », ou laisser venir.', { apres: ['2027-01-06', 'Garder ou couper chacun : les fichiers déjà créés restent.'] }],
  ['2027-01-14', '**ChatGPT Enterprise** : [les dots](/ressources/guides/chatgpt-dots), ses agents permanents, deviennent payants', "Choisir qui en garde un : tous y ont accès d'office depuis novembre."],
  ['2027-01-31', "**n8n 1.x** : le support s'arrête (l'article est celui du 1er décembre)", "Passer d'abord en 2.x : aucun chemin direct ne mène à la 3."],
  ['2027-02-01', '**Gmail et Drive** : [les agents IA externes](/blog/google-workspace-agents-ia-mcp) passent par les serveurs de Google', "Demander à votre éditeur s'il sera prêt. Sinon, gare aux lenteurs.", { apres: ['2027-02-01', "Demander à votre éditeur s'il a migré. Sinon, gare aux lenteurs."] }],
  ['2027-03-01', "**Google Workspace** : [les Gems](/blog/gems-gemini-competences-workspace), assistants réglés dans Gemini, s'arrêtent", 'Refaire ceux de Gmail et Docs : il n\'en restera que des brouillons.', { note: 'au plus tôt', attend: true }],
  ['2027-04-30', "**API de Mistral** : [Large 3 et Medium 3.5](/blog/mistral-5-nano-flash-pme) s'arrêtent", 'Changer le nom du modèle dans vos automatisations, puis retester.'],
];
const passee = ([d, , , o = {}]) => d <= JOUR && !o.attend, rangees = [...DATES.filter(passee), ...DATES.filter((x) => !passee(x))], faites = DATES.filter(passee).length;
const reste = ([, , r, o = {}]) => (o.apres && JOUR >= o.apres[0] ? o.apres[1] : r);

const lignes = {};
for (const s of tri) { const e = actus.find((x) => x.slug === s), x = BILLETS[s]; lignes[s] = { si: x.si, annonce: x.annonce && jour(x.annonce), ecrit: `${jour(x.ecrit)}, ${heure(x.ecrit)}`, revu: e.maj > e.publie ? jour(e.maj) : null, source: { outil: x.outil, mois: x.ecrit.slice(0, 7) } }; }

export default {
  page: { modele: 'index-actualites', route: '/actualites', requete: 'actualité claude', title: 'Actualité Claude et IA pour PME : agents, ChatGPT' },


  sections: [
    { id: 'heros', fond: 'rue, à l’aube', 
      h1: 'Actualité Claude et IA pour PME.',
      lede: "Une nouveauté à essayer peut attendre. Celle qui s'est activée sans vous demander se règle aujourd'hui.",
      renvoi: ["Voir ce qui s'est activé tout seul", '#dates'],
      reponse: `Dernière actualité de Claude vérifiée par Waimia : ${BILLETS[claude[0]].fait}. Depuis ${nomMois(mois.at(-1))} ${mois.at(-1).slice(0, 4)}, ${actus.length} billets disent à une PME ce qu'une annonce change pour elle, et ce que l'éditeur n'a pas confirmé. Chacun est daté, signé, avec ses sources.`,
      boutons: [['Trier les billets par outil', '#liste'], ['15 min avec Simon', 'APPEL']],
      mention: 'Chaque ligne dit qui elle concerne.',
      appel: "L'appel est gratuit, avec celui qui écrit ces billets : apportez l'annonce qui vous inquiète.",
      une: { etiquette: 'Le dernier billet', slug: dernier, dates: `${BILLETS[dernier].annonce ? `Annoncé le ${jour(BILLETS[dernier].annonce)}, écrit` : 'Écrit'} le ${jour(BILLETS[dernier].ecrit)} à ${heure(BILLETS[dernier].ecrit)}.`, p: `Vous concerne si ${BILLETS[dernier].si} ${BILLETS[dernier].bref}` },
      entrees: { annonce: "Les jours d'avant", l: entrees.map((s) => ({ slug: s, p: `Le ${jour(BILLETS[s].ecrit)}. ${BILLETS[s].bref}` })) } },

    { id: 'verifier', fond: 'papier', 
      h2: "Nous vérifions chaque annonce avant d'en parler",
      p: [
        "Une annonce dit ce qui sort. Elle dit rarement ce qui est ouvert en France, ni ce qu'une équipe de dix personnes paiera. Encore moins ce qui cessera de marcher dans une automatisation en place.",
        `Nous cherchons ces réponses sur les pages de l'éditeur, et chaque source porte sa date de lecture. S'il ne répond pas, le billet l'écrit. Sur ${delais.length} annonces datées, ${vite} ont eu leur billet en un ou deux jours. La plus lente a attendu ${Math.max(...delais)} jours.`,
        "Claude revient souvent, parce que nous l'installons par défaut. Les autres billets suivent ChatGPT, Gemini, Mistral, les textes européens sur l'intelligence artificielle, et deux outils qui relient vos logiciels : n8n et Make.",
        `Une actualité vieillit vite : GPT-6.2 Astra a été remplacé en moins d'un mois. ${Maj(lettres(revus))} billets ont été revus depuis leur parution.`,
        "Pour retrouver une date, ouvrez le [calendrier des sorties de Claude](/ressources/outils/calendrier-sorties-claude).",
      ],
      signature: 'Billets signés Simon Beros.' },

    { id: 'six', fond: 'clair', 
      h2: 'Reprenez le fil en six billets',
      choisis: [
        { slug: SIX[0], pour: 'Si votre équipe travaille dans ChatGPT', raison: 'Un essai à faire sur un vrai livrable, et ce que nous laisserions fermé en attendant.' },
        { slug: SIX[1], pour: 'Si vos automatisations tournent sur n8n', raison: 'Migrer ou rester en 2.x : un avis par situation, puis la marche à suivre.' },
        { slug: SIX[2], pour: 'Si vous payez Claude Team', raison: "Laissez votre base commune dans un projet classique, puisqu'un nouveau projet ne se partage pas." },
        { slug: SIX[3], pour: 'Si vos réunions passent par Google Meet', raison: "Claude peut y prendre des notes devant un client. Décidez-le, et prévenez vos salariés d'abord." },
        { slug: SIX[4], pour: "Si l'IA lit des données de clients", raison: 'Trois questions à écrire sur une page, avec la date et une signature.' },
        { slug: SIX[5], pour: 'Si vous vendez en ligne', raison: 'Réclamez votre fiche dans ChatGPT, et ne payez personne qui vous promet une meilleure place.' },
      ] },

    { id: 'dates', fond: 'bleu, nuit', 
      h2: 'Ce qui change chez vous même si vous ne faites rien',
      intro: `Cherchez le nom de votre outil. ${Maj(lettres(faites))} de ces changements sont déjà en place, sans un clic de votre part. Ceux de Claude Team se coupent encore : un propriétaire du compte ouvre « Paramètres de l'organisation ».`,
      groupes: ['Déjà en place', 'Bientôt'],
      table: { legende: `Dates relues chez les éditeurs le ${jour(REVU, 1)}`, tetes: ['Date', 'Ce qui change', 'Ce qui vous reste à faire'],
        lignes: rangees.map((x, i) => [`${jour(x[0], i === 0 || x[0].slice(0, 4) !== rangees[i - 1][0].slice(0, 4))}${x[3]?.note ? `, ${x[3].note}` : ''}`, x[1], reste(x)]),
        note: "API : l'accès par lequel vos logiciels appellent un modèle. L'article lié donne les montants connus et cite la page de l'éditeur.",
        auto: { jours: rangees.map(([d]) => d), faites } } },

    { id: 'liste', fond: 'papier', 
      source: { liste: 'donnees/catalogue.json, genre actualite', titre: 'catalogue, champ titre', ordre: 'heure de parution, décroissante', groupes: 'mois de parution' },
      h2: "L'actualité de Claude, de ChatGPT et des autres, mois par mois",
      intro: "Chaque ligne dit d'abord qui elle concerne. Si ce n'est pas vous, passez.",
      filtre: {
        invitation: 'Quel outil utilisez-vous ? Triez les billets',
        criteres: [
          { nom: 'Votre outil', choix: [['Claude', 'outil=claude'], ['ChatGPT', 'outil=chatgpt'], ['Gemini ou Google Workspace', 'outil=gemini'], ['n8n ou Make', 'outil=n8n-make'], [Maj(`${autres.slice(0, -1).join(', ')} ou ${autres.at(-1)}`), 'outil=autre']] },
          { nom: 'Paru en', choix: mois.map((m) => [Maj(nomMois(m)), `mois=${m}`]) },
        ],
        defaut: `Les ${actus.length} billets, le plus récent en haut.`,
        compte: ['un billet', 'billets'],
        vide: "Rien sur cet outil ce mois-là. Gardez l'outil, enlevez le mois : ses billets reviennent.",
        toutVoir: `Revoir les ${actus.length}`,
      },
      etiquettes: { si: 'Vous concerne si', annonce: 'Annoncé le', ecrit: 'Écrit le', revu: 'Revu le' },
      mois: mois.map((m) => `${Maj(nomMois(m))} ${m.slice(0, 4)}`),
      lignes },

    { id: 'outils', fond: 'pâle', 
      h2: "Un guide par outil, même sans actualité",
      intro: "Un billet dit ce qui change, un guide dit comment s'en servir. Celui de Gemini a été revu le lendemain de Helium, celui de Mistral AI le lendemain de Mistral 5.",
      lignes: [
        { t: 'Microsoft Copilot', p: 'Aucun billet depuis octobre. Le prix des licences et leurs limites sont dans [Microsoft 365 Copilot en PME](/blog/microsoft-365-copilot-avis-prix).' },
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
      lettre: { t: 'La lettre', p: 'Nos notes de terrain, une fois par mois au plus.', champ: 'Votre e-mail', envoyer: 'Recevoir la lettre', mention: 'Désinscription en un clic.' } },

    { id: 'cloture', fond: 'rue, matin', 
      h2: 'Aucune de ces annonces ne dit par où commencer chez vous',
      texte: "L'appel de 15 minutes répond à une question sur un billet. L'audit gratuit, 45 minutes en visio, regarde votre entreprise : vous recevez par écrit la première tâche à confier à l'IA. Seul, commencez par [le diagnostic](/ressources/diagnostics/maturite-ia), en quatre minutes.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      signature: `Page mise à jour le ${jour(MAJ, 1)} par [Simon Beros](/equipe/simon-beros).` },
  ],
};
