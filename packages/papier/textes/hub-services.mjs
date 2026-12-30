// hub-services.mjs : la page /services. Elle montre tous les services que le site sert, et aucun autre : une ligne écrite plus bas dont la page
// a disparu n'est pas montrée ; un service publié sans ligne prend la sienne dans son contenu (voir `rayons`). Les prix viennent de src/data/pricing.ts.
import LISTE from '../donnees/catalogue.mjs';
import { duSite, euros } from '../donnees/code.mjs';
const { AUDIT_DURATION_MIN: MIN, PILOT_FLOOR_EUR, SCOPING_SPRINT_EUR, SCOPING_SPRINT_HOURS, HOSTING_INCLUDED_EUR, TRAINING_FORMATS: [SESSION], CLAUDE_TEAM_SETUP: EQUIPE, WEB_PRICING_EUR: WEB } = await duSite();

const des = (n, ...suite) => [`Dès ${euros(n)} HT`, suite.join(', ')];
const DEVIS = des(PILOT_FLOOR_EUR, 'une fois', 'sur devis'), CADRAGE = [`${euros(SCOPING_SPRINT_EUR)} HT`, `une fois, pour ${SCOPING_SPRINT_HOURS} heures`], FORMATION = des(SESSION.price, 'une fois', 'la session'), GRATUIT = ['Gratuit', `${MIN} minutes en visio`];
const SITE = des(WEB.site.vitrine, 'une fois', 'à prix fixe'), BOUTIQUE = des(WEB.site.boutique, 'une fois', 'à prix fixe'), MVP = [`${euros(WEB.app.mvp)} HT`, 'une fois, à prix fixe'], MOBILE = des(WEB.app.mobile, 'une fois', 'sur devis'), PAGE = [`${euros(WEB.extra.page)} HT`, 'une fois, par page'];
const ENTRETIEN = des(WEB.maintenance.essentielle, 'par mois', 'sans engagement'), VISIBILITE = des(WEB.pack.visibilite, 'par mois', '3 mois minimum'), PROSPECTION = des(WEB.option.prospection, 'par mois', '3 mois minimum'), ANNONCES = des(WEB.ads.leger, 'par mois', 'budget des annonces en plus');
const INSTALLATION = [`${euros(EQUIPE.price)} HT`, `une fois, jusqu'à ${EQUIPE.people} personnes`]; // même prix que le cadrage, autre travail : chaque ligne dit ce qu'elle livre
const REFERENCEMENT = des(WEB.seo.leger, 'par mois', '3 mois minimum'); // SEO et GEO Léger ; le pack Visibilité retravaille aussi le site
const DEUX_VOIES = des(PILOT_FLOOR_EUR, 'une fois', 'sur devis ou à prix fixe'); // garder le site avec un agent : sur devis ; le quitter : à prix fixe

