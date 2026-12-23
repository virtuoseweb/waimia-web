// Email · WelcomeNewsletter · POST /api/newsletter
// Welcome email pour signup à la lettre de Waimia (une fois par mois au plus).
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
}

export default function WelcomeNewsletter({
  firstName = "bonjour",
}: Props): string {
  const fn = escapeHtml(firstName);

  const content =
    `<h1 style="${h1Style}">Bienvenue, ${fn}.</h1>` +
    `<p style="${pStyle}">Vous êtes inscrit·e à la lettre de Waimia. Une note longue, une fois par mois au plus. Pas de pensum SEO. Pas de promotion. Juste ce qu'on aurait voulu lire avant de commencer un chantier.</p>` +
    `<div style="${cardSoftStyle}">` +
    `<p style="${eyebrowStyle}">Les 3 dernières notes</p>` +
    `<p style="${pStyle}margin:0;">· <a href="${SITE.url}/blog/seo-geo-etre-cite-par-les-ia-generatives" style="${accentLinkStyle}">GEO : ce que Google documente, ce qui n’est pas prouvé</a><br />· <a href="${SITE.url}/cas-clients" style="${accentLinkStyle}">Études de cas · refonte RevOps</a><br />· <a href="${SITE.url}/blog" style="${accentLinkStyle}">Toutes les notes →</a></p>` +
    `</div>` +
    `<p style="${mutedStyle}">Désabonnement en 1 clic dans chaque email. RGPD-compliant.</p>`;

  return wrapEmail(
    content,
    "Bienvenue · une note par mois au plus, jamais de promotion",
  );
}
