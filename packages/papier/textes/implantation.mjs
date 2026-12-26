import PREMIERES from '../donnees/premieres-taches.mjs';
import { duSite, euros } from '../donnees/code.mjs';
const { WEB_PRICING_EUR: { site, extra, maintenance, pack, seo }, HOSTING_INCLUDED_EUR: hebergement } = await duSite();

const PRIX = {
  lignes: [
    ['Une journée sur place', 'En plus', "Au prix écrit sur le devis, avec son objet. Aucun trajet pour un simple point d'avancement."],
    ['Audit', 'Gratuit', 'En visio, donc sans trajet.'],
    ['Premier système', 'Dès 2 000 € HT', 'Sur devis. Une tâche en service dans vos outils, et votre référent formé.'],
    ['Chaque mois ensuite', 'Dès 99 € HT par mois', "L'hébergement et le suivi, 30 € de frais compris. Le serveur n8n ou l'abonnement Make s'y ajoute, au coût réel, sans marge. Vous arrêtez quand vous voulez."]],
  note: "La moitié à la commande, l'autre moitié à la livraison. Le délai est écrit dans votre devis. [Tous les tarifs](/tarifs)",
};
const RAISON = "Vous parlez à celui qui construit. S'il faut un autre savoir-faire, Simon fait appel à un partenaire.";
const PROJETS = {
  desangles: { titre: 'Desangles Peinture, artisan dans le Gers', p: 'Fait entièrement à distance. En 10 semaines, de la page 6 à la page 1 de Google sur de nombreux mots-clés locaux (relevé en 2026).', lien: '[Desangles Peinture](/cas-clients/desangles-peinture)' },
  carnets: { titre: "Les Carnets de Montpellier, média d'un historien", p: 'Un agent IA cherche dans ses documents et prépare ses textes : plus de six heures gagnées par semaine (notre estimation, décembre 2026).', lien: '[Les Carnets de Montpellier](/cas-clients/les-carnets-de-montpellier)' },
  browx: { titre: 'Brow.X Professionnel, boutique en ligne à Montpellier', p: "Un agent de service client, en test chez eux : une personne relit chaque envoi, aucun chiffre pour l'instant.", lien: '[Brow.X Professionnel](/cas-clients/brow-x-professionnel)' },
  createca: { titre: "Createca, centre d'art-thérapie à Bordeaux", p: "L'équipe demande en français ; l'agent IA modifie le site, attend l'accord, puis publie. Livré en octobre 2026.", lien: '[Createca](/cas-clients/createca)' },
  balzeo: { titre: 'Balzeo, gourdes vendues en ligne', p: "L'équipe tient sa boutique sans technicien. Sur téléphone, elle s'ouvre en 2,4 s au lieu de 5,2 (Google PageSpeed, 10 avril 2026).", lien: '[Balzeo](/cas-clients/balzeo)' },
  amploi: { titre: 'Amploi, visites médicales des salariés', p: "Les demandes du site arrivent seules dans le fichier clients, et un agent IA rédige les contenus. Vitesse du site : 100 sur 100 (Google PageSpeed, 5 octobre 2026).", lien: '[Amploi](/cas-clients/amploi)' },
  airess: { titre: 'Sprinkable et Airess, protection incendie', p: "Trois réseaux d'eau contre l'incendie, expliqués sur deux sites à qui n'y connaît rien. Livrés ; rien n'a été mesuré.", lien: '[Sprinkable et Airess](/cas-clients/sprinkable-airess)' },
  izakaya: { titre: 'Izakaya, restaurant à Marrakech', p: "Un site livré en français, en anglais et en arabe, avec une carte que Google sait lire. Vitesse sur téléphone : 99 sur 100 (Lighthouse, 10 décembre 2026).", lien: '[Izakaya Marrakech](/cas-clients/izakaya-marrakech)' } };
