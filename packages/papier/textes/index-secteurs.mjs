import cat from '../donnees/catalogue.mjs';

const FAIT = 'Projet réalisé', COURS = 'Projet en cours', AILLEURS = 'Cas documenté, non réalisé par Waimia';
const METIER = {
  batiment: { nom: 'Artisans du bâtiment', soir: ['devis', 'repondre'], premiere: 'Relancer les devis déjà partis.', exemples: [[FAIT, '[Desangles Peinture](/cas-clients/desangles-peinture), dans le Gers : sorti de la page 6 de Google (relevé en 2026).']] },
  'e-commerce': { nom: 'E-commerce', soir: ['repondre', 'recopier'], premiere: 'Préparer la réponse à « où est ma commande ? ».', exemples: [[FAIT, "[Balzeo](/cas-clients/balzeo), des gourdes : une boutique que l'équipe gère sans technicien."], [COURS, '[Brow.X Professionnel](/cas-clients/brow-x-professionnel) : un agent pour le service après-vente, en test.']] },
  'industrie-logistique': { nom: 'Industrie et logistique', soir: ['devis', 'recopier', 'reecrire'], premiere: 'Mettre au propre une non-conformité ou un mode opératoire.', exemples: [[FAIT, '[Sprinkable et Airess](/cas-clients/sprinkable-airess) : la protection incendie expliquée à un acheteur.']] },
  formation: { nom: 'Organismes de formation', soir: ['pieces', 'recopier', 'reecrire'], premiere: "Préparer la convention et les convocations d'une session.", exemples: [[FAIT, "[Createca](/cas-clients/createca), à Bordeaux : l'équipe met son site à jour en écrivant à un agent."]] },
  therapeutes: { nom: 'Thérapeutes', soir: ['repondre'], premiere: 'Décrocher pendant la séance et proposer un rendez-vous.', exemples: [[AILLEURS, "La clinique mutualiste de Pessac : un assistant décroche au centre d'imagerie."]] },
  comptabilite: { nom: "Cabinets d'expertise comptable", soir: ['pieces', 'recopier'], premiere: 'Réclamer les pièces qui manquent.', exemples: [[AILLEURS, 'Asartis, à Angers : un logiciel collecte et lit les factures des clients.']] },
  conseil: { nom: 'Cabinets de conseil', soir: ['devis', 'repondre', 'reecrire'], premiere: "Écrire le premier jet d'une proposition, à partir des précédentes.", exemples: [[AILLEURS, 'AI Builders, conseil en stratégie IA : ses méthodes écrites pour Claude.']] },
  esn: { nom: 'ESN et services informatiques', soir: ['devis', 'reecrire'], premiere: "Préparer la réponse à un appel d'offres.", exemples: [[AILLEURS, 'Sopra Steria, en Norvège : cinq erreurs avec Claude, publiées par le groupe.']] },
  immobilier: { nom: 'Agences immobilières', soir: ['repondre', 'pieces'], premiere: "Vérifier les mentions d'une annonce avant de la publier.", exemples: [[AILLEURS, 'Groupe Ordim : un assistant décroche quand les agences ne répondent pas.']] },
  juridique: { nom: 'Avocats et notaires', soir: ['pieces', 'reecrire'], premiere: 'Trier la veille, sur des textes publics.', exemples: [[AILLEURS, "Office du Carré, notaires à Rennes : l'e-mail est prêt, le clerc relit."]] },
  'liberal-independant': { nom: 'Professions libérales', soir: ['pieces', 'reecrire'], premiere: 'Suivre un dossier et demander ce qui manque.', exemples: [[AILLEURS, 'SAM, deux personnes, conseil en retraite : un agent réclame les pièces.']] },
  'rh-recrutement': { nom: 'Recrutement', soir: ['repondre'], premiere: 'Accuser réception de chaque candidature.', exemples: [[AILLEURS, 'FindYourStaff, 14 recruteurs : retrouver un candidat déjà dans la base.']] },
  'services-b2b': { nom: 'Services aux entreprises', soir: ['devis', 'repondre', 'recopier'], premiere: 'Lire une demande et remplir la fiche client.', exemples: [[FAIT, '[Inbound Value](/cas-clients/inbound-value), cliente et partenaire : une IA monte ses pages de cas clients.'], [AILLEURS, 'Applidev : un agent lit les e-mails et tient le fichier clients à jour.']] },
  'startup-logiciel': { nom: 'Éditeurs de logiciels', soir: ['repondre'], premiere: 'Répondre aux questions de prise en main, depuis votre aide en ligne.', exemples: [[FAIT, '[Amploi](/cas-clients/amploi), plateforme RH : un agent écrit ses pages et les met en ligne.'], [AILLEURS, "Omie, logiciel de gestion : l'aide en ligne reprise avant de brancher l'agent."]] },
};
const SERVIS = cat.filter((c) => c.genre === 'secteurs' && !c.noindex).map((c) => c.slug), TOUS = Object.keys(METIER).filter((s) => SERVIS.includes(s));
const montres = TOUS.filter((s) => METIER[s].exemples[0][0] !== AILLEURS), confreres = TOUS.filter((s) => METIER[s].exemples[0][0] === AILLEURS); const soir = (t) => TOUS.filter((s) => METIER[s].soir.includes(t)); const regle = (t) => `slug dans [${soir(t).join(', ')}]`;
const SOIRS = [
  ['devis', 'Je finis un devis', 'Le peintre, le consultant et le chaudronnier ont le même devis à finir.'],
  ['repondre', 'Je rappelle, je réponds', 'Un thérapeute en séance et un couvreur sur son toit manquent le même appel.'],
  ['pieces', "J'attends une pièce", "Le comptable, l'agent immobilier et l'avocat attendent un document que leur client a promis."],
  ['recopier', 'Je recopie', 'Une commande, une facture, une convocation : les mêmes champs, tapés deux fois.'],
  ['reecrire', 'Je réécris ce qui existe déjà', "L'avocat retape sa mise en demeure, le consultant sa proposition. Le modèle existait déjà."],
];
const choisis = [
  { slug: 'comptabilite', pour: 'Vous tenez un cabinet, et chaque clôture attend une pièce.', raison: 'Ce que votre logiciel relance déjà, et ce qui vous reste.' },
  { slug: 'rh-recrutement', pour: 'Vous recrutez, et des candidats attendent encore une réponse.', raison: "Pourquoi trier les CV n'est pas la première tâche à confier." },
  { slug: 'immobilier', pour: "L'annonce du week-end part sans relecture.", raison: 'Sept tâches, dont une qui se règle sans aucune IA.' },
  { slug: 'juridique', pour: 'Vous êtes avocat ou notaire, et le secret vous retient.', raison: 'Huit tâches rangées par risque, et par où ne pas commencer.' },
  { slug: 'e-commerce', pour: 'Vos clients demandent tous où est leur commande.', raison: 'Claude, ChatGPT ou Mistral pour une boutique, et quand nous disons non.' },
  { slug: 'industrie-logistique', pour: 'Vous chiffrez des pièces, et la réponse part en retard.', raison: "Cinq consignes d'atelier à copier, et quatre cas documentés avec leurs limites." },
];
const usages = cat.filter((c) => c.genre === 'cas-usages' && !c.noindex).length;
const L = (n) => ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt'][n] || String(n); const M = (n) => L(n)[0].toUpperCase() + L(n).slice(1);
const N = TOUS.length;

