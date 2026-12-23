/**
 * API · POST /api/newsletter
 * Inscription à la lettre (MailerLite), puis e-mail de bienvenue et audience Resend. Rien n'est
 * confirmé, ni à l'écran ni par e-mail, tant que MailerLite n'a pas enregistré l'adresse.
 */
import type { APIRoute } from "astro";
import { sendEmail, emitEvent, resendApiKey } from "../../lib/resend";
import { upsertSubscriber } from "../../lib/mailerlite";
import WelcomeNewsletter from "../../lib/emails/WelcomeNewsletter";
import { z } from "zod";
import { LeadSourceSchema, leadAttribution, leadCanalTag, leadSourceLog, refererPath } from "../../lib/lead-source";
import { isBotSubmission } from "../../lib/honeypot";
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
    invalid_request: "Requête invalide.",
    send_failed: "Erreur lors de l'envoi. Veuillez réessayer.",
    too_many_requests: "Trop de tentatives. Veuillez patienter.",
    invalid_body: "Corps de la requête invalide.",
    not_configured: `L'inscription est indisponible pour le moment. Écrivez-nous à ${SITE.email}.`,
    subscription_failed: `Votre inscription n'a pas été enregistrée. Réessayez dans quelques minutes, ou écrivez-nous à ${SITE.email}.`,
  },
  en: {
    missing_email: "Missing or invalid email.",
    missing_fields: "Required fields missing.",
    invalid_email: "Invalid email address.",
    invalid_request: "Invalid request.",
    send_failed: "Send error. Please try again.",
    too_many_requests: "Too many attempts. Please wait.",
    invalid_body: "Invalid request body.",
    not_configured: `Signup is unavailable right now. Write to ${SITE.email}.`,
    subscription_failed: `Your subscription was not saved. Try again in a few minutes, or write to ${SITE.email}.`,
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

const NewsletterSchema = z.object({
  email: z.string().email(),
  lang: z.enum(["fr", "en"]).optional().default("fr"),
  website: z.string().optional(),
  /** Provenance tenue en mémoire par le navigateur (src/lib/lead-source.ts). */
  source: LeadSourceSchema,
});

// Workaround bug @astrojs/vercel@10 (POST exclu du bundle). Cf known-issues #1.
export const ALL: APIRoute = async ({ request }) => {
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

  // Anti-robots (champ piège `website`, soumission trop rapide `_t`) : faux succès silencieux,
  // AVANT toute validation, tout e-mail et tout appel externe.
  if (isBotSubmission(rawPayload)) {
    return Response.json({ ok: true }, { status: 200, headers: CORS_HEADERS });
  }

  const parsed = NewsletterSchema.safeParse(rawPayload);
  if (!parsed.success) {
    const rawLang = (rawPayload as Record<string, string>).lang === "en" ? "en" : "fr";
    return Response.json(
      { ok: false, error: msg("invalid_email", rawLang as Lang) },
      { status: 400, headers: CORS_HEADERS },
    );
  }
  const { email, lang, website, source } = parsed.data;
  // Honeypot : un bot a rempli le champ caché → faux succès silencieux
  if (website) {
    return Response.json({ ok: true }, { status: 200, headers: CORS_HEADERS });
  }
  const { firstName } = rawPayload as Record<string, string>;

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
    if (subscriber.skipped) {
      console.error("[api/newsletter] MAILERLITE_API_KEY absente : inscription non traitée");
      return Response.json(
        { ok: false, code: "newsletter_not_configured", error: msg("not_configured", lang) },
        { status: 503, headers: CORS_HEADERS },
      );
    }
    if (!subscriber.ok) {
      return Response.json(
        { ok: false, code: "subscription_failed", error: msg("subscription_failed", lang) },
        { status: 502, headers: CORS_HEADERS },
      );
    }
    await sendEmail({
      to: email,
      subject: "Bienvenue · Waimia",
      html: WelcomeNewsletter({ firstName }),
      tags: [{ name: "event", value: "newsletter_signup" }, leadCanalTag(source)],
    });
    await emitEvent("contact_submitted", { email, firstName, ...leadAttribution(source) });
    const maskedEmail = email.replace(/(?<=.{3}).(?=.*@)/g, "*");
    console.log(JSON.stringify({ ts: new Date().toISOString(), action: "newsletter_signup", ...leadSourceLog(source, refererPath(request)), ip, email: maskedEmail }));
    return Response.json({
      ok: true,
      redirect: lang === "en" ? "/en/bienvenue/newsletter" : "/bienvenue/newsletter",
    }, { status: 200, headers: CORS_HEADERS });
  } catch (err) {
    console.error("[api/newsletter] error", err);
    return Response.json({ ok: false, error: msg("send_failed", lang) }, { status: 500, headers: CORS_HEADERS });
  }
};
