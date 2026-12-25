/**
 * API · POST /api/newsletter
 * Inscription à la lettre (MailerLite), puis e-mail de bienvenue et audience Resend. Rien n'est
 * confirmé, ni à l'écran ni par e-mail, tant que MailerLite n'a pas enregistré l'adresse.
 * Demande écartée par l'anti-robot, ou sans JavaScript (horodatage `_t` vide) : personne n'est inscrit,
 * et la réponse le dit.
 */
import type { APIRoute } from "astro";
import { sendEmail, emitEvent, resendApiKey } from "../../lib/resend";
import { upsertSubscriber } from "../../lib/mailerlite";
import { sendLettreAlert } from "../../lib/lettre-alert";
import { maskEmail } from "../../lib/mask-email";
import { answerForm } from "../../lib/native-form";
import WelcomeNewsletter, { welcomeSubject } from "../../lib/emails/WelcomeNewsletter";
import { z } from "zod";
import { LeadSourceSchema, leadAttribution, leadCanalTag, leadSourceLog, refererPath } from "../../lib/lead-source";
import { hasTiming, isBotSubmission } from "../../lib/honeypot";
import { SITE } from "../../site.config";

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
    invalid_email: "Email invalide.",
    invalid_first_name: "Prénom invalide.",
    invalid_request: "Requête invalide.",
    send_failed: "Erreur lors de l'envoi. Veuillez réessayer.",
    too_many_requests: "Trop de tentatives. Veuillez patienter.",
    invalid_body: "Corps de la requête invalide.",
    not_configured: `L'inscription est indisponible pour le moment. Écrivez-nous à ${SITE.email}.`,
    subscription_failed: `Votre inscription n'a pas été enregistrée. Réessayez dans quelques minutes, ou écrivez-nous à ${SITE.email}.`,
    not_saved: `Nous n'avons pas pu enregistrer cette adresse. Écrivez-nous à ${SITE.email} et nous l'ajoutons à la main.`,
    confirm_pending: "Un e-mail de confirmation vous attend dans votre boîte. Cliquez sur son lien pour recevoir la lettre.",
    welcome_not_sent: "Vous êtes inscrit·e. L'e-mail de bienvenue n'est pas parti, la prochaine lettre arrivera normalement.",
  },
  en: {
    missing_email: "Missing or invalid email.",
    missing_fields: "Required fields missing.",
    invalid_email: "Invalid email address.",
    invalid_first_name: "Invalid first name.",
    invalid_request: "Invalid request.",
    send_failed: "Send error. Please try again.",
    too_many_requests: "Too many attempts. Please wait.",
    invalid_body: "Invalid request body.",
    not_configured: `Signup is unavailable right now. Write to ${SITE.email}.`,
    subscription_failed: `Your subscription was not saved. Try again in a few minutes, or write to ${SITE.email}.`,
    not_saved: `We could not save this address. Write to ${SITE.email} and we will add it by hand.`,
    confirm_pending: "A confirmation email is waiting in your inbox. Click its link to receive the newsletter.",
    welcome_not_sent: "You are subscribed. The welcome email was not sent; the next newsletter will arrive as usual.",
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

/** Repris dans l'e-mail de bienvenue. Ni adresse (e-mail, lien, domaine nu), ni chevron, ni saut de ligne. */
const FIRST_NAME = /^(?!.*(?:@|:\/\/|[\p{L}\p{N}-]\.\p{L}{2}))[^<>\p{Cc}\p{Zl}\p{Zp}]*$/u;

const NewsletterSchema = z.object({
  email: z.string().email(),
  firstName: z.string().trim().max(80).regex(FIRST_NAME).optional(),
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
  if (!rateOk(ip, 5, 10 * 60 * 1000)) {
    return Response.json({ ok: false, error: msg("too_many_requests") }, { status: 429, headers: CORS_HEADERS });
  }

  let rawPayload: unknown;
  try {
    const ct = request.headers.get("content-type") ?? "";
    rawPayload = ct.includes("application/json")
      ? await request.json()
      : Object.fromEntries(await request.formData());
  } catch {
    return Response.json({ ok: false, error: msg("invalid_body") }, { status: 400, headers: CORS_HEADERS });
  }

  // Anti-robots, AVANT toute validation, tout e-mail et tout appel externe. Personne n'est inscrit, et
  // la réponse le dit : derrière une demande écartée il y a parfois une vraie personne, qui attendrait
  // une lettre qui ne viendra pas.
  const rawLang: Lang = (rawPayload as Record<string, unknown> | null)?.lang === "en" ? "en" : "fr";
  // Champ piège `website` rempli (parfois par le navigateur), ou envoi en moins de 2 s : un nouvel essai peut passer.
  if (isBotSubmission(rawPayload)) {
    return Response.json({ ok: false, code: "subscription_failed", error: msg("subscription_failed", rawLang) }, { status: 400, headers: CORS_HEADERS });
  }
  // Pas d'horodatage : robot qui écrit à la route, ou navigateur sans JavaScript.
  if (!hasTiming(rawPayload)) {
    return Response.json({ ok: false, code: "not_saved", error: msg("not_saved", rawLang) }, { status: 400, headers: CORS_HEADERS });
  }

  const parsed = NewsletterSchema.safeParse(rawPayload);
  if (!parsed.success) {
    const key = parsed.error.issues[0].path[0] === "firstName" ? "invalid_first_name" : "invalid_email";
    return Response.json({ ok: false, error: msg(key, rawLang) }, { status: 400, headers: CORS_HEADERS });
  }
  const { email, firstName, lang, source } = parsed.data;

  // Pas de clé d'envoi : rien ne partirait. Réponse honnête, pas de faux succès, pas d'inscription.
  if (!resendApiKey()) {
    console.error("[api/newsletter] RESEND_API_KEY absente : inscription non traitée");
    return Response.json(
      { ok: false, code: "email_not_configured", error: msg("not_configured", lang) },
      { status: 503, headers: CORS_HEADERS },
    );
  }

  try {
    // L'inscription d'abord (une adresse déjà inscrite est un succès) : l'e-mail de bienvenue l'affirme.
    const subscriber = await upsertSubscriber({ email, name: firstName, groups: ["114701253078942792"] });
    // Non enregistrée : l'équipe reçoit toujours l'adresse et le motif, sans quoi une panne ne se
    // verrait qu'à l'écran du visiteur.
    if (!subscriber.ok) {
      await sendLettreAlert({ email, firstName, origin: "formulaire de la lettre", reason: subscriber.reason, refused: subscriber.refused });
      if (subscriber.skipped) {
        console.error("[api/newsletter] MAILERLITE_API_KEY absente : inscription non traitée");
        return Response.json(
          { ok: false, code: "newsletter_not_configured", error: msg("not_configured", lang) },
          { status: 503, headers: CORS_HEADERS },
        );
      }
      // Ancien désabonné, adresse invalide : réessayer n'y changerait rien. La phrase ne dit rien de l'adresse.
      if (subscriber.refused) {
        return Response.json({ ok: false, code: "not_saved", error: msg("not_saved", lang) }, { status: 422, headers: CORS_HEADERS });
      }
      return Response.json(
        { ok: false, code: "subscription_failed", error: msg("subscription_failed", lang) },
        { status: 502, headers: CORS_HEADERS },
      );
    }
    console.log(JSON.stringify({ ts: new Date().toISOString(), action: "newsletter_signup", status: subscriber.status, ...leadSourceLog(source, refererPath(request)), ip, email: maskEmail(email) }));
    // Double consentement : MailerLite attend le clic de la personne. Rien n'affirme qu'elle est inscrite.
    if (subscriber.status === "unconfirmed") {
      return Response.json({ ok: true, message: msg("confirm_pending", lang) }, { status: 200, headers: CORS_HEADERS });
    }
    let welcomed = true;
    try {
      await sendEmail({
        to: email,
        subject: welcomeSubject(),
        html: WelcomeNewsletter({ firstName }),
        tags: [{ name: "event", value: "newsletter_signup" }, leadCanalTag(source)],
      });
    } catch (err) {
      welcomed = false;
      console.error(`[api/newsletter] inscription enregistrée, bienvenue non envoyée (${maskEmail(email)})`, err);
    }
    await emitEvent("contact_submitted", { email, firstName, ...leadAttribution(source) });
    return Response.json(
      welcomed ? { ok: true, redirect: "/bienvenue/newsletter" } : { ok: true, message: msg("welcome_not_sent", lang) },
      { status: 200, headers: CORS_HEADERS },
    );
  } catch (err) {
    console.error("[api/newsletter] error", err);
    return Response.json({ ok: false, error: msg("send_failed", lang) }, { status: 500, headers: CORS_HEADERS });
  }
};

// Workaround bug @astrojs/vercel@10 (POST exclu du bundle). Cf known-issues #1.
export const ALL: APIRoute = ({ request }) => answerForm(request, handle, () => ({ redirect: "/bienvenue/newsletter" }));
