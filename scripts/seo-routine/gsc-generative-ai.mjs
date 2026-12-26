/**
 * Search Console · réponses IA de Google (Aperçus IA et Mode IA) : searchAnalytics/query avec
 * `scope: 'generativeAi'`, ouvert par Google le 9 décembre 2026. Mêmes périodes, même type (`web`)
 * et même format que gsc-performance.mjs, dans un fichier à part.
 * Source, lue le 25 décembre 2026 : https://developers.google.com/webmaster-tools/v1/searchanalytics/query
 * et https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms
 *
 * LIMITES à lire avant de s'y fier :
 *   - Google n'inclut ni position moyenne, ni détail par requête : `position`, `byQuery` et
 *     `byPageQuery` valent `null`. Ne pas ajouter de regroupement par requête : des tiers rapportent un
 *     refus (400), qui mettrait toute l'étape en erreur ;
 *   - ces clics et impressions sont DÉJÀ dans gsc-performance.json, dont la portée par défaut
 *     (`overall`) compte les réponses IA. Ils en sont une part, jamais un supplément ;
 *   - aucune ligne quand Google ne montre pas le site dans ces réponses : résultat normal, pas une
 *     erreur (`hasData: false`) ;
 *   - aucune donnée avant le 18 mai 2026.
 *
 * Usage direct : `node scripts/seo-routine/gsc-generative-ai.mjs` (JSON sur la sortie standard).
 */
import { gscFetch, siteParam, NotConfiguredError, isConfigured } from './gsc-auth.mjs';
import { buildPeriods } from './gsc-performance.mjs';
import { compareKpi, mergeAnchors, movers, pathOf, toRow } from './lib/analysis.mjs';
import { isMain } from './lib/util.mjs';

// Le maximum de l'API. Les lignes sont des pages du site, quelques centaines : un seul appel suffit.
const ROW_LIMIT = 25000;

const LIMITS =
  'Google ne donne ni position moyenne ni détail par requête pour ces réponses : null, pas zéro. '
  + 'Ces clics et impressions sont déjà compris dans gsc-performance.json : ne pas les additionner. '
  + 'Recherche par texte seulement (type web), sans Discover ni recherche par image. Aucune donnée avant le 18 mai 2026.';

async function query(period, dimensions) {
  const res = await gscFetch(`https://www.googleapis.com/webmasters/v3/sites/${siteParam()}/searchAnalytics/query`, {
    method: 'POST',
    body: { ...period, dimensions, type: 'web', scope: 'generativeAi', dataState: 'final', rowLimit: ROW_LIMIT },
    // Le conseil habituel (« ajouter le compte de service ») serait faux si Google ne refusait que cette portée.
    permissionHint: null,
  });
  const rows = res.rows ?? [];
  // Avec cette portée, Google ne renvoie jamais de position. S'il y en a une, il a répondu pour toute
  // la recherche : mieux vaut aucune mesure qu'une mesure fausse.
  if (rows.some((r) => r.position > 0)) throw new Error('`scope` a été ignoré par Google (réponse avec une position moyenne) : chiffres de toute la recherche, non enregistrés');
  return rows.map((r) => ({ ...toRow(r, dimensions), position: null }));
}

/**
 * Variations, pages les plus vues, pages apparues et disparues : la section `generativeAi` de
 * latest.json. Calculée dans l'étape, pour qu'une erreur n'atteigne jamais le résumé. Fonction pure.
 */
function comparePeriods(periods) {
  const { last7, previous7, last28, previous28 } = periods;
  const withPath = (rows) => mergeAnchors(rows).map(({ page, ...rest }) => ({ path: pathOf(page), ...rest }));
  const current = withPath(last28.byPage);
  return {
    periods: Object.fromEntries(Object.entries(periods).map(([name, { startDate, endDate }]) => [name, { startDate, endDate }])),
    hasData: last28.totals.impressions > 0 || previous28.totals.impressions > 0,
    kpi: { last7: compareKpi(last7.totals, previous7.totals), last28: compareKpi(last28.totals, previous28.totals) },
    pageCount: current.length,
    topPages: [...current].sort((a, b) => b.impressions - a.impressions).slice(0, 15),
    pageMovers: movers(current, withPath(previous28.byPage), 'path'),
  };
}

export async function collectGenerativeAi({ today = new Date() } = {}) {
  if (!isConfigured()) throw new NotConfiguredError();
  const periods = {};
  for (const [name, period] of Object.entries(buildPeriods(today))) {
    const [totals, byPage] = await Promise.all([query(period, []), query(period, ['page'])]);
    periods[name] = {
      ...period,
      totals: totals[0] ?? { clicks: 0, impressions: 0, ctr: 0, position: null },
      byQuery: null,
      byPage,
      byPageQuery: null,
    };
  }
  return { generatedAt: new Date().toISOString(), dataState: 'final', searchType: 'web', scope: 'generativeAi', limits: LIMITS, periods, comparison: comparePeriods(periods) };
}

if (isMain(import.meta.url)) {
  try {
    console.log(JSON.stringify(await collectGenerativeAi(), null, 2));
  } catch (err) {
    console.error(err.message);
    process.exit(err.notConfigured ? 2 : 1);
  }
}