const METIERS = { titre: 'Dans votre métier, nous commençons par', liste: [
  { t: 'Bâtiment', tache: 'La relance des devis', p: 'Elle ne demande aucune décision de prix.', lien: '[IA pour artisans du bâtiment](/secteurs/batiment)' },
  { t: 'Comptabilité', tache: 'La relance des pièces manquantes', p: "Aucune écriture n'en dépend.", lien: '[IA pour cabinets comptables](/secteurs/comptabilite)' },
  { t: 'Avocat, notaire', tache: 'La veille, les modèles de courriers, le planning', p: "Aucune donnée de dossier n'y passe.", lien: '[IA pour avocats et notaires](/secteurs/juridique)' }] };

const PAGE_METIER = { batiment: 'IA pour artisans du bâtiment', comptabilite: 'IA pour cabinets comptables', juridique: 'IA pour avocats et notaires', 'e-commerce': "IA pour l'e-commerce", 'industrie-logistique': "IA pour l'industrie et la logistique", conseil: 'IA pour cabinets de conseil', esn: 'IA pour ESN', 'services-b2b': 'IA pour sociétés de services', 'startup-logiciel': 'IA pour éditeurs de logiciels', 'liberal-independant': 'IA pour professions libérales', immobilier: 'IA pour agences immobilières', formation: 'IA pour organismes de formation', therapeutes: 'IA pour thérapeutes', 'rh-recrutement': 'IA pour recruteurs' };
const CHEZ = {
  dijon: [['industrie-logistique', 'Agroalimentaire', "Vos notes d'atelier suffisent, et rien ne touche à la production."], ['e-commerce', 'Vente en ligne', 'Pour un domaine qui expédie ses bouteilles : la réponse est prête, vous l\'envoyez.'], ['batiment', 'Bâtiment', 'Une tâche courte, et aucune décision de prix.']],
  lille: [['e-commerce', 'Vente en ligne', 'La réponse se trouve déjà dans votre boutique et chez le transporteur.'], ['industrie-logistique', 'Logistique', 'Un colis abîmé, une procédure de quai : noté sur place, mis au propre au bureau.'], ['startup-logiciel', 'Logiciel', "L'agent répond depuis vos articles d'aide, et passe la main sinon."]],
  lyon: [['conseil', 'Conseil', 'Vos anciennes propositions servent de matière. Le prix reste à vous.'], ['esn', 'Informatique', "L'outil relève ce que l'acheteur demande ; vous décidez d'y répondre."], ['services-b2b', 'Services aux entreprises', 'Vous vérifiez la fiche, puis vous rappelez.']],
  montpellier: [['batiment', 'Bâtiment', "Le devis est déjà fait : il ne manque que le message."], ['liberal-independant', 'Professions libérales', 'La demande part à votre nom, après votre accord.'], ['immobilier', 'Immobilier', "Une liste à cocher, avant que l'annonce parte."]],
  nantes: [['industrie-logistique', 'Industrie', "Un premier chantier qui n'ouvre aucun plan de vos donneurs d'ordres."], ['startup-logiciel', 'Logiciel', "Vos articles d'aide servent de source, et de garde-fou."], ['services-b2b', 'Services aux entreprises', 'La demande est lue et rangée ; vous vérifiez avant de rappeler.']],
  paris: [['conseil', 'Conseil', "Vous relisez un brouillon, au lieu de repartir d'une page blanche."], ['juridique', 'Avocat, notaire', "Aucune donnée de dossier n'y passe."], ['rh-recrutement', 'Recrutement', "La machine répond à tous et n'écarte personne : vous choisissez."]],
  toulouse: [['industrie-logistique', 'Sous-traitance industrielle', "Vos notes d'atelier suffisent : aucun plan de client à ouvrir."], ['esn', 'Ingénierie et informatique', "L'outil résume le cahier des charges ; la décision de répondre reste à vous."], ['comptabilite', 'Comptabilité', "Aucune écriture n'en dépend."]],
  bordeaux: [['batiment', 'Bâtiment', 'Vous fixez le prix une fois ; la relance part ensuite à la bonne date.'], ['formation', 'Formation', 'Les noms et les dates viennent de votre tableau, et vous relisez avant l\'envoi.'], ['therapeutes', 'Thérapeutes', 'Vous restez avec votre patient ; le rendez-vous se prend quand même.']],
  marseille: [['industrie-logistique', 'Transport et logistique', 'Une avarie, une réserve à la livraison : notée sur le quai, mise au propre au bureau.'], ['services-b2b', 'Services', "Plus de fiche recopiée depuis la messagerie : vous la relisez, c'est tout."], ['liberal-independant', 'Professions libérales', "La liste des pièces part à l'ouverture du dossier, puis les rappels."]],
  strasbourg: [['juridique', 'Avocat, notaire', 'Des textes publics, en plusieurs langues : aucun dossier n\'est ouvert.'], ['industrie-logistique', 'Industrie et transport', "Dicté dans une langue, relu dans une autre, signé par vous."], ['comptabilite', 'Comptabilité', "Un rappel par pièce manquante, sans toucher à une écriture."]],
};
const metiersDe = (ville) => (CHEZ[ville] ? { titre: METIERS.titre, liste: CHEZ[ville].map(([m, t, p]) => ({ objet: m, t, tache: PREMIERES[m].replace(/\.$/, ''), p, lien: `[${PAGE_METIER[m]}](/secteurs/${m})` })) } : METIERS);

