import cat from '../donnees/catalogue.json' with { type: 'json' };
const outils = cat.filter((e) => ['outils', 'diagnostics'].includes(e.genre) && !e.noindex);
const L = (n) => ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt'][n] || String(n);
const M = (n) => L(n)[0].toUpperCase() + L(n).slice(1);
const nb = (n) => n.toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' ');

const PAGES = { 'charte-ia-entreprise': 5, 'guide-achat-claude-pme': 14, 'kit-conformite-claude-entreprise': 11, 'grille-audit-site-internet': 10, 'checklist-systeme-commercial-automatise': 9, 'grille-cadrage-agent-ia': 9, 'plan-montee-en-competence-ia-equipe': 9, 'grille-audit-visibilite-ia-geo': 8, 'modele-cahier-des-charges-application-metier': 8, 'modele-tableau-de-bord-pme': 7, 'pack-skills-claude-pme': 11 };
const MIN = { 'maturite-ia': 4, 'grille-taches-a-automatiser': 10, 'calculateur-roi-ia': 2 };
const lignes = {}, o = (slug, acces, sortie, repart, demande, courriel = 'Oui') => { lignes[slug] = { repart, demande, courriel, source: { acces, sortie } }; };
o('maturite-ia', 'option', 'etat', 'Votre niveau, de 1 à 5, et ce qui vous retient.', `Dix questions, ${MIN['maturite-ia']} minutes`, 'Seulement pour garder le rapport en PDF');
o('grille-taches-a-automatiser', 'option', 'chantier', "Vos tâches, dans l'ordre où les automatiser.", `${MIN['grille-taches-a-automatiser']} minutes pour cinq tâches`, 'Seulement pour garder une copie du classement');
o('calculateur-roi-ia', 'option', 'chiffre', 'Des heures, leur valeur, et la somme à ne pas dépasser.', `Cinq hypothèses, ${MIN['calculateur-roi-ia']} minutes`, 'Seulement pour garder le calcul en PDF');
o('checklist-90-jours-claude', 'option', 'equipe', 'Qui fait quoi, chaque semaine, pour installer Claude.', '49 cases, sur 12 semaines', 'Seulement pour la version PDF');
o('prix-llm-pme', 'libre', 'chiffre', 'Ce que coûterait votre volume, modèle par modèle.', 'Trois nombres à saisir dans le simulateur', 'Non');
o('calendrier-sorties-claude', 'libre', 'suivi', 'Ce qui change chez Claude, et les dates à noter.', 'Rien à saisir', 'Non');
o('charte-ia-entreprise', 'courriel', 'regle', 'Neuf articles à votre nom, en Word et en PDF.', `Cinq champs à remplir, ${PAGES['charte-ia-entreprise']} pages`);
o('grille-audit-site-internet', 'courriel', 'etat', 'Une lettre par axe, puis un verdict : corriger, ou refaire.', `45 minutes, ${PAGES['grille-audit-site-internet']} pages`);
o('guide-achat-claude-pme', 'courriel', 'chiffre', "L'offre à prendre, son budget, ses réglages du premier jour.", `${PAGES['guide-achat-claude-pme']} pages`);
o('grille-cadrage-agent-ia', 'courriel', 'chantier', 'Une réponse : prêt, à retravailler, ou pas un agent.', `${PAGES['grille-cadrage-agent-ia']} pages, avec la personne qui fait la tâche`);
o('modele-cahier-des-charges-application-metier', 'courriel', 'prestataires', 'Un besoin écrit, le même pour tous ceux que vous consultez.', `${PAGES['modele-cahier-des-charges-application-metier']} pages, avec les futurs utilisateurs`);
o('kit-conformite-claude-entreprise', 'courriel', 'regle', "Les réglages à vérifier, un registre, une politique d'une page.", `${PAGES['kit-conformite-claude-entreprise']} pages`);
o('grille-audit-visibilite-ia-geo', 'courriel', 'etat', 'Ce que quatre assistants répondent quand un client cherche votre métier.', `Environ deux heures, ${PAGES['grille-audit-visibilite-ia-geo']} pages`);
o('checklist-systeme-commercial-automatise', 'courriel', 'etat', 'Où vos demandes se perdent, du premier message à la signature.', `${PAGES['checklist-systeme-commercial-automatise']} pages`);
o('plan-montee-en-competence-ia-equipe', 'courriel', 'equipe', 'Le niveau visé pour chacun, et les étapes du financement.', `Une séance, ${PAGES['plan-montee-en-competence-ia-equipe']} pages`);
o('pack-skills-claude-pme', 'courriel', 'equipe', 'Huit consignes pour Claude, du devis au tri des e-mails.', '15 à 45 minutes par consigne, pour la régler chez vous');
o('modele-tableau-de-bord-pme', 'courriel', 'suivi', 'Sept indicateurs, avec leur formule et leur source.', `${PAGES['modele-tableau-de-bord-pme']} pages`);
const parAcces = (...a) => outils.filter((e) => a.includes(lignes[e.slug]?.source.acces)).length;
const sans = parAcces('libre', 'option'), avec = parAcces('courriel'), p = Object.values(PAGES), minutes = Object.values(MIN).reduce((a, b) => a + b, 0), pourClaude = outils.filter((e) => /claude/.test(e.slug)).length;
const six = (slug, pour, raison, demande = lignes[slug].demande) => ({ slug, pour, raison, demande: `${demande}, ${lignes[slug].source.acces === 'courriel' ? 'par e-mail' : 'sans e-mail'}` });

const ex = { h: 20, s: 46, part: 50, bas: 20, taux: 50, mois: 150 };
const calc = (part) => { const an = ex.h * ex.s, rec = an * part / 100, val = rec * ex.taux; return { an, rec, val, plafond: val - ex.mois * 12 }; }, A = calc(ex.part), B = calc(ex.bas);

