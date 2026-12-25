// Email · DevisRecap · récapitulatif d'une demande de devis : ce que Simon a noté, à corriger par retour d'e-mail.
// Aucune route ne l'envoie aujourd'hui : /api/devis répond 410, une demande de devis passe par /contact.
import { wrapEmail, escapeHtml, fr, suivi, salut, p, carte, lignes, citation, bouton, question, signature, eyebrowStyle, h1Style, pStyle, quiTient, OBJET_MAX } from "./_layout";
import { AUDIT_BOOKING_HREF, AUDIT_BOOKING_LABEL, AUDIT_DUREE, REPONSE_DELAI } from "../../data/conversion";
import { SITE } from "../../site.config";

interface Props {
  firstName?: string;
  reference: string;
  offerSlug: string;
  offerLabel: string;
  budget: "starter" | "standard" | "custom";
  brief: string;
}

// Les tranches du configurateur, telles que la personne les a choisies.
const budgetLabel: Record<Props["budget"], string> = {
  starter: "10 000 € au plus",
  standard: "De 10 000 à 25 000 €",
  custom: "À définir ensemble",
};

/** Objet, 50 signes au plus. */
export const devisSubject = (reference: string): string => quiTient(OBJET_MAX, `Votre demande de devis ${reference}, à vérifier`, `Votre demande de devis ${reference}`, "Votre demande de devis, à vérifier");

export default function DevisRecap({ firstName, reference, offerLabel, budget, brief }: Props): string {
  const message = (brief ?? "").trim();
  const content =
    salut(firstName) +
    p(fr(`Votre demande de devis est arrivée. Voici ce que j'ai noté, et je reviens vers vous sous ${REPONSE_DELAI.fr}.`)) +
    carte(
      `<p class="w-t" style="${h1Style}font-size:21px;margin:0 0 8px;">${escapeHtml(offerLabel)}</p>` +
        lignes([
          { label: "Référence", value: reference },
          { label: "Budget visé", value: fr(budgetLabel[budget] ?? budget) },
        ], 38) +
        (message ? `<p class="w-t2" style="${eyebrowStyle}margin:14px 0 4px;">Votre message</p><p class="w-t" style="${pStyle}margin:0;word-break:break-word;">${citation(message)}</p>` : ""),
    ) +
    p(fr(`Le prix ferme se fixe après l'audit, qui est gratuit : ${AUDIT_DUREE.fr} en visio avec moi, puis une cartographie écrite. Elle dit ce qui vaut la peine d'être chiffré, et ce qui peut attendre.`)) +
    bouton(suivi(`${SITE.url}${AUDIT_BOOKING_HREF}`, "contact", "devis", "bouton"), fr(AUDIT_BOOKING_LABEL.fr)) +
    question("Une ligne de ce récapitulatif est-elle à corriger ?") +
    signature();
  return wrapEmail(content, quiTient(90, `${offerLabel} : ce que j’ai noté, et ce qui fixe le prix.`, "Ce que j’ai noté de votre demande, et ce qui fixe le prix."), undefined, {
    bande: "contact",
    famille: "contact",
    campagne: "devis",
    pourquoi: "Vous recevez cet e-mail parce que vous avez demandé un devis sur waimia.com. Aucune relance commerciale ne suit.",
  });
}
