// 404.mjs : la page que Vercel sert à une adresse inconnue. Les comptes et la recherche suivent les contenus du site.
import cat from '../donnees/catalogue.mjs';
import { duSite } from '../donnees/code.mjs';
import plan from './plan-du-site.mjs';
const { AUDIT_DURATION_MIN: MIN, SITE } = await duSite();

const n = (...g) => cat.filter((c) => !c.noindex && g.includes(c.genre)).length;
const ARTICLES = n('article'), GUIDES = n('guides'), OUTILS = n('outils', 'diagnostics'), COMPARATIFS = n('comparatifs'), TOUT = ARTICLES + GUIDES + OUTILS + COMPARATIFS + n('actualite');
const PLAN = plan.sections[0].filtre.repos;

export default {
  page: { modele: '404', route: '/404', requete: '', title: "404 · Cette page n'existe pas (encore) · Waimia",
    description: 'Page introuvable. Voici quelques pistes pour retrouver ce que vous cherchiez.' },

  sections: [
    { id: 'message', fond: 'rue', 
      surtitre: 'Erreur 404, page introuvable',
      h1: "Cette page n'existe pas (encore).",
      reponse: `Cette adresse ne mène à aucune page de waimia.com. Elle contient une faute de frappe, ou la page a été retirée ou déplacée. Vous pouvez revenir à l'accueil, ouvrir la liste des services ou chercher dans les ressources. Si un lien de notre site vous a conduit ici, dites-le-nous : [${SITE.email}](mailto:${SITE.email}).`,
      chemins: [
        { pour: 'Pour explorer', lien: ["Revenir à l'accueil", '/'] },
        { pour: 'Pour chercher un service', lien: ['Voir les offres', '/services'] },
        { pour: "Pour parler à quelqu'un", lien: ["Réserver l'audit gratuit", 'AUDIT'], mention: `${MIN} minutes en visio, avec Simon.` }],
      legende: "Le chat n'a rien vu." },

    { id: 'chercher', fond: 'papier', 
      h2: 'Retrouver un article, un guide ou un outil',
      champ: {
        nom: `Chercher parmi ${TOUT} ressources`,
        exemple: 'Un mot suffit : devis, OPCO, n8n',
        bouton: 'Chercher',
        vide: 'Aucun titre ni résumé ne contient ce mot. Le [plan du site](/plan-du-site) liste aussi les services, les villes et les cas clients.' },
      types: [[`${ARTICLES} articles`, '/blog'], [`${GUIDES} guides`, '/ressources/guides'], [`${OUTILS} outils`, '/ressources/outils'], [`${COMPARATIFS} comparatifs`, '/ressources/comparatifs']],
      tout: [['Toutes les ressources, actualités comprises', '/ressources'], [`Le plan du site, ${PLAN}`, '/plan-du-site']] },

    { id: 'repartir', fond: 'clair', 
      h2: 'Trois pages pour repartir',
      pages: [
        { h3: 'Les services', p: 'Partez de ce qui coince chez vous. La page donne le service à ouvrir et son premier prix.', lien: ['Trouver le bon service', '/services'] },
        { h3: 'Le diagnostic de maturité IA', p: 'Dix questions, quatre minutes. Vous saurez par quoi commencer.', lien: ['Répondre aux dix questions', '/ressources/diagnostics/maturite-ia'] },
        { h3: 'Le cas Amploi', p: "Un site livré en 6 semaines. Chaque demande arrive directement dans HubSpot.", lien: ['Voir le site et la méthode', '/cas-clients/amploi'] }] },
  ],
};
