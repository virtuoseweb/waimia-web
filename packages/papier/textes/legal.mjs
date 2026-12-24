export default {
  page: { modele: 'legal', route: '/politique-confidentialite', requete: '', title: 'Politique de confidentialité · Waimia' },


  sections: [
    { id: 'reperage', fond: 'papier', 
      fil: [['Accueil', '/'], ['Politique de confidentialité']],
      h1: 'Politique de confidentialité.',
      reponse: "Waimia recueille ce que vous écrivez dans un formulaire et les pages vues, pour vous répondre et mesurer la fréquentation. Une relance peut suivre, trois jours après l'envoi d'une ressource, si le formulaire l'annonce. Vos données de contact, conservées 3 ans, ne sont pas vendues. Pour les consulter, corriger ou effacer, écrivez à [contact@virtuoseweb.fr](mailto:contact@virtuoseweb.fr) : réponse sous 30 jours.",
      revision: 'Version 1.3, révisée le 22 décembre 2026.',
      sommaire: [

        ['Qui est responsable de mes données ?', '#responsable'],
        ['Que recueillez-vous ?', '#donnees-collectees'],
        ['À quoi servent-elles ?', '#finalites'],
        ['Sur quelle base légale ?', '#bases-legales'],
        ['Déposez-vous des cookies ?', '#cookies'],
        ['Combien de temps les gardez-vous ?', '#conservation'],
        ["Qui d'autre les reçoit ?", '#destinataires'],
        ['Comment les faire effacer ?', '#droits'],
        ['Où vous écrire ?', '#contact'],
        ['Et « Votre feuille » ?', '#essentiel']],
      autres: { t: 'Les deux autres textes', liens: [['Mentions légales', '/mentions-legales'], ['Conditions générales de vente (CGV)', '/cgv']] } },

    { id: 'essentiel', fond: 'papier', 
      h2: "L'essentiel : ce que nous gardons, pourquoi, combien de temps",
      table: { legende: 'Résumé de la version 1.3, et « Votre feuille »', tetes: ['Données', 'Pourquoi', 'Combien de temps', 'Reçu par'], lignes: [
        ['Nom, prénom, e-mail, téléphone (facultatif), entreprise, projet', 'Répondre à votre demande', '3 ans pour les données de contact', 'Resend (e-mails), Cal.com (rendez-vous)'],
        ['Pages vues pendant la visite (20 au plus), provenance, campagne', 'Accompagner la demande ou un rendez-vous', 'Dans votre navigateur, puis avec la demande', "Resend avec la demande, Cal.com dès l'affichage de son module"],
        ["Adresse e-mail, après l'envoi d'une ressource", 'Vous écrire une fois, trois jours après ; une case permet de refuser', '3 ans', 'Resend'],
        ['Adresse e-mail, pour les communications commerciales', 'Les adresser, avec votre consentement', '3 ans', 'MailerLite'],
        ['Pages visitées, durée, navigateur, système, source, adresse IP (anonymisée)', 'Analyser la fréquentation (statistiques anonymisées)', '26 mois', 'Vercel Web Analytics, Umami'],
        ['Cookies essentiels', 'Gérer la session et vos préférences', '13 mois', 'Aucun prestataire nommé'],
        ['« Votre feuille » : cases cochées, vingt dernières pages lues, heure', "Vous proposer une page, préparer votre demande d'audit", '90 jours après la dernière note, effacée à la visite suivante', 'Personne : liste distincte, gardée dans votre navigateur'],
      ], note: "« Votre feuille » est le panneau où vous cochez ce qui vous retient le soir. Rien n'y est écrit avant la première case ; une page s'y note quand vous arrivez en bas. Sur la page de contact, elle prépare un message : il ne part que si vous l'envoyez. « Vider la feuille » efface tout. Pour le reste, les articles font foi." } },

    { id: 'responsable', fond: 'papier', 
      h2: 'Responsable du traitement',
      texte: ['Le responsable de traitement des données personnelles collectées via le site waimia.com est Simon Beros, entrepreneur individuel (EI), marque Waimia, SIREN 890 426 307, 221 avenue de la République, 33200 Bordeaux.', 'Toute demande relative à vos données peut être adressée à notre référent données.'],
      liste: ['Contact, y compris pour vos données : [contact@virtuoseweb.fr](mailto:contact@virtuoseweb.fr)'] },

    { id: 'donnees-collectees', fond: 'papier', 
      h2: 'Données collectées',
      parties: [
        { h3: 'Via les formulaires', liste: [
          'Nom, prénom et adresse e-mail.',
          'Numéro de téléphone (facultatif).',
          "Informations sur l'entreprise et description du projet.",
          ["Avec la demande : la page d'où elle est envoyée, la page d'arrivée sur le site, la page précédente, la liste des pages vues pendant la visite (20 au plus), la provenance de la visite (par exemple un moteur de recherche) et les paramètres de campagne présents dans le lien d'arrivée (utm_source, utm_medium, utm_campaign, utm_content).", 'Ces informations restent en mémoire du navigateur pendant la visite, sans cookie ni stockage.', 'Elles partent avec un formulaire envoyé ; sur la [page de contact](/contact), elles sont aussi transmises au module de réservation Cal.com dès son affichage, pour accompagner un éventuel rendez-vous.']] },
        { h3: 'Collectées automatiquement', liste: [
          'Adresse IP (anonymisée).',
          "Navigateur et système d'exploitation.",
          'Pages visitées et durée de consultation.',
          'Source de trafic.'] }] },

    { id: 'finalites', fond: 'papier', 
      h2: 'Finalités du traitement',
      liste: [
        'Répondre aux demandes adressées via le site.',
        'Adresser des communications commerciales (avec consentement).',
        ["Vous écrire une fois, trois jours après l'envoi d'une ressource, lorsque cette relance est annoncée sous le formulaire ; une case permet de la refuser.", 'Elle ne part jamais vers une messagerie personnelle courante (Gmail, Outlook, Yahoo, iCloud, Orange, Free, SFR, La Poste).'],
        "Améliorer l'expérience utilisateur.",
        'Analyser la fréquentation (statistiques anonymisées).'] },

    { id: 'bases-legales', fond: 'papier', 
      h2: 'Bases légales',
      liste: [
        'Consentement (communications commerciales, cookies non essentiels).',
        'Intérêt légitime (analyses de fréquentation, relance unique entre professionnels annoncée sous le formulaire).',
        'Exécution contractuelle (devis et prestations).'] },

    { id: 'cookies', fond: 'papier', 
      h2: 'Cookies et traceurs',
      texte: ['Le site utilise des cookies essentiels (gestion de la session et des préférences).', "Aucun cookie de mesure d'audience n'est déposé à ce jour ; si un outil de statistiques venait à être activé, il ne le serait qu'avec votre consentement et avec des données anonymisées.", 'Vous pouvez gérer vos préférences directement depuis votre navigateur ou sur demande auprès de notre référent données.'] },

    { id: 'conservation', fond: 'papier', 
      h2: 'Durée de conservation',
      liste: [
        'Données de contact : 3 ans.',
        "Données de mesure d'audience (le cas échéant) : 26 mois.",
        'Cookies : 13 mois.'] },

    { id: 'destinataires', fond: 'papier', 
      h2: 'Destinataires des données',
      texte: ['Vos données ne sont pas vendues à des tiers.', 'Elles peuvent être partagées avec nos sous-traitants techniques, dans la stricte mesure nécessaire au service :'],
      liste: [
        "Vercel (hébergement du site et mesure d'audience Vercel Web Analytics),",
        "Umami (mesure d'audience sans cookie : pages vues, parcours de visite et provenance, sans donnée d'identification),",
        'Resend (envoi des e-mails liés à vos demandes),',
        "MailerLite (gestion des e-mails et de l'audience lorsque vous y consentez) et",
        'Cal.com (prise de rendez-vous).'],
      fin: "Le cas échéant, elles peuvent aussi être transmises aux autorités compétentes lorsque la loi l'impose." },

    { id: 'droits', fond: 'papier', 
      h2: 'Vos droits',
      texte: ["Conformément au RGPD et à la loi Informatique et Libertés, vous disposez des droits d'accès, de rectification, d'effacement, de limitation, de portabilité et d'opposition sur vos données personnelles."],
      encadre: ['Pour exercer ces droits, contactez [contact@virtuoseweb.fr](mailto:contact@virtuoseweb.fr).', 'Le délai de réponse est de 30 jours.', 'Vous pouvez également introduire une réclamation auprès de la CNIL : [www.cnil.fr](https://www.cnil.fr).'] },

    { id: 'contact', fond: 'papier', 
      h2: 'Contact',
      texte: ['Pour toute question relative à la présente politique ou au traitement de vos données personnelles, vous pouvez nous écrire à [contact@virtuoseweb.fr](mailto:contact@virtuoseweb.fr).'] },
  ],
};
