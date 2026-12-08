// Tests de la garde des liens contextuels entrants (Q6), sur un mini dist temporaire.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), '..', 'check-entrants-contextuels.mjs');

/** pages : { '/chemin': { main: '<a ...>', hors: '<nav>…', head: '' } } ; sitemap = toutes sauf noindex. */
function monter(pages, { sitemap = true } = {}) {
  const dist = mkdtempSync(join(tmpdir(), 'entrants-'));
  const locs = [];
  for (const [chemin, p] of Object.entries(pages)) {
    const dir = chemin === '/' ? dist : join(dist, chemin);
    mkdirSync(dir, { recursive: true });
    const html = `<!doctype html><html><head>${p.head || ''}</head><body>${p.hors || ''}<main>${p.main || ''}</main></body></html>`;
    writeFileSync(join(dir, 'index.html'), html);
    if (!(p.head || '').includes('noindex')) locs.push(`<url><loc>https://waimia.com${chemin}</loc></url>`);
  }
  if (sitemap) writeFileSync(join(dist, 'sitemap-0.xml'), `<urlset>${locs.join('')}</urlset>`);
  return dist;
}
const lien = (h) => `<p>Voir <a href="${h}">la page</a>.</p>`;
const sources = (n, cible) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`/s${i}`, { main: lien(cible) }]));
// Pages sources : elles-mêmes sous le seuil, donc listées en référence pour isoler la cible.
const refSources = (n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [`/s${i}`, 0]));

function lancer(dist, reference) {
  const dossierRef = mkdtempSync(join(tmpdir(), 'entrants-ref-'));
  const ref = join(dossierRef, 'reference.json');
  writeFileSync(ref, JSON.stringify({ seuil: 3, pages: reference }));
  const r = spawnSync('node', [SCRIPT, '--dist', dist, '--reference', ref], { encoding: 'utf8' });
  rmSync(dossierRef, { recursive: true, force: true });
  return { code: r.status, sortie: r.stdout + r.stderr };
}
const nettoyer = (d) => rmSync(d, { recursive: true, force: true });

test('page neuve à 2 sources : rouge, avec sources et remède', () => {
  const d = monter({ '/cible': { main: '' }, ...sources(2, '/cible') });
  const r = lancer(d, refSources(2));
  assert.equal(r.code, 1);
  assert.match(r.sortie, /\/cible : 2 source/);
  assert.match(r.sortie, /\/s0, \/s1/);
  assert.match(r.sortie, /même silo/);
  nettoyer(d);
});

test('page neuve à 3 sources : vert', () => {
  const d = monter({ '/cible': { main: '' }, ...sources(3, '/cible') });
  const r = lancer(d, refSources(3));
  assert.equal(r.code, 0, r.sortie);
  nettoyer(d);
});

test('menu, pied de page et bloc related-links ne comptent pas', () => {
  const pages = { '/cible': { main: '' } };
  pages['/a'] = { hors: '<nav><a href="/cible">m</a></nav>', main: '' };
  pages['/b'] = { hors: '<footer><a href="/cible">f</a></footer>', main: '' };
  pages['/c'] = { main: '<section class="related-links"><a href="/cible">r</a></section>' };
  pages['/d'] = { main: '<nav aria-label="Sommaire"><a href="/cible">s</a></nav>' };
  const d = monter(pages);
  const r = lancer(d, { '/a': 0, '/b': 0, '/c': 0, '/d': 0 });
  assert.equal(r.code, 1);
  assert.match(r.sortie, /\/cible : 0 source/);
  nettoyer(d);
});

test('source dupliquée : compte une fois', () => {
  const pages = { '/cible': { main: '' }, '/s0': { main: lien('/cible') + lien('/cible') + lien('/cible') }, '/s1': { main: lien('/cible') } };
  const d = monter(pages);
  const r = lancer(d, { '/s0': 0, '/s1': 0 });
  assert.equal(r.code, 1);
  assert.match(r.sortie, /\/cible : 2 source/);
  nettoyer(d);
});

test('page noindex : ignorée, et ses liens ne comptent pas', () => {
  const pages = { '/cible': { main: '' }, ...sources(2, '/cible'), '/prive': { head: '<meta name="robots" content="noindex">', main: lien('/cible') } };
  const d = monter(pages);
  const r = lancer(d, refSources(2));
  assert.equal(r.code, 1);
  assert.match(r.sortie, /\/cible : 2 source/);
  assert.doesNotMatch(r.sortie, /\/prive :/);
  nettoyer(d);
});

test('référence : dette stable tolérée, perte de source rouge', () => {
  const pages = { '/cible': { main: '' }, ...sources(2, '/cible') };
  const d = monter(pages);
  const ok = lancer(d, { ...refSources(2), '/cible': 2 });
  assert.equal(ok.code, 0, ok.sortie);
  // cliquet : la référence disait 2 sources, il n'y en a plus qu'une
  const d1 = monter({ '/cible': { main: '' }, ...sources(1, '/cible') });
  const cliquet = lancer(d1, { ...refSources(1), '/cible': 2 });
  nettoyer(d1);
  assert.equal(cliquet.code, 1);
  assert.match(cliquet.sortie, /a perdu des sources/);
  nettoyer(d);
});

test('référence : guérison (3 sources) rouge avec consigne de retrait', () => {
  const d = monter({ '/cible': { main: '' }, ...sources(3, '/cible') });
  const r = lancer(d, { ...refSources(3), '/cible': 2 });
  assert.equal(r.code, 1);
  assert.match(r.sortie, /retirer l'entrée de la référence/);
  nettoyer(d);
});

test('référence : page disparue rouge', () => {
  const d = monter({ '/s0': { main: '' } });
  const r = lancer(d, { '/s0': 0, '/fantome': 1 });
  assert.equal(r.code, 1);
  assert.match(r.sortie, /\/fantome : n'existe plus/);
  nettoyer(d);
});

test('dist absent ou sans sitemap : code 2', () => {
  const absent = lancer(join(tmpdir(), 'entrants-inexistant-xyz'), {});
  assert.equal(absent.code, 2);
  const d = monter({ '/s0': { main: '' } }, { sitemap: false });
  const r = lancer(d, {});
  assert.equal(r.code, 2);
  nettoyer(d);
});
