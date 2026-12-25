// FICHIER GÉNÉRÉ par scripts/gen-lead-pdf.mjs : ne pas éditer à la main.
// Textes : private/lead-magnets-src/<slug>/texte.mjs. Pages : les PDF de private/telechargements/.
import type { ResourceEmail } from '../lib/emails/LeadMagnetDelivery';

/** Nombre de pages de chaque PDF livré. */
export const PAGES_PDF = {
  "charte-ia-entreprise": 15,
  "checklist-90-jours-claude": 11,
  "checklist-systeme-commercial-automatise": 11,
  "grille-audit-site-internet": 15,
  "grille-audit-visibilite-ia-geo": 11,
  "grille-cadrage-agent-ia": 13,
  "guide-achat-claude-pme": 15,
  "kit-conformite-claude-entreprise": 19,
  "modele-cahier-des-charges-application-metier": 10,
  "modele-tableau-de-bord-pme": 11,
  "pack-skills-claude-pme": 14,
  "plan-montee-en-competence-ia-equipe": 11
} as const;

export interface Envoi {
  /** Titre et promesse de la couverture. */
  titre: string;
  promesse: string;
  /** Temps demandé, si le document en annonce un. */
  duree?: string;
  /** Par où le prendre, en une phrase. */
  depart: string;
  email: ResourceEmail;
}
/** Ce que l'e-mail de livraison dit du document joint. Ces textes n'existent qu'en français, comme les documents. */
export const ENVOIS: Readonly<Record<string, Envoi>> = {
  "charte-ia-entreprise": {
    "titre": "Charte IA : quelles règles, et qui la signe ?",
    "promesse": "Neuf articles prêts à reprendre. Vous saurez quoi compléter avant de les diffuser, et à qui les faire signer.",
    "depart": "Ouvrez-le à la page 3 : c'est la fiche à remplir.",
    "email": {
      "objet": "Charte IA : qui la signe chez vous ?",
      "apercu": "Le modèle à lire est joint. La version Word se complète et se signe.",
      "utile": "Commencez par l'article 3. Envoyez à l'équipe la liste des données qui ne passent jamais par un outil d'IA, sans attendre le reste.",
      "question": "Quels outils d'IA votre équipe utilise-t-elle déjà ?"
    }
  },
  "checklist-90-jours-claude": {
    "titre": "Claude en 90 jours : où en êtes-vous ?",
    "promesse": "Cochez ce qui est fait. La première case vide vous donne l'étape de cette semaine.",
    "depart": "Ouvrez-le à la page 3 : c'est la fiche à remplir.",
    "email": {
      "objet": "Claude en 90 jours : où en êtes-vous ?",
      "apercu": "Cochez ce qui est fait. La première case vide est votre étape de la semaine.",
      "utile": "Avant toute chose, notez le temps que la tâche vous prend aujourd'hui. Sans ce chiffre, personne ne saura dire dans 90 jours ce que Claude a changé.",
      "question": "Quelle tâche avez-vous choisie pour commencer ?"
    }
  },
  "checklist-systeme-commercial-automatise": {
    "titre": "Système commercial : par où commencer",
    "promesse": "Cinq tests sur vos vraies demandes. À la fin, vous savez quelle étape réparer en premier et qui s'en charge.",
    "duree": "Une séance de travail, avec les personnes concernées",
    "depart": "Ouvrez-le à la page 3 : c'est la fiche à remplir.",
    "email": {
      "objet": "Votre checklist : l'étape à réparer en premier",
      "apercu": "Cinq tests à faire sur vos vraies demandes, et une fiche à remplir.",
      "utile": "Un test à faire avant d'ouvrir le document : remplissez votre propre formulaire, puis appelez votre numéro comme le ferait un client. Si les deux demandes n'arrivent pas au même endroit, commencez par là.",
      "suite": "L'audit est gratuit : 45 minutes en visio avec moi, à partir de vos cinq tests. Vous recevez ensuite par écrit, sous trois jours ouvrés, un ou deux chantiers classés. Si rien ne vaut le coup, je vous le dis.",
      "question": "Par où arrivent la plupart de vos demandes aujourd'hui ?"
    }
  },
  "grille-audit-site-internet": {
    "titre": "Mon site : le corriger ou le refaire ?",
    "promesse": "Remplissez la fiche en 45 minutes. Vous saurez ce qui se corrige tout de suite et si la plateforme est à changer.",
    "duree": "45 minutes",
    "depart": "Ouvrez-le à la page 3 : c'est la fiche à remplir.",
    "email": {
      "objet": "Votre site : le corriger ou le refaire ?",
      "apercu": "La fiche se remplit en 45 minutes, votre site ouvert sur un téléphone.",
      "utile": "Un essai à faire tout de suite : envoyez-vous une demande par votre propre formulaire, puis regardez qui la reçoit et quand.",
      "question": "Qu'est-ce que vous n'arrivez pas à changer sur votre site aujourd'hui ?"
    }
  },
  "grille-audit-visibilite-ia-geo": {
    "titre": "Visibilité IA : êtes-vous cité ?",
    "promesse": "Vous saurez si ChatGPT, Claude, Perplexity et Google parlent de vous, et quoi corriger en premier sur votre site.",
    "duree": "Une séance de travail, avec les personnes concernées",
    "depart": "Ouvrez-le à la page 3 : c'est la fiche à remplir.",
    "email": {
      "objet": "Votre grille : les IA peuvent-elles vous citer ?",
      "apercu": "Quatre réglages à vérifier, une page à relire, dix questions à poser.",
      "utile": "Un contrôle à faire tout de suite : tapez l'adresse de votre site suivie de /robots.txt et cherchez OAI-SearchBot. S'il y est interdit, votre site n'est pas affiché dans les réponses de la recherche de ChatGPT.",
      "suite": "L'audit est gratuit : 45 minutes en visio avec moi, sur votre site et la façon dont vos demandes arrivent. Vous saurez ensuite par écrit, sous trois jours ouvrés, si votre visibilité est le premier chantier à payer. Si rien ne vaut le coup, je vous le dis.",
      "question": "Que tapent vos clients quand ils cherchent une entreprise comme la vôtre ?"
    }
  },
  "grille-cadrage-agent-ia": {
    "titre": "Grille de cadrage d’un premier agent IA",
    "promesse": "Une tâche à confier à l’IA ? Remplissez cette fiche. Vous saurez s’il faut un agent, une simple automatisation, ou attendre.",
    "duree": "Une séance de travail, avec la personne qui fait la tâche",
    "depart": "Ouvrez-le à la page 3 : c'est la fiche à remplir.",
    "email": {
      "objet": "Votre grille pour cadrer un premier agent IA",
      "apercu": "Deux pages à remplir, puis une règle : agent, automatisation, ou attendre.",
      "utile": "Avant même d’ouvrir la grille : écrivez la tâche en une phrase, un verbe et un livrable. S’il vous en faut trois, le cas est trop large pour un premier agent.",
      "suite": "L’audit est gratuit : 45 minutes en visio avec moi. Sous trois jours ouvrés, vous saurez par écrit s’il faut un agent, une automatisation, ou rien pour l’instant.",
      "question": "Quelle tâche aimeriez-vous confier en premier ?"
    }
  },
  "guide-achat-claude-pme": {
    "titre": "Quelle formule de Claude pour votre équipe ?",
    "promesse": "Comptez vos utilisateurs. Vous saurez quelle formule prendre, combien de sièges payer et ce que cela coûte par mois.",
    "depart": "Ouvrez-le à la page 3 : c'est la fiche à remplir.",
    "email": {
      "objet": "Claude : combien de sièges, et à quel prix ?",
      "apercu": "Le calcul pour 5, 15 et 40 personnes, et la fiche pour faire le vôtre.",
      "utile": "Avant tout calcul, regardez quels comptes votre équipe utilise déjà. En Europe, les conditions des comptes gratuits et Pro excluent l'usage professionnel. Team commence à deux personnes.",
      "question": "Combien de personnes se serviraient de Claude chaque semaine chez vous ?"
    }
  },
  "kit-conformite-claude-entreprise": {
    "titre": "Avant d'ouvrir Claude à votre équipe",
    "promesse": "Six réglages à faire, quatre écrits à garder. Vous saurez ce qui manque avant d'inviter la première personne.",
    "depart": "Ouvrez-le à la page 3 : c'est la fiche à remplir.",
    "email": {
      "objet": "Claude : les réglages à faire avant l'équipe",
      "apercu": "Six réglages, quatre écrits, et une page de règles à faire signer.",
      "utile": "Un réglage à vérifier dès aujourd'hui : dans Organization settings, menu Capabilities, le mode « Automatically approve » est permis par défaut. Coupez-le tant que vos règles ne sont pas écrites.",
      "question": "Qui administre Claude chez vous aujourd'hui ?"
    }
  },
  "modele-cahier-des-charges-application-metier": {
    "titre": "Cahier des charges : votre besoin est-il clair ?",
    "promesse": "Deux pages à remplir. À la fin, vous savez si votre besoin est assez clair pour un devis, et vous avez de quoi le demander.",
    "duree": "Une séance de travail, avec les personnes concernées",
    "depart": "Ouvrez-le à la page 3 : c'est la fiche à remplir.",
    "email": {
      "objet": "Votre cahier des charges en deux pages",
      "apercu": "Cinq choses à écrire avant de demander un devis, et une fiche pour les réunir.",
      "utile": "Avant de remplir la fiche, notez trois cas qui ont mal tourné avec votre outil actuel. Un prestataire comprendra plus vite ce que vous cherchez, et vous aurez déjà de quoi tester l'outil à la livraison.",
      "suite": "L'audit est gratuit : 45 minutes en visio avec moi, sur ce que votre outil actuel ne tient plus. Vous saurez ensuite par écrit, sous trois jours ouvrés, s'il faut le corriger, acheter un logiciel ou en faire développer un. Si rien ne vaut le coup, je vous le dis.",
      "question": "Avec quoi faites-vous ce travail aujourd'hui : un tableur, un logiciel ou du papier ?"
    }
  },
  "modele-tableau-de-bord-pme": {
    "titre": "Tableau de bord : quels chiffres suivre",
    "promesse": "À la fin, vous savez quels chiffres lire et quand, dans quel outil les prendre et qui les présente.",
    "duree": "Une séance de travail, avec les personnes concernées",
    "depart": "Ouvrez-le à la page 3 : c'est la fiche à remplir.",
    "email": {
      "objet": "Votre tableau de bord : trois chiffres par semaine",
      "apercu": "Sept chiffres, l'outil où les prendre et la personne qui les présente.",
      "utile": "Un tri à faire dès maintenant : devant chaque chiffre que vous suivez, demandez-vous ce que vous feriez s'il doublait demain. Si la réponse est « rien », retirez-le de votre écran.",
      "suite": "L'audit est gratuit : 45 minutes en visio avec moi, sur le chiffre qui vous coûte le plus de réunions. Vous saurez ensuite par écrit, sous trois jours ouvrés, quelles sources relier en premier. Si votre tableur suffit, je vous le dis.",
      "question": "Quel chiffre vous coûte le plus de réunions en ce moment ?"
    }
  },
  "pack-skills-claude-pme": {
    "titre": "Huit consignes pour Claude : laquelle installer d'abord ?",
    "promesse": "Comptez le temps que prend chaque tâche. Vous saurez laquelle confier à Claude, et comment l'installer.",
    "depart": "Ouvrez-le à la page 3 : c'est la fiche à remplir.",
    "email": {
      "objet": "Quelle tâche confier à Claude en premier ?",
      "apercu": "Huit consignes prêtes à adapter, et la fiche pour choisir la première.",
      "utile": "N'installez qu'une consigne cette semaine. Notez combien de fois chaque tâche revient par mois et sa durée, puis prenez le plus grand total.",
      "question": "Quelle tâche vous prend le plus de temps chaque mois ?"
    }
  },
  "plan-montee-en-competence-ia-equipe": {
    "titre": "Former à l'IA : qui d'abord, et à quoi",
    "promesse": "Vous saurez qui former en premier, sur quelle tâche, et comment voir à 30 et 90 jours si la formation a servi.",
    "duree": "Une séance de travail, avec les personnes concernées",
    "depart": "Ouvrez-le à la page 3 : c'est la fiche à remplir.",
    "email": {
      "objet": "Votre plan de formation IA : par qui commencer",
      "apercu": "Une fiche à remplir, et deux dates pour voir si la formation a servi.",
      "utile": "Un premier geste pour aujourd'hui : demandez à chacun la tâche qu'il refait chaque semaine et le temps qu'elle lui prend. La plus longue qui ne touche aucune donnée sensible fait un bon point de départ.",
      "suite": "L'audit est gratuit : 45 minutes en visio avec moi, sur votre liste de tâches. Vous saurez ensuite par écrit, sous trois jours ouvrés, si une formation est la bonne réponse et sur quel outil. Si rien ne vaut le coup, je vous le dis.",
      "question": "Qui, dans votre équipe, se sert déjà d'un assistant IA ?"
    }
  }
};
