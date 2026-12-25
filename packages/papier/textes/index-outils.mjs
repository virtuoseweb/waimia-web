import cat from '../donnees/catalogue.mjs'; import { relance } from '../donnees/relance.mjs';
const outils = cat.filter((e) => ['outils', 'diagnostics'].includes(e.genre) && !e.noindex);
const L = (n) => ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt'][n] || String(n);
const M = (n) => L(n)[0].toUpperCase() + L(n).slice(1);
const nb = (n) => n.toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' ');

// Le nombre de pages d'un document se lit sur sa page ; ces nombres-là servent quand la liste ne le donne pas
const PAGES = { 'guide-achat-claude-pme': 15, 'kit-conformite-claude-entreprise': 19, 'grille-audit-site-internet': 15, 'checklist-systeme-commercial-automatise': 11, 'grille-cadrage-agent-ia': 13, 'plan-montee-en-competence-ia-equipe': 11, 'grille-audit-visibilite-ia-geo': 11, 'modele-cahier-des-charges-application-metier': 10, 'modele-tableau-de-bord-pme': 11, 'pack-skills-claude-pme': 14 };
for (const e of outils) if (e.demande?.acces === 'courriel' && e.demande.pages) PAGES[e.slug] = e.demande.pages;
const MIN = { 'maturite-ia': 4, 'grille-taches-a-automatiser': 10, 'calculateur-roi-ia': 2 };
const lignes = {}, ACCES = {}, SORTIE = {}, o = (slug, acces, sortie, repart, demande, courriel = 'Oui') => { if (!outils.some((e) => e.slug === slug)) return; lignes[slug] = { repart, demande, courriel }; ACCES[slug] = acces; SORTIE[slug] = sortie; };
o('maturite-ia', 'option', 'etat', 'Votre niveau, de 1 à 5, et ce qui vous retient.', `Dix questions, ${MIN['maturite-ia']} minutes`, 'Seulement pour garder le rapport en PDF');
o('grille-taches-a-automatiser', 'option', 'chantier', "Vos tâches, dans l'ordre où les automatiser.", `${MIN['grille-taches-a-automatiser']} minutes pour cinq tâches`, 'Seulement pour garder une copie du classement');
o('calculateur-roi-ia', 'option', 'chiffre', 'Des heures, leur valeur, et la somme à ne pas dépasser.', `Cinq hypothèses, ${MIN['calculateur-roi-ia']} minutes`, 'Seulement pour garder le calcul en PDF');
o('charte-ia-entreprise', 'option', 'regle', 'Neuf articles à votre nom, à copier ou à ouvrir dans Word.', 'Cinq champs à remplir', 'Seulement pour la version PDF');
o('checklist-90-jours-claude', 'option', 'equipe', 'Qui fait quoi, chaque semaine, pour installer Claude.', '49 cases, sur 12 semaines', 'Seulement pour la version PDF');
o('prix-llm-pme', 'libre', 'chiffre', 'Ce que coûterait votre volume, modèle par modèle.', 'Trois nombres à saisir dans le simulateur', 'Non');
o('calendrier-sorties-claude', 'libre', 'suivi', 'Ce qui change chez Claude, et les dates à noter.', 'Rien à saisir', 'Non');
o('grille-audit-site-internet', 'courriel', 'etat', 'Huit points contrôlés, puis un verdict : corriger, ou refaire.', `45 minutes, ${PAGES['grille-audit-site-internet']} pages`);
o('guide-achat-claude-pme', 'courriel', 'chiffre', "L'offre à prendre, son budget, ses réglages du premier jour.", `${PAGES['guide-achat-claude-pme']} pages`);
o('grille-cadrage-agent-ia', 'courriel', 'chantier', 'Une réponse : un agent, une automatisation, ou attendre.', `${PAGES['grille-cadrage-agent-ia']} pages, avec la personne qui fait la tâche`);
o('modele-cahier-des-charges-application-metier', 'courriel', 'prestataires', 'Un besoin écrit, le même pour tous ceux que vous consultez.', `${PAGES['modele-cahier-des-charges-application-metier']} pages, avec les futurs utilisateurs`);
o('kit-conformite-claude-entreprise', 'courriel', 'regle', "Les réglages à faire, un registre, une page de règles à faire signer.", `${PAGES['kit-conformite-claude-entreprise']} pages`);
o('grille-audit-visibilite-ia-geo', 'courriel', 'etat', 'Ce que quatre assistants répondent quand un client cherche votre métier.', `Environ deux heures, ${PAGES['grille-audit-visibilite-ia-geo']} pages`);
o('checklist-systeme-commercial-automatise', 'courriel', 'etat', 'Où vos demandes se perdent, du premier message à la signature.', `${PAGES['checklist-systeme-commercial-automatise']} pages`);
o('plan-montee-en-competence-ia-equipe', 'courriel', 'equipe', "Qui former d'abord, sur quelle tâche, et comment le financer.", `Une séance, ${PAGES['plan-montee-en-competence-ia-equipe']} pages`);
o('pack-skills-claude-pme', 'courriel', 'equipe', 'Huit consignes pour Claude, du devis au tri des e-mails.', '15 à 45 minutes par consigne, pour la régler chez vous');
o('modele-tableau-de-bord-pme', 'courriel', 'suivi', 'Sept indicateurs, avec leur formule et leur source.', `${PAGES['modele-tableau-de-bord-pme']} pages`);

