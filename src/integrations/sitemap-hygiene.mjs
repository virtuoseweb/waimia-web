/**
 * Astro integration : hygiène du sitemap, après @astrojs/sitemap.
 *
 * Relit le HTML réellement bâti et retire du sitemap toute URL qui n'a rien à y faire :
 *   · page absente du build (l'URL ne répondrait pas 200) ;
 *   · page noindex ;
 *   · page de redirection (meta refresh émise par Astro pour `redirects`, dont les sources
 *     de REDIRECTED_PATHS) ;
 *   · page dont le canonical pointe une autre URL ;
 *   · actualité ancienne sans visibilité (règle P4, ci-dessous).
 *
 * Pourquoi ici plutôt que dans le `filter` du sitemap : le filtre ne voit que l'URL, pas
 * la page. La liste manuelle `NOINDEX_SITEMAP_PATHS` devait donc être tenue à jour à la
 * main, et chaque oubli créait une incohérence noindex/sitemap. Avec cette passe, le HTML
 * est la source de vérité : passer une page en noindex suffit à la sortir du sitemap.
 *
 * Doit être déclarée APRÈS sitemap() dans `integrations` (les hooks build:done s'exécutent
 * dans l'ordre de déclaration).
 *
 * RÈGLE A4 · `<lastmod>` (décision Q5) : la date émise est celle du CONTENU, jamais celle du
 * build. Elle vient de `lastmodFor` (src/lib/seo/lastmod.mjs) : champ `updatedAt` (sinon
 * `publishedAt`) du fichier de contenu, fusionné avec l'instantané commité
 * `src/data/lastmod.generated.json` (date du dernier commit qui a touché le fichier source).
 * Elle ne change donc que si le fichier source de la page change ; une régénération
 * d'agrégat, un fichier hors route ou un contenu identique ne la déplacent pas. Une
 * route sans date connue n'émet pas de `<lastmod>`. Ce module ne calcule aucune date : il ne
 * fait que retirer des URL. Épreuve : scripts/tests/sitemap-lastmod.test.mjs.
 *
 * RÈGLE P4 · actualités (décision Q9) : une actualité (billet blog `type: 'actualite'`,
 * URL /blog/<slug>) publiée il y a plus de 90 jours ET sans aucune impression GSC sur la
 * période disponible sort du sitemap. La page reste servie et indexable par ses liens.
 * Impressions : docs/seo/data/<semaine>/gsc-performance.json de la semaine la plus récente,
 * lecture seule, toutes périodes confondues (byPage). Exceptions gardées :
 * src/data/sitemap-actualites-exceptions.json. Garde-fou : sans donnée GSC lisible (absente,
 * illisible, périmée de plus de 35 jours), rien n'est retiré et un avertissement est écrit.
 * Épreuve : scripts/tests/sitemap-actualites.test.mjs.
 */
import fs from 'node:fs/promises';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function htmlCandidates(distDir, pathname) {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  if (!clean) return [path.join(distDir, 'index.html')];
  return [path.join(distDir, clean, 'index.html'), path.join(distDir, `${clean}.html`)];
}

async function readFirst(files) {
  for (const f of files) {
    try {
      return await fs.readFile(f, 'utf8');
    } catch {
      /* candidat suivant */
    }
  }
  return null;
}

