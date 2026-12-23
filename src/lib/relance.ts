/**
 * Relance personnelle J+3 après le téléchargement d'une ressource.
 * Le lien de refus porte l'identifiant Resend de l'e-mail planifié et sa signature HMAC SHA-256
 * (secret d'environnement RELANCE_SECRET). Sans secret : ni lien ni relance planifiée.
 */
import { createHmac, timingSafeEqual } from "node:crypto";
import { SITE } from "../site.config";

export const RELANCE_DELAY_MS = 3 * 24 * 60 * 60 * 1000;

function relanceSecret(): string | undefined {
  const v = (import.meta.env.RELANCE_SECRET as string | undefined)?.trim();
  return v && v.length >= 16 ? v : undefined;
}

export function relanceEnabled(): boolean {
  return relanceSecret() !== undefined;
}

/**
 * Messageries grand public, liste fermée. La relance est de la prospection : la CNIL l'admet sur
 * l'intérêt légitime vers une adresse professionnelle, mais exige l'accord préalable d'un
 * particulier. Elle ne part donc jamais vers ces domaines. Un domaine absent d'ici passe pour
 * professionnel ; la politique de confidentialité (finalités) cite les principaux.
 */
const PERSONAL_DOMAINS = new Set([
  "gmail.com", "googlemail.com", // Google
  "msn.com", // Microsoft
  "ymail.com", // Yahoo
  "icloud.com", "me.com", "mac.com", // Apple
  "orange.fr", "wanadoo.fr", // Orange
  "free.fr", // Free
  "sfr.fr", "neuf.fr", "cegetel.net", "numericable.fr", // SFR
  "bbox.fr", // Bouygues Telecom
  "laposte.net", // La Poste
  "proton.me", "protonmail.com", "pm.me", // Proton
]);
/** Celles qui existent sous plusieurs extensions : outlook.fr, hotmail.co.uk, yahoo.com.br. */
const PERSONAL_ANY_TLD = /^(?:outlook|hotmail|live|yahoo|aol|gmx)\.(?:com?\.)?[a-z]{2,}$/;

/**
 * Le domaine exact décide, casse et espaces ignorés, jamais une sous-chaîne :
 * `gmail.com.exemple.fr` et `mon-orange.fr` restent des adresses professionnelles.
 */
export function isPersonalMailbox(email: string): boolean {
  const domain = email.slice(email.lastIndexOf("@") + 1).replace(/\s/g, "").toLowerCase();
  return PERSONAL_DOMAINS.has(domain) || PERSONAL_ANY_TLD.test(domain);
}

export function signRelanceId(id: string): string | null {
  const secret = relanceSecret();
  if (!secret || !id) return null;
  return createHmac("sha256", secret).update(id).digest("hex");
}

export function verifyRelanceSignature(id: string, sig: string): boolean {
  const expected = signRelanceId(id);
  if (!expected || typeof sig !== "string" || sig.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(expected), Buffer.from(sig));
}

/**
 * Lien de refus signé, ou null si le secret manque. La langue (affichage seul, hors signature)
 * n'est portée que pour l'anglais ; le français reste le défaut.
 */
export function refusUrl(id: string, lang: "fr" | "en" = "fr"): string | null {
  const sig = signRelanceId(id);
  if (!sig) return null;
  return `${SITE.url}/api/relance/refus?id=${encodeURIComponent(id)}&sig=${sig}${lang === "en" ? "&lang=en" : ""}`;
}

/**
 * Début du paragraphe « Ce qui se passe après l'envoi » des pages de ressource. La phrase sur la
 * relance J+3 n'y figure que si la relance est réellement active (même source que l'envoi :
 * `relanceEnabled()`, donc le secret lu au build comme à l'exécution). Sinon, aucune promesse.
 */
export function afterSubmitLead(lang: "fr" | "en" = "fr"): string {
  const on = relanceEnabled();
  if (lang === "en") {
    return (
      (on
        ? "Simon writes to you once, three days later, with a single question, unless you tick the opt-out box in the form; a link in the delivery email also lets you decline. Nothing else follows unless you tick the Waimia newsletter box"
        : "No other email follows unless you tick the Waimia newsletter box") + " (once a month at most, unsubscribe in one click)."
    );
  }
  return (
    (on
      ? "Simon vous écrit une fois, trois jours plus tard, avec une seule question, sauf si vous cochez la case de refus du formulaire ; un lien dans l'e-mail de livraison permet aussi de refuser. Rien d'autre ne suit, sauf si vous cochez la case de la lettre de Waimia"
      : "Aucun autre e-mail ne suit, sauf si vous cochez la case de la lettre de Waimia") + " (une fois par mois au plus, désinscription en un clic)."
  );
}

/**
 * Libellé de la case de refus de la relance (champ `no_followup`), jamais cochée d'avance. Les
 * formulaires ne la rendent que si `relanceEnabled()` : sans relance, il n'y a rien à refuser.
 */
export const NO_FOLLOWUP_LABEL = {
  fr: "Je préfère que Simon ne m'écrive pas trois jours plus tard.",
  en: "I would rather Simon did not write to me three days later.",
} as const;

const LEGAL_MENTION = {
  fr: {
    on: {
      short: "Simon vous écrit une fois, trois jours plus tard, sauf refus ici ou dans l'e-mail. Aucune liste sans votre accord.",
      long: "Simon vous écrit une fois, trois jours plus tard, sauf si vous cochez la case de refus ; un lien dans l'e-mail de livraison permet aussi de refuser. Votre adresse n'est ajoutée à aucune liste sans votre accord.",
    },
    off: {
      short: "Sans cette case : un seul e-mail, aucune liste.",
      long: "Sans cette case, vous recevez un seul e-mail et votre adresse n'est ajoutée à aucune liste.",
    },
  },
  en: {
    on: {
      short: "Simon writes to you once, three days later, unless you decline here or in the email. No list without your consent.",
      long: "Simon writes to you once, three days later, unless you tick the opt-out box; a link in the delivery email also lets you decline. Your address is not added to any list without your consent.",
    },
    off: {
      short: "Unless you tick this box: a single email, no mailing list.",
      long: "Unless you tick this box, you receive a single email and your address is not added to any list.",
    },
  },
} as const;

/**
 * Mention légale sous les formulaires de ressource (`LeadCapture`, `CtaFormInline`) : combien
 * d'e-mails, comment refuser, quelle liste. Même source que l'envoi. Relance active, elle suit la
 * case de refus, que « refus ici » désigne. `short` : formulaires sans en-tête, 120 caractères au plus.
 */
export function leadLegalMention(lang: "fr" | "en" = "fr", size: "short" | "long" = "long"): string {
  return LEGAL_MENTION[lang][relanceEnabled() ? "on" : "off"][size];
}
