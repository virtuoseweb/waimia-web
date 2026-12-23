/**
 * Alerte interne de la lettre : MailerLite n'a pas enregistré une adresse. En panne, l'équipe l'ajoute
 * elle-même. Refusée (ancien désabonné, adresse rejetée), elle ne la réinscrit pas d'office : n'importe
 * qui peut saisir l'adresse d'une autre personne. L'échec de cette alerte se lit dans le journal, il ne
 * fait jamais échouer la demande qui l'a déclenchée.
 */
import { sendEmail, EMAIL_INTERNAL_TO } from "./resend";
import { escapeHtml } from "./emails/_layout";
import { maskEmail } from "./mask-email";

interface LettreAlert {
  email: string;
  firstName?: string;
  /** Formulaire d'où vient la demande. */
  origin: string;
  /** Motif rendu par `upsertSubscriber`. */
  reason?: string;
  /** MailerLite ne veut pas de cette adresse (voir `UpsertResult.refused`). */
  refused?: boolean;
}

const COPY = {
  down: {
    subject: "Lettre : à inscrire à la main",
    body: "<strong>Cette personne a demandé la lettre, MailerLite ne l'a pas enregistrée.</strong> À ajouter à la main au groupe de la lettre.",
  },
  refused: {
    subject: "Lettre : adresse refusée, lui écrire d'abord",
    body: "<strong>MailerLite refuse cette adresse : ne pas la réinscrire sans réponse de la personne.</strong> Elle s'est peut-être désinscrite, et quelqu'un d'autre a pu saisir son adresse.",
  },
} as const;

export async function sendLettreAlert({ email, firstName, origin, reason = "motif inconnu", refused = false }: LettreAlert): Promise<void> {
  const { subject, body } = refused ? COPY.refused : COPY.down;
  const rows = [
    ["Adresse", email],
    ["Prénom", firstName || "non donné"],
    ["Origine", origin],
    ["Motif", reason],
  ]
    .map(([label, value]) => `<tr><td style="padding:4px 12px 4px 0;color:#6b6b6b;vertical-align:top">${label}</td><td style="padding:4px 0">${escapeHtml(value)}</td></tr>`)
    .join("");
  try {
    await sendEmail({
      to: EMAIL_INTERNAL_TO,
      subject: `${subject} · ${email}`,
      html: `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.5;color:#1d1d1b">
<p>${body}</p>
<table style="border-collapse:collapse">${rows}</table>
</div>`,
      replyTo: email,
      tags: [
        { name: "event", value: "lettre_a_inscrire" },
        { name: "kind", value: "internal" },
      ],
    });
  } catch (err) {
    console.error(`[lettre] alerte à l'équipe non envoyée (${origin}, ${maskEmail(email)})`, err);
  }
}
