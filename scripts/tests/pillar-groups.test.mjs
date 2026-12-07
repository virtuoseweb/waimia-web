/**
 * pillar-groups.test.mjs · Blocs « Pour aller plus loin » par sous-thème des piliers de la carte
 * thématique (src/lib/internal-mesh.ts, PILLAR_GROUPS ; règle 2 de L.3, lot S71). Sans build : le vrai
 * `meshForPath` est appelé sur les sources (graphe calculé sur disque).
 *
 * Garanties : chaque pilier rend un bloc ; chaque lien déclaré est vivant (indexable, non redirigé,
 * non noindex) et RENDU, dans l'ordre déclaré (aucune troncature muette) ; 5 blocs de 6 liens au plus ;
 * 15 liens déclarés au plus (au-delà : sous-pilier) ; aucun lien vers soi ; aucune source de
 * redirection d'astro.config.mjs parmi les cibles ; SILOS ne vise que des pages vivantes du registre.
 * Usage : node --test scripts/tests/pillar-groups.test.mjs
 */
import './_src-hooks.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
process.chdir(ROOT);
const mesh = await import(join(ROOT, 'src/lib/internal-mesh.ts'));
const { SILOS } = await import(join(ROOT, 'src/data/taxonomies.ts'));
const { PILLAR_GROUPS, meshForPath, meshReport } = mesh;

const live = new Set(meshReport().map((r) => r.route));
const cfg = readFileSync(join(ROOT, 'astro.config.mjs'), 'utf8');
const redirectBlock = /redirects: \{([\s\S]*?)\n {2}\},/.exec(cfg)?.[1] ?? '';
const redirectSources = new Set([...redirectBlock.matchAll(/^ {4}'(\/[^']*)':/gm)].map((m) => m[1]));

test('socle : les sources de redirection et les piliers sont lus (garde contre un motif cassé)', () => {
  assert.ok(redirectSources.size > 20, `${redirectSources.size} redirections lues`);
  assert.ok(Object.keys(PILLAR_GROUPS).length >= 14);
  assert.ok(live.size > 200);
});

for (const [pillar, groups] of Object.entries(PILLAR_GROUPS)) {
  test(`pilier ${pillar} : bloc rendu, liens vivants, aucun tronqué`, () => {
    assert.ok(live.has(pillar), `${pillar} doit être vivant (registre + indexable)`);
    const declared = groups.flatMap((g) => g.hrefs);
    assert.ok(groups.length <= 5, 'plafond de 5 blocs');
    assert.ok(groups.every((g) => g.hrefs.length >= 1 && g.hrefs.length <= 6), 'de 1 à 6 liens par bloc');
    assert.ok(declared.length <= 15, `${declared.length} liens déclarés : au-delà de 15, sous-pilier (règle 2 de L.3)`);
    assert.equal(new Set(declared).size, declared.length, 'aucun doublon dans le pilier');
    assert.ok(!declared.includes(pillar), 'aucun lien vers soi');
    for (const href of declared) {
      assert.ok(live.has(href), `${pillar} → ${href} : page absente, noindex, dépubliée ou redirigée`);
      assert.ok(!redirectSources.has(href), `${pillar} → ${href} : source de redirection d'astro.config.mjs`);
    }
    const data = meshForPath(pillar);
    assert.ok(data, 'le pilier rend un bloc de maillage');
    assert.equal(data.h2_fr, 'Pour aller plus loin');
    assert.ok(data.groups.length <= 5 && data.groups.every((g) => g.links.length <= 6), 'plafonds du schéma related-links');
    const rendered = data.groups.flatMap((g) => g.links.map((l) => l.href));
    const renderedDeclared = rendered.filter((h) => declared.includes(h));
    assert.deepEqual(renderedDeclared, declared, "tout lien déclaré est rendu, dans l'ordre déclaré");
    assert.deepEqual(
      data.groups.slice(0, groups.length).map((g) => g.label_fr),
      groups.map((g) => g.label_fr),
      "les blocs déclarés ouvrent le bloc, dans l'ordre",
    );
    assert.equal(new Set(rendered).size, rendered.length, 'aucun lien rendu deux fois');
    // Pas d'anneau : seuls s'ajoutent la page de service, le guide du silo et un cas client (étapes 3 et 4 du graphe).
    assert.ok(rendered.length - declared.length <= 3, `${rendered.length - declared.length} liens hors déclaration (anneau non désactivé ?)`);
  });
}

test('règle 3 de L.3 : le pilier info de Claude cite la page de service, et inversement', () => {
  const info = meshForPath('/ressources/guides/claude-ia').groups.flatMap((g) => g.links.map((l) => l.href));
  const service = meshForPath('/services/integration-claude').groups.flatMap((g) => g.links.map((l) => l.href));
  assert.ok(info.includes('/services/integration-claude'));
  assert.ok(service.includes('/ressources/guides/claude-ia'));
});

test('SILOS : chaque pilier et chaque guide est une page vivante du registre', () => {
  for (const [key, def] of Object.entries(SILOS)) {
    assert.ok(live.has(def.pillar), `${key}.pillar ${def.pillar} absent ou noindex`);
    if (def.guide) assert.ok(live.has(def.guide), `${key}.guide ${def.guide} absent ou noindex`);
  }
});

test('SILOS alignés sur la carte : pilier info de Claude, des applications et des données', () => {
  assert.equal(SILOS.claude.guide, '/ressources/guides/claude-ia');
  assert.equal(SILOS.claude.pillar, '/ressources/guides/claude-ia');
  assert.equal(SILOS.applications.guide, '/blog/application-metier-exemples-pme');
  assert.equal(SILOS.donnees.guide, '/blog/tableau-de-bord-pme-quelles-donnees-suivre');
});

test('les clés de SILOS ne changent pas (category de ~300 contenus, ?silo=)', () => {
  assert.deepEqual(Object.keys(SILOS), [
    'automatisation', 'agents', 'claude', 'web', 'applications', 'commercial', 'acquisition', 'donnees', 'conseil', 'conformite', 'formation', 'studio',
  ]);
});