const PROBLEMES = [
  { id: 'ressaisie', t: "On ressaisit d'un outil à l'autre",
    premier: { nom: "Agence d'automatisation IA", slug: 'systemes-operationnels-ia', gain: 'Saisie une fois, la donnée circule seule.', prix: DEVIS }, services: [
    { slug: 'agent-traitement-documents', dit: "Quelqu'un tape des factures toute la matinée.", nom: 'Automatisation des documents', gain: 'Un agent les lit, les douteux sont relus.', prix: DEVIS },
    { slug: 'donnees-reporting', dit: 'Le rapport du lundi se refait à la main.', nom: 'Reporting pour PME', gain: 'Un tableau de bord à jour.', prix: DEVIS },
    { slug: 'automatisation-n8n', dit: 'Notre choix est fait, ce sera n8n.', nom: 'Automatisation n8n', sert: 'relie vos logiciels entre eux', gain: 'Vos workflows installés et surveillés.', prix: DEVIS },
    { slug: 'automatisation-make', dit: 'Nos scénarios Make plantent sans prévenir.', nom: 'Automatisation Make', sert: 'relie vos logiciels, en ligne', gain: 'Des scénarios courts et documentés.', prix: DEVIS }] },
  { id: 'tableur', t: 'Le tableur ne suffit plus',
    premier: { nom: 'Logiciel métier sur mesure', slug: 'applications-internes', gain: "Un écran conçu avec ceux qui s'en servent.", prix: DEVIS }, services: [
    { slug: 'erp-crm-sur-mesure', dit: 'Aucun ERP ne suit notre façon de travailler.', nom: 'CRM et ERP sur mesure', sert: 'ventes, stocks, compta et clients', gain: 'Réunis, module par module.', prix: DEVIS },
    { slug: 'agence-no-code', dit: 'Un outil simple suffirait, sans développeur.', nom: 'Agence no-code', sert: 'Claude, Make, Airtable ou Notion', gain: "L'outil qui suffit, monté sur vos données.", prix: DEVIS },
    { slug: 'mvp-saas', dit: "J'ai une idée de logiciel, ou déjà un prototype Lovable.", nom: 'MVP SaaS', sert: 'première version vendue par abonnement', gain: 'Comptes et paiement compris.', prix: MVP },
    { slug: 'application-mobile', dit: 'Sur le terrain, on remplit encore des bons papier.', nom: 'Application mobile', sert: 'sur iPhone et Android', gain: "Le bon arrive au bureau avant l'équipe.", prix: MOBILE }] },
  { id: 'reponses', t: 'On répond trop tard',
    premier: { nom: 'Agents IA', slug: 'agents-ia', gain: "L'agent lit et prépare, une personne valide.", prix: DEVIS }, services: [
    { slug: 'agent-support-client', dit: 'Le SAV répète la même réponse toute la journée.', nom: 'Chatbot de service client', gain: 'Il répond depuis vos documents. En test chez Brow.X.', prix: DEVIS },
    { slug: 'agent-vocal-ia', dit: 'Le téléphone sonne quand je suis en rendez-vous.', nom: 'Agent vocal IA', gain: 'Il décroche, répond et transmet le reste.', prix: DEVIS },
    { slug: 'base-de-connaissance-ia', dit: 'La procédure existe, mais où ?', nom: 'Base de connaissance IA', gain: 'Une réponse, avec le document qui la prouve.', prix: DEVIS },
    { slug: 'agents-ia-open-source', dit: 'Nos données ne sortent pas de chez nous.', nom: 'Agents IA open source', gain: 'Un agent et son modèle, sur votre machine.', prix: DEVIS },
    { slug: 'integration-hermes-agent', dit: 'Hermes Agent nous tente, ses droits nous inquiètent.', nom: 'Hermes Agent', sert: 'un agent IA à installer', gain: 'Sa machine à lui, des droits réduits.', prix: DEVIS },
    { slug: 'integration-openclaw', dit: 'Je voudrais un agent dans notre messagerie.', nom: 'OpenClaw', sert: 'un assistant dans vos messageries', gain: 'Installé à part, isolé, avec un journal.', prix: DEVIS }] },
  { id: 'prospects', t: 'On laisse filer des prospects',
    premier: { nom: 'Agence de prospection B2B', slug: 'prospection-automatisee', gain: "Jusqu'à 400 contacts trouvés par mois, quatre séquences d'e-mails.", prix: PROSPECTION }, services: [
    { slug: 'sequences-de-suivi', dit: 'Les devis partent, personne ne relance.', nom: 'Relance automatique des devis', gain: 'Un message à date fixe, arrêté dès la réponse.', prix: DEVIS },
    { slug: 'crm-scoring-routing', dit: 'Notre CRM est vide, faute de temps.', nom: 'Intégration CRM', sert: 'le suivi de vos clients', gain: 'La fiche se crée seule. Livré chez Amploi.', prix: DEVIS },
    { slug: 'agent-qualification-leads', dit: 'Il faut tout lire pour trouver la bonne demande.', nom: "Qualification de leads par l'IA", sert: 'trier les demandes qui arrivent', gain: 'Chaque demande notée en une phrase.', prix: DEVIS },
    { slug: 'prospection-linkedin', dit: 'LinkedIn nous mange la matinée.', nom: 'Prospection LinkedIn', gain: 'Les messages sont prêts, vous les envoyez.', prix: PROSPECTION }] },
  { id: 'site', t: 'Notre site ne rapporte rien',
    premier: { nom: 'Création de site internet', slug: 'site-web-ia', gain: 'Vitrine, boutique ou site complet, à prix fixe.', prix: SITE }, services: [
    { slug: 'wordpress', dit: "Mettre à jour notre WordPress nous fait peur.", nom: 'WordPress', sert: 'le garder et lui parler, ou le quitter', gain: "S'il part, vos contenus et vos adresses suivent.", prix: DEUX_VOIES },
    { slug: 'shopify', dit: 'Chaque commande de la boutique finit dans un tableur.', nom: 'Shopify', sert: "l'outil pour vendre en ligne", gain: 'Boutique créée ou migrée, reliée au stock.', prix: BOUTIQUE },
    { slug: 'webflow', dit: "Notre site Webflow, personne n'ose y toucher.", nom: 'Webflow, Framer ou Wix', sert: 'lui parler, ou passer à notre système', gain: "Un agent IA à la place de l'écran d'administration.", prix: DEUX_VOIES },
    { slug: 'sur-mesure-headless', dit: "On voudrait un site que l'équipe modifie sans apprendre un logiciel.", nom: 'Développement web sur mesure', gain: 'Un site Astro, modifié en parlant. Livré chez Createca.', prix: SITE },
    { slug: 'site-internet-artisan', dit: "On tape mon métier et ma commune : je n'y suis pas.", nom: "Site internet d'artisan", gain: 'Vos chantiers en photos, un numéro à toucher.', prix: SITE },
    { slug: 'site-internet-avocat', dit: "Que puis-je écrire sans froisser l'Ordre ?", nom: "Site internet d'avocat", gain: 'Cinq pages, dans les règles de la profession.', prix: SITE },
    { slug: 'site-internet-expert-comptable', dit: 'Un créateur compare trois cabinets, puis en appelle un.', nom: "Site internet d'expert-comptable", gain: 'Vos prix, vos logiciels, votre délai de réponse.', prix: SITE },
    { slug: 'site-internet-restaurant', dit: "Notre carte en ligne date de l'été dernier.", nom: 'Site internet de restaurant', gain: 'La carte, les horaires, une table demandée en direct.', prix: SITE },
    { slug: 'landing-pages-tunnels', dit: 'Nous lançons une offre, il lui faut sa page.', nom: 'Création de landing page', gain: 'Une offre, une page, un formulaire.', prix: PAGE },
    { slug: 'maintenance-growth', dit: "Si le site tombe, qui s'en occupe ?", nom: 'Maintenance de site web', gain: `Mises à jour, sauvegardes et ${euros(HOSTING_INCLUDED_EUR.vercel + HOSTING_INCLUDED_EUR.base)} d'hébergement compris.`, prix: ENTRETIEN }],
    repere: "Repère : le site d'Amploi, formulaires et CRM compris, livré en six semaines." },
  { id: 'visibilite', t: 'On ne nous trouve pas',
    premier: { nom: 'Agence SEO pour PME', slug: 'seo-geo-contenu', sert: 'vos pages trouvées sur Google', gain: `${WEB.seo.articles} articles par mois, ou ${WEB.seo.articlesVisibilite} et le site retravaillé.`, prix: REFERENCEMENT }, services: [
    { slug: 'seo-local', dit: 'Dans notre ville, les autres sortent avant nous.', nom: 'SEO local', gain: 'Vos pages de villes, suivies. Livré chez Desangles Peinture.', prix: VISIBILITE },
    { slug: 'referencement-ia', dit: 'ChatGPT cite nos concurrents.', nom: 'Référencement IA', gain: 'Vos citations relevées, des articles faits pour être cités.', prix: REFERENCEMENT },
    { slug: 'redaction-seo-contenu', dit: 'Notre blog est arrêté depuis deux ans.', nom: 'Rédaction SEO', gain: 'Des articles relus, signés et datés.', prix: REFERENCEMENT },
    { slug: 'audit-seo-technique', dit: 'Nos pages existent, Google les ignore.', nom: 'Audit SEO technique', gain: 'Un rapport lisible, des correctifs classés.', prix: VISIBILITE },
    { slug: 'publicite-en-ligne', dit: 'Il nous faut des demandes dès maintenant.', nom: 'Google Ads et Meta Ads', sert: 'annonces sur Google, Instagram ou ChatGPT', gain: 'Léger, Essentiel, Croissance : un, deux ou quatre canaux.', prix: ANNONCES },
    { slug: 'ia-marketing', dit: "Le marketing, c'est moi, le dimanche soir.", nom: 'Agence IA marketing', gain: 'Des agents préparent, vous validez.', prix: DEVIS }] },
  { id: 'commencer', t: 'On ne sait pas par où commencer',
    premier: { nom: 'Audit IA gratuit', lien: '/audit-ia-pme', gain: 'Vos tâches classées, par écrit.', prix: GRATUIT }, services: [
    { slug: 'consultant-ia-claude', dit: "L'IA, d'accord, mais pour quoi faire chez nous ?", nom: 'Consultant IA indépendant', gain: 'Avant un projet : un premier essai, la suite chiffrée.', prix: CADRAGE },
    { slug: 'integration-claude', dit: 'Chacun utilise Claude sur son compte personnel.', nom: 'Intégration de Claude', sert: "l'assistant IA de l'éditeur Anthropic", gain: "Une offre d'équipe, vos outils connectés, un référent formé.", prix: DEVIS },
    { slug: 'licences-claude-team-enterprise', dit: "Nous voulons Claude pour l'équipe, bien réglé.", nom: 'Installation de Claude Team', sert: "l'abonnement d'équipe à Claude", gain: 'Sièges, sécurité, règles écrites, trois skills.', prix: INSTALLATION },
    { slug: 'integration-chatgpt-openai', dit: "Toute l'équipe est déjà sur ChatGPT.", nom: 'ChatGPT en entreprise', sert: "l'assistant IA de l'éditeur OpenAI", gain: 'Des consignes communes, vos outils reliés.', prix: DEVIS },
    { slug: 'integration-mistral-ai', dit: 'Je préfère un modèle européen.', nom: 'Intégration Mistral AI', sert: "l'éditeur européen de modèles d'IA", gain: 'Contrat lu, modèle essayé sur vos documents.', prix: DEVIS }],
    plus: { dit: "Je veux que l'équipe sache s'en servir.", lien: ['Formations IA', '/formations'], gain: `${SESSION.hours} heures, huit personnes au plus.`, prix: FORMATION } }];

