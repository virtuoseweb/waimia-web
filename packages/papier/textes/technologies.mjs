import n8n from './templates-n8n.mjs';

// Le nombre de modèles n8n se lit sur leur page ; s'il n'y est pas, la phrase s'écrit sans lui.
const NB = Object.keys(n8n.sections?.find((s) => s.id === 'liste')?.lignes ?? {}).length;
const MODELES = `${NB ? `${['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'][NB] ?? NB} ` : ''}modèles`;

export default {
  page: { modele: 'technologies', route: '/technologies', requete: 'stack ia pour pme', title: 'Stack IA pour PME\u00a0: n8n, Make, Claude, OpenAI, code remis', description: 'Stack IA pour PME par couche\u00a0: n8n et Make pour automatiser, Claude et OpenAI pour les agents, API et MCP pour brancher vos outils. Code remis. Audit gratuit.' },

  sections: [
    { id: 'heros', fond: 'nuit (sombre)', 
      fil: [['Accueil', '/'], ['L’agence', '/agence'], ['Stack et technologies']],
      h1: 'Stack IA pour PME : les outils, couche par couche.',
      reponse: "Une stack IA pour PME est l'ensemble des outils qui relient vos logiciels et y font travailler l'intelligence artificielle. Chez Waimia, n8n ou Make enchaînent les tâches ; Claude ou OpenAI font tourner les agents, qui lisent, trient et rédigent. Vos logiciels restent en place, et vous pouvez reprendre le code.",
      suite: "Notre règle : l'outil le plus simple qui fait le travail. Un premier système, avec une personne formée chez vous : dès 2 000 € HT, délai écrit au devis. La moitié à la commande, l'autre moitié à la livraison.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: "45 minutes en visio. Un compte rendu dit quel outil prendre, et qui s'en occupera.",
      etages: ['Rez-de-chaussée : vos logiciels', 'Premier étage : automatiser', "Deuxième étage : l'IA et les agents", 'Troisième étage : données et applications', 'Quatrième étage : le site web'] },

    { id: 'repreneur', fond: 'papier', 
      h2: "Qui s'occupera de l'outil dans un an ?",
      intro: "Choisissez votre cas : l'outil en dépend.",
      libelles: { prenons: 'Nous prenons', laissons: 'Nous écartons' },
      choix: [
        { t: "Quelqu'un du métier, qui ne code pas", outil: 'Make', prenons: "Pour des automatisations courtes, que cette personne corrigera elle-même.", laissons: "n8n sur votre serveur : ses mises à jour lui retomberaient dessus." },
        { t: 'Un informaticien, salarié ou prestataire', outil: 'n8n', prenons: "Sur un compte ou un serveur à votre nom : il y modifie ce qu'il veut. Du code, quand n8n ne suffit plus.", laissons: 'Make, si les automatisations sont longues et partent souvent. Il facture chaque étape.' },
        { t: 'Une équipe déjà habituée à ChatGPT', outil: 'ChatGPT', prenons: "L'offre d'équipe d'OpenAI, avec des règles d'usage écrites.", laissons: 'Claude, notre choix habituel : vos équipes ont leurs repères.' },
        { t: "Personne, pour l'instant", outil: 'Un réglage', prenons: 'Dans un logiciel que vous payez déjà.', laissons: "toute automatisation. Si elle s'arrête, tout le monde croira le travail fait." }],
      passation: { h3: "À quoi s'engage cette personne", lignes: [
        ['Elle reçoit', 'une fiche par automatisation et une session de prise en main.'],
        ["Elle s'occupe", "de lire l'historique et de faire les modifications simples, si les comptes sont à votre nom. Nous visons qu'elle opère seule avant la fin."],
        ['Si ça la dépasse', "Simon répond sous 24 heures ouvrées. Au forfait à 99 €, l'intervention se paie à l'heure. À 249 €, la demande est traitée en moins de 72 heures. À 449 €, un problème est pris en charge en moins de 24 heures."]] },
      comptes: { h3: 'Les comptes, à notre nom ou au vôtre', choix: [
        { t: 'À notre nom', nom: 'Waimia', p: "Par défaut, tout tourne sur nos comptes et le forfait s'en occupe. n8n y a un serveur réservé à votre entreprise : vous recevez les résultats sans ouvrir l'éditeur, comme sa licence l'exige." },
        { t: 'Au vôtre', nom: 'Votre entreprise', p: 'Vous préférez des comptes à votre nom ? Nous les gérons au même prix, dès 79 € par mois, et nous en restons responsables. Vous voulez toucher à n8n vous-même ? Le compte est à votre nom.' }],
        detail: 'Forfait par mois, hors taxes : dès 79 € pour un site, dès 99 € pour un logiciel ou un agent.',
        postes: [
          ["L'hébergement", '30 € par mois compris, assez pour la plupart des projets.'],
          ['n8n ou Make', 'En plus : le serveur de n8n, ou votre abonnement Make.'],
          ["Le modèle d'IA", "En plus, selon l'usage."]],
        note: "Tout ce qui est en plus se paie au coût réel, sans marge." },
      avis: { texte: "« Je choisis d'abord selon qui maintiendra l'agent. »", nom: 'Simon Beros, ingénieur en systèmes IA, dans [Créer un agent IA avec Claude](/blog/creer-agent-ia-claude)' } },

    { id: 'rez', fond: 'nuit, bleu (sombre)', 
      h2: "Votre ERP, votre CRM, Excel et Outlook restent à leur place",
      texte: [
        "Lundi matin, la comptable ouvre le même ERP. Ses fichiers Excel sont là où elle les a laissés.",
        "L'ERP réunit ventes, stocks et compta ; le CRM, vos clients. Nous nous y branchons par leur API, la porte laissée aux autres programmes. Simon a déjà relié Pipedrive, HubSpot, Odoo, PayFit et Graneet. Chez [Amploi](/cas-clients/amploi), les demandes du site entrent dans HubSpot sans ressaisie.",
        "Un agent passe par [un connecteur MCP](/ressources/guides/mcp-claude), la prise standard entre une IA et un logiciel. Si lire suffit, il n'a pas le droit d'écrire. Chaque action est notée dans un journal.",
        "Une exception : un logiciel sans API ni export se change, ou se remplace par une application faite pour vous."] },

    { id: 'etages', fond: 'papier', 
      trajet: { h2: 'Un e-mail arrive : ce que n8n et Claude en font',
        intro: `C'est l'un de nos ${MODELES} n8n. Tous ont tourné sur un vrai compte ; seul le message est inventé.`,
        champs: ['De', 'Objet', 'Message'],
        message: { de: 'Claire Morel', objet: 'Fauteuils de bureau', corps: "Bonjour, pouvez-vous nous faire un devis pour dix fauteuils, livrés à Mérignac ? Merci d'avance." },
        resultat: { categorie: 'demande_devis', titre: 'Résumé', resume: 'Une cliente veut le prix de dix fauteuils, livraison à Mérignac.', brouillon: 'Bonjour Madame Morel, merci pour votre message. Quel modèle vous plaît, et à quel étage livrons-nous ?', envoyer: 'Envoyer' },
        etapes: [
          { lieu: 'n8n', nom: 'Nouvel e-mail', p: 'Chaque minute, n8n regarde la boîte Gmail et prend les messages non lus.' },
          { lieu: 'n8n', nom: 'Préparer le texte', p: "Il garde l'adresse, le nom, l'objet et le message. Les pièces jointes restent de côté." },
          { lieu: 'Claude', nom: 'Claude : classer et proposer', p: "Claude choisit une catégorie, résume en une phrase, écrit un brouillon. Sa consigne lui interdit de promettre un prix ou un délai." }],
        sorties: [
          { nom: 'Créer le brouillon Gmail', p: "Le brouillon attend dans Gmail. C'est vous qui l'envoyez." },
          { nom: 'À traiter à la main', p: 'Un doute, une panne ? Le message part dans la feuille « A traiter », avec le motif.' }] },
      h2: "Notre stack IA pour PME : quand nous prenons l'outil, quand nous le laissons",
      intro: "Une [automatisation](/services/systemes-operationnels-ia) avant un agent IA, si elle suffit. Un logiciel du marché avant du sur-mesure. Les dix outils sont dessinés.",
      table: { legende: "Étage par étage, de l'automatisation au site", tetes: ['Outil', 'Nous le prenons si', 'Nous le laissons si'], etages: [3, 3, 2, 2], lignes: [
        ['Make, [trier ses e-mails pas à pas](/ressources/guides/tutoriel-make-tri-emails-claude)', "Votre équipe veut corriger l'automatisation elle-même", 'Vos données ne doivent pas quitter votre serveur'],
        [`n8n, [${NB ? '' : 'des '}${MODELES} à importer](/ressources/templates-n8n)`, 'Dix étapes, des milliers de départs par mois, ou votre serveur', "Vous reliez deux logiciels : Make suffit"],
        ['du code', "La logique dépasse ce qu'une plateforme fait proprement", 'n8n ou Make le font déjà'],
        ["Claude, [l'intégrer dans votre entreprise](/services/integration-claude)", 'Vous partez de zéro, avec des logiciels à connecter', 'Vos équipes travaillent déjà avec ChatGPT'],
        ['OpenAI, [ChatGPT dans vos outils](/services/integration-chatgpt-openai)', "Vos équipes l'utilisent déjà", 'Vous partez de zéro : nous connaissons mieux Claude'],
        ['Mistral, [son assistant Vibe, ex-Le Chat](/ressources/guides/mistral-ai)', "Un client réclame un éditeur européen", "Personne chez vous ne coupera l'apprentissage"],
        ['PostgreSQL, une [base de données](/services/donnees-reporting)', 'Vos chiffres sont dispersés entre plusieurs logiciels', 'Un seul logiciel les contient et fait de bons rapports'],
        ['React, une [application sur mesure](/services/applications-internes)', 'Aucun logiciel du marché ne fait le travail', "Deux personnes s'en serviraient de temps en temps"],
        ['Astro, un [site codé](/services/site-web-ia)', 'Vous partez de zéro : votre équipe le modifie en parlant à une IA', 'Votre équipe veut en changer la structure seule'],
        ['WordPress, Webflow ou Shopify', 'Votre site est déjà dessus, ou vous ouvrez une boutique', 'Vous partez de zéro, sans rien à vendre en ligne'],
      ] },
      note: "Vous hésitez entre deux outils ? En 45 minutes de visio, nous regardons vos logiciels. Vous recevez notre avis par écrit.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT']] },

    { id: 'preuves', fond: 'clair', 
      h2: 'Chez nos clients : un fondateur seul aux commandes, trois agents livrés',
      aveu: ["Aucun de nos cas publiés ne montre encore n8n, Make ou OpenAI. Pour les essayer sur vos données avant de commander, il y a le cadrage, facultatif : dix heures, 999 € HT, déduits du projet."],
      texte: [
        "« Je gère tout moi-même », dit le fondateur de [Balzeo](/cas-clients/balzeo), une boutique WordPress, sans IA. Son équipe est formée ; la maintenance est passée de 500 à 80 € par mois, d'après le client.",
        "Chez [Createca](/cas-clients/createca), centre d'art-thérapie, l'équipe demande en français. L'agent modifie le site, vérifie, attend l'accord, puis publie."],
      cas: [
        ['[Amploi](/cas-clients/amploi)', "Un agent Claude écrit et publie les pages selon nos consignes."],
        ['[Les Carnets de Montpellier](/cas-clients/les-carnets-de-montpellier)', "L'agent, dans Notion, fouille les documents de l'historien et prépare le texte dans son ton. Plus de six heures gagnées par semaine (notre estimation, décembre 2026)."],
        ['[Inbound Value](/cas-clients/inbound-value)', "Pas un agent : un serveur relié à une IA, qui tire des pages de cas clients des preuves de l'entreprise. Site fait par d'autres."]] },

    { id: 'questions', fond: 'papier', 
      h2: 'Le prix par mois, n8n ou Make, vos données, comment partir',
      questions: [
        { q: 'Combien par mois, tout compris ?', r: ["Exemple, un tri d'e-mails : Make à 11 $, le modèle à [moins de 10 dollars pour 300 messages](/services/agents-ia), notre forfait à 99 € HT. Soit moins de 120 € par mois, mise en service à part ([tarifs](/tarifs)). Le forfait n'est facultatif que si vous reprenez l'hébergement."] },
        { q: 'n8n ou Make ?', r: ["Comptez les étapes. Huit étapes, 1 000 départs par mois : 11 $ chez Make, 20 € chez n8n. Dix étapes, 10 000 départs : environ 100 000 crédits chez Make, quand l'offre à 11 $ en compte 10 000 ; ici, prenez n8n, à 50 €.", "Prix par mois, payés à l'année, relevés le 25 décembre 2026. Le calcul entier : [n8n ou Make, critère par critère](/ressources/comparatifs/n8n-vs-make)."] },
        { q: 'Claude ou ChatGPT ?', r: ["Celui que vos équipes utilisent déjà. Sinon Claude : Simon s'en sert tous les jours et le trouve meilleur. C'est un avis d'utilisateur ; notre comparatif [Claude ou ChatGPT](/ressources/comparatifs/claude-vs-chatgpt-pme) dit où ChatGPT gagne."] },
        { q: 'Où passent nos données ?', r: ["Un compte Claude les stocke aux États-Unis ; chez Amazon Bedrock ou Google Cloud, Claude peut tourner en Europe. [Mistral](/services/integration-mistral-ai) les garde dans l'Union européenne par défaut, n8n en ligne à Francfort. Chez Make, vous choisissez l'Union européenne ou les États-Unis en créant le compte ; chez OpenAI, la région Europe en ouvrant le projet.", "Par défaut, vos textes n'entraînent ni Claude (offres pour entreprises et API), ni OpenAI (API et ChatGPT Business). Chez Mistral, c'est à vous de le refuser, sauf en offre Enterprise (pages des éditeurs, décembre 2026)."] },
        { q: 'Et si nous nous quittons ?', r: ["Une automatisation n8n ou Make s'exporte en un fichier et se rouvre ailleurs, connexions à refaire (vérifié le 24 décembre 2026).", "Si l'agence s'arrête, un partenaire prend le relais, sans délai promis. Rien ne vous oblige à l'attendre : vous reprenez le code et les accès quand vous le demandez."] }] },

    { id: 'cloture', fond: 'nuit (sombre)', 
      h2: "Montrez-nous vos logiciels, nous vous dirons lequel brancher d'abord",
      texte: ["Nous partons de ce que vous utilisez déjà."],
      pancarte: 'Et chez vous ?',
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ['Voir la méthode', '/agence/methode']],
      portes: [
        { metier: 'auto', type: "Quelqu'un du métier", titre: "Agence d'automatisation Make pour PME", raison: "Scénarios documentés, alerte en cas d'échec, passation à votre équipe.", href: '/services/automatisation-make' },
        { metier: 'auto', type: 'Un informaticien', titre: "Agence d'automatisation n8n pour PME", raison: 'Un journal, des alertes, un référent formé chez vous.', href: '/services/automatisation-n8n' },
        { metier: 'conseil', type: "Personne, pour l'instant", titre: 'Grille des tâches à automatiser', raison: "Elle calcule les heures par mois de chaque tâche et classe celles à traiter d'abord.", href: '/ressources/outils/grille-taches-a-automatiser' }],
      maj: 'Mise à jour le 24 décembre 2026 par [Simon Beros](/equipe/simon-beros).' },
  ],
};
