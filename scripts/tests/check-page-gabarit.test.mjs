import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { classify, loadGabarits, matchGabarits, normalise } from '../check-page-gabarit.mjs';

const ROOT = new URL('../../', import.meta.url);
const recipes = JSON.parse(readFileSync(new URL('src/data/page-recipes.json', ROOT), 'utf8')).recipes;
const gabarits = loadGabarits(recipes);
const catalogue = new Set(readdirSync(new URL('src/sections/', ROOT)));

test('motifs réels : une URL = un gabarit', () => {
  const cas = { '/services/agents-ia': 'G1', '/lp/systeme-acquisition': 'G3', '/cas-clients/amploi': 'G4', '/ressources/outils/prix-llm-pme': 'G5', '/blog/un-article': 'G6', '/ressources/guides/claude-ia': 'G7', '/ressources/comparatifs/n8n-vs-make': 'G8', '/blog': 'G9', '/ressources': 'G9', '/secteurs/agence': 'G10', '/implantations/lyon': 'G11', '/offres/pack': 'G2' };
  for (const [url, g] of Object.entries(cas)) assert.deepEqual(matchGabarits(url, gabarits), [g], url);
  assert.deepEqual(matchGabarits('/blog/', gabarits), ['G9'], 'barre finale ignorée');
});

test('sans gabarit : page légale et sous-chemin profond', () => {
  const { sans, rattachees } = classify(['/cgv', '/services/a/b', '/blog/x', '/inconnue'], gabarits);
  assert.deepEqual(sans, ['/services/a/b', '/inconnue']);
  assert.equal(matchGabarits('/cgv', gabarits)[0], 'HG');
  assert.equal(matchGabarits('/', gabarits)[0], 'HG');
  assert.equal(rattachees.length, 2);
});

test('ambigu : deux gabarits sur le même motif', () => {
  const doublon = loadGabarits([{ gabarit: 'GA', route: '/x/<slug>' }, { gabarit: 'GB', route: '/x/<slug>' }]);
  const { ambigues } = classify(['/x/p'], doublon);
  assert.deepEqual(ambigues, [['/x/p', ['GA', 'GB']]]);
});

test('normalise', () => {
  assert.equal(normalise('/a/b/?q=1#h'), '/a/b');
  assert.equal(normalise('/'), '/');
});

test('recettes : G1 à G11 une fois, types au catalogue, G1 renvoie à service-g1, G3 noindex en 9 sections', () => {
  assert.deepEqual(gabarits.map((g) => g.gabarit), [...Array.from({ length: 11 }, (_, i) => `G${i + 1}`), 'HG']);
  for (const g of gabarits.filter((x) => x.gabarit !== 'HG')) {
    const types = [...(g.sections ?? []), ...(g.variantesOuverture ?? [])];
    for (const t of types) assert.ok(catalogue.has(t) && existsSync(new URL(`src/sections/${t}/`, ROOT)), `${g.gabarit} : type inconnu ${t}`);
    assert.ok(g.variantesOuverture.length >= 2 && g.variantesOuverture.length <= 3, `${g.gabarit} variantes`);
  }
  const g1 = gabarits.find((g) => g.gabarit === 'G1');
  assert.ok(recipes.some((r) => r.archetype === g1.renvoi) && !g1.sections);
  const g3 = gabarits.find((g) => g.gabarit === 'G3');
  assert.equal(g3.indexable, false);
  assert.equal(g3.sections.length, 9);
});
