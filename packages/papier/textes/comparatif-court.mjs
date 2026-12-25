// textes/comparatif-court.mjs : /ressources/comparatifs/formateur-ia-organisme-freelance-agence. Importé tel quel par gen/scenes/guide-importe.mjs depuis la page servie, mise à jour le 2026-12-23. Mot pour mot : aucune phrase n'a été écrite.
// Faits, ressource et dates repris à la main le 25/12/2026, d'après la page servie : un nouvel import les effacerait.
// Ce que le modèle remplit seul : affiche et sa place, teinte, corps du titre, durée, date, onglets, ressource du milieu, affiches et raisons de la suite, pages voisines.
// À DÉCIDER · titre de 101 signes : « Avant de choisir un formateur, décidez qui former et à quoi : recevez le plan de montée en compétence »
export default {
  page: { modele: 'comparatif', route: '/ressources/comparatifs/formateur-ia-organisme-freelance-agence', title: 'Formateur IA : organisme, indépendant ou agence ?', ressource: 'plan-montee-en-competence-ia-equipe', theme: 'formation', publie: '2026-10-16', maj: '2026-12-24', affiche: 'formateur-ia-organisme-freelance-agence-trois-montees' },
  faits: [],
  sections: [
    { id: 'heros',
      h1: 'Formateur IA : organisme, formateur indépendant ou agence, qui choisir ?',
      lede: "Aucun des trois n'est meilleur par principe. Un organisme de formation apporte un cadre administratif et, s'il est certifié Qualiopi, peut prétendre à une prise en charge. Un indépendant apporte une personne, à vérifier. Une agence apporte la pratique du déploiement. Voici cinq critères et les pièces à demander avant de signer." },
    { id: 'reponse', h2: "Qui choisir pour former une équipe à l'IA ?",
      reponse: "Celui dont vous pouvez vérifier par écrit la pratique et le financement. Pour viser l'OPCO, un organisme certifié Qualiopi est la voie directe. Un indépendant convient s'il passe par un organisme certifié. Une agence convient si la formation porte sur des outils qu'elle déploie elle-même.",
      corps: [{ p: "Dans les trois cas, exigez le nom de l'animateur, un programme daté et la base du prix." }] },
    { id: 'organisme-independant-agence-cinq-criteres', h2: 'Organisme, indépendant, agence : cinq critères pour comparer',
      corps: [
        { table: { tetes: ['Critère', 'Organisme de formation', 'Formateur indépendant', 'Agence qui forme (Waimia)'], lignes: [
              [
                'Ce qui prouve la pratique',
                "Le numéro de déclaration d'activité prouve la déclaration, pas la qualité : l'État ne valide pas le contenu. Demandez le nom de la personne qui animera.",
                "Tout repose sur la personne : références vérifiables, outils utilisés au quotidien, un extrait de séance. Son numéro de déclaration d'activité est obligatoire pour former.",
                "L'animateur conçoit et met en production des automatisations et des agents IA pour des PME. À vérifier en échange, comme pour les deux autres."],
              [
                'Financement possible',
                "S'il est certifié Qualiopi, il peut demander une prise en charge aux OPCO et à d'autres financeurs. La certification ne garantit ni l'accord ni le montant.",
                "Sans Qualiopi propre, pas d'accès direct aux fonds des OPCO. Sous-traitant d'un organisme certifié : possible, à faire confirmer par l'OPCO avant la session.",
                'Formations dispensées via Akigora, organisme certifié Qualiopi. Prise en charge possible selon votre situation, vérifiée au cadrage, jamais promise.'],
              [
                'Séances sur cas réels',
                "Varie selon l'offre, du programme standard à l'intra sur mesure. Demandez si la séance part de vos documents.",
                "Souvent le point fort : peu d'intermédiaires entre vous et celui qui prépare. Demandez ce qui est préparé avant le jour J.",
                "Intra-entreprise uniquement : un groupe, une entreprise, ses propres tâches. Pas de session catalogue ; le programme est construit après l'audit."],
              [
                'Suivi après la formation',
                'À demander et à faire écrire dans la convention : durée, forme, prix. Sans mention écrite, ne comptez pas dessus.',
                "À demander et à faire écrire. Prévoyez aussi qui répond en cas d'absence de la personne.",
                "Nos formations n'incluent pas de suivi après la session. Si vous en voulez un, demandez-le au cadrage."],
              [
                'Prix par séance',
                'Exigez un devis par session avec programme daté, durée et public, et la base du prix : par session ou par participant.',
                'Même exigence : durée, préparation incluse ou non, base du prix.',
                '10 h pour 2 000 € HT, ou 20 h pour 4 000 € HT, par session. Prix par session, pas par participant.']] } },
        { p: "Les cas types sont notre lecture, pas une mesure : une même structure peut cumuler deux colonnes. Les faits de droit viennent de la DREETS Nouvelle-Aquitaine et de France compétences. La colonne agence décrit l'offre de Waimia." }] },
    { id: 'ce-que-prouvent-un-numero', h2: 'Ce que prouvent un numéro de déclaration et une certification',
      corps: [
        { p: "Toute personne qui forme doit déclarer son activité auprès du préfet de région et reçoit un numéro de déclaration d'activité. Selon la [FAQ de la DREETS Nouvelle-Aquitaine](https://nouvelle-aquitaine.dreets.gouv.fr/sites/nouvelle-aquitaine.dreets.gouv.fr/IMG/pdf/faq_jeveux_medeclarer-2.pdf), l'obligation vaut aussi pour les sous-traitants d'organismes déclarés. Le numéro ne vaut ni agrément ni certification qualité : l'État n'apporte aucune validation sur le contenu des actions." },
        { p: "Je ne m'y fie donc jamais pour juger un formateur." },
        { p: "La certification Qualiopi est une autre démarche. [France compétences](https://www.francecompetences.fr/fiche/qualiopi-lobligation-qualite-en-vigueur-depuis-le-1er-janvier-2022/) écrit que les prestataires qui souhaitent accéder à des fonds publics ou mutualisés doivent être certifiés Qualiopi, depuis le 1er janvier 2022. Pour un sous-traitant, la DREETS précise qu'il n'est pas obligé de l'être, sauf pour le CPF : c'est au donneur d'ordre de vérifier le respect du référentiel qualité." },
        { p: "La démarche de financement est détaillée dans notre [guide de financement par l'OPCO](/ressources/guides/financement-formation-ia-opco)." },
        { p: "Vérifiez les deux pièces dans la [liste publique des organismes de formation](https://www.data.gouv.fr/fr/datasets/liste-publique-des-organismes-de-formation-l-6351-7-1-du-code-du-travail/) du ministère du Travail : elle rattache chaque numéro à un SIREN et ne signale que les certificats en cours de validité. Ce que Qualiopi garantit, et ce qu'il ne garantit pas, est détaillé dans ce même guide." }] },
    { id: 'les-trois-colonnes-se-melangent', h2: 'Les trois colonnes se mélangent dans la pratique',
      corps: [
        { p: "Le marché brouille les catégories. On trouve des agences qui se présentent aussi comme organismes de formation certifiés Qualiopi, des formateurs indépendants qui mettent en avant leur numéro de déclaration d'activité avec la mention « cet enregistrement ne vaut pas agrément de l'État », et des plateformes qui mettent en relation entreprises et formateurs indépendants." },
        { p: "Les colonnes du tableau sont donc des cas types, pas des étiquettes. Une structure peut être à la fois agence et organisme, ou indépendant et sous-traitant d'un organisme." },
        { p: "Je déconseille de choisir sur le type de structure : choisissez sur les pièces que vous obtenez, c'est-à-dire un nom, un programme daté, un prix à la base claire et une réponse écrite de l'OPCO." },
        { p: "Pour comparer des prestataires qui ne font pas que former, la grille du [guide pour choisir une agence IA](/ressources/guides/choisir-agence-ia-pme) s'applique aussi à un formateur." },
        { note: ['', "Ce qui départage : qui animera la séance, sur quels documents de l'équipe, et qui paie quoi si l'OPCO refuse la prise en charge."] }] },
    { id: 'quand-choisir-waimia-pour-former', h2: 'Quand choisir Waimia pour former, et quand choisir ailleurs',
      corps: [
        { forme: 'choisir', oui: { t: 'Choisissez Waimia si', l: [
              'Vous voulez une formation intra-entreprise, sur les tâches et les documents de votre équipe',
              "L'outil visé est Claude, ChatGPT, n8n ou [Make](/formations/make), ou bien [l'automatisation](/formations/automatisation) en général, ou [Claude Code](/formations/claude-code) pour un projet à développer",
              'Vous acceptez que la prise en charge se vérifie au cadrage avec Akigora et votre OPCO, sans promesse'] }, non: { t: 'Choisissez ailleurs si', l: [
              'Un salarié veut une certification reconnue à faire valoir : nous ne présentons pas nos sessions comme éligibles au CPF',
              'Vous cherchez une session ouverte à date fixe : toutes nos formations sont en intra-entreprise',
              "Vous exigez un suivi écrit après la session : nos formations n'en incluent pas ; le plan de [montée en compétence](/ressources/outils/plan-montee-en-competence-ia-equipe) se suit seul"] } },
        { p: "Notre avis, avec les limites de ce que nous proposons. Nous avons déjà donné deux sessions de groupe, de vingt personnes chacune, et nous formons en tête-à-tête ou à deux à la livraison d'un projet." }] },
    { id: 'six-questions-a-ecrire-dans', h2: 'Six questions à écrire dans votre demande de devis',
      corps: [
        { forme: 'cocher', liste: [
            'Qui anime la séance, et quels outils de votre équipe cette personne utilise-t-elle elle-même ? Un nom, pas seulement celui de la structure.',
            "Le numéro de déclaration d'activité et, si vous visez l'OPCO, le certificat Qualiopi : vérifiés dans la liste publique, pas sur la seule parole de la plaquette.",
            'Le programme daté, heure par heure, avec les exercices sur des documents proches des vôtres.',
            "La réponse de l'OPCO, obtenue avant le début de la session. Qualiopi n'en garantit ni l'accord ni le montant.",
            "Le suivi après la séance, écrit dans la convention : durée, forme, prix. À défaut, considérez qu'il n'existe pas.",
            'La base du prix : par session ou par participant, préparation et supports inclus ou non.'], signe: 'oui' }] },
    { id: 'plan-equipe', h2: 'Avant de choisir un formateur, décidez qui former et à quoi : recevez le plan de montée en compétence',
      forme: 'ressource',
      source: 'plan-montee-en-competence-ia-equipe' },
    { id: 'suites', h2: 'Pour aller plus loin',
      affiches: [
        { href: '/formations', titre: 'Les formations IA et automatisation de Waimia', raison: 'Claude, ChatGPT, automatisation, n8n, Make : formats, niveaux et prix par session.' },
        { href: '/ressources/guides/accompagnement-ia-pme', titre: 'Accompagnement IA : quelle forme choisir ?', raison: "Audit, conseil, formation ou construction : quatre formes, leurs prix, et où vous arrêter pour chacune." },
        { href: '/ressources/guides/financement-formation-ia-opco', titre: "Financer une formation IA par l'OPCO", raison: 'Identifier son OPCO, déposer la demande avant la session, devis et convention.' }] },
    { id: 'questions', h2: 'Formateur IA : questions fréquentes',
      questions: [
        { q: 'Quelle est la différence entre un organisme de formation, un formateur indépendant et une agence ?', r: [
            "Les trois peuvent former une équipe à l'IA ; ce qui change, c'est ce qui est écrit et vérifiable. L'organisme apporte un cadre administratif et, s'il est certifié Qualiopi, peut prétendre à une prise en charge. L'indépendant apporte une personne, dont il faut vérifier la pratique. L'agence apporte la pratique du déploiement.",
            'Les structures cumulent souvent plusieurs de ces rôles : posez les questions du tableau à chacune.'] },
        { q: "Un formateur IA indépendant peut-il être financé par l'OPCO ?", r: [
            "Pas en direct s'il n'est pas lui-même certifié Qualiopi : la certification est exigée des prestataires qui veulent accéder à des fonds publics ou mutualisés (France compétences). La DREETS précise que les sous-traitants ne sont pas obligés d'être certifiés, sauf pour le CPF, et que le donneur d'ordre doit s'assurer du respect du référentiel qualité.",
            'Une intervention sous-traitée par un organisme certifié est donc une voie, à confirmer avec votre OPCO avant la session.'] },
        { q: "Le numéro de déclaration d'activité est-il un gage de qualité ?", r: [
            "Non. Selon la DREETS Nouvelle-Aquitaine, le numéro de déclaration d'activité ne vaut ni agrément ni certification qualité, et l'État n'apporte aucune validation sur le contenu des actions proposées. Il prouve qu'une activité de formation est déclarée, pas qu'elle est bonne. Pour un financement par l'OPCO, c'est la certification Qualiopi qui compte."] },
        { q: "Comment vérifier qu'un organisme de formation est certifié Qualiopi ?", r: [
            "Dans la liste publique des organismes de formation, publiée par le ministère du Travail sur data.gouv.fr. Chaque organisme y est identifié par son numéro de déclaration d'activité, rattaché à son SIREN. La liste ne signale que les certificats en cours de validité, et le producteur indique une mise à jour quotidienne.",
            "Vous dirigez vous-même un [organisme de formation](/secteurs/formation) ? Une autre page parle de vos propres papiers : conventions, convocations, devis."] },
        { q: 'Les formations Waimia sont-elles certifiées Qualiopi ?', r: [
            "Les formations Waimia sont dispensées via Akigora, organisme certifié Qualiopi. Waimia apporte le formateur et le contenu ; Akigora porte le cadre administratif de la formation. Une prise en charge est possible selon votre situation : on la vérifie avec vous et avec Akigora au cadrage, avant tout engagement, et nous n'en promettons aucune.",
            'Nous ne présentons pas ces sessions comme éligibles au CPF.'] },
        { q: 'Combien coûte une formation IA en entreprise chez Waimia ?', r: [
            "Deux formats : 10 heures pour 2 000 € HT, ou 20 heures pour 4 000 € HT. Prix par session, pas par participant. Il n'y a pas de session catalogue à date fixe : chaque formation est construite pour une entreprise, après un audit."] },
        { q: 'Quel niveau de formation choisir, Claude ou ChatGPT ?', r: [
            "Prenez la formation de l'outil que l'équipe utilise. Les pages Claude et ChatGPT décrivent chacune trois niveaux : le niveau 1 pour les équipes métier qui commencent, le niveau 2 pour les utilisateurs réguliers et les référents, le niveau 3 pour les profils techniques. Le cadrage décide du niveau, ou de l'enchaînement de deux niveaux."] }] },
    { id: 'sources',
      sources: [
        [
          "DREETS Nouvelle-Aquitaine, Dois-je me déclarer ? FAQ de la déclaration d'activité (fichier daté du 30 janvier 2026, lu le 16 octobre 2026)",
          'https://nouvelle-aquitaine.dreets.gouv.fr/sites/nouvelle-aquitaine.dreets.gouv.fr/IMG/pdf/faq_jeveux_medeclarer-2.pdf'],
        [
          'DREETS Nouvelle-Aquitaine, Je veux me déclarer (dernière mise à jour du 19 mai 2026, lue le 16 octobre 2026)',
          'https://nouvelle-aquitaine.dreets.gouv.fr/JE-VEUX-ME-DECLARER-19578'],
        [
          "France compétences, Qualiopi : l'obligation qualité en vigueur depuis le 1er janvier 2022 (lue le 16 octobre 2026)",
          'https://www.francecompetences.fr/fiche/qualiopi-lobligation-qualite-en-vigueur-depuis-le-1er-janvier-2022/'],
        [
          'Ministère du Travail, Liste publique des organismes de formation (data.gouv.fr, mise à jour du 15 octobre 2026, lue le 16 octobre 2026)',
          'https://www.data.gouv.fr/fr/datasets/liste-publique-des-organismes-de-formation-l-6351-7-1-du-code-du-travail/'],
        ["Yes We Prompt, page d'accueil (agence et organisme de formation certifié Qualiopi, lue le 16 octobre 2026)", 'https://yes-we-prompt.fr/'],
        [
          "Romain Bailleul, formation IA (formateur indépendant, mention de la déclaration d'activité, lue le 16 octobre 2026)",
          'https://www.romainbailleul.fr/formation-ia'],
        ['Mentore, plateforme de mise en relation avec des formateurs indépendants (lue le 16 octobre 2026)', 'https://www.mentore.fr/']] },
    { id: 'cloture', h2: 'Le programme se monte sur vos tâches, pas sur un catalogue.',
      p: ['Audit gratuit de 45 minutes en visio. Vous recevez sous trois jours ouvrés une cartographie écrite et un ou deux chantiers classés.'],
      boutons: [
        ['Demander le programme et un devis', '/contact?offer=formation-formations&intent=formation'],
        ["Réserver l'audit gratuit", '/contact?offer=audit-ia-pme&intent=audit']],
      minutes: 45 },
  ],
};