// Un outil publié demain n'a pas encore sa ligne : il prend la première phrase de sa description, et ce que sa page demande
const phrase = (t) => (t.match(/^.{20,}?[.!?](?=\s|$)/) || [t])[0];
const RANGE = [['chiffre', /calcul|prix|cout|budget|roi|simulat/], ['regle', /charte|conformite|politique|registre/], ['prestataires', /cahier-des-charges|appel-d-offres/], ['etat', /diagnostic|audit|maturite|score/], ['equipe', /equipe|formation|competence|skills/], ['suivi', /calendrier|tableau-de-bord|indicateur|suivi/]];
for (const e of outils) if (!lignes[e.slug]) { const { acces, pages } = e.demande || { acces: 'libre', pages: 0 }; o(e.slug, acces, (RANGE.find(([, r]) => r.test(e.slug)) || ['chantier'])[0], phrase(e.meta || e.titre), acces === 'courriel' ? (pages ? `${pages} pages` : 'Un document à recevoir') : 'Tout se fait en ligne', { libre: 'Non', option: 'Seulement pour garder une copie', courriel: 'Oui' }[acces]); }

const parAcces = (...a) => outils.filter((e) => a.includes(ACCES[e.slug])).length;
const sans = parAcces('libre', 'option'), avec = parAcces('courriel'), p = outils.filter((e) => ACCES[e.slug] === 'courriel' && PAGES[e.slug]).map((e) => PAGES[e.slug]), minutes = Object.values(MIN).reduce((a, b) => a + b, 0), pourClaude = outils.filter((e) => /claude/.test(e.slug)).length;
const six = (slug, pour, raison, demande) => (lignes[slug] ? [{ slug, pour, raison, demande: `${demande || lignes[slug].demande}, ${ACCES[slug] === 'courriel' ? 'par e-mail' : 'sans e-mail'}` }] : []);
const ceux = (ok) => `slug dans [${outils.filter((e) => ok(e.slug)).map((e) => e.slug).join(', ')}]`, besoin = (nom, sortie) => (outils.some((e) => SORTIE[e.slug] === sortie) ? [[nom, ceux((s) => SORTIE[s] === sortie)]] : []);

const ex = { h: 20, s: 46, part: 50, bas: 20, taux: 50, mois: 150 };
const calc = (part) => { const an = ex.h * ex.s, rec = an * part / 100, val = rec * ex.taux; return { an, rec, val, plafond: val - ex.mois * 12 }; }, A = calc(ex.part), B = calc(ex.bas);

const choisis = [
  six('charte-ia-entreprise', "Avant que quelqu'un colle un contrat dans ChatGPT", "Une règle à votre nom, avec les données à garder hors d'une IA."),
  six('prix-llm-pme', 'Avant de brancher une IA sur vos logiciels', "Un LLM est le modèle derrière ChatGPT ou Claude. Voyez ce que votre volume coûterait chez quatre éditeurs, prix datés.", 'Trois nombres à saisir'),
  six('grille-audit-site-internet', 'Avant de refaire votre site', 'Huit points à contrôler, le signal qui alerte, et ce qui se corrige sans refonte.'),
  six('guide-achat-claude-pme', 'Avant de payer des abonnements Claude', 'Trois budgets calculés, pour 5, 15 et 40 personnes, et six erreurs qui coûtent cher.'),
  six('grille-cadrage-agent-ia', "Avant d'accepter le devis d'un agent IA", 'Un agent IA agit lui-même dans vos logiciels. Cinq parties à noter, et la grille peut vous répondre non.', `${PAGES['grille-cadrage-agent-ia']} pages, à remplir à deux`),
  six('modele-cahier-des-charges-application-metier', 'Avant de demander des prix pour un logiciel à vous', "Deux pages à remplir, et le test qui dit s'il valait mieux en acheter un tout fait.", `${PAGES['modele-cahier-des-charges-application-metier']} pages, à remplir à plusieurs`),
].flat();

