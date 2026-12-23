/**
 * API · /api/devis, retirée. Aucune page ne l'appelle, et elle envoyait un e-mail à n'importe quelle
 * adresse postée. Elle répond 410 à tout appel, sans rien lire ni envoyer. Une demande de devis passe
 * par /contact.
 */
import type { APIRoute } from "astro";
import { SITE } from "../../site.config";

export const prerender = false;

export const ALL: APIRoute = () =>
  Response.json({ ok: false, code: "gone", error: `Ce formulaire n'existe plus. Écrivez-nous depuis ${SITE.url}/contact.` }, { status: 410 });
