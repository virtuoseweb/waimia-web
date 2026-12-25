// Texte du document envoyé par e-mail : private/telechargements/grille-audit-site-internet.pdf
// Après une modification : node scripts/gen-lead-pdf.mjs grille-audit-site-internet
export default {
  slug: 'grille-audit-site-internet',
  silo: 'web',
  titre: 'Mon site : le corriger ou le refaire ?',
  promesse: "Remplissez la fiche en 45 minutes. Vous saurez ce qui se corrige tout de suite et si la plateforme est à changer.",
  pour: 'Dirigeants de TPE et PME',
  duree: '45 minutes',
  mois: 'décembre 2026',

  appels: {
    couverture: "{{audit.duree}} en visio, et le premier chantier, par écrit.",
    fiche: "Montrez cette fiche à Simon : {{audit.duree}} en visio, et le premier chantier, par écrit.",
  },
  reponse: {
    titre: "Corrigez d'abord. Refaites si la plateforme bloque.",
    texte: "Beaucoup de défauts se règlent sans refonte. Corrigez-les, puis refaites les mêmes mesures. Ce qui résiste vient de la plateforme, l'outil qui fait tourner le site (WordPress, Shopify et les autres). Trois situations justifient d'en changer. Une seule suffit.",
    points: [
      "Le site reste lent, même avec des images allégées et sans extensions inutiles.",
      "Les mises à jour cassent le site.",
      "Votre équipe a besoin d'un développeur pour changer une page.",
      "À lui seul, un graphisme qui a vieilli ne suffit pas.",
    ],
  },

  fiche: {
    titre: "Votre relevé",
    consigne: "Ouvrez votre site sur un téléphone, puis sur un ordinateur. La suite du document dit comment vérifier chaque point. Les trois dernières questions décident de la refonte.",
    champs: [
      { type: 'texte', libelle: "Adresse du site et date du relevé", lignes: 1 },
      { type: 'texte', libelle: "Demandes reçues par le site le mois dernier", aide: "Formulaires et appels. Écrivez « inconnu » si personne ne les compte.", lignes: 1 },
      { type: 'choix', libelle: "Sur téléphone, le bouton de contact se voit sans faire défiler", options: ['En ordre', 'À corriger'] },
      { type: 'choix', libelle: "Une demande d'essai arrive chez la bonne personne", options: ['En ordre', 'À corriger'] },
      { type: 'choix', libelle: "Sur téléphone, la page d'accueil s'affiche en 2,5 secondes au plus", options: ['En ordre', 'À corriger'] },
      { type: 'choix', libelle: "Sur téléphone, tout se lit et se remplit sans zoomer", options: ['En ordre', 'À corriger'] },
      { type: 'choix', libelle: "Vos pages importantes apparaissent dans Google", options: ['En ordre', 'À corriger'] },
      { type: 'choix', libelle: "Aucune page n'annonce une offre ou un prix périmé", options: ['En ordre', 'À corriger'] },
      { type: 'choix', libelle: "Vos offres et vos prix se sélectionnent à la souris, comme du texte", options: ['En ordre', 'À corriger'] },
      { type: 'choix', libelle: "Le nom de domaine est à votre nom, et la sauvegarde a été testée", options: ['En ordre', 'À corriger'] },
      { type: 'texte', libelle: "Ce que vous voudriez changer sans y arriver", lignes: 2 },
      { type: 'choix', libelle: "Après un nettoyage des images et des extensions, le site reste lent", options: ['Oui', 'Non', 'Je ne sais pas'] },
      { type: 'choix', libelle: "Les mises à jour cassent le site", options: ['Oui', 'Non', 'Je ne sais pas'] },
      { type: 'choix', libelle: "Il faut un développeur pour changer une page", options: ['Oui', 'Non', 'Je ne sais pas'] },
    ],
  },

  verdicts: {
    titre: 'Corriger ou refaire',
    texte: "Le premier cas qui vous ressemble est le bon.",
    cas: [
      {
        si: "Si l'une des trois dernières questions donne « Oui »",
        alors: "La refonte se justifie. Sans l'attendre, réparez ce qui empêche une demande d'arriver.",
        lien: ['Préparer la refonte', '/ressources/guides/refonte-site-internet'],
      },
      {
        si: "Si l'une des trois est « Je ne sais pas »",
        alors: "Ne signez pas de devis de refonte aujourd'hui. Vérifions ce point ensemble, pendant l'audit gratuit.",
        lien: ["Voir comment se passe l'audit", '/audit-ia-pme'],
      },
      {
        si: "S'il reste des « À corriger »",
        alors: "Corrigez dans le site actuel, puis refaites ce relevé. Votre prestataire peut s'en charger.",
        lien: ['Obtenir la liste des corrections', '/services/audit-seo-technique'],
      },
      {
        si: "Si tout est « En ordre »",
        alors: "Rien à faire pour l'instant. Gardez cette fiche datée comme point de comparaison.",
        lien: ['Relire la méthode plus tard', '/ressources/outils/grille-audit-site-internet'],
        rien: true,
      },
    ],
  },

  blocs: [
    {
      id: 'verifier',
      titre: "Comment vérifier chaque point",
      chapeau: "La mention « source » renvoie à une documentation datée, citée en fin de document. Le reste vient de notre pratique, que nous n'avons pas mesurée.",
      cartes: [
        { point: "Le bouton de contact", comment: "Partez de la page d'accueil et comptez les gestes jusqu'au formulaire.", alerte: "Vous cherchez votre chemin. Un visiteur le cherchera aussi.", source: false },
        { point: "La demande d'essai", comment: "Remplissez votre formulaire avec une adresse personnelle. Notez qui la reçoit, et quand.", alerte: "Rien n'arrive, ou la demande tombe dans une boîte que personne ne lit.", source: false },
        { point: "La vitesse", comment: "Passez l'accueil dans PageSpeed Insights, l'outil gratuit de Google. Sur mobile, lisez le LCP, le temps d'affichage du plus grand élément.", alerte: "Plus de 2,5 secondes, ou des photos de plusieurs mégaoctets.", source: true },
        { point: "Les gestes et les sauts", comment: "Dans le même outil, l'INP mesure la réaction à un geste, 200 millisecondes au plus. Le CLS mesure les sauts de la page, 0,1 au plus.", alerte: "Un bouton tarde à répondre, ou bouge pendant le chargement.", source: true },
        { point: "La version téléphone", comment: "Google classe votre site d'après elle. Comparez-la, page par page, à la version ordinateur.", alerte: "Un prix ou un bouton n'existe que sur ordinateur.", source: true },
        { point: "La présence dans Google", comment: "Dans Search Console, outil gratuit de Google, ouvrez « Indexation des pages ». Lisez la raison donnée pour chaque page écartée.", alerte: "Une page importante est écartée, ou l'accès est chez un ancien prestataire.", source: true },
        { point: "Les assistants IA", comment: "Un prix qui ne se sélectionne pas est une image. Ouvrez aussi votresite.fr/robots.txt, qui dit quels robots peuvent lire le site. Chez OpenAI, OAI-SearchBot sert à la recherche et GPTBot à l'entraînement.", alerte: "Un robot est bloqué sans que personne l'ait décidé.", source: true },
        { point: "Les accès et la sauvegarde", comment: "Demandez à quel nom sont le domaine et l'hébergement, et quand la sauvegarde a été restaurée pour la dernière fois.", alerte: "Personne ne sait répondre.", source: false },
        { point: "Mentions légales et cookies", comment: "Cherchez le lien en pied de page, puis ouvrez le site en navigation privée. Refuser doit être aussi facile qu'accepter.", alerte: "Le lien manque, ou des traceurs se chargent sans accord.", source: true },
      ],
    },
    {
      id: 'corriger-ou-refaire',
      titre: "Ce qui se corrige, ce qui vient de la plateforme",
      tableau: {
        colonnes: ['Sujet', 'Se corrige sans refonte', 'Vient de la plateforme'],
        lignes: [
          ['Demandes', "Déplacer un bouton, raccourcir un formulaire, réparer l'envoi", "Le modèle de page impose le parcours"],
          ['Vitesse', "Compresser les images, retirer des scripts", "La lenteur résiste au nettoyage"],
          ['Google', "Lever un blocage oublié, réparer une redirection", "Les adresses ne se modifient pas"],
          ['Contenus', "Réécrire, fusionner, supprimer", "Chaque page passe par un développeur"],
          ['Assistants IA', "Remettre en texte ce qui est en image", "Le contenu ne peut pas s'afficher en texte"],
        ],
      },
    },
    {
      id: 'plateforme',
      titre: "Si vous refaites, choisissez selon qui fera vivre le site",
      cartes: [
        { point: "Un site codé, avec un assistant IA", comment: "Rapide, sans extension. Vous demandez un changement par écrit, l'assistant le prépare, vous validez. C'est notre choix.", alerte: "Demandez à pouvoir reprendre le code et le confier à quelqu'un d'autre.", source: false },
        { point: "WordPress", comment: "Vous en avez déjà un que l'équipe connaît, ou une extension précise vous est indispensable.", alerte: "Extensions et mises à jour sont à surveiller.", source: false },
        { point: "Webflow", comment: "Votre site y est déjà, de quelques dizaines de pages, avec peu d'outils à relier.", alerte: "L'export ne reprend pas les contenus. Demandez qui détient le compte.", source: false },
        { point: "Shopify", comment: "La vente en ligne fait l'essentiel de votre activité.", alerte: "Applications et commissions de paiement s'ajoutent à la facture.", source: false },
        { point: "Lovable", comment: "Vous voulez vite une maquette qui fonctionne, pour tester une idée.", alerte: "Le code se relit avant toute mise en ligne.", source: false },
      ],
    },
    {
      id: 'proteger',
      titre: "Avant de refaire, protégez ce qui marche",
      texte: [
        "Notez la date, les demandes du mois, les pages présentes dans Google et la vitesse sur téléphone. Sans ces chiffres, personne ne pourra dire si la refonte a servi.",
        "Listez aussi vos pages actuelles : chaque ancienne adresse devra renvoyer vers la nouvelle. Google recommande de garder ces redirections aussi longtemps que possible, en général au moins un an. Il conseille de ne changer qu'une chose à la fois.",
      ],
      encadre: { titre: "Le prix d'un site chez Waimia", texte: "{{prix.web.site.vitrine}} € HT pour un site vitrine, {{prix.web.site.boutique}} € HT pour une boutique en ligne, {{prix.web.site.complet}} € HT pour un site complet. Le délai est écrit dans votre devis." },
    },
  ],

  suite: {
    titre: "Regardons votre site ensemble",
    texte: "{{audit.promesse}}",
    joindre: "Joignez votre fiche en répondant à notre e-mail : Simon la lit.",
    pages: [
      ['Refondre un site sans perdre ses visites', '/ressources/guides/refonte-site-internet', "Les étapes, et les redirections à préparer avant la maquette."],
      ["Écrire le cahier des charges d'un site", '/ressources/guides/cahier-des-charges-site-internet', "Pour recevoir des devis que vous pourrez comparer."],
      ['Création et refonte de site', '/services/site-web-ia', "Ce que Waimia livre et ce que chaque formule comprend."],
    ],
  },

  sources: [
    { qui: 'web.dev', quoi: 'Web Vitals, seuils de vitesse mesurés au 75e centile', date: 'mise à jour le 31 octobre 2024', url: 'https://web.dev/articles/vitals' },
    { qui: 'Google', quoi: 'À propos de PageSpeed Insights', date: 'mise à jour le 21 octobre 2024', url: 'https://developers.google.com/speed/docs/insights/v5/about' },
    { qui: 'Google', quoi: 'Indexation à partir de la version mobile', date: 'mise à jour le 10 décembre 2025', url: 'https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing' },
    { qui: 'Google', quoi: 'Aide Search Console, indexation des pages', date: 'lue le 24 décembre 2026', url: 'https://support.google.com/webmasters/answer/7440203' },
    { qui: 'Google', quoi: "Migrations de sites avec changement d'adresses", date: 'mise à jour le 8 décembre 2026', url: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes' },
    { qui: 'OpenAI', quoi: 'Robots OAI-SearchBot et GPTBot', date: 'lue le 24 décembre 2026', url: 'https://developers.openai.com/api/docs/bots' },
    { qui: 'Service-Public', quoi: "Mentions obligatoires d'un site professionnel", date: 'vérifiée le 19 juin 2026', url: 'https://entreprendre.service-public.gouv.fr/vosdroits/F23455' },
    { qui: 'CNIL', quoi: 'Questions-réponses sur les cookies et traceurs', date: '29 avril 2026', url: 'https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ' },
  ],
  limites: "Cette fiche ne remplace ni un audit de sécurité ni un avis juridique. Aucune source lue ne chiffre l'effet d'une correction sur le nombre de demandes, et rien ne garantit une position dans Google.",

  email: {
    objet: 'Votre site : le corriger ou le refaire ?',
    apercu: "La fiche se remplit en 45 minutes, votre site ouvert sur un téléphone.",
    utile: "Un essai à faire tout de suite : envoyez-vous une demande par votre propre formulaire, puis regardez qui la reçoit et quand.",
    question: "Qu'est-ce que vous n'arrivez pas à changer sur votre site aujourd'hui ?",
  },
};
