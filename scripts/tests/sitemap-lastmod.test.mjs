/**
 * sitemap-lastmod.test.mjs · règle A4 : lastmod ne bouge que si le CONTENU de la page bouge ;
 * le sitemap exclut noindex, redirections (REDIRECTED_PATHS) et canonical différent.
 * Sans build, sur des racines temporaires (jamais sur lastmod.generated.json du dépôt).
 * Usage : node --test scripts/tests/sitemap-lastmod.test.mjs
 */
import './_src-hooks.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, utimesSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { lastmodFor } from '../../src/lib/seo/lastmod.mjs';
import sitemapHygiene, { exclusionReason } from '../../src/integrations/sitemap-hygiene.mjs';
import { REDIRECTED_PATHS } from '../../src/data/depublished.ts';

const roots = [];
function mkRoot(files) {
  const root = mkdtempSync(join(tmpdir(), 'lastmod-'));
  roots.push(root);
  for (const [rel, content] of Object.entries(files)) {
    mkdirSync(dirname(join(root, rel)), { recursive: true });
    writeFileSync(join(root, rel), typeof content === 'string' ? content : JSON.stringify(content, null, 2));
  }
  return root;
}
test.after(() => roots.forEach((r) => rmSync(r, { recursive: true, force: true })));

const snapshot = (routes) => ({ $comment: 'test', routes });
const post = { slug: 'a', title_fr: 'Titre', body_sections: [{ html_fr: '<p>Texte</p>' }], publishedAt: '2026-10-01T08:00:00+02:00' };
const base = () => ({
  'src/content/blog/a.json': post,
  'src/data/lastmod.generated.json': snapshot({ '/blog/a': '2026-10-02' }),
});

test('contenu identique : même lastmod, appels répétés et racines distinctes', () => {
  const r1 = mkRoot(base());
  const r2 = mkRoot(base());
  assert.equal(lastmodFor('/blog/a', r1), '2026-10-02');
  assert.equal(lastmodFor('/blog/a', r1), lastmodFor('/blog/a', r2));
  assert.equal(lastmodFor('/blog/a/', r1), '2026-10-02', 'barre finale sans effet');
});

test('JSON reformaté sans changer le contenu : lastmod inchangé', () => {
  const r1 = mkRoot(base());
  const r2 = mkRoot({ ...base(), 'src/content/blog/a.json': JSON.stringify(post) + '\n\n' });
  assert.equal(lastmodFor('/blog/a', r2), lastmodFor('/blog/a', r1));
});

test('régénération d agrégat et fichiers hors route : lastmod inchangé', () => {
  const before = lastmodFor('/blog/a', mkRoot(base()));
  const r = mkRoot({
    ...base(),
    'src/data/ds-section-manifest.json': { regenere: 1 },
    'src/data/section-quickref.json': { regenere: 2 },
    'src/content/dashboard-seo/x.json': { slug: 'x', updatedAt: '2026-12-30' },
    'src/pages/index.astro': '---\n---\n',
  });
  const old = new Date('2020-01-01');
  utimesSync(join(r, 'src/data/ds-section-manifest.json'), new Date(), old);
  assert.equal(lastmodFor('/blog/a', r), before);
  assert.equal(lastmodFor('/blog/a', r), '2026-10-02');
});

test('mtime ou date de build : jamais utilisés', () => {
  const r = mkRoot(base());
  utimesSync(join(r, 'src/content/blog/a.json'), new Date(), new Date('2030-01-01'));
  assert.equal(lastmodFor('/blog/a', r), '2026-10-02');
});

test('modification réelle déclarée (updatedAt) : lastmod avance', () => {
  const r = mkRoot({ ...base(), 'src/content/blog/a.json': { ...post, updatedAt: '2026-11-20T09:00:00+01:00' } });
  assert.equal(lastmodFor('/blog/a', r), '2026-11-20');
});

test('updatedAt plus ancien que l instantané : la date la plus récente gagne, pas de recul', () => {
  const r = mkRoot({ ...base(), 'src/content/blog/a.json': { ...post, updatedAt: '2026-09-01' } });
  assert.equal(lastmodFor('/blog/a', r), '2026-10-02');
});

test('modification réelle vue par l instantané : lastmod avance', () => {
  const r = mkRoot({ ...base(), 'src/data/lastmod.generated.json': snapshot({ '/blog/a': '2026-12-01' }) });
  assert.equal(lastmodFor('/blog/a', r), '2026-12-01');
});

