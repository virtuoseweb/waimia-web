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
        ? "Simon writes to you once, three days later, with a single question: the link to decline that email in one click is in the delivery message. Nothing else follows unless you tick the monthly newsletter box"
        : "No other email follows unless you tick the monthly newsletter box") + " (one send a month, unsubscribe in one click)."
    );
  }
  return (
    (on
      ? "Simon vous écrit une seule fois, trois jours plus tard, avec une question : le lien pour refuser cet e-mail en un clic figure dans le message de livraison. Rien d'autre ne suit, sauf si vous cochez la case de la lettre mensuelle"
      : "Aucun autre e-mail ne suit, sauf si vous cochez la case de la lettre mensuelle") + " (un envoi par mois, désinscription en un clic)."
  );
}
