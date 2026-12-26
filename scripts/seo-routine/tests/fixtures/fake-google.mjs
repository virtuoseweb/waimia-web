/**
 * Faux Google pour les tests de la collecte : remplace `fetch` et ne touche jamais le réseau.
 * Règles appliquées à searchAnalytics/query, avec leur source, lue le 25 décembre 2026 :
 *   - sans `scope`, toute la recherche, avec une position moyenne ; avec `scope: 'generativeAi'`, les
 *     seules réponses IA, sans champ `position`, pour les types web, webMultimodal et discover
 *     (https://developers.google.com/webmaster-tools/v1/searchanalytics/query) ;
 *   - aucune ligne, et pas d'erreur, quand il n'y a rien à montrer
 *     (https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms) ;
 *   - total sans dimension compté par propriété : deux pages du site dans la même réponse font une
 *     seule impression, alors que chaque ligne par page garde la sienne
 *     (https://support.google.com/webmasters/answer/16984139) ;
 *   - refus (400) d'un regroupement par requête ou d'un autre type : messages rapportés par des tiers
 *     (https://github.com/ahonn/mcp-server-gsc/issues/20 et
 *     https://gscpap.com/guides/search-console-api-ai-overviews), pas observés ici. Google écrit
 *     seulement que le détail par requête n'est pas inclus.
 * Toute adresse non prévue lève une erreur.
 *
 * Deux usages : importé par un test (`fakeGoogle`), ou chargé avant le vrai script par
 * `FAKE_GOOGLE=<scénario> node --import <ce fichier> scripts/seo-routine/run.mjs`.
 */
export const PAGE_A = 'https://waimia.com/blog/a';
export const PAGE_A_ANCHOR = 'https://waimia.com/blog/a#prix';
export const PAGE_B = 'https://waimia.com/guides/b/';
export const PAGE_C = 'https://waimia.com/services/c';

/**
 * Réponses IA par jour : A tous les jours, seule à être cliquée, et une de ses ancres, que Google compte
 * à part ; B à côté de A depuis le 18 décembre, plus vue mais jamais cliquée (Google trie par clics) ;
 * C jusqu'au 26 novembre.
 */
const AI_PER_DAY = [
  { page: PAGE_A, clicks: 1, impressions: 10 },
  { page: PAGE_A_ANCHOR, clicks: 0, impressions: 1 },
  { page: PAGE_B, clicks: 0, impressions: 45, from: '2026-12-18' },
  { page: PAGE_C, clicks: 0, impressions: 14, until: '2026-11-26' },
];

/** Toute la recherche, par jour ; l'ancre de A n'a de ligne que dans le détail par page. */
const ALL_PER_DAY = { page: PAGE_A, query: 'agence n8n', clicks: 2, impressions: 100, position: 7.43 };
const ALL_ANCHOR_PER_DAY = { ...ALL_PER_DAY, page: PAGE_A_ANCHOR, clicks: 0, impressions: 1, position: 3 };

/**
 * Ce que Google répond aux seules demandes qui portent `scope`. Le message du paramètre inconnu suit la
 * forme habituelle des API Google : il n'a pas été observé sur celle-ci, qui connaît `scope`.
 */
const SCENARIOS = {
  normal: null,
  vide: () => json(200, { responseAggregationType: 'byProperty' }),
  refuse: () => googleError(403, 'PERMISSION_DENIED', "User does not have sufficient permission for site 'sc-domain:waimia.com'. See also: https://support.google.com/webmasters/answer/2451999."),
  inconnu: () => googleError(400, 'INVALID_ARGUMENT', 'Invalid JSON payload received. Unknown name "scope": Cannot find field.'),
  ignore: (body) => search({ ...body, scope: undefined }),
  passager: (body, rank) => (rank === 1 ? googleError(503, 'UNAVAILABLE', 'The service is currently unavailable.') : search(body)),
};

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const googleError = (code, status, message) => json(code, { error: { code, message, status } });
const sum = (rows, key) => rows.reduce((total, r) => total + r[key], 0);

function daysBetween({ startDate, endDate }) {
  const days = [];
  for (let t = Date.parse(startDate); t <= Date.parse(endDate); t += 86400000) days.push(new Date(t).toISOString().slice(0, 10));
  return days;
}

