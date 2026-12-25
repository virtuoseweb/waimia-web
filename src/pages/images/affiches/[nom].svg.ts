// Route · /images/affiches/<dessin>-<empreinte>.svg · les dessins des pages de liste, hors de leur HTML.
// Voir src/lib/papier-listes.ts : une page ne demande un dessin que lorsque sa ligne approche de l'écran.
import type { APIRoute, GetStaticPaths } from 'astro';
import { pageUnique } from '../../../lib/papier';
import { LISTES, pageListe } from '../../../lib/papier-listes';

export const prerender = true;

export const getStaticPaths = (async () => {
  const affiches = new Map<string, string>();
  for (const nom of LISTES) for (const [fichier, svg] of pageListe(await pageUnique(nom)).affiches) affiches.set(fichier, svg);
  return [...affiches].map(([nom, svg]) => ({ params: { nom }, props: { svg } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ svg: string }> = ({ props }) =>
  new Response(props.svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