export default {
  page: { modele: 'index-outils', route: '/ressources/outils', requete: 'outils ia gratuits pme', title: 'Outils IA gratuits pour PME : calculateur ROI, diagnostic' },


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
        [`${ex.taux} € de l'heure, charges comprises`, `${nb(A.val)} €`],
        [`Le faire tourner, ${ex.mois} € par mois`, `moins ${nb(ex.mois * 12)} €`],
        ['Le plafond, pour rentrer dans vos frais en un an', `${nb(A.plafond)} €`],
      ],
      fragile: `L'hypothèse fragile, c'est la moitié. Avec ${ex.bas} %, le plafond tombe à ${nb(B.plafond)} €. Faites les deux calculs avant de signer un devis.`,
      mention: "Le résultat découle de vos hypothèses : ce n'est pas une promesse de gain.",
      suite: "Refaites-le avec vos chiffres dans le [calculateur de ROI](/ressources/outils/calculateur-roi-ia), en deux minutes. Le guide du [ROI d'une automatisation](/ressources/guides/roi-automatisation) reprend tout, du chronométrage au seuil de rentabilité." },

    { id: 'six', fond: 'clair', 
      h2: 'Avant de signer, de payer ou de refaire : six outils à ouvrir',
      choisis: [
        six('charte-ia-entreprise', "Avant que quelqu'un colle un contrat dans ChatGPT", "Une règle à votre nom, avec les données à garder hors d'une IA."),
        six('prix-llm-pme', 'Avant de brancher une IA sur vos logiciels', "Un LLM est le modèle derrière ChatGPT ou Claude. Voyez ce que votre volume coûterait chez quatre éditeurs, prix datés.", 'Trois nombres à saisir'),
        six('grille-audit-site-internet', 'Avant de refaire votre site', 'Huit axes à contrôler, le signal qui alerte, et ce qui se corrige sans refonte.'),
        six('guide-achat-claude-pme', 'Avant de payer des abonnements Claude', 'Trois budgets calculés, pour 5, 15 et 40 personnes, et douze pièges qui coûtent.'),
        six('grille-cadrage-agent-ia', "Avant d'accepter le devis d'un agent IA", 'Un agent IA agit lui-même dans vos logiciels. Cinq blocs à remplir, et la grille peut vous répondre non.', `${PAGES['grille-cadrage-agent-ia']} pages, à remplir à deux`),
        six('modele-cahier-des-charges-application-metier', 'Avant de demander des prix pour un logiciel à vous', "Dix rubriques, et le test qui dit s'il valait mieux en acheter un tout fait.", `${PAGES['modele-cahier-des-charges-application-metier']} pages, à remplir à plusieurs`),
      ] },

    { id: 'liste', fond: 'papier', 
      source: { liste: 'donnees/catalogue.json, genres outils et diagnostics', titre: 'champ titre du catalogue', ordre: 'les outils sans e-mail d’abord, dans l’ordre de « lignes »', acces: 'deux pages sans formulaire, quatre où il ne sert qu’à garder une copie, onze où le document ne part que par e-mail ; relevés dans le HTML servi, et dans textes/outil.mjs pour la charte' },
      h2: `Ce que vous demandent nos ${outils.length} outils IA gratuits pour PME`,
      intro: `Les ${L(sans)} premiers se passent de votre adresse. Pour les ${L(avec)} autres, la page montre un extrait : lisez-le avant de la donner. ${M(pourClaude)} ne servent qu'avec Claude, et leur nom le dit.`,
      filtre: {
        invitation: 'De quoi avez-vous besoin ? Triez les outils.',
        criteres: [
          { nom: "Ce qu'il vous faut", choix: [
            ['Un chiffre', 'sortie=chiffre'],
            ['Un état des lieux', 'sortie=etat'],
            ['Un premier chantier', 'sortie=chantier'],
            ['Une règle écrite', 'sortie=regle'],
            ['Un cahier des charges', 'sortie=prestataires'],
            ["Un plan pour l'équipe", 'sortie=equipe'],
            ['Des chiffres et des dates à suivre', 'sortie=suivi'],
          ] },
          { nom: 'Votre adresse e-mail', choix: [
            ['Je la garde', 'acces=libre, option'],
            ['Je peux la donner', 'acces=libre, option, courriel'],
          ] },
        ],
        defaut: `Les ${L(outils.length)} outils, ceux sans e-mail en premier.`,
        compte: ['un outil', 'outils'],
        vide: "Ces documents ne partent que par e-mail. Un extrait se lit d'abord en ligne, pour [la charte IA](/ressources/outils/charte-ia-entreprise) comme pour [le modèle de cahier des charges](/ressources/outils/modele-cahier-des-charges-application-metier).",
        toutVoir: `Revoir les ${L(outils.length)}`,
      },
      tetes: ['Outil', 'Vous repartez avec', "Ce qu'il demande", 'Votre e-mail ?'],
      lignes },

    { id: 'adresse', fond: 'pâle', 
      h2: 'Votre adresse déclenche deux e-mails au plus, voici lesquels',
      sansRelance: { h2: 'Votre adresse déclenche un e-mail, voici lequel' },
      moments: [
        { t: 'Tout de suite', p: "Ce que vous avez demandé, en pièce jointe ou dans le message. Avec le lien de la page, et celui de l'audit gratuit. Nous sommes prévenus de votre demande." },
        { t: 'Trois jours plus tard', p: "Simon vous écrit une fois, pour savoir ce que vous cherchiez à régler. Une case du formulaire suffit pour refuser, ou un lien dans le premier e-mail. Une adresse personnelle, Gmail ou Orange par exemple, ne reçoit pas ce message." },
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