function row(keys, clicks, impressions, extra = {}) {
  return { ...(keys.length ? { keys } : {}), clicks, impressions, ctr: clicks / impressions, ...extra };
}

/** searchAnalytics/query. */
function search(body) {
  const { dimensions = [], type = 'web', scope = 'overall', rowLimit = 1000 } = body;
  if (rowLimit < 1 || rowLimit > 25000) return googleError(400, 'INVALID_ARGUMENT', 'rowLimit must be between 1 and 25000.');
  const days = daysBetween(body);
  if (scope === 'overall') {
    if (type !== 'web') return json(200, { responseAggregationType: 'byPage' });
    const facts = dimensions.includes('page') ? [ALL_PER_DAY, ALL_ANCHOR_PER_DAY] : [ALL_PER_DAY];
    return json(200, { rows: facts.map((f) => row(dimensions.map((d) => f[d]), f.clicks * days.length, f.impressions * days.length, { position: f.position })) });
  }
  if (scope !== 'generativeAi') return googleError(400, 'INVALID_ARGUMENT', `Invalid value at 'scope', "${scope}"`);
  if (!['web', 'webMultimodal', 'discover'].includes(type)) return googleError(400, 'INVALID_ARGUMENT', `Scope GENERATIVE_AI is not supported for type ${type.toUpperCase()}`);
  if (dimensions.includes('query')) return googleError(400, 'INVALID_ARGUMENT', 'Request for scope GENERATIVE_AI cannot be grouped by QUERY');
  const shown = days.map((day) => AI_PER_DAY.filter((f) => day >= (f.from ?? '') && day <= (f.until ?? '9999')));
  if (!dimensions.length) {
    const impressions = shown.reduce((total, pages) => total + Math.max(...pages.map((f) => f.impressions)), 0);
    return json(200, { rows: [row([], sum(shown.flat(), 'clicks'), impressions)], responseAggregationType: 'byProperty' });
  }
  const rows = [];
  for (const { page } of AI_PER_DAY) {
    const facts = shown.flat().filter((f) => f.page === page);
    if (facts.length) rows.push(row([page], sum(facts, 'clicks'), sum(facts, 'impressions')));
  }
  return json(200, { rows, responseAggregationType: 'byPage' });
}

/** Un faux `fetch` et la liste des demandes Search Analytics qu'il a reçues. */
export function fakeGoogle(scenario) {
  if (!(scenario in SCENARIOS)) throw new Error(`fake-google : scénario inconnu « ${scenario} »`);
  const requests = [];
  let scoped = 0;
  const fetch = async (url, { method = 'GET', headers = {}, body } = {}) => {
    if (url === 'https://oauth2.googleapis.com/token') return json(200, { access_token: 'jeton-de-test', expires_in: 3600 });
    if (url === 'https://waimia.com/sitemap-index.xml') return new Response('<?xml version="1.0"?><urlset><url><loc>https://waimia.com/</loc></url></urlset>', { status: 200 });
    if (!url.startsWith('https://www.googleapis.com/webmasters/v3/sites/sc-domain%3Awaimia.com/')) throw new Error(`fake-google : adresse non prévue ${method} ${url}`);
    if (headers.authorization !== 'Bearer jeton-de-test') return googleError(401, 'UNAUTHENTICATED', 'Request is missing required authentication credential.');
    if (method === 'GET' && url.includes('/sitemaps/')) return json(200, { lastSubmitted: '2026-12-20T19:20:00.000Z', errors: '0', warnings: '0' });
    if (method !== 'POST' || !url.endsWith('/searchAnalytics/query')) throw new Error(`fake-google : appel non prévu ${method} ${url}`);
    const query = JSON.parse(body);
    requests.push(query);
    if (query.scope === undefined || !SCENARIOS[scenario]) return search(query);
    scoped += 1;
    return SCENARIOS[scenario](query, scoped);
  };
  return { fetch, requests };
}

if (process.env.FAKE_GOOGLE) globalThis.fetch = fakeGoogle(process.env.FAKE_GOOGLE).fetch;
