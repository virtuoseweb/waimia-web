// Épreuve de scripts/check-internal-mesh.mjs (règles ajoutées : R4, R1, 7.5a, 7.5c, R3) sans build.
// Le script lit dist/client, src/ et docs/ à partir de sa propre position : chaque cas copie le
// script, sa lib et les fixtures (scripts/tests/fixtures/internal-mesh) dans un dossier jetable,
// y applique une édition, puis lance le vrai exécutable (code de sortie et --json).
// MESH_SCRIPT=<chemin> remplace le script copié (falsification par mutant, hors dépôt).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(HERE, '..', '..');
const FIXTURES = join(HERE, 'fixtures', 'internal-mesh');
const SCRIPT = process.env.MESH_SCRIPT ? resolve(process.env.MESH_SCRIPT) : join(REPO, 'scripts', 'check-internal-mesh.mjs');

/** Arbre jetable : fixtures + script + lib + module des surfaces internes. */
function tree(edit) {
  const root = mkdtempSync(join(tmpdir(), 'mesh-'));
  cpSync(FIXTURES, root, { recursive: true });
  mkdirSync(join(root, 'scripts', 'lib'), { recursive: true });
  mkdirSync(join(root, 'src', 'lib', 'seo'), { recursive: true });
  cpSync(SCRIPT, join(root, 'scripts', 'check-internal-mesh.mjs'));
  cpSync(join(REPO, 'scripts', 'lib', 'dist-scan.mjs'), join(root, 'scripts', 'lib', 'dist-scan.mjs'));
  cpSync(join(REPO, 'src', 'lib', 'seo', 'internal-tools.mjs'), join(root, 'src', 'lib', 'seo', 'internal-tools.mjs'));
  const api = {
    root,
    file: (rel) => join(root, rel),
    read: (rel) => readFileSync(join(root, rel), 'utf8'),
    write: (rel, text) => {
      mkdirSync(dirname(join(root, rel)), { recursive: true });
      writeFileSync(join(root, rel), text);
    },
    page: (sl) => `dist/client/blog/${sl}/index.html`,
    /** Remplace le premier paragraphe du <main> (« Court paragraphe… ») d'un article. */
    intro(sl, html) {
      const rel = api.page(sl);
      const next = api.read(rel).replace(/<p>Court paragraphe[\s\S]*?<\/p>/, `<p>${html}</p>`);
      assert.notEqual(next, api.read(rel), `intro(${sl}) sans effet`);
      api.write(rel, next);
    },
  };
  if (edit) edit(api);
  return api;
}

function run(t, ...args) {
  const r = spawnSync(process.execPath, [t.file('scripts/check-internal-mesh.mjs'), ...args], { cwd: t.root, encoding: 'utf8' });
  return { code: r.status, out: r.stdout, err: r.stderr };
}
function json(t, ...args) {
  const r = run(t, '--json', ...args);
  assert.ok(r.out.startsWith('{'), `sortie JSON attendue, reçu : ${r.out.slice(0, 200)} ${r.err.slice(0, 300)}`);
  return { ...JSON.parse(r.out), code: r.code };
}
const done = (t) => rmSync(t.root, { recursive: true, force: true });
const words = (n) => Array.from({ length: n }, (_, i) => `mot${i}`).join(' ');
const PILLAR = '<a href="/services/automatisations">automatiser les tâches</a>';
const noWarnings = (r) => Object.entries(r.warnings).forEach(([k, v]) => assert.deepEqual(v, [], `${k} devrait être vide`));

test('socle : fixtures sans avertissement, --strict et --strict-new sortent 0', () => {
  const t = tree();
  const r = json(t, '--strict-new');
  noWarnings(r);
  assert.deepEqual(r.notes, []);
  assert.deepEqual([r.orphans, r.weak, r.deep], [[], [], []]);
  assert.equal(r.code, 0);
  assert.equal(run(t, '--strict', '--strict-new').code, 0);
  assert.match(run(t).out, /0 avertissement\(s\) des règles ajoutées/);
  done(t);
});

test('R4 : 4 liens contextuels = avertissement, le chrome (header, fil d\'Ariane, footer) ne compte pas', () => {
  const t = tree((x) => x.intro('a5', 'Rien vers les services.'));
  const r = json(t);
  const hit = r.warnings.commercialWeak.find((w) => w.pathname === '/services/automatisations');
  assert.ok(hit, 'pilier à 4 liens contextuels listé');
  assert.equal(hit.contextual, 4);
  assert.ok(!hit.from.includes('/blog/a5'));
  assert.equal(r.code, 0, 'non bloquant par défaut');
  assert.equal(run(t, '--strict').code, 0, '--strict ne dépend pas des règles ajoutées');
  assert.equal(run(t, '--strict-new').code, 1, '--strict-new bloque');
  assert.match(run(t).out, /BLOQUANTS|sous 5 liens/);
  done(t);
});

