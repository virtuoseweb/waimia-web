const IDENTITE = 'Waimia est une agence IA pour TPE et PME, basée à Bordeaux et active à distance partout en France.';
const DROITS = `© ${new Date().getFullYear()} Waimia`;
const LEGAUX = [{ nom: 'Mentions légales', slug: '/mentions-legales' }, { nom: 'CGV', slug: '/cgv' }, { nom: 'Confidentialité', slug: '/politique-confidentialite' }];

export default {
  page: { modele: 'navigation-globale', route: 'toutes les pages', requete: '', title: '' },


  sections: [
    { id: 'cadres', fond: 'rue, nuit', 
      h1: 'Cinq mots, cinq portes',
      p: "Un dirigeant cherche de l'aide en intelligence artificielle : il vise un mot, un livre s'ouvre.",
      tel: 'Ouvrir le menu' },

    { id: 'entete', fond: 'papier', 
      h2: 'Le mot mène, la flèche ouvre',
      gestes: [['À la souris', 'Passer sur le mot ouvre le livre.'], ['Au doigt', 'Le mot mène du premier coup.'], ['Au clavier', 'Entrée mène, flèche du bas ouvre, Échap ferme.']],
      evite: 'Aller au contenu',
      logo: 'Waimia',
      liens: [
        { nom: 'Agents IA', slug: '/services/agents-ia' },
        { nom: 'Automatisation', slug: '/services/systemes-operationnels-ia' },
        { nom: 'Claude', slug: '/services/integration-claude' },
        { nom: 'Sur mesure', slug: '/services/applications-internes' },
        { nom: 'Site internet', slug: '/services/site-web-ia' },
        { nom: 'Formations', slug: '/formations' },
        { nom: 'Ressources', slug: '/ressources' },
        { nom: 'Modèles IA', slug: '/modeles-ia' },
      ],
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      lus: { logo: 'Waimia, accueil', liens: 'Navigation principale' } },

    { id: 'livres', fond: 'la couverture de chaque livre', 
      services: { h2: 'Services', cartel: 'Visez une ligne : la lampe et le chat suivent.', cartelTel: 'À chaque service sa maison.' },
      metiers: { h2: 'Métiers', cartel: "Le visiteur lit la page des experts-comptables : le livre le sait." },
      ress: { h2: 'Ressources, Formations en tête', cartel: "Une formation s'achète : elle passe devant, en vert." } },

    { id: 'ici', fond: 'clair', 
      h2: 'Vous êtes ici',
      cartel: 'Le menu le dit. Plus bas, la barre raccourcit et suit la lecture.' },

    { id: 'telephone', fond: 'rue', 
      h2: 'Au téléphone, tout est sous le pouce',
      cartel: "Un livre ouvert à la fois, et l'audit reste en bas.",
      etats: ['Fermé', 'Ouvert', 'Un livre déplié'],
      menu: 'Menu',
      boutons: [["Réserver l'audit gratuit", 'AUDIT']] },

    { id: 'menu', fond: 'papier', 
      fermer: 'Fermer',
      repere: 'vous êtes ici',
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      identite: IDENTITE },

    { id: 'landing', ancres: ['formulaire'], fond: 'clair', 
      h2: 'Sur une page reçue par e-mail',
      cartel: "Le logo, un bouton, trois liens légaux. Rien d'autre.",
      boutons: [["Réserver l'audit gratuit", '#formulaire']],
      bas: { droits: DROITS, legaux: LEGAUX } },

    { id: 'feuille', fond: 'lumière', 
      h2: '« Votre feuille » reste dans la marge',
      cartel: "L'onglet ne couvre aucun texte. Au téléphone, il est dans le menu." },

    { id: 'pied', fond: 'rue, nuit', 
      h2: 'Dix fenêtres de moins au pied',
      cartel: 'Au téléphone, 1 062 px au lieu de 1 880.',
      sortis: [['5', 'déjà dans le menu'], ['4', 'rangées sous « Tous les services »'], ['1', 'votre LinkedIn, resté sur votre page']],
      compte: ['45', 'liens par page', '28 en haut, 17 en bas.'],
      portrait: 'Simon Beros, ingénieur en systèmes IA',
      identite: IDENTITE.replace('Bordeaux', '[Bordeaux](/implantations/bordeaux)'),
      suite: "Simon Beros audite vos processus, puis met en production des automatisations, des agents IA et des applications métier. Vous pouvez reprendre le code, le modifier et le confier à quelqu'un d'autre.",
      profils: [['Simon Beros sur LinkedIn', 'https://www.linkedin.com/in/simon-beros/'], ['Activateur France Num', 'https://www.francenum.gouv.fr/activateurs/beros-simon']],
      colonnes: [
        { titre: 'Aussi chez Waimia', liens: [
          { nom: "Agence d'automatisation IA", slug: '/services/systemes-operationnels-ia' },
          { nom: 'Consultant IA', slug: '/services/consultant-ia-claude' },
          { nom: 'Données et reporting', slug: '/services/donnees-reporting' },
          { nom: 'Agence SEO et contenu', slug: '/services/seo-geo-contenu' },
          { nom: 'Agence GEO et référencement IA', slug: '/services/referencement-ia' },
          { nom: 'Prospection B2B', slug: '/services/prospection-automatisee' },
          { nom: 'Agence IA marketing', slug: '/services/ia-marketing' },
          { nom: 'Conformité AI Act et RGPD', slug: '/conformite-ia' },
          { nom: 'Tous les services', slug: '/services' },
        ] },
        { titre: 'Se décider', liens: [
          { nom: 'Audit IA pour PME', slug: '/audit-ia-pme' },
          { nom: 'Tarifs agence IA', slug: '/tarifs' },
          { nom: 'Cas clients', slug: '/cas-clients' },
          { nom: "Cas d'usage", slug: '/cas-usages' },
          { nom: 'Contact', slug: '/contact', mention: 'Appel direct avec Simon, sans commercial.' },
        ] },
        { titre: 'Waimia', liens: [
          { nom: "L'agence", slug: '/agence' },
          { nom: 'Simon Beros', slug: '/equipe/simon-beros' },
          { nom: 'La méthode', slug: '/agence/methode' },
          { nom: 'Où nous intervenons', slug: '/implantations' },
          { nom: 'Blog', slug: '/blog' },
          { nom: 'Actualités', slug: '/actualites' },
        ] },
      ],
      lettre: {
        titre: 'La lettre de Waimia',
        p: 'Les notes de terrain de l’agence, une fois par mois au plus. Jamais de promotion, désinscription en un clic.',
        champ: 'Votre e-mail',
        exemple: 'prenom@entreprise.fr',
        envoyer: "S'abonner",
        etats: {
          invalide: "Cette adresse e-mail n'est pas valide. Exemple : prenom@entreprise.fr",
          encours: 'Envoi en cours...',
          envoyee: 'Inscription envoyée. Redirection...',
          echec: "Connexion interrompue : l'inscription n'est pas partie. Réessayez, ou écrivez à contact@virtuoseweb.fr." } },
      bas: { droits: DROITS, legaux: [...LEGAUX, { nom: 'Plan du site', slug: '/plan-du-site' }] },
      lus: { liens: 'Pied de page' } },
  ],
};
