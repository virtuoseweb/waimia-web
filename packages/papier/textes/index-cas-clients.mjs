import cat from '../donnees/catalogue.json' with { type: 'json' };

const ETIQUETTE = { realise: 'Projet réalisé', cours: 'Projet en cours', interne: 'Projet interne', ailleurs: 'Cas documenté, non réalisé par Waimia' };
const ETAT = {
  amploi: 'realise', 'les-carnets-de-montpellier': 'realise', 'desangles-peinture': 'realise', balzeo: 'realise', createca: 'realise', 'inbound-value': 'realise', 'sprinkable-airess': 'realise',
  'brow-x-professionnel': 'cours', 'izakaya-marrakech': 'cours',
  'waimia-os': 'interne', virtuoseos: 'interne', 'prototypes-internes': 'interne',
  'uklash-gorgias': 'ailleurs', 'cabau-gorgias': 'ailleurs', 'bella-sante-tidio': 'ailleurs', 'klarna-openai': 'ailleurs',
  'asartis-dext': 'ailleurs', 'eurex-dext': 'ailleurs', 'envie-autonomie-lucca': 'ailleurs', 'murfy-spendesk': 'ailleurs',
  'le-roy-logistique-lucca': 'ailleurs', 'sipa-automobiles-lucca': 'ailleurs', 'claranet-heyteam': 'ailleurs', 'ibm-askhr': 'ailleurs',
};
const NOTRES = cat.filter((c) => c.genre === 'cases' && !c.noindex).map((c) => c.slug), AILLEURS = Object.keys(ETAT).filter((s) => ETAT[s] === 'ailleurs');
const de = (...etats) => [...NOTRES, ...AILLEURS].filter((s) => etats.includes(ETAT[s])); const N = { total: NOTRES.length + AILLEURS.length, notres: NOTRES.length, ailleurs: AILLEURS.length, realise: de('realise').length, cours: de('cours').length, interne: de('interne').length };
const L = (n) => ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt'][n] || String(n); const M = (n) => L(n)[0].toUpperCase() + L(n).slice(1);
const etq = (s) => ETIQUETTE[ETAT[s]]; const ligne = (s, o) => [s, { etiquette: etq(s), ...o }];

