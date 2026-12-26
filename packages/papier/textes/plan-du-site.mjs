import cat from '../donnees/catalogue.mjs';
import hub from './hub-services.mjs';
import { typo } from '../kit-v15/textes.mjs';
import { sujetDe } from '../gen/scenes/bibliotheque.mjs';

// Le plan lie toutes les pages du sitemap, et elles seules (scripts/check-sitemap.mjs, règle 10). Les contenus y entrent seuls ; une page unique s'ajoute ici, dans `pages`.

const net = (s) => s.replace(/[\u00a0\u202f\s]+/g, ' ').replace(/ ([.,])/g, '$1').replace(/(['’]) /g, '$1').trim().replace(/\.$/, '');
const servies = cat.filter((c) => !c.noindex);
const titre = (c) => net(c.titre).replace(/ [·|] Waimia$/, '');
const genre = (...g) => servies.filter((c) => g.includes(c.genre));
// ce que le siège vend sur place (bordeaux/agence-web) n'est pas une ville de plus
const surPlace = (c) => c.slug.includes('/');
const combien = (n, [un, des] = ['une page', 'pages']) => (n === 1 ? un : `${n} ${des}`);
const MOTS = { services: ['un service', 'services'], formations: ['une formation', 'formations'], taches: ['une tâche', 'tâches'], metiers: ['un métier', 'métiers'], clients: ['un projet', 'projets'], internes: ['un projet', 'projets'], villes: ['une ville', 'villes'], guides: ['un guide', 'guides'], comparatifs: ['un comparatif', 'comparatifs'], outils: ['un outil', 'outils'], article: ['un article', 'articles'], actualite: ['une actualité', 'actualités'] };
const parNom = (a, b) => a.nom.localeCompare(b.nom, 'fr', { numeric: true }), parDate = (a, b) => b.date.localeCompare(a.date);
const CLAIRS = { 'integration-openclaw': 'OpenClaw, assistant open source dans votre messagerie', 'integration-hermes-agent': 'Hermes Agent, agent IA open source', lovable: 'Lovable : votre prototype repris et mis en ligne', 'mvp-saas': "MVP SaaS : la première version d'un logiciel à vendre",
  'brow-x-professionnel': 'Brow.X : agent IA pour le SAV (en test)', 'mistral-ai': 'Mistral AI (Vibe, ex-Le Chat) : le guide complet (2026)' };
const lignes = (l, nom = (c) => net(c.h1), tri = parNom) => l.map((c) => ({ nom: CLAIRS[c.slug] || nom(c), date: c.publie || '', url: c.url })).sort(tri).map((x) => [typo(x.nom), x.url]);

const NOMS = Object.fromEntries(hub.sections.flatMap((s) => s.problemes || []).flatMap((p) => [p.premier, ...p.services].filter(Boolean).map((x) => [x.slug, x.nom])));
const RAYONS = [['Automatisation', 'automatisation'], ['Agents IA', 'agents'], ['Claude, ChatGPT et Mistral', 'claude'], ['Applications et données', 'applications'], ['Sites et boutiques', 'web'], ['Référencement et publicité', 'acquisition'], ['Prospection et CRM', 'commercial']];
const AILLEURS = { 'maintenance-growth': 'web', 'agent-traitement-documents': 'automatisation' };
// un service dont le thème n'a pas de rayon se range avec le conseil : aucun ne sort du plan
const rayon = (c) => { const r = AILLEURS[c.slug] || (c.theme === 'donnees' ? 'applications' : c.theme); return RAYONS.some(([, x]) => x === r) ? r : 'conseil'; };
const services = (r) => lignes(genre('services').filter((c) => rayon(c) === r), (c) => NOMS[c.slug] || net(c.h1));
const METIERS = { juridique: 'Avocats et notaires', batiment: 'Bâtiment', conseil: 'Cabinets de conseil', comptabilite: 'Comptabilité', 'e-commerce': 'E-commerce', 'startup-logiciel': 'Éditeurs de logiciel et startups', esn: 'ESN', immobilier: 'Immobilier', 'industrie-logistique': 'Industrie et logistique', formation: 'Organismes de formation', 'liberal-independant': 'Professions libérales et indépendants', 'rh-recrutement': 'RH et recrutement', 'services-b2b': 'Services B2B', therapeutes: 'Thérapeutes' };

const THEMES = { claude: 'Claude et assistants IA', agents: 'Agents IA', conformite: 'Conformité IA et RGPD', automatisation: 'Automatisation', conseil: 'Stratégie IA', acquisition: 'Acquisition et visibilité', applications: 'Applications métier', formation: 'Formation IA', commercial: 'Prospection et CRM', web: 'Site web et développement', donnees: 'Données et pilotage' };
const RANGES = { 'choisir-agence-ia-pme': 'conseil', 'claude-rgpd-pme': 'conformite', 'devis-automatise': 'automatisation', 'exports-erp-assistant-ia': 'automatisation', 'automatisation-factures-fournisseurs-pme': 'automatisation', 'chatgpt-pro-ou-business-petite-equipe': 'claude', 'ia-editeur-saas': 'conseil' };
const complet = (x) => /le guide complet \(\d{4}\)$/.test(x.nom), parGuide = (a, b) => complet(b) - complet(a) || parNom(a, b);
const parTheme = (g, tri) => Object.entries(THEMES).map(([k, h3]) => [h3, genre(g).filter((c) => (RANGES[c.slug] || sujetDe(c)) === k)]).filter(([, l]) => l.length).sort((a, b) => b[1].length - a[1].length)
  .map(([h3, l]) => ({ h3, compte: combien(l.length, MOTS[g]), mots: MOTS[g], auto: lignes(l, titre, tri) }));

const adresses = (o) => (typeof o === 'string' ? (/^\/(?!\/)/.test(o) ? [o] : [...o.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1])) : o && typeof o === 'object' ? Object.values(o).flatMap(adresses) : []);
const RUBRIQUES = [
  { id: 'services', fond: 'papier', 
    h2: 'Services et formations',
    aide: 'Vous avez le problème, pas le nom du service ? [La page des services](/services) part de ce qui coince.',
    groupes: [
      ...RAYONS.map(([h3, r]) => ({ h3, mots: MOTS.services, auto: services(r) })),
      { h3: 'Conseil', pages: [{ nom: 'Audit IA gratuit', slug: '/audit-ia-pme' }, { nom: 'Conformité : AI Act et RGPD', slug: '/conformite-ia' }], auto: services('conseil') },
      { h3: 'Formations', mots: MOTS.formations, lien: ['Toutes les formations', '/formations'], auto: lignes(genre('formations')) },
    ] },

  { id: 'metiers', fond: 'clair', 
    h2: "Cas d'usage et secteurs",
    aide: "Votre métier n'y est pas ? Partez de la tâche.",
    groupes: [
      { h3: 'Par tâche', mots: MOTS.taches, lien: ["Tous les cas d'usage", '/cas-usages'], auto: lignes(genre('cas-usages')) },
      { h3: 'Par métier', mots: MOTS.metiers, lien: ['Tous les métiers', '/secteurs'], auto: lignes(genre('secteurs'), (c) => METIERS[c.slug] || titre(c)) },
    ] },

  { id: 'clients', fond: 'papier', 
    h2: 'Cas clients',
    groupes: [
      { h3: 'Chez nos clients', mots: MOTS.clients, lien: ['Tous les cas clients', '/cas-clients'], auto: lignes(genre('cases').filter((c) => c.slug !== 'waimia-os')) },
      { h3: 'Projets internes', mots: MOTS.internes, aide: 'Construit pour nous, sans client.', auto: lignes(genre('cases').filter((c) => c.slug === 'waimia-os')) },
    ] },

  { id: 'studio', ancres: ['tarifs', 'villes'], fond: 'clair', 
    h2: 'Tarifs, contact et villes',
    groupes: [
      { h3: 'Tarifs', pages: [
        { nom: "Tarifs : le prix d'une automatisation, d'un agent, d'une application", slug: '/tarifs' },
        { nom: "Tarifs : le prix d'un site, du référencement, de la publicité", slug: '/tarifs/marketing-digital' },
      ] },
      { h3: 'Contact et agence', pages: [
        { nom: "Contact : réserver l'audit ou nous écrire", slug: '/contact' },
        { nom: "L'agence", slug: '/agence' },
        { nom: 'Simon Beros, ingénieur en systèmes IA', slug: '/equipe/simon-beros' },
        { nom: 'La méthode', slug: '/agence/methode' },
        { nom: 'Les technologies que nous employons', slug: '/technologies' },
        { nom: 'Le manifeste', slug: '/manifesto' },
        { nom: 'Sources et méthodologie', slug: '/sources-methodologie' },
        { nom: 'Accueil', slug: '/' },
      ] },
      { h3: 'Villes', mots: MOTS.villes, aide: "La vôtre n'y est pas ? Nous travaillons à distance partout en France.", lien: ['Où nous intervenons', '/implantations'],
        auto: lignes(genre('implantations').filter((c) => !surPlace(c)), (c) => (net(c.h1).match(/ à ([A-ZÀ-Ý][\wÀ-ÿ-]+)/) || [])[1] || net(c.h1)) },
      { h3: 'À Bordeaux, sur place', auto: lignes(genre('implantations').filter(surPlace), (c) => net(c.h1).split(' : ')[0]) },
    ] },

  { id: 'ressources', ancres: ['guides', 'comparatifs', 'outils'], fond: 'papier', 
    h2: 'Guides, comparatifs et outils',
    aide: '[Toutes les ressources](/ressources) se filtrent aussi par type et par thème.',
    groupes: [
      { h3: 'Guides', mots: MOTS.guides, aide: "Par thème : les guides complets d'abord, puis de A à Z.", lien: ['Tous les guides', '/ressources/guides'], themes: parTheme('guides', parGuide) },
      { h3: 'Comparatifs', mots: MOTS.comparatifs, lien: ['Tous les comparatifs', '/ressources/comparatifs'], auto: lignes(genre('comparatifs'), titre) },
      { h3: 'Outils et diagnostic', mots: MOTS.outils, lien: ['Tous les outils', '/ressources/outils'],
        auto: lignes(genre('outils', 'diagnostics'), titre) },
      { h3: 'Modèles et exemples', pages: [{ nom: 'Templates n8n à importer', slug: '/ressources/templates-n8n' }, { nom: 'Exemples de landing pages réelles', slug: '/ressources/exemples-landing-pages' },
        { nom: 'Modèles IA : texte, image, vidéo, voix', slug: '/modeles-ia' }], auto: lignes(genre('demonstrations'), titre) },
    ] },

  { id: 'articles', ancres: ['actualites'], fond: 'clair', 
    h2: 'Articles et actualités',
    aide: "Les plus récents d'abord, comme sur [le blog](/blog).",
    groupes: [
      ...parTheme('article', parDate),
      { h3: 'Actualités', mots: MOTS.actualite, lien: ['Toutes les actualités', '/actualites'], auto: lignes(genre('actualite'), titre, parDate) },
    ] },

  { id: 'legaux', fond: 'papier', 
    h2: 'Textes légaux',
    groupes: [{ pages: [
      { nom: 'Mentions légales', slug: '/mentions-legales' },
      { nom: 'Conditions générales de vente (CGV)', slug: '/cgv' },
      { nom: 'Politique de confidentialité', slug: '/politique-confidentialite' },
    ] }] },
].map(({ aide, groupes, ...r }) => ({ ...r, compte: combien(new Set(adresses([aide, groupes])).size), ...(aide ? { aide } : {}),
  groupes: groupes.map(({ h3, lien, mots, themes, ...g }) => ({ ...(h3 ? { h3, compte: combien(new Set(adresses({ ...g, themes })).size, mots) } : {}), ...(lien ? { lien } : {}), ...g, ...(themes ? { themes: themes.map(({ mots: _, ...t }) => t) } : {}) })) }));
const TOTAL = new Set(RUBRIQUES.flatMap((r) => adresses([r.aide, r.groupes]))).size;

export default {
  page: { modele: 'plan-du-site', route: '/plan-du-site', requete: '', title: 'Plan du site · Waimia', noindex: true,
    description: 'Toutes les pages de Waimia en un coup d’œil\u00a0: solutions, cas d’usage, réalisations, formations, ressources et l’agence.' },

  sections: [
    { id: 'reperage', fond: 'rue', 
      h1: 'Plan du site',
      reponse: "Ce plan liste les pages publiques de waimia.com, rangées par usage : services et formations, cas d'usage et secteurs, cas clients, tarifs, contact et villes, guides et outils, articles, textes légaux. Tapez un mot pour ne garder que les titres qui le contiennent, ou ouvrez une rubrique. Son nombre de pages compte aussi sa page d'entrée.",
      filtre: {
        nom: 'Filtrer les pages',
        exemple: 'Par exemple : devis, Lyon, Shopify',
        repos: combien(TOTAL),
        compte: ['une page', 'pages'],
        sur: `sur ${TOTAL}`,
        vide: 'Aucun titre ne contient ce mot. Raccourcissez-le : « automatis » trouve automatiser et automatisation. [La recherche des ressources](/ressources) lit aussi les résumés.',
        toutVoir: `Revoir les ${TOTAL} pages` },
      rubriques: RUBRIQUES.map((r, i) => ({ n: String(i + 1), t: r.h2, compte: r.compte, lien: `#${r.id}` })) },
    ...RUBRIQUES,
  ],
};
