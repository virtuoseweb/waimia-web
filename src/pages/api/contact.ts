/**
 * API · POST /api/contact
 * Form contact → 2 emails (client confirmation + équipe alert). La demande est reçue dès que
 * l'alerte à l'équipe est partie : rien d'autre (accusé, audience, lettre) ne la fait échouer.
 */
import type { APIRoute } from "astro";
import { sendEmail, EMAIL_INTERNAL_TO, emitEvent } from "../../lib/resend";
import { upsertSubscriber } from "../../lib/mailerlite";
import { sendLettreAlert } from "../../lib/lettre-alert";
import { maskEmail } from "../../lib/mask-email";
import { answerForm } from "../../lib/native-form";
import ContactConfirmation, { contactSubject } from "../../lib/emails/ContactConfirmation";
import InternalLeadAlert, { internalLeadSubject } from "../../lib/emails/InternalLeadAlert";
import { z } from "zod";
import { hasTiming, isBotSubmission } from "../../lib/honeypot";
import { sendSuspectAlert } from "../../lib/suspect-alert";
import { isValidPhone } from "../../lib/phone";
import { SITE } from "../../site.config";
import { BesoinSchema, BudgetSchema, LettreSchema, libelleBesoin, libelleBudget } from "../../data/contact-choices";
import { LeadSourceSchema, leadAttribution, leadCanalTag, leadSourceLog, leadSourceRows, refererPath } from "../../lib/lead-source";

export const prerender = false;

const _rl = new Map<string, { n: number; resetAt: number }>();

function rateOk(ip: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const e = _rl.get(ip);
  if (!e || e.resetAt < now) { _rl.set(ip, { n: 1, resetAt: now + windowMs }); return true; }
  if (e.n >= max) return false;
  e.n++;
  return true;
}

const MSGS = {
  fr: {
    missing_email: "Email manquant ou invalide.",
    missing_fields: "Champs requis manquants.",
    invalid_email: "Cette adresse e-mail n'est pas valide : vérifiez les accents et les espaces.",
    invalid_request: "Requête invalide.",
    send_failed: "Erreur lors de l'envoi. Veuillez réessayer.",
    too_many_requests: "Trop de tentatives. Veuillez patienter.",
    invalid_body: "Corps de la requête invalide.",
    not_configured: `Le formulaire est indisponible pour le moment. Écrivez-nous à ${SITE.email}.`,
    received: "Votre message est bien arrivé. Nous vous répondons par e-mail, sous 24 h ouvrées.",
  },
  en: {
    missing_email: "Missing or invalid email.",
    missing_fields: "Required fields missing.",
    invalid_email: "Invalid email address.",
    invalid_request: "Invalid request.",
    send_failed: "Send error. Please try again.",
    too_many_requests: "Too many attempts. Please wait.",
    invalid_body: "Invalid request body.",
    not_configured: `The form is unavailable right now. Write to ${SITE.email}.`,
    received: "Your message has arrived. We will reply by email within 24 business hours.",
  },
} as const;

type Lang = keyof typeof MSGS;
type MsgKey = keyof typeof MSGS.fr;
function msg(key: MsgKey, lang: Lang = "fr"): string {
  return (MSGS[lang] ?? MSGS.fr)[key];
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": SITE.url,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
} as const;

/** Une saisie vide vaut « absent » : un formulaire envoyé sans JavaScript poste aussi ses champs vides. */
const facultatif = <T extends z.ZodTypeAny>(champ: T) =>
  z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), champ.optional());

