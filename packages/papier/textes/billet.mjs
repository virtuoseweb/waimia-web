export default {
  page: { modele: 'billet', route: '/blog/application-metier-exemples-pme', maj: '2026-12-28', requete: '', title: 'Application ou logiciel métier : définition et exemples PME', ressource: 'calculateur-roi-ia' },


  sections: [
    { id: 'heros', forme: 'abribus, la nuit', metier: 'apps', arret: 'Applications métier', court: 'Application métier', affiche: 'Achetez par défaut',
      h1: 'Application ou logiciel métier : définition et exemples par service dans une PME',
      lede: "Une application métier est un logiciel qui gère le cœur de l'activité d'une entreprise : ses devis, ses chantiers, ses interventions. Ma règle : achetez par défaut.",
      boutons: [['15 min avec Simon', 'APPEL']],
      mention: "Un appel gratuit de 15 min, et mon avis : acheter, développer ou attendre. L'audit, 45 min, couvre toute l'entreprise, compte rendu écrit compris." },

    { id: 'reponse', forme: 'la réponse à gauche, quatre repères à droite',
      h2: "Qu'est-ce qu'une application métier ?",
      reponse: "Une application métier se reconnaît à deux choses : elle connaît les objets d'un métier (un devis, un chantier, une intervention) et applique ses règles (barème, validation, délai). Elle s'achète toute faite ou se développe sur mesure. La messagerie et le tableur, communs à toutes les entreprises, n'en sont pas.",
      bref: [
        "**Deux questions** la distinguent d'un tableur : connaît-elle vos objets, applique-t-elle vos règles ?",
        "**Achetez par défaut.** Faites développer si le process n'appartient qu'à vous, si l'outil doit se brancher aux autres, ou si le contourner coûte plus que construire.",
        "**Quatre types** : logiciel du marché, logiciel de gestion ou de suivi des clients (ERP, CRM), sans code, sur mesure.",
        "**Le prix** : un abonnement si vous achetez ; un devis, dès 2 000 € HT, si vous faites développer."] },

    { id: 'test', court: 'Le test', h2: 'Votre outil est-il une application métier ?',
      corps: [
        { p: "Posez-lui deux questions. Deux oui : c'en est une." },
        { forme: 'tri',
          questions: [["Connaît-il les objets de votre activité ?", 'Un devis, un chantier, une intervention.'], ["Applique-t-il une règle à vous ?", 'Par exemple : pas de facture avant la réception des travaux.']],
          reponses: [['La messagerie : deux fois non', "Elle envoie des messages ; elle ne sait pas ce qu'est un devis.", [0, 0]], ['Le tableur de planning : un oui, un non', 'Il liste vos interventions, mais accepte deux rendez-vous à la même heure.', [1, 0]], ["Le suivi d'interventions : deux fois oui", 'Il connaît vos clients et bloque la facture tant que le compte rendu manque.', [1, 1]]] },
        { p: "Un seul oui, c'est souvent un tableur qui sert de logiciel. Remplacez-le en premier : rien n'y empêche les erreurs." },
        { p: "L'[académie de Nancy-Metz](https://sites.ac-nancy-metz.fr/eco-gestion-lp/0EcogestLP/?p=4195) la définit ainsi (8 mai 2024) : « une application informatique qui permet de gérer l'activité d'une entreprise ». Une [application métier sur mesure](/services/applications-internes), elle, n'est écrite que pour vous." },
        { h3: 'Vu chez un client : des inscriptions qui se gèrent sans saisie' },
        { forme: 'client', img: '/_blob/local-carnets-page', alt: "Page d'accueil des Carnets de Montpellier : histoire, patrimoine, arts, une heure autour de la ville", nom: 'Les Carnets de Montpellier', chiffre: '2 000', fait: "membres (décembre 2026)",
          textes: ["**Connaît-il ses objets ?** Oui : ses lecteurs inscrits, un par un.", "**Applique-t-il sa règle ?** Oui : une inscription ouvre l'espace membre, sans saisie.", "Un média n'a ni devis ni chantier, et le test tient. Le cas complet : [Les Carnets de Montpellier](/cas-clients/les-carnets-de-montpellier)."] }] },

    { id: 'types', court: 'Quatre types', h2: 'Quatre types de logiciel métier, du plus standard au sur-mesure',
      table: { legende: "Les quatre types d'application métier", scene: ['marche', 'erp', 'sanscode', 'mesure'], tetes: ['Type', 'Bon choix quand', 'Ce qui casse'], lignes: [
        ["**Logiciel du marché** Prêt à l'emploi, le même pour tous ses clients.", "Vous travaillez comme la plupart des PME de votre secteur d'activité.", 'Les contournements : exports, ressaisies, tableur à côté.'],
        ["**ERP ou CRM** L'ERP réunit ventes, achats et stocks ; le CRM suit les clients.", 'Plusieurs services ont besoin des mêmes données.', 'Le paramétrage, qui devient un projet à lui seul.'],
        ['**Sans code** Des briques à assembler soi-même, comme Power Apps.', 'Le besoin est simple, à tester vite, et vous êtes déjà sous Microsoft 365.', 'Les accès réglés personne par personne, les gros volumes, le coût par siège.'],
        ['**Sur mesure** Écrit pour une seule entreprise.', "Le process vous est propre, ou l'outil doit se brancher aux autres.", "Un périmètre flou, une maintenance non prévue."]] },
      corps: [
        { p: "Les deux premiers s'achètent, le troisième [s'assemble sans code](/services/agence-no-code), le dernier s'écrit pour vous. Arrêtez-vous au premier qui fait le travail." },
        { forme: 'table' },
        { p: '« Bon choix quand » et « Ce qui casse » donnent mon avis.' },
        { p: "Power Apps, de Microsoft, se paie par utilisateur, ou par utilisateur et par application : comptez-les avant de choisir." },
        { note: ['Source, décembre 2026', 'Microsoft Learn : [les licences de Power Apps](https://learn.microsoft.com/fr-fr/power-platform/admin/powerapps-flow-licensing-faq).'] }] },

    { id: 'differences', court: 'Les mots voisins', h2: 'Application métier, logiciel métier, progiciel, ERP, SaaS : quelles différences ?',
      corps: [
        { p: "Aucun texte de terminologie publié au Journal officiel ne définit « application métier » ni « logiciel métier ». Le terme officiel le plus proche est québécois : l'Office québécois de la langue française définit l'[application d'entreprise](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/26573369/application-dentreprise) comme un « logiciel d'application conçu pour simplifier ou automatiser l'exécution de tâches ou de processus en entreprise »." },
        { p: "Un même outil coche souvent plusieurs cases : une application sur mesure servie en ligne et payée à l'usage est aussi un SaaS." },
        { table: { legende: 'Cinq mots, cinq questions', tetes: ['Mot', 'Il répond à', 'Exemple'], lignes: [
          ['**Application ou logiciel métier**', 'Que fait l\'outil ?', 'Un planning d\'interventions'],
          ['**Progiciel**', 'Est-il vendu à tout le monde ?', 'Un logiciel de paie'],
          ['**ERP (progiciel de gestion intégré)**', 'Combien de services couvre-t-il ?', 'Odoo : ventes, achats, stocks'],
          ['**SaaS (logiciel à la demande)**', 'Comment y accède-t-on, comment le paie-t-on ?', 'Un abonnement selon le nombre d\'utilisateurs'],
          ['**Sur mesure**', 'Pour qui a-t-il été écrit ?', 'L\'extranet clients d\'une PME']] } },
        { p: "Pour [FranceTerme](https://www.culture.fr/franceterme/terme/INFO190), un progiciel est un « ensemble complet et documenté de programmes conçu pour être fourni à plusieurs utilisateurs » (Journal officiel du 22 septembre 2000). Le SaaS, dit « logiciel à la demande », est une « prestation de service proposant à un client l'utilisation à distance d'un logiciel et dont le coût correspond à son usage effectif » ([liste du Journal officiel du 1er janvier 2013](https://www.education.gouv.fr/bo/13/Hebdo6/CTNX1242099K.htm))." },
        { p: "Les familles du marché portent des sigles : ERP pour la gestion intégrée, CRM pour la relation client, SIRH pour les ressources humaines, GMAO pour la maintenance des équipements. S'y ajoutent les logiciels d'une profession : gestion d'officine, chantier, caisse. Le logiciel qu'il vous faut existe souvent déjà pour votre profession : essayez-en trois, une semaine chacun, sur une copie de vos vrais dossiers, avant tout développement." }] },

    { id: 'exemples', court: 'Cinq exemples', h2: "Cinq exemples d'application métier, un par service",
      corps: [
        { p: "Des situations types, pas des cas clients. Les logiciels cités sont à essayer d'abord, sans classement." },
        { forme: 'exemples', quand: 'Le standard ne suffit plus quand', lignes: [
          { scene: 'devis', h3: 'Devis et ventes', fait: 'Elle chiffre selon vos règles, envoie le devis, suit la signature et relance.', cale: 'une seule personne connaît les règles de prix : options, coefficients, métrés.', voir: 'À essayer : [Pipedrive ou HubSpot](/ressources/comparatifs/meilleurs-crm-pme) pour les ventes, Obat ou Tolteck pour [le bâtiment](/secteurs/batiment). Sinon, le [devis automatisé](/ressources/guides/devis-automatise).' },
          { scene: 'planning', h3: 'Planning et interventions', fait: "Elle affecte les interventions, garde la trace et s'ouvre sur le téléphone du technicien.", cale: 'le planning se ressaisit chaque semaine et finit en doubles réservations.', voir: 'À essayer : Praxedo. Sinon, le [back-office sur mesure](/services/applications-internes#back-office-espace-client).',
            avant: "Les comptes rendus arrivent par messagerie, l'assistante les recopie pour facturer.", apres: 'Le technicien dépose compte rendu et photos depuis son téléphone, et la ligne de facture se prépare.' },
          { scene: 'chantier', h3: 'Suivi de chantier', fait: "Elle réunit l'avancement, les photos, les réserves et les comptes rendus.", cale: 'votre client téléphone pour savoir où en sont les travaux.', voir: 'À essayer : Batappli, Obat ou Graneet ([six logiciels de chantier comparés](/ressources/comparatifs/logiciel-gestion-chantier-btp)). Sinon, le portail client sur mesure.' },
          { scene: 'stocks', h3: 'Stocks', fait: 'Elle compte les entrées et les sorties, alerte avant la rupture et se relie à la facturation.', cale: 'vos kits, vos lots ou vos lieux de stockage obligent à tenir un second fichier.', voir: "À essayer : Odoo, qui gère lots et entrepôts. Sinon, l'[ERP et CRM sur mesure](/services/erp-crm-sur-mesure)." },
          { scene: 'rh', h3: 'Ressources humaines', fait: 'Elle suit les congés, les arrivées et les départs.', cale: '**Ici, achetez** : un logiciel du marché suffit le plus souvent.', voir: "À essayer : Lucca ou PayFit. Pour le reste, l'[automatisation RH](/cas-usages/rh)." }] },
        { p: "Pour faire seulement passer des données d'un outil à l'autre, une [automatisation](/services/systemes-operationnels-ia) suffit." }] },

    { id: 'choisir', court: 'Acheter ou développer', h2: 'Achetez par défaut : quand faire développer ?',
      table: { legende: 'Ce que vous obtenez', tetes: ['Critère', 'Logiciel du marché', 'Application sur mesure'], lignes: [
        ['Code et données', "Chez l'éditeur, selon son contrat", "Vous pouvez tout reprendre, code compris"],
        ['Le coût', 'Un abonnement ou une licence', "Une construction, puis des évolutions à l'heure"],
        ['Par personne', 'Un abonnement, chaque mois', 'Aucune licence']] },
      corps: [
        { p: 'Cochez ce qui vous ressemble.' },
        { forme: 'decision', legende: 'Acheter ou faire développer une application métier', tetes: ['Votre situation', 'Logiciel du marché', 'Application sur mesure'],
          garde: ['Au quotidien', 'Il fait le travail, sans tableur à côté', 'Vous le contournez tous les jours : exports, ressaisies'],
          raisons: [['Votre process', 'Le même que chez vos confrères', "Il n'appartient qu'à vous"], ['Vos autres logiciels', "Aucun lien à créer, ou l'éditeur le fournit", "Il doit s'y brancher, et l'éditeur ne le prévoit pas"]],
          condition: ['Un chef de projet', 'Personne pour cadrer et tester', 'Nommé, il connaît le métier'],
          verdicts: {
            defaut: { t: 'Par défaut, achetez.', p: "Une seule raison à droite suffit à en parler, s'il y a quelqu'un pour porter le projet." },
            garder: { t: 'Gardez-le.', p: "Votre logiciel fait le travail, il n'y a rien à développer.", lien: 'Le jour où il vieillira : [garder, réécrire ou remplacer](/ressources/guides/refonte-logiciel-metier).' },
            acheter: { t: 'Achetez.', p: 'Rien ne justifie encore de construire.', lien: "Avant d'acheter, écrivez votre besoin : [le modèle à remplir](/ressources/outils/modele-cahier-des-charges-application-metier)." },
            attendre: { t: 'Pas encore.', p: "Vous avez une raison. Il faut aussi quelqu'un pour cadrer et tester.", lien: "D'ici là, faites [le calcul sur 36 mois](#prix)." },
            discuter: { t: 'Le sur-mesure se discute.', p: "Vous avez une raison, et quelqu'un pour la porter. En 15 min, je vous donne mon avis.", boutons: [['15 min avec Simon', 'APPEL']] } } },
        { forme: 'table' },
        { h3: 'Comptabilité, paie, messagerie : achetez' },
        { p: "La signature électronique aussi. Les règles y sont les mêmes pour toutes les entreprises, et un éditeur les tient à jour. Refaire un logiciel de paie coûterait cher, sans vous distinguer de personne." },
        { p: "Le cas inverse : le même client est saisi à trois endroits, et ses trois fiches se contredisent. Gardez vos logiciels : faites développer ce qui les relie." },
        { p: "Un outil trop gros se quitte aussi. [Balzeo](/cas-clients/balzeo), une marque de gourdes, est passée d'un montage technique trop lourd à WordPress et WooCommerce : sa maintenance coûte 80 € par mois au lieu de 500, d'après le client." },
        { h3: 'Application web ou application mobile ?' },
        { p: "Commencez par le web, qui s'ouvre dans le navigateur, sur ordinateur comme au téléphone. L'[application mobile](/services/application-mobile) se discute si vos équipes restent longtemps sans réseau." }] },

    { id: 'gain', court: 'Votre gain', h2: 'Chiffrez le gain avant de vous engager', source: 'calculateur-roi-ia', forme: 'ressource' },

    { id: 'prix', court: 'Prix', h2: 'Combien coûte une application métier ?',
      corps: [
        { p: "Achetée, elle coûte un abonnement ou une licence, au tarif de l'éditeur." },
        { p: "Chez Waimia, une première version sur mesure se chiffre sur devis, **dès 2 000 € HT**, mise en service comprise. Le prix monte avec le nombre de logiciels à brancher et l'état de vos données ([tous les tarifs](/tarifs)). Vous voulez vendre l'application à vos propres clients ? C'est un autre projet : voyez [POC ou MVP](/services/mvp-saas#poc-ou-mvp)." },
        { p: "Le délai est écrit dans votre devis. Repère : six semaines pour le site des Carnets de Montpellier, espace membre compris." },
        { note: ['Avant de demander un devis', "[Combien coûte un logiciel métier sur mesure](/blog/combien-coute-logiciel-metier-sur-mesure), avec les prix de trois prestataires.", "[Modèle de cahier des charges d'une application métier](/ressources/outils/modele-cahier-des-charges-application-metier), pour écrire votre besoin."] },
        { p: 'Pour comparer, posez les deux additions sur 36 mois, hors taxes.' },
        { forme: 'boulier', legende: "Une perle, un mois. L'abonnement pèse autant chaque mois ; le sur-mesure, surtout au début.", additions: [
          { h3: 'Logiciel du marché', lignes: ["L'abonnement ou la licence, 36 fois", 'Le temps passé à le contourner'], total: ['Exemple sur 36 mois', "À 40 € par utilisateur et par mois : 7 200 € à 5 personnes, 43 200 € à 30."] },
          { h3: 'Application sur mesure', lignes: ["Le cadrage, si le périmètre est flou", "La construction, sur devis, dès 2 000 € HT", "Les évolutions, à l'heure", "L'hébergement et la maintenance, dès 99 € HT par mois"], total: ['Au même budget', "Hébergement et maintenance ôtés (3 564 €), il reste 3 636 € pour construire à 5 personnes, 39 636 € à 30."] }] },
        { p: "Votre devis dépasse ce reste ? Achetez, sauf si contourner le logiciel coûte plus cher que l'écart." }] },

    { id: 'limites', court: "Quand s'abstenir", h2: 'Quand ne faut-il pas développer ?',
      corps: [
        { forme: 'barrees', lignes: ['Un logiciel du marché suffit.', 'Votre process bouge encore.', "Moins de trois personnes s'en serviront, quelques fois par mois.", "Le temps manque pour le cadrage et les tests."] },
        { h3: 'Trois risques à prévoir' },
        { forme: 'risques', lignes: [['Le périmètre', 'Écrivez-le avant de construire. Chaque ajout est estimé en heures, puis validé.'], ["L'adoption", "Montrez les maquettes à ceux qui s'en serviront, avant de construire."], ['La dépendance', "Exigez le code, la base de données et la documentation : un autre prestataire pourra reprendre la maintenance."]] }] },

    { id: 'suites', forme: 'le quai : trois affiches', h2: 'Trois pages pour décider',
      affiches: [
        { href: '/blog/remplacer-excel-par-une-application', metier: 'apps', arret: 'Applications métier', court: 'Remplacer Excel', raison: 'Si un tableur vous sert de logiciel : quand en sortir, et par quoi.' },
        { href: '/services/applications-internes', metier: 'apps', arret: 'Sur mesure', court: 'Application sur mesure', raison: 'Si le sur-mesure se justifie : ce que je construis, et à quel prix.' },
        { href: '/ressources/outils/calculateur-roi-ia', metier: 'bleu', arret: 'Calculateur', court: 'Calculer le gain', raison: 'Un chiffre à montrer à votre associé.' }] },

    { id: 'questions', h2: "Questions fréquentes sur l'application métier",
      questions: [
        { q: "Quels sont des exemples d'application métier ?", r: ["Un outil de devis qui applique votre barème, un planning d'interventions, un suivi de chantier ouvert au client, un stock qui gère vos lots, un suivi des congés."] },
        { q: 'Application ou logiciel métier : quelle différence ?', r: ["Dans l'usage, aucune. [Lonestone](https://lonestone.io/blog/application-metier) (15 septembre 2025) réserve « logiciel métier » au produit vendu à une profession et « application métier » à l'outil d'une seule entreprise."] },
        { q: "Qu'est-ce qu'un applicatif métier ?", r: ["C'est le mot des services informatiques pour une application métier. Les applicatifs métiers, au pluriel, sont tous ces outils, messagerie et bureautique mises à part."] },
        { q: 'Application métier ou ERP : quelle différence ?', r: ["Un ERP, comme Odoo, est une application métier généraliste, où plusieurs services partagent les mêmes données. Un suivi de chantier, lui, ne sert qu'un process."] },
        { q: "Existe-t-il une définition officielle d'application métier ?", r: ["Non. Aucun texte de terminologie publié au Journal officiel ne la définit ; l'académie de Nancy-Metz en donne une définition pédagogique. Le terme officiel le plus proche est l'« application d'entreprise » de l'Office québécois de la langue française : un logiciel conçu pour simplifier ou automatiser des tâches ou des processus en entreprise. FranceTerme définit en revanche le progiciel et le logiciel à la demande (SaaS)."] },
        { q: 'Une application métier peut-elle être un SaaS ?', r: ["Oui. « Application métier » dit ce que fait le logiciel, « SaaS » comment on y accède et le paie : à distance, selon l'usage. Un logiciel de profession utilisé en ligne et payé selon l'usage, par exemple par utilisateur et par mois, est une application métier en SaaS ; une application sur mesure peut être servie de la même façon."] },
        { q: 'Quand un tableur ne suffit-il plus ?', r: ["Quand chacun écrase le travail de l'autre, ou qu'une formule cassée fausse les totaux sans que personne le voie. La méthode : [remplacer Excel par une application](/blog/remplacer-excel-par-une-application)."] },
        { q: "L'IA rend-elle le sur-mesure moins cher ?", r: ["Oui, pour écrire le code et les tests. Elle ne connaît ni votre métier, ni qui a le droit de voir quoi : le cadrage et la vérification restent à faire."] },
        { q: 'Quand refondre une application métier ?', r: ["Quand la contourner prend plus de temps que s'en servir. Trois voies, module par module : garder, réécrire par morceaux ou remplacer. La méthode : [refonte de logiciel métier](/ressources/guides/refonte-logiciel-metier)."] }] },

    { id: 'cloture', forme: 'le cadran de 15 minutes', h2: 'Acheter, développer ou attendre ?',
      p: ["Dites-moi ce que votre outil vous oblige à contourner. En 15 min, vous repartez avec une réponse, même si c'est « achetez »."],
      boutons: [['15 min avec Simon', 'APPEL']] },
  ],
};
