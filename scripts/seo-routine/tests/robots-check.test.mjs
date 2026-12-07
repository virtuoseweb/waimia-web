import { test } from 'node:test';
import assert from 'node:assert/strict';
import { assessRobots, checkRobots } from '../robots-check.mjs';
import { renderRobots } from '../../../src/integrations/robots.mjs';

const SITEMAP = 'https://waimia.com/sitemap-index.xml';
// Le robots.txt que le build écrit (même fonction), donc le contrôle ne peut pas diverger du générateur.
const GOOD = renderRobots({ userAgents: ['GPTBot'], allow: ['/'], disallow: ['/api/'], sitemap: [SITEMAP] });

const fakeFetch = (status, body, type = 'text/plain; charset=utf-8', extra = {}) => async () => ({
  status,
  headers: new Headers({ 'content-type': type, ...extra }),
  text: async () => body,
});

test('robots : le fichier écrit par le build est conforme', () => {
  assert.deepEqual(assessRobots(GOOD, { sitemapUrl: SITEMAP }), []);
});

test('robots : « Disallow: / » qui ferme tout le site est signalé', () => {
  const p = assessRobots(GOOD.replace('Disallow: /api/', 'Disallow: /'), { sitemapUrl: SITEMAP });
  assert.ok(p.some((x) => x.includes('ferme tout le site')));
});

test('robots : un commentaire ne compte pas comme règle', () => {
  const p = assessRobots('# User-agent: *\n# Sitemap: ' + SITEMAP + '\n', { sitemapUrl: SITEMAP });
  assert.equal(p.length, 3);
});

test('robots : ligne Sitemap manquante signalée', () => {
  const p = assessRobots(GOOD.replace(`Sitemap: ${SITEMAP}`, ''), { sitemapUrl: SITEMAP });
  assert.deepEqual(p, [`ligne « Sitemap: ${SITEMAP} » absente`]);
});

test('robots : 200 en text/plain conforme pour les deux agents', async () => {
  const r = await checkRobots({ fetchImpl: fakeFetch(200, GOOD), sitemapUrl: SITEMAP });
  assert.equal(r.ok, true);
  assert.deepEqual(r.results.map((x) => x.agent), ['navigateur', 'googlebot']);
});

test('robots : 503 (pare-feu, panne) fait échouer le contrôle', async () => {
  const r = await checkRobots({ fetchImpl: fakeFetch(503, ''), sitemapUrl: SITEMAP });
  assert.equal(r.ok, false);
  assert.match(r.results[0].problems[0], /statut HTTP 503/);
});

test('robots : redirection signalée avec sa cible', async () => {
  const r = await checkRobots({ fetchImpl: fakeFetch(301, '', 'text/html', { location: 'https://www.waimia.com/robots.txt' }), sitemapUrl: SITEMAP });
  assert.match(r.results[0].problems[0], /301 vers https:\/\/www\.waimia\.com/);
});

test('robots : page HTML servie à la place du fichier signalée', async () => {
  const r = await checkRobots({ fetchImpl: fakeFetch(200, GOOD, 'text/html'), sitemapUrl: SITEMAP });
  assert.match(r.results[0].problems[0], /text\/plain/);
});

test('robots : erreur réseau rendue lisible, sans exception', async () => {
  const r = await checkRobots({ fetchImpl: async () => { throw new Error('ECONNRESET'); }, sitemapUrl: SITEMAP });
  assert.equal(r.ok, false);
  assert.match(r.results[1].problems[0], /lecture impossible : ECONNRESET/);
});
