import { liste as dessins } from './affiche.mjs';
const FAMILLES = ['blog', 'guides', 'comparatifs', 'outils', 'diagnostics', 'cas-usages', 'cases', 'secteurs', 'implantations', 'services', 'formations', 'demonstrations'];
const nu = (s) => String(s || '').replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const image = (o) => { if (!o || typeof o !== 'object' || o instanceof Date) return null; if (typeof o.src === 'string' && o.src.includes('/illustrations/ds/')) return o.src; for (const v of Object.values(o)) { const r = image(v); if (r) return r; } return null; };
const jour = (x) => (x ? new Date(x).toISOString().slice(0, 10) : '');
export async function catalogue({ contenus, importe, redirige, computeReadingTime, illustrations }) {
  const SVG = new Set(dessins()), dessin = new Map(), r = [];
  for (const e of illustrations) { const d = e.drawing || e.slug; if (e.paper) dessin.set(nom(e.paper), d); if (!dessin.has(e.slug)) dessin.set(e.slug, d); }
  for (const c of FAMILLES) for (const e of contenus(c)) {
    if (/^(?:hub|index)$/.test(e.id)) continue; const { page: P, sections } = await importe(c, e.id); if (redirige(P.route)) continue;
    const d = e.data, src = image(d.heroIllustration) || image(d.illustration) || image(d.sections) || image(d), n = src && nom(src), de = n && (dessin.get(n) ?? n);
    r.push({ genre: c !== 'blog' ? c : P.noindex ? 'blog-hors-liste' : d.type === 'actualite' ? 'actualite' : 'article', slug: e.id, url: P.route, h1: sections.find((s) => s.bloc === 'heros')?.h1 || nu(d.title_fr), titre: nu(d.title_fr), theme: d.category || d.cluster || null,
      minutes: c === 'blog' ? d.readingTime ?? computeReadingTime(nu((d.body_sections || []).map((s) => s.html_fr || '').join('\n'))) : null, publie: jour(d.publishedAt), maj: jour(d.updatedAt), extrait: nu(d.excerpt_fr) || null, meta: P.description, noindex: !!P.noindex, affiche: SVG.has(de) ? de : SVG.has(n) ? n : null, image: src || null });
  }
  return r;
}
const nom = (src) => src.split('/').at(-1).replace(/-(?:paper|ink)\.webp$/, '');