// Ce que l'établissement de Bordeaux vend sur place, une page par prestation (/implantations/bordeaux/agence-web) : ses prix, ses preuves et ses métiers
// prennent la place de ceux des villes. Le texte de la page, lui, est dans src/content/implantations/bordeaux/.
const PRESTATIONS = {
  'bordeaux/agence-web': {
    signets: [['aides', 'Aides']],
    prix: {
      h2: 'Création de site internet à Bordeaux : trois prix fixes', vedette: 'Site vitrine',
      lignes: [
        ['Déplacement', 'Compris', "À Bordeaux et dans la métropole. Pour Libourne, Arcachon ou le Médoc, une journée s'ajoute."],
        ['Site vitrine', `${euros(site.vitrine)} HT`, "Cinq pages, une maquette à valider, deux tours de retouches, un formulaire et la mesure d'audience."],
        ['Boutique en ligne', `${euros(site.boutique)} HT`, "Sur Shopify, jusqu'à 200 produits, paiement et livraison réglés, un de vos outils relié."],
        ['Site complet', `${euros(site.complet)} HT`, 'Une vingtaine de pages en deux langues, cinq illustrations, dix pages écrites pour Google.'],
        ['Entretien, facultatif', `Dès ${euros(maintenance.essentielle)} HT par mois`, `Mises à jour, sauvegardes et ${euros(hebergement.vercel + hebergement.base)} d'hébergement compris. Vous arrêtez quand vous voulez.`]],
      note: "La moitié à la commande, l'autre moitié à la livraison. Les textes et les photos viennent de vous. [Additionnez votre site et ses options](/tarifs/marketing-digital#additionnez)" },
    projets: {
      h2: 'Trois sites à ouvrir, dont un dans notre quartier',
      texte: "Ouvrez-les sur votre téléphone, puis demandez à Simon de vous mettre en relation avec l'un des trois : il lui demande d'abord son accord.",
      raison: "Un savoir-faire manque ? Simon appelle un partenaire, et vous gardez le même interlocuteur.",
      cartes: [
        { titre: "Createca, centre d'art-thérapie à Bordeaux", p: "Livré en octobre 2026 et noté 100 sur 100 en accessibilité sur les pages mesurées (Lighthouse). Son histoire est racontée plus bas.", lien: '[Createca](/cas-clients/createca)' },
        { titre: 'Balzeo, boutique de gourdes', p: "Passée sous WooCommerce en huit semaines. Sur téléphone, la boutique s'ouvre en 2,4 s au lieu de 5,2 (Google PageSpeed, 10 avril 2026).", lien: '[Balzeo](/cas-clients/balzeo)' },
        { titre: 'Amploi, visites médicales des salariés', p: "Six semaines pour le site, ses formulaires et leur lien avec le fichier clients.", lien: '[Amploi](/cas-clients/amploi)' }] },
    metiers: { titre: 'Votre métier décide de la première page', liste: [
      { objet: 'batiment', t: 'Artisan', tache: 'Montrer le dernier chantier, pas une photo de catalogue', p: 'On regarde le travail, puis on appelle.', lien: "[Site internet d'artisan](/services/site-internet-artisan)" },
      { objet: 'juridique', t: 'Avocat', tache: "Partir des règles de l'Ordre, avant la mise en page", p: 'Aucune comparaison avec un confrère, par exemple.', lien: "[Site internet d'avocat](/services/site-internet-avocat)" },
      { objet: 'comptabilite', t: 'Expert-comptable', tache: 'Dire à qui vous parlez : artisans, médecins ou commerces', p: 'Un créateur cherche le cabinet de son métier.', lien: "[Site internet d'expert-comptable](/services/site-internet-expert-comptable)" }] } },
  'bordeaux/consultant-seo': {
    signets: [['trois-mois-ce-qui-est', 'Trois mois'], ['fiche-google', 'Fiche Google']],
    prix: {
      h2: `${euros(seo.leger)} ou ${euros(pack.visibilite)} HT par mois : ce que chaque prix achète`, vedette: 'SEO et GEO Léger',
      texte: ["Nous avons ouvert neuf pages de consultants et d'agences SEO de Bordeaux, en décembre 2026. Sept donnent un prix par mois, de 200 à 3 000 €. Une seule dit combien d'heures il achète. Aucune ne dit combien de pages. Posez la question à chacun ; voici notre réponse.",
        `Chaque mois, le Léger ajoute ${seo.articles} articles et les chiffres ; le pack en ajoute ${seo.articlesVisibilite}, reprend trois pages et entretient le site.`],
      lignes: [
        ['Déplacement', 'Compris', "Le premier rendez-vous de travail se tient chez vous, à Bordeaux ou dans la métropole."],
        ['SEO et GEO Léger', `${euros(seo.leger)} HT par mois`, `${seo.articles} articles par mois, pensés pour Google (SEO) et pour les réponses des IA (GEO). Avec les chiffres : ce que tapent vos clients, vos positions, vos concurrents, vos liens, vos citations.`],
        ['Pack Visibilité', `${euros(pack.visibilite)} HT par mois`, `${seo.articlesVisibilite} articles par mois, trois pages reprises, huit annuaires, trente recherches suivies, l'entretien du site et un point mensuel.`],
        ['Avec un site neuf', `${euros(extra.seo)} HT`, "L'étude et jusqu'à dix pages écrites pour Google, payées une fois. Une option, sur un site que nous faisons ou suivons."],
        ['Audit', 'Gratuit', 'En visio, sur les recherches de vos clients.']],
      note: "Trois mois d'engagement, puis plus aucun. Une page déjà en ligne que nous complétons compte pour un article. Ce qui est publié reste sur votre site. [Les prix du référencement et de la publicité](/tarifs/marketing-digital)" },
    projets: {
      h2: 'Deux sites montés dans Google, et un tout neuf à Bordeaux',
      texte: "Les deux premiers, dans le Gers et à Montpellier, ont été faits au projet. Ils ne disent rien de votre recherche à Bordeaux. SEO et GEO Léger est neuf : aucun client à montrer encore.",
      raison: 'Celui qui choisit les recherches à viser écrit aussi les pages, et les met en ligne.',
      cartes: [
        { titre: 'Desangles Peinture, artisan dans le Gers', p: "En dix semaines, de la page 6 à la page 1 de Google sur de nombreuses recherches locales (relevé en 2026). Le nombre de demandes n'a pas été relevé.", lien: '[Desangles Peinture](/cas-clients/desangles-peinture)' },
        { titre: "Les Carnets de Montpellier, média d'un historien", p: 'Trois mois après l’ouverture, plus de quarante articles et une place dans les dix premiers sur « histoire montpellier » (relevé en 2026).', lien: '[Les Carnets de Montpellier](/cas-clients/les-carnets-de-montpellier)' },
        { titre: "Createca, centre d'art-thérapie à Bordeaux", p: "Ouvert en octobre 2026, noté 99 sur 100 en vitesse mobile (Lighthouse, page d'accueil). Ses visites ne sont pas mesurées.", lien: '[Createca](/cas-clients/createca)' }] },
    metiers: { titre: 'Ce que tapent vos clients, selon ce que vous vendez', liste: [
      { objet: 'batiment', t: 'Artisan', tache: 'Un métier et une commune', p: 'Une page par type de chantier, avec le vôtre en photo.', lien: '[SEO local](/services/seo-local)' },
      { objet: 'e-commerce', t: 'Boutique', tache: 'Un produit et son usage', p: "La fiche répond à la question avant de proposer l'achat.", lien: '[Rédaction SEO](/services/redaction-seo-contenu)' },
      { objet: 'conseil', t: 'Cabinet, conseil', tache: "Une question, des semaines avant d'appeler", p: 'Un article y répond, et votre nom est dessus.', lien: '[Référencement IA](/services/referencement-ia)' }] } },
};

