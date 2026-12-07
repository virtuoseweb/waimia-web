// 410 Gone · essai retiré le 7 décembre 2026 (décision de Simon, docs/state/25 Q7).
// Endpoint à la demande (adapter Vercel, output static : `prerender = false` obligatoire,
// cf doc Astro « Endpoints » : une route statique ne peut pas répondre à un autre statut).
// Le fichier statique `brain-circuit.ts` l'emporte sur `[...slug].astro` (route sans paramètre).
// L'URL n'est plus dans le sitemap ni dans aucun lien interne ; la 410 est définitive.
import type { APIRoute } from 'astro';

export const prerender = false;

const gone: APIRoute = () =>
  new Response(null, {
    status: 410,
    statusText: 'Gone',
    headers: { 'X-Robots-Tag': 'noindex', 'Cache-Control': 'public, max-age=0, s-maxage=3600' },
  });

export const GET = gone;
export const HEAD = gone;
