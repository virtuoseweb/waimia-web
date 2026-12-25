// Ce que la page écrit autour des outils à remplir en ligne : repères, libellés, messages. Le titre, la description, la prose et les questions
// sont dans src/content/outils ; le texte des documents dans src/data. S : le code du site, tel que le convertisseur le reçoit.
const envoi = (S, slug) => S.LEAD_CAPTURE_COPY[slug].fr;

const charte = (S) => {
  const vides = Object.fromEntries(S.charterVars.map((v) => [v.key, `[${v.placeholder}]`])), pose = (t) => t.replace(/\{\{(\w+)\}\}/g, (_, k) => vides[k]);
  const aides = { referent: "La personne à qui l'équipe pose ses questions.", outils: 'Avec leur formule, ChatGPT Business par exemple.', date: 'Une fois la charte relue par votre conseil.' };
  const A = S.charterArticles, [modele, notes, ...reste] = envoi(S, 'charte-ia-entreprise').benefits;
  return {
    reperes: [['Format', 'En ligne, Word et PDF'], ['Longueur', `${A.length} articles, 8 minutes`], ['E-mail', 'Pour le PDF seulement']],
    ancre: 'recevoir-le-pdf', bouton: 'Recevoir le PDF par e-mail',
    corps: 'Vous recevez par e-mail le modèle vierge, en PDF. La version à compléter puis à faire signer est le fichier Word, à télécharger plus haut sur cette page.',
    benefices: [modele, notes, "Les champs que vous avez personnalisés sur la page, repris dans l'e-mail", ...reste],
    questions: 'Une question avant de la faire signer ?',
    fin: { h2: "Datez-la, faites-la relire, puis lisez-la avec l'équipe", texte: "Une charte rangée dans un dossier n'arrête personne.", mention: "Appel gratuit de 15 minutes, votre liste d'outils sous les yeux." },
    outil: { id: 'remplir', bloc: 'gabarit', bouton: ['Recevoir le PDF par e-mail', '#recevoir-le-pdf'], h2: 'Cinq champs, et la charte est à votre nom', intro: 'Ce que vous tapez prend la place des crochets, dans tout le texte. Rien ne quitte votre navigateur tant que vous ne demandez pas le PDF.',
      titre: S.charterTitle, champs: S.charterVars.map((v) => ({ cle: v.key, t: v.label, vide: vides[v.key], aide: aides[v.key], ac: v.key === 'entreprise' ? 'organization' : 'off' })),
      // la page tirée, à côté du formulaire et à la fin : le préambule, puis les articles qui s'ouvrent sur un champ
      bandes: [['', pose(S.charterPreamble)], ...A.flatMap((a, i) => (a.rules[0].includes('{{') ? [[`Article ${i + 1}`, pose(a.rules[0])]] : []))],
      articles: A.map((a, i) => ({ t: `Article ${i + 1}. ${a.title}`, intro: a.intro, regles: a.rules.map(pose), note: a.adapt })), adapter: 'À adapter avant diffusion.', bas: pose(S.charterClosing),
      avis: "Ce modèle fixe des règles internes d'usage. Il ne constitue pas un avis juridique : faites-le relire par votre conseil, et consultez le CSE si votre entreprise en a un, avant de l'annexer au règlement intérieur.",
      sources: ['Sources réglementaires citées :', ...S.charterSources.map((x) => `<a href="${x.href}">${x.label}</a>, ${x.checked}.`)],
      etats: { vide: "Rien n'est rempli pour l'instant. Vous pouvez aussi emporter la charte ainsi, avec ses crochets.", enCours: 'Les crochets qui restent attendent encore une réponse.', complet: "Plus un seul crochet : c'est votre charte. Il reste à la faire relire." },
      sortie: { word: 'Télécharger en Word', copier: 'Copier le texte', imprimer: 'Imprimer', note: 'Sans e-mail. Le fichier Word et la copie reprennent vos champs et retirent les notes.' },
      dits: { copie: 'Texte copié dans le presse-papiers.', bloque: "La copie automatique est bloquée par le navigateur. Sélectionnez le texte de la charte et copiez-le, ou prenez le fichier Word.", word: 'Fichier Word téléchargé :' } },
  };
};