const f = (t, mot, dit, ...slug) => ({ t, mot, dit, slug });
const FACETTES = [
  { nom: 'Votre métier', court: 'Métier', choix: [
    f('Artisan', 'Oui.', 'Un peintre du Gers, avec une page par ville et par prestation.', 'desangles-peinture'),
    f('Boutique', 'Oui.', 'Une boutique de gourdes. Et un agent IA, en test en conditions réelles.', 'balzeo', 'brow-x-professionnel', 'uklash-gorgias', 'cabau-gorgias'),
    f('Restaurant', 'En cours.', 'Un site en trois langues, encore en version de présentation.', 'izakaya-marrakech'),
    f('Santé', 'Oui.', "Les visites médicales des salariés, et un centre d'art-thérapie.", 'amploi', 'createca', 'bella-sante-tidio', 'envie-autonomie-lucca'),
    f('Culture', 'Oui.', "Un média d'histoire locale, et un centre qui forme à l'art-thérapie.", 'les-carnets-de-montpellier', 'createca'),
    f('Services', 'Oui.', 'Amploi, et une agence de rendez-vous commerciaux, Inbound Value.', 'amploi', 'inbound-value'),
    f('Industrie', 'Oui.', 'Un groupe de protection incendie, et ses deux sites.', 'sprinkable-airess', 'le-roy-logistique-lucca', 'sipa-automobiles-lucca', 'murfy-spendesk'),
    f('Comptable', 'Pas encore.', "Rien chez nous. Deux cabinets l'ont fait avec un logiciel existant.", 'asartis-dext', 'eurex-dext'),
    f('Informatique', 'Pas encore.', "Rien chez nous. Klarna, IBM et Claranet l'ont fait sans nous.", 'klarna-openai', 'ibm-askhr', 'claranet-heyteam'),
  ] },
  { nom: 'Votre besoin', court: 'Besoin', choix: [
    f('Répondre aux clients', 'En test.', 'Un agent IA est en test en conditions réelles chez Brow.X.', 'brow-x-professionnel', 'uklash-gorgias', 'cabau-gorgias', 'bella-sante-tidio', 'klarna-openai'),
    f('Être trouvé, vendre', 'Oui.', 'Six projets livrés, du peintre à la boutique de gourdes.', 'amploi', 'les-carnets-de-montpellier', 'desangles-peinture', 'balzeo', 'createca', 'sprinkable-airess', 'izakaya-marrakech'),
    f('Écrire et publier', 'Oui.', "Trois clients publient avec l'aide d'un agent IA.", 'amploi', 'createca', 'les-carnets-de-montpellier'),
    f('Saisir des factures', 'Pas encore.', 'Rien chez nous. Quatre entreprises ont pris un logiciel existant.', 'asartis-dext', 'eurex-dext', 'envie-autonomie-lucca', 'murfy-spendesk'),
    f('Aider les salariés', 'Pas encore.', "Rien chez nous. Quatre entreprises l'ont fait sans nous.", 'le-roy-logistique-lucca', 'sipa-automobiles-lucca', 'claranet-heyteam', 'ibm-askhr'),
  ] },
  { nom: 'Type de projet', court: 'Type', choix: [
    f('Site', 'Oui.', 'Cinq projets livrés, et un restaurant en version de présentation.', 'amploi', 'les-carnets-de-montpellier', 'desangles-peinture', 'createca', 'sprinkable-airess', 'izakaya-marrakech'),
    f('Boutique en ligne', 'Oui.', 'Une marque de gourdes change sa boutique elle-même, sans technicien.', 'balzeo'),
    f('Agent IA', 'Oui.', "Chez Createca, il prépare, attend l'accord de l'équipe, puis publie.", 'amploi', 'les-carnets-de-montpellier', 'createca', 'brow-x-professionnel', 'waimia-os', 'uklash-gorgias', 'cabau-gorgias', 'bella-sante-tidio', 'klarna-openai', 'ibm-askhr'),
    f('Outil sur mesure', 'Oui.', 'Un outil relié à une IA, chez Inbound Value. Trois autres sont à nous.', 'inbound-value', 'waimia-os', 'virtuoseos', 'prototypes-internes'),
    f('Logiciel du commerce', 'Pas nous.', 'Quand un logiciel existant suffit, nous vous le disons.', 'asartis-dext', 'eurex-dext', 'envie-autonomie-lucca', 'murfy-spendesk', 'le-roy-logistique-lucca', 'sipa-automobiles-lucca', 'claranet-heyteam'),
  ] },
];

