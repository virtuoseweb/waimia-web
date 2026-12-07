/**
 * sitemap-actualites.test.mjs · règle P4 : une actualité publiée il y a plus de 90 jours et sans
 * impression GSC sort du sitemap ; <90 j, impressions > 0, exception, donnée absente : gardée.
 * Sans build ; lit des données GSC factices (jamais docs/seo/data du dépôt).
 * Usage : node --test scripts/tests/sitemap-actualites.test.mjs
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import sitemapHygiene, {
  staleNewsPaths,
  readGscImpressions,
  readNewsEntries,
  readNewsExceptions,
} from '../../src/integrations/sitemap-hygiene.mjs';

const NOW = new Date('2026-12-07T12:00:00Z');
const daysAgo = (n, ref = NOW) => new Date(ref.getTime() - n * 86_400_000).toISOString();
const news = [
  { path: '/blog/vieille-muette', publishedAt: daysAgo(120) },
  { path: '/blog/vieille-vue', publishedAt: daysAgo(120) },
  { path: '/blog/vieille-exception', publishedAt: daysAgo(120) },
  { path: '/blog/recente-muette', publishedAt: daysAgo(30) },
  { path: '/blog/pile-90', publishedAt: daysAgo(90) },
];
const impressions = new Map([['/blog/vieille-vue', 3]]);
const exceptions = new Set(['/blog/vieille-exception']);

test('> 90 j et 0 impression : retirée', () => {
  assert.ok(staleNewsPaths({ news, impressions, exceptions, now: NOW }).has('/blog/vieille-muette'));
});
test('< 90 j : gardée (exactement 90 j aussi)', () => {
  const s = staleNewsPaths({ news, impressions, exceptions, now: NOW });
  assert.ok(!s.has('/blog/recente-muette'));
  assert.ok(!s.has('/blog/pile-90'));
});
test('impressions > 0 : gardée', () => {
  assert.ok(!staleNewsPaths({ news, impressions, exceptions, now: NOW }).has('/blog/vieille-vue'));
});
test('exception : gardée (et retirée sans l exception)', () => {
  assert.ok(!staleNewsPaths({ news, impressions, exceptions, now: NOW }).has('/blog/vieille-exception'));
  assert.ok(staleNewsPaths({ news, impressions, now: NOW }).has('/blog/vieille-exception'));
});
test('données absentes : rien retiré', () => {
  assert.equal(staleNewsPaths({ news, impressions: null, exceptions, now: NOW }).size, 0);
});

// ─── lecture réelle sur des fichiers temporaires ────────────────────────────────────────
const roots = [];
function mkRoot(files) {
  const root = mkdtempSync(join(tmpdir(), 'actu-'));
  roots.push(root);
  for (const [rel, content] of Object.entries(files)) {
    mkdirSync(dirname(join(root, rel)), { recursive: true });
    writeFileSync(join(root, rel), typeof content === 'string' ? content : JSON.stringify(content));
  }
  return root;
}
test.after(() => roots.forEach((r) => rmSync(r, { recursive: true, force: true })));

const gsc = (generatedAt, pages) => ({
  generatedAt,
  periods: { last28: { byPage: pages.map((p) => ({ page: p, impressions: 5 })) }, previous28: { byPage: [] } },
});

test('readGscImpressions : prend la semaine la plus récente, normalise les URL', () => {
  const r = mkRoot({
    'docs/seo/data/2026-W49/gsc-performance.json': gsc(daysAgo(7), ['https://waimia.com/blog/ancienne-semaine']),
    'docs/seo/data/2026-W50/gsc-performance.json': gsc(daysAgo(1), ['https://waimia.com/blog/vue/']),
  });
  const out = readGscImpressions(join(r, 'docs/seo/data'), NOW);
  assert.equal(out.week, '2026-W50');
  assert.equal(out.byPath.get('/blog/vue'), 5);
  assert.ok(!out.byPath.has('/blog/ancienne-semaine'));
});
test('readGscImpressions : absent, illisible, vide ou périmé : null', () => {
  assert.equal(readGscImpressions(join(tmpdir(), 'inexistant-xyz'), NOW), null);
  const illisible = mkRoot({ 'docs/seo/data/2026-W50/gsc-performance.json': '{pas du json' });
  assert.equal(readGscImpressions(join(illisible, 'docs/seo/data'), NOW), null);
  const vide = mkRoot({ 'docs/seo/data/2026-W50/gsc-performance.json': gsc(daysAgo(1), []) });
  assert.equal(readGscImpressions(join(vide, 'docs/seo/data'), NOW), null);
  const perime = mkRoot({ 'docs/seo/data/2026-W40/gsc-performance.json': gsc(daysAgo(60), ['https://waimia.com/blog/x']) });
  assert.equal(readGscImpressions(join(perime, 'docs/seo/data'), NOW), null);
});

test('readNewsEntries / readNewsExceptions', () => {
  const r = mkRoot({
    'src/content/blog/a.json': { slug: 'a', type: 'actualite', publishedAt: daysAgo(100) },
    'src/content/blog/b.json': { slug: 'b', type: 'article', publishedAt: daysAgo(100) },
    'src/content/blog/c.json': { slug: 'c', type: 'actualite', seo: { noindex: true }, publishedAt: daysAgo(100) },
    'src/data/sitemap-actualites-exceptions.json': { paths: ['/blog/a/'] },
  });
  assert.deepEqual(readNewsEntries(r).map((n) => n.path), ['/blog/a']);
  assert.ok(readNewsExceptions(r).has('/blog/a'));
  assert.equal(readNewsExceptions(mkRoot({})).size, 0);
});

test('fichier d exceptions du dépôt : JSON valide, commentaire et tableau paths', () => {
  const f = JSON.parse(readFileSync(new URL('../../src/data/sitemap-actualites-exceptions.json', import.meta.url), 'utf8'));
  assert.equal(typeof f.$comment, 'string');
  assert.ok(Array.isArray(f.paths));
});

// ─── de bout en bout par le hook ─────────────────────────────────────────────────────────
async function runHook(files) {
  const root = mkRoot(files);
  const hooks = sitemapHygiene().hooks;
  hooks['astro:config:done']({ config: { root: pathToFileURL(root + '/') } });
  const logs = [];
  await hooks['astro:build:done']({
    dir: pathToFileURL(join(root, 'dist') + '/'),
    logger: { info: (m) => logs.push(['info', m]), warn: (m) => logs.push(['warn', m]) },
  });
  const xml = readFileSync(join(root, 'dist/sitemap-0.xml'), 'utf8');
  return { locs: [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]), logs };
}
const U = 'https://waimia.com';
const html = (slug) => `<html><head><link rel="canonical" href="${U}/blog/${slug}"></head></html>`;
const slugs = ['muette', 'vue', 'exception', 'recente'];
const real = new Date();
const dist = () => ({
  ...Object.fromEntries(slugs.map((s) => [`dist/blog/${s}/index.html`, html(s)])),
  'dist/sitemap-0.xml': '<urlset>' + slugs.map((s) => `<url><loc>${U}/blog/${s}</loc></url>`).join('') + '</urlset>',
});
const content = () => ({
  'src/content/blog/muette.json': { slug: 'muette', type: 'actualite', publishedAt: daysAgo(120, real) },
  'src/content/blog/vue.json': { slug: 'vue', type: 'actualite', publishedAt: daysAgo(120, real) },
  'src/content/blog/exception.json': { slug: 'exception', type: 'actualite', publishedAt: daysAgo(120, real) },
  'src/content/blog/recente.json': { slug: 'recente', type: 'actualite', publishedAt: daysAgo(10, real) },
  'src/data/sitemap-actualites-exceptions.json': { paths: ['/blog/exception'] },
});

test('hook : seule l actualité ancienne sans impression ni exception sort du sitemap', async () => {
  const { locs } = await runHook({
    ...dist(),
    ...content(),
    'docs/seo/data/2026-W50/gsc-performance.json': {
      generatedAt: real.toISOString(),
      periods: { last28: { byPage: [{ page: `${U}/blog/vue`, impressions: 2 }, { page: `${U}/`, impressions: 9 }] } },
    },
  });
  assert.deepEqual(locs.sort(), [`${U}/blog/exception`, `${U}/blog/recente`, `${U}/blog/vue`]);
});

test('hook : sans donnée GSC, rien n est retiré et un avertissement est écrit', async () => {
  const { locs, logs } = await runHook({ ...dist(), ...content() });
  assert.equal(locs.length, 4);
  assert.ok(logs.some(([lvl, m]) => lvl === 'warn' && /GSC/.test(m)));
});
