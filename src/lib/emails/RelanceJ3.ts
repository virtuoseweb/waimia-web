// Email · RelanceJ3 · planifié par Resend 3 jours après la livraison d'une ressource.
// Texte personnel de Simon, une seule question, réponse par retour d'e-mail. Un seul envoi par
// téléchargement : le pied le dit (la lettre mensuelle n'est envoyée que si la case a été cochée).
import { wrapEmail, escapeHtml, pStyle, mutedStyle, accentLinkStyle } from "./_layout";
import { SITE } from "../../site.config";

interface Props {
  title: string;
  lang?: "fr" | "en";
}

export function relanceSubject(title: string, lang: "fr" | "en" = "fr"): string {
  return lang === "en" ? `A question about "${title}"` : `Une question sur « ${title} »`;
}

export default function RelanceJ3({ title, lang = "fr" }: Props): string {
  const t = escapeHtml(title);
  const mail = `<a href="mailto:${SITE.email}?subject=${lang === "en" ? "Unsubscribe" : "Désinscription"}" style="${accentLinkStyle}">${SITE.email}</a>`;
  const politique = `<a href="${SITE.url}/politique-confidentialite" style="${accentLinkStyle}">${lang === "en" ? "Privacy policy" : "Politique de confidentialité"}</a>`;
  const fr =
    `<p style="${pStyle}">Bonjour,</p>` +
    `<p style="${pStyle}">Il y a trois jours, vous avez téléchargé « ${t} » sur waimia.com. Je suis Simon, je dirige Waimia.</p>` +
    `<p style="${pStyle}">Une seule question : qu'est-ce que vous cherchiez à régler en le téléchargeant ?</p>` +
    `<p style="${pStyle}">Répondez simplement à cet e-mail. Je lis chaque réponse.</p>` +
    `<p style="${pStyle}margin:0 0 2px;">Simon</p>` +
    `<p style="${mutedStyle}margin-top:24px;">Vous recevez ce message parce que vous avez téléchargé cette ressource. Je ne vous écris qu'une fois pour ce téléchargement ; la lettre mensuelle n'est envoyée que si vous avez coché la case. Pour ne rien recevoir d'autre, écrivez « désinscription » à ${mail}. ${politique}.</p>`;
  const en =
    `<p style="${pStyle}">Hello,</p>` +
    `<p style="${pStyle}">Three days ago you downloaded "${t}" on waimia.com. I am Simon, I run Waimia.</p>` +
    `<p style="${pStyle}">One question: what were you trying to solve when you downloaded it?</p>` +
    `<p style="${pStyle}">Just reply to this email. I read every answer.</p>` +
    `<p style="${pStyle}margin:0 0 2px;">Simon</p>` +
    `<p style="${mutedStyle}margin-top:24px;">You receive this message because you downloaded this resource. I write to you only once for this download; the monthly newsletter is only sent if you ticked the box. To receive nothing else, write "unsubscribe" to ${mail}. ${politique}.</p>`;
  return wrapEmail(lang === "en" ? en : fr, lang === "en" ? "One question, reply to this email." : "Une seule question, répondez à cet e-mail.");
}

/** En-têtes de désinscription (adresse mailto existante). */
export function relanceHeaders(): Record<string, string> {
  return { "List-Unsubscribe": `<mailto:${SITE.email}?subject=unsubscribe>` };
}
