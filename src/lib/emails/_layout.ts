/**
 * Email Layout · base partagée de tous les e-mails Waimia (HTML en chaîne, styles en ligne).
 *
 * Un e-mail est une lettre de Simon : une bande de papier découpé, une feuille, un bouton, sa signature.
 * La version texte n'est écrite nulle part : ./_texte.ts la tire de ce HTML au moment de l'envoi (../resend.ts).
 * Pourquoi pas React Email ? `@react-email/*` casse sans bruit le bundle SSR Astro/Vercel (27/04/2026 :
 * les routes /api/*.ts disparaissaient, 404 en production). HTML en ligne, zéro dépendance.
 *
 * Couleurs : celles du site (jetons de la palette Métiers), écrites en dur parce qu'une messagerie ne lit
 * pas les variables CSS. Mode sombre : chaque élément coloré porte une classe `w-…`, reprise deux fois plus
 * bas (Apple Mail et iOS lisent `prefers-color-scheme`, Outlook.com `[data-ogsc]`). Gmail n'a ni l'un ni
 * l'autre et fait sa propre conversion : aucune information n'est portée par la seule couleur.
 */
import { SITE } from "../../site.config";

export type Lang = "fr" | "en";
/** Famille de l'e-mail : `utm_medium` de ses liens. */
export type Famille = "ressource" | "contact" | "lettre" | "relance";
/** Emplacement du lien dans l'e-mail : `utm_content`. */
export type Place = "bouton" | "texte" | "pied";

/* ───── Couleurs ───── */
export const ACCENT = "#1E419B"; // liens
export const PAPER = "#FDFDFB";
export const INK = "#0B194F";
export const MUTED = "#3A4877";
export const RULE = "#A9B6E0";
export const SOFT = "#E6E9F5";
const BANDE = "#18368D";
const BOUTON = "#D2EE4A";
const NOTE = "#FFE7A3";

const POLICE = "'Schibsted Grotesk',Arial,Helvetica,sans-serif";

/** Images des e-mails, servies par le site : `public/emails/`. PNG et JPEG seulement, le WebP ne passe pas partout. */
export const IMAGES = `${SITE.url}/emails`;

