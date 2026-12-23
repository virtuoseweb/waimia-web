/**
 * MailerLite client · fetch() direct vers l'API MailerLite (sans SDK).
 *
 * Separation des responsabilites :
 *   - Resend   = emails transactionnels (confirmation, alerte interne, PDF)
 *   - MailerLite = audience & automations marketing (groupes, sequences)
 *
 * On n'envoie PAS de welcome double via MailerLite : l'upsert ajoute
 * simplement le contact a un groupe, ce qui declenche les automations
 * configurees dans le dashboard MailerLite.
 *
 * API MailerLite · https://developers.mailerlite.com/docs/subscribers.html
 *   POST https://connect.mailerlite.com/api/subscribers
 *   Authorization: Bearer <MAILERLITE_API_KEY>
 *   Content-Type: application/json
 *   Accept: application/json
 *   Body: { email, fields?, groups?: ["GROUP_ID"] }
 *   Upsert idempotent : si le contact existe deja, il est mis a jour.
 *   Reponse 200 (deja connu) ou 201 (cree) : { data: { id, status } }, status = active,
 *   unconfirmed (double consentement en attente), unsubscribed, bounced ou junk.
 *   422 : adresse invalide, ou abonne desinscrit (on n'envoie pas `resubscribe` : la personne ne
 *   revient dans la liste que par une action de l'equipe). Doc consultee le 2026-12-23.
 */

import { maskEmail } from "./mask-email";

const apiKey = import.meta.env.MAILERLITE_API_KEY;
const BASE = "https://connect.mailerlite.com/api";
/** Au-delà, MailerLite est tenu pour en panne : un service muet ne retient jamais le formulaire. */
const TIMEOUT_MS = 5000;
/** Statuts d'une adresse qui ne reçoit pas la lettre, même quand l'appel réussit. */
const NOT_RECEIVING = ["unsubscribed", "bounced", "junk"];

export interface UpsertArgs {
  email: string;
  name?: string;
  fields?: Record<string, unknown>;
  groups?: string[];
}

export interface UpsertResult {
  ok: boolean;
  id?: string;
  /** Statut rendu par MailerLite ; `unconfirmed` : la personne doit encore cliquer sur l'e-mail de confirmation. */
  status?: string;
  /** Pas de clé : rien n'a été tenté. */
  skipped?: boolean;
  /** MailerLite ne veut pas de cette adresse : un nouvel essai n'y changera rien. */
  refused?: boolean;
  /** Motif d'un échec, pour l'équipe (jamais montré au visiteur). */
  reason?: string;
}

export async function upsertSubscriber(args: UpsertArgs): Promise<UpsertResult> {
  const { email, name, fields, groups } = args;

  if (!apiKey) {
    console.warn("[mailerlite] skipped (no API key)", { email: maskEmail(email) });
    return { ok: false, skipped: true, reason: "clé MailerLite absente" };
  }

  const body: Record<string, unknown> = { email };

  // Merge name into fields.name (MailerLite custom fields)
  const mergedFields: Record<string, unknown> = { ...(fields ?? {}) };
  if (name) mergedFields["name"] = name;
  if (Object.keys(mergedFields).length > 0) body["fields"] = mergedFields;

  if (groups && groups.length > 0) body["groups"] = groups;

  try {
    const response = await fetch(`${BASE}/subscribers`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.warn("[mailerlite] error", response.status, maskEmail(errText).slice(0, 200));
      return { ok: false, refused: response.status === 422, reason: `MailerLite a répondu ${response.status} : ${errText.slice(0, 200)}` };
    }

    const data = ((await response.json()) as { data?: { id?: string; status?: string } } | null)?.data;
    if (data?.status && NOT_RECEIVING.includes(data.status)) {
      console.warn("[mailerlite] not receiving", data.status);
      return { ok: false, refused: true, status: data.status, reason: `adresse au statut « ${data.status} » dans MailerLite` };
    }
    return { ok: true, id: data?.id, status: data?.status };
  } catch (err) {
    console.warn("[mailerlite] fetch exception (non-fatal)", err);
    return { ok: false, reason: "MailerLite n'a pas répondu" };
  }
}