test('R4 : une page non commerciale à 3 liens n\'est jamais listée ; 5 liens = pas d\'avertissement', () => {
  const t = tree();
  const r = json(t);
  assert.deepEqual(r.warnings.commercialWeak, []);
  assert.ok(!r.warnings.commercialWeak.some((w) => w.pathname.startsWith('/blog')));
  done(t);
});

// Le <h1> « Article a1 » compte 2 mots : 297 mots de remplissage = lien au 299e mot précédé.
test('R1 : lien précédé de 299 mots passe, de 300 mots avertit', () => {
  const ok = tree((x) => x.intro('a1', `${words(297)} ${PILLAR}`));
  assert.deepEqual(json(ok).warnings.earlyLink, []);
  done(ok);
  const late = tree((x) => x.intro('a1', `${words(298)} ${PILLAR}`));
  const r = json(late);
  assert.deepEqual(r.warnings.earlyLink.map((w) => w.pathname), ['/blog/a1']);
  assert.equal(r.warnings.earlyLink[0].words, 300);
  assert.equal(run(late, '--strict-new').code, 1);
  done(late);
});

test('R1 : aucun lien vers le pilier avertit ; silo à pilier non commercial (c1) jamais évalué', () => {
  const t = tree((x) => x.intro('a2', 'Texte sans lien vers le service.'));
  const r = json(t);
  assert.deepEqual(r.warnings.earlyLink.map((w) => [w.pathname, w.reason]), [['/blog/a2', 'aucun lien contextuel vers le pilier']]);
  assert.ok(!r.warnings.earlyLink.some((w) => w.pathname === '/blog/c1'));
  done(t);
});

test('R1 : le lien du fil d\'Ariane (<nav>) ne compte pas comme lien contextuel', () => {
  const t = tree((x) => {
    x.intro('a3', 'Texte sans lien.');
  });
  // le fil d'Ariane de a3 pointe vers le pilier : il ne doit pas satisfaire la règle
  assert.match(readFileSync(t.file(t.page('a3')), 'utf8'), /<nav aria-label="Fil d'Ariane"><a href="\/services\/automatisations">/);
  assert.deepEqual(json(t).warnings.earlyLink.map((w) => w.pathname), ['/blog/a3']);
  done(t);
});

test('7.5(a) : page du top 30 sans lien vers son pilier avertit ; hors top 30 elle est ignorée', () => {
  const perfFile = 'docs/seo/data/2026-W49/gsc-performance.json';
  const withPages = (x, a1Impressions) => {
    const perf = JSON.parse(x.read(perfFile));
    const fake = Array.from({ length: 30 }, (_, i) => ({ page: `https://waimia.com/fantome-${i}`, impressions: 500 + i }));
    perf.periods.last28.byPage = [...fake, { page: 'https://waimia.com/blog/a1', impressions: a1Impressions }];
    x.write(perfFile, JSON.stringify(perf));
    x.intro('a1', 'Texte sans lien.');
  };
  const out = tree((x) => withPages(x, 1));
  assert.deepEqual(json(out).warnings.topNoPillar, [], '31e page : hors top 30');
  done(out);
  const inn = tree((x) => withPages(x, 9999));
  const r = json(inn);
  assert.deepEqual(r.warnings.topNoPillar, [{ pathname: '/blog/a1', impressions: 9999, pillar: '/services/automatisations' }]);
  done(inn);
});

test('7.5(a) : le dernier dossier de semaine qui contient le fichier est lu, fichier par fichier', () => {
  const t = tree((x) => {
    x.write('docs/seo/data/2026-W50/gsc-index.json', JSON.stringify({ notIndexed: [] }));
    x.write('docs/seo/data/2026-W51/summary.json', '{}');
  });
  const r = json(t);
  assert.deepEqual(r.gscWeek, { performance: '2026-W49', index: '2026-W50' });
  done(t);
});

test('7.5(c) : plus de 30 % d\'ancres identiques avertit ; 20 % ou ancres génériques non', () => {
  const same = (n) => (x) => {
    ['a1', 'a2', 'a3', 'a4', 'a5'].slice(0, n).forEach((sl) => {
      const rel = x.page(sl);
      x.write(rel, x.read(rel).replace(/<a href="\/services\/automatisations">[^<]*<\/a> et/, '<a href="/services/automatisations">Automatisation PME</a> et'));
    });
  };
  const two = tree(same(2));
  const r = json(two);
  assert.deepEqual(r.warnings.anchorShare, [{ pathname: '/services/automatisations', anchor: 'automatisation pme', share: 0.4, links: 5 }]);
  assert.equal(run(two, '--strict-new').code, 1);
  done(two);
  const one = tree(same(1));
  assert.deepEqual(json(one).warnings.anchorShare, [], '1 sur 5 = 20 %');
  done(one);
  const generic = tree((x) => ['a1', 'a2', 'a3', 'a4', 'a5'].forEach((sl) => {
    x.write(x.page(sl), x.read(x.page(sl)).replace(/<a href="\/services\/automatisations">[^<]*<\/a> et/, '<a href="/services/automatisations">En savoir plus</a> et'));
  }));
  assert.deepEqual(json(generic).warnings.anchorShare, [], 'ancres génériques ignorées');
  done(generic);
});

