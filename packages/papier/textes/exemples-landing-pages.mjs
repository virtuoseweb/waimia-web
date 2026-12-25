import { duSite, euros } from '../donnees/code.mjs';
import { jour } from '../gen/scenes/bibliotheque.mjs';
const { WEB_PRICING_EUR: { site: SITES, extra: OPTIONS, ads: CAMPAGNES } } = await duSite();
const MAJ = '2026-12-25'; // à changer avec le texte

const REPOND = { promesse: ['amploi', 'inbound-value'], bouton: ['izakaya-marrakech', 'balzeo'], preuve: [], conditions: ['createca'], ecran: ['amploi', 'inbound-value', 'createca', 'izakaya-marrakech', 'balzeo'] };
const PAGES = ['amploi', 'inbound-value', 'createca', 'izakaya-marrakech', 'balzeo', 'brow-x'];
const L = (n, f) => (f && n === 1 ? 'une' : ['aucune', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six'][n]); const M = (n, f) => L(n, f)[0].toUpperCase() + L(n, f).slice(1); const n = (r) => REPOND[r].length; const T = L(PAGES.length);

export default {
  page: { modele: 'exemples-landing-pages', route: '/ressources/exemples-landing-pages', requete: 'landing page exemple', title: 'Landing page exemple\u00a0: 6 pages réelles analysées',
    description: "Un exemple de landing page par client\u00a0: six pages réelles, captures du 7 décembre 2026, ce qu'elles font bien et ce qu'on testerait ensuite.",
    publie: '2026-12-07', maj: MAJ },

  sections: [
    { id: 'heros', fond: 'sites, jour', 
      h1: "Landing page exemple : six pages réelles, captures à l'appui",
      lede: "Vous cherchez une page à copier. Voici six pages d'accueil de nos clients : elles vous diront surtout ce qui manque à la vôtre.",
      reponse: `Un bon exemple de landing page promet un résultat dans son titre, propose une seule action, cite une preuve et annonce ses conditions. Des ${T} pages réelles que Waimia analyse ici, aucune ne fait tout cela au premier écran, les nôtres comprises : pas un client nommé, pas un prix.`,
      boutons: [["Recevoir la grille d'audit", '/ressources/outils/grille-audit-site-internet'], ['15 min avec Simon', 'APPEL']],
      mention: 'Huit points à contrôler, 15 pages, un geste ou un outil gratuit pour chacun. Par e-mail.',
      reperes: {
        annonce: 'Où regarder, selon ce qui vous occupe :',
        l: [
          { t: 'La promesse', nom: 'Inbound Value', p: 'Un titre long, et tout y est.', slug: 'inbound-value' },
          { t: 'Le bouton', nom: 'Izakaya Marrakech', p: 'Le même verbe, deux fois.', slug: 'izakaya-marrakech' },
          { t: 'La preuve', nom: 'Aucune des six', p: "Aucun nom de client.", slug: '' },
          { t: 'Les conditions', nom: 'Createca', p: 'Une date limite, écrite en clair.', slug: 'createca' },
          { t: 'Le premier écran', nom: 'Brow.X Professionnel', p: 'Une fenêtre passe devant le titre.', slug: 'brow-x' },
        ],
      } },

    { id: 'regard', fond: 'papier', 
      h2: 'Prendre une landing page en exemple, sans la copier',
      texte: [
        "Un modèle copié arrive avec ses défauts. Vous reprenez le titre, les couleurs, et aussi ce que la page oubliait de dire.",
        "Nous avons donc lu ces six pages comme quelqu'un qui n'a jamais entendu parler de l'entreprise. C'est sa première visite, il est devant un ordinateur, il n'a encore rien fait défiler. Il se pose cinq questions. Nous avons noté ce que l'écran lui répond.",
        "Une page d'accueil a un geste à obtenir, une page de campagne va plus loin : une offre, un menu réduit, un formulaire. C'est l'objet de notre [création de landing pages](/services/landing-pages-tunnels).",
        "À quoi ressemblerait une page qui répond à tout ? Prenons un couvreur. En titre, « Votre toiture réparée avant l'hiver ». Sur le bouton, « Demander un devis », en haut comme en bas. Dessous, un client nommé et un prix de départ.",
      ],
      conditions: { h3: 'Comment les captures ont été prises', p: "Le 7 décembre 2026, sur un écran de 1440 × 900 pixels, bandeau cookies refusé, avec l'accord des six entreprises. Les pages ont pu changer depuis. Nous n'avons pas capturé la version téléphone : la vôtre se vérifie sur votre propre appareil." } },

    { id: 'six', fond: 'clair', 
      source: { images: '/images/ressources/exemples-landing-pages/<slug>.webp', pages: { amploi: 'https://amploi.fr/', 'inbound-value': 'https://www.inboundvalue.com/', createca: 'https://createca.vercel.app/', 'izakaya-marrakech': 'https://izakaya-marrakech.vercel.app/fr/', balzeo: 'https://balzeo.com/', 'brow-x': 'https://browxprofessionnel.com/' } },
      h2: 'Six premiers écrans réels : ouvrez celui qui a votre problème',
      intro: "Captures réduites : ouvrez la page en ligne pour la lire. Seules les demandes reçues diront si l'essai était bon.",
      libelles: { essai: "L'essai que nous ferions", ligne: 'Voir la page en ligne' },
      choisis: [
        { slug: 'inbound-value', nom: 'Inbound Value', etiquette: "Cliente et partenaire. Site fait par d'autres ; notre mission : [un serveur relié à une IA](/cas-clients/inbound-value)", pour: 'Si votre titre est un slogan', raison: "Le sien prend cinq lignes et se passe d'explication. La longueur n'était pas un défaut.", essai: 'Après « 50 à 150 RDV qualifiés / an », le nom d’un client et l’année.' },
        { slug: 'amploi', nom: 'Amploi', etiquette: 'Site réalisé par Waimia : [le cas Amploi](/cas-clients/amploi)', pour: "Si vous vendez ce que vos clients n'ont pas envie de gérer", raison: "Le titre commence par « Vos ». Le nom de l'entreprise reste dans le logo.", essai: '« Demander un RDV » partout, en haut de page comme sous le titre.' },
        { slug: 'createca', nom: 'Createca', etiquette: 'Site réalisé par Waimia : [le site de Createca](/cas-clients/createca)', pour: 'Si vos visiteurs hésitent à vous appeler', raison: "Le bouton propose un premier entretien. C'est plus facile à accepter qu'un « Contact ».", essai: "Un titre qui dit ce que le visiteur obtient : « Art-thérapie à Bordeaux-Caudéran, commencez par un entretien »." },
        { slug: 'izakaya-marrakech', nom: 'Izakaya Marrakech', etiquette: "Site livré sous notre ancien nom, VirtuoseWeb : [le site d'Izakaya Marrakech](/cas-clients/izakaya-marrakech)", pour: 'Si vos clients vous prennent pour autre chose', raison: "Quatre mots disent ce que la maison ne sert pas. Qui cherchait cela le sait tout de suite.", essai: '« Réserver une table » en bouton plein, « Voir la carte » en contour.' },
        { slug: 'balzeo', nom: 'Balzeo', etiquette: 'Site réalisé par Waimia : [la boutique Balzeo](/cas-clients/balzeo)', pour: 'Si votre marque défend une cause', raison: "L'image se retient. Ce qui est à vendre se cherche dans le menu, sous « Nos bouteilles ».", essai: 'La gourde et son prix, dans la même vue que le titre.' },
        { slug: 'brow-x', nom: 'Brow.X Professionnel', etiquette: "Site fait par d'autres. Notre mission, en test : [l'agent de service après-vente de Brow.X](/cas-clients/brow-x-professionnel)", pour: "Si une fenêtre s'ouvre dès l'arrivée sur votre site", raison: "Elle offre 10 % à quelqu'un qui n'a pas encore pu lire ce qui est vendu.", essai: 'La même fenêtre, après un premier défilement.' },
      ] },

    { id: 'visiteur', fond: 'papier', 
      source: { repond: REPOND },
      h2: "Ce que chaque page répond aux cinq questions d'un visiteur",
      intro: 'Les chiffres cités sont ceux des sites, que nous n’avons pas vérifiés. La dernière ligne est pour vous.',
      filtre: {
        invitation: 'Un visiteur arrive. Il se demande :',
        criteres: [{ nom: 'Sa question', choix: [
          ["« Qu'est-ce que j'y gagne ? »", 'repere=promesse'],
          ['« Où est-ce que je clique ? »', 'repere=bouton'],
          ['« Qui le dit, à part eux ? »', 'repere=preuve'],
          ['« À quelles conditions ? »', 'repere=conditions'],
          ['« Est-ce que je vois tout ? »', 'repere=ecran'],
        ] }],
        defaut: 'Les cinq questions à la fois, page par page.',
        compte: ['une page répond', 'pages répondent'],
        etats: {
          promesse: `${M(n('promesse'))} titres sur ${T} répondent sans aide. Trois donnent un nom, une devise ou une cause, et le dernier est à moitié couvert.`,
          bouton: `${M(n('bouton'), 1)} pages gardent le même mot partout. Trois en changent entre le haut de la page et le titre.`,
          preuve: `${M(n('preuve'), 1)}. Deux pages avancent des chiffres, sans dire qui les a comptés.`,
          conditions: `${M(n('conditions'), 1)} page donne une date. Aucune ne dit combien.`,
          ecran: `${M(n('ecran'), 1)} pages laissent lire leur titre en entier. Sur la sixième, une fenêtre le recouvre.`,
        },
        toutVoir: 'Revoir les cinq questions',
      },
      table: { legende: 'Ce que montre le premier écran de chaque page, le 7 décembre 2026', tetes: ['La page', 'La promesse', 'Le bouton', 'La preuve', 'Les conditions', 'Le premier écran'], lignes: [
        ['Amploi', "« Vos visites médicales », et quelqu'un s'en charge.", '« Demander un RDV » en haut, « Prendre contact » sous le titre.', "85 000+ salariés suivis, 10 ans d'expertise. Aucune source.", 'Ni prix ni délai. Un numéro de téléphone, tout en haut.', 'Le titre, les boutons et les chiffres tiennent.'],
        ['Inbound Value', 'Des rendez-vous qualifiés, pour vos commerciaux, chaque mois.', '« Contactez-nous » et « Analyser mon potentiel… », du même vert.', '« 50 à 150 RDV qualifiés / an », sans nom de client.', "Ni prix ni délai. Une mise au point : « On ne vous livre pas des leads. »", "Le titre prend la moitié de l'écran, le reste suit dessous."],
        ['Createca', "Une devise. L'art-thérapie n'apparaît qu'à la phrase suivante.", '« Nous écrire » en haut, « Demander un premier entretien » dessous.', "L'année d'ouverture, 2004. Aucun témoignage.", "Inscriptions à la formation jusqu'au 15 janvier 2027.", "Tout se lit, et le bas de l'écran reste vide."],
        ['Izakaya Marrakech', 'Un nom, puis « Pas de sushis, jamais. »', '« Réserver » en haut, « Réserver une table » sous la phrase.', 'Une photo du plat, et « Mariné 24 h ».', 'Ni prix ni horaires. Le quartier est écrit au-dessus du nom.', 'Le nom, la phrase, les boutons et le plat sont là.'],
        ['Balzeo', "« Nous existons pour que ceci cesse d'exister. »", 'Un seul, « Devis », dans le menu.', "Rien, sinon l'image.", 'Ni prix, ni délai, ni gourde.', 'Le titre et la bouteille, rien devant.'],
        ['Brow.X Professionnel', 'La fin de la phrase : « pensé pour les pros ».', "« Obtiens -10% », dans la fenêtre. Aucun bouton d'achat.", 'Une provenance, « Made in Korea ».', "« …offerte dès 130€ d'achat ! » Le début a déjà défilé.", "Une fenêtre couvre près d'un cinquième de l'écran."],
        ['Votre page', 'Le titre dit ce que le client obtient. Votre nom vient après.', "Le bouton garde le même verbe, de l'en-tête au pied de page.", "Un client est nommé, avant n'importe quel chiffre.", 'Un prix de départ, un délai ou une date se lit sans cliquer.', "En navigation privée, sans rien toucher, rien ne couvre le titre."],
      ] } },

    { id: 'manque', fond: 'bleu, nuit', 
      h2: 'Aucun client nommé, aucun prix : ce qui manque aux six premiers écrans',
      texte: "Nos propres sites sont dans le lot. La réponse est parfois à un clic : le menu d'Amploi dit « Cas clients », celui d'Inbound Value « Clients », celui de Createca « Tarifs ». Encore faut-il que le visiteur aille la chercher.",
      invitation: 'Vous pouvez faire mieux que ces six pages, avec deux lignes près de votre bouton :',
      etiquettes: [
        { h3: 'Un client', p: "Son nom, son métier, une phrase de lui, le mois et l'année. Demandez-lui son accord par écrit." },
        { h3: 'Un prix', p: "Le montant de départ, ce qu'il comprend, et ce qui le fait monter." },
      ] },

    { id: 'absent', fond: 'clair', 
      h2: "Les cinq questions valent aussi pour votre métier",
      texte: "La preuve change avec le métier. Un couvreur montre un toit terminé, la ville et le mois. Un éditeur de logiciels nomme un client qui s'en sert. Un cabinet présente la personne qui vous recevra. Reste votre point de départ :",
      cas: [
        { h3: 'Vous payez des clics', p: "Reprenez dans le titre les mots de l'annonce. La landing page Google Ads se construit campagne par campagne." },
        { h3: 'Tout le site a vieilli', p: "Si le problème tient à quelques pages, corrigez-les. Sinon, lisez comment mener une [refonte de site internet](/ressources/guides/refonte-site-internet) sans perdre vos visites de Google." },
        { h3: "Vous partez d'une page blanche", p: "Écrivez ce qu'elle doit obtenir avant de demander un devis : notre [cahier des charges de site internet](/ressources/guides/cahier-des-charges-site-internet) tient en dix rubriques." },
      ] },

    { id: 'prix', fond: 'papier', 
      h2: `Une page de plus sur votre site : ${euros(OPTIONS.page)} HT, prix fixe`,
      table: { legende: 'Nos prix pour une landing page', tetes: ['Ce que vous demandez', 'Le prix'], lignes: [
        ['Une page ajoutée à votre site actuel', `${euros(OPTIONS.page)} HT, prix fixe`],
        ['Son formulaire relié à votre fichier clients (CRM)', `${euros(OPTIONS.outil)} HT en plus`],
        ['Les pages et leurs tests, avec la gestion de vos campagnes', `Dès ${euros(CAMPAGNES.essentiel)} HT par mois, budget publicitaire en plus`],
        ["Pas encore de site : un site vitrine de cinq pages", `${euros(SITES.vitrine)} HT, prix fixe`],
      ] },
      texte: `Les ${euros(OPTIONS.page)} paient la page, publiée sur votre site et modifiable par votre équipe. Vous fournissez les textes et les images ; pour ${euros(OPTIONS.contenu)} HT de plus, nous écrivons, illustrons et animons. Le délai est écrit dans votre bon de commande. Vous n'avez personne à y envoyer ? Gardez votre argent : sans visiteurs, une page de plus ne change rien. [Tout le détail](/services/landing-pages-tunnels).` },

    { id: 'questions', fond: 'clair', 
      h2: 'Vos questions sur les landing pages',
      questions: [
        { q: "C'est quoi, une landing page ?", r: ["C'est une page faite pour une seule offre et un seul geste : demander un devis, réserver, s'inscrire. Une page de site ouvre des chemins vers d'autres pages. Celle-ci retire ce qui éloigne du bouton, à commencer par un menu trop long."] },
        { q: 'Comment créer une landing page ?', r: ["Écrivez avant de dessiner : ce que le client obtient, le bouton, un client qui en parle, le prix ou le délai. Gardez ensuite dans le formulaire les questions dont la réponse change votre façon de rappeler. Trois à cinq suffisent."] },
        { q: 'Quel est le taux de conversion de ces six pages ?', r: ["Nous ne le savons pas : il ne se lit pas sur une page publique. Un taux trouvé ailleurs ne vous apprendrait rien sur la vôtre. Comparez-la à elle-même, demandes reçues avant et après le changement."] },
        { q: 'Par quoi commencer pour améliorer la mienne ?', r: ["Par le bouton : choisir une formule et remplacer les autres, c'est l'essai le moins cher. Regardez ensuite ce que le bandeau cookies et les fenêtres recouvrent. Gardez le titre pour la fin, il oblige à décider ce que vous promettez."] },
        { q: 'Pouvez-vous regarder ma page avec ces cinq questions ?', r: ["Oui. Montrez-la pendant l'appel gratuit de 15 minutes, Simon vous dira par laquelle commencer. Pour avancer seul, comptez 45 minutes avec la grille d'audit."] },
      ] },

    { id: 'cloture', fond: 'sites, jour', 
      h2: 'Et votre page, que vaut-elle ?',
      texte: "La grille va plus loin que le premier écran : vitesse, téléphone, référencement, mesure. Elle se termine par une décision, corriger le site ou le refaire.",
      boutons: [["Recevoir la grille d'audit", '/ressources/outils/grille-audit-site-internet'], ['15 min avec Simon', 'APPEL']],
      mention: "La grille arrive par e-mail, en PDF de 15 pages. L'appel gratuit de 15 minutes porte sur votre page ; l'audit gratuit de 45 minutes, sur toute l'entreprise.",
      maj: `Page mise à jour le ${jour(MAJ)} par [Simon Beros](/equipe/simon-beros).` },
  ],
};