export default {
  page: { modele: 'implantation', route: '/implantations/toulouse', requete: 'agence ia toulouse', title: 'Agence IA à Toulouse : n8n, agents IA et formation' },


  sections: [
    { id: 'heros', fond: 'rue, matin', 
      h1: 'Agence IA à Toulouse : automatisation, n8n et formation',
      lede: "Vous cherchez une agence à Toulouse ; [nous sommes à Bordeaux](/implantations/bordeaux). **Avec n8n, l'outil qui relie vos logiciels, un mail arrive, un dossier se crée et la relance part à la bonne date, sans ressaisie.** Nous construisons à distance, et nous venons quand votre dossier le demande.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ["Comment se passe l'audit", '/audit-ia-pme']],
      prixTel: "Audit gratuit, en visio. Un premier système : dès 2 000 € HT.",
      qui: "**Appel direct avec Simon, sans commercial.** 45 minutes en visio. Vous saurez, par écrit, quelle tâche automatiser d'abord, et s'il faut venir.",
      reperes: [['Installés à', 'Bordeaux, à moins de 2 h 30 par le train le plus rapide', '#distance'], ['Une journée chez vous', 'En plus, au prix du devis', '#distance'], ['Vos plans', 'Rien sans accord écrit', '#plan'], ["Premier système", "Dès 2 000 € HT", '#prix']],
      sommaire: [['Prix', '#prix'], ['Projets en Occitanie', '#projets'], ['Vos plans', '#plan'], ['n8n ou Make', '#consultation']] },

    { id: 'reponse', fond: 'papier', 
      h2: 'Une agence IA pour Toulouse, installée à Bordeaux',
      reponse: "Waimia est une [agence IA pour TPE et PME](/), installée à Bordeaux. Pour une entreprise de Toulouse, Simon Beros, ingénieur en systèmes IA, relie les logiciels entre eux avec n8n ou Make, construit des agents d'intelligence artificielle et des applications, et forme les équipes. Le travail se fait à distance, sans bureau ni équipe sur place.",
      suite: "Une [automatisation n8n](/services/automatisation-n8n) s'installe à distance, même sur vos serveurs." },

    { id: 'distance', fond: 'clair', 
      h2: "Ce qui se fait à distance, ce qui se fait chez vous",
      intro: 'De Bordeaux, le train le plus rapide met moins de 2 h 30 ([SNCF Connect](https://www.sncf-connect.com/train/horaires/bordeaux/toulouse), 24 décembre 2026). Nous le prenons pour observer un dossier ou réunir deux services : cette journée est facturée en plus, au prix écrit sur le devis. Le reste se passe de billet.',
      geste: {
        invitation: 'Choisissez un moment du projet',
        defaut: 'Six moments. Deux nous amènent chez vous, un troisième si vous le voulez.',
        voies: ['À distance', 'Chez vous'],
        choix: [
          { nom: "L'audit", ou: 'En visio', pourquoi: 'Vous racontez un dossier et montrez vos outils.' },
          { nom: 'Suivre un dossier', ou: 'Chez vous, une journée', pourquoi: 'Il passe de main en main, et un écran partagé ne le montre pas.' },
          { nom: 'Réunir deux services', ou: 'Chez vous, un atelier', pourquoi: "Achats et qualité, ventes et planning : un désaccord se règle autour d'une table." },
          { nom: 'Construire et tester', ou: 'À distance', pourquoi: 'Dans vos outils, avec les accès que vous donnez. Un dossier inventé suffit aux essais.' },
          { nom: 'Former votre équipe', ou: 'Chez vous ou à distance', pourquoi: "Sur vos propres tâches, avec ceux qui s'en serviront." },
          { nom: 'Surveiller', ou: 'À distance', pourquoi: "Quand une automatisation s'arrête, une alerte part." }] },
      franchise: "Il vous faut quelqu'un dans vos locaux chaque jour ? Prenez un prestataire toulousain. Notre guide pour [choisir une agence IA](/ressources/guides/choisir-agence-ia-pme) sert aussi à cela." },

    { id: 'prix', fond: 'clair', 
      h2: 'Un premier système dès 2 000 € HT, la journée à Toulouse en plus',
      lignes: PRIX.lignes, note: PRIX.note },

    { id: 'projets', fond: 'pâle', 
      h2: 'En Occitanie, trois projets à ouvrir, du Gers à Montpellier',
      texte: "Aucun n'est à Toulouse, aucun chez un sous-traitant industriel. Vous voulez l'avis d'un client ? Demandez-le à Simon : il lui pose la question, puis vous met en relation.",
      raison: RAISON,
      cartes: [
        { titre: 'Desangles Peinture, artisan dans le Gers', p: 'Le plus proche de Toulouse, fait entièrement à distance. En 10 semaines, de la page 6 à la page 1 de Google sur de nombreux mots-clés locaux (relevé en 2026).', lien: '[Desangles Peinture](/cas-clients/desangles-peinture)' },
        PROJETS.carnets, PROJETS.browx],
      passage: "Un cas toulousain à lire, qui n'est pas le nôtre. À Saint-Martin-du-Touch, Dedienne Aerospace fait vérifier ses devis et conditions clients par une IA reliée à son logiciel de gestion. Gain annoncé : 1,75 jour par semaine, pour 50 000 à 100 000 € ([Bpifrance](https://conseil.bpifrance.fr/accelerez-ia/cas-usage/Dedienne-Aerospace), juin 2026). Une PME commence plus petit, par une question : à qui est le plan ?" },

    { id: 'plan', fond: 'sombre', 
      h2: 'Pouvez-vous montrer le plan d’un client à une IA ?',
      texte: [
        "Votre client, un donneur d'ordre de l'aéronautique, vous envoie un plan et attend un prix. Il serait tentant de le confier à une IA pour relever les cotes."],
      clause: { avant: "Dans ses conditions d'achat, un groupe aéronautique installé à Toulouse écrit que le fournisseur", citation: "« s'interdit de communiquer à quiconque, sans accord écrit préalable, tout dossier ou document »", apres: "propriété du groupe.", de: "Conditions générales d'achat, article 13.1, mars 2022. Ce groupe n'est pas notre client.", chezVous: "Avant de montrer un plan, ouvrez les conditions d'achat de votre client et cherchez le verbe « communiquer »." },
      suite: ["« À quiconque » : nous en faisons partie. L'éditeur du modèle d'IA aussi, comme tout service en ligne où passerait la pièce.", "Vous n'êtes pas dans l'aéronautique ? Votre métier a sans doute son plan à lui : un contrat, une fiche de paie, un dossier de patient. Notre premier chantier n'ouvre aucun de ces papiers."],
      metiers: METIERS,
      appel: 'Parlons de tout ce qui entoure le plan.',
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: '45 minutes en visio et un avis écrit, sans ouvrir une pièce de votre client.' },

    { id: 'consultation', fond: 'papier', 
      h2: 'Une consultation de prix avec n8n ou Make, étape par étape',
      intro: 'Exemple de déroulé. Une seule étape sur cinq ouvre le plan ; les quatre autres commencent sans lui.',
      table: { legende: "Ce que fait l'outil, ce que devient le plan, ce qui reste à vous", tetes: ['Étape', "L'outil", 'Le plan', 'Vous'], lignes: [
        ['Le mail arrive', 'Crée le dossier, accuse réception, rappelle la date limite', 'Reste dans votre messagerie', 'Vous notez cette date, une fois'],
        ['Quantités et délais', "Un modèle d'IA les relève sur les pièces jointes", "Ouvert, avec l'accord écrit", "Vous vérifiez. Sans l'accord, vous les relevez"],
        ['Les fournisseurs', "Relance ceux qui n'ont pas répondu", 'Fermé', 'Vous écrivez la demande de prix'],
        ["L'offre", 'Prépare un brouillon, sur votre trame', 'Fermé', 'Vous fixez le prix, vous envoyez'],
        ['Le dossier de conformité', 'Liste les pièces attendues, réclame celles qui manquent', 'Fermé', 'Vous validez le dossier'],
      ],
      note: "Pour l'offre, l'outil s'arrête au brouillon : un prix engage votre société." },
      encadres: [
        { h3: 'n8n ou Make ?', p: "Make est un service en ligne : une [automatisation Make](/services/automatisation-make) suffit aux cas simples, tant qu'aucune pièce confidentielle n'y passe. Si un client interdit ces services, n8n s'installe sur vos serveurs." },
        { h3: "Et l'étape d'IA ?", p: "Installer n8n chez vous ne la couvre pas : quand un [agent IA](/services/agents-ia) lit une pièce, son contenu part chez l'éditeur du modèle. Il faut l'accord écrit, ou un [modèle installé sur vos machines](/services/agents-ia-open-source)." },
        { h3: "Votre problème n'est pas un mail ?", p: "Un suivi qui déborde d'un tableur devient une [application métier](/services/applications-internes). Une réponse que personne ne retrouve demande une [base de connaissance](/services/base-de-connaissance-ia)." }] },

    { id: 'questions', fond: 'papier', 
      h2: "Distance, n8n, Make, formation : ce qu'il reste à savoir",
      questions: [
        { q: 'Travailler à distance avec un prestataire IA, est-ce que ça marche ?', r: ["Oui, à une condition : quelqu'un chez vous porte le projet et connaît la tâche. Sans cette personne, un prestataire installé en bas de votre rue ne ferait pas mieux."] },
        { q: "Pourquoi vous plutôt qu'une agence IA toulousaine ?", r: ["Parce que la personne qui mène l'audit construit aussi l'outil, et que vous jugez une première tâche, mesurée, avant d'engager la suite : c'est [notre méthode](/agence/methode). Si Simon est absent, un partenaire prend le relais."] },
        { q: 'Un sous-traitant aéronautique peut-il automatiser ses tâches administratives ?', r: ["Oui : consultations de prix, dossiers de conformité, relances de fournisseurs. Notre page [industrie et logistique](/secteurs/industrie-logistique) donne cinq tâches d'atelier, avec la consigne à coller. Vous vendez de l'ingénierie ou de l'informatique ? Voyez [l'IA pour les ESN](/secteurs/esn)."] },
        { q: 'Installez-vous n8n sur nos serveurs ?', r: ["Oui, avec les sauvegardes et la procédure de mise à jour. Sinon, nous vous réservons un serveur et nous le gérons. Pour modifier vos automatisations vous-mêmes, prenez un compte n8n à votre nom : la [formation n8n](/formations/n8n) sert à cela."] },
        { q: 'Existe-t-il une agence spécialisée en automatisation Make à Toulouse ?', r: ["Oui, à distance depuis Bordeaux. Nous construisons les scénarios Make avec vos connexions, et nous vous les remettons documentés. Vous avez déjà un compte ? Nous travaillons dessus. L'abonnement Make est à votre charge, au coût réel, sans marge."] },
        { q: 'Proposez-vous une formation IA à Toulouse ?', r: ["Oui, pour votre équipe seule, à distance ou dans vos locaux, la journée sur place en plus : 10 heures, huit personnes au plus, 2 000 € HT la session. Nos [formations IA](/formations) passent par Akigora, organisme certifié Qualiopi."] }] },

    { id: 'cloture', fond: 'sombre', 
      h2: 'Commençons par 45 minutes en visio.',
      texte: ["Racontez-nous le trajet d'une consultation de prix, du mail à l'offre. Ou montrez-nous la tâche que vous refaites chaque semaine. Vous hésitez entre plusieurs ? Voyez [laquelle automatiser en premier](/ressources/guides/taches-a-automatiser-pme)."],
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ["Comment se passe l'audit", '/audit-ia-pme']],
      mention: 'Audit gratuit de 45 minutes en visio. Vous recevez sous trois jours ouvrés une cartographie écrite, avec un ou deux chantiers classés.',
      qui: 'Appel direct avec Simon, sans commercial.',
      maj: 'Page mise à jour le 24 décembre 2026 par [Simon Beros](/equipe/simon-beros).' },
  ],
};

