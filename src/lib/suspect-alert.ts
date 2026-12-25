/**
 * Alerte « [Suspect] » : une demande que l'anti-robot écarte n'est jamais jetée en silence.
 *
 * Le visiteur reçoit le même faux succès qu'avant (le robot ne sait pas qu'il est repéré) et
 * aucun e-mail ; l'équipe reçoit tout ce qui a été envoyé, avec la raison. Le 29 novembre 2026,
 * une vraie demande d'audit a failli passer inaperçue : on préfère trier un spam de temps en
 * temps que perdre un prospect.
 */
import { sendEmail, EMAIL_INTERNAL_TO } from "./resend";
import { botReason } from "./honeypot";
import { escapeHtml } from "./emails/_layout";

const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;
const SKIPPED = new Set(["_t", "source"]);
const MAX_VALUE = 2000;
/** Le nom et le nombre des champs viennent aussi du visiteur : bornés comme leurs valeurs. */
const MAX_LABEL = 60;
const MAX_FIELDS = 60;

const clean = (s: string) =>
  s.replace(/[\u0000-\u001F\u007F‪-‮⁦-⁩]+/g, " ").replace(/\s+/g, " ").trim();

export function suspectSubject(form: string, email: string, reason: string): string {
  return `[Suspect] ${clean(form)} · ${clean(email).slice(0, 120) || "sans e-mail"} · ${clean(reason)}`;
}

/** Vrai si l'équipe a reçu l'alerte. Faux : la demande n'est nulle part ; contact et ressources rendent alors une erreur. */
export async function sendSuspectAlert(form: string, rawPayload: unknown, now: number = Date.now()): Promise<boolean> {
  const reason = botReason(rawPayload, now) ?? "raison inconnue";
  const fields =
    rawPayload && typeof rawPayload === "object" ? Object.entries(rawPayload as Record<string, unknown>) : [];
  const rawEmail = fields.find(([k]) => k === "email")?.[1];
  const email = typeof rawEmail === "string" ? rawEmail.slice(0, 320).trim() : "";
  const rows = fields
    .filter(([k, v]) => !SKIPPED.has(k) && v !== undefined && v !== null && String(v).trim() !== "")
    .slice(0, MAX_FIELDS)
    .map(([k, v]) => {
      const value = typeof v === "string" ? v : JSON.stringify(v);
      const shown = value.length > MAX_VALUE ? `${value.slice(0, MAX_VALUE)}…` : value;
      const label = k === "no_followup" ? "Relance refusée au formulaire" : k.slice(0, MAX_LABEL);
      return `<tr><td style="padding:4px 12px 4px 0;color:#6b6b6b;vertical-align:top">${escapeHtml(label)}</td><td style="padding:4px 0;white-space:pre-wrap">${escapeHtml(shown)}</td></tr>`;
    })
    .join("");
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.5;color:#1d1d1b">
<p><strong>Demande écartée par l'anti-robot</strong> (formulaire ${escapeHtml(form)}).</p>
<p>Raison : ${escapeHtml(reason)}.</p>
<p>Le visiteur a vu un message de succès et n'a reçu aucun e-mail. Si c'est une vraie personne, réponds-lui directement.</p>
<table style="border-collapse:collapse">${rows || '<tr><td>Aucun champ reçu.</td></tr>'}</table>
</div>`;
  try {
    const sent = await sendEmail({
      to: EMAIL_INTERNAL_TO,
      subject: suspectSubject(form, email, reason),
      html,
      ...(EMAIL_RE.test(email) ? { replyTo: email } : {}),
      tags: [
        { name: "event", value: "lead_suspect" },
        { name: "kind", value: "internal" },
      ],
    });
    return !sent.skipped;
  } catch (err) {
    console.error(`[api/${form}] alerte suspecte non envoyée`, err);
    return false;
  }
}
