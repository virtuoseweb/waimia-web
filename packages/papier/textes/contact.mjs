import { duSite, euros } from '../donnees/code.mjs';
const { SITE, PILOT_FLOOR_EUR, SCOPING_SPRINT_EUR, SCOPING_SPRINT_HOURS, AUDIT_DURATION_MIN } = await duSite();
const DUREE = `${AUDIT_DURATION_MIN} minutes`, AGENDA = `https://cal.com/${SITE.cal.username}/${SITE.cal.event}`;

export default {
  page: { modele: 'contact', route: '/contact', title: 'Contacter Waimia : audit ou message, réponse en 24 h ouvrées', description: `Réservez ${DUREE} en visio pour l'audit IA gratuit, ou écrivez par formulaire. Simon Beros répond sous 24 h ouvrées.` },


  sections: [
    { id: 'heros', fond: 'bleu, jour', 
      h1: "Réserver l'audit IA, ou écrire à Waimia",
      reponse: `Chez Waimia, agence d'intelligence artificielle à Bordeaux, vous parlez à Simon Beros, qui construit les projets. Deux façons de le joindre : un audit gratuit de ${DUREE} en visio, à l'heure de votre choix, ou un message. **Il répond sous 24 heures ouvrées.**`,
      chemins: [
        ['Vous ne savez pas par où commencer', "[Réserver l'audit gratuit](#rdv)", `${DUREE}, puis une cartographie écrite`],
        ['Une question, un devis, une formation', '[Écrire un message](#message)'],
        ['Un cahier des charges déjà écrit', `L'envoyer à ${SITE.email}, sans passer par l'audit`],
        ['Déjà client', `Appeler le ${SITE.tel}`],
      ],
      qui: "**Appel direct avec Simon, sans commercial.**" },

    // agenda : le vrai calendrier de Simon, tenu par Cal.com. Le bouton reste seul si la page n'a pas de script, ou si Cal.com ne répond pas
    { id: 'rdv', fond: 'papier', 
      h2: `Choisissez votre heure : ${DUREE} en visio avec Simon Beros`,
      agenda: { route: AGENDA, alt: "L'agenda de Simon Beros : choisissez un jour, puis une heure", bouton: 'Voir les heures libres sur Cal.com', charge: 'Le calendrier se charge.' },
      fiche: { titre: 'Votre rendez-vous', lignes: [
        ['Quand', "Prenez un jour, puis une heure."],
        ['Avec qui', 'Simon Beros, ingénieur en systèmes IA.'],
        ['Où', 'Google Meet ou Zoom. Le lien arrive avec la confirmation.'],
        ['À préparer', 'La liste de vos outils, et deux ou trois tâches qui reviennent chaque semaine.'],
        ['Ensuite', "Votre cartographie écrite, par e-mail, sous trois jours ouvrés. Aucune relance si vous n'y donnez pas suite."],
      ] },
      doute: "Un doute avant de choisir ? Voici [le déroulé et un exemple de cartographie](/audit-ia-pme).",
      clients: ['Clients livrés', 'Amploi, Balzeo, Createca, Les Carnets de Montpellier'],
      repli: `Le calendrier ne s'affiche pas ? [Ouvrez-le sur Cal.com](${AGENDA}).` },

    { id: 'message', fond: 'clair', 
      h2: 'Pour une question, un devis ou une formation, votre adresse e-mail suffit',
      // slug : ce que l'adresse demande (/contact?intent=formation, /contact?intent=devis) ; « defaut » sinon
      accueil: [
        { slug: 'defaut', p: "Aucun créneau ne vous va ? Donnez vos disponibilités, Simon vous propose une heure." },
        { slug: 'formation', titre: 'Formation : programme et devis', p: "Donnez l'outil, le nombre de personnes et une tâche qu'elles font chaque semaine, si vous les avez en tête. Viennent ensuite un appel de 45 minutes, sans frais, puis le programme et le devis." },
        { slug: 'devis', titre: 'Un devis', p: "Un site a déjà son prix, publié. Le reste se chiffre après l'audit, ou à partir de votre cahier des charges s'il est écrit." },
      ],
      champs: [
        { libelle: 'E-mail professionnel', erreur: "Cette adresse e-mail n'est pas valide. Exemple : prenom@entreprise.fr" },
        { libelle: 'Entreprise (facultatif)' },
        { libelle: 'Votre message (facultatif)', aide: "Trois phrases aident : la tâche ou le problème, les outils concernés, ce que vous attendez. Sans message, Simon vous écrit pour vous demander de quoi il s'agit." },
      ],
      envoi: 'Envoyer la demande',
      sous: "Nous ne demandons pas votre numéro : la réponse arrive par e-mail.",
      donnees: 'Ce que nous faisons de votre adresse : [politique de confidentialité](/politique-confidentialite).',
      client: { h3: 'Déjà client', p: "Citez le site ou l'automatisation concernée. Simon vous répond sous 24 heures ouvrées. Si votre formule de maintenance fixe un délai, il s'applique aussi." },
      direct: { h3: 'Sans formulaire', lignes: [['E-mail', SITE.email], ['Téléphone', SITE.tel], ['LinkedIn', `[Waimia sur LinkedIn](${SITE.linkedin})`], ['Adresse', `${SITE.streetAddress}, ${SITE.postalCode} ${SITE.city}`]], note: "VirtuoseWeb est notre ancien nom, l'adresse e-mail est restée." },
      etats: { encours: 'Envoi en cours...', envoyee: 'Demande envoyée. Redirection...', echec: `La demande n'a pas été envoyée. Réessayez, ou écrivez à ${SITE.email}.` } },

    { id: 'apres', fond: 'papier', 
      h2: "À l'envoi, une confirmation. Sous 24 heures ouvrées, la réponse de Simon",
      etapes: [
        { quand: "À l'envoi", p: "Un e-mail confirme l'arrivée et recopie votre message, si vous en avez laissé un. Rien reçu ? Regardez dans les indésirables." },
        { quand: 'Sous 24 heures ouvrées', p: "Simon vous répond lui-même. Les week-ends et les jours fériés ne comptent pas." },
        { quand: 'Ensuite', p: "Un créneau, un devis, ou un non expliqué noir sur blanc." },
      ] },

    { id: 'simon', fond: 'bleu, nuit', 
      h2: 'Celui qui vous répond construit aussi les projets',
      p: "Lisez [le parcours de Simon Beros](/equipe/simon-beros), puis vérifiez son travail chez deux clients.",
      cas: [
        { nom: 'Amploi, RH et santé au travail', p: "Un site relié à HubSpot en six semaines. Les demandes s'y rangent sans ressaisie.", lien: ['Le cas client Amploi', '/cas-clients/amploi'] },
        { nom: 'Balzeo, e-commerce', p: 'Une boutique refaite en huit semaines, et une maintenance passée de 500 à 80 € par mois.', lien: ['Le cas client Balzeo', '/cas-clients/balzeo'] },
      ],
      label: ['Activateur France Num', 'https://www.francenum.gouv.fr/activateurs/beros-simon'] },

    { id: 'questions', fond: 'papier', 
      h2: 'Vous pouvez connaître nos prix sans nous appeler',
      questions: [
        { q: "Combien coûte un projet avec vous ?", r: [`Un premier système commence à ${euros(PILOT_FLOOR_EUR)} HT, sur devis. Si le périmètre est flou, un cadrage de ${SCOPING_SPRINT_HOURS} heures, à ${euros(SCOPING_SPRINT_EUR)} HT, le précède. Un site a un prix fixe. Tout est écrit dans [nos tarifs](/tarifs).`] },
        { q: "Pourquoi l'audit est-il gratuit ?", r: ["Parce qu'il répond à une question qui vient avant l'argent : un chantier a-t-il du sens chez vous ? Si la réponse est non, vous gardez la cartographie et nous en restons là."] },
        { q: 'Pouvez-vous venir chez nous ?', r: ["Oui, quand le devis le prévoit. L'audit se tient en visio, et nous travaillons à distance [partout en France](/implantations)."] },
        { q: 'Que devient ce que je vous envoie ?', r: ["Votre demande arrive avec la page d'où vous venez, que Cal.com reçoit aussi. Vos coordonnées sont gardées trois ans, et ne sont vendues à personne."] },
        { q: 'Avec qui est-ce que je signe ?', r: ["Avec Simon Beros, entrepreneur individuel. Waimia est sa marque. Lisez [les conditions générales de vente](/cgv) avant de signer, et [les mentions légales](/mentions-legales) si vous voulez vérifier."] },
      ],
      boutons: [["Réserver l'audit gratuit", '#rdv']],
      mention: `${DUREE} en visio. Vous gardez la cartographie écrite, quoi que vous décidiez.` },
  ],
};
