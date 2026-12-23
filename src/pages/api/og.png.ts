import type { APIRoute } from "astro";
import { renderOgImage } from "../../lib/og-image";

export const prerender = false;

// L'image dépend de ses seuls paramètres et du code. Le CDN de Vercel la garde un mois (`s-maxage`,
// clé = adresse complète) et repart de zéro à chaque déploiement ; navigateurs et robots, un jour.
// Pas d'`immutable` : une image ratée y resterait un an. La route est exclue de l'ISR
// (astro.config.mjs), qui retire les paramètres d'adresse.
const CACHE_CONTROL = "public, max-age=86400, s-maxage=2592000, stale-while-revalidate=86400";

export const GET: APIRoute = ({ url }) => {
  try {
    const png = renderOgImage({
      title: url.searchParams.get("title"),
      kicker: url.searchParams.get("kicker"),
    });
    return new Response(png, { headers: { "Content-Type": "image/png", "Cache-Control": CACHE_CONTROL } });
  } catch (error) {
    // Une erreur franche plutôt qu'une image vide, et jamais gardée en cache.
    console.error("[og.png] rendu impossible", error);
    return new Response("Image indisponible", {
      status: 500,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
};