export default {
  page: { modele: 'index-outils', route: '/ressources/outils', requete: 'outils ia gratuits pme', title: 'Outils IA gratuits pour PME : calculateur ROI, diagnostic', description: "Calculateur ROI, diagnostic de maturité IA et grille des tâches : résultat à l'écran. Guides et modèles PDF pour PME : gratuits, envoyés par e-mail." },


  sections: [
    { id: 'heros', fond: 'apps, jour', 
      h1: 'Outils IA gratuits pour PME.',
      lede: "Gratuit, c'est souvent contre votre adresse. Ici, chaque calcul, chaque grille, chaque modèle dit d'abord ce qu'il demande : des minutes, des pages ou un e-mail.",
      reponse: `Waimia propose ${outils.length} outils IA gratuits pour les PME : calculs, grilles et modèles. Ils préparent une décision ; aucun n'est une intelligence artificielle à installer. ${M(sans)} s'utilisent sans donner d'e-mail, dont le diagnostic de maturité, la grille des tâches et le calcul du retour sur investissement (ROI). Les ${L(avec)} autres arrivent par e-mail, en documents de ${Math.min(...p)} à ${Math.max(...p)} pages.`,
      boutons: [['Faire le diagnostic', '/ressources/diagnostics/maturite-ia'], [`Voir les ${outils.length} outils`, '#liste']],
      mention: 'Dix questions, un niveau de 1 à 5 et le point à traiter en premier, sans e-mail.',
      annonce: `${M(minutes)} minutes pour trois outils, dans cet ordre. Le résultat s'affiche sans e-mail.`,
      entrees: [
        { t: 'Où vous en êtes', temps: `${MIN['maturite-ia']} minutes`, slug: 'maturite-ia' },
        { t: 'Par quelle tâche commencer', temps: `${MIN['grille-taches-a-automatiser']} minutes`, slug: 'grille-taches-a-automatiser' },
        { t: 'Combien y mettre', temps: `${MIN['calculateur-roi-ia']} minutes`, slug: 'calculateur-roi-ia' },
      ] },

    { id: 'calcul', fond: 'papier', 
      h2: `${M(ex.h)} heures perdues par semaine : combien mettre pour les récupérer ?`,
      texte: "Voici le calcul, posé ligne par ligne. C'est un exemple, à refaire avec vos nombres.",
      operation: [
        [`${ex.h} heures par semaine, ${ex.s} semaines`, `${nb(A.an)} heures par an`],
        ["La moitié peut s'automatiser", `${nb(A.rec)} heures`],
        [`Une heure coûte ${ex.taux} €, charges comprises`, `${nb(A.val)} €`],
        [`Le faire tourner, ${ex.mois} € par mois`, `moins ${nb(ex.mois * 12)} €`],
        ['Le plafond, pour rentrer dans vos frais en un an', `${nb(A.plafond)} €`],
      ],
      fragile: `L'hypothèse fragile, c'est la moitié. Avec ${ex.bas} %, le plafond tombe à ${nb(B.plafond)} €. Faites les deux calculs avant de signer un devis.`,
      mention: "Le résultat découle de vos hypothèses : ce n'est pas une promesse de gain.",
      suite: "Refaites-le avec vos chiffres dans le [calculateur de ROI](/ressources/outils/calculateur-roi-ia), en deux minutes. Le guide du [ROI d'une automatisation](/ressources/guides/roi-automatisation) reprend tout, du chronométrage au seuil de rentabilité." },

    { id: 'six', fond: 'clair', 
      h2: `Avant de signer, de payer ou de refaire : ${L(choisis.length)} outils à ouvrir`,
      choisis },

    { id: 'liste', fond: 'papier', 
      h2: `Ce que vous demandent nos ${outils.length} outils IA gratuits pour PME`,
      intro: `Les ${L(sans)} premiers se passent de votre adresse. Pour les ${L(avec)} autres, la page montre un extrait : lisez-le avant de la donner. ${M(pourClaude)} ne servent qu'avec Claude, et leur nom le dit.`,
      filtre: {
        invitation: 'De quoi avez-vous besoin ? Triez les outils.',
        criteres: [
          { nom: "Ce qu'il vous faut", choix: [
            ['Un chiffre', 'chiffre'], ['Un état des lieux', 'etat'], ['Un premier chantier', 'chantier'], ['Une règle écrite', 'regle'],
            ['Un cahier des charges', 'prestataires'], ["Un plan pour l'équipe", 'equipe'], ['Des chiffres et des dates à suivre', 'suivi'],
          ].flatMap(([nom, sortie]) => besoin(nom, sortie)) },
          { nom: 'Votre adresse e-mail', choix: [['Je la garde', ceux((s) => ACCES[s] !== 'courriel')]] },
        ],
        defaut: `Les ${L(outils.length)} outils, ceux sans e-mail en premier.`,
        compte: ['un outil', 'outils'],
        vide: "Ici, tout part par e-mail. Un extrait se lit d'abord en ligne, comme pour [le modèle de cahier des charges](/ressources/outils/modele-cahier-des-charges-application-metier).",
        toutVoir: `Revoir les ${L(outils.length)}`,
      },
      tetes: ['Outil', "Ce qu'il demande", 'Votre e-mail ?'],
      parEmail: ceux((s) => ACCES[s] === 'courriel'),
      lignes },

    { id: 'adresse', fond: 'pâle', 
      h2: relance() ? 'Votre adresse déclenche deux e-mails au plus, voici lesquels' : 'Votre adresse déclenche un e-mail, voici lequel',
      moments: [
        { t: 'Tout de suite', p: "Ce que vous avez demandé, en pièce jointe ou dans le message. Avec le lien de la page, et celui de l'audit gratuit. Nous sommes prévenus de votre demande." },
        ...(relance() ? [{ t: 'Trois jours plus tard', p: "Simon vous écrit une fois, pour savoir ce que vous cherchiez à régler. Une case du formulaire suffit pour refuser, ou un lien dans le premier e-mail. Une adresse personnelle, Gmail ou Orange par exemple, ne reçoit pas ce message." }] : []),
        { t: 'Ensuite', p: 'Aucun autre message. La lettre mensuelle a sa propre case, décochée.' },
      ] },

    { id: 'croire', fond: 'apps, nuit', 
      h2: 'Trois phrases à lire avant de croire un résultat',
      citations: [
        { ou: 'Sur le [calculateur](/ressources/outils/calculateur-roi-ia)', q: "« Une heure récupérée n'est une économie que si elle est réaffectée »", suite: "L'[audit IA gratuit de 45 minutes](/audit-ia-pme) vérifie avec vous l'hypothèse la plus fragile, la part automatisable." },
        { ou: 'Sur la [grille des tâches à automatiser](/ressources/outils/grille-taches-a-automatiser)', q: '« Le classement dit où regarder, pas combien vous gagnerez. »', suite: "Une fois la première ligne choisie, nous pouvons [automatiser ce processus](/services/automatisations) et vous laisser la marche à suivre quand il s'arrête." },
        { ou: 'Sur le [modèle de tableau de bord](/ressources/outils/modele-tableau-de-bord-pme)', q: '« Un indicateur sans formule écrite est un chiffre que chacun lit à sa façon. »', suite: 'Quand les formules sont écrites, nous réunissons vos données et tenons [vos tableaux de bord](/services/donnees-reporting) à jour.' },
      ] },

    { id: 'absent', fond: 'papier', 
      h2: "Une IA gratuite, un workflow, une page à imiter : c'est rangé ailleurs",
      cas: [
        { t: 'Une IA gratuite pour le bureau', p: "Pour l'Europe, [les conditions d'Anthropic](https://www.anthropic.com/legal/consumer-terms) excluent l'usage professionnel des comptes individuels (version du 8 octobre 2025, lue le 24 décembre 2026). Le guide de [Claude gratuit](/ressources/guides/claude-gratuit) l'explique. Pour un agent, voyez [cinq outils gratuits et ce qui s'y paie](/blog/agent-ia-gratuit)." },
        { t: 'Une automatisation toute faite', p: "n8n relie vos logiciels entre eux. Nos [dix templates n8n](/ressources/templates-n8n) se téléchargent un par un, sans e-mail, et s'adaptent avant de tourner chez vous." },
        { t: 'Une page à imiter', p: "Six [exemples de landing pages](/ressources/exemples-landing-pages), réelles, montrées avec l'accord des clients." },
      ],
      fin: 'Pour le reste, décrivez votre besoin à Simon.',
      boutons: [['15 min avec Simon', 'APPEL']],
      mention: "Appel gratuit de 15 minutes, pour une question précise. L'audit, lui, en prend 45 et regarde toute l'entreprise." },

    { id: 'cloture', fond: 'apps, nuit', 
      h2: `Il vous reste ${L(MIN['maturite-ia'])} minutes : prenez le diagnostic`,
      texte: "Il vous dira quoi ouvrir ensuite : la grille des tâches à automatiser, la charte ou le calculateur. Ou s'il faut d'abord ranger vos données, ou former l'équipe.",
      boutons: [['Faire le diagnostic', '/ressources/diagnostics/maturite-ia']],
      signature: 'Page signée [Simon Beros](/equipe/simon-beros), mise à jour le 24 décembre 2026.' },
  ],
};
