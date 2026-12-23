/**
 * Alerte interne « Lettre : à inscrire à la main ». Une personne a demandé la lettre et MailerLite ne
 * l'a pas enregistrée : l'équipe l'ajoute elle-même. L'échec de cette alerte se lit dans le journal,
 * il ne fait jamais échouer la demande qui l'a déclenchée.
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
}

export async function sendLettreAlert({ email, firstName, origin, reason = "motif inconnu" }: LettreAlert): Promise<void> {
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
      subject: `Lettre : à inscrire à la main · ${email}`,
      html: `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.5;color:#1d1d1b">
<p><strong>Cette personne a demandé la lettre, MailerLite ne l'a pas enregistrée.</strong> À ajouter à la main au groupe de la lettre.</p>
<table style="border-collapse:collapse">${rows}</table>
</div>`,
      replyTo: email,
      tags: [
        { name: "event", value: "lettre_a_inscrire" },
        { name: "kind", value: "internal" },
      ],
    });
  } catch (err) {
    console.error(`[lettre] alerte « à inscrire à la main » non envoyée (${origin}, ${maskEmail(email)})`, err);
  }
}