const servis = new Map(LISTE.filter((p) => p.genre === 'services' && !p.noindex).map((p) => [p.url.slice('/services/'.length), p]));
const ecrits = PROBLEMES.flatMap((g) => [g.premier, ...g.services].filter((x) => x.slug).map((x) => [x.slug, g.id]));
// Un service sans ligne rejoint ceux de son thème, là où ils sont le plus nombreux.
const rayon = (theme) => { const n = {}; for (const [slug, id] of ecrits) if (servis.get(slug)?.theme === theme) n[id] = (n[id] || 0) + 1; return Object.entries(n).sort((a, b) => b[1] - a[1])[0]?.[0] || 'commencer'; };
// Son titre, sans ce qui suit les deux points ; la première phrase de sa description ; son prix de départ, s'il en a un. Le cadrage ne paie que le cadrage : le système, lui, est sur devis.
const majuscule = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const repli = (slug, { titre, meta, prix }) => {
  const [nom] = titre.replace(/\s·\sWaimia$/, '').split(/\s?:\s/), [phrase] = meta.split(/(?<=[.!?])\s/), gain = phrase.toLowerCase().startsWith(`${nom.toLowerCase()} :`) ? phrase.slice(nom.length + 2) : phrase;
  return { slug, nom, gain: majuscule(gain.trim()), prix: !prix ? ['Sur devis', 'après un audit gratuit'] : prix.des === SCOPING_SPRINT_EUR ? DEVIS : des(prix.des, prix.mois ? 'par mois' : 'prix de départ') };
};
const neufs = [...servis].filter(([slug]) => !ecrits.some(([x]) => x === slug)).map(([slug, p]) => [rayon(p.theme), repli(slug, p)]);
const rayons = PROBLEMES.map(({ premier, services, plus, ...g }) => {
  const [{ dit, ...tete }, ...suite] = [premier, ...services, ...neufs.filter(([id]) => id === g.id).map(([, x]) => x)].filter((x) => !x.slug || servis.has(x.slug)), n = suite.length;
  return { ...g, compte: plus ? `Voir les ${n} services et les formations` : n > 1 ? `Voir les ${n} autres services` : "Voir l'autre service", premier: tete, services: suite, ...(plus ? { plus } : {}) };
});
const TOTAL = `${rayons.flatMap((g) => [g.premier, ...g.services]).filter((x) => x.slug).length} services`;