const checklist = (S) => {
  const N = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix'], enLettres = (n) => N[n] ?? String(n), haut = (t) => t[0].toUpperCase() + t.slice(1), semaines = S.phases.reduce((n, p) => n + p.weeks.length, 0);
  return {
    lede: [`${haut(enLettres(S.prerequisites.length))} prérequis à lever d'abord, puis ${enLettres(S.phases.length)} phases de 30 jours : une case par action, et un livrable à rendre chaque semaine.`,
      `Cette checklist met en cases le plan de <a href="/ressources/guides/claude-pme">notre guide pour déployer Claude en PME</a> en 90 jours. Cochez en ligne, ou imprimez-la pour la réunion de lancement.`],
    reperes: [['Format', 'À cocher en ligne, PDF'], ['Longueur', `${S.prerequisites.length} prérequis, ${semaines} semaines`], ['E-mail', 'Pour le PDF seulement']],
    ancre: 'recevoir-le-pdf', bouton: 'Recevoir le PDF par e-mail',
    fin: { audit: 1, h2: "La checklist suppose un cas pilote. L'audit vous aide à le choisir.", texte: '45 minutes en visio, gratuit : nous passons vos process en revue tâche par tâche, et un ou deux chantiers ressortent classés, par écrit.' },
    outil: { id: 'cocher', bloc: 'checklist', h2: S.checklistTitle, intro: S.checklistIntro, champs: [...S.checklistFields],
      suivi: { t: 'Votre avancement', etiquette: 'Cases cochées', p: "Vos cases, vos champs et vos chiffres restent dans ce navigateur. Rien n'est envoyé.", semaines: 'Aller à une semaine' },
      avant: { id: 'ck-prerequis', repere: 'Avant J1', t: `Les ${S.prerequisites.length} prérequis`, cases: S.prerequisites.map((x) => [x.label, x.hint]) },
      phases: S.phases.map((p, i) => ({ id: `ck-${p.id}`, repere: `Phase ${i + 1}, ${p.range[0].toLowerCase()}${p.range.slice(1)}`, t: p.title, but: p.goal, semaines: p.weeks.map((w) => ({ repere: w.label, t: w.title, cases: w.items.map((x) => [x.label, x.hint]), rendu: w.deliverable })), passage: `Point de passage J${(i + 1) * 30}`, seuil: p.gate })),
      mots: { but: 'Objectif.', rendu: 'Livrable :', papier: ['Action', 'Responsable', 'Date'], signe: ['Décision prise le', 'Par'] },
      mesures: { id: 'ck-indicateurs', repere: 'À chaque bilan', t: 'Indicateurs à suivre', p: 'Notez la baseline avant J1, puis la même mesure à chaque point de passage.', tetes: ['Indicateur', ...S.metricColumns], lignes: [...S.metrics] },
      alertes: { id: 'ck-alertes', repere: 'Stop', t: "Signaux d'alerte", p: "Si l'un de ces signaux apparaît, on s'arrête et on corrige avant d'avancer.", liste: [...S.warnings] },
      bas: 'La méthode détaillée derrière chaque phase est dans le guide <a href="/ressources/guides/claude-pme">Déployer Claude dans votre PME</a>. Checklist de travail, pas un avis juridique.',
      sortie: { imprimer: 'Imprimer', effacer: 'Tout effacer', note: "Sans e-mail. L'impression reprend vos cases et vos champs." },
      dits: { sur: 'Effacer toutes les cases cochées et les champs saisis ?', vide: 'Checklist remise à zéro.' } },
  };
};

