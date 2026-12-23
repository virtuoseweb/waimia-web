/**
 * Formulaire envoyé par le navigateur lui-même, sans JavaScript. Il affiche alors la réponse de la
 * route, et du JSON y est illisible. Cet envoi annonce `Accept: text/html` ; le `fetch` de nos pages,
 * non. Les routes ne répondent que du JSON : cette fonction le traduit en redirection 303 vers la page
 * de remerciement, ou en courte page (la phrase, notre adresse, un lien de retour).
 */
import { SITE } from "../site.config";
import { escapeHtml } from "./emails/_layout";
import { refererPath } from "./lead-source";

type Lang = "fr" | "en";

/** Champs que les routes de formulaire partagent dans leur réponse. */
interface FormBody {
  ok: boolean;
  error?: string;
  /** Succès que la page de remerciement décrirait mal : cette phrase la remplace. */
  message?: string;
  delivered?: boolean;
  /** Page de remerciement d'une demande réellement traitée ; absente d'un faux succès. */
  redirect?: string;
}

const COPY = {
  fr: { success: "C'est noté", failure: "Votre envoi n'a pas abouti", write: "Vous pouvez aussi nous écrire :", back: "Revenir à la page précédente" },
  en: { success: "Done", failure: "Your request did not go through", write: "You can also write to us:", back: "Back to the previous page" },
} as const;

export async function answerForm(
  request: Request,
  handle: (request: Request) => Promise<Response>,
  /** Succès sans `message` : la page à ouvrir, ou la phrase à lire. */
  onSuccess: (body: FormBody, lang: Lang) => { redirect: string } | { message: string },
): Promise<Response> {
  if (request.method !== "POST" || !request.headers.get("accept")?.includes("text/html")) return handle(request);

  const fields = await request.clone().formData().catch(() => null);
  const lang: Lang = fields?.get("lang") === "en" ? "en" : "fr";
  const response = await handle(request);
  const body = (await response.json()) as FormBody;

  let text = body.message ?? body.error ?? "";
  if (body.ok && !text) {
    const next = onSuccess(body, lang);
    // Jamais Response.redirect() : il refuse un chemin relatif et rend des en-têtes figés.
    if ("redirect" in next) return new Response(null, { status: 303, headers: { Location: next.redirect } });
    text = next.message;
  }

  const c = COPY[lang];
  const title = body.ok ? c.success : c.failure;
  const mail = `<a href="mailto:${SITE.email}">${SITE.email}</a>`;
  const sentence = escapeHtml(text);
  const content = sentence.includes(SITE.email) ? sentence.replace(SITE.email, mail) : `${sentence}</p><p>${c.write} ${mail}`;
  return new Response(
    `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title} · ${SITE.name}</title></head><body style="font-family:system-ui,sans-serif;max-width:32rem;margin:15vh auto;padding:0 1.5rem;line-height:1.5"><h1 style="font-size:1.4rem">${title}</h1><p>${content}</p><p><a href="${escapeHtml(refererPath(request) ?? "/")}">${c.back}</a></p></body></html>`,
    { status: response.status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } },
  );
}
