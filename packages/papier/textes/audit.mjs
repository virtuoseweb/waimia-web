// audit.mjs : la page /audit-ia-pme. Durée, prix et promesse viennent de src/data (pricing.ts, conversion.ts).
// L'exemple de cartographie qu'on y feuillette est dans pdf/textes/exemple-cartographie-audit.mjs.
import { duSite, euros } from '../donnees/code.mjs';
const { AUDIT_DURATION_MIN: MIN, AUDIT_PROMISE, PILOT_FLOOR_EUR, MAINTENANCE_TIERS_EUR, TRAINING_FORMATS, WEB_PRICING_EUR: WEB } = await duSite();
const ht = (n) => `${euros(n)} HT`;

export default {
  page: { modele: 'audit', route: '/audit-ia-pme', requete: 'audit ia', title: `Audit IA gratuit pour PME : ${MIN} min, vos tâches classées`, description: AUDIT_PROMISE.meta.fr },

  sections: [
    { id: 'heros', fond: 'conseil, nuit', 
      h1: `Audit IA pour PME : ${MIN} minutes pour savoir quoi automatiser en premier`,
      lede: "Vous avez plusieurs idées d'usage de l'IA et vous ne savez pas laquelle traiter en premier. Nous comptons avec vous les heures que prend chaque tâche, puis nous vous disons par où commencer, **ou s'il vaut mieux ne rien changer.**",
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ['Voir le déroulé', '#deroule']],
      qui: `**Appel direct avec Simon, sans commercial.** Audit gratuit de ${MIN} minutes en visio. Vous recevez sous trois jours ouvrés une cartographie écrite, avec un ou deux chantiers classés.`,
      reperes: [['Avant', 'Rien à envoyer', '#preparer'], ['Pendant', 'Vos tâches, une par une', '#deroule'], ['Après', 'La cartographie écrite, un exemple à lire ici', '#livrable'], ['La suite', `Aucune relance. Premier système dès ${ht(PILOT_FLOOR_EUR)}`, '#apres']],
      apercu: { titre: "Extrait d'une cartographie, entreprise inventée", tetes: ['Tâche', 'Temps passé', 'Verdict'], lignes: [
        ['Ressaisie des commandes', '10 h par semaine', "S'automatise"],
        ['Rapprochement des factures', '3 h 45 par semaine', "S'automatise en partie"],
        ['Négociation des tarifs', '1 h 30 par semaine', 'Reste à un humain'],
      ], lien: ['La lire en entier', '#livrable'] } },

    { id: 'reponse', fond: 'papier', 
      h2: 'Un audit IA gratuit avec Simon. Seule la suite se paie',
      reponse: `Un audit IA (intelligence artificielle) passe les tâches d'une entreprise en revue, avec leur fréquence et leur durée. Il dit lesquelles s'automatisent, lesquelles seulement en partie, et lesquelles restent à un humain. **Chez Waimia, il est gratuit, dure ${MIN} minutes en visio, et vous gardez la cartographie : ce tri, écrit, tâche par tâche.**`,
      simon: { h3: 'En face de vous, celui qui fera le travail', p: "Je mène l'audit et, si vous lancez un chantier, je le construis. Un projet livré : Createca, centre d'art-thérapie à Bordeaux, où [un agent met le site à jour](/cas-clients/createca) quand l'équipe le demande.", signe: 'Simon Beros, ingénieur en systèmes IA' },
      label: ['Activateur France Num', 'https://www.francenum.gouv.fr/activateurs/beros-simon'],
      vente: { h3: 'Rien à acheter ce jour-là', p: "Pas de présentation commerciale ni de questionnaire à remplir avant. Lisez en ligne [nos services IA](/services), et [qui vous répond](/agence)." },
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: `${MIN} minutes en visio, puis vos tâches classées, par écrit.` },

    { id: 'livrable', fond: 'clair', 
      h2: 'La cartographie reste à vous, même si vous ne signez rien',
      intro: "Voici ce que vous recevrez, à lire en entier, sans laisser d'e-mail. Ce négoce de 25 personnes est inventé, la façon de compter est la nôtre.",
      invitation: 'Six pages : ouvrez un pli, les autres se referment.',
      lire: 'La lire en entier',
      pages: ['Couverture', 'Entendu', 'Le plan', 'Qui fait quoi', 'Par où commencer', 'Et chez vous'],
      vecu: { tag: 'Audit réel, raconté sans nom', h3: "Celui-ci a eu lieu, dans une maison d'édition",
        p: "Des agents vendus tout faits ne répondaient pas à son besoin. Elle voulait automatiser l'administratif et les commandes de livres à l'imprimeur, et tenait à une IA européenne.",
        liste: 'Ce que Simon a regardé avec elle',
        points: ["L'impression à la demande", 'Les posts sur les réseaux', 'La publication sur son site', 'Les e-mails : tri, réponses, synthèse', 'Les couvertures, depuis Canva', 'Les commandes aux fournisseurs', 'Le relevé pour le comptable'],
        suite: "Pour ses données, deux voies : une IA installée sur ses Mac, ou Claude sur des serveurs en Europe. **Elle est repartie avec de quoi choisir. La proposition écrite est arrivée le lendemain.**" },
      table: { legende: "D'où viennent ces heures", tetes: ['Tâche', 'Le calcul', 'Par semaine', 'Automatisable', 'Pourquoi', 'Priorité'], lignes: [
        ['Ressaisie des commandes', '30 par jour × 4 min × 5 jours', '10 h', 'Oui', 'Règles stables, bons de commande en PDF lisibles', 'Chantier 1'],
        ['Relance des devis', '40 par semaine × 6 min', '4 h', 'Oui', 'Un agent IA rédige, le commercial relit et envoie', 'Chantier 2'],
        ['Rapprochement des factures', '120 par mois × 8 min', '3 h 45', 'En partie', 'Les cas conformes passent seuls, la comptable traite les écarts', '3'],
        ['Reporting des ventes', '1 par semaine × 1 h 30', '1 h 30', 'Oui', "Données déjà dans l'ERP, mise en forme répétitive", '4'],
        ['Questions sur le stock', '15 par jour × 3 min × 5 jours', '3 h 45', 'En partie', "Dépend d'un stock à vérifier dans l'ERP", 'Après vérification'],
        ['Négociation des tarifs', '6 par mois × 1 h', '1 h 30', 'Non', "Jugement et relation, nous n'y touchons pas", 'Écartée'],
      ], note: "4,33 semaines par mois, arrondi au quart d'heure." },
      attend: { h3: 'Quel jour vous arrange ?', p: 'Prenez un jour, puis une heure : vous recevez le lien de la visio.' },
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: `${MIN} minutes en visio, et votre cartographie arrive par écrit.` },

    { id: 'deroule', fond: 'conseil, nuit', 
      h2: 'Dix minutes sur vos outils, vingt sur vos tâches, quinze pour trancher',
      intro: 'Sur Google Meet ou Zoom, même à [Bordeaux](/implantations/bordeaux). Vous racontez, nous notons.',
      etapes: [
        { quand: '0 à 10 min', t: 'Vos outils', d: "Messagerie, tableurs, ERP (le logiciel des ventes, du stock, de la compta), et vos premiers essais d'IA." },
        { quand: '10 à 30 min', t: 'Deux ou trois process, tâche par tâche', d: "Qui s'en charge, combien de fois, combien de minutes, avec quelles exceptions ?" },
        { quand: '30 à 40 min', t: 'Le tri', d: "Chaque tâche reçoit son verdict. Nous notons ce qui bloque : un logiciel fermé, une règle jamais écrite." },
        { quand: '40 à 45 min', t: 'Le classement', d: "Un ou deux chantiers : les tâches à automatiser d'abord. Ou aucun, et nous vous disons pourquoi." },
      ] },

    { id: 'preparer', fond: 'papier', 
      h2: 'Venez avec deux ou trois tâches qui vous agacent',
      intro: "Rien à envoyer avant. Invitez si possible la personne qui les exécute : elle connaît les exceptions qu'on oublie de vous dire.",
      invitation: 'Nos questions, service par service',
      libelles: ['Nous demanderons', 'Vous aurez en tête'],
      choix: [
        { service: 'Je ne sais pas encore', demande: "Ce que quelqu'un ressaisit, relance, vérifie ou recopie chaque semaine.", apporte: 'Votre semaine. Une grille classe cinq tâches en dix minutes, sans e-mail.', lien: ['Grille des tâches à automatiser', '/ressources/outils/grille-taches-a-automatiser'] },
        { service: 'Comptabilité', demande: 'Qui saisit les factures, et votre logiciel accepte-t-il un import ou une API (la prise qui le relie aux autres) ?', apporte: "Le nom du logiciel et le nombre de pièces par mois. Un logiciel fermé peut arrêter un projet.", lien: ["L'IA en comptabilité", '/secteurs/comptabilite'] },
        { service: 'Commercial', demande: 'Où arrivent les demandes, et qui sait quels devis dorment ?', apporte: "Une réponse franche sur votre CRM, le suivi des clients. S'il n'est pas rempli, l'automatisation ne le sauvera pas.", lien: ["Un CRM que l'équipe remplit", '/services/crm-scoring-routing'] },
        { service: 'Service client', demande: 'Quelle question revient le plus, et où se trouve la réponse ?', apporte: 'Le nombre de demandes par semaine. Sous une dizaine, une FAQ et des réponses types suffisent.', lien: ['Automatiser le service client', '/cas-usages/support-sav'] },
        { service: 'Direction', demande: 'Qui recalcule le chiffre du mois, et combien de versions circulent ?', apporte: 'Le temps que votre équipe passe à le sortir.', lien: ['Un reporting sans tableur refait', '/services/donnees-reporting'] },
      ] },

    { id: 'apres', fond: 'nuit', 
      h2: `Vous pouvez en rester là. Sinon, un premier chantier commence à ${ht(PILOT_FLOOR_EUR)}`,
      intro: 'Une seule de ces issues nous rapporte quelque chose.',
      issues: [
        { h3: '« Ne changez rien »', p: "Volume trop faible ou données douteuses : la cartographie dit ce qu'il faut régler avant." },
        { h3: 'Vous continuez sans nous', p: "La cartographie sert à votre équipe, ou à l'un de nos concurrents. Nous ne vous relançons pas." },
        { h3: 'Vous nous confiez le chantier', p: 'Un devis écrit fixe le périmètre, le prix et le délai. Rien ne vous engage avant la signature.' },
      ],
      prix: [['Premier système', `Dès ${ht(PILOT_FLOOR_EUR)}`, "Sur devis, mise en service et formation d'une personne comprises."], ['Ensuite', `Dès ${ht(MAINTENANCE_TIERS_EUR[0])} par mois`, `Hébergement et maintenance d'un logiciel ou d'un agent, sans engagement de durée. Pour un site, dès ${ht(WEB.maintenance.essentielle)}.`]],
      paiement: "La moitié à la commande, l'autre moitié à la livraison. Si vous arrêtez en route, vous ne devez que la première.",
      suite: 'Ce qui fait varier un devis : [nos tarifs](/tarifs).' },

    { id: 'inutile', fond: 'papier', 
      h2: "L'audit sert dès que les mêmes tâches reviennent chaque semaine",
      intro: "Il s'adresse aux TPE et PME, jusqu'à 250 personnes.",
      dire: "S'il ne vous sert à rien, je préfère le dire ici que dans un devis.",
      signe: 'Simon Beros',
      table: { legende: `Moins de cinq personnes et rien de répétitif : gardez vos ${MIN} minutes`, tetes: ['Votre situation', 'Où aller à la place'], lignes: [
        ['Une petite équipe, peu de volume', "Pour écrire et chercher, un abonnement suffit souvent, [Claude ou ChatGPT](/ressources/comparatifs/claude-vs-chatgpt-pme) ; voyez [par où commencer avec l'IA](/blog/ia-pme-guide-complet-2026)"],
        ['Un cahier des charges déjà écrit', '[Envoyez-le par message](/contact?intent=message), réponse sous 24 heures ouvrées'],
        ['Une équipe à former', `[Formations IA](/formations), ${TRAINING_FORMATS.map((f) => f.hours).join(' ou ')} heures par session`],
        ["Un doute RGPD ou AI Act, la loi européenne sur l'IA", '[Conformité IA](/conformite-ia), calendrier et questions à régler'],
      ] } },

    { id: 'site-web-logiciel', fond: 'clair', 
      h2: 'Si votre sujet est un site ou un logiciel : même audit, quatre verdicts',
      intro: "Un agent IA ne rattrape pas un formulaire qui n'envoie rien. Nous suivons une demande, du formulaire à la personne qui la traite.",
      verdicts: [
        ['Corriger', 'La structure tient : nous réparons ce qui bloque, sans refaire le design.'],
        ['Refaire', `Seulement si la structure bloque votre équipe. [Création de site](/services/site-web-ia) dès ${ht(WEB.site.vitrine)}, à prix fixe.`],
        ['Développer', 'Aucun logiciel ne suit votre façon de travailler : il vous faut [une application sur mesure](/services/applications-internes).'],
        ['Acheter', "Un outil du marché suffit. C'est moins cher, et nous vous le disons."],
      ] },

    { id: 'questions', fond: 'papier', 
      h2: 'Vos fichiers restent chez vous, et quatre autres réponses',
      questions: [
        { q: "Mes données sont-elles en sécurité pendant l'audit ?", r: ["Vous décrivez votre travail à l'oral, sans envoyer de fichier ni ouvrir d'accès à vos logiciels. Si un chantier suit, le devis précise les données traitées et ce qui attend une validation humaine."] },
        { q: 'Combien coûte un audit IA pour une entreprise ?', r: ["Chez Waimia, il est gratuit. Une étude complète se paie : 6 000 € HT pour les 8 jours du [Diag Data IA de Bpifrance](https://www.bpifrance.fr/catalogue-offres/osez-lia-france-2030), subvention de 40 % déduite (page lue le 23 décembre 2026)."] },
        { q: `Que ne couvre pas un audit IA de ${MIN} minutes ?`, r: ["L'analyse de vos fichiers un par un, le cadrage technique, la conformité. Les durées sont celles que vos équipes déclarent : assez pour classer des priorités, trop peu pour annoncer un gain."] },
        { q: 'Quelle différence entre un audit IA et un diagnostic IA ?', r: ["[Le diagnostic de maturité IA](/ressources/diagnostics/maturite-ia), dix questions à remplir seul, vous situe sur cinq niveaux. L'audit part de votre semaine et vous dit par quoi commencer."] },
        { q: 'Audit gratuit, consultant ou cabinet : que choisir ?', r: ["L'audit, si vous avez plusieurs idées et aucune priorité. Un cabinet, si vous devez défendre une stratégie IA devant un comité. Entre les deux, [une mission de consultant IA, du conseil à la mise en œuvre](/services/consultant-ia-claude)."] },
      ] },

    { id: 'reserver', fond: 'conseil, nuit', 
      h2: `Vos tâches classées par priorité, après un appel de ${MIN} minutes`,
      texte: ["Demain, quelqu'un recopiera encore des commandes à la main. Autant savoir combien d'heures y passent."],
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      mention: `${MIN} minutes en visio, puis votre cartographie par écrit, même s'il ne faut rien changer.`,
      portes: [
        { metier: 'conseil', type: 'Outil', titre: 'Grille des tâches à automatiser', raison: 'À remplir seul, en dix minutes.', href: '/ressources/outils/grille-taches-a-automatiser' },
        { metier: 'agents', type: 'Agence', titre: 'La méthode en quatre étapes', raison: "L'audit est la première. Voici ce que les trois autres vous demandent.", href: '/agence/methode' },
      ],
      maj: 'Mise à jour le 24 décembre 2026 par [Simon Beros](/equipe/simon-beros).' },
  ],
};
