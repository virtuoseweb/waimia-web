// Énumération des pages du balayage GF-1 : lue dans le sitemap du build, jamais vide.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { listPublicPaths, shotName } from '../gf1-cloud-sweep.mjs';

const urlset = (locs) =>
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${locs
    .map((l) => `<url><loc>${l}</loc></url>`)
    .join('')}</urlset>`;

function dist(files) {
  const dir = mkdtempSync(join(tmpdir(), 'gf1-dist-'));
  for (const [name, body] of Object.entries(files)) writeFileSync(join(dir, name), body);
  return dir;
}

test('liste les chemins de tous les sitemap-<n>.xml, sans l index ni doublon', () => {
  const dir = dist({
    'sitemap-index.xml': '<sitemapindex><sitemap><loc>https://waimia.com/sitemap-0.xml</loc></sitemap></sitemapindex>',
    'sitemap-0.xml': urlset(['https://waimia.com/', 'https://waimia.com/services/site-web-ia', 'https://waimia.com/blog/']),
    'sitemap-1.xml': urlset(['https://waimia.com/blog', 'https://waimia.com/contact']),
  });
  assert.deepEqual(listPublicPaths(dir), ['/', '/blog', '/contact', '/services/site-web-ia']);
});

test('sitemap sans URL : refus (un 0/0 PASS serait un faux vert)', () => {
  const dir = dist({ 'sitemap-0.xml': urlset([]) });
  assert.throws(() => listPublicPaths(dir), /aucune URL/);
});

test('build sans sitemap : refus', () => {
  assert.throws(() => listPublicPaths(dist({ 'sitemap-index.xml': '<sitemapindex/>' })), /aucun sitemap/);
});

test('dossier de build absent : refus', () => {
  assert.throws(() => listPublicPaths(join(tmpdir(), 'gf1-absent-' + process.pid)), /introuvable/);
});

test('nom de capture à plat pour un chemin imbriqué', () => {
  assert.equal(shotName('/'), 'index');
  assert.equal(shotName('/services/site-web-ia'), 'services__site-web-ia');
});
