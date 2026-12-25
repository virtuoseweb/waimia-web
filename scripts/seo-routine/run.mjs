/**
 * Routine SEO/GEO hebdomadaire · collecte. Enchaîne toutes les sources et écrit :
 *   docs/seo/data/AAAA-Www/<source>.json   une sortie brute par source
 *   docs/seo/data/AAAA-Www/summary.json    le résumé de la semaine (archive)
 *   docs/seo/data/latest.json              le même résumé, lu par la session Claude hebdomadaire
 *   docs/seo/data/state/*.json             état persistant (indexation, IndexNow, Indexing API, Brave, concurrents)
 *
 * Chaque étape échoue isolément : son erreur est écrite dans `steps` du résumé et les autres
 * étapes tournent. Sans GSC_SERVICE_ACCOUNT_JSON, les étapes Search Console et Indexing API sont
 * marquées « non configuré » et le reste tourne.
 *
 * Semaine : `week` est la semaine ISO du jour de la collecte (UTC). Le workflow tourne le dimanche
 * soir : son résumé porte donc le numéro de la semaine qui se termine, et la session Claude du
 * lundi celui de la semaine qui commence. La fraîcheur se juge par `generatedAt`, jamais par
 * l'égalité des numéros de semaine (scripts/seo-routine/freshness.mjs, docs/seo/ROUTINE.md).
 *
 * Usage : node scripts/seo-routine/run.mjs [--dry-run] [--indexing-all] [--brave-all] [--only=feeds,competitors]
 *   --dry-run : aucune écriture externe (ni IndexNow, ni Indexing API, ni resoumission du sitemap).
 *   --indexing-all : l'Indexing API reprend tout le sitemap (première passe complète, refonte),
 *     au lieu des seules URL nouvelles ou modifiées.
 *   --brave-all : la file Brave reprend tout le sitemap (le script ne soumet rien : la soumission
 *     passe par le navigateur de Simon, voir docs/seo/ROUTINE.md, section Brave Search).
 *   SEO_DATA_DIR=<dossier> : écrit ailleurs que docs/seo/data (essai local).
 */
import { join } from 'node:path';
import { DATA_DIR, SEO_DIR, SITEMAP_URL } from './config.mjs';
import { isoWeek, readJson, writeJson } from './lib/util.mjs';
import { fetchSitemapUrls } from './lib/sitemap.mjs';
import { buildSummary } from './lib/summary.mjs';
import { collectPerformance } from './gsc-performance.mjs';
import { collectIndex } from './gsc-index.mjs';
import { collectNews } from './gsc-news.mjs';
import { collectGenerativeAi } from './gsc-generative-ai.mjs';
import { submitSitemap } from './gsc-sitemap.mjs';
import { runIndexNow } from './indexnow.mjs';
import { runIndexingApi } from './indexing-api.mjs';
import { runBraveQueue } from './brave-queue.mjs';
import { collectFeeds } from './feeds.mjs';
import { collectCompetitors } from './competitors.mjs';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const indexingAll = args.includes('--indexing-all');
const braveAll = args.includes('--brave-all');
const only = args.find((a) => a.startsWith('--only='))?.slice(7).split(',') ?? null;

const now = new Date();
const week = isoWeek(now);
const weekDir = join(DATA_DIR, week);

const STEPS = [
  { name: 'gsc-performance', run: () => collectPerformance({ today: now }) },
  { name: 'gsc-index', run: () => collectIndex({ today: now }) },
  // Discover, Google Actualités, onglet Actualités : vides tant que Google n'y montre pas le site.
  { name: 'gsc-news', run: () => collectNews({ today: now }) },
  // Aperçus IA et Mode IA : une part de gsc-performance, sans position ni requête. Après les deux autres étapes
  // Search Analytics : si elle épuisait le quota de charge, elle ne leur prendrait rien.
  { name: 'gsc-generative-ai', run: () => collectGenerativeAi({ today: now }) },
  { name: 'gsc-sitemap', run: () => submitSitemap({ dryRun }) },
  { name: 'indexnow', run: () => runIndexNow({ dryRun, persist: !dryRun }) },
  // Après gsc-index : les URL relevées non indexées pendant ce run passent en premier.
  { name: 'indexing-api', run: () => runIndexingApi({ dryRun, all: indexingAll, persist: !dryRun, today: now, indexOutput: outputs['gsc-index'] ?? null }) },
  // Brave n'a pas d'API : l'étape calcule seulement la file des URL à soumettre par le navigateur.
  { name: 'brave-queue', run: () => runBraveQueue({ all: braveAll, persist: !dryRun, today: now }) },
  { name: 'feeds', run: () => collectFeeds({ now }) },
  { name: 'competitors', run: () => collectCompetitors({ today: now }) },
];

const steps = {};
const outputs = {};

for (const step of STEPS) {
  if (only && !only.includes(step.name)) {
    steps[step.name] = { status: 'ignoré' };
    continue;
  }
  const started = Date.now();
  try {
    const out = await step.run();
    outputs[step.name] = out;
    await writeJson(join(weekDir, `${step.name}.json`), out);
    steps[step.name] = { status: 'ok', durationMs: Date.now() - started };
    console.log(`ok            ${step.name} (${Date.now() - started} ms)`);
  } catch (err) {
    if (err.notConfigured) {
      steps[step.name] = { status: 'non configuré', error: err.message };
      console.log(`non configuré ${step.name}`);
    } else {
      steps[step.name] = { status: 'erreur', error: err.message, durationMs: Date.now() - started };
      console.log(`ERREUR        ${step.name} : ${err.message}`);
    }
  }
}

const keywordsFile = await readJson(join(SEO_DIR, 'keywords.json'), { keywords: [] });
let sitemapPaths = null;
try {
  const { urls } = await fetchSitemapUrls(SITEMAP_URL);
  sitemapPaths = urls.map((u) => new URL(u.loc).pathname.replace(/\/$/, '') || '/');
} catch (err) {
  steps['sitemap-production'] = { status: 'erreur', error: err.message };
}

const summary = buildSummary({
  week,
  generatedAt: now.toISOString(),
  steps,
  perf: outputs['gsc-performance'],
  index: outputs['gsc-index'],
  news: outputs['gsc-news'],
  generativeAi: outputs['gsc-generative-ai'],
  sitemap: outputs['gsc-sitemap'],
  indexnow: outputs.indexnow,
  indexingApi: outputs['indexing-api'],
  brave: outputs['brave-queue'],
  feeds: outputs.feeds,
  competitors: outputs.competitors,
  keywords: keywordsFile.keywords ?? [],
  sitemapPaths,
});

await writeJson(join(weekDir, 'summary.json'), summary);
await writeJson(join(DATA_DIR, 'latest.json'), summary);

const failed = Object.entries(steps).filter(([, s]) => s.status === 'erreur');
console.log(`\nSemaine ${week} : ${Object.values(steps).filter((s) => s.status === 'ok').length} étape(s) ok, ${failed.length} en erreur, ${Object.values(steps).filter((s) => s.status === 'non configuré').length} non configurée(s).`);
console.log(`Résumé : ${join(DATA_DIR, 'latest.json')}`);
// Une étape en erreur n'est pas un échec du script : le résumé partiel reste utile et doit être
// commité. Seul un résumé vide (aucune étape ok) sort en erreur.
if (!Object.values(steps).some((s) => s.status === 'ok')) process.exit(1);
