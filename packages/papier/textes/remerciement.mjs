export default {
  page: { modele: 'remerciement', route: '/bienvenue/contact', title: 'Demande reçue · Waimia', etats: [
    { route: '/bienvenue/contact', pour: 'toute demande, avec ou sans message', title: 'Demande reçue · Waimia', sections: ['contact-recu', 'contact-suite', 'contact-lire'] },
    { route: '/bienvenue/livre-blanc', pour: 'relance prévue (relance = true) : adresse professionnelle, case de refus non cochée', title: 'Ressource envoyée · Waimia', sections: ['ressource-recue', 'ressource-suite', 'ressource-lire'] },
    { route: '/bienvenue/livre-blanc', pour: 'sans relance (relance = false) : messagerie personnelle, refus coché, envoi programmé en échec ou relance désactivée', title: 'Ressource envoyée · Waimia', sections: ['ressource-recue', 'ressource-suite-sans-relance', 'ressource-lire'] },
    { route: '/bienvenue/newsletter', pour: 'inscription à la lettre', title: 'Bienvenue · Newsletter Waimia', sections: ['lettre-recue', 'lettre-suite', 'lettre-lire'] },
  ] },


  sections: [
    { id: 'contact-recu', fond: 'bleu, jour', 
      h1: 'Demande reçue.',
      lede: 'Simon Beros la lit lui-même et vous répond sous 24 heures ouvrées.',
      ticket: [['Votre demande', 'Reçue à l’instant'], ['La confirmation', 'Partie par e-mail'], ['La réponse', 'Écrite par Simon']],
      projet: { p: "Pour un projet ou une formation, il reste à choisir l'heure de l'audit. Faites-le maintenant, vous gagnez un aller-retour.",
        boutons: [["Réserver l'audit gratuit", 'AUDIT']],
        mention: '**Appel direct avec Simon, sans commercial.** 45 minutes en visio, puis une cartographie écrite.' } },

    { id: 'contact-suite', fond: 'papier', 
      h2: "Vous aurez une réponse claire, même si c'est non",
      etapes: [
        { quand: 'Maintenant', p: "Un e-mail de confirmation est parti. S'il n'arrive pas, regardez dans les indésirables." },
        { quand: 'Sous 24 heures ouvrées', p: "Simon répond à votre question, propose une heure, ou vous dit que ce n'est pas pour nous. Sans message de votre part, il vous demande de quoi il s'agit. Client avec une maintenance ? Votre formule peut fixer un délai." },
        { quand: 'Ensuite', p: "Aucune relance commerciale. Si vous n'y donnez pas suite, l'échange s'arrête là, sauf la lettre si vous l'avez demandée." },
      ],
      formation: "Vous avez demandé une formation ? La prise en charge se demande avant la première séance. Lisez [comment financer une formation IA avec l'OPCO](/ressources/guides/financement-formation-ia-opco)." },

    { id: 'contact-lire', fond: 'bleu, nuit', 
      h2: 'En attendant, lisez la cartographie que vous pourriez recevoir',
      page: { titre: "Le déroulé de l'audit, avec un exemple rempli", p: "Six tâches d'une entreprise fictive, un verdict et une raison pour chacune. L'une des plus longues attend, et la page explique pourquoi.", lien: ["Voir l'exemple de cartographie", '/audit-ia-pme#livrable'] },
      autres: [
        { type: 'Outil, 10 minutes', titre: 'Grille des tâches à automatiser', p: "Cinq tâches à classer, seul ou à deux. Vous arrivez à l'appel avec votre liste.", href: '/ressources/outils/grille-taches-a-automatiser' },
        { type: 'Cas client', titre: 'Les Carnets de Montpellier', p: "Un historien a maintenant son site à lui. Six semaines de travail, et 2 000 membres en décembre 2026.", href: '/cas-clients/les-carnets-de-montpellier' },
      ] },

    { id: 'ressource-recue', fond: 'bleu, jour', 
      h1: "C'est envoyé.",
      lede: 'La version à garder est dans votre boîte e-mail.',
      ticket: [['Dans cet e-mail', "Le lien vers la page, et le fichier joint s'il y en a un"], ['Si vous avez rempli un outil', 'Vos réponses, recopiées']],
      aide: "Il tarde à arriver ? Regardez dans les indésirables." },

    { id: 'ressource-suite', fond: 'papier', 
      h2: 'Une question de Simon dans trois jours, et vous pouvez la refuser',
      etapes: [
        { quand: 'Dans trois jours', p: "Le formulaire l'annonçait : « Simon vous écrit une fois, trois jours plus tard, sauf refus ici ou dans l'e-mail. Aucune liste sans votre accord. » Le lien de refus est dans l'e-mail que vous venez de recevoir." },
        { quand: 'Sa question', p: "Que cherchiez-vous à régler avec ce document ? Il lit chaque réponse." },
        { quand: 'Une fois par mois au plus', p: "La lettre de Waimia, seulement si vous avez coché sa case. Vous en sortez en un clic." },
      ] },

    { id: 'ressource-suite-sans-relance', fond: 'papier', 
      h2: "Aucun autre e-mail ne suit, sauf la lettre si vous l'avez demandée",
      etapes: [
        { quand: 'Le message de Simon', p: "Si le formulaire en annonçait un, vous ne le recevrez pas. Il ne part ni vers une messagerie personnelle, comme Gmail, Orange ou Free, ni après un refus." },
        { quand: 'Une question', p: "Écrivez à contact@virtuoseweb.fr. Simon vous répond sous 24 heures ouvrées." },
        { quand: 'Une fois par mois au plus', p: "La lettre de Waimia, seulement si vous avez coché sa case. Vous en sortez en un clic." },
      ] },

    { id: 'ressource-lire', fond: 'bleu, nuit', 
      h2: 'Avant un devis, lisez ce que coûte un projet IA',
      page: { titre: 'Combien coûte un projet IA en PME', p: "Huit postes, dont deux seulement ont un prix public. Le guide nomme aussi celui que les devis oublient : le temps de votre équipe.", lien: ['Lire les huit postes de coût', '/ressources/guides/cout-projet-ia-pme'] },
      autres: [
        { type: 'Cas client', titre: 'Balzeo', p: "Ce que la maintenance d'une boutique coûtait avant, et après : 500, puis 80 € par mois.", href: '/cas-clients/balzeo' },
      ],
      audit: { h3: "Vous préférez en parler", p: "L'audit repart de vos chiffres et descend jusqu'aux tâches.", boutons: [["Réserver l'audit gratuit", 'AUDIT']], mention: '**Appel direct avec Simon, sans commercial.** 45 minutes en visio, puis une cartographie écrite.' } },

    { id: 'lettre-recue', fond: 'bleu, jour', 
      h1: 'Inscription confirmée.',
      lede: 'La lettre de Waimia arrivera dans votre boîte e-mail.',
      ticket: [['L’e-mail de bienvenue', 'Parti à l’instant'], ['Son expéditeur', 'noreply@virtuoseweb.fr'], ['La lettre', 'Une par mois au plus']],
      aide: "Rien reçu ? Regardez dans les indésirables. VirtuoseWeb est notre ancien nom." },

    { id: 'lettre-suite', fond: 'papier', 
      h2: 'Une note longue, une fois par mois au plus, jamais de promotion',
      p: "Nous y mettons ce que nous aurions voulu lire avant de commencer un chantier. Si elle ne vous sert pas, partez : chaque envoi porte un lien, un clic suffit." },

    { id: 'lettre-lire', fond: 'bleu, nuit', 
      h2: 'En attendant la première lettre, lisez un essai déjà en ligne',
      page: { titre: "GEO : ce que Google documente, ce que l'étude suggère, ce qui n'est pas prouvé", p: "Le GEO cherche à faire citer vos pages dans les réponses de ChatGPT ou de Google. Cela ne se garantit pas. L'essai dit quoi vérifier vous-même, avant de payer.", lien: ["Lire l'essai sur le GEO", '/blog/seo-geo-etre-cite-par-les-ia-generatives'] },
      autres: [
        { type: 'Cas client', titre: 'Createca', p: "Cette équipe demande ses changements de site en français. Un agent IA les prépare, puis attend son accord pour les publier.", href: '/cas-clients/createca' },
      ],
      appel: { h3: "Une question d'ici là ?", boutons: [['15 min avec Simon', 'APPEL']], mention: 'Appel gratuit de 15 minutes, sans commercial.' } },
  ],
};