export default {
  page: { modele: 'hub-services', route: '/services', requete: 'prestataire ia', title: 'Prestataire IA pour PME : services, automatisation, agents',
    description: `Tous les services Waimia pour TPE et PME : automatisation, agents IA, applications métier, conseil, formation. Tarifs affichés, audit gratuit ${MIN} min.` },

  sections: [
    { id: 'heros', fond: 'rue', 
      h1: 'Prestataire IA pour PME : automatiser, développer, conseiller.',
      reponse: `Waimia est un prestataire d'intelligence artificielle pour TPE et PME, à Bordeaux et à distance partout en France. Une commande saisie une seule fois, un devis relancé à temps : nous construisons ce qui vous manque. Un premier système : dès **${euros(PILOT_FLOOR_EUR)} HT**, sur devis.`,
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ["Comment se passe l'audit", '/audit-ia-pme']],
      qui: `**Appel direct avec Simon, sans commercial.** ${MIN} minutes en visio, aucun document à envoyer. Vos tâches reviennent classées, par écrit.`,
      invitation: "Qu'est-ce qui coince chez vous ?",
      pannes: [
        { t: '', l: [["On ressaisit d'un outil à l'autre", '#ressaisie'], ['Le tableur ne suffit plus', '#tableur'], ['On répond trop tard', '#reponses'], ['On laisse filer des prospects', '#prospects'], ['Notre site ne rapporte rien', '#site'], ['On ne nous trouve pas', '#visibilite'], ['On ne sait pas par où commencer', '#commencer']] }],
      sinon: `Votre phrase n'y est pas ? Dites-la à Simon : ${MIN} minutes en visio, un compte rendu écrit.` },

    { id: 'liste', ancres: ['ressaisie', 'tableur', 'reponses', 'prospects', 'site', 'visibilite', 'commencer'], fond: 'papier', 
      h2: 'Votre problème, le service à ouvrir, son prix',
      intro: `${TOTAL}, rangés par ce qui coince.`,
      invitation: "Ouvrez une ligne : le plafond se lève, les autres services s'affichent.",
      tetes: ['Vous dites', "À ouvrir d'abord", 'Prix de départ'],
      tous: ['Tout ouvrir', TOTAL, 'Tout refermer'],
      problemes: rayons,
      note: "Le délai est écrit dans votre devis. [Tous les tarifs](/tarifs)" },

    { id: 'trajet', fond: 'rue', 
      h2: "Une demande traverse l'entreprise, et personne ne la recopie",
      intro: "Exemple inventé : un fabricant de pergolas, cinq services reliés.",
      arrets: [
        { quand: 'Dimanche, 21 h', t: 'Une cliente cherche « pergola Libourne » et ouvre votre page.', par: 'SEO local' },
        { quand: 'Dix minutes plus tard', t: 'Elle remplit le formulaire. Sa fiche se crée dans le CRM.', par: 'Intégration CRM' },
        { quand: 'Dans la nuit', t: 'Un agent lit son message et prépare la réponse.', par: 'Agent IA' },
        { quand: 'Lundi, 8 h 30', t: 'Vous corrigez une phrase, puis vous envoyez.', par: 'Vous' },
        { quand: 'Mercredi', t: "Elle signe. Le devis devient une commande, sans ressaisie.", par: 'Automatisation' },
        { quand: 'Fin du mois', t: "Le rapport sait d'où elle est venue.", par: 'Reporting' }],
      fin: `Commencez par l'étape qui vous coûte le plus. L'audit la cherche avec vous : ${MIN} minutes en visio, un compte rendu écrit.` },

    { id: 'metier', fond: 'papier', 
      h2: 'À quoi sert un prestataire IA pour PME ?',
      intro: "Un prestataire IA relie vos logiciels, construit les automatisations, les agents et les applications qui manquent, puis forme ceux qui s'en servent. Il part d'une tâche précise, dans les outils que vous avez déjà.",
      familles: [
        { h3: 'Entre vos outils', p: "Une commande saisie deux fois ? n8n ou Make, qui relient les logiciels, font la copie. Nous développons aussi l'application métier qui manque." },
        { h3: 'Entre vous et vos clients', p: "Un message du soir lu le lendemain. Des agents IA, sur Claude ou OpenAI, lisent et préparent. Ce qui engage l'entreprise attend votre accord." },
        { h3: 'Avant le premier contact', p: 'Le client cherche sans connaître votre nom. Nous créons le site, son référencement et la publicité qui y mène.' }],
      reste: { h3: 'Les comptes et le code', p: "Deux comptes font tourner un système : l'hébergeur et le modèle d'IA. Par défaut, ce sont les nôtres, et le forfait s'en occupe. Sur demande, nous les ouvrons à votre nom, au même prix, et nous en restons responsables. Dans les deux cas, vous reprenez le code et les accès quand vous le demandez." },
      donnees: { h3: 'Vos données', p: "Seul le strict nécessaire circule. Des serveurs en Europe sont possibles : demandez-les dès le devis. [Conformité AI Act et RGPD](/conformite-ia)" },
      limite: { h3: 'Quand nous disons non', p: "Avant de coder, nous vérifions qu'un outil existant ne fait pas déjà le travail." },
      suite: '[Choisir une agence IA : 8 agences, 10 questions](/ressources/guides/choisir-agence-ia-pme)' },

    { id: 'preuve', fond: 'papier', 
      h2: "Aux Carnets de Montpellier, nous avons livré le site, l'abonnement et l'agent IA",
      cas: [
        { nom: 'Les Carnets de Montpellier, média local', p: "Les inscriptions se gèrent sans saisie. Un agent IA cherche dans les documents de l'historien et prépare ses textes : plus de 6 heures gagnées par semaine (notre estimation, décembre 2026).", lien: ['Le cas des Carnets de Montpellier', '/cas-clients/les-carnets-de-montpellier'] },
        { nom: 'Amploi, RH et santé au travail', p: 'Le formulaire du site remplit HubSpot, sans ressaisie.', lien: ['Le cas client Amploi', '/cas-clients/amploi'] }],
      suite: '[Toutes les réalisations, livrées ou en cours](/cas-clients)' },

    { id: 'audit', fond: 'nuit', 
      h2: 'Un audit gratuit dira par où commencer',
      texte: ["Racontez ce qui coince, avec vos mots. Si rien ne vaut le coup aujourd'hui, nous vous le disons."],
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: `${MIN} minutes en visio. Vous saurez, par écrit, quel service ouvrir en premier.`,
      portes: [
        { metier: 'auto', type: "Cas d'usage", titre: "Cas d'usage IA en TPE et PME", raison: "Partir d'une tâche de votre semaine.", href: '/cas-usages' },
        { metier: 'conseil', type: 'Diagnostic', titre: 'Diagnostic IA gratuit en dix questions', raison: 'Vous situer seul, avant de nous parler.', href: '/ressources/diagnostics/maturite-ia' },
        { metier: 'conseil', type: 'Tarifs', titre: 'Tarif agence IA', raison: 'Une facture entière, ligne par ligne.', href: '/tarifs' }],
      maj: 'Page mise à jour le 25 décembre 2026 par [Simon Beros](/equipe/simon-beros), ingénieur en systèmes IA.' },
  ],
};
