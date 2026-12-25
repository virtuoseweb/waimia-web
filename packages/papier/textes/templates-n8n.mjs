import { duSite, euros } from '../donnees/code.mjs';
import { jour } from '../gen/scenes/bibliotheque.mjs';
const { PRICE_FLOOR_EUR: PREMIER } = await duSite();

const MODELES = {
  'tri-emails-claude': { nom: 'Tri des e-mails entrants avec Claude', depart: 'message', main: 'vous', claude: true },
  'relance-devis': { nom: 'Relance automatique des devis', depart: 'heure', main: 'vous', claude: false },
  'relance-factures-impayees': { nom: 'Relance des factures impayées', depart: 'heure', main: 'vous', claude: true },
  'saisie-factures-fournisseurs': { nom: 'Saisie des factures fournisseurs', depart: 'message', main: 'vous', claude: true },
  'qualification-leads-hubspot': { nom: 'Qualification de leads vers HubSpot', depart: 'message', main: 'collegue', claude: true },
  'veille-reglementaire': { nom: 'Veille réglementaire', depart: 'heure', main: 'collegue', claude: true },
  'rapport-kpi-slack': { nom: 'Rapport hebdomadaire de KPI vers Slack', depart: 'heure', main: 'collegue', claude: true },
  'onboarding-salarie': { nom: "Onboarding d'un salarié", depart: 'message', main: 'collegue', claude: true },
  'reponses-sav-base-connaissance': { nom: 'Réponses SAV depuis une base de connaissance', depart: 'message', main: 'vous', claude: true },
  'publication-linkedin-relecture': { nom: 'Publication LinkedIn avec relecture humaine', depart: 'heure', main: 'vous', claude: true },
};
const TOUS = Object.keys(MODELES), de = (f) => TOUS.filter((s) => f(MODELES[s])), n = (f) => de(f).length;
const heure = (m) => m.depart === 'heure', message = (m) => m.depart === 'message', vous = (m) => m.main === 'vous', collegue = (m) => m.main === 'collegue';
const L = (k) => ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'][k] || String(k), M = (k) => L(k)[0].toUpperCase() + L(k).slice(1);
const fichier = (s) => [[`${s}.json`, `/templates-n8n/${s}.json`]];

