// Email · WelcomeNewsletter · POST /api/newsletter
// Bienvenue à la lettre de Waimia. Même promesse et même lecture que
// /bienvenue/newsletter. Cet e-mail part de Resend : il n'a pas le lien de désinscription des lettres,
// qui partent de MailerLite. Il dit donc comment sortir dès maintenant.
import { wrapEmail, fr, suivi, salut, p, lien, bouton, question, signature } from "./_layout";
import { LETTRE_RYTHME } from "../../data/conversion";
import { SITE } from "../../site.config";

interface Props {
  firstName?: string;
}

const ESSAI = `${SITE.url}/blog/seo-geo-etre-cite-par-les-ia-generatives`;

/** Objet, 50 signes au plus : mêmes mots que la page. */
export const welcomeSubject = (): string => "Inscription confirmée, et un essai à lire";

export default function WelcomeNewsletter({ firstName }: Props): string {
  const content =
    salut(firstName) +
    p(fr(`Votre inscription est confirmée : une note longue, ${LETTRE_RYTHME.fr}, jamais de promotion. J'y mets ce que j'aurais voulu lire avant de commencer un chantier.`)) +
    p(fr("En attendant la première, faites ce test : posez à ChatGPT la question que vos clients vous posent le plus, et regardez quelles entreprises il cite.")) +
    p(fr("Chercher à y figurer s'appelle le GEO, et cela ne se garantit pas. Cet essai dit ce que Google documente, ce qui reste sans preuve, et quoi mesurer avant de payer quelqu'un.")) +
    bouton(suivi(ESSAI, "lettre", "bienvenue", "bouton"), fr("Lire l'essai sur le GEO")) +
    question("Quel sujet aimeriez-vous lire dans la prochaine ?") +
    signature();
  return wrapEmail(content, `Une note longue, ${LETTRE_RYTHME.fr}. En attendant, un test à faire vous-même.`, undefined, {
    bande: "lettre",
    famille: "lettre",
    campagne: "bienvenue",
    pourquoi: `${fr("Vous recevez cet e-mail parce que vous avez demandé la lettre de Waimia. Chaque lettre porte un lien de désinscription, un clic suffit. Pour en sortir dès maintenant, écrivez « désinscription » à")} ${lien(`mailto:${SITE.email}?subject=D%C3%A9sinscription`, SITE.email)}.`,
  });
}
