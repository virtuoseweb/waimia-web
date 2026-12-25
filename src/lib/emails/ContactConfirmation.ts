// Email · ContactConfirmation · POST /api/contact
// La demande est arrivée : ce que Simon en fait, et quand. Le message est facultatif sur le formulaire : sans lui
// ni choix fait sur une page de campagne, l'e-mail demande en une ligne de quoi il s'agit, comme l'annonce /bienvenue/contact.
// Rien n'y suppose un projet : une demande de formation ou un client passent par le même formulaire.
import { wrapEmail, fr, suivi, salut, p, carte, citation, bouton, question, signature, eyebrowStyle, pStyle } from "./_layout";
import { AUDIT_BOOKING_HREF, AUDIT_BOOKING_LABEL, AUDIT_DUREE, REPONSE_DELAI } from "../../data/conversion";
import { SITE } from "../../site.config";

interface Props {
  firstName?: string;
  /** Message envoyé, rappelé à la personne ; absent d'un formulaire à deux champs. */
  brief?: string;
  /** Ce que la personne a choisi sur une page de campagne. */
  tache?: string;
}

/** Objet, 50 signes au plus : même premier mot que la page de remerciement. */
export const contactSubject = (): string => `Demande reçue, je vous réponds sous ${REPONSE_DELAI.fr.replace("heures", "h")}`;

const rappel = (titre: string, texte: string): string =>
  `<p class="w-t2" style="${eyebrowStyle}">${titre}</p><p class="w-t" style="${pStyle}margin:0;word-break:break-word;">${citation(texte)}</p>`;

export default function ContactConfirmation({ firstName, brief, tache }: Props): string {
  const [message, choix] = [(brief ?? "").trim(), (tache ?? "").trim()];
  const sujet = Boolean(message || choix);
  const content =
    salut(firstName) +
    p(fr(`Votre demande est arrivée. C'est moi qui la lis, et je vous réponds sous ${REPONSE_DELAI.fr}.`)) +
    (choix ? carte(rappel("Votre point de départ", choix)) : "") +
    (message ? carte(rappel("Votre message", message)) : "") +
    p(fr(`Pour un projet ou une formation, vous pouvez déjà choisir l'heure de l'audit gratuit : ${AUDIT_DUREE.fr} en visio avec moi, puis une cartographie écrite. Vous gagnez un aller-retour.`)) +
    bouton(suivi(`${SITE.url}${AUDIT_BOOKING_HREF}`, "contact", "contact", "bouton"), fr(AUDIT_BOOKING_LABEL.fr)) +
    question(sujet ? "Avez-vous une date à tenir ?" : "En une ligne, de quoi s'agit-il ?") +
    signature();
  return wrapEmail(
    content,
    fr(sujet ? "C'est moi qui la lis. Une question, d'ici là, pour préparer ma réponse." : "Il me manque une ligne de votre part : de quoi s'agit-il ?"),
    undefined,
    { bande: "contact", famille: "contact", campagne: "contact", pourquoi: "Vous recevez cet e-mail parce que vous avez envoyé une demande sur waimia.com. Aucune relance commerciale ne suit." },
  );
}
