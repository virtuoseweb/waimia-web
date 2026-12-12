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

/** Lien de refus signé, ou null si le secret manque. */
export function refusUrl(id: string): string | null {
  const sig = signRelanceId(id);
  if (!sig) return null;
  return `${SITE.url}/api/relance/refus?id=${encodeURIComponent(id)}&sig=${sig}`;
}
