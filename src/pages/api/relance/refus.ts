/**
 * API · /api/relance/refus?id=…&sig=…
 * Refus en un clic de la relance J+3, en deux temps pour résister aux scanners de liens des
 * messageries (Outlook Safe Links et autres) qui ouvrent chaque lien d'un e-mail :
 *  - GET : vérifie la signature et affiche un bouton de confirmation, SANS rien annuler ;
 *  - POST (le bouton) : annule l'e-mail planifié chez Resend.
 * Lien signé (HMAC). 400 si la signature est fausse ; aucune fuite de l'identifiant ou du secret.
 */
import type { APIRoute } from "astro";
import { cancelEmail } from "../../../lib/resend";
import { verifyRelanceSignature } from "../../../lib/relance";
import { SITE } from "../../../site.config";

export const prerender = false;

const esc = (v: string) => v.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const page = (title: string, text: string, status: number, form = "") =>
  new Response(
    `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title></head><body style="font-family:system-ui,sans-serif;max-width:32rem;margin:15vh auto;padding:0 1.5rem;line-height:1.5"><h1 style="font-size:1.4rem">${title}</h1><p>${text}</p>${form}<p><a href="${SITE.url}">waimia.com</a></p></body></html>`,
    { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } },
  );

const INVALID = () =>
  page("Lien invalide", `Ce lien n'est pas valide. Pour ne rien recevoir, écrivez à ${SITE.email}.`, 400);

const signed = (id: string, sig: string) => Boolean(id) && id.length <= 100 && verifyRelanceSignature(id, sig);

export const GET: APIRoute = async ({ url }) => {
  const id = url.searchParams.get("id") ?? "";
  const sig = url.searchParams.get("sig") ?? "";
  if (!signed(id, sig)) return INVALID();
  const form = `<form method="post"><input type="hidden" name="id" value="${esc(id)}"><input type="hidden" name="sig" value="${esc(sig)}"><button type="submit" style="font:inherit;padding:.6rem 1.1rem;cursor:pointer">Ne pas recevoir l'e-mail de Simon</button></form>`;
  return page("Refuser l'e-mail de Simon", "Un clic sur le bouton suffit : l'e-mail prévu dans trois jours ne partira pas.", 200, form);
};

export const POST: APIRoute = async ({ request }) => {
  let id = "";
  let sig = "";
  try {
    const data = await request.formData();
    id = String(data.get("id") ?? "");
    sig = String(data.get("sig") ?? "");
  } catch {
    return INVALID();
  }
  if (!signed(id, sig)) return INVALID();
  const { ok } = await cancelEmail(id);
  if (!ok) {
    return page("Demande non traitée", `Nous n'avons pas pu traiter votre demande (e-mail déjà parti ou service indisponible). Écrivez à ${SITE.email} et nous nous en occupons.`, 502);
  }
  return page("C'est noté", "Vous ne recevrez pas l'e-mail de Simon. Rien d'autre ne vous sera envoyé.", 200);
};