export const COMMUN = {
  prix: { h2: 'Un premier système dès 2 000 € HT, la journée {v} en plus', h2Siege: 'Un premier système dès 2 000 € HT, déplacement compris', ...PRIX },
  venir: 'Une journée {v} est facturée en plus, au prix écrit sur le devis.',
  venirSiege: 'À Bordeaux et dans la métropole, le déplacement est compris.',
  prestations: PRESTATIONS,
  chezNous: ['Déplacement', 'Compris', "À Bordeaux, nous venons chez vous sans supplément. L'audit, lui, se passe en visio."],
  cadrage: ['Cadrage, si vous le voulez', '999 € HT', '10 heures pour décrire le système avant de le construire. Déduites du projet signé sous 30 jours.'],
  projets: {
    texte: "Vous voulez l'avis d'un client ? Demandez-le à Simon : il lui pose la question, puis vous met en relation.",
    raison: RAISON,
    cartes: PROJETS,
    partout: { h2: 'Trois projets à ouvrir, dont un fait entièrement à distance', ordre: ['desangles', 'carnets', 'browx'] },
    dijon: { h2: 'Trois projets à ouvrir, dont une boutique en ligne', ordre: ['balzeo', 'createca', 'desangles'] },
    lille: { h2: 'Trois projets à ouvrir, dont deux boutiques en ligne', ordre: ['balzeo', 'browx', 'desangles'] },
    lyon: { h2: 'Trois projets à ouvrir, dont deux avec un agent IA', ordre: ['carnets', 'amploi', 'desangles'] },
    nantes: { h2: 'Trois projets à ouvrir, dont un dans l\'industrie', ordre: ['airess', 'carnets', 'desangles'] },
    paris: { h2: 'Trois projets à ouvrir, dont un fait entièrement à distance', ordre: ['amploi', 'createca', 'desangles'] },
    toulouse: { h2: 'En Occitanie, trois projets à ouvrir, du Gers à Montpellier', ordre: ['desangles', 'carnets', 'browx'] },
    marseille: { h2: 'Trois projets à ouvrir, dont un en trois langues', ordre: ['izakaya', 'airess', 'desangles'] },
    strasbourg: { h2: 'Trois projets à ouvrir, dont un en trois langues', ordre: ['carnets', 'izakaya', 'desangles'] },
    montpellier: { h2: 'Trois projets à ouvrir, dont deux à Montpellier', ordre: ['carnets', 'browx', 'desangles'], ici: 1 },
    bordeaux: { h2: 'Trois de nos projets, dont un à Bordeaux', ordre: ['createca', 'desangles', 'carnets'], ici: 1 } },
  metiers: metiersDe,
};
