// tarifs.mjs : la page /tarifs. Chaque prix vient de src/data/pricing.ts, les totaux se calculent ici : un prix changé là-bas change partout.
// Deux sortes de montants restent écrits : ceux des autres (abonnement, première question), relevés à la date dite, et ceux d'un client (preuve).
import { duSite, euros } from '../donnees/code.mjs';
const { AUDIT_DURATION_MIN: MIN, SCOPING_SPRINT_EUR: CADRAGE, SCOPING_SPRINT_HOURS, PILOT_FLOOR_EUR: PREMIER, DEPLOYMENT_FLOOR_EUR: RELIES, HOURLY_RATE_EUR, MAINTENANCE_TIERS_EUR: FORFAITS, HOSTING_INCLUDED_EUR: HEBERGEMENT, TRAINING_FORMATS: FORMATIONS, SALES_SYSTEM_TRIAL_LEADS, CLAUDE_TEAM_SETUP: EQUIPE, WEB_PRICING_EUR: WEB, PRICING_TOKENS, tierById } = await duSite();
const e = euros, ht = (n) => `${e(n)} HT`, [MIEUX, SYSTEME] = ['standard', 'systeme'].map((x) => tierById(x).price), { site: SITES, extra: OPTION } = WEB, nu = (n) => e(n).slice(0, -2);
const ANNEE = [0, CADRAGE, PREMIER, -CADRAGE, 12 * FORFAITS[0]], AN = ht(ANNEE.reduce((a, b) => a + b)), COMPRIS = Object.values(HEBERGEMENT).reduce((a, b) => a + b);

