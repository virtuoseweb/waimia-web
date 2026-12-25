// Texte du document envoyé par e-mail : private/telechargements/charte-ia-pme-modele-waimia.pdf
// Après une modification : node scripts/gen-lead-pdf.mjs charte-ia-entreprise
import { charterArticles, charterClosing, charterPreamble, charterTitle, charterVars } from '../../../src/data/charte-ia-pme.ts';

const vierge = (t) => t.replace(/\{\{(\w+)\}\}/g, (_, cle) => `[${charterVars.find((v) => v.key === cle).placeholder}]`);

export default {
  slug: 'charte-ia-entreprise',
  silo: 'conformite',
  titre: 'Charte IA : quelles règles, et qui la signe ?',
  promesse: "Neuf articles prêts à reprendre. Vous saurez quoi compléter avant de les diffuser, et à qui les faire signer.",
  pour: 'Dirigeants de TPE et PME',
  mois: 'décembre 2026',

  appels: {
    couverture: "{{audit.duree}} en visio, et la première tâche, par écrit.",
    fiche: "Quelle tâche en premier ? {{audit.duree}} en visio avec Simon, et la réponse par écrit.",
  },
  reponse: {
    titre: "La direction l'établit, chaque utilisateur la signe",
    texte: "La charte dit quels outils sont permis et quelles données n'y passent jamais. Elle dit aussi qui relit. La direction la date et la signe. Toute personne qui utilise un outil d'IA pour l'entreprise la signe aussi, prestataires compris.",
    points: [
      "Ce PDF se lit. La version à compléter et à signer est le fichier Word.",
      "Prenez les décisions de la fiche avant d'ouvrir le Word.",
      "La loi n'oblige pas à nommer un référent. Dans une TPE, c'est souvent le dirigeant.",
    ],
  },

  fiche: {
    titre: "Vos décisions",
    consigne: "Un article, une décision. Reportez ensuite vos réponses dans le Word.",
    champs: [
      { type: 'case', libelle: "Article 1. Notre charte informatique existe et elle est à jour" },
      { type: 'texte', libelle: "Article 2. Les outils permis, avec leur formule", lignes: 2 },
      { type: 'case', libelle: "Article 2. Pour chaque outil, nous savons où vont les données et si elles servent à l'entraînement" },
      { type: 'texte', libelle: "Article 3. Vos données interdites en plus", aide: "Plans, formules, fichiers clients.", lignes: 1 },
      { type: 'texte', libelle: "Article 4. Les documents relus par deux personnes", aide: "Devis, contrats, communiqués.", lignes: 1 },
      { type: 'texte', libelle: "Article 5. Vos automatisations, et leur responsable", aide: "Écrivez « aucune » si c'est le cas.", lignes: 1 },
      { type: 'texte', libelle: "Article 6. La phrase qui prévient qu'un assistant automatique répond", lignes: 1 },
      { type: 'case', libelle: "Article 7. Nos contrats disent la part de l'IA dans ce que nous livrons" },
      { type: 'texte', libelle: "Article 8. Le référent, et la date de la formation", lignes: 1 },
      { type: 'texte', libelle: "Article 9. L'adresse de signalement, et la personne chargée des données personnelles", lignes: 1 },
      { type: 'tableau', titre: "Qui signe", colonnes: ['Qui', 'Combien', 'Signé le'], lignes: [['La direction', '', ''], ['Les salariés, alternants et stagiaires', '', ''], ['Les prestataires', '', '']] },
    ],
  },

  verdicts: {
    titre: 'Diffuser ou attendre',
    texte: "Le premier cas qui vous ressemble est le bon.",
    cas: [
      {
        si: "Si une charte à jour est signée",
        alors: "Rien à faire pour l'instant. Relisez-la une fois par an, et à chaque nouvel outil.",
        lien: ['Vérifier vos autres obligations', '/conformite-ia'],
        rien: true,
      },
      {
        si: "S'il vous manque une décision",
        alors: "Prenez-la avant d'ouvrir le Word. Commencez par la liste des outils permis et le nom du référent.",
        lien: ['Comparer les assistants IA', '/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme'],
      },
      {
        si: "Si vous l'annexez au règlement intérieur",
        alors: "Consultez d'abord le comité social et économique (CSE), si votre entreprise en a un.",
        lien: ['Consulter le CSE sur un outil IA', '/blog/consultation-cse-ia'],
      },
      {
        si: "Si toutes vos décisions sont prises",
        alors: "Complétez le Word et faites-le relire par votre conseil. Vous pouvez ensuite le faire signer.",
        lien: ['Télécharger la version Word', '/ressources/outils/charte-ia-entreprise'],
      },
    ],
  },

  // Le modèle lui-même : celui de la page, mot pour mot. Un champ non rempli s'y lit entre crochets.
  blocs: [
    { id: 'preambule', titre: charterTitle, chapeau: "Le modèle complet. Les crochets se remplissent dans la version Word.", texte: [vierge(charterPreamble)] },
    ...charterArticles.map((a, i) => ({ id: `article-${i + 1}`, titre: `Article ${i + 1}. ${a.title}`, texte: [...(a.intro ? [a.intro] : []), ...a.rules].map(vierge) })),
    { id: 'version', titre: 'Version et origine', texte: [vierge(charterClosing)] },
  ],

  suite: {
    titre: "Choisissons la première tâche à confier à l'IA",
    texte: "{{audit.promesse}} Ce n'est pas un audit de conformité.",
    joindre: "Joignez votre fiche en répondant à notre e-mail : Simon la lit.",
    pages: [
      ["Ce que l'AI Act demande à une PME", '/blog/ai-act-pme-utilisatrice-ia', "Les dates et les obligations, usage par usage."],
      ["Former l'équipe à l'IA", '/formations/ia-entreprise', "Pour tenir l'article 8 de la charte."],
    ],
  },

  sources: [
    { qui: 'Union européenne', quoi: "Règlement (UE) 2026/1744 du 8 juillet 2026, article 1er, point 5", date: 'lu le 6 décembre 2026', url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj' },
    { qui: 'Commission européenne', quoi: "Maîtrise de l'IA, questions et réponses", date: 'mise à jour le 26 novembre 2026', url: 'https://digital-strategy.ec.europa.eu/fr/faqs/ai-literacy-questions-answers' },
  ],
  limites: "Ce modèle fixe des règles internes d'usage. Il ne constitue pas un avis juridique.",

  email: {
    objet: 'Charte IA : qui la signe chez vous ?',
    apercu: "Le modèle à lire est joint. La version Word se complète et se signe.",
    utile: "Commencez par l'article 3. Envoyez à l'équipe la liste des données qui ne passent jamais par un outil d'IA, sans attendre le reste.",
    question: "Quels outils d'IA votre équipe utilise-t-elle déjà ?",
  },
};