/** Raison d'exclusion d'une URL, ou null si elle est légitime dans le sitemap. */
export function exclusionReason(html, url) {
  if (html === null) return 'absente du build';
  const head = html.slice(0, html.indexOf('</head>') > -1 ? html.indexOf('</head>') : html.length);
  if (/<meta[^>]+http-equiv=["']?refresh/i.test(head)) return 'redirection';
  const robots = /<meta[^>]+name=["']robots["'][^>]*>/i.exec(head);
  if (robots && /noindex/i.test(robots[0])) return 'noindex';
  const canonical = /<link[^>]+rel=["']canonical["'][^>]*>/i.exec(head);
  if (canonical) {
    const href = /href=["']([^"']+)["']/i.exec(canonical[0]);
    const norm = (u) => u.replace(/\/+$/, '');
    if (href && norm(href[1]) !== norm(url)) return `canonical vers ${href[1]}`;
  }
  return null;
}

// ─── Règle P4 : actualités sans impression ───────────────────────────────────────────────

export const NEWS_MAX_AGE_DAYS = 90;
/** Au-delà, les données GSC sont jugées périmées : on ne retire rien sur une donnée ancienne. */
export const GSC_MAX_AGE_DAYS = 35;
const DAY_MS = 86_400_000;

/** Chemin canonique d'une URL ou d'un chemin : sans origine, sans barre finale, sans ancre. */
export function normPath(urlOrPath) {
  let p = String(urlOrPath).trim();
  try {
    p = new URL(p, 'https://x.invalid').pathname;
  } catch {
    /* chemin brut */
  }
  return p.length > 1 ? p.replace(/\/+$/, '') : p;
}

/**
 * Impressions par chemin, lues dans la semaine GSC la plus récente de `dataDir`
 * (docs/seo/data). Toutes les périodes de `byPage` sont sommées (la collecte est paginée :
 * une page absente n'a eu aucune impression sur la période). Renvoie null si rien de fiable.
 */
export function readGscImpressions(dataDir, now = new Date()) {
  if (!existsSync(dataDir)) return null;
  const weeks = readdirSync(dataDir)
    .filter((d) => /^\d{4}-W\d{2}$/.test(d) && existsSync(`${dataDir}/${d}/gsc-performance.json`))
    .sort();
  for (const week of weeks.reverse()) {
    let data;
    try {
      data = JSON.parse(readFileSync(`${dataDir}/${week}/gsc-performance.json`, 'utf8'));
    } catch {
      continue;
    }
    const generated = new Date(data.generatedAt);
    if (!data.periods || Number.isNaN(generated.getTime())) continue;
    if (now.getTime() - generated.getTime() > GSC_MAX_AGE_DAYS * DAY_MS) return null;
    const byPath = new Map();
    let rows = 0;
    for (const period of Object.values(data.periods)) {
      for (const row of period.byPage || []) {
        rows++;
        const p = normPath(row.page);
        byPath.set(p, (byPath.get(p) || 0) + (Number(row.impressions) || 0));
      }
    }
    if (rows === 0) return null;
    return { week, generatedAt: data.generatedAt, byPath };
  }
  return null;
}

/** Actualités publiées : [{ path, publishedAt }] (billets blog `type: 'actualite'`, non noindex). */
export function readNewsEntries(root) {
  const dir = `${root}/src/content/blog`;
  if (!existsSync(dir)) return [];
  const out = [];
  for (const f of readdirSync(dir).filter((n) => n.endsWith('.json'))) {
    try {
      const d = JSON.parse(readFileSync(`${dir}/${f}`, 'utf8'));
      if (d.type !== 'actualite' || d.seo?.noindex === true || !d.publishedAt) continue;
      out.push({ path: `/blog/${d.slug || f.replace(/\.json$/, '')}`, publishedAt: d.publishedAt });
    } catch {
      /* JSON invalide : le build de contenu le signale */
    }
  }
  return out;
}

/** Exceptions P4 : chemins d'actualité à garder dans le sitemap quoi qu'il arrive. */
export function readNewsExceptions(root) {
  const file = `${root}/src/data/sitemap-actualites-exceptions.json`;
  if (!existsSync(file)) return new Set();
  try {
    return new Set((JSON.parse(readFileSync(file, 'utf8')).paths || []).map(normPath));
  } catch {
    return new Set();
  }
}

/**
 * Actualités à retirer : > 90 jours, 0 impression, hors exceptions. `impressions` = Map
 * chemin → total, ou null si aucune donnée GSC : alors rien n'est retiré (jamais de retrait
 * sur donnée absente).
 */
export function staleNewsPaths({ news, impressions, exceptions = new Set(), now = new Date() }) {
  const stale = new Set();
  if (!impressions) return stale;
  for (const { path: p, publishedAt } of news) {
    const published = new Date(publishedAt);
    if (Number.isNaN(published.getTime())) continue;
    if ((now.getTime() - published.getTime()) / DAY_MS <= NEWS_MAX_AGE_DAYS) continue;
    if (exceptions.has(normPath(p))) continue;
    if ((impressions.get(normPath(p)) || 0) > 0) continue;
    stale.add(normPath(p));
  }
  return stale;
}

export default function sitemapHygiene() {
  let root = process.cwd();
  return {
    name: 'sitemap-hygiene',
    hooks: {
      'astro:config:done': ({ config }) => {
        root = fileURLToPath(config.root);
      },
      'astro:build:done': async ({ dir, logger }) => {
        const distDir = fileURLToPath(dir);
        const gsc = readGscImpressions(`${root}/docs/seo/data`);
        if (!gsc) logger.warn('P4 : aucune donnée GSC lisible ou récente (docs/seo/data), aucune actualité retirée.');
        const staleNews = staleNewsPaths({
          news: readNewsEntries(root),
          impressions: gsc?.byPath ?? null,
          exceptions: readNewsExceptions(root),
        });
        const files = (await fs.readdir(distDir)).filter((f) => /^sitemap-\d+\.xml$/.test(f));
        let kept = 0;
        const removed = [];

        for (const file of files) {
          const full = path.join(distDir, file);
          const xml = await fs.readFile(full, 'utf8');
          const urls = [...xml.matchAll(/<url>[\s\S]*?<\/url>/g)];
          let out = xml;
          for (const m of urls) {
            const loc = /<loc>([^<]*)<\/loc>/.exec(m[0]);
            if (!loc) continue;
            const url = loc[1].replace(/&amp;/g, '&');
            const html = await readFirst(htmlCandidates(distDir, new URL(url).pathname));
            const reason =
              exclusionReason(html, url) ||
              (staleNews.has(normPath(url)) ? `actualité de plus de ${NEWS_MAX_AGE_DAYS} jours sans impression` : null);
            if (reason) {
              out = out.replace(m[0], '');
              removed.push(`${new URL(url).pathname} (${reason})`);
            } else {
              kept++;
            }
          }
          // @astrojs/sitemap (trailingSlash: 'never') retire la barre de l'accueil : on la rétablit
          // ici, seul point qui s'exécute après l'écriture, pour que `<loc>` égale le canonical.
          out = out.replace(/<loc>(https?:\/\/[^/<]+)<\/loc>/g, '<loc>$1/</loc>');
          if (out !== xml) await fs.writeFile(full, out, 'utf8');
        }

        logger.info(`${kept} URL conservées, ${removed.length} retirées${removed.length ? ' : ' + removed.join(', ') : ''}`);
      },
    },
  };
}
