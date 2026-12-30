/**
 * page-services.ts · ce que chaque page vend, à qui et à quel prix : le bloc `Service` donné aux moteurs (JSON-LD).
 *
 * Le titre d'une page répond à une recherche (« Avocat IA : ce qu'un cabinet peut automatiser »). Le nom d'une
 * prestation dit ce qui est vendu, et à qui : il s'écrit ici, une ligne par page. Rien n'y est promis que la page
 * n'écrive : ses mots, ses marques et ses montants s'y lisent.
 *
 * Un montant est toujours une constante de pricing.ts, avec le sens que la page lui donne :
 *   des(…)      « dès 2 000 € HT, sur devis »   prix de départ
 *   fixe(…)     « 150 € HT la page »            prix fixe
 *   parMois(…)  « 649 € HT par mois »           abonnement
 * Une page déclare autant d'offres qu'elle a de prix d'entrée ; une offre sans nom prend celui de la prestation.
 *
 * Une page absente d'ici donne son titre et son champ `seo.serviceType`, sans prix : c'est le cas des formations, dont les
 * prix sont dans le bloc `Course`. Un service, un métier, une campagne ou une prestation de Bordeaux sans ligne est refusé par
 * scripts/tests/service-offer.test.mjs, qui relit aussi chaque ligne sur sa page. Au build : scripts/check-jsonld.mjs.
 */
import {
  CLAUDE_TEAM_SETUP,
  SITE_ASSISTANT_SETUP_EUR,
  PILOT_FLOOR_EUR,
  SALES_SYSTEM_FLOOR_EUR,
  SCOPING_SPRINT_EUR,
  WEB_PRICING_EUR,
  type EngagementPricing,
} from './pricing';

export interface PageOffer {
  /** Nom de l'offre quand la page en a plusieurs, ou quand son prix ne paie pas toute la prestation. */
  name?: string;
  pricing: EngagementPricing;
}

export interface PageService {
  /** Ce qui est vendu, et à qui. Jamais un mot-clé seul. */
  name: string;
  /** Le genre de prestation, en clair : ce que la page détaille, et à qui. */
  serviceType: string;
  offers: readonly PageOffer[];
}

const des = (price: number, name?: string): PageOffer => ({ name, pricing: { kind: 'from', price } });
const fixe = (price: number, name?: string): PageOffer => ({ name, pricing: { kind: 'fixed', price } });
const parMois = (price: number, name?: string): PageOffer => ({ name, pricing: { kind: 'monthly', price } });

const { site, app, extra, waas, maintenance, pack, ads, seo } = WEB_PRICING_EUR;

/** « Dès 2 000 € HT, sur devis » : un premier système en service. */
const SUR_DEVIS = [des(PILOT_FLOOR_EUR)];
/** Dix heures, à prix fixe. Ce prix ne paie que le cadrage : l'offre le dit. */
const CADRAGE = fixe(SCOPING_SPRINT_EUR, 'Cadrage de dix heures, facultatif');
const VITRINE = fixe(site.vitrine, 'Site vitrine, cinq pages');
const BOUTIQUE = fixe(site.boutique, 'Boutique en ligne');
const COMPLET = fixe(site.complet, 'Site complet');
const SEO_LEGER = parMois(seo.leger, 'SEO et GEO Léger, articles et suivi');
const VISIBILITE = parMois(pack.visibilite, 'Pack Visibilité, référencement');
const ACQUISITION = parMois(pack.acquisition, 'Pack Acquisition, référencement et publicité');
const TOUT_EN_UN = parMois(pack.toutenun, 'Pack Tout-en-un');
const PROSPECTION = parMois(SALES_SYSTEM_FLOOR_EUR, 'Abonnement Prospection');