// les trois premières lignes sont des exemples : le calcul se voit avant qu'on ait rien rempli
const grille = () => ({
  reperes: [['Durée', '10 minutes pour 5 tâches'], ['Résultat', 'Classement et export CSV'], ['Vos données', 'Dans votre navigateur']],
  ancre: 'recevoir-par-email', bouton: 'Recevoir mon classement', entree: ['Remplir la grille', '#grille'],
  fin: { audit: 1, h2: "Une grille remplie est le point de départ de l'audit.", texte: 'Apportez-la au rendez-vous : en 45 minutes on vérifie les durées, on tranche les cas limites et on retient un ou deux chantiers. Gratuit, en visio.' },
  outil: { id: 'grille', bloc: 'grille', h2: 'Votre grille', intro: "Trois lignes d'exemple sont déjà remplies pour montrer le calcul. Remplacez-les par vos tâches : le classement se met à jour à chaque saisie.",
    sans: 'La grille a besoin de JavaScript pour calculer. Activez-le, ou appliquez la formule décrite plus bas dans un tableur.',
    champs: { task: 'Tâche', n: 'Nombre de fois', per: 'Période', min: 'Durée (min)', rules: 'Les règles sont', data: 'Les données sont' }, frequence: 'Fréquence', invite: 'Ex. saisie des factures fournisseurs',
    choix: { per: [['day', 'par jour'], ['week', 'par semaine'], ['month', 'par mois']], rules: [['1', 'Toujours les mêmes'], ['0.6', 'Des exceptions régulières'], ['0.2', 'Au cas par cas']], data: [['1', 'Déjà dans un outil'], ['0.7', 'En partie (e-mails, PDF)'], ['0.3', 'Papier, téléphone, mémoire']] },
    exemples: [{ task: 'Ressaisie des commandes reçues par e-mail', n: 30, per: 'day', min: 4, rules: '1', data: '0.7' }, { task: 'Relance des devis sans réponse', n: 40, per: 'week', min: 6, rules: '0.6', data: '1' }, { task: 'Reporting hebdomadaire des ventes', n: 1, per: 'week', min: 90, rules: '1', data: '1' }],
    rendus: { rang: 'Rang', heures: 'Heures par mois', score: 'Priorité', total: 'Total recensé' },
    gestes: { ajouter: 'Ajouter une tâche', csv: 'Exporter en CSV', vider: 'Vider la grille', oter: 'Supprimer' }, dits: { vide: 'Grille vidée.', csv: 'Fichier CSV téléchargé' },
    classement: { t: 'Classement', vide: 'Ajoutez une tâche avec une fréquence et une durée pour voir le classement.', sansNom: 'Tâche sans nom' },
    calcul: { t: "Comment c'est calculé", lignes: [['Heures par mois', 'nombre de fois × durée ÷ 60, ramené au mois : 21 jours ouvrés, 4,33 semaines.'], ['Faisabilité', 'règles (1, 0,6 ou 0,2) × données (1, 0,7 ou 0,3).'], ['Priorité', 'heures par mois × faisabilité. Une tâche lourde mais floue passe derrière une tâche moyenne aux règles stables.']],
      p: 'Ces chiffres sont vos estimations. La priorité classe des tâches entre elles, elle ne dit pas combien de temps sera réellement récupéré : cela dépend de vos outils, de vos exceptions et de la part qui restera validée par un humain.' } },
});

// les étiquettes sur la tranche du comptoir, sous l'ouverture
export const SOMMAIRES = {
  'charte-ia-entreprise': [['À votre nom', '#remplir'], ['En Word', '#emporter'], ['Données interdites', '#interdits'], ['Obligation', '#loi'], ['Questions', '#questions']],
  'checklist-90-jours-claude': [['Prérequis', '#ck-prerequis'], ['Phase 1', '#ck-cadrer'], ['Phase 2', '#ck-fiabiliser'], ['Phase 3', '#ck-etendre'], ['Indicateurs', '#ck-indicateurs'], ['Alertes', '#ck-alertes']],
  'grille-taches-a-automatiser': [['La grille', '#grille'], ['Le classement', '#classement'], ['Comment le lire', '#lire'], ['Par e-mail', '#recevoir-par-email']],
};
export default { 'charte-ia-entreprise': charte, 'checklist-90-jours-claude': checklist, 'grille-taches-a-automatiser': grille };