const ContactSchema = z.object({
  email: z.string().email(),
  /**
   * Seul l'e-mail est obligatoire ici. L'ancien formulaire demande encore le nom, le téléphone et le
   * message (`required` dans la page) ; ceux du nouveau design n'ont que l'e-mail et l'entreprise.
   */
  name: facultatif(z.string().trim().max(100)),
  brief: facultatif(z.string().max(5000)),
  /** Téléphone : s'il est donné, 9 à 15 chiffres (cf lib/phone.ts). */
  phone: facultatif(z.string().trim().max(30).refine(isValidPhone)),
  /** Ce que la personne a choisi sur une page de campagne : une tâche, un défaut à régler. */
  tache: facultatif(z.string().trim().max(200)).catch(undefined),
  company: z.string().max(100).optional(),
  role: z.string().max(100).optional(),
  /** Objet choisi dans le formulaire (audit, projet, formation, autre). */
  subject: z.enum(["audit", "projet", "formation", "autre"]).optional(),
  /** Besoin et budget : choix fermés facultatifs (src/data/contact-choices.ts), hors liste = ignoré. */
  besoin: BesoinSchema,
  budget: BudgetSchema,
  /** Case facultative : recevoir aussi la lettre. */
  newsletter: LettreSchema,
  /** Paramètres d'URL d'origine (?offer=…&intent=…), slugs uniquement. */
  offer: z.string().regex(/^[a-z0-9-]{1,60}$/).optional().or(z.literal("")),
  intent: z.string().regex(/^[a-z0-9-]{1,40}$/).optional().or(z.literal("")),
  lang: z.enum(["fr", "en"]).optional().default("fr"),
  /** Provenance tenue en mémoire par le navigateur (src/lib/lead-source.ts). */
  source: LeadSourceSchema,
});