test('7.5(c) : sous 5 liens entrants la part n\'est pas jugée', () => {
  const t = tree((x) => ['a1', 'a2', 'a3', 'a4', 'a5'].forEach((sl, i) => {
    const same = i < 3 ? 'Automatisation PME' : 'ancre libre ' + i;
    if (i < 4) x.write(x.page(sl), x.read(x.page(sl)).replace(/<a href="\/services\/automatisations">[^<]*<\/a> et/, `<a href="/services/automatisations">${same}</a> et`));
    else x.intro(sl, 'Sans lien.');
  }));
  const r = json(t);
  assert.ok(!r.warnings.anchorShare.length, '4 liens : trop peu pour une part');
  done(t);
});

test('R3 : page importante non indexée à 2 liens de pages à impressions avertit (la page sans impressions ne compte pas)', () => {
  const t = tree((x) => {
    for (const sl of ['a3', 'a4', 'a5']) {
      x.write(x.page(sl), x.read(x.page(sl)).replace(/ et <a href="\/services\/autre">[^<]*<\/a>/, ''));
    }
    // une page sans impressions lie /services/autre : elle ne compte pas pour R3
    x.write('dist/client/services/automatisations/index.html', x.read('dist/client/services/automatisations/index.html').replace('<p>Page de service.</p>', '<p>Voir <a href="/services/autre">autre</a>.</p>'));
    // blog non important, non indexé, sans lien : jamais listé
    x.write('docs/seo/data/2026-W49/gsc-index.json', JSON.stringify({ notIndexed: [{ url: 'https://waimia.com/services/autre' }, { url: 'https://waimia.com/blog/a5' }] }));
  });
  const r = json(t);
  assert.deepEqual(r.warnings.notIndexedWeak.map((w) => [w.pathname, w.fromImpressionPages]), [['/services/autre', 2]]);
  assert.equal(run(t, '--strict-new').code, 1);
  done(t);
});

test('R3 : une page indexée (hors notIndexed) n\'est pas évaluée même sans lien', () => {
  const t = tree((x) => x.write('docs/seo/data/2026-W49/gsc-index.json', JSON.stringify({ notIndexed: [] })));
  assert.deepEqual(json(t).warnings.notIndexedWeak, []);
  done(t);
});

test('données GSC et taxonomie absentes : règles ignorées avec notes, aucun plantage, sortie 0', () => {
  const t = tree((x) => {
    rmSync(x.file('docs'), { recursive: true });
    rmSync(x.file('src/data'), { recursive: true });
  });
  const r = json(t, '--strict-new');
  assert.equal(r.code, 0);
  assert.ok(r.notes.some((n) => /taxonomies/.test(n)));
  assert.ok(r.notes.some((n) => /gsc-performance/.test(n)));
  assert.ok(r.notes.some((n) => /gsc-index/.test(n)));
  done(t);
});

const OUT_LINKS = '<p><a href="/services/agents-ia">agents</a> <a href="/audit-ia-pme">audit</a></p>';
const stripOut = (x, sl, replacement = '') => x.write(x.page(sl), x.read(x.page(sl)).replace(OUT_LINKS, replacement));

test('R2 : un des 10 contenus top impressions avec 1 seul lien vers le tableau 21.2 avertit', () => {
  const t = tree((x) => stripOut(x, 'a1', '<p><a href="/services/agents-ia">agents</a></p>'));
  const r = json(t);
  assert.deepEqual(r.warnings.topOutbound.map((w) => [w.pathname, w.commercialLinks, w.targets]), [['/blog/a1', 1, ['/services/agents-ia']]]);
  assert.equal(r.code, 0);
  assert.equal(run(t, '--strict-new').code, 1);
  done(t);
});

test('R2 : deux liens vers la même page comptent pour un ; liens hors tableau 21.2 ne comptent pas', () => {
  const t = tree((x) => stripOut(x, 'a2', '<p><a href="/services/agents-ia">a</a> <a href="/services/agents-ia">b</a> <a href="/services/autre">c</a></p>'));
  assert.deepEqual(json(t).warnings.topOutbound.map((w) => w.pathname), ['/blog/a2']);
  done(t);
});

test('R2 : 2 liens distincts = pas d\'avertissement (socle) ; un contenu hors du top 10 n\'est pas évalué', () => {
  const ok = tree();
  assert.deepEqual(json(ok).warnings.topOutbound, []);
  done(ok);
  const t = tree((x) => {
    const perf = JSON.parse(x.read('docs/seo/data/2026-W49/gsc-performance.json'));
    const fake = Array.from({ length: 10 }, (_, i) => ({ page: `https://waimia.com/blog/fantome-${i}`, impressions: 5000 + i }));
    perf.periods.last28.byPage.push(...fake);
    x.write('docs/seo/data/2026-W49/gsc-performance.json', JSON.stringify(perf));
    stripOut(x, 'a1');
  });
  assert.deepEqual(json(t).warnings.topOutbound, [], 'a1 est 11e ou plus : ignoré, les fantômes ne sont pas au build');
  done(t);
});