export default {
  page: { modele: 'index-secteurs', route: '/secteurs', requete: '', title: `IA par secteur : ${N} métiers, les tâches à automatiser`, description: `IA par secteur, pour ${N} métiers de TPE et PME : la première tâche à confier, celle à garder à la main et un exemple à vérifier, du bâtiment à l'avocat.` },


  sections: [
    { id: 'heros', fond: 'rue, fin de jour', 
      h1: 'IA par secteur : partez de la tâche qui vous coûte',
      lede: "Votre métier est particulier. Ce que vous faites encore après la fermeture l'est beaucoup moins.",
      reponse: `L'intelligence artificielle utile à une TPE ou une PME dépend moins du secteur que de la tâche : relancer un devis, lire une facture, répondre à un client. Waimia détaille ${L(N)} métiers, de l'artisan du bâtiment au cabinet d'avocats. Chaque page dit quelle tâche automatiser d'abord, et laquelle garder à la main.`,
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], [`Voir les ${L(N)} métiers`, '#liste']],
      mention: '45 minutes en visio. Vous saurez, par écrit, quelle tâche de votre métier confier en premier.',
      entrees: [
        { slug: 'batiment', nom: 'Bâtiment', dit: 'Le devis que vous rédigez le dimanche soir.' },
        { slug: 'conseil', nom: 'Conseil', dit: 'La proposition qui vous prend une soirée de plus.' },
        { slug: 'therapeutes', nom: 'Thérapeutes', dit: 'Les patients à rappeler après la dernière séance.' },
        { slug: 'liberal-independant', nom: 'Professions libérales', dit: "L'administratif du dossier, que vous ne facturez pas." },
      ] },

    { id: 'soir', fond: 'rue, nuit', 
      h2: 'Ce que vous faites encore le soir, un autre métier le fait aussi',
      filtre: {
        invitation: 'Que faites-vous encore le soir ?',
        criteres: [{ nom: 'Le soir', choix: SOIRS.map(([cle, libelle]) => [libelle, regle(cle)]) }],
        defaut: `${M(N)} métiers, ${L(SOIRS.length)} façons de finir tard.`,
        compte: ['un métier', 'métiers'],
        etats: Object.fromEntries(SOIRS.map(([cle, , phrase]) => [cle, phrase])),
        toutVoir: `Revoir les ${L(N)} métiers`,
      },
      suite: "Pour chacune de ces tâches, une entreprise citée plus bas s'est déjà équipée. Pas toujours dans votre métier : la tâche, elle, est la même." },

    { id: 'premiers', fond: 'clair', 
      h2: `Ce que vous saurez en quittant chacune de ces pages`,
      choisis },

    { id: 'liste', fond: 'papier', 
      h2: `Par où nous commencerions dans chacun des ${L(N)} métiers`,
      texte: "La première tâche n'est pas toujours celle du soir : nous en prenons une dont l'erreur se corrige. Chaque exemple dit si nous y avons travaillé. La source des autres est sur la page du métier.",
      tetes: ['Le métier', 'La première tâche à confier', 'Un exemple à vérifier'],
      groupes: [
        { h3: `${M(montres.length)} métiers où nous avons déjà un projet`, slug: montres },
        { h3: `${M(confreres.length)} métiers où un confrère s'est déjà lancé`, slug: confreres },
      ],
      lignes: Object.fromEntries([...montres, ...confreres].map((s) => [s, { page: `[${METIER[s].nom}](/secteurs/${s})`, premiere: METIER[s].premiere, exemples: METIER[s].exemples.map(([etiquette, texte]) => ({ etiquette, texte })) }])) },

    { id: 'metier', fond: 'clair', 
      h2: 'Votre métier change deux choses : les documents et la confidentialité',
      entre: { h3: 'Ce qui entre', p: "Un peintre chiffre après une visite, un chaudronnier à partir d'un fichier 3D. L'outil se règle sur vos documents, et ils demandent souvent du ménage.",
        citation: "« Si la donnée n'est pas propre, l'outil ne sera pas fiable », prévient le dirigeant d'EIST, chaudronnerie de cinq salariés à Lyon. Son projet a duré six à huit mois ([France Num](https://www.francenum.gouv.fr/guides-et-conseils/intelligence-artificielle/analyse-et-exploitation-des-donnees-metiers-avec-lia-7), juin 2026).",
        etiquette: AILLEURS },
      sort: { h3: 'Ce qui ne sort pas', p: "Le dossier d'un avocat ne se colle pas dans un chatbot. Les données d'un patient ne vont pas chez n'importe quel hébergeur. Cette limite s'écrit avant l'installation : voyez [la conformité IA](/conformite-ia), usage par usage." },
      commun: { h3: 'Ce qui ne change nulle part', p: `Le prix, l'embauche, le paiement et la signature restent à votre équipe. L'outil prépare, elle décide. Cela vaut pour les ${L(N)} métiers.` } },

    { id: 'absent', fond: 'papier', 
      h2: 'Vous ne voyez pas votre secteur ?',
      texte: `Alors partez de la tâche. [Les ${L(usages)} cas d'usage](/cas-usages) se choisissent par service ou par problème, quel que soit votre métier.`,
      agence: { h3: "Votre client demande de l'IA, et vous êtes son agence", p: "Nous construisons aussi [sous votre marque](/secteurs/agence). Inbound Value, cliente et partenaire, est elle-même une agence : le serveur relié à une IA que nous lui avons construit tourne dans son propre espace. [Parlons de votre client](/contact)." },
      ressource: { h3: 'Aucune tâche ne vous vient ?', p: "Répondez aux dix questions du [diagnostic de maturité IA](/ressources/diagnostics/maturite-ia). Vous saurez quel point traiter d'abord, sans laisser d'e-mail." } },

    { id: 'cloture', fond: 'rue, matin', 
      h2: 'Racontez-nous ce qui vous retient le soir',
      texte: "Nous cherchons avec vous ce qui peut partir en premier. Si vous continuez, un premier système commence à 2 000 € HT, sur devis. [Tous les tarifs](/tarifs) sont publiés.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: 'Audit gratuit de 45 minutes en visio. Vous recevez sous trois jours ouvrés une cartographie écrite, avec un ou deux chantiers classés.',
      qui: '**Appel direct avec Simon, sans commercial.**',
      maj: 'Page mise à jour le 24 décembre 2026 par [Simon Beros](/equipe/simon-beros).' },
  ],
};
