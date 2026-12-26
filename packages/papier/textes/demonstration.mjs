import { duSite, euros } from '../donnees/code.mjs';
const { WEB_PRICING_EUR: { extra: OPTIONS } } = await duSite();
export default {
  page: { modele: 'demonstration', route: '/demonstrations/site-web-intelligent', requete: '', title: 'Site web intelligent pour PME : la démonstration' },


  sections: [
    { id: 'heros', fond: 'sites, jour', 
      h1: 'Un site qui se fait trouver.',
      lede: "Un peintre du Gers en a un : il est passé de la page 6 à la page 1 de Google. Ici, regardez un autre site comme un visiteur, comme Google, puis comme un robot d'IA. **Faites ensuite le même tour du vôtre.**",
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ['Voir la démonstration', '#difference']],
      qui: "**45 minutes en visio avec Simon Beros, sans commercial.** Vous recevez sous trois jours ouvrés une cartographie écrite.",
      reperes: [['Site ouvert', 'amploi.fr', '#difference'], ['En page 1 de Google', 'Desangles, peintre du Gers', '#trouve'], ['À faire chez vous', 'Cinq gestes gratuits', '#test'], ['Site vitrine', "2 000 € HT", '#prix']],
      sommaire: [['La démonstration', '#difference'], ['Page 1 de Google', '#trouve'], ['ChatGPT', '#ia'], ['Votre site', '#test'], ['Prix', '#prix'], ['Questions', '#questions']] },

    { id: 'reponse', fond: 'papier', 
      h2: "Votre site a trois lecteurs, et vous n'en voyez qu'un",
      reponse: "Un site web intelligent se fait comprendre de trois lecteurs : la personne qui cherche, Google, et une intelligence artificielle comme ChatGPT. Il s'affiche vite, dit en clair ce que fait l'entreprise, laisse entrer les robots et amène chaque demande à la bonne personne." },

    { id: 'difference', fond: 'sombre', 
      h2: 'Amploi.fr : un site rapide, qui se laisse lire',
      intro: "Amploi suit les visites médicales des salariés de grandes entreprises. Voici [sa page d'accueil](https://amploi.fr/) du 23 décembre 2026. Un visiteur la regarde ; Google et les robots la lisent.",
      geste: {
        invitation: 'Qui regarde la page ?',
        defaut: 'Prenez-moi',
        etiquettes: ["Ce qu'il en tire", "Ce qui l'arrête ailleurs"],
        choix: [
          { nom: 'Un visiteur', tire: 'Un titre, une phrase, deux boutons, sans attendre : 100 sur 100 dans PageSpeed Insights (5 octobre 2026).', arret: "Cinq secondes d'attente, comme chez Balzeo avant nous." },
          { nom: 'Google', tire: 'Un titre, « Amploi : Externalisation RH souveraine », une description, et une fiche avec logo, téléphone et adresses.', arret: "Une consigne « noindex » (ne pas afficher), posée pendant les travaux, puis oubliée." },
          { nom: "Un robot d'IA", tire: '789 mots, présents dès le chargement, et une description écrite pour chacune des 12 images.', arret: 'Une porte fermée, ou des tarifs enfermés dans une photo.' }] },
      rate: { voir: 'Voir un site raté', revenir: 'Revenir à Amploi', note: 'Exemple dessiné' },
      equipe: { h3: "Ce qu'Amploi en a tiré", p: "Une demande envoyée depuis le site arrive dans HubSpot, le logiciel des commerciaux, sans ressaisie. L'équipe publie en discutant avec un agent IA : douze heures de travail tiennent en une heure (notre estimation, décembre 2026). [Le projet en détail](/cas-clients/amploi), et [comment nous créons un site internet](/services/site-web-ia)." } },

    { id: 'trouve', fond: 'clair', 
      h2: 'Desangles Peinture est passé de la page 6 à la page 1 de Google',
      reperes: ['Page 6', 'Page 1'],
      texte: ["Dix semaines ont suffi à cet artisan du Gers, sur de nombreuses recherches locales (relevé en 2026). Le travail : une page par ville et par prestation, une fiche Google remise en ordre. Un marché plus disputé en demande davantage. [Le projet en détail](/cas-clients/desangles-peinture)"],
      citation: { texte: "On me trouve enfin sur Google quand on cherche un peintre dans le coin. Le site me ramène des demandes, ce qu'il ne faisait pas avant.", auteur: 'Desangles Peinture' },
      autre: "Cherchez « peintre Eauze » : sa fiche sort avec la carte. Pour « histoire montpellier », [Les Carnets de Montpellier](/cas-clients/les-carnets-de-montpellier) étaient dans les dix premiers en trois mois (relevé en 2026)." },

    { id: 'ia', fond: 'papier', 
      h2: 'Personne ne peut vous promettre une citation par ChatGPT',
      texte: ["**Nous préparons une porte ouverte et des réponses faciles à lire.** Un site qui refuse le robot de recherche d'OpenAI ne sort dans ChatGPT que comme simple lien ([documentation d'OpenAI](https://developers.openai.com/api/docs/bots), décembre 2026).",
        "**N'achetez pas un site pour son fichier llms.txt**, un résumé écrit pour les IA. Google dit ne pas s'en servir ([guide officiel](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=fr), 9 décembre 2026). Amploi et Balzeo en ont un, au cas où d'autres le liraient.",
        "**Commencez par noter ce que Google et ChatGPT répondent aujourd'hui sur votre métier.** Notre [référencement IA](/services/referencement-ia) part de ce relevé."] },

    { id: 'test', fond: 'pâle', 
      h2: 'Faites le tour de votre site ce soir, sur votre téléphone',
      intro: 'Un bon signe allume une ampoule, un mauvais fait tomber une lettre.',
      champ: { nom: "L'adresse de votre site", exemple: 'votredomaine.fr', secret: "Elle reste dans cette page tant que vous n'ouvrez aucun lien.", manque: 'Il manque la fin : « .fr », « .com »…' },
      table: { legende: 'Cinq contrôles gratuits à faire sur votre site', tetes: ['Le geste', 'Bon signe', 'Mauvais signe'], lignes: [
        ['Collez votre adresse dans [PageSpeed Insights](https://pagespeed.web.dev/)', '90 ou plus en performances, sur mobile', 'Moins de 50'],
        ['Cherchez « site:votredomaine.fr » dans Google', 'Vos métiers, avec des titres clairs', "L'accueil seul, ou de vieilles pages"],
        ['Ouvrez votredomaine.fr/robots.txt, vos consignes aux robots', 'Quelques lignes, et le plan du site', '« Disallow: / » tout seul : les robots restent dehors'],
        ['Envoyez une demande par votre formulaire', 'La bonne personne la reçoit', 'Elle dort dans une boîte commune'],
        ['Faites changer une phrase', "Quelqu'un chez vous s'en charge dans la journée", 'Il faut un devis'],
      ],
        note: "Seuils : [aide de PageSpeed Insights](https://developers.google.com/speed/docs/insights/v5/about?hl=fr), 25 juillet 2025." },
      bilan: { h3: 'Votre bilan', noms: ['Vitesse', 'Pages dans Google', 'Porte aux robots', 'Demandes', 'Corrections'], vide: 'à regarder', bons: 'bon signe', mauvais: 'à revoir', parfait: "Cinq bons signes : gardez ce site, et votre argent.", copier: 'Copier mon bilan',
        audit: "L'audit suit ensuite une demande, de votre formulaire jusqu'à la personne qui la traite. Il mesure la vitesse sur votre site réel, et tranche : corriger ou refaire." },
      suite: "La [grille d'audit d'un site internet](/ressources/outils/grille-audit-site-internet) montre ce qui se répare.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: '45 minutes en visio, votre bilan sous les yeux. La cartographie dit par quoi commencer.' },

    { id: 'mesures', fond: 'papier', 
      h2: "Balzeo s'ouvre deux fois plus vite sur téléphone",
      texte: ["Cette boutique de gourdes s'ouvrait en 5,2 secondes. Depuis son passage à WordPress, c'est 2,4 (Google PageSpeed, relevé du 10 avril 2026). La maintenance est tombée de 500 à 80 € par mois. [Le relevé avant et après](/cas-clients/balzeo)",
        "**Un site neuf, nous l'écrivons en code**, comme celui d'Amploi : votre équipe le modifie en parlant à un assistant IA. Un WordPress qui vous convient se garde."],
      citation: { texte: 'Le site est enfin rapide, en dessous de 3 secondes, la navigation est agréable et je gère tout moi-même.', auteur: 'Le fondateur de Balzeo' } },

    { id: 'prix', fond: 'clair', 
      h2: "Un site vitrine coûte 2 000 € HT, prix fixe",
      lignes: [
        ["Un site vitrine", "2 000 € HT", "5 pages, une maquette, deux tours de retouches, un formulaire, la mesure d'audience. Page de plus : 150 € HT. Lien avec votre logiciel commercial : 500 € HT."],
        ["Ensuite, la maintenance", "Dès 79 € HT par mois", "Sans engagement. Le forfait comprend 30 € de frais d'hébergement par mois, assez pour la plupart des projets. Au-delà, vous payez le coût réel, sans marge."]],
      note: `Pas de forfait si vous reprenez l'hébergement. Un site WordPress garde son hébergeur. Vous fournissez textes, images et nom de domaine, à votre nom ; pour ${euros(OPTIONS.contenu)} HT par page, nous écrivons, illustrons et animons. Boutique ou site complet : [tous nos tarifs](/tarifs).`,
      etapes: [
        ['Cadrer', 'Ce que vos clients cherchent, la page qui leur répond.'],
        ['Construire', "Vitesse et lecture par Google contrôlées avant l'ouverture."],
        ['Mesurer', "L'audience suivie, et une session pour apprendre à publier."]] },

    { id: 'questions', fond: 'papier', 
      h2: 'Avant de toucher à votre site : cinq réponses',
      questions: [
        { q: 'Vais-je perdre ma place sur Google si je refais mon site ?', r: ["Pas durablement, si chaque ancienne adresse renvoie vers la nouvelle. La migration de Balzeo a gardé le contenu, les fiches produits et les adresses. Le guide : [refonte de site internet](/ressources/guides/refonte-site-internet)."] },
        { q: 'Faut-il refaire tout le site ?', r: ["Seulement si sa structure bloque votre équipe. Sinon, nous corrigeons d'abord l'existant, sans refaire le design."] },
        { q: 'Un site intelligent, est-ce un site avec un chatbot ?', r: ["Pas forcément. Sous une dizaine de demandes par semaine, une FAQ à jour suffit. Au-delà, un [agent de service client](/services/agent-support-client) répond d'après vos documents."] },
        { q: 'En combien de temps le site est-il construit ?', r: ['Le délai est écrit sur votre bon de commande. Repères : 6 semaines pour Amploi, 8 pour Balzeo. Il dépend surtout du jour où arrivent vos textes et vos photos.'] },
        { q: 'Faut-il connaître le référencement pour gérer le site ?', r: ["Pas pour modifier vos pages : une interface simple suffit. En écrire chaque mois est un autre travail, à garder ou à nous confier : [le référencement au mois](/services/seo-geo-contenu)."] }] },

    { id: 'suites', fond: 'pâle', 
      h2: 'Trois pages pour préparer votre site',
      portes: [
        { metier: 'sites', type: 'Outil', titre: "Grille d'audit de site internet", raison: 'Pour trancher, une fois les cinq gestes faits.', href: '/ressources/outils/grille-audit-site-internet' },
        { metier: 'sites', type: 'Guide', titre: "Le cahier des charges d'un site internet", raison: 'Dix rubriques, et un exemple à copier.', href: '/ressources/guides/cahier-des-charges-site-internet' },
        { metier: 'sites', type: 'Comparatif', titre: 'GEO ou SEO : où investir', raison: 'Google ou ChatGPT, quand il faut choisir.', href: '/ressources/comparatifs/geo-vs-seo' }] },

    { id: 'cloture', fond: 'sombre', 
      h2: 'Faisons le tour du vôtre ensemble',
      texte: ["Choisissez un créneau, vous recevez le lien de la visio. Voici [ce que l'audit d'un site regarde](/audit-ia-pme#site-web-logiciel).", "Notre avis sera net : corriger, refaire, ou ne rien toucher."],
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: 'Audit gratuit de 45 minutes en visio, puis un ou deux chantiers classés, par écrit.',
      qui: 'Appel direct avec Simon, sans commercial.',
      maj: 'Page mise à jour le 24 décembre 2026 par [Simon Beros](/equipe/simon-beros).' },
  ],
};
