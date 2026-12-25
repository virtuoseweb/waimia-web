// exemple-cartographie-audit.mjs : la cartographie d'exemple, feuilletée sur /audit-ia-pme. Entreprise inventée, prix de src/data/pricing.ts.
import { duSite, euros } from '../../donnees/code.mjs';
const { AUDIT_DURATION_MIN: MIN, PILOT_FLOOR_EUR, SCOPING_SPRINT_EUR } = await duSite();

export default {
  slug: 'exemple-cartographie-audit', silo: 'conseil', modele: 'cartographie',
  titre: "Exemple de cartographie d'audit",
  promesse: "Ce que vous recevez sous trois jours ouvrés après l'audit gratuit : vos tâches, leur durée, et par laquelle commencer.",
  exemple: 'Exemple, entreprise inventée',
  appels: { couverture: 'La vôtre ?', suite: `${MIN} minutes en visio avec Simon.` },

  entendu: {
    titre: 'Ce que Simon a entendu',
    texte: `Un négoce de 25 personnes, ${MIN} minutes en visio.`,
    voix: [
      { ligne: 'co', dit: "Je retape trente commandes par jour dans l'ERP. Les devis sans réponse ? On relance quand on y pense." },
      { ligne: 'cp', dit: "Cent vingt factures par mois. Je compare chacune à son bon de commande." },
      { ligne: 'di', dit: "Le reporting des ventes me prend une heure et demie par semaine. Les tarifs, je les négocie moi-même." },
      { ligne: 'sc', dit: "« Vous l'avez en stock ? » On me le demande quinze fois par jour, et l'ERP n'est pas toujours à jour." },
    ],
    pese: "Le plus lourd : la ressaisie des commandes, dix heures par semaine.",
    note: "ERP : le logiciel qui réunit ventes, stocks et compta.",
  },

  carte: {
    titre: 'Six tâches, 24 h 30 par semaine',
    texte: 'Chaque ligne est un service, chaque arrêt une tâche qui revient.',
    legende: [['o', "S'automatise"], ['p', "S'automatise en partie"], ['n', 'Reste à un humain'], [1, 'Chantier proposé']],
  },

  index: {
    titre: 'Qui fait quoi, dans quel outil',
    tetes: ['La tâche, la personne, ses outils', 'Par semaine, automatisable'],
    total: ['Au total', '24 h 30'],
    taches: [
      { ligne: 'co', nom: 'Ressaisie des commandes', court: 'Commandes', qui: "L'assistante des ventes", outils: 'E-mail, ERP', h: '10 h', v: 'o', dit: 'Oui', chantier: 1 },
      { ligne: 'co', nom: 'Relance des devis', court: 'Devis', qui: 'Les commerciaux', outils: 'CRM', h: '4 h', v: 'o', dit: 'Oui', chantier: 2 },
      { ligne: 'cp', nom: 'Rapprochement des factures', court: 'Factures', qui: 'La comptable', outils: 'E-mail, ERP', h: '3 h 45', v: 'p', dit: 'En partie' },
      { ligne: 'di', nom: 'Reporting des ventes', court: 'Reporting', qui: 'La direction', outils: 'ERP, Tableur', h: '1 h 30', v: 'o', dit: 'Oui' },
      { ligne: 'sc', nom: 'Questions sur le stock', court: 'Stock', qui: 'Le service client', outils: 'Téléphone, ERP', h: '3 h 45', v: 'p', dit: 'En partie' },
      { ligne: 'di', nom: 'Négociation des tarifs', court: 'Tarifs', qui: 'La direction', outils: 'Téléphone', h: '1 h 30', v: 'n', dit: 'Non' },
    ],
    note: "Durées déclarées pendant l'appel, arrondies au quart d'heure. CRM : le logiciel de suivi client.",
  },

  chantiers: {
    titre: 'Par où commencer',
    liste: [
      { nom: 'La ressaisie des commandes', temps: "Aujourd'hui, 10 h par semaine", texte: "Une automatisation lit les bons reçus par e-mail, prépare la commande dans l'ERP et la présente pour validation. À vérifier : l'ERP accepte un import.", prix: `Dès ${euros(PILOT_FLOOR_EUR)} HT, sur devis` },
      { nom: 'La relance des devis', temps: "Aujourd'hui, 4 h par semaine", texte: 'Un agent IA repère les devis sans réponse et rédige la relance. Le commercial relit et envoie.', prix: `Dès ${euros(PILOT_FLOOR_EUR)} HT, sur devis` },
    ],
    cadrage: `Un périmètre encore flou ? Le cadrage est facultatif : dix heures, ${euros(SCOPING_SPRINT_EUR)} HT, déduits du projet.`,
    lien: ['Ce qui fait varier un devis', '/tarifs'],
  },
  reste: {
    titre: 'À ne pas automatiser',
    lignes: [
      ['Les tarifs', "du jugement et une relation."],
      ['Les écarts de factures', 'la comptable les tranche.'],
      ['Le stock', "tant qu'il est faux dans l'ERP, on répondrait faux plus vite."],
    ],
  },

  fin: {
    titre: ['Ce négoce est inventé.', 'Votre semaine, non.'],
    texte: [`Racontez-la à Simon, ${MIN} minutes en visio.`, 'Votre cartographie arrive par e-mail sous trois jours ouvrés.', "C'est gratuit."],
    direct: 'Appel direct avec Simon, sans commercial.',
    issues: { titre: 'Ensuite, vous choisissez', lignes: [
      ['Ne rien changer', 'le volume est trop faible.'],
      ['Continuer sans nous', 'le document sert à votre équipe ou à un concurrent. Aucune relance.'],
      ['Nous confier le chantier', 'un devis écrit fixe le périmètre, le prix et le délai.'],
    ] },
  },
};