export default {
  page: { modele: 'tarifs', route: '/tarifs', requete: 'tarif agence ia', title: `Tarif agence IA : audit gratuit, projet dès ${ht(PREMIER)}`,
    description: `Audit IA gratuit de ${MIN} min, premier système dès ${ht(PREMIER)}, cadrage facultatif à ${ht(CADRAGE)}, suivi dès ${ht(FORFAITS[0])} par mois. Le devis ferme suit l'audit.` },

  sections: [
    { id: 'heros', fond: 'bleu, jour', 
      h1: 'Tarif agence IA : automatisation et intégration pour PME',
      prix: [['Audit', e(0), `${MIN} minutes en visio`], ['Cadrage', ht(CADRAGE), `facultatif, ${SCOPING_SPRINT_HOURS} heures, déduit du projet`], ["Premier système", `Dès ${ht(PREMIER)}`, "sur devis, mise en service comprise"], ["Évolutions", ht(HOURLY_RATE_EUR), "de l'heure, après la livraison"]],
      reponse: `Chez Waimia, agence d'intelligence artificielle pour TPE et PME, l'audit est gratuit. Un premier système commence à **${ht(PREMIER)}**. Plusieurs services reliés : dès ${ht(RELIES)}. Un système complet : ${ht(SYSTEME)} et plus. Le prix monte avec le nombre de logiciels à brancher et l'état de vos données.`,
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      qui: `**Appel direct avec Simon, sans commercial.** Choisissez un créneau : ${MIN} minutes en visio, puis une cartographie écrite.` },

    { id: 'etapes', ancres: ['parcours'], fond: 'papier', 
      h2: "Notre tarif d'agence IA, étape par étape : ce que vous recevez",
      table: { legende: 'Pour chaque projet', tetes: ['Étape', 'Ce que vous recevez', 'Durée'], lignes: [
        ['Audit IA', 'Vos tâches classées par écrit : faire, attendre, ne pas faire', `${MIN} minutes`],
        ["Cadrage, ou « sprint », si le périmètre est flou", "Un premier résultat testé sur vos données, la suite chiffrée", `${SCOPING_SPRINT_HOURS} heures`],
        ["Premier système", "Une automatisation, un agent ou une application, et une personne formée", 'Écrite dans votre devis'],
        ['Vérification', 'Vous essayez, vous signalez un défaut', '15 jours ouvrés'],
      ], note: "Le délai raccourcit si la mission est étroite, vos sources à jour et les accès déjà ouverts." } },

    { id: 'compris', fond: 'pâle', 
      h2: "Le devis couvre notre travail. L'usage de l'IA et vos logiciels se paient à part",
      dedans: { h3: 'Dans le devis', l: ['Le branchement à vos outils, les essais sur vos données.', "La mise en service, la formation d'une personne de chez vous.", 'Un journal : qui a fait quoi, et quand.', "Le code et sa documentation, à confier à qui vous voulez.", "Vos informations gardées confidentielles jusqu'à 2 ans après le contrat, sans limite de durée si vous êtes avocat, notaire ou professionnel de santé."] },
      dehors: { h3: "En plus du devis", l: ["L'usage du modèle d'IA, au coût réel : moins de 10 dollars par mois pour 300 messages ([le calcul](/services/agents-ia)).", "S'il faut n8n pour relier vos logiciels : un serveur réservé pour vous, au coût réel, sans marge, ou un compte à votre nom. Nous gérons les deux.", `L'hébergement et la maintenance du système, dès ${ht(FORFAITS[0])} par mois ; dès ${e(WEB.maintenance.essentielle)} pour un site.`, "Hors de Bordeaux Métropole, une journée sur place, au prix écrit sur le devis.", 'Vos logiciels : comptabilité, téléphonie, suivi client.'] },
      temps: { h3: 'Et votre temps', p: "Quelqu'un chez vous répond à nos questions et relit les essais." } },

    { id: 'facture', fond: 'nuit', 
      h2: `Une première année entière : ${AN}, ligne par ligne`,
      intro: "Client inventé, prix publiés : un loueur de matériel ne recopie plus ses bons de retour. Sous chaque ligne, où vérifier le prix.",
      lignes: [`Audit, ${MIN} minutes`, `Cadrage, ${SCOPING_SPRINT_HOURS} heures`, 'Premier système, au prix de départ', 'Cadrage déduit, projet signé sous 30 jours', `Douze mois de Suivi à ${e(FORFAITS[0])}, hébergement compris`].map((t, i) => [t, e(ANNEE[i]).replace('-', '−')]),
      ou: ['[Audit IA](/audit-ia-pme)', '[Application métier](/services/applications-internes)', '[Automatisation](/services/systemes-operationnels-ia)', 'Même page', '[Forfait Suivi](#maintenance)'],
      total: ['Première année, hors taxes', AN.replace(' HT', '')],
      lecture: "Sans cadrage, le total est le même.",
      mois: { h3: "Ce qui peut s'ajouter", p: `L'usage du modèle, n8n s'il en faut un, vos demandes nouvelles à ${ht(HOURLY_RATE_EUR)} de l'heure.` },
      mention: `${MIN} minutes en visio, puis, par écrit, les lignes qui vous concernent.` },

    { id: 'preuve', fond: 'papier', 
      h2: "Chez Balzeo, l'entretien du site est passé de 500 à 80 € par mois",
      intro: `D'après le client. Chez nous, l'entretien d'une boutique coûte ${ht(WEB.maintenance.boutique)} par mois. Vous voulez l'avis d'un client ? Demandez-le à Simon : il lui pose la question, puis vous met en relation.`,
      cas: [
        { nom: 'Balzeo, gourdes écoresponsables', p: "Huit semaines. Chaque mise à jour passait par un technicien ; l'équipe, formée, s'en charge seule.", lien: ['Balzeo : migration WordPress', '/cas-clients/balzeo'] },
        { nom: 'Les Carnets, média local', p: "Six semaines. 2 000 membres et plus de 4 000 inscrits à la lettre (décembre 2026).", lien: ['Les Carnets de Montpellier', '/cas-clients/les-carnets-de-montpellier'] },
        { nom: 'Amploi, RH et santé au travail', p: "Six semaines. Avec un agent IA, 12 heures de publication tiennent en une heure (notre estimation, décembre 2026).", lien: ['Amploi : site et HubSpot', '/cas-clients/amploi'] }] },

    { id: 'composer', fond: 'bleu, jour', 
      h2: `Un espace client coûte ${nu(PREMIER)} ou ${ht(SYSTEME)} : ce qui fait la différence`,
      intro: `Vos clients s'y connectent. **Dès ${ht(PREMIER)}** : ils suivent leur dossier. **${e(MIEUX)}**, indicatif : plusieurs démarches, reliées à votre logiciel de suivi client. **${e(RELIES)}**, indicatif : dossiers, documents, devis et demandes. **${e(SYSTEME)} et plus** : plusieurs systèmes à relier. Pour payer moins : une seule tâche, des fiches sans doublon.`,
      invitation: 'Quel projet ressemble au vôtre ?',
      choix: [
        { id: 'tache', t: 'Supprimer une ressaisie', prix: `Dès ${ht(PREMIER)}`, dit: 'Premier système : une automatisation.', exemple: "Un bon de commande reçu par e-mail entre dans votre logiciel.", lien: ['Automatisation', '/services/systemes-operationnels-ia'] },
        { id: 'agent', t: 'Confier une tâche à un agent', prix: `Dès ${ht(PREMIER)}`, dit: 'Premier système : un agent IA.', exemple: 'Il lit la boîte contact@, prépare la réponse, attend votre accord.', lien: ['Agents IA', '/services/agents-ia'] },
        { id: 'site', t: 'Créer ou refaire un site', prix: `${ht(SITES.vitrine)}, prix fixe`, dit: 'Cinq pages, une maquette, deux tours de retouches.', exemple: `Boutique : ${e(SITES.boutique)}. Site complet : ${e(SITES.complet)}.`, lien: ['Site internet', '/services/site-web-ia'] },
        { id: 'entretien', t: 'Faire entretenir un site', prix: `Dès ${ht(WEB.maintenance.essentielle)} par mois`, dit: 'Mises à jour, sauvegardes, hébergement compris.', exemple: `Un site et un agent : un seul forfait, dès ${e(FORFAITS[0])}.`, lien: ['Maintenance de site', '/services/maintenance-growth'] },
        { id: 'outil', t: "Donner un outil à l'équipe", prix: `${ht(MIEUX)}, indicatif`, dit: 'Une application de 3 à 5 écrans, avec un agent.', exemple: 'Le technicien note sa visite, le compte rendu se rédige.', lien: ['Application métier', '/services/applications-internes'] },
        { id: 'espace', t: 'Ouvrir un espace client', prix: `Dès ${ht(PREMIER)}`, dit: 'Premier système : vos clients suivent leur dossier.', exemple: `De ${nu(PREMIER)} à ${e(SYSTEME)} : le détail est juste dessous.`, lien: ["Le prix d'un logiciel sur mesure", '/blog/combien-coute-logiciel-metier-sur-mesure'] },
        { id: 'relier', t: 'Relier plusieurs services', prix: `Dès ${ht(RELIES)}`, dit: 'Automatisations et agents sur une même base.', exemple: "Commandes, stock et factures lisent la même fiche.", lien: ['ERP et CRM sur mesure', '/services/erp-crm-sur-mesure'] },
        { id: 'produit', t: 'Vendre votre logiciel', prix: `${ht(WEB.app.mvp)}, prix fixe`, dit: 'Inscription, comptes séparés et paiement compris.', exemple: 'Votre savoir-faire devient un service en ligne.', lien: ['MVP SaaS', '/services/mvp-saas'] }],
      autre: ['Formation, visibilité, prospection', '#autres'],
      boutons: [["Réserver l'audit gratuit", 'AUDIT']],
      appel: 'Et votre projet, combien ?',
      mention: `« Dès » est un plancher : ${MIN} minutes d'audit, puis un devis ferme écrit. À prix fixe, un bon de commande suffit.` },

    { id: 'abonnement', fond: 'papier', 
      h2: 'Un abonnement suffit parfois, et coûte moins cher que nous',
      table: { legende: 'Prix publics du 23 décembre 2026', tetes: ['Votre besoin', 'Ce qui suffit', 'Prix public'], lignes: [
        ['Rédiger, résumer, retrouver un e-mail', "L'assistant de votre suite bureautique", '18,20 € HT par personne et par mois'],
        ["Relier deux logiciels, si quelqu'un chez vous sait le faire", 'Un outil comme n8n', "20 € par mois, payés à l'année"],
        ['Une règle à vous, contournée chaque jour dans un tableur', '**Un projet avec nous**', `Dès ${ht(PREMIER)}`],
      ], note: "Sources : [Microsoft 365 Copilot Business](https://www.microsoft.com/fr-fr/copilot/pricing/business), payé à l'année, Microsoft 365 en plus, et [n8n Cloud](https://n8n.io/pricing/)." } },

    { id: 'maintenance', ancres: ['paliers-maintenance'], fond: 'bleu, jour', 
      h2: "Après la livraison : trois forfaits, sans engagement",
      intro: "Un logiciel change, l'automatisation s'arrête. Le Suivi contrôle ; les deux autres comprennent les heures pour corriger.",
      forfaits: [
        { h3: 'Suivi', prix: e(FORFAITS[0]), unite: 'HT par mois', l: ['Analyse mensuelle, compte rendu, contrôle des coûts.', `Interventions à ${ht(HOURLY_RATE_EUR)} de l'heure.`] },
        { h3: 'Suivi et interventions', prix: e(FORFAITS[1]), unite: 'HT par mois', l: ['Tout le Suivi.', "2 heures d'intervention par mois.", 'Demandes traitées sous 72 heures.'] },
        { h3: 'Optimisation continue', prix: e(FORFAITS[2]), unite: 'HT par mois', l: ["Jusqu'à 5 heures par mois, dimanche compris.", "De nouveaux scénarios, la priorité en cas d'erreur.", 'Problèmes pris en charge en moins de 24 heures.'] }],
      note: `Chaque forfait comprend ${e(COMPRIS)} d'hébergement par mois ; au-delà, c'est au coût réel, sans marge. Des comptes à votre nom ? Même prix, et nous en restons responsables.` },

    { id: 'autres', fond: 'papier', 
      h2: `Une formation à ${ht(FORMATIONS[0].price)} : nos autres prix`,
      table: { legende: 'Hors taxes', tetes: ['Vous voulez', 'Prix HT', 'Bon à savoir'], lignes: [
        ['[Formations IA](/formations)', FORMATIONS.map(({ price, hours }) => `${e(price)} les ${hours} heures`).join(', '), 'Par session de 8 personnes au plus, via Akigora, certifié Qualiopi'],
        ["[L'installation de Claude Team](/services/licences-claude-team-enterprise)", e(EQUIPE.price), `Prix fixe, jusqu'à ${EQUIPE.people} personnes. L'abonnement se paie à Anthropic`],
        ['[Un agent vocal IA](/services/agent-vocal-ia)', `Dès ${e(PREMIER)}`, 'Sur devis'],
        ['[Une application mobile](/services/application-mobile)', `Dès ${e(WEB.app.mobile)}`, 'Sur devis'],
        ['Être trouvé sur Google et par les IA', `Dès ${e(WEB.seo.leger)} par mois`, `${WEB.seo.articles} articles par mois ; ${WEB.seo.articlesVisibilite} à ${e(WEB.pack.visibilite)}, travail sur le site compris. Engagement de 3 mois`],
        ['Des annonces sur Google, Meta ou ChatGPT', `Dès ${e(WEB.ads.leger)} par mois`, `Un canal, engagement de 3 mois. S'ajoutent ${e(WEB.ads.reglage)} de réglage au départ et le budget des annonces`],
        ['Une prospection automatisée', `${e(WEB.option.prospection)} par mois`, `Essai gratuit sur ${SALES_SYSTEM_TRIAL_LEADS} contacts, engagement de 3 mois`],
      ], note: `Installer Claude Team met un outil en service : sièges ouverts, sécurité réglée, règles d'usage écrites, trois skills (des modes d'emploi que Claude suit), deux heures de prise en main. Le cadrage, à ${e(CADRAGE)} lui aussi, précède un projet sur mesure : un premier résultat testé sur vos données, la suite chiffrée. Le détail des trois dernières lignes : [tarifs marketing digital](/tarifs/marketing-digital)` },
      options: { h3: "Options d'un site fait ou suivi par nous, à prix fixe", l: [['Page de plus', e(OPTION.page)], ['Page écrite et illustrée par nous', `${e(OPTION.contenu)} de plus`], ['Tour de retouches', e(OPTION.retouches)], ['Illustration', `${e(OPTION.illustration)}, ${e(OPTION.illustrations)} les cinq`], ['Maquette de plus', e(OPTION.maquette)], ['Lot de produits', e(OPTION.produits)], ['Écran animé', e(OPTION.motion)], ['Outil relié', e(OPTION.outil)], ['Langue', e(OPTION.langue)], ['Kit réseaux sociaux', e(OPTION.reseaux)], ['SEO et GEO, dix pages', e(OPTION.seo)]] } },

    { id: 'questions', fond: 'pâle', 
      h2: 'Le devis ne grimpe pas sans votre accord',
      qui: 'Celui qui chiffre est celui qui construit : Simon Beros, ingénieur en systèmes IA.',
      questions: [
        { q: 'Combien coûte une agence IA pour une PME ?', r: [`Dès ${ht(PREMIER)} chez Waimia. Ailleurs, les prix d'entrée publiés vont de 200 € HT par mois (une automatisation) à 3 000 € HT (un audit) : [choisir une agence IA](/ressources/guides/choisir-agence-ia-pme). Pour une application entière, comparez le [prix d'un logiciel sur mesure](/blog/combien-coute-logiciel-metier-sur-mesure) chez trois prestataires.`] },
        { q: 'Le devis peut-il grimper en route ?', r: ['Pas sans vous : une demande non prévue passe par un nouveau devis.'] },
        { q: 'Quand faut-il payer ?', r: [`La moitié à la commande, l'autre moitié à la livraison. Si vous arrêtez en route, vous ne devez que la première. Les ${e(CADRAGE)} d'un cadrage s'en déduisent en entier ([conditions de vente](/cgv)).`] },
        { q: "Et si nous en restons à l'audit ?", r: ["Vous ne devez rien, et la cartographie reste à vous."] },
        { q: 'Existe-t-il des aides pour financer un projet IA ?', r: ["Peu, pour le projet : Bpifrance subventionne un diagnostic, pas la réalisation ([aides ouvertes en 2026](/ressources/guides/aides-financement-projet-ia)). Une formation peut l'être en partie, si la demande la précède."] }] },

    { id: 'audit', fond: 'nuit', 
      h2: 'Le devis ferme vient après un audit gratuit.',
      texte: ["Apportez une tâche qui revient chaque semaine. Nous vous disons s'il faut l'automatiser, attendre ou n'y rien changer."],
      boutons: [["Réserver l'audit gratuit", 'AUDIT'], ['Demander un devis', '/contact']],
      mention: `Audit gratuit de ${MIN} minutes en visio. Vous recevez sous trois jours ouvrés une cartographie écrite, avec un ou deux chantiers classés.`,
      devis: 'Un cahier des charges prêt ? Réponse sous 24 heures ouvrées.',
      portes: [
        { metier: 'conseil', type: 'Audit', titre: 'Audit IA pour PME', raison: 'Ce que vous recevez.', href: '/audit-ia-pme' },
        { metier: 'auto', type: 'Services', titre: 'Prestataire IA pour PME', raison: 'Partir de ce qui coince.', href: '/services' },
        { metier: 'conseil', type: 'Guide', titre: 'Combien coûte un projet IA en PME ?', raison: 'Poser votre budget.', href: '/ressources/guides/cout-projet-ia-pme' }],
      maj: `Page mise à jour le ${PRICING_TOKENS['prix.maj'].replace(/\s/g, ' ')} par [Simon Beros](/equipe/simon-beros).` },
  ],
};