test('publishedAt sert de repli sans instantané ; route inconnue : null, aucune date inventée', () => {
  const r = mkRoot({ 'src/content/blog/a.json': post });
  assert.equal(lastmodFor('/blog/a', r), '2026-10-01', 'publishedAt');
  assert.equal(lastmodFor('/blog/inconnu', r), null);
  const sansDate = mkRoot({ 'src/content/blog/b.json': { slug: 'b', title_fr: 'Sans date' } });
  assert.equal(lastmodFor('/blog/b', sansDate), null, 'fichier sans date ni instantané : pas de lastmod');
});

test('page dont le texte vit dans src/data/pages : ce fichier date la route', () => {
  const r = mkRoot({
    'src/pages/tarifs.astro': "---\nimport rawData from '../data/pages/tarifs.json';\n---\n<main />",
    'src/pages/tarifs/marketing-digital.astro': "---\nimport d from '../../data/pages/tarifs-marketing-digital.json';\n---\n<main />",
    'src/data/pages/tarifs.json': { updatedAt: '2026-12-24' },
    'src/data/pages/tarifs-marketing-digital.json': { updatedAt: '2026-12-20' },
    'src/data/lastmod.generated.json': snapshot({ '/tarifs': '2026-10-04', '/tarifs/marketing-digital': '2026-10-04' }),
  });
  assert.equal(lastmodFor('/tarifs', r), '2026-12-24');
  assert.equal(lastmodFor('/tarifs/marketing-digital', r), '2026-12-20');
});

test('hub : suit ses enfants ; l accueil ne porte pas la date du site', () => {
  const r = mkRoot({
    ...base(),
    'src/data/lastmod.generated.json': snapshot({ '/': '2026-01-01', '/blog': '2026-01-02', '/blog/a': '2026-12-01' }),
  });
  assert.equal(lastmodFor('/blog', r), '2026-12-01');
  assert.equal(lastmodFor('/', r), '2026-01-01');
});

// ─── exclusions du sitemap sur un mini-jeu de données ───────────────────────────────────

const page = (head) => `<!doctype html><html><head>${head}</head><body></body></html>`;
const U = 'https://waimia.com';

test('exclusionReason : noindex, redirection, canonical différent, absente ; page saine gardée', () => {
  assert.equal(exclusionReason(null, `${U}/a`), 'absente du build');
  assert.equal(exclusionReason(page('<meta name="robots" content="noindex,follow">'), `${U}/a`), 'noindex');
  assert.equal(exclusionReason(page('<meta http-equiv="refresh" content="0;url=/b">'), `${U}/a`), 'redirection');
  assert.match(exclusionReason(page(`<link rel="canonical" href="${U}/autre">`), `${U}/a`), /^canonical vers /);
  assert.equal(exclusionReason(page(`<link rel="canonical" href="${U}/a/">`), `${U}/a`), null);
  assert.equal(exclusionReason(page('<meta name="robots" content="index,follow">'), `${U}/a`), null);
});

test('hook sur un dist factice : retire noindex, REDIRECTED_PATHS et canonical ; garde le reste', async () => {
  const [redirected] = Object.keys(REDIRECTED_PATHS);
  assert.ok(redirected, 'REDIRECTED_PATHS non vide');
  const dist = mkRoot({
    'dist/index.html': page(`<link rel="canonical" href="${U}/">`),
    'dist/saine/index.html': page(`<link rel="canonical" href="${U}/saine">`),
    'dist/privee/index.html': page('<meta name="robots" content="noindex,follow">'),
    [`dist${redirected}/index.html`]: page(`<meta http-equiv="refresh" content="0;url=${REDIRECTED_PATHS[redirected]}">`),
    'dist/dupli/index.html': page(`<link rel="canonical" href="${U}/saine">`),
    'dist/sitemap-0.xml':
      '<urlset>' +
      [`${U}`, `${U}/saine`, `${U}/privee`, `${U}${redirected}`, `${U}/dupli`, `${U}/fantome`]
        .map((u) => `<url><loc>${u}</loc></url>`)
        .join('') +
      '</urlset>',
  });
  const root = mkRoot({}); // sans docs/seo/data : P4 n'intervient pas ici
  const hooks = sitemapHygiene().hooks;
  hooks['astro:config:done']({ config: { root: pathToFileURL(root + '/') } });
  const logs = [];
  await hooks['astro:build:done']({
    dir: pathToFileURL(join(dist, 'dist') + '/'),
    logger: { info: (m) => logs.push(m), warn: (m) => logs.push(m) },
  });
  const xml = (await import('node:fs')).readFileSync(join(dist, 'dist/sitemap-0.xml'), 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(locs, [`${U}/`, `${U}/saine`]);
});
