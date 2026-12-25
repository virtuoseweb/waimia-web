export default {
  page: { modele: 'cas-usage', route: '/cas-usages/support-sav', requete: 'automatisation service client', title: 'IA et automatisation du service client : par où commencer' },


  sections: [
    { id: 'heros', fond: 'agents, jour', 
      h1: 'IA et automatisation du service client et du SAV',
      lede: "Un colis en retard, un retour, une facture égarée : l'intelligence artificielle retrouve la réponse dans vos outils et prépare le message. **Vous relisez, puis vous envoyez.** Le client en colère, lui, parle à quelqu'un.",
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ["Comment se passe l'audit", '/audit-ia-pme']],
      qui: "**45 minutes en visio avec Simon Beros, ingénieur en systèmes IA, sans commercial.** Vous recevez par écrit les messages qu'un agent peut préparer.",
      reperes: [['Pour commencer', 'Trier les messages', '#demandes'], ['Au départ', 'Chaque envoi est relu', '#pilote'], ["Modèle d'IA", 'Claude ou OpenAI', '#questions'], ["Premier système", "Dès 2 000 € HT", '#prix']],
      sommaire: [['Six messages', '#demandes'], ['Le pilote', '#pilote'], ['Prix', '#prix'], ['La garantie', '#garantie'], ['Les litiges', '#litige'], ['Questions', '#questions']] },

    { id: 'reponse', fond: 'papier', 
      h2: "Automatisation du service client : le tri d'abord, puis le suivi de commande",
      reponse: "Automatiser un service client, c'est confier à un logiciel les demandes dont la réponse existe déjà : un suivi de colis, une procédure de retour, une copie de facture. Commencez par le tri des messages, puis le suivi de commande. Votre équipe relit chaque envoi au départ ; elle garde les remboursements, les litiges et les clients en colère.",
      tri: { h3: "Prenez un message au hasard. Où se trouve sa réponse aujourd'hui ?", lieux: [
        ['Dans un outil', 'La commande, le suivi du transporteur, la facture.', "L'agent l'ouvre, lit et rédige la réponse."],
        ['Dans une procédure', "Le retour, l'échange, les délais.", "L'agent rédige la réponse et cite le passage."],
        ["Dans la tête de quelqu'un", "« Pour ça, il faut demander à l'atelier. »", "Il faut d'abord l'écrire. Le vrai travail est là."],
        ['Nulle part', 'Un litige, un geste commercial, un cas jamais vu.', 'À vous de décider.']] },
      suite: "On l'appelle un [agent de service client](/services/agent-support-client)." },

    { id: 'demandes', fond: 'pâle', 
      h2: "Six messages de SAV : où est la réponse, et qui l'envoie",
      geste: {
        invitation: 'Choisissez un message.',
        defaut: 'Six messages inventés, comme vous en recevez.',
        etiquettes: ['La réponse', "L'agent prépare", 'Il vous reste', "Quand s'y mettre"],
        choix: [
          { nom: "« Bonjour, j'ai un souci avec ma commande. »", ou: 'Dans la liste de vos sujets : colis, retour, facture.', agent: 'Il lui colle une étiquette et le place dans la bonne file. Rien ne part vers le client.', vous: 'Corriger une étiquette fausse.', quand: 'En premier' },
          { nom: '« Mon colis devait arriver hier. »', ou: 'Dans la commande et chez le transporteur.', agent: "Il lit le suivi et rédige : « Bonjour, votre colis a pris un jour de retard au dépôt. Le transporteur l'annonce demain. »", vous: "Relire, ajouter « Toutes nos excuses pour l'attente. », puis envoyer.", quand: 'En deuxième' },
          { nom: '« Comment je renvoie cette lampe ? »', ou: 'Dans votre procédure de retour.', agent: 'Il rédige la réponse et cite sa source. Sans source, il vous passe le message.', vous: 'Relire, envoyer, et tenir la procédure à jour.', quand: 'Dès que la procédure est écrite' },
          { nom: '« Il est arrivé cassé, photo jointe. »', ou: 'Dispersée : la commande, la photo, les échanges.', agent: 'Il rassemble les pièces et résume le dossier.', vous: 'Écrire la réponse.', quand: 'Quand chaque dossier prend du temps' },
          { nom: "« Je me suis trompé d'adresse. »", ou: "Dans l'état du colis : parti, ou non.", agent: 'Il prépare le changement et le message de confirmation.', vous: 'Envoyer, puis valider, tant que le colis est chez vous.', quand: 'Plus tard' },
          { nom: '« Remboursez-moi, ou je laisse un avis. »', ou: "Nulle part : c'est une décision.", agent: 'Il prépare le dossier et ne promet rien.', vous: 'Décider, puis répondre.', quand: 'À ne pas automatiser' }] },
      note: "Deux critères donnent cet ordre : le volume, et le prix d'une réponse fausse." },

    { id: 'pilote', fond: 'papier', 
      h2: 'Le pilote : un mois de messages comptés, puis un seul type confié',
      intro: "Un canal, un type de demande, de vrais clients. Rien ne part sans relecture.",
      etapes: [
        ['Compter', "Un mois de messages, par type : leur nombre, le temps passé."],
        ['Écrire', "La procédure du type retenu, avec la personne qui répond."],
        ['Brancher', "La boîte du SAV, la boutique, le transporteur. L'agent lit, classe, rédige. Il n'envoie rien."],
        ['Relire', "Chaque brouillon est corrigé s'il le faut, puis envoyé. Vos corrections améliorent la consigne."],
        ['Décider', 'Comparez le temps passé, les brouillons partis sans retouche. Vous étendez, corrigez ou arrêtez.']],
      exemple: "300 messages par mois à 6 minutes, c'est 30 heures passées à répondre. [Faites le calcul avec vos chiffres](/ressources/outils/calculateur-roi-ia).",
      preuve: { h3: 'Brow.X Professionnel : notre agent de SAV, en test chez eux',
        sources: [['Gmail', 'Le message'], ['Shopify', 'La commande'], ['Portail logistique', "L'état du colis"], ['Transporteur', 'Le suivi']],
        p: [
        "Cette boutique Shopify de Montpellier vend des produits pour cils et sourcils aux professionnels. [Notre agent y est en test, en conditions réelles](/cas-clients/brow-x-professionnel), et Simon l'améliore encore.",
        "Volume traité, délai de réponse, taux de validation : aucun chiffre ici tant que le test dure. Vous voulez son avis ? Demandez-le à Simon : il lui pose la question, puis vous met en relation.",
        "Un message arrive avec un numéro de commande : l'agent ouvre quatre endroits et rédige la réponse. Quand un portail n'est pas prévu pour les logiciels, il passe par le navigateur, comme l'équipe.",
        "Les messages sans numéro vont droit à une personne. Pour les autres, l'équipe relit, corrige au besoin, et c'est elle qui envoie."] },
      appel: 'Comptons vos demandes ensemble.',
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: '45 minutes en visio. Vous saurez, par écrit, quel type de message confier en premier.' },

    { id: 'prix', fond: 'clair', 
      h2: 'Un premier agent de service client : dès 2 000 € HT, sur devis',
      lignes: [
        ['Cadrage', '999 € HT', "Facultatif, si le périmètre est flou. 10 heures, un premier agent testé sur vos vrais messages. Déduit du projet signé sous 30 jours."],
        ['Pilote', 'Dès 2 000 € HT', "Un canal et un type de demande en service. La personne qui suivra l'agent est formée. Le prix monte avec le nombre d'outils à brancher. La moitié à la commande, l'autre moitié à la livraison."],
        ["Évolutions", "99 € HT de l'heure", "Après la livraison, pour ajouter un canal ou un type de demande."]],
      note: "**Un agent à 2 000 € et douze mois de Suivi : 3 188 € HT, plus l'usage du modèle.** Le Suivi, c'est l'entretien : dès 99 € HT par mois, dont 30 € d'hébergement, au même prix si les comptes sont à votre nom. Le modèle est refacturé sans marge : moins de 10 dollars par mois pour 300 messages ([le calcul](/services/agents-ia)). [Tous les tarifs](/tarifs)",
      contre: { h3: 'Gardez votre budget si', l: ["Vous recevez moins d'une dizaine de demandes par semaine : une FAQ suffit.", "Votre logiciel de support a déjà un agent : essayez-le d'abord. Intercom compte 0,99 $ par résultat, Zendesk 1,50 à 2 € par résolution au-delà du quota inclus, d'après [le prix de 240 réponses](/services/agent-support-client#zendesk-intercom), en décembre 2026.", 'Chaque demande est un cas particulier : il vous faut une personne.'] } },

    { id: 'marche', ancres: ['etudes-de-cas-du-marche'], fond: 'papier', 
      h2: "Ce que taisent les chiffres publiés ailleurs",
      intro: "Trois études publiées par ceux qui vendent l'outil, relevées en décembre 2026.",
      etiquette: 'Cas documenté, non réalisé par Waimia',
      table: { legende: 'Résultats annoncés, et leurs réserves', tetes: ['Entreprise', 'Résultat annoncé', "Ce qu'il faut savoir"], lignes: [
        ['UKLASH, cosmétiques, Royaume-Uni (fin 2025)', "21 % des annulations d'abonnement traitées de bout en bout ([Gorgias](https://www.gorgias.com/customers/uklash))", 'Premier essai trop peu fiable sur les sujets sensibles'],
        ['Cabau Lifestyle, compléments, Pays-Bas (été 2025)', 'Satisfaction de 4,3 à 4,6 en quatre mois ([Gorgias](https://www.gorgias.com/customers/cabau-lifestyle))', 'Demandes triplées par une émission sur Netflix : un contexte rare'],
        ['Bella Santé, spa, États-Unis (mars 2026)', 'Environ 75 % des questions du chat traitées sans personne ([Tidio](https://www.tidio.com/blog/bella-sante-case-study/))', 'Rien ne dit si le client a eu la bonne réponse'],
      ] },
      chute: "Aucun n'annonce le vôtre : il sortira d'un mois de vos messages. Notre seul repère : l'agent des [Carnets de Montpellier](/cas-clients/les-carnets-de-montpellier), le site d'un historien, fait gagner plus de six heures par semaine (notre estimation, décembre 2026)." },

    { id: 'garantie', fond: 'clair', 
      h2: "« Garantie un an » : l'agent recopiera l'erreur de votre page",
      texte: ["Un agent répond d'après vos documents. Si une vieille page dit « garantie un an », il l'écrira à chaque client, poliment.",
        "Or, pour un particulier, un défaut apparu dans les deux ans peut relever de la garantie légale de conformité, rappelle [Service-Public](https://www.service-public.gouv.fr/particuliers/vosdroits/F11094) (fiche du 17 août 2026)."],
      etiquettes: [['Ce que dit la vieille page', 'Garantie un an'], ['Ce que dit la loi, pour un particulier', 'Deux ans de garantie légale de conformité']],
      conseil: "C'est l'étape « Écrire » : relire vos réponses types et vos conditions de vente, votre future [base de connaissance](/services/base-de-connaissance-ia).",
      pro: "Vous vendez à des professionnels ? Cette garantie ne joue pas : donnez-lui vos contrats." },

    { id: 'litige', fond: 'sombre', 
      h2: 'Quand le ton monte, une personne prend le dossier',
      texte: "Il a écrit deux fois, la seconde en majuscules. L'agent s'arrête et transmet l'échange, la commande, ce qu'il a déjà vérifié : le client n'a rien à répéter.",
      signaux: { h3: 'Quatre signaux, fixés avant le lancement', l: ['Le client demande une personne.', "Sa demande n'est pas sur la liste.", 'Aucune source ne répond.', "Il s'énerve, ou se répète."] },
      gardez: { h3: 'Ce que nous laissons à votre équipe', l: ['Rembourser, refuser, faire un geste.', 'Répondre à une mise en demeure.', "La santé, la sécurité, la conformité d'un produit.", 'Les messages sans client identifiable.'] },
      marche: { etiquette: 'Cas documenté, non réalisé par Waimia', h3: 'Klarna a recommencé à recruter', p: "Son IA tient les deux tiers du chat. En mai 2025, cette société de paiement embauche de nouveau des conseillers ([CX Dive](https://www.customerexperiencedive.com/news/klarna-reinvests-human-talent-customer-service-AI-chatbot/747586/))." } },

    { id: 'questions', fond: 'papier', 
      h2: 'Chatbot, envoi sans relecture, données : vos autres questions',
      questions: [
        { q: 'Faut-il un chatbot ou un agent IA pour le service client ?', r: ["Un chatbot suffit quand dix questions font le gros du volume et que la réponse ne dépend pas du client. S'il faut ouvrir une commande, prenez un [agent IA](/ressources/guides/agent-ia-definition). Et si vos clients appellent plus qu'ils n'écrivent, un [agent vocal](/services/agent-vocal-ia)."] },
        { q: "L'agent peut-il répondre sans relecture ?", r: ["Techniquement, oui. Pas pour un premier pilote. L'envoi direct s'ouvre plus tard, un type de demande à la fois, là où les brouillons partent sans retouche.",
          "L'agent devra alors dire qu'il est une IA, sauf si c'est évident : [l'article 50 du règlement européen](/ressources/guides/chatbot-transparence-article-50) l'exige depuis le 2 août 2026. Il ne joue pas tant qu'une personne relit et envoie."] },
        { q: 'Quelles données de nos clients voit-il, et où partent-elles ?', r: ["Le message, la commande, le suivi du transporteur, jamais les moyens de paiement. Tout passe par l'éditeur du modèle : Anthropic, pour Claude, ou OpenAI. Nous retirons le superflu et fixons la durée de conservation. [Notre démarche RGPD et AI Act](/conformite-ia)",
          "Quand Anthropic héberge l'agent (Claude Managed Agents), le stockage est aux États-Unis. Pour rester en Europe, Claude peut tourner chez Amazon Bedrock ou Google Cloud, réglé pour l'Union européenne : à décider [avant d'ouvrir le moindre compte Claude](/services/integration-claude)."] },
        { q: "L'équipe peut-elle commencer seule, avec ChatGPT ou Claude ?", r: ["Oui, pour une réponse type ou un résumé, avec une [offre d'équipe](/ressources/comparatifs/chatgpt-claude-gemini-perplexity-pme#offres-equipe). Retirez d'abord les noms, coordonnées, numéros de commande, moyens de paiement et informations de santé."] },
        { q: 'Combien de temps avant un premier agent en production ?', r: ["Le délai est écrit dans votre devis : plus court si vos réponses existent déjà, plus long s'il faut les rédiger. L'ordre est connu : l'audit, sa cartographie écrite sous trois jours ouvrés, un mois de messages comptés, le pilote. Dans une [boutique en ligne](/secteurs/e-commerce), comptez « où est ma commande ? » à part : elle revient chaque jour."] }] },

    { id: 'suites', fond: 'pâle', 
      h2: 'Trois pages pour avancer sans nous',
      portes: [
        { metier: 'agents', type: 'Guide', titre: "L'architecture d'un agent IA de SAV", raison: "Les garde-fous à exiger de n'importe quel prestataire.", href: '/ressources/guides/agent-sav-architecture' },
        { metier: 'automatisation', type: 'Grille gratuite', titre: 'Quelle tâche automatiser en premier', raison: 'Vous notez vos tâches, elle rend un ordre.', href: '/ressources/outils/grille-taches-a-automatiser' },
        { metier: 'sites', type: 'Secteur', titre: "L'IA dans une boutique en ligne", raison: 'Commandes, catalogue, retours : la suite.', href: '/secteurs/e-commerce' }] },

    { id: 'cloture', fond: 'sombre', 
      h2: "Pour l'audit, vos dix derniers messages suffisent",
      texte: ['Ouvrez votre boîte de SAV et lisez les dix derniers messages. Si trois se ressemblent, nous avons un point de départ.', "L'audit dit où se trouve leur réponse et si un agent se justifie. Ce peut être non."],
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ["Comment se passe l'audit", '/audit-ia-pme']],
      mention: '45 minutes en visio, puis un compte rendu écrit : quels messages confier, lesquels garder.',
      qui: 'Appel direct avec Simon, sans commercial.',
      maj: 'Page mise à jour le 24 décembre 2026 par [Simon Beros](/equipe/simon-beros).' },
  ],
};