const PROCHE = {
  amploi: 'santé au travail médecine du travail médecin ressources humaines rh formulaire hubspot prospects ressaisie comptabilité salariés vitesse',
  'desangles-peinture': 'artisan bâtiment plombier électricien couvreur maçon menuisier chauffagiste carreleur serrurier paysagiste jardinier travaux rénovation façade devis référencement local seo chantier',
  createca: 'association formation formateur thérapeute psychologue praticien coach santé bien-être artiste atelier école certification vitesse',
  balzeo: 'e-commerce woocommerce shopify marque commerce commerçant magasin vente en ligne produit vitesse',
  'les-carnets-de-montpellier': 'média journal presse association auteur écrivain livre tourisme culture newsletter abonnés adhérents communauté musée notoriété réseaux sociaux',
  'inbound-value': 'agence marketing b2b prospection commercial mcp claude témoignages études de cas logiciel sur mesure',
  'sprinkable-airess': 'industrie usine industriel sécurité fabricant wordpress technique bureau d’études btp installateur pompier',
  'brow-x-professionnel': 'boutique e-commerce cosmétique beauté esthétique esthéticienne institut support sav service client e-mail mail commande livraison',
  'izakaya-marrakech': 'café bar hôtel traiteur boulanger traduction langues tourisme réservation carte menu cuisine',
  'waimia-os': 'agents sécurité droits sur mesure outil interne', virtuoseos: 'tableau de bord agence web outil interne sur mesure',
  'prototypes-internes': 'juridique avocat notaire juriste droit entretien recrutement quiz jeu sur mesure',
  'uklash-gorgias': 'boutique e-commerce beauté sav support service client e-mail', 'cabau-gorgias': 'boutique e-commerce sav support service client horaires',
  'bella-sante-tidio': 'institut esthétique beauté coiffeur bien-être chatbot service client rendez-vous', 'klarna-openai': 'banque finance service client chatbot',
  'asartis-dext': 'comptable expert-comptable cabinet facture comptabilité saisie', 'eurex-dext': 'comptable expert-comptable cabinet facture comptabilité saisie',
  'envie-autonomie-lucca': 'santé pharmacie fournisseur comptabilité association', 'murfy-spendesk': 'réparateur dépannage artisan comptabilité dépenses',
  'le-roy-logistique-lucca': 'transporteur camion rh ressources humaines salariés', 'sipa-automobiles-lucca': 'garage garagiste voiture congés rh ressources humaines salariés tableur',
  'claranet-heyteam': 'hébergement embauche recrutement rh ressources humaines', 'ibm-askhr': 'chatbot rh ressources humaines',
};