const handle = async (request: Request): Promise<Response> => {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS_HEADERS });
  if (request.method !== "POST") {
    return new Response(null, { status: 405, headers: { Allow: "POST" } });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? request.headers.get("cf-connecting-ip") ?? "unknown";
  if (!rateOk(ip, 3, 5 * 60 * 1000)) {
    return Response.json({ ok: false, error: msg("too_many_requests") }, { status: 429, headers: CORS_HEADERS });
  }

  let rawPayload: unknown;
  try {
    const ct = request.headers.get("content-type") ?? "";
    if (ct.includes("application/json")) {
      rawPayload = await request.json();
    } else {
      const fd = await request.formData();
      rawPayload = Object.fromEntries(fd.entries());
    }
  } catch {
    return Response.json({ ok: false, error: msg("invalid_body") }, { status: 400, headers: CORS_HEADERS });
  }

  const rawLang: Lang = (rawPayload as Record<string, unknown> | null)?.lang === "en" ? "en" : "fr";

  // Anti-robots (champ piège `website`, soumission trop rapide ou sans horodatage `_t`) : faux
  // succès, AVANT toute validation et tout e-mail au visiteur. La demande part quand même à
  // l'équipe, marquée [Suspect] : une vraie personne n'est jamais perdue en silence. Si cette alerte
  // ne part pas, la demande n'est nulle part : on répond une erreur.
  if (isBotSubmission(rawPayload) || !hasTiming(rawPayload)) {
    if (await sendSuspectAlert("contact", rawPayload)) return Response.json({ ok: true }, { status: 200, headers: CORS_HEADERS });
    return Response.json({ ok: false, code: "send_failed", error: msg("send_failed", rawLang) }, { status: 500, headers: CORS_HEADERS });
  }

  const parsed = ContactSchema.safeParse(rawPayload);
  if (!parsed.success) {
    const fields = [...new Set(parsed.error.issues.map((i) => String(i.path[0])))];
    // L'adresse est le seul champ obligatoire : la page la marque et y ramène le visiteur.
    const code = fields.includes("email") ? "invalid_email" : "invalid_fields";
    return Response.json(
      { ok: false, code, fields, error: msg(code === "invalid_email" ? code : "missing_fields", rawLang) },
      { status: 400, headers: CORS_HEADERS },
    );
  }
  const { email, lang, name, brief, phone, tache, company, role, subject, besoin, budget, newsletter, offer, intent, source } = parsed.data;
  const optIn = Boolean(newsletter);
  const page = refererPath(request);
  const details = [
    ...(subject ? [{ label: "Objet", value: subject }] : []),
    ...(besoin ? [{ label: "Besoin", value: libelleBesoin(besoin) ?? besoin }] : []),
    ...(budget ? [{ label: "Budget", value: libelleBudget(budget) ?? budget }] : []),
    ...(offer ? [{ label: "Offre (URL)", value: offer }] : []),
    ...(intent ? [{ label: "Intention (URL)", value: intent }] : []),
    ...(tache ? [{ label: "Point de départ choisi", value: tache, emphasis: true }] : []),
    ...(name ? [{ label: "Nom", value: name }] : []),
    ...(phone ? [{ label: "Téléphone", value: phone, emphasis: true }] : []),
    { label: "Lettre mensuelle", value: optIn ? "inscription demandée" : "non (ne pas ajouter à une liste)" },
    ...leadSourceRows(source, page),
  ];
  const firstName = name?.split(" ")[0] ?? undefined;
  try {
    // L'équipe d'abord : le visiteur ne reçoit un accusé que si sa demande est arrivée.
    const internal = await sendEmail({
      to: EMAIL_INTERNAL_TO,
      subject: internalLeadSubject(subject ? `contact ${subject}` : "contact", email),
      replyTo: email,
      html: InternalLeadAlert({
        source: "contact",
        email,
        company,
        role,
        brief,
        details,
        tags: [subject, offer].filter((t): t is string => Boolean(t)),
      }),
      tags: [
        { name: "event", value: "contact_submitted" },
        { name: "kind", value: "internal" },
        leadCanalTag(source),
      ],
    });
    // Pas de clé d'envoi : la demande n'a atteint personne. On le dit, pas de faux succès.
    if (internal.skipped) {
      console.error("[api/contact] RESEND_API_KEY absente : demande non transmise");
      return Response.json(
        { ok: false, code: "email_not_configured", error: msg("not_configured", lang) },
        { status: 503, headers: CORS_HEADERS },
      );
    }
    // L'équipe a la demande : un accusé refusé au visiteur ne la fait pas passer pour perdue. La page de
    // remerciement annonce cet accusé : sans lui, le visiteur lit une phrase exacte à la place.
    let acknowledged = true;
    try {
      await sendEmail({
        to: email,
        subject: contactSubject(),
        html: ContactConfirmation({ firstName, brief, tache }),
        tags: [{ name: "event", value: "contact_submitted" }],
        replyTo: EMAIL_INTERNAL_TO,
      });
    } catch (err) {
      acknowledged = false;
      console.error(`[api/contact] accusé non envoyé au visiteur (${maskEmail(email)})`, err);
    }
    // Audience et lettre : UNIQUEMENT si la case a été cochée. La demande est déjà partie : un échec
    // ici ne la fait jamais passer pour perdue. L'équipe reçoit l'adresse à inscrire à la main.
    if (optIn) {
      const [, subscriber] = await Promise.all([
        emitEvent("contact_submitted", { email, firstName, ...leadAttribution(source) }),
        upsertSubscriber({
          email,
          name: firstName,
          fields: {
            ...(company ? { company } : {}),
            ...(role ? { role } : {}),
          },
          // Groupe MailerLite « newsletter » (le même que /api/newsletter) : le consentement porte sur la lettre.
          groups: ["114701253078942792"],
        }),
      ]);
      if (!subscriber.ok) await sendLettreAlert({ email, firstName, origin: "formulaire de contact", reason: subscriber.reason, refused: subscriber.refused });
    }
    console.log(JSON.stringify({ ts: new Date().toISOString(), action: "contact_submitted", ...leadSourceLog(source, page), ip, email: maskEmail(email) }));
    return Response.json(
      acknowledged ? { ok: true, redirect: "/bienvenue/contact" } : { ok: true, message: msg("received", lang) },
      { status: 200, headers: CORS_HEADERS },
    );
  } catch (err) {
    console.error("[api/contact] error", err);
    return Response.json({ ok: false, error: msg("send_failed", lang) }, { status: 500, headers: CORS_HEADERS });
  }
};

// Bug @astrojs/vercel@10 adapter : `export const POST` exclu du bundle SSR
// monorepo. Workaround validé empiriquement : utiliser `ALL` + dispatch
// méthode interne. Cf docs/known-issues.md #1. Reverser en POST direct
// quand le bug upstream sera fixé.
// Sans JavaScript, la demande part en [Suspect], donc sans accusé : le visiteur lit une phrase exacte,
// pas la page de remerciement qui annonce un e-mail.
export const ALL: APIRoute = ({ request }) =>
  answerForm(request, handle, (body, lang) => (body.redirect ? { redirect: body.redirect } : { message: msg("received", lang) }));