const lignes = {
  'tri-emails-claude': { brancher: 'Gmail, Claude, Google Sheets', entre: 'Un e-mail non lu', quand: 'dès son arrivée', sort: 'Une réponse en brouillon', ou: 'sinon, une ligne « à traiter »', gares: ['Préparer le texte', 'Claude : classer et proposer', 'Lire la réponse', 'Brouillon à créer ?'], fin: ['Créer le brouillon Gmail', 'À traiter à la main'], piege: "Une demande placée dans la pièce jointe. Claude ne lit que le message : le brouillon ne doit rien inventer.", noeud: 1, faut: 'Une feuille « A traiter », même vide.', ecrit: ['Sa consigne', 'Ne promettre ni prix, ni délai, ni remboursement.'], lien: "[Trier ses e-mails avec Claude et n8n](/blog/trier-emails-entrant-claude-n8n)" },
  'relance-devis': { brancher: 'Gmail, Google Sheets, sans Claude', entre: 'Vos devis envoyés', quand: 'en semaine, à 9 h', sort: 'Une relance en brouillon', ou: 'à trois jours, puis à sept', gares: ['Lire les devis envoyés', "Calculer l'étape", 'Lire le fil Gmail', 'Décider de la suite'], fin: ['Brouillon de relance', 'Signaler dans la feuille'], piege: "Un devis suivi d'une réponse automatique d'absence. Le modèle s'arrête, comme pour une vraie réponse : à vous de relancer.", noeud: 3, faut: 'Une feuille « Devis » : numero, email, objet_devis, date_envoi, statut, relances, fil_gmail.', ecrit: ['Le texte, mot pour mot', '« Je me permets de revenir vers vous au sujet du devis [numéro]. Souhaitez-vous que nous en parlions ? »'], lien: '[Automatiser la relance de devis](/blog/automatiser-relance-devis-n8n)' },
  'relance-factures-impayees': { brancher: 'Gmail, Claude, Google Sheets', entre: 'Vos factures en retard', quand: 'le lundi à 8 h', sort: 'Un rappel en brouillon', ou: 'plus ferme à 15, puis à 30 jours', gares: ['Lire les factures', 'Repérer les retards', 'Claude : rédiger la relance', 'Texte prêt ?'], fin: ['Brouillon de relance', 'Signaler dans la feuille'], piege: "Un retard, avec « aucun » dans la colonne litige. Il est écarté : seuls « non » et la case vide passent.", noeud: 1, faut: 'Une feuille « Factures » : numero, client, email, montant, echeance, statut, litige, paliers_envoyes.', ecrit: ["L'objet, mot pour mot", "« Facture [numéro] : rappel d'échéance »"], lien: '[Relancer les factures impayées](/blog/relance-factures-impayees-automatique-pme)' },
  'saisie-factures-fournisseurs': { brancher: 'Gmail, Claude, Google Sheets', entre: 'Une facture en PDF', quand: 'reçue par e-mail', sort: 'Une ligne à valider', ou: 'total et SIREN contrôlés', gares: ['Lire le PDF', 'Claude : extraire les champs', 'Lire la réponse', 'Contrôles automatiques'], fin: ['Ajouter à la feuille, « à valider » ou « à vérifier »'], piege: 'La même facture, envoyée deux fois. Elle est saisie deux fois : le contrôle des doublons reste à vous.', noeud: 3, faut: 'Une feuille « Factures fournisseurs », même vide.', ecrit: ["Un motif, s'il doute", "« HT plus TVA ne donne pas le TTC »"], lien: '[Automatisation comptable](/ressources/guides/automatisation-comptable)' },
  'reponses-sav-base-connaissance': { brancher: 'Gmail, Claude, Slack, Google Sheets', entre: 'Une question de client', quand: 'au libellé « sav »', sort: 'Une réponse en brouillon', ou: "écrite d'après votre base", gares: ['Lire la base de connaissance', 'Assembler question et base', "Claude : répondre d'après la base", 'Réponse couverte par la base ?'], fin: ['Brouillon pour relecture', 'Passer la main à une personne'], piege: "Deux lignes qui se contredisent sur la même question. Claude lit les deux : regardez laquelle il a suivie.", noeud: 1, faut: 'Une feuille « Base de connaissance » : id, question, reponse.', ecrit: ['Sur Slack, si la base se tait', '« Message SAV à traiter : [objet], de [client]. Motif : [motif] »'], lien: '[Automatisation du service client](/cas-usages/support-sav)' },
  'publication-linkedin-relecture': { brancher: 'Claude, Slack, Google Sheets', entre: 'Une idée de post', quand: 'le lundi à 9 h', sort: 'Un post à relire', ou: "rien n'est publié", gares: ['Lire les idées de posts', 'Prendre la première idée', 'Claude : rédiger le post'], fin: ['Mettre à jour la feuille, puis Prévenir la personne qui relit'], piege: "Une idée sans rien dans la colonne « faits ». Le texte doit revenir avec des crochets à remplir, et aucun chiffre inventé.", noeud: 2, faut: 'Une feuille « Idees » : id, idee, faits, statut.', ecrit: ['Sur Slack, mot pour mot', '« Un post LinkedIn attend votre relecture dans la feuille Idees (idée [numéro]). »'], lien: '[Prospection LinkedIn](/services/prospection-linkedin)' },
  'qualification-leads-hubspot': { brancher: 'un formulaire, Claude, HubSpot, Slack', entre: 'Un formulaire de contact', quand: 'dès son envoi', sort: 'Un contact dans HubSpot', ou: "une alerte Slack s'il est pressé", gares: ['Normaliser', 'Claude : qualifier', 'Créer le contact HubSpot', "Préparer l'alerte", 'Prévenir une personne ?'], fin: ["Prévenir l'équipe"], piege: "Une demande sans urgence. Le contact entre dans HubSpot sans alerte, et sans son message : décidez qui le relit.", noeud: 4, faut: 'Un formulaire qui envoie : email, prenom, nom, entreprise, message.', ecrit: ["L'alerte, mot pour mot", '« Lead chaud : [entreprise], [nom], [e-mail]. [besoin] »'], lien: '[Agent IA de qualification de leads](/services/agent-qualification-leads)' },
  'veille-reglementaire': { brancher: 'deux flux RSS, Claude, Gmail', entre: 'Les textes de deux sites', quand: 'le lundi à 7 h', sort: 'Un résumé par e-mail', ou: 'à la personne responsable', gares: ['Flux RSS 1 et Flux RSS 2', 'Réunir les flux', 'Écarter les textes déjà vus', 'Claude : fiches de veille'], fin: ['Envoyer à la personne responsable'], piege: "Une adresse de flux fausse. Tout s'arrête et rien n'arrive, comme une semaine calme : ici, montez l'alerte.", noeud: 'Flux RSS 1', faut: "Les adresses de deux flux RSS, et celle d'une personne responsable.", ecrit: ["L'objet, mot pour mot", '« Veille réglementaire de la semaine »'], lien: '[Veille réglementaire automatisée](/blog/veille-reglementaire-automatisee-pme)' },
  'rapport-kpi-slack': { brancher: 'Claude, Slack, Google Sheets', entre: 'Vos chiffres clés', quand: 'le lundi à 8 h', sort: 'Un message dans Slack', ou: 'les écarts, et un commentaire', gares: ['Lire les indicateurs', 'Comparer à la semaine précédente', 'Claude : commenter les chiffres', 'Préparer le message'], fin: ['Poster dans Slack'], piege: "Un lundi où la feuille n'est pas remplie. Le rapport repart avec les anciens chiffres : lisez la date en tête.", noeud: 1, faut: 'Une feuille « KPI » : une colonne « semaine », puis une par indicateur.', ecrit: ['Une ligne, mot pour mot', '« [indicateur] : [valeur] (semaine précédente : [valeur]) »'], lien: '[Quels indicateurs suivre](/blog/tableau-de-bord-pme-quelles-donnees-suivre)' },
  'onboarding-salarie': { brancher: 'un formulaire, Claude, Gmail, Slack, Google Sheets', entre: "Un formulaire d'embauche", quand: 'dès son envoi', sort: 'Une arrivée préparée', ou: "l'informatique est prévenue", gares: ['Garder le strict nécessaire', "Claude : préparer la liste d'accueil", 'Liste prête ?'], fin: ["Prévenir l'équipe informatique", 'Brouillon pour le manager et Suivi des arrivées'], piege: "Un salarié inventé, sans date d'arrivée. L'informatique est prévenue quand même, sans le jour : rendez la date obligatoire.", noeud: 0, faut: 'Un formulaire qui envoie : prenom, poste, date_arrivee, manager_email, equipe. Une feuille « Arrivées », même vide.', ecrit: ['Sur Slack, mot pour mot', '« Nouvelle arrivée : [prénom], [poste], le [date]. Matériel et accès à préparer. »'], lien: '[Automatisation des ressources humaines](/cas-usages/rh)' },
};
if (TOUS.some((s) => !lignes[s]) || Object.keys(lignes).length !== TOUS.length) throw new Error('une ligne manque ou est en trop');

