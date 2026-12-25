/**
 * Logique de POST /api/lead-magnet, sans dépendance à Astro (testable sous node :
 * scripts/tests/lead-magnet-delivery.test.mjs).
 *
 * Principes (décision Simon, 5 octobre 2026) :
 *  - ressources VERROUILLÉES : l'e-mail est obligatoire, le fichier n'est JAMAIS servi par le
 *    site (aucune URL publique) ; il part uniquement en PIÈCE JOINTE Resend, ce qui prouve
 *    aussi que l'adresse est réelle ;
 *  - jamais de faux succès : sans clé Resend → 503 `email_not_configured` ; échec Resend → 502
 *    `send_failed` ; fichier absent → 503 `resource_unavailable` (le chemin n'est écrit que
 *    dans le log serveur, jamais dans la réponse) ;
 *  - outils gratuits (diagnostic, calculateur) : champ `result` = réponses BRUTES, validées
 *    strictement (lead-tools/schema.ts) puis RECALCULÉES ici ; rapport PDF (src/lib/pdf) joint
 *    au visiteur ET à l'alerte interne, renvoyé en base64 (`pdf`) pour téléchargement immédiat,
 *    jamais stocké. Échec du PDF : e-mail sans pièce jointe, alerte marquée, `pdf: null` + `warning`
 *    (décision Simon, 11 octobre 2026) ;
 *  - honeypot `website`, soumission trop rapide ou sans horodatage : faux succès, AVANT toute
 *    validation, lecture de fichier ou e-mail au visiteur ; la demande part à l'équipe en [Suspect],
 *    et si cette alerte ne part pas, la réponse est une erreur ;
 *  - une fois le fichier livré, un échec de l'audience ou de la lettre ne le fait jamais passer pour
 *    perdu : l'équipe reçoit l'adresse à inscrire à la main.
 *
 * Lecture des fichiers privés (fonction Vercel). Les fichiers de `private/telechargements/`
 * sont déclarés à la fonction par `adapter: vercel({ includeFiles })` (astro.config.mjs) :
 * @astrojs/vercel 10.0.8 les copie dans `.vercel/output/functions/*.func/` en conservant leur
 * place relative à la racine du dépôt (nft.js : copyFilesToFolder + ancêtre commun).
 * On cherche donc le fichier (1) depuis `process.cwd()` (racine de la fonction sur Vercel),
 * puis (2) en remontant depuis `import.meta.url` (repli recommandé par la doc du runtime :
 * le module bundlé vit sous dist/server/). PROUVÉ en local : lecture depuis le dépôt, test
 * node. À PROUVER sur une preview Vercel (GF-1) : lequel des deux chemins répond en runtime.
 */
import { readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";
import { sendEmail, cancelEmail, EMAIL_INTERNAL_TO, emitEvent } from "./resend";
import { isPersonalMailbox, RELANCE_DELAY_MS, refusUrl, relanceEnabled } from "./relance";
import RelanceJ3, { relanceHeaders, relanceSubject } from "./emails/RelanceJ3";
import { upsertSubscriber } from "./mailerlite";
import { sendLettreAlert } from "./lettre-alert";
import { maskEmail } from "./mask-email";
import { hasTiming, isBotSubmission } from "./honeypot";
import { sendSuspectAlert } from "./suspect-alert";
import { isValidPhone } from "./phone";
import LeadMagnetDelivery, { deliverySubject, type DeliveryFile } from "./emails/LeadMagnetDelivery";
import { texteRapport } from "./emails/rapports";
import InternalLeadAlert, { internalLeadSubject } from "./emails/InternalLeadAlert";
import { SITE } from "../site.config";
import { LEAD_MAGNETS, AUDIT_BOOKING_HREF, type LeadMagnetEntry } from "../data/conversion";
import { ENVOIS, PAGES_PDF } from "../data/ressources-envoi.generated";
import { computeLeadTool, type LeadToolPayload, type LeadToolResult } from "./lead-tools";
import { LeadToolPayloadSchema } from "./lead-tools/schema";
import { LeadSourceSchema, leadAttribution, leadCanalTag, leadSourceLog, leadSourceRows } from "./lead-source";
import { digestLeadTool, gmailComposeUrl, replyDraft } from "./lead-tools/digest";
import { renderLeadToolPdf } from "./pdf";

export const MSGS = {
  fr: {
    invalid_email: "Cette adresse e-mail n'est pas valide : vérifiez les accents et les espaces.",
    invalid_request: "Requête invalide.",
    send_failed: "Erreur lors de l'envoi. Veuillez réessayer.",
    too_many_requests: "Trop de tentatives. Veuillez patienter.",
    invalid_body: "Corps de la requête invalide.",
    not_configured: `L'envoi d'e-mail est indisponible pour le moment. Écrivez-nous à ${SITE.email}.`,
    resource_unavailable: `Ce fichier est momentanément indisponible. Écrivez-nous à ${SITE.email}, nous vous l'envoyons.`,
    invalid_result: "Les réponses envoyées sont incomplètes ou hors limites. Vérifiez le formulaire et réessayez.",
    invalid_fields: "Un champ est invalide (entreprise trop longue ou téléphone mal formé).",
    received: "Votre demande est bien arrivée, mais l'envoi automatique n'a pas pu se faire. Nous vous répondons par e-mail.",
  },
  en: {
    invalid_email: "Invalid email address.",
    invalid_request: "Invalid request.",
    send_failed: "Send error. Please try again.",
    too_many_requests: "Too many attempts. Please wait.",
    invalid_body: "Invalid request body.",
    not_configured: `Email delivery is unavailable right now. Write to ${SITE.email}.`,
    resource_unavailable: `This file is temporarily unavailable. Write to ${SITE.email} and we will send it to you.`,
    invalid_result: "The answers sent are incomplete or out of range. Check the form and try again.",
    invalid_fields: "A field is invalid (company too long or malformed phone).",
    received: "Your request has arrived, but the automatic delivery could not run. We will reply by email.",
  },
} as const;

export type Lang = keyof typeof MSGS;
export type MsgKey = keyof typeof MSGS.fr;
export function msg(key: MsgKey, lang: Lang = "fr"): string {
  return (MSGS[lang] ?? MSGS.fr)[key];
}

const SummaryLineSchema = z.object({
  label: z.string().min(1).max(120),
  value: z.string().max(400),
});

/** Champ texte facultatif : une saisie vide vaut « absent ». */
const optionalText = <T extends z.ZodTypeAny>(inner: T) =>
  z.preprocess((v) => (typeof v === "string" && v.trim() === "" ? undefined : v), inner.optional());

/** Case à cocher : booléen (JSON des scripts) ou « on » (formulaire envoyé sans JavaScript). */
const CheckboxSchema = z.union([z.boolean(), z.literal("on"), z.literal("true")]).optional();

export const LeadMagnetSchema = z.object({
  email: z.string().email().max(200),
  slug: z.string().min(1).max(100),
  /**
   * Formulaire à deux champs (décision D31 de Simon, 3 décembre 2026, qui remplace celle du
   * 15 novembre) : e-mail obligatoire, entreprise facultative, aucun blocage des adresses
   * personnelles. Prénom, nom et téléphone restent ACCEPTÉS, facultatifs : une page servie
   * depuis un cache avant le changement les envoie encore.
   */
  firstName: optionalText(z.string().trim().max(100)),
  lastName: optionalText(z.string().trim().max(100)),
  /** Facultatifs : téléphone (9 à 15 chiffres, cf lib/phone.ts) et entreprise. */
  phone: optionalText(z.string().trim().max(30).refine(isValidPhone)),
  company: optionalText(z.string().trim().max(100)),
  role: z.string().max(100).optional(),
  /** Résultats affichés à l'écran, recopiés dans l'e-mail (40 lignes max). */
  summary: z.array(SummaryLineSchema).max(40).optional(),
  /** Ligne courte pour l'alerte interne (ex. « Niveau 2 · 11/30 »). */
  headline: z.string().max(160).optional(),
  /** Case cochée par la personne : inscription à la lettre mensuelle (jamais par défaut). */
  newsletter: CheckboxSchema,
  /** Case de refus de la relance J+3 (rendue seulement si elle est active, jamais cochée d'avance). */
  no_followup: CheckboxSchema,
  lang: z.enum(["fr", "en"]).optional().default("fr"),
  /** Champ piège (honeypot) : vide pour un humain. Lu par isBotSubmission. */
  website: z.string().optional(),
  /**
   * Réponses BRUTES d'un outil gratuit (diagnostic, calculateur). Validées à part
   * (LeadToolPayloadSchema) pour renvoyer un code dédié ; le serveur recalcule tout.
   */
  result: z.unknown().optional(),
  /** Provenance tenue en mémoire par le navigateur (src/lib/lead-source.ts). */
  source: LeadSourceSchema,
});

export interface DeliveryDeps {
  /** Registre des ressources (défaut : LEAD_MAGNETS). */
  magnets?: Readonly<Record<string, LeadMagnetEntry>>;
  /** Racines où chercher `private/telechargements/…` (défaut : cwd puis ancêtres du module). */
  baseDirs?: string[];
  /** Horloge (tests du délai minimal). */
  now?: number;
  ip?: string;
  /** Page qui a envoyé le formulaire (en-tête Referer, même origine). */
  page?: string;
  /** Génération du rapport PDF (injectable pour tester l'échec). */
  renderPdf?: typeof renderLeadToolPdf;
}

export interface DeliveryResult {
  status: number;
  body: Record<string, unknown>;
}

/** Slugs des outils gratuits : leur contenu d'e-mail vient UNIQUEMENT du résultat recalculé. */
const TOOL_SLUGS = ["diagnostic-maturite-ia", "calculateur-roi-ia"] as const;

const PRIVATE_FILE_RE = /^private\/telechargements\/[A-Za-z0-9._-]+$/;
/** Plafond de sécurité sur la somme des fichiers (Resend : 40 Mo après Base64 ; Base64 = x1,33). */
const MAX_TOTAL_BYTES = 25 * 1024 * 1024;

function defaultBaseDirs(): string[] {
  const dirs: string[] = [];
  try {
    dirs.push(process.cwd());
  } catch {
    /* cwd indisponible : on passe au repli */
  }
  try {
    let dir = dirname(fileURLToPath(import.meta.url));
    for (let i = 0; i < 8; i++) {
      dirs.push(dir);
      const up = dirname(dir);
      if (up === dir) break;
      dir = up;
    }
  } catch {
    /* import.meta.url non fichier : seul cwd sera essayé */
  }
  return [...new Set(dirs)];
}

async function readPrivateFile(rel: string, baseDirs: string[]): Promise<Buffer | null> {
  if (!PRIVATE_FILE_RE.test(rel)) return null;
  for (const base of baseDirs) {
    try {
      return await readFile(resolve(join(base, rel)));
    } catch {
      /* essayer la racine suivante */
    }
  }
  return null;
}

export async function processLeadMagnet(rawPayload: unknown, deps: DeliveryDeps = {}): Promise<DeliveryResult> {
  // 1. Anti-robots : avant TOUT (validation, lecture de fichier, e-mail, appel externe).
  // Faux succès sans rien lire ni envoyer au visiteur ; l'équipe reçoit la demande en [Suspect].
  const rawLang = (rawPayload as Record<string, unknown> | null)?.lang === "en" ? "en" : "fr";
  if (isBotSubmission(rawPayload, deps.now) || !hasTiming(rawPayload)) {
    if (await sendSuspectAlert("lead-magnet", rawPayload, deps.now)) return { status: 200, body: { ok: true } };
    return { status: 502, body: { ok: false, code: "send_failed", error: msg("send_failed", rawLang) } };
  }

  // 2. Validation.
  const parsed = LeadMagnetSchema.safeParse(rawPayload);
  if (!parsed.success) {
    const fields = [...new Set(parsed.error.issues.map((i) => String(i.path[0])))];
    // L'e-mail garde la priorité : les deux formulaires clients testent ce code.
    if (fields.includes("email")) {
      return { status: 400, body: { ok: false, code: "invalid_email", error: msg("invalid_email", rawLang) } };
    }
    // Identité et téléphone : le client sait quel champ marquer (même forme que /api/contact).
    const identity = fields.filter((f) => ["firstName", "lastName", "phone", "company"].includes(f));
    if (identity.length > 0) {
      return { status: 400, body: { ok: false, code: "invalid_fields", fields: identity, error: msg("invalid_fields", rawLang) } };
    }
    return { status: 400, body: { ok: false, code: "invalid_request", error: msg("invalid_request", rawLang) } };
  }
  const { email, lang, slug, firstName, lastName, phone, company, role, summary, headline, source } = parsed.data;
  const fullName = [firstName, lastName].filter(Boolean).join(" ") || undefined;
  const optIn = Boolean(parsed.data.newsletter);
  // Pourquoi la relance J+3 ne suivra pas cette demande (dit dans l'alerte interne) : la personne l'a
  // refusée, ou son adresse est une messagerie personnelle, où il faudrait son accord préalable.
  const noFollowup = parsed.data.no_followup
    ? "Relance refusée au formulaire"
    : relanceEnabled() && isPersonalMailbox(email)
      ? "aucune relance, messagerie personnelle"
      : null;
  const magnets = deps.magnets ?? (LEAD_MAGNETS as Readonly<Record<string, LeadMagnetEntry>>);
  if (!Object.prototype.hasOwnProperty.call(magnets, slug)) {
    return { status: 400, body: { ok: false, code: "unknown_resource", error: msg("invalid_request", lang) } };
  }
  const magnet = magnets[slug];
  // Ce que l'e-mail dit du document : titre et promesse de sa couverture, texte, pages (français, comme les documents).
  const envoi = Object.prototype.hasOwnProperty.call(ENVOIS, slug) ? ENVOIS[slug] : undefined;

  // 2 bis. Résultat d'outil : validation stricte, puis recalcul serveur (jamais le score du client).
  // Pour un slug d'outil, `result` est OBLIGATOIRE : sans lui, `headline` et `summary` (écrits par le
  // client) passeraient dans l'alerte interne et l'e-mail visiteur. Même famille d'erreur que
  // « résultat invalide » (400 `invalid_result`).
  let toolResult: LeadToolResult | null = null;
  const isToolSlug = (TOOL_SLUGS as readonly string[]).includes(slug);
  if (isToolSlug && parsed.data.result === undefined) {
    return { status: 400, body: { ok: false, code: "invalid_result", error: msg("invalid_result", lang) } };
  }
  if (parsed.data.result !== undefined) {
    const r = LeadToolPayloadSchema.safeParse(parsed.data.result);
    if (!r.success) {
      return { status: 400, body: { ok: false, code: "invalid_result", error: msg("invalid_result", lang) } };
    }
    if (r.data.tool !== slug) {
      return { status: 400, body: { ok: false, code: "result_mismatch", error: msg("invalid_request", lang) } };
    }
    toolResult = computeLeadTool(r.data as LeadToolPayload);
  }

  // 3. Pièces jointes : lues AVANT d'envoyer quoi que ce soit.
  const baseDirs = deps.baseDirs ?? defaultBaseDirs();
  const attachments: (DeliveryFile & { content: string })[] = [];
  let total = 0;
  for (const att of magnet.attachments ?? []) {
    const buf = await readPrivateFile(att.file, baseDirs);
    if (!buf) {
      console.error("[lead-magnet] resource_unavailable : fichier introuvable", { slug, file: att.file });
      return { status: 503, body: { ok: false, code: "resource_unavailable", error: msg("resource_unavailable", lang) } };
    }
    total += buf.length;
    const fiche = envoi && att.filename.endsWith(".pdf")
      ? { pages: PAGES_PDF[slug as keyof typeof PAGES_PDF], ...(lang === "fr" ? { duree: envoi.duree, depart: envoi.depart } : {}) }
      : lang === "fr" ? { depart: att.depart } : {};
    attachments.push({ filename: att.filename, content: buf.toString("base64"), sizeBytes: buf.length, ...fiche });
  }
  if (total > MAX_TOTAL_BYTES) {
    console.error("[lead-magnet] resource_unavailable : pièces jointes trop lourdes", { slug, total });
    return { status: 503, body: { ok: false, code: "resource_unavailable", error: msg("resource_unavailable", lang) } };
  }

  // 3 bis. Rapport PDF de l'outil. Un échec n'est JAMAIS silencieux : l'e-mail part sans pièce
  // jointe et le dit, l'alerte interne l'indique en tête, la réponse porte `pdf: null` + `warning`.
  let report: { file: DeliveryFile; base64: string } | null = null;
  let pdfError: string | null = null;
  if (toolResult) {
    try {
      const render = deps.renderPdf ?? renderLeadToolPdf;
      const out = await render(toolResult, { email, date: new Date(deps.now ?? Date.now()), lang });
      report = { file: { filename: out.filename, sizeBytes: out.bytes.length, pages: out.pages, depart: out.depart }, base64: Buffer.from(out.bytes).toString("base64") };
    } catch (err) {
      pdfError = err instanceof Error ? err.message : String(err);
      console.error("[lead-magnet] PDF non généré", { slug, error: pdfError });
    }
  }
  const digest = toolResult ? digestLeadTool(toolResult) : null;
  const texte = toolResult ? texteRapport(toolResult) : null;

  const pageUrl = `${SITE.url}${magnet.path}`;
  const hasFiles = attachments.length > 0 || report !== null;
  const title = envoi?.titre ?? magnet.title;
  const texteEnvoi = lang === "fr" ? envoi?.email : undefined;
  const subject = texte?.objet ?? deliverySubject({ title, lang, hasFiles, email: texteEnvoi });

  // 3 ter. Relance J+3 : planifiée AVANT l'e-mail de livraison, car le lien de refus porte son id.
  // Refusée au formulaire, adresse personnelle, sans secret, ou si la planification échoue : ni
  // relance ni lien (jamais de faux succès).
  let relanceId: string | null = null;
  let refus: string | null = null;
  if (relanceEnabled() && !noFollowup) {
    try {
      const planned = await sendEmail({
        to: email,
        subject: relanceSubject(title, lang),
        html: RelanceJ3({ title, lang }),
        headers: relanceHeaders(),
        scheduledAt: new Date((deps.now ?? Date.now()) + RELANCE_DELAY_MS).toISOString(),
        tags: [
          { name: "event", value: "relance_j3" },
          { name: "magnet", value: slug },
        ],
      });
      if (!planned.skipped && planned.id) {
        relanceId = planned.id;
        refus = refusUrl(planned.id, lang);
      }
    } catch (err) {
      console.error("[lead-magnet] relance J+3 non planifiée", err);
    }
    if (relanceId && !refus) {
      await cancelEmail(relanceId);
      relanceId = null;
    }
  }
  const cancelRelance = async () => {
    if (relanceId) await cancelEmail(relanceId);
  };

  try {
    // 4. E-mail au visiteur d'abord : sans lui, rien d'autre ne part.
    const delivery = await sendEmail({
      to: email,
      subject,
      html: LeadMagnetDelivery({
        title,
        slug,
        firstName,
        promesse: lang === "fr" ? envoi?.promesse : undefined,
        email: texteEnvoi,
        pageUrl,
        attachments,
        lang,
        note: magnet.note?.[lang],
        summary: isToolSlug ? undefined : summary,
        auditUrl: `${SITE.url}${AUDIT_BOOKING_HREF}`,
        ...(refus ? { refusUrl: refus } : {}),
        ...(texte && digest
          ? {
              report: {
                texte,
                metrics: digest.metrics,
                ...(toolResult?.tool === "diagnostic-maturite-ia" ? { niveau: { n: toolResult.level.level, sur: toolResult.levels.length, nom: toolResult.level.name } } : {}),
                pdf: report?.file ?? null,
              },
            }
          : {}),
      }),
      ...(hasFiles
        ? {
            attachments: [
              ...attachments.map((a) => ({ filename: a.filename, content: a.content })),
              ...(report ? [{ filename: report.file.filename, content: report.base64 }] : []),
            ],
          }
        : {}),
      tags: [
        { name: "event", value: "lead_magnet_downloaded" },
        { name: "magnet", value: slug },
      ],
    });
    // Pas de clé d'envoi : rien n'est parti. On le dit, on n'affiche pas un succès.
    if (delivery.skipped) {
      console.error("[api/lead-magnet] RESEND_API_KEY absente : e-mail non envoyé", { slug });
      await cancelRelance();
      return { status: 503, body: { ok: false, code: "email_not_configured", error: msg("not_configured", lang) } };
    }

    // 5. Alerte interne (non bloquante : le visiteur a déjà son fichier).
    try {
      const receivedAt = new Intl.DateTimeFormat("fr-FR", {
        dateStyle: "full",
        timeStyle: "short",
        timeZone: "Europe/Paris",
      }).format(new Date(deps.now ?? Date.now()));
      const draft = toolResult ? replyDraft(toolResult) : null;
      await sendEmail({
        to: EMAIL_INTERNAL_TO,
        subject: internalLeadSubject(digest ? digest.toolLabel : slug, email, fullName),
        replyTo: email,
        html: InternalLeadAlert({
          source: "lead-magnet",
          email,
          name: fullName,
          phone,
          company,
          role,
          tags: [slug],
          toolLabel: digest ? digest.toolLabel : magnet.title,
          receivedAt,
          ...(toolResult && !report ? { warning: `PDF non généré : ${pdfError ?? "raison inconnue"}` } : {}),
          headline: digest?.headline ?? (isToolSlug ? undefined : headline),
          details: [
            { label: "Ressource", value: magnet.title },
            { label: "Lettre mensuelle", value: optIn ? "inscription demandée" : "non (ne pas ajouter à une liste)" },
            ...(noFollowup ? [{ label: "Suivi", value: noFollowup }] : []),
            ...(digest || isToolSlug ? [] : [...(headline ? [{ label: "Résultat", value: headline }] : []), ...(summary ?? [])]),
            ...leadSourceRows(source, deps.page),
          ],
          sections: digest?.sections,
          attachments: report ? [report.file.filename] : [],
          angle: digest?.angle,
          replyUrl: draft ? gmailComposeUrl(email, draft.subject, draft.paragraphs) : undefined,
        }),
        // Le rapport PDF de l'outil est joint à l'alerte (les fichiers statiques, connus, non).
        ...(report ? { attachments: [{ filename: report.file.filename, content: report.base64 }] } : {}),
        tags: [
          { name: "event", value: "lead_magnet_downloaded" },
          { name: "kind", value: "internal" },
          leadCanalTag(source),
        ],
      });
    } catch (err) {
      console.error("[api/lead-magnet] alerte interne non envoyée", err);
    }

    // 6. Audience et automatisations marketing : UNIQUEMENT si la case a été cochée. Le nom suit
    // l'adresse (personnalisation de la lettre) ; le téléphone ne quitte jamais l'alerte interne.
    let subscribed = false;
    if (optIn) {
      const [, subscriber] = await Promise.all([
        emitEvent("lead_magnet_downloaded", { email, firstName, slug, ...leadAttribution(source) }),
        // Groupe MailerLite « newsletter » (le même que /api/newsletter) : le consentement porte sur la lettre.
        upsertSubscriber({ email, name: firstName, fields: lastName ? { last_name: lastName } : undefined, groups: ["114701253078942792"] }),
      ]);
      subscribed = subscriber.ok;
      if (!subscriber.ok) await sendLettreAlert({ email, firstName, origin: `ressource ${slug}`, reason: subscriber.reason, refused: subscriber.refused });
    }
    console.log(
      JSON.stringify({ ts: new Date().toISOString(), action: "lead_magnet_delivered", slug, ...leadSourceLog(source, deps.page), ip: deps.ip, email: maskEmail(email), files: attachments.length + (report ? 1 : 0), pdf: toolResult ? Boolean(report) : undefined }),
    );
    return {
      status: 200,
      body: {
        ok: true,
        delivered: true,
        slug,
        attached: hasFiles,
        subscribed,
        relance: relanceId !== null,
        ...(toolResult
          ? {
              pdf: report ? { filename: report.file.filename, base64: report.base64 } : null,
              ...(report ? {} : { warning: "pdf_not_generated" }),
            }
          : {}),
      },
    };
  } catch (err) {
    console.error("[api/lead-magnet] error", err);
    await cancelRelance();
    return { status: 502, body: { ok: false, code: "send_failed", error: msg("send_failed", lang) } };
  }
}
