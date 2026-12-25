// Texte du document envoyé par e-mail : private/telechargements/checklist-systeme-commercial-automatise.pdf
// Après une modification : node scripts/gen-lead-pdf.mjs checklist-systeme-commercial-automatise
const TEST = ["Oui", "En partie", "Non"];

export default {
  slug: "checklist-systeme-commercial-automatise",
  silo: "commercial",
  titre: "Système commercial : par où commencer",
  promesse: "Cinq tests sur vos vraies demandes. À la fin, vous savez quelle étape réparer en premier et qui s'en charge.",
  pour: "Dirigeants de TPE et PME",
  duree: "Une séance de travail, avec les personnes concernées",
  mois: "décembre 2026",

  appels: {
    couverture: "{{audit.duree}} en visio. Vous saurez, par écrit, où vous perdez des demandes.",
    fiche: "Montrez cette fiche à Simon : {{audit.duree}} en visio, et par écrit l'étape à réparer en premier.",
  },
  reponse: {
    titre: "Commencez par la première étape qui lâche",
    texte: "Votre vente tient sur cinq étapes : l'arrivée des demandes, leur suivi, les relances, le devis et la mesure. Prenez-les dans cet ordre, car une demande perdue à l'arrivée ne sera jamais relancée.",
    points: [
      "Réparez avant d'automatiser. Sinon l'outil refait la même erreur, plus vite.",
      "Automatisez ensuite le plus répétitif, souvent l'accusé de réception puis la relance.",
      "Relisez tout ce qui part chez un client, jusqu'à ce que l'outil ait fait ses preuves.",
      "Avant de commencer, relevez votre délai de réponse et le temps passé par devis.",
    ],
  },

  fiche: {
    titre: "Vos cinq tests",
    consigne: "Répondez « Oui » si vous l'avez vérifié sur un cas réel. « C'est ce qui est prévu » vaut un « Non ».",
    champs: [
      { type: "choix", libelle: "Arrivée : trois tests, par formulaire, e-mail et téléphone, finissent au même endroit.", options: TEST },
      { type: "choix", libelle: "Suivi : dans le CRM (logiciel clients) ou le tableau, chaque demande ouverte a un nom et une date.", options: TEST },
      { type: "choix", libelle: "Relances : elles partent seules et s'arrêtent dès que le client répond, même par téléphone.", options: TEST },
      { type: "choix", libelle: "Devis : le même travail a le même prix, quelle que soit la personne qui chiffre.", options: TEST },
      { type: "choix", libelle: "Mesure : vous savez en combien de temps la dernière demande a reçu une vraie réponse.", options: TEST },
      {
        type: "tableau",
        titre: "Trois chiffres à relever pendant une semaine",
        colonnes: ["Ce que vous mesurez", "Cette semaine", "Dans un mois"],
        lignes: [
          ["Délai avant la première réponse utile", "", ""],
          ["Temps passé par devis", "", ""],
          ["Devis ouverts sans prochaine date", "", ""],
        ],
      },
      { type: "texte", libelle: "La première étape sans « Oui »", aide: "C'est elle que vous réparez. Les suivantes attendent.", lignes: 1 },
      { type: "texte", libelle: "Qui s'en charge, et qui remplace cette personne", aide: "Deux noms.", lignes: 1 },
      { type: "texte", libelle: "Ce qui change lundi", aide: "Une phrase, un verbe.", lignes: 2 },
      { type: "texte", libelle: "Date du second relevé", aide: "Un mois après le premier.", lignes: 1 },
    ],
  },

  verdicts: {
    titre: "Ce que votre fiche vous dit",
    texte: "La première ligne qui vous correspond est la bonne.",
    cas: [
      {
        si: "Si « Arrivée » n'a pas de « Oui »",
        alors: "Faites arriver toutes les demandes au même endroit.",
        lien: ["Automatisation CRM pour PME", "/services/crm-scoring-routing"],
      },
      {
        si: "Si « Suivi » n'a pas de « Oui »",
        alors: "Mettez un nom et une date sur chaque demande.",
        lien: ["Mettre son CRM en route", "/services/crm-scoring-routing"],
      },
      {
        si: "Si « Relances » n'a pas de « Oui »",
        alors: "Écrivez d'abord trois messages, leurs dates et ce qui les arrête. Vous automatiserez après.",
        lien: ["Relance automatique des devis et des factures", "/services/sequences-de-suivi"],
      },
      {
        si: "Si « Devis » n'a pas de « Oui »",
        alors: "Rassemblez vos prix dans un seul catalogue. Sous un devis par semaine, un bon modèle suffit.",
        lien: ["Devis automatisé", "/ressources/guides/devis-automatise"],
      },
      {
        si: "Si ces quatre étapes ont un « Oui »",
        alors: "Rien à automatiser pour l'instant. Relevez d'abord vos trois chiffres.",
        rien: true,
        lien: ["Calculer le retour d'une automatisation", "/ressources/outils/calculateur-roi-ia"],
      },
    ],
  },

  blocs: [
    {
      id: "suivi",
      titre: "Les demandes et leur suivi",
      chapeau: "Un CRM mal tenu fait pire qu'un tableur : il donne l'illusion que tout est suivi. Si vous n'en avez pas, un tableau partagé suffit pour commencer.",
      cartes: [
        { point: "Tous les canaux sont sur la liste", comment: "Formulaire, e-mail, téléphone, réseaux, salons : cherchez où atterrit chacun.", alerte: "Un canal arrive dans une boîte personnelle.", source: false },
        { point: "Les étapes ont le même sens pour tous", comment: "Demandez à deux personnes ce que veut dire « proposition envoyée ».", alerte: "Vous entendez deux définitions.", source: false },
        { point: "Les champs sont peu nombreux et remplis", comment: "Comptez les champs vides sur dix fiches récentes.", alerte: "Plus de la moitié sont vides : vous en demandez trop.", source: false },
        { point: "Une personne tient l'outil, une autre la remplace", comment: "Demandez qui nettoie, qui ajoute un champ, qui change une étape.", alerte: "Tout le monde modifie, personne n'est responsable.", source: false },
      ],
    },
    {
      id: "relances",
      titre: "Les relances",
      chapeau: "Pour un devis sans réponse, trois messages suffisent. Un rappel court au bout de quelques jours, un deuxième qui apporte du neuf, un dernier avant la fin de validité. Ensuite, appelez ou classez le devis.",
      cartes: [
        { point: "Chaque message parle du dossier", comment: "Relisez-le à la place du client et cherchez une phrase qui ne concerne que lui.", alerte: "Il pourrait venir de n'importe qui.", source: false },
        { point: "Un devis refusé se note en un clic", comment: "Demandez à un vendeur de passer un devis en « refusé » devant vous.", alerte: "Il ouvre trois écrans : il ne le fera pas.", source: false },
      ],
    },
    {
      id: "devis",
      titre: "Le devis",
      chapeau: "L'IA y sert à une chose : lire une demande en texte libre et en tirer les lignes du devis. Le prix reste un calcul, fait à partir de votre catalogue.",
      cartes: [
        { point: "Le prix vient du catalogue", comment: "Changez un prix dans le catalogue, puis refaites un devis : le nouveau prix doit y être.", alerte: "Un prix corrigé dans un devis, jamais dans le catalogue.", source: false },
        { point: "Une information manque, l'outil pose la question", comment: "Donnez-lui une demande volontairement incomplète.", alerte: "Le brouillon comble le trou avec une supposition.", source: false },
        { point: "Une personne envoie le devis", comment: "Un devis est une offre de contrat. Il vous engage dès que le client l'a accepté.", alerte: "Un devis part sans relecture.", source: true },
      ],
      encadre: {
        titre: "Neuf activités ont un devis obligatoire",
        texte: "Ce sont les travaux et dépannages du bâtiment et de la maison, le déménagement et la location de voiture. S'y ajoutent l'optique, les appareils auditifs, les services à la personne, l'aide à la perte d'autonomie, la chirurgie esthétique et le funéraire. Lisez la fiche officielle de votre activité, puis écrivez ses mentions une fois dans votre modèle.",
      },
    },
  ],

  exemple: {
    titre: "Un mois de trente devis, si le brouillon arrive tout prêt",
    texte: "Ces chiffres sont des hypothèses, à remplacer par vos relevés. Trente devis à quarante minutes prennent vingt heures par mois. Si chaque brouillon se relit en huit minutes, il en reste quatre. L'écart est de seize heures.",
  },

  suite: {
    titre: "Parlons de l'étape à réparer",
    texte: "L'audit est gratuit : {{audit.duree}} en visio avec Simon, à partir de vos cinq tests. Vous recevez ensuite par écrit, sous {{audit.delai}}, un ou deux chantiers classés. Si rien ne vaut le coup, il vous le dit.",
    joindre: "Joignez votre fiche en répondant à notre e-mail : Simon la lit.",
    pages: [
      ["Prospection automatisée", "/services/prospection-automatisee", "les messages et les relances, si vous préférez les faire installer"],
      ["Grille des tâches à automatiser", "/ressources/outils/grille-taches-a-automatiser", "pour comparer vos autres tâches avant de choisir"],
    ],
  },

  sources: [
    { qui: "Service-Public, espace entreprises", quoi: "Fiche « Devis » (F31144) : neuf activités à devis obligatoire, valeur d'offre de contrat", date: "vérifiée le 9 septembre 2022, lue le 24 décembre 2026", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F31144" },
    { qui: "Waimia", quoi: "Guide « Devis automatisé » : l'exemple des trente devis, hypothèses de l'auteur", date: "mis à jour le 11 novembre 2026", url: "https://waimia.com/ressources/guides/devis-automatise" },
  ],
  limites: "Ces tests viennent de la pratique de Waimia et n'ont pas été mesurés. Aucune source lue ne chiffre le gain d'une relance automatique. Si ce sont les demandes qui manquent, cette fiche ne vous aidera pas : elle traite celles qui arrivent.",

  email: {
    objet: "Votre checklist : l'étape à réparer en premier",
    apercu: "Cinq tests à faire sur vos vraies demandes, et une fiche à remplir.",
    utile: "Un test à faire avant d'ouvrir le document : remplissez votre propre formulaire, puis appelez votre numéro comme le ferait un client. Si les deux demandes n'arrivent pas au même endroit, commencez par là.",
    suite: "L'audit est gratuit : {{audit.duree}} en visio avec moi, à partir de vos cinq tests. Vous recevez ensuite par écrit, sous {{audit.delai}}, un ou deux chantiers classés. Si rien ne vaut le coup, je vous le dis.",
    question: "Par où arrivent la plupart de vos demandes aujourd'hui ?",
  },
};
