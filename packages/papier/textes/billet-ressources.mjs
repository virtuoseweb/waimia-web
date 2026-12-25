export default {
  page: { modele: 'billet-ressources', route: '/ressources/outils', requete: '', title: '' },
  sections: [
    { id: 'heros', boutons: [['15 min avec Simon', 'APPEL']], mention: "Un appel gratuit de 15 min, et mon avis sur votre cas." },
    { id: 'reponse', h2: 'La réponse courte' },
    { id: 'ressource', boutons: [['Voir le document', '/ressources']], mention: 'Vous préférez en parler ? [15 min avec Simon](APPEL), et vous repartez avec une réponse.' },
    { id: 'auteur', fonction: 'ingénieur en systèmes\u00a0IA' },
    { id: 'suites', h2: 'À lire ensuite' },
    { id: 'questions', h2: 'Questions fréquentes' },
    { id: 'cloture', h2: 'Une question sur votre cas ?', p: ["Décrivez-moi votre situation. En 15 min, vous repartez avec la prochaine étape, même si c'est d'attendre."], boutons: [['15 min avec Simon', 'APPEL']] },
    { id: 'silos', h3: 'Se faire aider', liens: {
      applications: ['Logiciel métier sur mesure', '/services/applications-internes'], automatisation: ["Agence d'automatisation IA", '/services/systemes-operationnels-ia'], agents: ['Agents IA pour entreprise', '/services/agents-ia'],
      claude: ['Claude en entreprise', '/services/integration-claude'], web: ['Création de site internet', '/services/site-web-ia'], commercial: ['Agence de prospection B2B', '/services/prospection-automatisee'], acquisition: ['Agence IA marketing', '/services/ia-marketing'],
      donnees: ['Reporting pour PME', '/services/donnees-reporting'], conseil: ['Consultant IA', '/services/consultant-ia-claude'], conformite: ['Conformité IA : RGPD et AI Act', '/conformite-ia'], formation: ['Formations IA', '/formations'] } },
    { id: 'diagnostic-maturite-ia', boutons: [['Faire le diagnostic', '/ressources/diagnostics/maturite-ia']] },
    { id: 'grille-taches-a-automatiser', boutons: [['Classer mes tâches', '/ressources/outils/grille-taches-a-automatiser']] },
    { id: 'calculateur-roi-ia', forme: 'distributeur', h2: 'Chiffrez le gain avant de vous engager',
      p: ["Donnez vos heures perdues chaque semaine, leur coût et la part qui peut s'automatiser. Le calculateur rend tout de suite le temps récupérable, sans inscription."],
      boutons: [['Calculer mon gain', '/ressources/outils/calculateur-roi-ia']],
      mention: 'Un doute sur le résultat ? [15 min avec Simon](APPEL), et vous repartez avec un chiffre relu.',
      exemple: { h3: 'Exemple, sur 46 semaines', champs: [['Heures par semaine', '20 h'], ['Coût horaire', '50 €'], ['Part automatisable', '50 %']], ticket: [['Temps récupérable', '460 h par an'], ['Valeur de ce temps', '23 000 € par an']] } },
  ],
};