export default {
  page: { modele: 'index-cas-clients', route: '/cas-clients', requete: 'réalisations ia', title: 'Réalisations IA : cas clients et projets internes · Waimia' },


  sections: [
    { id: 'heros', fond: 'bleu, nuit', 
      h1: 'Réalisations IA : ce qui est construit, ce qui est en cours.',
      reponse: `**Waimia a livré ${L(N.realise)} projets à des clients nommés.** ${M(N.cours)} autres sont en cours, ${L(N.interne)} sont à nous, et ${L(N.ailleurs)} ont été faits par d'autres entreprises. Chaque ligne dit qui a fait le travail, s'il est fini, et s'il y a de l'intelligence artificielle dedans.`,
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ['Chercher mon métier', '#liste']],
      mention: '45 minutes en visio, une cartographie écrite.',
      cartels: [[`${N.realise} projets livrés`, '#salle'], [`${N.cours} projets en cours`, '#atelier'], [`${N.ailleurs} cas non réalisés par Waimia`, '#reserve']] },

    { id: 'liste', ancres: ['liste', 'salle', 'atelier', 'reserve'], fond: 'apps, jour', 
      h2: 'Avons-nous déjà fait cela pour un métier comme le vôtre ?',
      champ: 'Votre métier, votre besoin ou un mot', aide: 'Écrivez un mot', essayez: 'Par exemple', exemples: ['peintre', 'restaurant', 'facture'],
      facettes: FACETTES,
      auto: PROCHE,
      filtre: { defaut: `Les ${N.total} projets, les nôtres et ceux des autres.`, compte: ['un projet', 'projets'], toutVoir: 'Tout revoir' },
      accueil: { mot: 'À vous.', dit: 'Choisissez un métier ou écrivez un mot : ce cadre vous répond.' },
      trouve: { realise: { mot: 'Livré.', un: 'projet livré', des: 'projets livrés' }, test: { mot: 'En test.', un: 'projet en test en conditions réelles', des: 'projets en test en conditions réelles' }, cours: { mot: 'En cours.', un: 'projet en cours', des: 'projets en cours' }, interne: { mot: 'Chez nous.', un: 'projet à nous', des: 'projets à nous' }, ailleurs: { mot: 'Pas nous.', un: "cas fait par d'autres", des: "cas faits par d'autres" } },
      presque: { mot: 'Presque.', dit: "n'y est pas. Ce qui s'en approche :" },
      rien: { mot: 'Rien.', dit: 'Aucun de ces projets ne répond au mot', conseil: "Essayez un mot plus court. Sinon, décrivez la tâche pendant l'audit." },
      barre: { salle: 'Livrés', atelier: 'Atelier', reserve: "D'autres" },
      etiquettes: { realise: etq('amploi'), cours: etq('izakaya-marrakech'), interne: etq('waimia-os'), ailleurs: etq('asartis-dext') },
      salle: {
        mot: 'Livré.', dit: `${M(N.realise)} projets, chacun avec un client nommé.`,
        h3: `${M(N.realise)} projets livrés`,
        p: "La plaque jaune porte un chiffre relevé et sa date. Là où rien n'a été mesuré, il reste les deux trous de vis.",
        sans: "Rien n'a été mesuré ici.", nu: "Livré, mais rien n'a été mesuré.",
        photo: "Capture d'écran :",
        lignes: [
          { slug: 'amploi', nom: 'Amploi, visites médicales des salariés', quoi: 'Site et agent IA', pour: 'Vous recopiez les demandes de votre site dans un autre logiciel.', raison: 'Les demandes arrivent seules dans le fichier clients (CRM), et un agent IA rédige les contenus. [La démonstration](/demonstrations/site-web-intelligent) ouvre ce site de l\'intérieur.', plaque: { v: '100/100', p: 'pour la vitesse du site (Google PageSpeed, 5 octobre 2026)', c: 'Amploi : la note de vitesse du site.' } },
          { slug: 'desangles-peinture', nom: 'Desangles Peinture, peintre dans le Gers', quoi: 'Site', pour: 'Vos clients cherchent un artisan dans leur commune.', raison: 'Une page par ville et par prestation, pour répondre aux recherches locales.', plaque: { v: 'Page 1', p: 'de Google, contre la page 6 dix semaines plus tôt (relevé en 2026)', c: 'Desangles Peinture : sa place sur Google.' }, avis: { p: "On me trouve enfin sur Google quand on cherche un peintre dans le coin. Le site me ramène des demandes, ce qu'il ne faisait pas avant.", qui: 'Desangles Peinture, artisan peintre' } },
          { slug: 'createca', nom: "Createca, centre d'art-thérapie", quoi: 'Site et agent IA', pour: "Vous attendez quelqu'un pour changer une ligne de votre site.", raison: "L'équipe demande en français. L'agent IA prépare la modification, attend son accord, puis publie.", plaque: { v: '99/100', p: 'pour la vitesse sur téléphone (Lighthouse, 21 octobre 2026)', c: 'Createca : la note de vitesse sur téléphone.' } },
          { slug: 'balzeo', nom: 'Balzeo, gourdes', quoi: 'Boutique en ligne', pour: 'La moindre retouche de votre boutique passe par un technicien.', raison: "L'équipe a repris la main. La maintenance passe de 500 à 80 € par mois.", plaque: { v: '2,4 s', p: 'pour ouvrir la boutique sur téléphone, contre 5,2 avant (Google PageSpeed, 10 avril 2026)', c: "Balzeo : le temps d'ouverture sur téléphone." }, avis: { p: 'Le site est enfin rapide, en dessous de 3 secondes, la navigation est agréable et je gère tout moi-même.', qui: 'Le fondateur de Balzeo' } },
          { slug: 'les-carnets-de-montpellier', nom: 'Les Carnets de Montpellier, histoire locale', quoi: 'Média et agent IA', pour: 'On ne vous connaît que sur Facebook.', raison: 'Un historien a maintenant son site et ses lecteurs à lui. Un agent IA cherche dans ses documents à sa place.', plaque: { v: '4 000+', p: "inscrits à la lettre d'information (décembre 2026)", c: "Les Carnets : les inscrits à la lettre d'information." } },
          { slug: 'inbound-value', nom: 'Inbound Value, rendez-vous commerciaux', quoi: 'Outil relié à une IA', pour: 'Vos avis et vos cas clients dorment dans des dossiers.', raison: "Une IA en fait des pages de preuves. L'agence est cliente et partenaire ; la photo montre son site, fait par d'autres." },
          { slug: 'sprinkable-airess', nom: 'Sprinkable et Airess, protection incendie', quoi: 'Deux sites', pour: 'Votre offre se comprend mal.', raison: "Trois réseaux d'eau contre l'incendie, expliqués à qui n'y connaît rien." },
        ],
        estime: { mot: 'Estimé.', dit: 'Compté par nous, pas mesuré.', h4: 'Les heures gagnées, à part', p: "Chez Amploi, douze heures de publication tiennent en une heure d'échange. Aux Carnets de Montpellier, c'est plus de six heures par semaine. C'est notre estimation, décembre 2026.", p2: "Avant de construire votre premier système, nous comptons avec vous le temps que la tâche prend aujourd'hui." },
      },
      atelier: {
        mot: 'En cours.', dit: `${M(N.cours)} projets, chacun pour un client.`, nous: { mot: 'Chez nous.', dit: 'Trois projets à nous.' },
        h3: 'Cinq projets à l\'atelier',
        p: 'Deux ont un client et ne sont pas finis. Les trois autres sont à nous, et chacun a changé notre façon de faire les vôtres.',
        lignes: [
          { slug: 'brow-x-professionnel', etat: 'En test en conditions réelles', mot: 'En test.', dit: 'Brow.X : un agent IA, en test en conditions réelles.', nom: 'Brow.X, produits pour cils et sourcils', quoi: 'Agent IA', raison: "Un agent IA prépare les réponses aux clients ; l'équipe relit et envoie." },
          { slug: 'izakaya-marrakech', etat: 'En cours, version de présentation', mot: 'En cours.', dit: 'Izakaya : un site, en version de présentation.', nom: 'Izakaya, restaurant à Marrakech', quoi: 'Site', raison: 'Un site en français, en anglais et en arabe.' },
          { slug: 'waimia-os', etat: 'Projet interne, en construction', nom: 'Waimia OS', quoi: 'Logiciel et agents IA', raison: "Un agent n'y sort pas des limites écrites pour lui et, par défaut, ce qui part vers l'extérieur attend une signature." },
          { slug: 'virtuoseos', etat: 'Projet interne, arrêté', nom: 'VirtuoseOS', quoi: 'Logiciel', raison: "Beaucoup d'écrans, peu de tâches qui allaient au bout. Depuis, nous en terminons une avant d'ouvrir la suivante." },
          { slug: 'prototypes-internes', etat: "Projet interne, resté à l'atelier", nom: 'LegiCheck et deux autres prototypes', quoi: 'Trois prototypes', raison: "Des règles fixes y vérifient un contrat, l'IA n'écrit que le résumé. Un montant légal ne se devine pas." },
        ],
      },
      reserve: {
        mot: 'Pas nous.', dit: 'Nous les avons lus, pas réalisés.',
        h3: `${M(N.ailleurs)} cas faits par d'autres`,
        p: 'Résultats annoncés, sources et limites tiennent sur trois pages : [le service client](/cas-usages/support-sav#etudes-de-cas-du-marche), [la comptabilité](/cas-usages/finance-comptabilite#etudes-de-cas-du-marche) et [les ressources humaines](/cas-usages/rh#etudes-de-cas-du-marche).',
        lignes: [
          { slug: 'uklash-gorgias', nom: 'UKLASH, cosmétiques en ligne', quoi: 'Agent IA (Gorgias)', sert: "Suspendre un abonnement, corriger une adresse." },
          { slug: 'cabau-gorgias', nom: 'Cabau Lifestyle, compléments alimentaires', quoi: 'Agent IA (Gorgias)', sert: 'Parler des produits, même quand le bureau est fermé.' },
          { slug: 'bella-sante-tidio', nom: 'Bella Santé, spa près de Boston', quoi: 'Assistant IA (Tidio)', sert: 'Répondre sur les soins et les forfaits.' },
          { slug: 'klarna-openai', nom: 'Klarna, paiement fractionné', quoi: 'Assistant IA (OpenAI)', sert: 'Traiter les retours et les remboursements.' },
          { slug: 'asartis-dext', nom: 'Asartis, expertise comptable', quoi: 'Logiciel (Dext)', sert: 'Collecter les pièces des clients, puis les saisir.' },
          { slug: 'eurex-dext', nom: 'Eurex, expertise comptable', quoi: 'Logiciel (Dext)', sert: "Mener une pièce jusqu'à l'écriture, dans trois cabinets." },
          { slug: 'envie-autonomie-lucca', nom: 'Envie Autonomie, matériel médical', quoi: 'Logiciel (Lucca)', sert: "Rapprocher la facture de l'achat déjà approuvé." },
          { slug: 'murfy-spendesk', nom: "Murfy, réparation d'électroménager", quoi: 'Logiciel (Spendesk)', sert: 'Sortir du papier les factures et les notes de frais.' },
          { slug: 'le-roy-logistique-lucca', nom: 'Le Roy Logistique, transport', quoi: 'Logiciel (Lucca)', sert: 'Envoyer les bulletins de paie sans imprimante ni timbre.' },
          { slug: 'sipa-automobiles-lucca', nom: 'SIPA Automobiles, concessions', quoi: 'Logiciel (Lucca)', sert: 'Suivre les absences et les entretiens sans passer par Excel.' },
          { slug: 'claranet-heyteam', nom: 'Claranet, infogérance', quoi: 'Logiciel (HeyTeam)', sert: "Créer le dossier d'un nouveau salarié en une seule fois." },
          { slug: 'ibm-askhr', nom: 'IBM, informatique', quoi: 'Assistant IA (AskHR)', sert: 'Répondre aux salariés sur la paie et les congés.' },
        ],
      } },

    { id: 'sortie', fond: 'papier', 
      h2: "Trois questions à poser devant les réalisations IA d'une agence",
      points: [
        { h3: "Qui l'a fait ?", p: "Demandez le nom du client, et la part de l'agence dans le travail." },
        { h3: 'Est-ce fini ?', p: 'En photo, une maquette et un outil en service se ressemblent.' },
        { h3: "Que fait l'IA, là-dedans ?", p: 'Plusieurs de nos projets sont des sites, sans IA. Leur ligne dit « site », et rien de plus.' },
      ],
      guide: 'Notre guide pour [choisir une agence IA](/ressources/guides/choisir-agence-ia-pme) donne dix critères et compare huit agences à la nôtre.',
      suite: "Votre métier n'y est pas ?",
      cas: [
        { h3: 'Cherchez votre tâche', p: "Une demande reçue sur un site suit le même trajet chez un couvreur et dans un bureau d'études. [Les cas d'usage de l'IA](/cas-usages) sont rangés par tâche." },
        { h3: 'Elle touche la comptabilité ou vos salariés', p: "Nous n'y avons encore rien livré. Jugez-nous sur vos documents, pendant un cadrage facultatif de 10 heures." },
        { h3: 'Vous ne savez pas encore', p: 'Le [diagnostic de maturité IA](/ressources/diagnostics/maturite-ia) pose dix questions et nomme le point à traiter en premier, sans e-mail.' },
      ] },

    { id: 'cloture', fond: 'bleu, nuit', 
      h2: 'Racontez-nous une tâche de votre semaine',
      texte: "Nous vous dirons lequel de ces projets lui ressemble, ou si aucun ne s'en approche. Un premier système commence à 2 000 € HT, sur devis ([tous les prix](/tarifs)). [Le déroulé de l'audit](/audit-ia-pme) tient sur une page.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: "45 minutes en visio, gratuites et sans engagement. Vous recevez par écrit ce que nous ferions en premier chez vous, et ce qu'il vaut mieux laisser.",
      avis: "Vous voulez l'avis d'un client ? Demandez-le à Simon : il lui pose la question, puis vous met en relation.",
      cadre: 'Ici, le vôtre.', cartel: 'Votre tâche',
      qui: '**Appel direct avec Simon, sans commercial.**',
      maj: 'Page mise à jour le 24 décembre 2026 par [Simon Beros](/equipe/simon-beros), ingénieur en systèmes IA.' },
  ],
};
