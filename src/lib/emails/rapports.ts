// Texte de l'e-mail qui porte un rapport calculé (diagnostic de maturité, calculateur de temps récupérable) : objet,
// aperçu, une phrase qui sert avant même d'ouvrir le PDF, ce que l'échange donnera, une question. Tout dépend du
// résultat recalculé par le serveur. Le PDF, lui, dit la même chose en détail : ../pdf/diagnostic.ts et ../pdf/roi.ts.
import type { DiagnosticResult, LeadToolResult } from "../lead-tools";
import { AUDIT_RDV_URL, CONTACT_MESSAGE_URL } from "../lead-tools/links";
import { AUDIT_BOOKING_LABEL, AUDIT_DUREE, REPONSE_DELAI } from "../../data/conversion";
import { CONTACT_NEXT } from "../../data/diagnostic-maturite-ia";
import { quiTient, OBJET_MAX } from "./_layout";
import type { ResourceEmail } from "./LeadMagnetDelivery";

export interface TexteRapport extends ResourceEmail {
  suite: string;
  /** Le bouton : l'audit, ou le formulaire au niveau qui s'en passe. */
  bouton: { texte: string; url: string };
}

const nombre = (v: number): string => new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(v).replace(/\u202F/g, "\u00a0");
const euros = (v: number): string =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(Math.round(v)).replace(/\u202F/g, "\u00a0");
const heures = (v: number): string => `${nombre(v)}\u00a0heure${Math.round(v) < 2 ? "" : "s"}`;

const AUDIT = { texte: AUDIT_BOOKING_LABEL.fr, url: AUDIT_RDV_URL };
const EN_PARLER = `Pour en parler : ${AUDIT_DUREE.fr} en visio, gratuites. Vous saurez ensuite par écrit`;

/** Par niveau : la phrase courte (l'aperçu, puis la première phrase), ce que l'audit dira, la question. */
const NIVEAU: Record<number, { court: string; suite?: string; question: string }> = {
  1: { court: "Rien à lancer pour l'instant. Écrivez d'abord vos tâches et rangez vos données.", suite: "quoi préparer en premier", question: "Quelle tâche revient le plus souvent dans votre semaine ?" },
  2: { court: "Gardez un seul cas : une tâche répétitive, mesurée avant et après.", suite: "quelle tâche automatiser d'abord", question: "Quelle tâche voudriez-vous ne plus faire à la main ?" },
  3: { court: "Listez toutes vos tâches, puis regardez les deux plus lourdes.", suite: "quel chantier vient en premier", question: "Quel usage vous fait gagner le plus de temps aujourd'hui ?" },
  4: { court: "Vérifiez ce qui tourne déjà avant d'ajouter un usage.", suite: "quel usage reprendre en premier", question: "Lequel de vos usages vous inquiète le plus ?" },
  5: { court: "Rien à faire pour l'instant, et pas besoin d'audit.", question: "Quel sujet bloque en ce moment ?" },
};
/** Un geste par sujet, pour le point à traiter en premier. */
const GESTE: Record<DiagnosticResult["dims"][number]["key"], string> = {
  donnees: "Choisissez l'outil qui fait foi pour vos clients et vos commandes.",
  process: "Écrivez vos tâches récurrentes, avec leur durée et qui les fait.",
  competences: "Donnez un outil d'entreprise à l'équipe et nommez un référent.",
  gouvernance: "Écrivez sur une page ce qui ne passe jamais par une IA.",
  direction: "Choisissez un seul usage et donnez-lui un responsable.",
};

function diagnostic({ level, levels, weak }: DiagnosticResult): TexteRapport {
  const m = NIVEAU[level.level];
  // Au niveau 1, rien n'est à lancer : « choisissez un usage » le contredirait.
  const geste = weak && (weak.key === "direction" && level.level === 1 ? "Nommez une personne responsable." : GESTE[weak.key]);
  return {
    objet: `Votre maturité IA : niveau ${level.level} sur ${levels.length}`,
    apercu: m.court,
    utile: `${m.court} ${weak ? `Le point à traiter en premier : ${weak.name}. ${geste}` : "Aucune de vos notes ne bloque."}`,
    suite: level.noAudit ? `Si un sujet précis bloque, écrivez-moi. Je réponds sous ${REPONSE_DELAI.fr}.` : `${EN_PARLER} ${m.suite}.`,
    question: m.question,
    bouton: level.noAudit ? { texte: CONTACT_NEXT.button, url: CONTACT_MESSAGE_URL } : AUDIT,
  };
}

/** Quatre cas, testés dans cet ordre : une valeur à zéro, pas de retour en douze mois, frais mensuels oubliés, budget. */
function estimation({ values: v, inputs }: Exclude<LeadToolResult, DiagnosticResult>): TexteRapport {
  const cout = inputs.coutMensuel;
  const commun = { suite: `${EN_PARLER} quelle tâche vaut un chantier, ou qu'aucune ne le vaut.`, bouton: AUDIT };
  if (v.valeurAn <= 0)
    return {
      objet: "Votre estimation : il manque un chiffre",
      apercu: "Une de vos valeurs est à zéro. Corrigez-la et refaites le calcul.",
      utile: "Une des valeurs que vous avez saisies est à zéro : les heures par semaine, la part automatisable ou le coût d'une heure. Une estimation à la louche suffit pour refaire le calcul.",
      question: "Combien d'heures par semaine cette tâche prend-elle, à peu près ?",
      ...commun,
    };
  if (cout > 0 && v.plafond <= 0)
    return {
      objet: "Votre estimation : rien à lancer pour l'instant",
      apercu: "Le projet ne se rembourse pas en douze mois. Une autre tâche, peut-être.",
      utile: `Avec vos chiffres, faire tourner ce projet coûterait ${euros(cout * 12)} par an, pour ${euros(v.valeurAn)} de temps récupéré. Ne demandez pas de devis là-dessus. Cherchez d'abord une tâche qui revient plus souvent.`,
      question: "Quelle tâche votre équipe refait-elle tous les jours ?",
      ...commun,
    };
  return {
    objet: quiTient(OBJET_MAX, `Votre estimation : ${heures(v.heuresAn)} par an`, "Votre estimation de temps récupérable"),
    apercu: `Budget à ne pas dépasser : ${euros(v.plafond)}, pour un retour en douze mois.`,
    utile: `Avant de demander un devis, vérifiez la part automatisable sur une semaine réelle : c'est le chiffre le plus fragile.${cout === 0 ? " Le budget maximal baissera quand vous aurez ajouté les frais mensuels." : ""}`,
    question: "Quelle tâche aviez-vous en tête en remplissant le calculateur ?",
    ...commun,
  };
}

export const texteRapport = (res: LeadToolResult): TexteRapport => (res.tool === "diagnostic-maturite-ia" ? diagnostic(res) : estimation(res));
