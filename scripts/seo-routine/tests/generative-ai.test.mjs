import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { generateKeyPairSync } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { collectGenerativeAi } from '../gsc-generative-ai.mjs';
import { collectPerformance } from '../gsc-performance.mjs';
import { buildSummary } from '../lib/summary.mjs';
import { fakeGoogle, PAGE_A, PAGE_A_ANCHOR, PAGE_B } from './fixtures/fake-google.mjs';

const STEP = 'gsc-generative-ai';
// Créneau du dimanche soir : les 28 jours vont du 27 novembre au 24 décembre 2026.
const SUNDAY = new Date('2026-12-27T19:17:00.000Z');
const FIXTURE = new URL('./fixtures/fake-google.mjs', import.meta.url).href;
const script = (name) => fileURLToPath(new URL(`../${name}`, import.meta.url));

// Compte de service factice : la clé est générée pour le test, aucun appel ne part vers Google.
const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
const SERVICE_ACCOUNT = JSON.stringify({ client_email: 'test@projet.iam.gserviceaccount.com', private_key: privateKey });
process.env.GSC_SERVICE_ACCOUNT_JSON = SERVICE_ACCOUNT;

function useGoogle(t, scenario) {
  const google = fakeGoogle(scenario);
  t.mock.method(globalThis, 'fetch', google.fetch);
  return google;
}

/** Lance un vrai script de la routine, sans rien hériter de l'environnement (GitHub Actions compris). */
function runScript(name, { args = [], env = {}, nodeArgs = [] } = {}) {
  return new Promise((resolve) => {
    execFile(process.execPath, [...nodeArgs, script(name), ...args], { env: { PATH: process.env.PATH, ...env } }, (err, stdout, stderr) => resolve({ code: err ? err.code : 0, stdout, stderr }));
  });
}

