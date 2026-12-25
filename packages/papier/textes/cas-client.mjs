import { duSite, euros } from '../donnees/code.mjs';
const { WEB_PRICING_EUR: { extra: OPTIONS } } = await duSite();
export default {
  page: { modele: 'cas-client', route: '/cas-clients/amploi', requete: 'amploi', title: 'Amploi : site Astro livré en 6 semaines, PageSpeed 100/100' },


  sections: [
    { id: 'heros', fond: 'clair', 
      provenance: 'Projet réalisé par Waimia',
      h1: 'Chez Amploi, personne ne recopie les demandes du site',
      lede: "Amploi suit les visites médicales et la paie de grandes entreprises. Quand l'une d'elles remplit le formulaire d'amploi.fr, sa demande s'inscrit seule dans le logiciel de l'équipe. **Nous avons livré ce site en six semaines.**",
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      prixTel: "Audit gratuit. Un site dès 2 000 € HT.",
      qui: '**Appel direct avec Simon, sans commercial.** 45 minutes en visio, puis sa réponse par écrit : corriger votre site, le refaire ou le garder.',
      signe: 'Signé [Simon Beros](/equipe/simon-beros), ingénieur en systèmes IA, mis à jour le 24 décembre 2026.',
      reperes: [['Livré en', 'Six semaines', '#realise'], ['À ouvrir', 'amploi.fr', 'https://amploi.fr'], ['Au test de Google', '100 sur 100', '#mesure'], ['Un site chez vous', 'Dès 2 000 € HT', '#prix']],
      appui: 'Appuyer sur le bouton rouge',
      sommaire: [['Le site', '#voir'], ['Qui fait quoi', '#metier'], ['Les mesures', '#mesure'], ['Prix', '#prix'], ['Questions', '#questions']] },

    { id: 'realise', fond: 'sombre', 
      h2: "En six semaines : un site, un chemin pour les demandes, un agent qui publie",
      reponse: "[Waimia, agence IA](/) à Bordeaux, a construit le site d'Amploi, entreprise adaptée de Beauvais et de Cergy. Chaque demande s'inscrit seule dans HubSpot, son CRM : le logiciel où l'équipe suit ses clients. Un agent Claude, l'IA d'Anthropic, écrit et met en ligne les textes que l'équipe lui confie.",
      attentes: { tetes: ["Ce qu'Amploi attendait", "Ce qu'elle a reçu"], lignes: [
        ['Un site à la hauteur de ses clients', "Des pages que l'équipe compose à la souris"],
        ['Des demandes ni recopiées, ni perdues', 'Un formulaire relié à HubSpot'],
        ['Être comprise des moteurs et des assistants IA', "Une fiche d'identité écrite pour eux"],
      ] },
      suite: "Fait avec Astro, qui prépare les pages à l'avance, et TinaCMS, l'éditeur de l'équipe : c'est du [développement web sur mesure](/services/sur-mesure-headless)." },

    { id: 'voir', fond: 'clair', 
      img: '/_blob/local-amploi-accueil',
      h2: 'amploi.fr est en ligne : ouvrez-le et jugez vous-même',
      intro: 'Cinq choses à regarder en descendant.',
      parties: ['Le bouton rouge mène à un formulaire de six champs', 'Les clients se montrent avant tout discours', 'Qui est Amploi, depuis quand, et où', "Un bloc par service, que l'équipe déplace à la souris", 'VigiScope, sa plateforme, a sa propre couleur'],
      lien: '[Ouvrir amploi.fr](https://amploi.fr)',
      legende: 'Capture réelle du 24 décembre 2026.',
      alt: "Page d'accueil du site d'Amploi" },

    { id: 'metier', fond: 'papier', 
      h2: "Une demande, un article, une correction : qui s'en charge chez Amploi ?",
      intro: "Un site reçoit, publie et se corrige. Chez Amploi, rien de tout cela ne passe par nous.",
      geste: {
        invitation: 'Faites partir un envoi',
        defaut: '',
        etiquettes: ['Qui agit', 'Où cela arrive'],
        choix: [
          { nom: 'Une demande', qui: 'Le formulaire, seul', ou: 'Dans HubSpot', p: "Le formulaire transmet chaque demande. L'équipe n'a plus qu'à répondre." },
          { nom: 'Un article', qui: 'Un agent Claude', ou: 'Sur le site', p: "L'équipe lui explique ce qu'elle veut dire. Il écrit en suivant nos consignes, enregistre, et le site se met à jour." },
          { nom: 'Une correction', qui: "Quelqu'un de l'équipe", ou: 'Dans la page', p: "Les blocs se déplacent à la souris. Personne n'appelle un développeur pour changer une phrase." }] },
      chute: "Chez vous, commencez par la tâche qui revient le plus souvent : [automatiser votre CRM](/services/crm-scoring-routing), [mettre Claude au travail](/services/integration-claude), ou piloter l'agent vous-même avec [la formation Claude Code](/formations/claude-code).",
      appel: 'Ouvrons votre site ensemble.',
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: '45 minutes en visio. Nous suivons une demande, du formulaire à la personne qui la traite. Vous recevez par écrit ce que nous trouvons.' },

    { id: 'mesure', fond: 'sombre', 
      h2: 'Mesuré : la vitesse. Pas encore compté : les demandes',
      moities: [
        { h3: 'Mesuré par Google', l: ['Performances', 'Accessibilité', 'Bonnes pratiques', 'Référencement'], v: '100', de: 'sur 100' },
        { h3: 'Pas encore compté', l: ['Les demandes reçues par le site', 'Les citations par les assistants IA'] },
        { h3: 'Estimé par nous', l: ["Douze heures de publication tiennent en une heure de discussion avec l'agent (notre estimation, décembre 2026)."], v: '1 h', de: 'pour 12 h' }],
      outil: { p: "Google [PageSpeed](/sources-methodologie) Insights, page d'accueil, mobile et ordinateur, 5 octobre 2026. En 4G lente, la page commence à s'afficher en 1,1 seconde.", lien: '[Refaire le test sur amploi.fr](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Famploi.fr%2F)', img: ['/_blob/local-pagespeed-mobile', '/_blob/local-pagespeed-ordinateur'], alt: "Rapport de Google pour amploi.fr, quatre notes de 100", vues: ['Rapport mobile', 'Rapport ordinateur'] },
      exiger: { h3: 'Ce que cela change pour vous',
        l: [['La vitesse', "Demandez un rapport daté, sur votre adresse. Le test est gratuit."], ['Les demandes', "Faites-les compter. Relié à votre CRM, le formulaire note la page d'où elles partent."]],
        p: "Exigez ces deux lignes, de nous comme d'un autre. Sans elles, personne ne saura si votre site a servi." },
      suite: 'Un rang dans Google, des inscrits : [trois autres chiffres de clients](#realisations).' },

    { id: 'decision', fond: 'papier', 
      h2: 'Site codé ou WordPress : demandez-vous qui va publier',
      intro: ["Un site neuf, nous l'écrivons en code ; un site WordPress qui vous convient se garde. Chez Amploi, un agent écrit et met en ligne : les pages sont donc des fichiers, qu'il ouvre et corrige. [WordPress](/services/wordpress) est pensé pour quelqu'un assis devant son éditeur."],
      table: { legende: 'Site codé ou WordPress, selon qui publie', tetes: ['Ce qui les sépare', 'Un site codé, comme Amploi', 'Un site WordPress'], lignes: [
        ['Qui publie', "Un agent Claude, ou l'équipe à la souris", 'Votre équipe, si elle le connaît déjà'],
        ['Son point fort', "Des pages préparées à l'avance, qui s'ouvrent vite", 'Des extensions éprouvées : réservation, annuaire, adhésion'],
        ["Ce qu'il demande", "Des consignes écrites pour l'agent", "Quelqu'un pour les mises à jour"],
      ] },
      conseil: { h3: "Vous n'avez peut-être besoin ni de l'un ni de l'autre", p: "Si la structure de votre site tient, il se corrige. Tranchez seul avec [la grille d'audit de site internet](/ressources/outils/grille-audit-site-internet), ou lisez [le guide de la refonte](/ressources/guides/refonte-site-internet)." } },

    { id: 'prix', fond: 'clair', 
      h2: 'Chez vous : un site dès 2 000 € HT, et le prix de chaque pièce',
      table: { legende: 'Le prix HT de chaque pièce', tetes: ['La pièce', 'Ce que vous recevez', 'Prix HT'], lignes: [
        ['Le site vitrine', "5 pages, un formulaire, la mesure d'audience", '2 000 €, prix fixe'],
        ['Une page de plus', "Quand cinq ne suffisent pas", '150 €'],
        ['Le lien vers votre CRM', "Chaque demande s'y inscrit seule", '500 €'],
        ["L'agent qui publie", 'Mise en service et formation comprises', 'Dès 2 000 €, sur devis'],
        ["L'entretien du site, facultatif", "30 € d'hébergement compris", "Dès 79 € par mois, 99 € avec l'agent"],
      ], note: `Le budget d'Amploi n'est pas publié. Le nom de domaine reste à votre charge, comme les textes et les images, sauf à nous les confier : ${euros(OPTIONS.contenu)} HT par page. Pour une boutique : [tous nos tarifs](/tarifs).` },
      pour: { h3: 'Prenez un site codé quand', l: ['Vous voulez publier en parlant à un agent.', 'Vos clients vous cherchent sur leur téléphone.'] },
      contre: { h3: 'Évitez le site codé quand', l: ["Votre équipe tient bien son WordPress et publie souvent : gardez-le."] },
      suite: "Le délai est écrit sur votre bon de commande ou votre devis. Vous pouvez reprendre le code, le modifier et le confier à quelqu'un d'autre ; l'entretien s'arrête quand vous voulez." },

    { id: 'questions', fond: 'papier', 
      h2: 'Vos questions sur Amploi, son agent et votre propre site',
      questions: [
        { q: "Qu'est-ce qu'Amploi ?", r: ["Amploi est une entreprise adaptée et une SCIC, société coopérative d'intérêt collectif, à Beauvais et à Cergy. Depuis 2010, elle suit les obligations RH de grandes entreprises : visites médicales, paie, données. Sa plateforme, VigiScope, suit plus de 85 000 salariés selon amploi.fr."] },
        { q: 'Un agent peut-il publier une erreur en notre nom ?', r: ["Oui, comme une personne pressée. Il suit donc des consignes écrites, et chaque version du site est gardée : la précédente se remet en place. Chez vous, il peut attendre votre accord avant de publier."] },
        { q: 'Faut-il HubSpot pour relier un formulaire ?', r: ["Non. Simon a déjà relié HubSpot, Pipedrive et Odoo. Pour un autre logiciel, nous vérifions avant tout devis qu'il accepte les connexions."] },
        { q: 'Les assistants IA citent-ils Amploi ?', r: ["Nous ne le savons pas encore. Le site porte une description que les moteurs savent lire (schema.org) et un fichier pour les assistants (llm.md), dont Google dit ne pas avoir besoin. La démonstration montre [ce que les assistants IA lisent](/demonstrations/site-web-intelligent) sur ces pages. Pour les vôtres, voyez notre [référencement IA](/services/referencement-ia)."] },
        { q: 'Peut-on parler à ce client ?', r: ["Vous voulez l'avis d'un client ? Demandez-le à Simon : il lui pose la question, puis vous met en relation."] }] },

    { id: 'realisations', fond: 'sombre', 
      h2: 'Trois autres sites, chacun avec son chiffre',
      portes: [
        { metier: 'sites', type: 'Boutique WordPress', titre: 'Balzeo : de 5,2 à 2,4 secondes sur mobile', raison: 'Deux fois plus vite, selon Google PageSpeed (10 avril 2026).', href: '/cas-clients/balzeo' },
        { metier: 'sites', type: 'Site d\'artisan', titre: 'Desangles : page 6, puis page 1 de Google', raison: "Un peintre du Gers, en dix semaines (relevé en 2026).", href: '/cas-clients/desangles-peinture' },
        { metier: 'sites', type: 'Média WordPress', titre: 'Les Carnets : 2 000 membres', raison: "Le média gratuit d'un historien ; sa lettre a plus de 4 000 inscrits (décembre 2026).", href: '/cas-clients/les-carnets-de-montpellier' }] },

    { id: 'audit', fond: 'sombre', 
      h2: 'Et chez vous, où vont les demandes du site ?',
      adresse: 'votre-site.fr',
      texte: ["Apportez l'adresse de votre site et le nom de la personne qui répond aux demandes : nous refaisons le chemin entre les deux.", "Viennent ensuite la plateforme et la vitesse sur mobile. Vous saurez quoi corriger, et si le site est à refaire."],
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ["Comment se passe l'audit", '/audit-ia-pme#site-web-logiciel']],
      mention: 'Audit gratuit de 45 minutes en visio. Vous recevez sous trois jours ouvrés une cartographie écrite, avec un ou deux chantiers classés.',
      qui: 'Appel direct avec Simon, sans commercial.' },
  ],
};