/** Échappe les valeurs interpolées dans le HTML pour éviter toute injection. */
export function escapeHtml(value: unknown): string {
  if (value === undefined || value === null) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Échappe une URL pour usage dans href= (autorise http(s)/mailto/tel uniquement). */
export function escapeUrl(value: unknown): string {
  const v = String(value ?? "");
  if (!/^(https?:|mailto:|tel:|\/)/i.test(v)) return "#";
  return v.replace(/"/g, "&quot;");
}

/**
 * Typographie française d'un texte à nous : apostrophe courbe, espaces insécables avant ? ! : ; », après «,
 * entre un nombre et son unité, entre « page » et son numéro. Jamais sur ce qu'une personne a écrit : on le lui
 * rend tel quel.
 */
export function fr(texte: string): string {
  return texte
    .replace(/(\p{L})'(?=[\p{L}«])/gu, "$1’")
    .replace(/ ([?!;:»])/g, "\u00a0$1")
    .replace(/« /g, "«\u00a0")
    .replace(/(\d) (?=(?:heures?|minutes?|pages?|Ko|Mo|€|%|h)(?![\p{L}]))/gu, "$1\u00a0")
    .replace(/\b(page|article) (?=\d)/g, "$1\u00a0");
}

/** Apostrophe courbe en anglais. */
export function en(texte: string): string {
  return texte.replace(/(\p{L})'(?=\p{L})/gu, "$1’");
}

/**
 * Pose la provenance sur un lien vers le site, avant l'ancre : le lien d'une demande dit de quel e-mail elle
 * vient (docs/mesure-des-leads.md). Restent nus : les liens qui ne mènent pas au site, le refus de la relance
 * (il est signé) et la politique de confidentialité (elle ne mesure rien). Un lien d'audit mène à `#rdv`.
 */
export function suivi(url: string, famille: Famille, campagne: string, place: Place): string {
  if (!url.startsWith(`${SITE.url}/`) && url !== SITE.url) return url;
  const [adresse = "", ancre = ""] = url.split("#");
  if (/\/api\/relance\/|\/politique-confidentialite|[?&]utm_source=/.test(adresse)) return url;
  const fin = ancre || (/[?&]intent=audit(?:&|$)/.test(adresse) ? "rdv" : "");
  const utm = `utm_source=email&utm_medium=${famille}&utm_campaign=${encodeURIComponent(campagne)}&utm_content=${place}`;
  return `${adresse}${adresse.includes("?") ? "&" : "?"}${utm}${fin ? `#${fin}` : ""}`;
}

/* ───── Styles partagés (en ligne dans les gabarits) ───── */
export const h1Style = `font-family:${POLICE};font-size:26px;line-height:1.2;font-weight:800;color:${INK};margin:0 0 14px;`;
export const pStyle = `font-family:${POLICE};font-size:17px;line-height:1.55;color:${INK};margin:0 0 18px;`;
export const mutedStyle = `font-family:${POLICE};font-size:16px;line-height:1.5;color:${MUTED};margin:0 0 14px;`;
export const accentLinkStyle = `color:${ACCENT};text-decoration:underline;`;
export const buttonLinkStyle =
  `display:inline-block;padding:0 24px;font-family:${POLICE};font-size:17px;line-height:48px;` +
  `font-weight:bold;color:${INK};text-decoration:none;white-space:nowrap;`;
export const cardSoftStyle = `background:${SOFT};padding:22px 22px 20px;border-radius:4px;`;
/** Étiquette d'une donnée : ni petites capitales, ni lettres espacées. */
export const eyebrowStyle = `font-family:${POLICE};font-size:16px;line-height:1.4;font-weight:bold;color:${MUTED};margin:0 0 4px;`;

/* ───── Pièces ───── */

/** Paragraphe. `html` est déjà échappé. */
export const p = (html: string, style = ""): string => `<p class="w-t" style="${pStyle}${style}">${html}</p>`;
export const petit = (html: string, style = ""): string => `<p class="w-t2" style="${mutedStyle}${style}">${html}</p>`;
export const lien = (url: string, html: string, style = ""): string => `<a href="${escapeUrl(url)}" class="w-l" style="${accentLinkStyle}${style}">${html}</a>`;

/** Bloc sur fond doux : la fiche d'un fichier, un résultat, un message rendu. */
export const carte = (html: string): string =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px;"><tr>` +
  `<td class="w-carte" bgcolor="${SOFT}" style="${cardSoftStyle}">${html}</td></tr></table>`;

/** Bouton : un vrai lien, 48 px de haut, lisible images coupées. Un seul principal par e-mail. */
export function bouton(url: string, texte: string, second = false): string {
  const fond = second ? PAPER : BOUTON;
  return (
    `<table role="presentation" class="w-large" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 ${second ? 22 : 26}px;"><tr>` +
    `<td class="${second ? "w-btn2" : "w-btn"}" align="center" bgcolor="${fond}" style="background:${fond};border:2px solid ${INK};border-radius:4px;mso-padding-alt:0 24px;">` +
    `<a href="${escapeUrl(url)}" class="w-large w-btn-a" data-action="${second ? "second" : "principal"}" style="${buttonLinkStyle}">${escapeHtml(texte)}</a></td></tr></table>`
  );
}

/**
 * Lignes « libellé, valeur », lues dans l'ordre : deux cellules côte à côte. La valeur passe sous son libellé
 * quand l'un de ses mots (chemin, adresse) ne tiendrait pas dans sa cellule, ou, pour tout le tableau, quand
 * les libellés sont des phrases : une question sur sept lignes étroites ne se lit pas au téléphone.
 */
export function lignes(rows: { label: string; value: string; emphasis?: boolean }[], largeur = 46): string {
  const phrases = rows.some((r) => r.label.length > 34);
  const corps = rows
    .map((r, i) => {
      const filet = i ? `border-top:1px solid ${RULE};` : "";
      if (phrases || /\S{24}/.test(r.value))
        return `<tr><td colspan="2" class="w-t w-filet" style="${filet}font-family:${POLICE};font-size:16px;line-height:1.45;color:${INK};padding:8px 0;word-break:break-word;${r.emphasis ? "font-weight:bold;" : ""}"><span class="w-t2" style="color:${MUTED};font-weight:normal;">${escapeHtml(r.label)}</span><br />${escapeHtml(r.value)}</td></tr>`;
      return (
        `<tr><td class="w-t2 w-filet" width="${largeur}%" style="${filet}font-family:${POLICE};font-size:16px;line-height:1.45;color:${MUTED};padding:8px 14px 8px 0;vertical-align:top;">${escapeHtml(r.label)}</td>` +
        `<td class="w-t w-filet" style="${filet}font-family:${POLICE};font-size:16px;line-height:1.45;color:${INK};padding:8px 0;vertical-align:top;word-break:break-word;${r.emphasis ? "font-weight:bold;" : ""}">${escapeHtml(r.value)}</td></tr>`
      );
    })
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${corps}</table>`;
}

/** Message rendu à la personne, ou lu par l'équipe : ses retours à la ligne sont gardés. */
export const citation = (texte: string): string => escapeHtml(texte.trim()).replace(/\r?\n/g, "<br />");

/** Le premier texte qui tient dans `max` signes : un objet n'est jamais coupé au milieu d'un titre. */
export const quiTient = (max: number, ...choix: (string | false | undefined)[]): string => {
  const pleins = choix.filter((c): c is string => Boolean(c));
  return pleins.find((c) => c.length <= max) ?? pleins[pleins.length - 1] ?? "";
};
export const OBJET_MAX = 50;
export const APERCU_MAX = 90;

/** Encart d'alerte, en tête (équipe). */
export const alerte = (html: string): string =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px;"><tr>` +
  `<td class="w-note" bgcolor="${NOTE}" style="background:${NOTE};border-left:6px solid ${INK};padding:14px 18px;font-family:${POLICE};font-size:17px;line-height:1.45;font-weight:bold;color:${INK};">${html}</td></tr></table>`;

/** Un prénom, tel qu'on accepte de l'écrire à quelqu'un : ni adresse (e-mail, lien, domaine nu), ni chevron, ni saut de ligne. */
export const PRENOM = /^(?!.*(?:@|:\/\/|[\p{L}\p{N}-]\.\p{L}{2}))[^<>\p{Cc}\p{Zl}\p{Zp}]*$/u;

/** « Bonjour Claire, » ; sans prénom, ou s'il n'en a pas l'air, « Bonjour, ». */
export function salut(firstName?: string, lang: Lang = "fr"): string {
  const dit = (firstName ?? "").trim();
  const nom = dit.length <= 80 && PRENOM.test(dit) ? dit : "";
  return p(`${lang === "en" ? "Hello" : "Bonjour"}${nom ? ` ${escapeHtml(nom)}` : ""},`);
}

/** La question de fin : une seule, à laquelle on répond en une ligne. */
export function question(texte: string, lang: Lang = "fr"): string {
  return (
    p(`<strong>${escapeHtml(lang === "en" ? en(texte) : fr(texte)).replace(/\p{L}+-t-\p{L}+/gu, '<span style="white-space:nowrap;">$&</span>')}</strong>`, "margin:0 0 6px;") +
    p(
      lang === "en"
        ? "Reply to this email, one line is enough. It reaches my inbox and I read every answer."
        : fr("Répondez à cet e-mail, une ligne suffit. Elle arrive dans ma boîte et je lis chaque réponse."),
      "margin:0 0 26px;",
    )
  );
}

export function signature(lang: Lang = "fr"): string {
  const tel = SITE.tel.replace("+33 ", "0");
  return (
    `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>` +
    `<td width="72" valign="top" style="width:72px;"><img src="${IMAGES}/simon.jpg" width="72" height="72" alt="${lang === "en" ? "Photo of Simon" : "Photo de Simon"}" style="display:block;width:72px;height:72px;border:0;border-radius:4px;background:${SOFT};font-family:${POLICE};font-size:16px;line-height:20px;color:${INK};" /></td>` +
    `<td valign="middle" style="padding:0 0 0 16px;"><p class="w-t" style="${pStyle}margin:0;line-height:1.4;"><strong>Simon Beros</strong>,<br />` +
    `${lang === "en" ? "AI systems engineer" : "ingénieur en systèmes IA"}<br /><a href="tel:${SITE.telE164}" class="w-l" style="${accentLinkStyle}">${lang === "en" ? SITE.tel : tel}</a></p></td></tr></table>`
  );
}

/** Texte de remplacement de chaque bande : ce qu'elle annonce. 36 signes au plus, une seule ligne à 390 px images coupées. */
const BANDES = {
  ressource: { fr: "Waimia. Votre document est joint.", en: "Waimia. Your document is attached." },
  contact: { fr: "Waimia. Votre demande est arrivée.", en: "Waimia. Your request has arrived." },
  lettre: { fr: "Waimia. Inscription confirmée.", en: "Waimia. Subscription confirmed." },
} as const;

export interface LayoutOptions {
  lang?: Lang;
  /** Bande de tête : `public/emails/<bande>.png`. Absente : aucune image. */
  bande?: keyof typeof BANDES;
  /** Texte de remplacement de la bande, si celui de sa famille serait faux (aucun fichier joint). */
  alt?: string;
  /** Pourquoi cette personne reçoit cet e-mail (HTML déjà échappé), sous la feuille. */
  pourquoi?: string;
  /** `utm_campaign` des liens du pied. */
  campagne?: string;
  famille?: Famille;
  /** Texte nu : ni bande, ni feuille, ni pied commun (relance). */
  nu?: boolean;
  /** Message à l'équipe : la feuille, sans le pied destiné au public. */
  interne?: boolean;
}

/** Mode sombre : mêmes règles pour `prefers-color-scheme` et pour Outlook.com, qui préfixe par [data-ogsc]. */
const sombre = (a = ""): string =>
  [
    `${a} .w-fond{background:#06103B!important}`,
    `${a} .w-feuille{background:#0B194F!important;box-shadow:none!important}`,
    `${a} .w-t,${a} .w-t strong{color:#FDFDFB!important}`,
    `${a} .w-t2{color:#DCE7F6!important}`,
    `${a} .w-l{color:#CFDFF1!important}`,
    `${a} .w-carte{background:#18368D!important}`,
    `${a} .w-filet{border-color:#3B64BC!important}`,
    `${a} .w-btn{background:#D2EE4A!important;border-color:#D2EE4A!important}`,
    `${a} .w-btn .w-btn-a,${a} .w-note{color:#0B194F!important}`,
    `${a} .w-btn2{background:#0B194F!important;border-color:#FDFDFB!important}`,
    `${a} .w-btn2 .w-btn-a{color:#FDFDFB!important}`,
    `${a} .w-plein{background:#8FB3E0!important;border-color:#8FB3E0!important}`,
    `${a} .w-vide{background:#0B194F!important;border-color:#8FB3E0!important}`,
  ].join("");

/** Aperçu : la seconde ligne de la boîte de réception. Les blancs qui suivent empêchent le corps de s'y coller. */
const apercuCache = (preview: string): string =>
  `<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">${escapeHtml(preview)}${"&#847;&zwnj;&nbsp;".repeat(40)}</div>`;

/** « e-mail », « ci-dessus » : ces mots ne se coupent pas à leur trait d'union. Dans le texte seul, jamais dans un attribut. */
const soude = (html: string): string =>
  html.replace(/(^|>)([^<]+)/g, (_, avant: string, texte: string) => avant + texte.replace(/(?<![\w-])(?:e-mails?|ci-(?:dessus|dessous|joint))(?![\w-])/gi, '<span style="white-space:nowrap;">$&</span>'));

/**
 * Pose un contenu dans la lettre : bande, feuille, pied.
 * @param content   HTML de la lettre, déjà échappé
 * @param preview   Aperçu dans la liste des messages (90 signes au plus)
 * @param webUrl    Facultatif · page en ligne, en pied
 * @param options   Facultatif · langue, bande, pied. Sans elles, une feuille simple (alertes de l'équipe)
 */
export function wrapEmail(content: string, preview: string, webUrl?: string, options: LayoutOptions = {}): string {
  const { lang = "fr", bande, alt, pourquoi, campagne = "site", famille = "contact", nu = false, interne = false } = options;
  const anglais = lang === "en";
  const tete = bande
    ? `<tr><td bgcolor="${BANDE}" style="background:${BANDE};padding:0;font-size:0;line-height:0;"><img src="${IMAGES}/${bande}.png" width="600" height="128" alt="${escapeHtml(alt ?? BANDES[bande][lang])}" style="display:block;width:100%;max-width:600px;height:auto;border:0;background:${BANDE};font-family:${POLICE};font-size:17px;line-height:46px;font-weight:bold;color:${PAPER};text-indent:20px;" /></td></tr>`
    : "";
  const page = webUrl ? `${lien(suivi(webUrl, famille, campagne, "pied"), anglais ? "Page online" : "Page en ligne")} · ` : "";
  const pied = nu || interne
    ? ""
    : `<tr><td class="w-marge" style="padding:22px 28px 0;">` +
      (pourquoi ? petit(soude(pourquoi)) : "") +
      petit(
        `${page}${lien(suivi(SITE.url, famille, campagne, "pied"), "waimia.com")}${page ? "<br />" : " · "}` +
          `${lien(`${SITE.url}/politique-confidentialite`, anglais ? "Privacy policy" : "Politique de confidentialité", "white-space:nowrap;")}<br />` +
          `Waimia, ${SITE.streetAddress}, ${SITE.postalCode}\u00a0${SITE.city}`,
        "margin:0;",
      ) +
      `</td></tr>`;
  const fond = nu ? PAPER : SOFT;

  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <meta name="x-apple-disable-message-reformatting" />
    <meta name="format-detection" content="telephone=no,date=no,address=no,email=no,url=no" />
    <meta name="color-scheme" content="light dark" />
    <meta name="supported-color-schemes" content="light dark" />
    <title>Waimia</title>
    <style>
      :root{color-scheme:light dark;supported-color-schemes:light dark}
      body{margin:0;padding:0}
      table{border-collapse:separate}
      img{-ms-interpolation-mode:bicubic}
      @media (min-width:620px){.w-autour{padding:32px 16px 40px!important}.w-marge{padding-left:52px!important;padding-right:52px!important}.w-feuille{box-shadow:-8px 10px 0 ${RULE}}}
      @media (max-width:480px){.w-large{width:100%!important}a.w-large{display:block!important;width:auto!important;padding:0 10px!important}}
    </style>
    <style>@media (prefers-color-scheme:dark){${sombre()}}</style>
    <style>${sombre("[data-ogsc]")}</style>
  </head>
  <body class="w-fond" style="margin:0;padding:0;background:${fond};color:${INK};font-family:${POLICE};-webkit-text-size-adjust:100%;">
    ${apercuCache(preview)}
    <table role="presentation" class="w-fond" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${fond}" style="background:${fond};">
      <tr>
        <td align="${nu ? "left" : "center"}" class="${nu ? "" : "w-autour"}" style="padding:0 0 32px;">
          <!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
          <table role="presentation" class="${nu ? "w-fond" : "w-feuille"}" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${PAPER}" style="max-width:600px;width:100%;background:${PAPER};">
            ${tete}
            <tr>
              <td class="${nu ? "" : "w-marge"}" style="padding:0 ${nu ? 20 : 28}px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="padding:36px 0;">
                      ${interne ? content : soude(content)}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
          ${pied && `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;">${pied}</table>`}
          <!--[if mso]></td></tr></table><![endif]-->
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
