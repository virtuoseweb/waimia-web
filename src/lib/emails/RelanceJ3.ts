// Email · RelanceJ3 · planifié par Resend 3 jours après la livraison d'une ressource.
// Texte nu de Simon : ni bande, ni bouton, une seule question, réponse par retour d'e-mail. C'est, mot pour
// mot, la question annoncée sur /bienvenue/livre-blanc. Un envoi par téléchargement : le pied le dit (la
// lettre de Waimia n'est envoyée que si la case a été cochée). « Trois jours » est RELANCE_DELAY_MS (../relance.ts),
// vérifié par scripts/tests/lead-magnet-delivery.test.mjs.
import { wrapEmail, escapeHtml, fr, en, p, petit, lien, quiTient, APERCU_MAX, OBJET_MAX, type Lang } from "./_layout";
import { SITE } from "../../site.config";

interface Props {
  title: string;
  lang?: Lang;
}

/** Objet, 50 signes au plus : le titre s'il tient en entier. Sinon c'est l'aperçu qui le rappelle. */
export function relanceSubject(title: string, lang: Lang = "fr"): string {
  return lang === "en"
    ? quiTient(OBJET_MAX, `A question about “${title}”`, "A question about the document you asked for")
    : quiTient(OBJET_MAX, `Une question sur « ${title} »`, "Une question sur le document que vous avez demandé");
}

export default function RelanceJ3({ title, lang = "fr" }: Props): string {
  const t = escapeHtml(fr(title));
  const apercu =
    lang === "en"
      ? quiTient(APERCU_MAX, `“${title}”: one line is enough, I read every answer.`, "One line is enough, I read every answer.")
      : quiTient(APERCU_MAX, fr(`« ${title} » : une ligne suffit, je lis chaque réponse.`), "Une ligne suffit, je lis chaque réponse.");
  const mail = lien(`mailto:${SITE.email}?subject=${lang === "en" ? "Unsubscribe" : "D%C3%A9sinscription"}`, SITE.email);
  const politique = lien(`${SITE.url}/politique-confidentialite`, lang === "en" ? "Privacy policy" : "Politique de confidentialité", "white-space:nowrap;");
  const texteFr =
    p("Bonjour,") +
    p(`${fr("Il y a trois jours, vous avez demandé")} «\u00a0${t}\u00a0» sur waimia.com. Je suis Simon Beros, ingénieur en systèmes IA, et j’ai fondé Waimia.`) +
    p(fr("Que cherchiez-vous à régler avec ce document ?")) +
    p(fr("Répondez à cet e-mail, une ligne suffit. Je lis chaque réponse. Si vous m'avez déjà écrit, laissez ce message de côté.")) +
    p("Simon", "margin:0 0 30px;") +
    petit(`${fr("Vous recevez ce message parce que vous avez demandé cette ressource. Je ne vous écris qu'une fois à son sujet ; la lettre de Waimia part seulement si vous avez coché sa case. Pour ne rien recevoir d'autre, écrivez « désinscription » à")} ${mail}. ${politique}.`, "margin:0;");
  const texteEn =
    p("Hello,") +
    p(`Three days ago, you asked for “${t}” on waimia.com. I am Simon Beros, an AI systems engineer, and I founded Waimia.`) +
    p("What were you trying to solve with this document?") +
    p("Reply to this email, one line is enough. I read every answer. If you have already written to me, leave this message aside.") +
    p("Simon", "margin:0 0 30px;") +
    petit(`${en("You receive this message because you asked for this resource. I write to you only once about it; the Waimia newsletter is only sent if you ticked its box. To receive nothing else, write “unsubscribe” to")} ${mail}. ${politique}.`, "margin:0;");
  return wrapEmail(lang === "en" ? texteEn : texteFr, apercu, undefined, { lang, famille: "relance", nu: true });
}

/** En-têtes de désinscription (adresse mailto existante). */
export function relanceHeaders(): Record<string, string> {
  return { "List-Unsubscribe": `<mailto:${SITE.email}?subject=unsubscribe>` };
}
