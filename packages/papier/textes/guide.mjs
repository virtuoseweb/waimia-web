export default {
  page: { modele: 'guide', route: '/ressources/guides/automatisation-factures-fournisseurs-pme', requete: 'automatisation factures fournisseurs', title: 'Automatisation des factures fournisseurs : méthode PME 2026' },


  sections: [
    { id: 'heros', fond: 'rue, nuit', slug: 'automatisation-factures-fournisseurs-pme-calque',
      fil: [['Accueil', '/'], ['Guides', '/ressources/guides'], ['Factures fournisseurs']],
      h1: "Automatisation des factures fournisseurs : ce qu'on délègue à l'IA, ce qu'on contrôle",
      lede: "Chaque mois, quelqu'un recopie les factures reçues par e-mail. Une IA peut les lire et préparer la saisie. Elle lira aussi bien celle dont l'IBAN vient de changer : **elle n'approuve donc rien et ne paie rien.** Voici ce qui reste à votre comptable, et quand un abonnement suffit.",
      boutons: [['15 min avec Simon', 'APPEL']],
      mention: "Appel gratuit de 15 minutes, pour une question sur vos factures. L'audit, 45 minutes, regarde toute l'entreprise et finit par un compte rendu écrit.",
      signature: { nom: 'Simon Beros', maj: 'Mis à jour le 24 décembre 2026', lecture: '11 min de lecture' },
      fronton: { titre: 'Factures fournisseurs', seance: 'Séance de 11 min' } },

    { id: 'reponse', fond: 'papier', 
      h2: 'Comment automatiser le traitement des factures fournisseurs ?',
      reponse: "Pour automatiser vos factures fournisseurs, suivez cinq étapes : réception, lecture des champs, rapprochement avec la commande, imputation, validation. L'outil lit, compare et propose ; vous approuvez et vous payez. Avant tout devis, passez trente de vos factures dans l'outil. Si vos exceptions sont rares, un logiciel du marché suffit.",
      suite: "Si la même erreur revient, je peux construire un [agent IA de traitement de documents](/services/agent-traitement-documents) : un programme qui lit vos pièces et applique votre règle. Je n'en ai pas encore livré en comptabilité ; jugez ma méthode sur [trente de vos factures](#test).",
      bref: [['La loi', 'Une PME doit déjà recevoir en électronique', '#calendrier'], ['Vos e-mails', 'Une règle les envoie au logiciel', '#etapes'], ['La fraude', 'Un IBAN change : appelez le fournisseur', '#iban'], ['Le prix', "0 à 79 € HT par mois, ou sur mesure dès 2 000 € HT", '#prix']],
      sommaire: [['Par où commencer', '#commencer'], ['Le calendrier', '#calendrier'], ['Les cinq étapes', '#etapes'], ['Les deux seuils', '#seuils'], ["L'IBAN qui change", '#iban'], ['Le test', '#test'], ['La grille', '#grille'], ['Les logiciels', '#outils'], ['Que choisir', '#choix'], ['Le prix', '#prix'], ['Questions', '#questions']] },

    { id: 'commencer', fond: 'pâle', 
      h2: 'Par où commencer, selon ce que vous avez déjà ?',
      intro: "Cochez ce qui est en place. La première case vide est votre prochain geste.",
      cases: ['Une plateforme agréée reçoit mes factures électroniques', 'Mon fichier fournisseurs a des IBAN vérifiés', 'Mon logiciel ou ma banque lit déjà mes factures', "J'ai testé trente factures et compté les erreurs"],
      etiquette: 'Votre prochain geste',
      reponses: [
        { t: 'Choisissez votre plateforme agréée', p: "[La loi l'impose déjà](#calendrier) : c'est le service par lequel passent les factures électroniques. Votre logiciel, votre banque ou votre expert-comptable en propose peut-être un." },
        { t: 'Vérifiez les IBAN de votre fichier', p: "Sans référence, la différence ne se verra pas [le jour où un IBAN change](#iban)." },
        { t: 'Regardez ce que votre logiciel lit déjà', p: 'La fonction est peut-être déjà payée. Voyez [ce que font Pennylane, Qonto, Dext et Libeo](#outils), puis [reliez votre boîte e-mail](#etapes).' },
        { t: 'Sortez trente factures', p: "Vous en recevez quelques dizaines par mois ? Gardez la saisie. Sinon, [lancez le test](#test)." }],
      complet: { t: "Il ne reste qu'à choisir", p: "Peu d'erreurs ? Votre logiciel suffit. Une même erreur qui revient, propre à votre métier ? Un agent se discute. Comparez [les trois issues](#choix)." } },

    { id: 'calendrier', fond: 'papier', 
      h2: 'Recevoir depuis 2026, émettre en 2027 : que change la facture électronique ?',
      p: ["Depuis le 1er septembre 2026, toute entreprise doit pouvoir recevoir des factures électroniques, par une plateforme agréée. Une PME devra émettre les siennes sous cette forme à partir du 1er septembre 2027."],
      frise: [['1er septembre 2026', 'Toutes les entreprises reçoivent ; les grandes et les intermédiaires (ETI) émettent'], ['1er septembre 2027', 'PME et microentreprises émettent']],
      note: "Source : [fiche 1 de la DGFiP, l'administration fiscale](https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/fiche-1_que-va-t-il-se-passer-pour-mon-entreprise.pdf), juin 2026. Une PME dont le groupe déclare la TVA pour toutes ses sociétés (« assujetti unique ») émet dès 2026 ([loi n° 2022-1157, article 26](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000053546715)).",
      apres: ["Vos fournisseurs PME enverront donc encore des PDF. Ne les refusez pas pour cette raison, si l'achat est réel et la facture complète ([guide pratique de la DGFiP](https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/guide_pratique_facturation_electronique.pdf), décembre 2026).", "Pas encore raccordé ? J'ai écrit [que faire pour recevoir vos factures fournisseurs](/blog/facture-electronique-reception-pme)."],
      marge: [['Vous êtes en retard ?', "Aucune sanction pour les manquements de 2026. Dès 2027, l'administration regarde si vous avez engagé la démarche (DGFiP, décembre 2026)."]] },

    { id: 'etapes', fond: 'papier', 
      h2: "Un workflow en cinq étapes : l'outil propose, vous décidez",
      p: ["Sur une facture fournisseur, une IA lit et compare. La décision et le paiement restent à vous."],
      colonnes: ["Confié à l'outil", 'Gardé par votre équipe'],
      etapes: [
        { t: 'Réception et centralisation', outil: 'Rassemble ce qui arrive par la plateforme et par e-mail.', personne: 'Vérifie un fournisseur inconnu.' },
        { t: 'Lecture', outil: 'Relève fournisseur, numéro, dates, montants, TVA et IBAN.', personne: 'Relit les champs douteux.' },
        { t: 'Rapprochement', outil: 'Compare au bon de commande et au bon de réception.', personne: "Tranche l'écart, appelle le fournisseur." },
        { t: 'Imputation', outil: "Propose le compte de charge, d'après les écritures passées.", personne: 'Valide la règle, traite le cas nouveau.' },
        { t: 'Validation et paiement', outil: 'Prépare la liste à payer, relance ceux qui doivent approuver.', personne: 'Donne son accord, déclenche le paiement.' }],
      apres: ["**Vos factures arrivent par e-mail ?** [Pennylane](https://help.pennylane.com/fr/articles/185021-importer-des-factures-par-transfert-d-e-mail), [Qonto](https://support-fr.qonto.com/hc/fr/articles/23947591709457-Comment-fonctionne-le-transfert-de-justificatif), [Dext](https://help.dext.com/fr/articles/106201-comment-configurer-un-transfert-automatique-d-e-mails-vers-dext) et [Libeo](https://help.libeo.io/fr/articles/5881180-comment-envoyer-les-documents-recus-par-mail-vers-mon-compte-libeo) vous donnent chacun une adresse de collecte. Dans Gmail ou Outlook, une règle y transfère les messages de vos fournisseurs qui portent une pièce jointe.", "Aucun de ces logiciels ? n8n, qui relie vos outils entre eux, lit les PDF reçus dans Gmail et remplit un tableau, avec ce [modèle n8n](/ressources/templates-n8n).", "Une facture électronique arrive déjà rangée en champs. Demandez à l'éditeur s'il les importe : relire le PDF ramène [ce que la reconnaissance de caractères (OCR) lit de travers](/blog/saisie-automatique-factures-pme)."],
      marge: [['Archivage', "Dix ans, d'après le Code de commerce (article L123-22). Gardez le fichier reçu, tel quel."]] },

    { id: 'seuils', fond: 'papier', 
      h2: 'Deux seuils : quel circuit de validation pour vos factures ?',
      p: ["Sous le seuil de lecture, le champ douteux est relu. Au-dessus du seuil de montant, un second responsable approuve."],
      table: { legende: "Combien d'accords, selon la lecture et le montant", tetes: ['La facture', 'Lecture sûre', 'Champ douteux'], lignes: [
        ['Montant courant', 'Un accord', 'Champ relu, puis un accord'],
        ['Montant élevé', 'Deux accords', 'Champ relu, puis deux accords'],
      ] },
      apres: ["Le seuil de lecture se règle sur votre test, pas sur la note que l'outil s'attribue : remontez-le jusqu'à ce qu'aucune erreur ne passe sans relecture. Le seuil de montant n'a rien de légal : c'est la somme que vous ne laisseriez pas partir avec un seul accord.", "**Un faux IBAN franchit les deux.** Il est bien lu et le montant est habituel : il lui faut un contrôle à part."] },

    { id: 'iban', fond: 'papier', 
      h2: 'Un IBAN a changé : appelez le fournisseur avant de payer',
      p: ["Quand l'IBAN d'une facture n'est plus celui de votre fichier, appelez le fournisseur sur un numéro que vous aviez déjà, pas sur celui de la facture. Ne payez rien avant sa réponse."],
      etiquettes: ['IBAN sur la facture', 'IBAN dans votre fichier', 'Ils diffèrent : paiement suspendu'],
      h3: 'Ce qui ne remplace pas cet appel',
      freins: [
        ['Votre banque', "Depuis le 9 octobre 2025, elle compare le nom et l'IBAN avant un virement. Vous pouvez passer outre, à vos risques ([Banque de France](https://www.banque-france.fr/system/files/2025-09/CNMP_Guide-d-utilisation-Verification-du-beneficiaire.pdf))."],
        ['La plateforme agréée', "Elle ne garantit ni que l'achat est réel, ni que le paiement est dû (DGFiP, décembre 2026)."]],
      controles: { h3: "Trois contrôles à garder, quel que soit l'outil", l: [
        'Saisir, approuver, payer : trois personnes, ou au moins trois étapes.',
        'Chaque mois, un échantillon tiré au sort est relu.',
        "L'outil n'a aucun droit de paiement. Au départ, il n'écrit que des brouillons."] },
      marge: [['Le virement est parti ?', 'Appelez votre banque tout de suite, gardez les preuves, portez plainte ([Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/escroquerie-faux-ordres-virement-fovi)).']] },

    { id: 'test', fond: 'papier', 
      h2: "Trente de vos factures en disent plus qu'une démonstration",
      p: ["Avant tout devis, faites lire à l'outil trente factures à vous : vous verrez ce qu'il lit mal."],
      gestes: [
        { t: "Réunissez-les telles qu'elles arrivent", d: "PDF, scans, avoirs, et d'abord les fournisseurs qui posent déjà problème." },
        { t: 'Notez les bonnes valeurs', d: "La personne qui saisit aujourd'hui les écrit et se chronomètre. À 6 minutes par facture, comptez trois heures." },
        { t: 'Passez le lot sans rien régler avant', d: 'Un outil préparé pour ces factures-là ne prouve rien.' },
        { t: 'Comptez les écarts champ par champ', d: 'Un IBAN faux et un libellé faux ne pèsent pas pareil.' },
        { t: 'Décidez', d: 'Par exemple, avoirs et scans relus à chaque fois, le reste selon le seuil.' }],
      apres: ["Votre tableau d'écarts tient sur une feuille : une ligne par facture, une colonne par champ, et dans chaque case juste, faux ou absent. Demandez le même à tout prestataire."],
      marge: [["Votre éditeur change de modèle d'IA ?", 'Refaites le test : [Gemini Helium](/blog/gemini-helium-pme), chez Google, lit les PDF autrement.']] },

    { id: 'grille', fond: 'nuit', 
      h2: 'La grille qui peut vous répondre « pas un agent »',
      p: ["Une même erreur revient dans votre test ? Avant de signer pour un agent, remplissez cette grille avec la personne qui saisit vos factures : le cas, les données, les droits, les garde-fous, la mesure. Elle conclut : prêt, à retravailler, ou pas d'agent."],
      couverture: "Grille de cadrage d'un premier agent IA",
      champs: ['E-mail professionnel', 'Entreprise (facultatif)'],
      bouton: 'Recevoir la grille',
      mention: 'PDF de 9 pages, envoyé par e-mail.',
      relance: "Simon vous écrit une fois, trois jours plus tard, sauf refus ici ou dans l'e-mail. Aucune liste sans votre accord.",
      refus: "Je préfère que Simon ne m'écrive pas trois jours plus tard." },

    { id: 'outils', fond: 'papier', 
      h2: "Pennylane, Qonto, Dext, Libeo : que font-ils d'une facture ?",
      p: ["Pennylane, Qonto, Dext et Libeo lisent tous une facture, mais diffèrent sur l'IBAN qui change et sur le paiement. Vous en avez un ? Testez-le d'abord."],
      table: { legende: 'Quatre logiciels devant la même facture fournisseur', tetes: ['Logiciel', 'Après la lecture', "Si l'IBAN change", 'Prix HT, lu le 22 décembre 2026'], lignes: [
        ['Pennylane', "Prépare l'écriture et le paiement", "Alerte ; avec l'offre Premium, paiement bloqué jusqu'à votre accord", '[De 7 à 79 €](https://www.pennylane.com/fr/tarifs) (Premium) par mois, un utilisateur'],
        ['Qonto', 'Signale les doublons, prépare le virement', "La vérification bancaire compare nom et IBAN, sans bloquer", '[0 €](https://qonto.com/fr/invoicing/supplier-invoices) en facturation seule ; compte TPE et PME [dès 49 €](https://qonto.com/fr/pricing) par mois'],
        ['Dext', 'Propose le compte ; aucun paiement annoncé', "Rien d'annoncé : l'IBAN manque à la liste des champs lus", "[25 €](https://dext.com/fr/tarifs/entreprise-tpe-pme) par mois à l'année, 250 documents par mois ; gratuit sans lecture des PDF"],
        ['Libeo', 'Rapproche de la commande, prépare le virement', "Alerte, et contrôle de l'IBAN avec le SIREN", '[Sur devis](https://libeo.io/tarifs)'],
      ] },
      apres: ["Pennylane, Qonto et Dext sont sur la [liste des plateformes agréées](https://www.impots.gouv.fr/je-consulte-la-liste-des-plateformes-agreees) ; Libeo passe par Sérès, qui y figure."] },

    { id: 'choix', fond: 'pâle', 
      h2: 'Logiciel, agent sur mesure, ou aucun des deux ?',
      p: ["D'abord un logiciel du marché : des éditeurs savent déjà lire une facture. Un [agent IA](/services/agents-ia) sur mesure vient après, pour une règle que vous êtes seul à avoir."],
      issues: [
        { h3: 'Un logiciel suffit si', l: ['les exceptions du test sont rares (une sur dix), ou toutes différentes ;', "l'imputation suit des règles simples ;", 'et il se branche à votre comptabilité.'] },
        { h3: 'Un agent se discute si', l: ['le temps perdu tient à une règle propre à votre métier ;', 'ou le logiciel ne lit pas vos commandes ;', 'ou vos pièces ne sont pas toutes des factures.'] },
        { h3: 'Aucun des deux si', l: ['vous recevez quelques dizaines de factures par mois ;', 'ou elles ont toutes la même forme.'] }],
      apres: ["Dans ce dernier cas, saisir à la main ou [automatiser le processus](/services/automatisations) avec une règle fixe coûte moins cher. Des robots cliquent aussi à l'écran (RPA) : voyez [RPA ou agent IA : comment choisir](/ressources/guides/rpa-ou-agent-ia)."] },

    { id: 'prix', fond: 'papier', 
      h2: "Dès 0 € en logiciel, dès 2 000 € HT sur mesure : quel budget ?",
      p: ["Qonto, Pennylane et Dext démarrent entre 0 et 25 € HT par mois (prix lus le 22 décembre 2026).", "Un agent sur mesure commence à 2 000 € HT, sur devis, puis 99 € HT par mois d'hébergement et de maintenance. Le prix monte avec le nombre de logiciels à brancher et de formes de documents. L'usage du modèle d'IA s'ajoute, sans marge. Le délai est écrit dans votre devis, le reste dans [mes tarifs](/tarifs)."],
      h3: 'Le temps gagné, je le compte après les exceptions',
      table: { legende: "Exemple pour 150 factures par mois. Ce n'est pas une mesure.", tetes: ['Poste', 'Hypothèse', 'Par mois'], lignes: [
        ['Saisie manuelle', '150 factures à 6 min', '15 h'],
        ["Relecture avec l'outil", '150 factures à 2 min', '5 h'],
        ['Avoirs, scans, nouveaux fournisseurs', '30 factures à 10 min au lieu de 2', '4 h de plus'],
        ['Temps libéré', '15 h, moins 5 h, moins 4 h', '6 h, pas 10'],
      ] },
      apres: ["Tout tient aux exceptions, ces factures que l'outil lit mal et qu'une personne reprend. À une sur dix, vous gagnez 8 heures ; à une sur deux, plus rien.", "Calculez votre retour sur investissement dans le [calculateur de ROI de l'IA](/ressources/outils/calculateur-roi-ia). Si l'économie ne couvre pas l'outil, gardez la saisie."] },

    { id: 'suites', fond: 'rue, nuit', 
      h2: "Ensuite : vous raccorder, me confier votre règle, ou faire le calcul",
      affiches: [
        { href: '/blog/facture-electronique-reception-pme', slug: 'facture-electronique-reception-boite-unique', metier: 'bleu', arret: 'Automatisation', court: 'Recevoir ses factures', titre: 'Facture électronique PME : que faire pour recevoir ses factures fournisseurs ?', raison: "Vous n'avez pas encore de plateforme agréée.", minutes: 9 },
        { href: '/services/agent-traitement-documents', slug: 'agent-traitement-documents-convoyeur', metier: 'agents', arret: 'Agents IA', court: 'Traitement de documents', titre: 'Automatisation des factures par un agent IA de traitement de documents', raison: 'Votre test bute sur une règle propre à votre métier.' },
        { href: '/ressources/outils/calculateur-roi-ia', slug: 'calculateur-roi-pompe', metier: 'bleu', arret: 'Calculateur', court: 'Calculer le gain', titre: 'Calcul du ROI IA : temps récupérable et budget maximal', raison: 'Vous voulez votre propre chiffre avant de décider.' }] },

    { id: 'questions', fond: 'papier', 
      h2: 'Automatisation des factures fournisseurs : cinq questions fréquentes',
      questions: [
        { q: 'À quoi faire attention en choisissant un outil ?', r: ['À trois réponses, à obtenir par écrit. Que fait-il quand un IBAN change ? Où partent les données de vos factures ? Comment reprenez-vous vos pièces en partant ? Pour les données, suivez ma [liste de contrôle RGPD pour agents IA](/ressources/guides/rgpd-agents-ia-checklist).'] },
        { q: 'Existe-t-il une plateforme agréée gratuite ?', r: ["Oui. Dext a un compte gratuit qui reçoit les factures électroniques, sans lire vos PDF ([aide de Dext](https://help.dext.com/fr/articles/340843-qu-est-ce-que-dext-facturation), octobre 2026). Qonto affiche son outil de facturation à 0 € par mois ; demandez si la lecture des PDF est comprise."] },
        { q: "J'ai reçu deux fois la même facture : laquelle payer ?", r: ["Une seule. Comparez numéro, fournisseur, montants et coordonnées bancaires, puis marquez l'autre comme doublon : c'est le conseil de la DGFiP (décembre 2026). Si seul l'IBAN diffère, suspendez le paiement et appelez."] },
        { q: "L'outil remplace-t-il mon expert-comptable ?", r: ["Non. Il prépare la saisie, il ne la certifie pas. Parlez-en à votre cabinet avant de choisir, c'est lui qui reprendra les écritures. J'ai séparé [ce qui s'automatise en comptabilité fournisseurs, et ce qui reste humain](/cas-usages/finance-comptabilite)."] },
        { q: 'Quelle solution pour une ETI de 500 personnes ?', r: ["Je travaille avec des entreprises de 250 personnes au plus. Dans une ETI de 500 personnes, gardez les cinq étapes, avec un approbateur par service et un rapprochement fait dans l'ERP, qui réunit achats, stocks et comptabilité."] }] },

    { id: 'cloture', fond: 'nuit', 
      h2: 'Sortez trente factures, remplissez la grille',
      p: ["La facture à l'IBAN changé demande un coup de fil. Pour les autres, la grille vous dira si un agent a sa place."],
      boutons: [['Recevoir la grille', '#grille'], ['15 min avec Simon', 'APPEL']],
      mention: "PDF de 9 pages, par e-mail. Ou 15 minutes d'appel gratuit, même si la réponse est « gardez votre logiciel »." },
  ],
};
