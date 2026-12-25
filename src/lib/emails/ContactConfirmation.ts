// Email · ContactConfirmation · POST /api/contact
// Confirmation envoi form contact côté client.
import {
  wrapEmail,
  escapeHtml,
  h1Style,
  pStyle,
  mutedStyle,
  accentLinkStyle,
  cardSoftStyle,
  eyebrowStyle,
} from "./_layout";
import { SITE } from "../../site.config";

interface Props {
  firstName?: string;
  /** Message envoyé, rappelé à la personne ; absent d'un formulaire à deux champs. */
  brief?: string;
  /** Ce que la personne a choisi sur une page de campagne. */
  tache?: string;
}

export default function ContactConfirmation({
  firstName,
  brief,
  tache,
}: Props): string {
  const rappel = (titre: string, texte: string) =>
    `<div style="${cardSoftStyle}">` +
    `<p style="${eyebrowStyle}">${titre}</p>` +
    `<p style="${pStyle}margin:0;font-style:italic;">« ${escapeHtml(texte)} »</p>` +
    `</div>`;

  const content =
    `<h1 style="${h1Style}">${firstName ? `Reçu, ${escapeHtml(firstName)}.` : "C'est reçu."}</h1>` +
    `<p style="${pStyle}">Votre ${brief ? "message est bien arrivé" : "demande est bien arrivée"}. Simon Beros vous répond personnellement sous 24 heures ouvrées.</p>` +
    (tache ? rappel("Votre point de départ", tache) : "") +
    (brief ? rappel("Votre message", brief) : "") +
    `<p style="${pStyle}">Pour gagner du temps, vous pouvez choisir directement un créneau pour l'audit IA gratuit de 45 minutes :</p>` +
    `<p style="${mutedStyle}">· <a href="${SITE.url}/contact?offer=audit-ia-pme&intent=audit" style="${accentLinkStyle}">Choisir un créneau</a><br />· <a href="${SITE.url}/audit-ia-pme" style="${accentLinkStyle}">Ce que couvre l'audit</a></p>` +
    `<p style="${mutedStyle}">Si urgent : <a href="mailto:${SITE.email}" style="${accentLinkStyle}">${SITE.email}</a></p>`;

  return wrapEmail(
    content,
    `${brief ? "Votre message est arrivé" : "Votre demande est arrivée"} · réponse en 24h ouvrées`,
  );
}