async function withDataDir(run) {
  const dir = await mkdtemp(join(tmpdir(), 'seo-ia-'));
  try {
    return await run(dir);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

test('réponses IA : portée generativeAi, mêmes périodes que Search Console, total et pages', async (t) => {
  const google = useGoogle(t, 'normal');
  const out = await collectGenerativeAi({ today: SUNDAY });

  assert.equal(google.requests.length, 8, 'quatre périodes, un total et un détail par page');
  for (const body of google.requests) {
    assert.deepEqual([body.scope, body.type, body.dataState], ['generativeAi', 'web', 'final']);
    assert.ok(!body.dimensions.includes('query'), 'Google refuse le regroupement par requête');
  }
  assert.deepEqual(Object.fromEntries(Object.entries(out.periods).map(([name, p]) => [name, `${p.startDate} ${p.endDate}`])), {
    last7: '2026-12-18 2026-12-24',
    previous7: '2026-12-11 2026-12-17',
    last28: '2026-11-27 2026-12-24',
    previous28: '2026-10-30 2026-11-26',
  });
  // Total compté par propriété : 525, et non la somme des pages (623).
  assert.deepEqual(out.periods.last28.totals, { clicks: 28, impressions: 525, ctr: 0.0533, position: null });
  assert.deepEqual(out.periods.last28.byPage, [
    { page: PAGE_A, clicks: 28, impressions: 280, ctr: 0.1, position: null },
    { page: PAGE_A_ANCHOR, clicks: 0, impressions: 28, ctr: 0, position: null },
    { page: PAGE_B, clicks: 0, impressions: 315, ctr: 0, position: null },
  ]);
  assert.deepEqual(out.periods.previous7.byPage.map((r) => [r.page, r.impressions]), [[PAGE_A, 70], [PAGE_A_ANCHOR, 7]]);
});

test('réponses IA : même format que gsc-performance.json, ce que Google ne donne pas vaut null', async (t) => {
  const google = useGoogle(t, 'normal');
  const ai = await collectGenerativeAi({ today: SUNDAY });
  const sent = google.requests.length;
  const perf = await collectPerformance({ today: SUNDAY });

  assert.ok(google.requests.slice(sent).every((body) => !('scope' in body)), 'la mesure principale garde sa portée par défaut');
  assert.deepEqual(Object.keys(ai.periods), Object.keys(perf.periods));
  for (const name of Object.keys(perf.periods)) {
    assert.deepEqual(Object.keys(ai.periods[name]), Object.keys(perf.periods[name]));
    assert.deepEqual(Object.keys(ai.periods[name].byPage[0]), Object.keys(perf.periods[name].byPage[0]));
    assert.equal(ai.periods[name].startDate, perf.periods[name].startDate);
    assert.equal(ai.periods[name].byQuery, null);
    assert.equal(ai.periods[name].byPageQuery, null);
  }
  for (const key of Object.keys(perf)) assert.ok(key in ai, `clé ${key}`);
  assert.equal(ai.scope, 'generativeAi');
  assert.match(ai.limits, /ni position moyenne ni détail par requête/);
});

test('réponses IA : variations, pages les plus vues, pages apparues et disparues', async (t) => {
  useGoogle(t, 'normal');
  const { comparison } = await collectGenerativeAi({ today: SUNDAY });
  assert.equal(comparison.hasData, true);
  assert.deepEqual(comparison.periods.last28, { startDate: '2026-11-27', endDate: '2026-12-24' });
  assert.deepEqual(comparison.kpi.last7.impressions, { current: 315, previous: 70, delta: 245, pct: 350 });
  assert.deepEqual(comparison.kpi.last28.impressions, { current: 525, previous: 392, delta: 133, pct: 33.9 });
  assert.deepEqual(comparison.kpi.last28.clicks, { current: 28, previous: 28, delta: 0, pct: 0 });
  assert.equal(comparison.kpi.last28.position.current, null, 'jamais une position 0');
  // Google compte `/blog/a#prix` à part : le résumé juge la page, ses ancres comprises.
  assert.equal(comparison.pageCount, 2);
  assert.deepEqual(comparison.topPages, [
    { path: '/guides/b', clicks: 0, impressions: 315, ctr: 0, position: null },
    { path: '/blog/a', clicks: 28, impressions: 308, ctr: 0.0909, position: null },
  ], 'triées par impressions, pas dans l\'ordre de Google');
  assert.deepEqual(comparison.pageMovers.up.map((r) => [r.path, r.delta]), [['/guides/b', 315]]);
  assert.deepEqual(comparison.pageMovers.down.map((r) => [r.path, r.delta]), [['/services/c', -392]]);
});

test('réponses IA : aucune ligne renvoyée par Google donne des zéros et hasData false, pas une erreur', async (t) => {
  useGoogle(t, 'vide');
  const out = await collectGenerativeAi({ today: SUNDAY });
  assert.deepEqual(out.periods.last28.totals, { clicks: 0, impressions: 0, ctr: 0, position: null });
  assert.deepEqual(out.periods.last28.byPage, []);
  assert.equal(out.comparison.hasData, false);
  assert.equal(out.comparison.pageCount, 0);
  assert.deepEqual(out.comparison.topPages, []);
  assert.deepEqual(out.comparison.kpi.last28.impressions, { current: 0, previous: 0, delta: 0, pct: null });
});

test('réponses IA : un refus (403) et un paramètre inconnu (400) lèvent le message de Google, sans nouvel essai', async (t) => {
  const refused = useGoogle(t, 'refuse');
  // Message de Google seul : le même compte de service vient de réussir les autres étapes, rien à y ajouter.
  await assert.rejects(collectGenerativeAi({ today: SUNDAY }), (err) => err.status === 403 && /sufficient permission/.test(err.message) && !/doit être ajouté/.test(err.message));
  assert.equal(refused.requests.length, 2, 'la première période seulement');
  const unknown = useGoogle(t, 'inconnu');
  await assert.rejects(collectGenerativeAi({ today: SUNDAY }), (err) => err.status === 400 && /Unknown name "scope"/.test(err.message));
  assert.equal(unknown.requests.length, 2);
});

test('réponses IA : si Google ignore `scope`, les chiffres de toute la recherche ne sont pas enregistrés', async (t) => {
  useGoogle(t, 'ignore');
  await assert.rejects(collectGenerativeAi({ today: SUNDAY }), /`scope` a été ignoré/);
});

test('réponses IA : une panne passagère (503) est réessayée', async (t) => {
  const google = useGoogle(t, 'passager');
  const waits = [];
  t.mock.method(globalThis, 'setTimeout', (fn, ms) => {
    waits.push(ms);
    return setImmediate(fn);
  });
  const out = await collectGenerativeAi({ today: SUNDAY });
  assert.deepEqual(waits, [2000]);
  assert.equal(google.requests.length, 9);
  assert.equal(out.periods.last7.totals.clicks, 7);
});

test('réponses IA : sans secret, l\'étape est « non configuré », sans appel réseau', async (t) => {
  const google = useGoogle(t, 'normal');
  delete process.env.GSC_SERVICE_ACCOUNT_JSON;
  try {
    await assert.rejects(collectGenerativeAi({ today: SUNDAY }), (err) => err.notConfigured === true);
  } finally {
    process.env.GSC_SERVICE_ACCOUNT_JSON = SERVICE_ACCOUNT;
  }
  assert.equal(google.requests.length, 0);
});

test('résumé : section generativeAi de latest.json, null si l\'étape manque', async (t) => {
  useGoogle(t, 'normal');
  const ai = await collectGenerativeAi({ today: SUNDAY });
  const s = buildSummary({ week: '2026-W52', generatedAt: SUNDAY.toISOString(), steps: { [STEP]: { status: 'ok' } }, generativeAi: ai });
  assert.deepEqual(s.generativeAi, { ...ai.comparison, limits: ai.limits });
  assert.equal(s.performance, null, 'jamais mêlée aux chiffres de toute la recherche');
  assert.equal(buildSummary({ week: '2026-W52', generatedAt: 'x', steps: {} }).generativeAi, null);
});

// Le chemin réel : `run.mjs`, lancé comme dans le workflow, puis `job-summary.mjs` sur ce qu'il a écrit.
// Une étape Search Console suit celle-ci (gsc-sitemap) : elle doit tourner quoi qu'il arrive.
const ONLY = ['gsc-performance', 'gsc-news', STEP, 'gsc-sitemap'];

async function collect(dir, scenario) {
  const run = await runScript('run.mjs', { nodeArgs: ['--import', FIXTURE], args: ['--dry-run', `--only=${ONLY.join(',')}`], env: { SEO_DATA_DIR: dir, GSC_SERVICE_ACCOUNT_JSON: SERVICE_ACCOUNT, FAKE_GOOGLE: scenario } });
  assert.equal(run.code, 0, run.stderr);
  const latest = JSON.parse(await readFile(join(dir, 'latest.json'), 'utf8'));
  const file = join(dir, latest.week, `${STEP}.json`);
  assert.deepEqual(JSON.parse(await readFile(join(dir, latest.week, 'summary.json'), 'utf8')), latest);
  const job = await runScript('job-summary.mjs', { env: { SEO_DATA_DIR: dir } });
  assert.equal(job.code, 0, job.stderr);
  return { latest, file, job: job.stdout };
}

const assertRestIntact = (latest) => {
  for (const name of ONLY.filter((n) => n !== STEP)) assert.equal(latest.steps[name].status, 'ok', name);
  assert.equal(latest.performance.kpi.last28.clicks.current, 56, 'chiffres de toute la recherche inchangés');
  assert.equal(latest.gscConfigured, true);
};

test('collecte réelle : l\'étape écrit son fichier, sa section du résumé et sa ligne du récapitulatif', async () => {
  await withDataDir(async (dir) => {
    const { latest, file, job } = await collect(dir, 'normal');
    assertRestIntact(latest);
    assert.equal(latest.steps[STEP].status, 'ok');
    const out = JSON.parse(await readFile(file, 'utf8'));
    assert.equal(out.periods.last28.totals.clicks, 28);
    assert.equal(latest.generativeAi.kpi.last28.clicks.current, 28);
    assert.match(job, /\| gsc-generative-ai \| ok \|/);
    // Ancres : la ligne de Google reste dans le fichier de la mesure principale, le résumé l'ajoute à sa page.
    const perf = JSON.parse(await readFile(join(dir, latest.week, 'gsc-performance.json'), 'utf8'));
    assert.deepEqual(perf.periods.last28.byPage.map((r) => [r.page, r.impressions]), [[PAGE_A, 2800], [PAGE_A_ANCHOR, 28]]);
    assert.deepEqual(latest.performance.topPages.map((r) => [r.path, r.impressions]), [['/blog/a', 2828]]);
    assert.deepEqual(latest.performance.pageMovers, { up: [], down: [] }, 'même trafic sur les deux périodes : aucun mouvement');
    assert.match(job, /Réponses IA de Google, 28 jours : 28 clics \(\+0\), \d+ impressions \([+-]\d+\), pages montrées : \d+\./);
  });
});

test('collecte réelle : sans aucune impression, l\'étape est ok et le récapitulatif le dit', async () => {
  await withDataDir(async (dir) => {
    const { latest, job } = await collect(dir, 'vide');
    assertRestIntact(latest);
    assert.equal(latest.steps[STEP].status, 'ok');
    assert.equal(latest.generativeAi.hasData, false);
    assert.match(job, /Réponses IA de Google, 28 jours : aucune impression renvoyée par Google\./);
  });
});

for (const [scenario, message] of [['refuse', /^API Google 403 : /], ['inconnu', /^API Google 400 : .*Unknown name "scope"/], ['ignore', /`scope` a été ignoré/]]) {
  test(`collecte réelle : en erreur (${scenario}), l'étape le dit dans le résumé et n'arrête rien`, async () => {
    await withDataDir(async (dir) => {
      const { latest, file, job } = await collect(dir, scenario);
      assertRestIntact(latest);
      assert.equal(latest.steps[STEP].status, 'erreur');
      assert.match(latest.steps[STEP].error, message);
      assert.equal(latest.generativeAi, null);
      assert.equal(existsSync(file), false, 'aucun fichier de chiffres faux ou vides');
      assert.match(job, /\| gsc-generative-ai \| erreur \| /);
      assert.doesNotMatch(job, /Réponses IA de Google, 28 jours/);
    });
  });
}

test('récapitulatif du run : un résumé d\'avant l\'étape, ou sans ses chiffres, ne le casse pas', async () => {
  await withDataDir(async (dir) => {
    for (const generativeAi of [undefined, null, {}, { kpi: {} }]) {
      await writeFile(join(dir, 'latest.json'), JSON.stringify({ week: '2026-W51', steps: { feeds: { status: 'ok' } }, generativeAi }));
      const job = await runScript('job-summary.mjs', { env: { SEO_DATA_DIR: dir } });
      assert.equal(job.code, 0, job.stderr);
      assert.doesNotMatch(job.stdout, /Réponses IA/);
    }
  });
});
