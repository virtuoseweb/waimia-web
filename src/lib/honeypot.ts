/**
 * Anti-robots des formulaires Waimia · source unique, partagée par tous les endpoints /api/*
 * qui reçoivent un formulaire (contact, devis, lead-magnet, newsletter).
 *
 * Deux signaux, tous deux traités par un FAUX SUCCÈS (le robot ne sait pas qu'il est repéré ;
 * aucun e-mail au visiteur, aucune lecture de fichier, aucun abonnement). La demande n'est pas
 * jetée pour autant : `src/lib/suspect-alert.ts` la transmet à l'équipe, marquée « [Suspect] ».
 * Exception, la lettre (/api/newsletter) : elle répond que rien n'est enregistré, sans alerter l'équipe.
 *  1. `website` : champ piège caché hors écran. Un humain ne le voit pas, un robot le remplit.
 *  2. `_t` : horodatage (ms epoch) posé par le JS de la page au chargement. Une soumission moins
 *     de MIN_FILL_MS après ce moment est un robot. Champ absent ou illisible : la demande est
 *     suspecte (robot qui écrit directement à l'endpoint), voir `botReason`.
 *
 * Le contrat côté interface : `src/lib/honeypot-client.ts` (chaîne HTML du champ) et le script
 * `scripts/check-honeypot.mjs` qui échoue si un formulaire ou un endpoint l'oublie.
 */

export const HONEYPOT_FIELD = "website";
export const TIMING_FIELD = "_t";
export const MIN_FILL_MS = 2000;

function trapFilled(p: Record<string, unknown>): boolean {
  const trap = p[HONEYPOT_FIELD];
  return typeof trap === "string" ? trap.trim() !== "" : trap !== undefined && trap !== null && trap !== false;
}

function readTiming(p: Record<string, unknown>): number {
  const rawT = p[TIMING_FIELD];
  return typeof rawT === "number" ? rawT : typeof rawT === "string" && /^\d{10,14}$/.test(rawT) ? Number(rawT) : NaN;
}

function tooFast(p: Record<string, unknown>, now: number): boolean {
  const t = readTiming(p);
  if (!Number.isFinite(t)) return false;
  const elapsed = now - t;
  // elapsed < 0 : horloge cliente en avance, on ne conclut rien. Trop rapide : robot.
  return elapsed >= 0 && elapsed < MIN_FILL_MS;
}

export function isBotSubmission(payload: unknown, now: number = Date.now()): boolean {
  if (!payload || typeof payload !== "object") return false;
  const p = payload as Record<string, unknown>;
  return trapFilled(p) || tooFast(p, now);
}

/**
 * Vrai si l'horodatage `_t` posé par la page est lisible. Absent : le formulaire n'a pas été
 * chargé (robot qui écrit directement à l'endpoint) ou la page a tourné sans JS.
 */
export function hasTiming(payload: unknown): boolean {
  if (!payload || typeof payload !== "object") return false;
  return Number.isFinite(readTiming(payload as Record<string, unknown>));
}

/**
 * Raison pour laquelle une demande est tenue pour suspecte, ou `null`. Une demande suspecte ne
 * reçoit qu'un faux succès, mais n'est jamais jetée en silence : `sendSuspectAlert` la transmet
 * à l'équipe (un humain dont le navigateur remplit le champ piège reste joignable).
 */
export function botReason(payload: unknown, now: number = Date.now()): string | null {
  if (!payload || typeof payload !== "object") return "contenu illisible";
  const p = payload as Record<string, unknown>;
  if (trapFilled(p)) return "champ piège rempli (remplissage automatique du navigateur possible)";
  if (tooFast(p, now)) return "envoyé moins de 2 s après l'ouverture de la page";
  if (!hasTiming(p)) return "horodatage absent (formulaire envoyé sans charger la page)";
  return null;
}
