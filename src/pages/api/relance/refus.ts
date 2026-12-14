/**
 * API · /api/relance/refus?id=…&sig=…
 * Refus en un clic de la relance J+3, en deux temps pour résister aux scanners de liens des
 * messageries (Outlook Safe Links et autres) qui ouvrent chaque lien d'un e-mail :
 *  - GET : vérifie la signature et affiche un bouton de confirmation, SANS rien annuler ;
 *  - POST (le bouton) : annule l'e-mail planifié chez Resend.
 * Lien signé (HMAC). Langue d'affichage : paramètre `lang=en` du lien (hors signature), sinon français.
 * Routes servies par `ALL` + aiguillage sur la méthode (bogue @astrojs/vercel@10, cf. api/lead-magnet.ts).
 * 400 si la signature est fausse ; aucune fuite de l'identifiant ou du secret.
 */
import type { APIRoute } from "astro";
import { cancelEmail } from "../../../lib/resend";
import { verifyRelanceSignature } from "../../../lib/relance";
import { SITE } from "../../../site.config";

export const prerender = false;

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

type Lang = "fr" | "en";
const langOf = (v: unknown): Lang => (v === "en" ? "en" : "fr");

const COPY = {
  fr: {
    invalidTitle: "Lien invalide",
    invalid: (mail: string) => `Ce lien n'est pas valide. Pour ne rien recevoir, écrivez à ${mail}.`,
    askTitle: "Refuser l'e-mail de Simon",
    ask: "Un clic sur le bouton suffit : l'e-mail prévu dans trois jours ne partira pas.",
    button: "Ne pas recevoir l'e-mail de Simon",
    failTitle: "Demande non traitée",
    fail: (mail: string) => `Nous n'avons pas pu traiter votre demande (e-mail déjà parti ou service indisponible). Écrivez à ${mail} et nous nous en occupons.`,
    doneTitle: "C'est noté",
    done: "Vous ne recevrez pas l'e-mail de Simon. La lettre mensuelle, si vous l'avez demandée, reste indépendante.",
  },
  en: {
    invalidTitle: "Invalid link",
    invalid: (mail: string) => `This link is not valid. To receive nothing, write to ${mail}.`,
    askTitle: "Decline Simon's email",
    ask: "One click on the button is enough: the email planned in three days will not be sent.",
    button: "Do not send me Simon's email",
    failTitle: "Request not processed",
    fail: (mail: string) => `We could not process your request (email already sent or service unavailable). Write to ${mail} and we will take care of it.`,
    doneTitle: "Done",
    done: "You will not receive Simon's email. The monthly newsletter, if you asked for it, is independent.",
  },
} as const;

const page = (lang: Lang, title: string, text: string, status: number, form = "") =>
  new Response(
    `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title></head><body style="font-family:system-ui,sans-serif;max-width:32rem;margin:15vh auto;padding:0 1.5rem;line-height:1.5"><h1 style="font-size:1.4rem">${title}</h1><p>${text}</p>${form}<p><a href="${SITE.url}">waimia.com</a></p></body></html>`,
    { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } },
  );

const INVALID = (lang: Lang) => page(lang, COPY[lang].invalidTitle, COPY[lang].invalid(SITE.email), 400);

const signed = (id: string, sig: string) => Boolean(id) && id.length <= 100 && verifyRelanceSignature(id, sig);

const getRefus = ({ url }: { url: URL }) => {
  const lang = langOf(url.searchParams.get("lang"));
  const id = url.searchParams.get("id") ?? "";
  const sig = url.searchParams.get("sig") ?? "";
  if (!signed(id, sig)) return INVALID(lang);
  const c = COPY[lang];
  const form = `<form method="post"><input type="hidden" name="id" value="${esc(id)}"><input type="hidden" name="sig" value="${esc(sig)}"><input type="hidden" name="lang" value="${lang}"><button type="submit" style="font:inherit;padding:.6rem 1.1rem;cursor:pointer">${c.button}</button></form>`;
  return page(lang, c.askTitle, c.ask, 200, form);
};

const postRefus = async ({ request }: { request: Request }) => {
  let id = "";
  let sig = "";
  let lang: Lang = "fr";
  try {
    const data = await request.formData();
    id = String(data.get("id") ?? "");
    sig = String(data.get("sig") ?? "");
    lang = langOf(data.get("lang"));
  } catch {
    return INVALID(lang);
  }
  if (!signed(id, sig)) return INVALID(lang);
  const c = COPY[lang];
  const { ok } = await cancelEmail(id);
  if (!ok) return page(lang, c.failTitle, c.fail(SITE.email), 502);
  return page(lang, c.doneTitle, c.done, 200);
};

// Workaround bug @astrojs/vercel@10 (GET/POST nommés exclus du bundle) : `ALL` + aiguillage.
export const ALL: APIRoute = async (ctx) => {
  const { method } = ctx.request;
  if (method === "GET") return getRefus({ url: new URL(ctx.request.url) });
  if (method === "POST") return postRefus(ctx);
  if (method === "OPTIONS") return new Response(null, { status: 204, headers: { Allow: "GET, POST, OPTIONS" } });
  return new Response(null, { status: 405, headers: { Allow: "GET, POST, OPTIONS" } });
};