const MAJ = '2026-12-25'; // à changer avec le texte ou un des fichiers

export default {
  page: { modele: 'templates-n8n', route: '/ressources/templates-n8n', requete: 'templates n8n', title: 'Templates n8n : 10 workflows à télécharger (JSON)',
    description: "Templates n8n pour PME : 10 workflows JSON à importer (tri d'e-mails, relances, factures, leads, veille, SAV), avec Claude. À adapter à vos comptes.",
    publie: '2026-12-07', maj: MAJ },

  sections: [
    { id: 'heros', fond: 'apps, jour', 
      h1: 'Templates n8n : dix workflows à importer et à adapter',
      reponse: `Un template n8n est un workflow, une suite d'étapes déjà écrite, à importer dans n8n, l'outil qui relie vos logiciels. En voici ${L(TOUS.length)}, gratuits, sans e-mail à laisser. Ils trient les e-mails, préparent les relances, lisent les factures. ${M(n((m) => m.claude))} appellent Claude, l'intelligence artificielle d'Anthropic. Aucun n'écrit seul à un client : vous relisez.`,
      champ: { label: 'Quelle tâche, ou quel outil ?', aide: 'facture, e-mail, HubSpot', essayez: 'Par exemple', essais: ['facture', 'e-mail', 'devis', 'prospect', 'LinkedIn'] },
      boutons: [[`Voir les ${L(TOUS.length)} modèles`, '#liste'], ['Classer mes tâches', '/ressources/outils/grille-taches-a-automatiser']],
      trouve: { un: 'Voir ce modèle', plusieurs: 'Voir les {n} modèles' },
      preuve: `Les ${L(TOUS.length)} ont tourné sur un vrai compte n8n.`,
      mention: ['Pas de tâche en tête ?', 'La grille en choisit une, en dix minutes.'],
      slug: 'relance-factures-impayees', },

    { id: 'liste', ancres: ['liste'], fond: 'apps, jour', 
      h2: `${M(TOUS.length)} templates n8n : ce qui entre, ce qui sort`,
      intro: "Ouvrez une ligne pour voir ses étapes et l'essai à faire. Vous préférez ne rien installer ? Notre [agence n8n](/services/automatisation-n8n) s'en charge.",
      tetes: { entre: 'Ce qui entre', sort: 'Ce qui sort' },
      groupes: { vous: [`${M(n(vous))} attendent votre relecture`, "Avant l'envoi, vous relisez"], collegue: [`${M(n(collegue))} préviennent un collègue`, 'Un collègue est prévenu'] },
      compte: { un: '1 modèle sur dix pour « {mot} »', plusieurs: '{n} modèles sur dix pour « {mot} »', aucun: 'Aucun modèle pour « {mot} »' },
      libelles: { brancher: 'À brancher :', pousser: 'Poussez le train', piege: "L'essai à faire", noeud: "S'il échoue, ouvrez le nœud", faut: 'Il vous faut', etapes: 'Ses étapes', telecharger: 'Télécharger' },
      lignes: Object.fromEntries(TOUS.map((s) => [s, { nom: MODELES[s].nom, ...lignes[s], boutons: fichier(s) }])),
      autre: { h3: "Votre tâche n'y est pas ?", p: 'Prenez le modèle le plus proche et changez ses deux bouts : ce qui le lance, ce qui le termine. n8n lit aussi Outlook et Excel, et écrit dans Teams.', ailleurs: 'Rien de voisin ? La [galerie officielle de n8n](https://n8n.io/workflows/) annonce 14 438 modèles (23 décembre 2026).', tout: `Revoir les ${L(TOUS.length)}` } },

    { id: 'importer', fond: 'papier', 
      h2: 'Importer un template n8n, puis le rattacher à vos comptes',
      texte: [
        "Chaque modèle est un fichier JSON, que n8n ouvre tel quel. Dedans, une note « Lisez-moi » dit quels comptes et quelles colonnes préparer.",
        "Un programme rejoue les dix à chaque modification. Chez vous, une colonne nommée autrement suffit à les arrêter : d'où l'essai à la main.",
      ],
      etapes: [
        { h3: 'Importez le fichier', p: "Dans n8n, ouvrez le menu du workflow, puis « Import JSON » (« Import from File » sur les versions plus anciennes). Coller son contenu marche aussi." },
        { h3: 'Rattachez vos comptes', p: "Chaque ligne de la liste dit lesquels. Remplacez ensuite les valeurs d'exemple : la feuille, le canal, l'adresse." },
        { h3: 'Essayez à la main', p: "Cliquez sur « Execute workflow » et lisez la sortie de chaque nœud. Cet essai envoie pour de bon : mettez votre adresse et un canal de test. Le workflow ne partira seul qu'après « Publish »." },
      ] },

    { id: 'heure', fond: 'bleu, nuit', 
      h2: "Sur votre serveur, n8n vit à l'heure de New York",
      texte: `${M(n(heure))} modèles partent à heure fixe, et l'import perd leur fuseau horaire. n8n Cloud devine le vôtre à l'inscription ; hébergé chez vous, n8n prend celui de New York ([documentation n8n](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger), lue le 23 décembre 2026). Le rapport du lundi 8 h arrive à 14 h, et rien ne signale l'erreur.`,
      intro: 'À régler avant de publier :',
      reglages: [
        { h3: "L'heure", p: 'Dans « Settings », « Timezone » : prenez Paris.' },
        { h3: 'La feuille', p: "Devis, impayés et LinkedIn la mettent à jour. La vôtre choisie, regardez « Column to Match On » : n8n a pu le vider." },
        { h3: 'Les formulaires', p: "Prospects et embauches passent par un en-tête secret. Créez-lui son propre identifiant : n8n peut y glisser votre clé Claude." },
      ] },

    { id: 'suite', ancres: ['suite'], fond: 'apps, jour', 
      h2: 'Pas de compte n8n, une panne, pas le temps : que faire ?',
      sorties: [
        { h3: "Vous n'avez pas de compte n8n", p: ["Deux voies. L'abonnement n8n Cloud, pris au nom de votre entreprise. Ou votre serveur : suivez notre guide pour [installer n8n avec Docker](/ressources/guides/n8n-auto-heberge-rgpd#docker).", "Vous hésitez ? Lisez d'abord [n8n, c'est quoi](/blog/n8n-c-est-quoi)."] },
        { h3: "Un modèle s'arrête", p: ['Dans « Executions », lisez la sortie du dernier nœud, puis choisissez « Retry execution » : un e-mail déjà lu ne repasse pas tout seul. Quand Claude échoue, le modèle vous dit pourquoi.', `Montez un [workflow d'erreur n8n](/blog/workflow-erreur-n8n-ia), un seul pour les ${L(TOUS.length)} : sinon, un nœud échoue sans bruit.`] },
        { h3: 'Vous préférez nous le confier', p: [`Nous l'installons dès ${euros(PREMIER)} HT, sur devis, et nous formons la personne qui s'en servira. L'abonnement n8n reste payé par votre entreprise, au coût réel, sans marge. Vous avez déjà un compte ? Simon travaille dessus.`, "Le prix monte avec le nombre de logiciels à relier. Notre [agence d'automatisation n8n](/services/automatisation-n8n) dit comment, [les tarifs](/tarifs) à quel prix.", 'Commencez par [15 min avec Simon](APPEL).'] },
      ] },

    { id: 'questions', fond: 'papier', 
      h2: "Vos questions avant d'importer un workflow n8n",
      questions: [
        { q: "Faut-il une clé d'API pour utiliser Claude dans ces workflows ?", r: [`Oui, pour ${L(n((m) => m.claude))} modèles sur ${L(TOUS.length)}. Cette clé, qui laisse n8n appeler Claude, se crée chez Anthropic et se paie à l'usage, à part de votre abonnement : voyez le guide de [l'API Claude](/ressources/guides/claude-api). Les fichiers appellent [Claude Sonnet 5.6](/ressources/guides/quel-modele-claude-choisir#opus-5-6).`] },
        { q: 'Ces workflows liront-ils encore Gmail après le 1er février 2027 ?', r: ["Oui, Google n'annonce aucune coupure. Au pire, des appels seront lents ou refusés aux heures chargées. Si n8n tourne sur votre serveur, passez par les serveurs MCP de Google, ou demandez avant février l'exception d'usage interne. Elle est réservée aux données qui restent dans l'entreprise, et ces modèles envoient vos e-mails à Claude : relisez l'attestation avant de la cocher. Voici [la règle, montage par montage](/ressources/guides/gemini#agents-mcp)."] },
        { q: 'Puis-je utiliser Make ou Zapier à la place ?', r: ["Pas avec ces fichiers : ils ne s'ouvrent que dans n8n. La même chaîne se reconstruit ailleurs. Notre comparatif [n8n ou Make](/ressources/comparatifs/n8n-vs-make) dit quand cela vaut la peine."] },
        { q: 'Quels workflows n8n sont utiles pour commencer ?', r: ["Ceux d'une tâche qui revient chaque semaine : tri des e-mails, impayés, saisie des factures. Une tâche rare prend plus de temps à régler qu'à faire."] },
        { q: 'Comment automatiser une tâche avec n8n ?', r: ["Écrivez ce qui la lance, ses étapes, et qui garde la main à la fin. Partez du modèle voisin, puis changez une étape à la fois, avec un essai entre deux."] },
      ] },

    { id: 'cloture', fond: 'bleu, nuit', 
      h2: "Un modèle importé n'est pas encore votre workflow.",
      texte: "Il le devient quand il lit vos colonnes et que quelqu'un traite ce qu'il prépare. Lequel monter en premier ? Notre guide des [tâches à automatiser d'abord](/ressources/guides/taches-a-automatiser-pme) explique le choix, la grille le fait avec vous.",
      boutons: [['Classer mes tâches', '/ressources/outils/grille-taches-a-automatiser'], ['15 min avec Simon', 'APPEL']],
      mention: 'Dix minutes pour la grille, sans e-mail. Quinze pour un appel gratuit.',
      maj: `Page mise à jour le ${jour(MAJ)} par [Simon Beros](/equipe/simon-beros), ingénieur en systèmes IA.` },
  ],
};