export const PAGE_SERVICES: Readonly<Record<string, PageService>> = {
  // ─── Services : automatisation et agents IA ───
  '/services/systemes-operationnels-ia': {
    name: 'Automatisation IA pour TPE et PME',
    serviceType: 'Automatisation des tâches et des processus pour TPE et PME : workflows n8n ou Make, agents IA et logiciels sur mesure',
    offers: SUR_DEVIS,
  },
  '/services/automatisation-n8n': {
    name: 'Automatisation n8n pour PME',
    serviceType: 'Workflows n8n construits, repris et suivis pour PME',
    offers: SUR_DEVIS,
  },
  '/services/automatisation-make': {
    name: 'Automatisation Make pour PME',
    serviceType: 'Scénarios Make construits, repris et suivis pour PME',
    offers: SUR_DEVIS,
  },
  '/services/agents-ia': {
    name: 'Agents IA pour entreprises',
    serviceType: "Conception et mise en service d'agents IA pour PME",
    offers: SUR_DEVIS,
  },
  '/services/agent-support-client': {
    name: 'Chatbot et agent IA de service client pour PME',
    serviceType: 'Agent IA de support client pour PME : réponses aux clients, tickets et relais vers une personne',
    offers: SUR_DEVIS,
  },
  '/services/agent-vocal-ia': {
    name: 'Agent vocal IA pour PME',
    serviceType: 'Standard téléphonique tenu par un agent vocal IA pour PME : il décroche, prend les rendez-vous et passe la main à une personne',
    offers: SUR_DEVIS,
  },
  '/services/agent-qualification-leads': {
    name: 'Agent IA de qualification de leads pour PME',
    serviceType: 'Demandes entrantes notées par un agent IA pour PME, puis transmises au bon commercial',
    offers: SUR_DEVIS,
  },
  '/services/agent-traitement-documents': {
    name: 'Automatisation des documents pour PME',
    serviceType: 'Traitement des factures, des contrats et des bons de commande par un agent IA pour PME',
    offers: SUR_DEVIS,
  },
  '/services/agents-ia-open-source': {
    name: 'Agents IA open source pour entreprises',
    serviceType: "Installation et entretien d'agents IA open source pour PME : Hermes Agent, OpenClaw",
    offers: SUR_DEVIS,
  },
  '/services/integration-hermes-agent': {
    name: 'Intégration de Hermes Agent en entreprise',
    serviceType: 'Installation, isolement et mises à jour de Hermes Agent pour PME',
    offers: SUR_DEVIS,
  },
  '/services/integration-openclaw': {
    name: "Intégration d'OpenClaw en entreprise",
    serviceType: "Installation, isolement et mises à jour d'OpenClaw pour PME",
    offers: SUR_DEVIS,
  },
  '/services/base-de-connaissance-ia': {
    name: 'Chatbot interne et base de connaissance IA pour entreprises',
    serviceType: "Base de connaissance IA pour PME, reliée aux documents de l'entreprise : chaque réponse cite sa source",
    offers: SUR_DEVIS,
  },

  // ─── Services : Claude, ChatGPT, Mistral et le conseil ───
  '/services/consultant-ia-claude': {
    name: 'Conseil IA pour PME',
    serviceType: 'Conseil en intelligence artificielle pour PME : audit, cadrage et feuille de route',
    offers: [CADRAGE],
  },
  '/services/integration-claude': {
    name: 'Intégration de Claude en entreprise',
    serviceType: "Déploiement de Claude pour TPE et PME : choix de l'offre, connecteurs, règles d'usage et référent formé",
    offers: SUR_DEVIS,
  },
  '/services/licences-claude-team-enterprise': {
    name: 'Installation de Claude Team et Enterprise pour PME',
    serviceType: "Installation de Claude Team pour PME : sièges, sécurité, règles d'usage, skills et prise en main ; Claude Enterprise sur devis",
    offers: [fixe(CLAUDE_TEAM_SETUP.price, "Installation de Claude Team, jusqu'à dix personnes")],
  },
  '/services/integration-chatgpt-openai': {
    name: "Intégration de ChatGPT et d'OpenAI pour PME",
    serviceType: "Intégration de ChatGPT Business et de l'API OpenAI aux outils métier pour PME",
    offers: SUR_DEVIS,
  },
  '/services/integration-mistral-ai': {
    name: 'Intégration de Mistral AI pour PME',
    serviceType: 'Intégration de modèles Mistral AI aux outils métier pour PME, par API ou auto-hébergés',
    offers: SUR_DEVIS,
  },

  // ─── Services : logiciels et données ───
  '/services/agence-no-code': {
    name: 'Outils no-code pour TPE et PME',
    serviceType: "Outils sans code pour TPE et PME : automatisation, base partagée, tableau de bord et petite application, avec Claude, Make, n8n, Airtable ou Notion",
    offers: SUR_DEVIS,
  },
  '/services/applications-internes': {
    name: 'Logiciel et application métier sur mesure pour PME',
    serviceType: 'Développement de logiciel métier sur mesure pour PME : back-office, outil interne et espace client',
    offers: SUR_DEVIS,
  },
  '/services/erp-crm-sur-mesure': {
    name: 'CRM et ERP sur mesure pour PME',
    serviceType: "Développement de CRM, d'ERP et de modules sur mesure pour PME",
    offers: SUR_DEVIS,
  },
  '/services/mvp-saas': {
    name: 'Développement de MVP SaaS pour PME',
    serviceType: 'Développement de logiciel SaaS sur mesure pour PME : inscription, comptes séparés et paiement',
    offers: [fixe(app.mvp)],
  },
  '/services/application-mobile': {
    name: "Développement d'application mobile pour entreprises",
    serviceType: "Développement d'application mobile iOS et Android pour les clients ou l'équipe d'une entreprise",
    offers: [des(app.mobile)],
  },
  '/services/donnees-reporting': {
    name: 'Reporting financier et commercial pour PME',
    serviceType: 'Tableaux de bord et reporting automatisé pour PME : sources reliées, chaque chiffre défini une fois',
    offers: SUR_DEVIS,
  },

  // ─── Services : prospection et suivi des clients ───
  '/services/prospection-automatisee': {
    name: 'Prospection B2B pour PME',
    serviceType: 'Prospection B2B par e-mail et sur LinkedIn pour PME',
    offers: [PROSPECTION],
  },
  '/services/prospection-linkedin': {
    name: 'Prospection LinkedIn B2B pour PME',
    serviceType: "Prospection LinkedIn pour PME : liste, recherches et messages préparés par l'IA, envoyés par le client",
    offers: [PROSPECTION],
  },
  '/services/crm-scoring-routing': {
    name: 'Intégration CRM pour PME',
    serviceType: 'Intégration de CRM pour PME : HubSpot, Pipedrive ou Odoo, fiches nettoyées, notation et affectation des demandes',
    offers: SUR_DEVIS,
  },
  '/services/sequences-de-suivi': {
    name: 'Relance automatique des devis et des factures pour PME',
    serviceType: 'Automatisation des relances de devis et de factures pour PME',
    offers: SUR_DEVIS,
  },

  // ─── Services : sites internet ───
  '/services/site-web-ia': {
    name: 'Création et refonte de site internet pour PME',
    serviceType: "Création, refonte et migration de sites internet pour PME, à prix fixe : site Astro, boutique Shopify, reprise d'un site WordPress, Wix ou Webflow",
    offers: [VITRINE, BOUTIQUE, COMPLET],
  },
  '/services/wordpress': {
    name: 'Agent IA, réparation ou migration de site WordPress pour PME',
    serviceType: 'Freelance WordPress pour PME : agent IA branché sur le site, réparation, entretien et migration',
    offers: [
      fixe(SITE_ASSISTANT_SETUP_EUR, 'Agent branché sur un site WordPress'),
      fixe(site.vitrine, "Migration d'un site WordPress, cinq pages"),
      fixe(site.boutique, "Migration d'une boutique WooCommerce vers Shopify"),
      fixe(site.complet, "Migration d'un site WordPress, site complet"),
      parMois(maintenance.essentielle, 'Entretien du site WordPress'),
    ],
  },
  '/services/webflow': {
    name: 'Agent IA ou migration pour un site Webflow, Framer ou Wix',
    serviceType: 'Pour PME : agent IA branché sur un site Webflow, Framer ou Wix, et migration de ces sites',
    offers: [
      fixe(SITE_ASSISTANT_SETUP_EUR, 'Agent branché sur un site Webflow, Framer ou Wix'),
      fixe(site.vitrine, 'Migration, cinq pages'),
      fixe(site.boutique, "Migration d'une boutique vers Shopify"),
      fixe(site.complet, 'Migration, site complet'),
    ],
  },
  '/services/shopify': {
    name: 'Création et refonte de boutique Shopify pour PME',
    serviceType: 'Boutiques Shopify pour PME : création, refonte et migration depuis WooCommerce ou PrestaShop',
    offers: [BOUTIQUE, parMois(waas.boutique, 'Boutique par abonnement'), fixe(SITE_ASSISTANT_SETUP_EUR, 'Agent branché sur une boutique Shopify')],
  },
  '/services/sur-mesure-headless': {
    name: 'Développement de site web sur mesure pour PME',
    serviceType: 'Développement web sur mesure pour PME : site Astro, contenus dans Git et assistant IA pour les modifier',
    offers: [VITRINE, COMPLET, fixe(app.mvp, 'MVP ou SaaS')],
  },
  '/services/site-internet-artisan': {
    name: 'Création de site internet pour artisan',
    serviceType: 'Création de site internet pour artisans : cinq pages, photos de chantier et demandes de devis',
    offers: [fixe(site.vitrine)],
  },
  '/services/site-internet-avocat': {
    name: 'Création de site internet pour avocat',
    serviceType: "Création de site internet pour avocats et cabinets d'avocats, dans les règles de la profession",
    offers: [fixe(site.vitrine)],
  },
  '/services/site-internet-expert-comptable': {
    name: 'Création de site internet pour expert-comptable',
    serviceType: "Création de site internet et référencement pour cabinets d'expertise comptable",
    offers: [fixe(site.vitrine)],
  },
  '/services/site-internet-restaurant': {
    name: 'Création de site internet pour restaurant',
    serviceType: 'Création et refonte de site internet pour restaurants : carte, horaires, demande de table et langues',
    offers: [VITRINE, parMois(waas.vitrine, 'Site vitrine par abonnement')],
  },
  '/services/landing-pages-tunnels': {
    name: 'Création de landing page pour PME',
    serviceType: 'Création de landing page pour PME : une page par offre, un formulaire et la mesure des demandes',
    offers: [fixe(extra.page, 'Une landing page, sur un site fait ou suivi par Waimia')],
  },
  '/services/maintenance-growth': {
    name: 'Maintenance de site internet pour PME',
    serviceType: 'Maintenance de site internet et de WordPress pour PME, par mois et sans engagement',
    offers: [
      parMois(maintenance.essentielle, 'Maintenance Essentielle'),
      parMois(maintenance.boutique, 'Maintenance Boutique'),
      parMois(maintenance.serenite, 'Maintenance Sérénité'),
    ],
  },

  // ─── Services : visibilité et marketing ───
  '/services/ia-marketing': {
    name: "Marketing avec l'IA pour TPE et PME",
    serviceType: "Marketing pour TPE et PME, mené avec l'IA : site, référencement, publicité, e-mails et relances",
    offers: [VISIBILITE, des(PILOT_FLOOR_EUR, 'Premier système, sur devis')],
  },
  '/services/seo-geo-contenu': {
    name: 'Référencement naturel (SEO) pour PME',
    serviceType: "Référencement naturel pour PME : audit technique, contenus et SEO local, suivis jusqu'à la demande",
    offers: [SEO_LEGER, VISIBILITE, ACQUISITION, TOUT_EN_UN],
  },
  '/services/audit-seo-technique': {
    name: 'Audit SEO technique pour PME',
    serviceType: 'Audit SEO technique de site pour PME : indexation, structure, vitesse, maillage et corrections classées',
    offers: [VISIBILITE],
  },
  '/services/redaction-seo-contenu': {
    name: 'Rédaction SEO pour PME',
    serviceType: 'Rédaction SEO pour PME : intention de recherche, brief, relecture signée et mise à jour',
    offers: [SEO_LEGER, VISIBILITE, ACQUISITION, TOUT_EN_UN],
  },
  '/services/referencement-ia': {
    name: 'Référencement IA (GEO) pour PME',
    serviceType: 'Référencement IA pour PME : pages citables par ChatGPT, Perplexity et Gemini, citations relevées avant et après',
    offers: [SEO_LEGER, VISIBILITE, ACQUISITION],
  },
  '/services/seo-local': {
    name: 'SEO local pour PME et artisans',
    serviceType: 'Référencement local pour PME et artisans : pages de villes, annuaires et suivi des positions',
    offers: [VISIBILITE, ACQUISITION],
  },
  '/services/publicite-en-ligne': {
    name: 'Gestion de campagnes Google Ads et Meta Ads pour PME',
    serviceType: 'Publicité en ligne pour PME : Google Ads, Google Local Services, Meta, TikTok, Pinterest et ChatGPT',
    offers: [
      parMois(ads.leger, 'Gestion Léger, un canal et un petit budget'),
      parMois(ads.essentiel, 'Gestion Essentiel, deux canaux'),
      parMois(ads.croissance, 'Gestion Croissance, quatre canaux'),
    ],
  },

  // ─── Bordeaux, sur place : rendu par l'établissement, pour sa métropole (src/lib/papier-montre.ts → serviceLocal) ───
  '/implantations/bordeaux/agence-web': {
    name: 'Création et refonte de site internet pour TPE et PME à Bordeaux',
    serviceType: 'Sites vitrines, boutiques en ligne et sites complets pour TPE et PME, à prix fixe, rendez-vous sur place compris',
    offers: [VITRINE, BOUTIQUE, COMPLET],
  },
  '/implantations/bordeaux/consultant-seo': {
    name: 'Référencement naturel (SEO) pour TPE et PME à Bordeaux',
    serviceType: 'Référencement local et naturel pour TPE et PME : articles, pages, annuaires et suivi des positions',
    offers: [SEO_LEGER, VISIBILITE, fixe(extra.seo, "Étude et jusqu'à dix pages, avec un site fait ou suivi par nous")],
  },

  // ─── Métiers ───
  '/secteurs/agence': {
    name: 'Sites internet et IA en marque blanche pour les agences',
    serviceType: 'Sites internet, automatisations, agents IA et logiciels en marque blanche pour agences',
    offers: [
      fixe(site.vitrine, 'Site internet de cinq pages, en marque blanche'),
      fixe(site.boutique, 'Boutique en ligne, en marque blanche'),
      des(PILOT_FLOOR_EUR, 'Agent IA ou automatisation, sur devis'),
    ],
  },
  '/secteurs/batiment': {
    name: 'IA pour artisans du bâtiment et du BTP',
    serviceType: 'Automatisations et agents IA pour artisans du bâtiment : tri des demandes, devis et relances',
    offers: SUR_DEVIS,
  },
  '/secteurs/comptabilite': {
    name: "IA pour cabinets d'expertise comptable",
    serviceType: 'Automatisations et agents IA pour experts-comptables : pièces réclamées, saisie contrôlée et relances',
    offers: SUR_DEVIS,
  },
  '/secteurs/conseil': {
    name: 'IA pour cabinets de conseil',
    serviceType: 'Agents IA et automatisations pour cabinets de conseil : propositions, synthèses et livrables',
    offers: SUR_DEVIS,
  },
  '/secteurs/e-commerce': {
    name: 'IA pour boutiques en ligne et PME e-commerce',
    serviceType: 'Agent IA pour boutiques en ligne : support client, commandes et fiches produits',
    offers: SUR_DEVIS,
  },
  '/secteurs/esn': {
    name: 'IA pour ESN et sociétés de services numériques',
    serviceType: "Agents IA et automatisations pour ESN : appels d'offres, dossiers de compétences et staffing",
    offers: SUR_DEVIS,
  },
  '/secteurs/formation': {
    name: 'IA pour organismes de formation',
    serviceType: 'Agents IA et automatisations pour organismes de formation : conventions, convocations et devis',
    offers: SUR_DEVIS,
  },
  '/secteurs/immobilier': {
    name: 'IA pour agences immobilières et gestionnaires locatifs',
    serviceType: "Automatisations et agents IA pour l'immobilier : annonces contrôlées, demandes triées et relances",
    offers: SUR_DEVIS,
  },
  '/secteurs/industrie-logistique': {
    name: "IA et automatisation pour PME de l'industrie et de la logistique",
    serviceType: 'Automatisations et agents IA pour PME industrielles et logistiques : devis, commandes et stocks',
    offers: SUR_DEVIS,
  },
  '/secteurs/juridique': {
    name: "IA pour cabinets d'avocats et études notariales",
    serviceType: 'Automatisations et agents IA pour avocats et notaires',
    offers: SUR_DEVIS,
  },
  '/secteurs/liberal-independant': {
    name: 'IA pour professions libérales et indépendants',
    serviceType: 'Agents IA et automatisations pour professions libérales : dossiers, devis et comptes rendus',
    offers: SUR_DEVIS,
  },
  '/secteurs/rh-recrutement': {
    name: 'IA pour le recrutement en PME et en cabinet',
    serviceType: "Automatisation du recrutement pour PME et cabinets : planning d'entretiens, réponses aux candidats et relances",
    offers: SUR_DEVIS,
  },
  '/secteurs/services-b2b': {
    name: 'IA pour sociétés de services B2B',
    serviceType: 'Agents IA et automatisations pour sociétés de services B2B : demandes, devis et relances',
    offers: SUR_DEVIS,
  },
  '/secteurs/startup-logiciel': {
    name: "Intégration de l'IA dans un SaaS, pour startups et éditeurs de logiciel",
    serviceType: 'Développement de fonctions IA pour startups et éditeurs de logiciel : agent de support, assistant et serveur MCP',
    offers: SUR_DEVIS,
  },
  '/secteurs/therapeutes': {
    name: 'Assistant téléphonique IA pour cabinets de thérapeutes',
    serviceType: 'Assistant téléphonique IA pour thérapeutes : il décroche et propose un rendez-vous pendant la séance',
    offers: SUR_DEVIS,
  },

  // ─── Campagnes (/lp, hors de l'index) ───
  '/lp': {
    name: "Rendez-vous d'orientation gratuit pour PME",
    serviceType: 'Orientation pour PME : site, visibilité, IA ou logiciel métier, par où commencer',
    offers: [],
  },
  '/lp/implementation-ia': {
    name: "Implémentation de l'IA en entreprise, pour TPE et PME",
    serviceType: "Implémentation de l'IA en entreprise : audit, cadrage, réalisation et maintenance",
    offers: SUR_DEVIS,
  },
  '/lp/logiciel-metier': {
    name: 'Logiciel métier sur mesure pour entreprises',
    serviceType: 'Développement de logiciel métier sur mesure pour entreprises',
    offers: SUR_DEVIS,
  },
  '/lp/site-web-intelligent': {
    name: 'Création de site internet relié au CRM pour PME',
    serviceType: 'Création et refonte de sites internet pour PME, à prix fixe',
    offers: [VITRINE, BOUTIQUE, COMPLET],
  },
  '/lp/systeme-acquisition': {
    name: "Système d'acquisition de clients pour PME B2B",
    serviceType: "Système d'acquisition pour PME B2B : site, campagnes et CRM reliés",
    offers: [VITRINE, BOUTIQUE, COMPLET],
  },
  '/lp/systeme-ia-marketing': {
    name: "Système IA pour les tâches répétitives d'une équipe",
    serviceType: 'Workflows et agents IA supervisés pour équipes, branchés à leurs outils',
    offers: [CADRAGE, ...SUR_DEVIS],
  },
  '/lp/visibilite-google-ia': {
    name: 'Visibilité sur Google et dans les réponses des IA pour entreprises',
    serviceType: "Référencement SEO et GEO pour sites d'entreprise",
    offers: [CADRAGE],
  },

  // ─── Formations dont le titre est une requête nue ; les autres donnent le leur ───
  '/formations/agents-ia': {
    name: 'Formation aux agents IA en entreprise',
    serviceType: 'Formation agents IA en entreprise',
    offers: [],
  },
  '/formations/claude-code': {
    name: 'Formation Claude Code en entreprise',
    serviceType: "Formation Claude Code pour équipes et développeurs : développer un projet avec l'IA",
    offers: [],
  },
};
