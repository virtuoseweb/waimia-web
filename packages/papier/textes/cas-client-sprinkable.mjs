// textes/cas-client-sprinkable.mjs : /cas-clients/sprinkable-airess. Deuxième contenu du modèle « cas client » (le premier, textes/cas-client.mjs, raconte Amploi depuis la version 7).
// Copie du module de la version 6, à deux corrections près (24/12/2026) : les cartes Balzeo et Les Carnets, et leurs faits, suivent les décisions du 24/12/2026.
// Idée de la page : trois mots techniques deviennent clairs dès qu'on leur pose la bonne question. Le lecteur en fait l'expérience sur un métier qui n'est pas le sien, puis il pense au sien.
// En arrivant, le lecteur pense : « encore une agence qui affiche des logos ; mon métier, elle n'y comprendra rien ». En partant : « en deux minutes j'ai compris un métier dont j'ignorais tout ; il saura expliquer le mien ».
// Une seule action : réserver l'audit gratuit.
//
// Ses objections, dans l'ordre où elles viennent, et la section qui lève chacune :
//   « Est-ce un vrai client ? Qu'avez-vous fait, vous ? »       heros, realise
//   « Ce métier ne me dit rien »                                metier
//   « Le mien est technique, ils n'y comprendront rien »        metier (la preuve), questions[2] (la réponse)
//   « Un site, et un blog en plus ? »                           decision
//   « Puis-je le voir ? »                                       voir
//   « Est-ce que ça a marché ? »                                mesure (dit une seule fois, avec ce que cela change), puis realisations
//   « Et le mien, combien ? Et si vous disparaissez ? »         prix (un seul prix : la grille des sites vit sur Tarifs)
//   « Ce sera long », « vous allez tout me faire refaire »      questions[3] et [4]
//
// Modèle : identifiants et ordre valent pour tous les cas. Une section sans matière disparaît ; aucun cadre vide, aucune ligne « non communiqué ».
//   Obligatoire : client et accord écrit, secteur, ce qui a été livré, qui signe et quand ; pour « voir », une adresse contrôlée le jour même (200, certificat valide) et une capture réelle ;
//                 pour « metier », trois notions du métier du client, deux ou trois phrases chacune, avec leur source.
//   Avec repli  : « decision », le choix qui a compté et sa raison ; sinon la section tombe. « mesure », valeur, avant, après, outil et date ; en partie mesuré, les deux moitiés ; rien de mesuré, la version ci-dessous, une seule fois, et une mesure proposée par manque avoué.
//   Si vide, on retire : durée, citation (accord écrit, nom et fonction), seconde capture. Projet interne : provenance « Projet interne », et pas un mot sur un client.
import { duSite, euros } from '../donnees/code.mjs';
const { WEB_PRICING_EUR: { extra: OPTIONS } } = await duSite();
export default {
  page: { modele: 'cas-client', route: '/cas-clients/sprinkable-airess', requete: 'sprinkable', title: 'Sprinkable et Airess : site et blog protection incendie' },

  // Versés à la fiche, section 6, avec leur source. Rien d'autre n'entre dans la page.
  faits: [
    ["Site vitrine : 2 000 € HT, prix fixe ; une page de plus 150 € HT ; relier le CRM 500 € HT. La grille complète des sites est sur la page Tarifs", "décision du 23/12/2026"],
    ["Compris dans un site vitrine : 5 pages, un formulaire, la mesure d'audience, deux séries de retours, une session pour apprendre à publier", 'src/content/services/site-web-ia/wordpress.json, sections[11].tiers[0] et sections[6].items[5]'],
    ["Entretien d'un site dès 79 € HT par mois, facultatif", 'src/data/pricing.ts, WEB_PRICING_EUR ; textes/tarifs.mjs ; wordpress.json, faq_fr[3]'],
    ["Site du groupe Sprinkable fait « de A à Z » par nous ; « mise en place du blog structuré du site » d'Airess, dont Sprinkable est la « maison mère »", "liste des réalisations fournie par Simon le 19/11/2026, publiée sur son ancien site : dépôt sitewebastro, origin/main, src/data/realisations.ts:45-54, lu le 24 décembre 2026"],
    ["Le guide du blog est daté du 13 juin 2025", 'https://airess.net/blog/, lu le 22 décembre 2026 (fiche, section 6)'],
    ['Page relue et corrigée le 24 décembre 2026', 'date de la reprise des textes'],
    ["Le client peut reprendre le code, le modifier et le confier à quelqu'un d'autre ; les méthodes et composants réutilisables restent à Waimia", "décision du 23/12/2026"],
    ['Waimia a créé sous WordPress le site du groupe Sprinkable et le blog d’Airess ; ni la fréquentation ni les demandes ne sont mesurées', 'cases/sprinkable-airess.json, impact_fr et body_sections[0]'],
    ['Sprinkable annonce lui-même « plus de 20 ans » d’expérience dans la protection incendie et la logistique : une déclaration du client, écrite comme telle', 'sprinkable.com, lu le 22 décembre 2026 (../drive/fiches/cas-client.md, sections 4 et 6)'],
    ['Airess appartient au groupe Sprinkable : « Deux sites, un groupe », « Sprinkable est le groupe »', 'cases/sprinkable-airess.json, approachHeading_fr et faq_fr[1] ; sprinkable.com, « le Groupe Sprinkable […] avec des solutions comme Airess »'],
    ['Airess conçoit, installe et maintient sprinkler, RIA et colonnes incendie ; « expert francilien fondé en 2000 »', 'airess.net, méta description et menu, lu le 22 décembre 2026'],
    ['Nouveau palais de justice de Paris : sprinklers, RIA, colonnes sèches et humides, réalisés par Airess', 'https://airess.net/le-nouveau-palais-de-justice/, lu le 23 décembre 2026'],
    ['Bordeaux, parking des Salinières : protection incendie de la rénovation, après l’incendie de mai 2019 ; plus de 1 300 têtes de sprinkler sur cinq niveaux', 'https://airess.net/parking-salinieres-bordeaux/, lu le 23 décembre 2026'],
    ['Sprinkler, RIA, colonne sèche et humide : ce que c’est, où, qui s’en sert, quand (RIA à proximité des accès, colonne dans les escaliers)', 'INRS, brochure ED 990 « Incendie et lieu de travail », p. 52 à 55, et page « Évacuation, intervention et consignes de sécurité », lues le 22 décembre 2026'],
    ['Seules les têtes de sprinkler proches du feu s’ouvrent : « Les sprinkleurs se déclenchent un à un au-dessus du foyer d’incendie »', 'Fédération française des métiers de l’incendie, « Stop aux idées reçues sur le sprinkleur », 2021, https://www.ffmi.asso.fr/stop-aux-idees-recues-sur-le-sprinkleur-3/, lu le 23 décembre 2026 ; même fait dans le guide CNPP, FFA et ministère de l’Intérieur, avril 2017, p. 16'],
    ['La colonne évite aux pompiers de dérouler leurs tuyaux à travers les voies', 'https://airess.net/systeme-sprinkler/colonnes-incendie/, lu le 23 décembre 2026'],
    ['Le guide publié sur le blog dit à une entreprise ce que la réglementation lui demande, en cinq parties ; il ne parle pas des trois réseaux', 'https://airess.net/reglementation-securite-incendie-en-entreprise-le-guide-complet-2025/, lu le 22 décembre 2026'],
    ['Textes, photos, nom de domaine et extensions payantes à la charge du client', 'wordpress.json, sections[11].footnote_fr'],
    ['Mesure d’audience selon les règles de la CNIL ; une fiche CRM par demande, avec la page d’origine', 'site-web-ia.json, faq_fr[5] et sections[0] ; wordpress.json, sections[6].items[3]'],

    ['Pour et contre WordPress, repris mot pour mot', 'wordpress.json, sections[4]'],
    ['Ce que l’audit regarde sur un site : le trajet d’une demande, du formulaire à la personne qui la traite ; la plateforme ; la vitesse sur mobile. La refonte n’est jamais proposée par défaut', 'src/data/audit-ia-pme.ts:196-202'],
    ['Balzeo : vitesse relevée avec Google PageSpeed le 10 avril 2026 ; Les Carnets de Montpellier : 2 000 membres et plus de 4 000 inscrits à la lettre, décembre 2026 ; le site est gratuit', 'décisions du 24/12/2026'],
    ['Amploi, 6 semaines, du cadrage à la mise en ligne ; Balzeo, migration en 8 semaines, de 5,2 à 2,4 s sur mobile', 'cases/amploi.json, cases/balzeo.json'],
    ['Desangles Peinture, artisan dans le Gers : de la page 6 à la page 1 de Google sur de nombreux mots-clés locaux, en dix semaines', 'cases/desangles-peinture.json, contextStatement_fr'],
    ['Démonstration : le site d’Amploi, vu par un visiteur, par Google, puis par un robot d’IA', 'textes/demonstration.mjs, sections[2]'],
    ['Les deux visiteurs et leurs questions : un raisonnement, pas un fait du client', 'choix de rédaction, à partir de « Le premier dit qui est derrière ; le second montre le métier »'],
  ],

  sections: [
    { id: 'heros', fond: 'sombre', forme: 'scène',
      scene: 'Un entrepôt en coupe, avant le jour. L’eau quitte la conduite de la rue, monte et court sous le toit, au-dessus des rayonnages et d’une personne qui prépare une commande ; au premier plan, une tête de sprinkler, bulbe intact.',
      provenance: 'Projet réalisé par Waimia',
      h1: 'Sprinkable et Airess : site du groupe et blog de la protection incendie',
      lede: "Levez les yeux dans un entrepôt : l'eau attend sous le toit, dans des tuyaux que personne ne regarde. C'est le métier d'Airess, difficile à montrer, plus encore à expliquer. **Nous avons créé le site de son groupe, et le blog où une entreprise lit, avant d'appeler, ce que la réglementation lui demande.**",
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      prixTel: "Audit gratuit. Un site dès 2 000 € HT.",
      qui: '**Appel direct avec Simon, sans commercial.** 45 minutes en visio, puis un avis écrit : corriger votre site, le refaire ou le garder.',
      signe: 'Signé [Simon Beros](/equipe/simon-beros), mis à jour le 24 décembre 2026.',
      reperes: [['Client', 'Groupe Sprinkable et Airess', '#realise'], ['Livré', 'Un site et un blog, sous WordPress', '#realise'], ['Secteur', 'Industrie, protection incendie', '#metier'], ['À ouvrir', "Le blog d'Airess", '#voir']],
      sommaire: [['Trois réseaux', '#metier'], ['Site ou blog', '#decision'], ['Les mesures', '#mesure'], ['Prix', '#prix'], ['Questions', '#questions']] },

    { id: 'realise', fond: 'papier', forme: 'réponse, une seule adresse à ouvrir',
      scene: 'La conduite entre dans le bâtiment et se partage à la première vanne : une branche vers la façade, une autre vers l’atelier. Elles ne se rejoindront qu’en bas de page. Une seule adresse du client s’ouvre, celle du blog, plus bas ; le site du groupe est nommé, sans adresse ni lien.',
      h2: 'Sprinkable se présente, Airess explique : un site et un blog',
      reponse: "Waimia, agence IA à Bordeaux, a construit de A à Z le site WordPress du groupe Sprinkable, spécialiste de la protection incendie. Elle a aussi mis en place le blog d'Airess, qui installe sprinklers, colonnes incendie et RIA (robinets d'incendie armés). Ce blog explique aux entreprises la réglementation de la sécurité incendie.",
      suite: "Le blog s'ouvre plus bas. Pour parcourir un site entier, voyez [la démonstration d'amploi.fr](/demonstrations/site-web-intelligent). Vous avez déjà un WordPress ? [Le garder, le réparer ou partir](/services/wordpress)." },

    { id: 'metier', fond: 'clair', forme: 'coupe du bâtiment à toucher, trois réponses',
      scene: 'Le geste de la page. La coupe du bâtiment, comme un plan d’architecte, avec ses trois réseaux déjà lisibles ; en toucher un l’allume de la rue à son point d’arrivée et affiche sa réponse. Au téléphone, trois boutons au-dessus de la coupe ; sans script, les trois réponses se suivent.',
      h2: 'Sprinkler, RIA, colonnes incendie : qui agit quand un feu prend ?',
      intro: "Airess a posé ces trois réseaux d'eau au [nouveau palais de justice de Paris](https://airess.net/le-nouveau-palais-de-justice/). Pour s'y retrouver, une question aide plus que leurs noms.",
      geste: {
        invitation: 'Touchez un réseau',
        defaut: "Le sprinkler s'ouvre seul. Le RIA attend une main. La colonne attend les pompiers.",
        etiquettes: ['Qui agit', 'Où le voir'],
        choix: [
          { nom: 'Sprinkler', qui: 'La chaleur seule', ou: 'Sous le toit', p: "Un sprinkler est une tête d'arrosage fixée sous le plafond, fermée par une ampoule de verre ou un fusible. Quand un feu prend, la chaleur ouvre les têtes proches, et elles seules. L'eau éteint le feu ou le contient, même dans un bâtiment vide." },
          { nom: 'RIA', qui: 'Une personne sur place', ou: "Près d'une entrée", p: "Un RIA, ou robinet d'incendie armé, est un tuyau enroulé sur un dévidoir, raccordé à l'eau et terminé par une lance. La première personne qui voit un début d'incendie donne l'alarme, déroule le tuyau et arrose en attendant les secours." },
          { nom: 'Colonne incendie', qui: 'Les pompiers', ou: "Dans l'escalier", p: "Une colonne incendie est une conduite fixe qui monte dans un bâtiment, avec une prise à chaque niveau. Les pompiers y raccordent leurs tuyaux, au lieu de les dérouler depuis la rue. Sèche, elle attend leur eau ; humide, elle est déjà pleine." }] },
      chute: "Nous avons fait ce classement sans retirer un seul mot technique. Votre métier a sa question : elle se cherche avant la [création du site internet](/services/site-web-ia).",
      note: "Définitions d'après l'INRS, [« Incendie et lieu de travail »](https://www.inrs.fr/media.html?refINRS=ED%20990), et la Fédération française des métiers de l'incendie." },

    { id: 'decision', fond: 'papier', forme: 'titre à gauche, tableau à deux colonnes',
      scene: 'Section de lecture, rien ne bouge. Les deux branches de la conduite descendent de part et d’autre du tableau, une par colonne.',
      h2: "Deux visiteurs, deux questions : un site pour l'un, un blog pour l'autre",
      intro: ["Dans [l'industrie et la logistique](/secteurs/industrie-logistique), un acheteur compare les références devant son écran. S'il ne comprend pas ce que vous faites, il ne téléphone pas pour vous le dire.", "L'autre visiteur n'achète rien ce jour-là. Il a une obligation, et il veut savoir laquelle."],
      table: { legende: 'Site ou blog, selon le visiteur', tetes: ['Ce qui les sépare', 'Le site du groupe', 'Le blog de métier'], lignes: [
        ['La question du visiteur', '« Qui êtes-vous ? »', '« Suis-je en règle ? »'],
        ["Ce qu'il doit y trouver", 'Qui compose le groupe, et depuis quand', "La règle, et ce qu'elle lui demande"],
        ["Ce qui s'y publie", 'Quelques pages, stables', 'Un guide par question'],
      ] },
      conseil: { h3: "Vous n'avez peut-être pas besoin des deux", p: "Un blog se justifie quand vos clients reposent les mêmes questions et que quelqu'un, chez vous, a le temps d'y répondre. Sinon, un site bien rangé suffit : [le cahier des charges d'un site internet](/ressources/guides/cahier-des-charges-site-internet) aide à décider." } },

    { id: 'voir', fond: 'clair', forme: 'capture réelle en grand, cinq lignes à côté',
      scene: 'La capture réelle, seule image de la section, dans une fenêtre du bâtiment dont la conduite fait le tour. Pas de cadre pour l’autre site : son rôle est dit au-dessus, il n’y a rien à remplacer.',
      img: '/_blob/local-airess',
      h2: "Le blog d'Airess, en ligne : la sécurité incendie en cinq parties",
      intro: "Daté du 13 juin 2025, son guide suit les questions d'un chef d'entreprise. Vous le comprenez sans connaître le métier ? Il a fait son travail.",
      parties: ['Êtes-vous concerné ?', 'Le matériel obligatoire', 'La formation des salariés', 'Le registre et les rapports', 'Ce que vous risquez'],
      lien: '[Ouvrir airess.net/blog](https://airess.net/blog/)',
      legende: "Capture réelle du blog d'Airess.",
      alt: "Page Blog du site d'Airess",
      appel: 'Ouvrons votre site ensemble.',
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: '45 minutes en visio. Nous suivons une demande, du formulaire à la personne qui la traite. Vous recevez le relevé par écrit.' },

    { id: 'mesure', fond: 'sombre', forme: 'le bulbe et ses deux moitiés',
      scene: 'Le grand moment. Le bulbe occupe l’écran et se fend en deux au défilement : une moitié pleine de liquide, une moitié de verre vide ; elles s’écartent pour laisser lire les deux mesures, une par manque. Ni compteur, ni flèche.',
      h2: 'Avant de signer un site, faites écrire deux mesures',
      moities: [
        { h3: 'Ce qui existe', l: ['Le site du groupe, le blog du spécialiste.', 'Un guide que chacun peut ouvrir et juger.'] },
        { h3: "Ce qui n'est pas mesuré", l: ['Les visites.', 'Les demandes reçues.'] }],
      exiger: { h3: 'Ce que cela change pour vous',
        l: [['Les visites', "La mesure d'audience est comprise dans nos sites, selon les règles de la CNIL."], ['Les demandes', "Relié à votre CRM, le logiciel qui suit vos clients, le formulaire crée une fiche par demande, avec sa page d'origine."]],
        p: "Exigez ces deux lignes, de nous comme d'un autre. Sans elles, personne ne saura si votre site a servi." },
      suite: 'Des chiffres, [trois autres réalisations en publient](#realisations).' },

    { id: 'prix', fond: 'papier', forme: 'tableau de prix, puis pour et contre',
      scene: 'Rien ne bouge, et aucun prix ne s’anime. Une vanne à deux positions, posée entre la colonne « Compris » et la colonne « En plus ».',
      h2: 'Votre site vitrine : 2 000 € HT, prix fixe',
      table: { legende: 'Un site vitrine à 2 000 € HT', tetes: ['Poste', 'Compris', 'En plus'], lignes: [
        ['Les pages', '5 pages et un formulaire', 'Une page de plus : 150 € HT'],
        ['Les mesures', 'Les visites', 'Les demandes, dans votre CRM : 500 € HT'],
        ['Le contenu', 'Deux séries de retours', `Écrit et illustré par nous : ${euros(OPTIONS.contenu)} HT par page`],
        ['La suite', 'Une session pour apprendre à publier', "L'entretien, facultatif : dès 79 € HT par mois"],
      ], note: "Un site neuf est maintenant écrit en code : votre équipe le modifie en parlant à un assistant IA. Vous fournissez les textes, les images et le nom de domaine. Boutique ou site complet : [tous nos tarifs](/tarifs)." },
      pour: { h3: 'Gardez votre WordPress quand', l: ['Votre équipe le connaît et publie souvent : articles, actualités, pages.', 'Ses extensions font le travail : réservation, adhésion, multilingue, annuaire.'] },
      contre: { h3: 'Quittez-le quand', l: ["Personne ne fait les mises à jour, et vous refusez toute maintenance : il vieillira mal."] },
      suite: "Notre [maintenance de site web](/services/maintenance-growth) s'arrête quand vous voulez. Un autre prestataire peut reprendre le site." },

    { id: 'questions', fond: 'clair', forme: 'portrait de Simon à gauche, questions à droite',
      scene: 'Rien ne bouge. Le portrait de Simon, et la conduite qui descend dans la marge vers la dernière section.',
      h2: 'Vos questions sur Sprinkable, Airess et votre propre site',
      questions: [
        { q: "Qu'est-ce que Sprinkable ?", r: ["Sprinkable est un groupe de la protection incendie et de la logistique, maison mère d'Airess. Sur son site, en décembre 2026, il annonce plus de 20 ans d'expérience."] },
        { q: 'Qui est Airess ?', r: ["Airess est le spécialiste de la protection incendie du groupe Sprinkable, « expert francilien fondé en 2000 » selon son site. À Bordeaux, il a posé plus de 1 300 têtes de sprinkler au parking des Salinières, rénové après l'incendie de 2019."] },
        { q: "Mon métier est très technique : saurez-vous l'expliquer ?", r: ["Oui, si vous nous le racontez. Les mots viennent de vous ; nous les rangeons comme un donneur d'ordre les cherche : capacités machine, tolérances, matières, certifications."] },
        { q: 'Combien de temps faut-il pour créer un site ?', r: ["Le délai est écrit dans votre devis. Deux repères : six semaines pour [Amploi](/cas-clients/amploi), huit pour la migration de Balzeo. Des textes et des photos en retard l'allongent."] },
        { q: 'Faut-il refaire notre site actuel ?', r: ["Pas par défaut : si sa structure tient, il se corrige. La [grille d'audit de site internet](/ressources/outils/grille-audit-site-internet) vous fait trancher seul. S'il faut refaire, lisez d'abord [le guide de la refonte de site internet](/ressources/guides/refonte-site-internet)."] }] },

    { id: 'realisations', fond: 'papier', forme: 'trois captures réelles, le chiffre dans le titre',
      scene: 'Trois fenêtres du bâtiment, trois captures réelles (local-balzeo, local-desangles, local-carnets). La conduite les dessert l’une après l’autre et chacune s’éclaire à son passage.',
      h2: 'Trois autres sites, chacun avec son chiffre',
      portes: [
        { metier: 'sites', type: 'Boutique WordPress', titre: 'Balzeo : de 5,2 à 2,4 secondes sur mobile', raison: 'Deux fois plus vite, selon Google PageSpeed (10 avril 2026).', href: '/cas-clients/balzeo' },
        { metier: 'sites', type: 'Site d\'artisan', titre: 'Desangles : page 6, puis page 1 de Google', raison: "Un peintre du Gers, en dix semaines (relevé en 2026).", href: '/cas-clients/desangles-peinture' },
        { metier: 'sites', type: 'Média WordPress', titre: 'Les Carnets : 2 000 membres', raison: "Le média gratuit d'un historien ; sa lettre a plus de 4 000 inscrits (décembre 2026).", href: '/cas-clients/les-carnets-de-montpellier' }] },

    { id: 'audit', fond: 'sombre', forme: 'portrait, bouton, dernière tête de sprinkler',
      scene: 'Le fil arrive au bout et change d’état : les deux branches se rejoignent, le bulbe cède, et l’eau tombe, large et calme, dans l’entrepôt au petit jour. Ce que personne ne voyait en haut de page se voit ; ni flamme, ni fumée.',
      h2: 'Un site technique à rendre lisible ?',
      texte: ["Choisissez un créneau. Apportez l'adresse de votre site, et le mot de votre métier que vous réexpliquez à chaque rendez-vous. Nous commencerons par lui.", "Viennent ensuite la plateforme et la vitesse sur mobile. À la fin, vous savez quoi corriger, et si le site est à refaire."],
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ["Comment se passe l'audit", '/audit-ia-pme#site-web-logiciel']],
      mention: 'Audit gratuit de 45 minutes en visio. Vous recevez sous trois jours ouvrés une cartographie écrite, avec un ou deux chantiers classés.',
      qui: 'Appel direct avec Simon, sans commercial.' },
  ],
};
