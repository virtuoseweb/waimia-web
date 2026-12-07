import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { analyser, analyserHtml, formeAncre } from '../check-maillage.mjs';

const SCRIPT = join(dirname(fileURLToPath(import.meta.url)), '..', 'check-maillage.mjs');

function page(main, { noindex = false } = {}) {
  return `<!doctype html><html><head>${noindex ? '<meta name="robots" content="noindex, follow">' : ''}</head><body>
<header><nav><a href="/services/agents-ia">Menu agents</a></nav></header>
<main>${main}</main><footer><a href="/blog/orphelin">pied</a></footer></body></html>`;
}

function fabriquer() {
  const racine = mkdtempSync(join(tmpdir(), 'maillage-'));
  const dist = join(racine, 'dist', 'client');
  const ecrire = (chemin, contenu) => {
    const f = join(dist, chemin, 'index.html');
    mkdirSync(dirname(f), { recursive: true });
    writeFileSync(f, contenu);
  };
  const long = '<p>' + 'texte '.repeat(300) + '</p>';
  ecrire('services/agents-ia', page('<h1>Agents IA</h1><p>Pilier.</p>'));
  // contextuel exact, dans le premier tiers
  ecrire('blog/a', page('<p>Voir <a href="/services/agents-ia">agent IA entreprise</a>.</p>' + long));
  // seul lien vers le pilier dans la nav (ignoré) et dans un bloc de maillage
  ecrire('blog/b', page('<nav><a href="/services/agents-ia">nav dans main</a></nav><p>Sans lien.</p>' + long + '<div class="related-links"><a href="/blog/c">lire c</a><a href="/services/agents-ia">bloc</a></div>'));
  // lien vers une redirection
  ecrire('blog/c', page('<p><a href="/ancien">ancien</a> et <a href="/blog/nx">noindex</a> et <a href="/blog/perdu">perdu</a></p>'));
  // lien contextuel hors du premier tiers
  ecrire('blog/e', page(long + '<p><a href="/services/agents-ia">agents IA pour entreprise</a></p>'));
  ecrire('blog/nx', page('<p>nx</p>', { noindex: true }));
  writeFileSync(
    join(dist, 'sitemap-0.xml'),
    '<urlset>' +
      ['/services/agents-ia', '/blog/a', '/blog/b', '/blog/c', '/blog/e']
        .map((p) => `<url><loc>https://waimia.com${p}</loc></url>`)
        .join('') +
      '</urlset>',
  );
  mkdirSync(join(racine, '.vercel', 'output'), { recursive: true });
  writeFileSync(
    join(racine, '.vercel', 'output', 'config.json'),
    JSON.stringify({ routes: [{ src: '^/ancien$', headers: { Location: '/blog/a' }, status: 301 }] }),
  );
  const donnees = {
    silos: [
      {
        id: 'agents-ia',
        pilier: '/services/agents-ia',
        piliersEquivalents: [],
        carteSilos: [],
        ancresExactes: ['agent ia entreprise'],
        sources: [
          { url: '/blog/a', ancre: 'x', ancreOrigine: 'rapport' },
          { url: '/blog/b', ancre: 'agents IA', ancreOrigine: 'rapport' },
          { url: '/blog/e', ancre: 'x', ancreOrigine: 'rapport' },
        ],
      },
    ],
    casClients: { versService: [], reciproques: [] },
  };
  const gsc = {
    periods: {
      last28: {
        startDate: '2026-11-01',
        endDate: '2026-11-28',
        byPage: [
          { page: 'https://waimia.com/blog/a', impressions: 50, clicks: 1 },
          { page: 'https://waimia.com/blog/b', impressions: 40, clicks: 0 },
          { page: 'https://waimia.com/blog/e', impressions: 30, clicks: 0 },
        ],
      },
    },
  };
  const vercel = JSON.parse(JSON.stringify({ routes: [{ src: '^/ancien$', headers: { Location: '/blog/a' }, status: 301 }] }));
  return { racine, dist, donnees, gsc, vercel };
}

test('le contexte est lu : nav, bloc de maillage et pied de page exclus', () => {
  const r = analyserHtml(page('<p><a href="/x">dans le corps</a></p><div class="related-links"><a href="/y">bloc</a></div>'));
  const zones = Object.fromEntries(r.links.map((l) => [l.href, l.zone]));
  assert.equal(zones['/x'], 'contextuel');
  assert.equal(zones['/y'], 'maillage');
  assert.equal(zones['/services/agents-ia'], 'hors-main');
  assert.equal(zones['/blog/orphelin'], 'hors-main');
});

test('formeAncre ignore casse, accents, pluriel et article', () => {
  assert.equal(formeAncre('Agents IA pour entreprise'), formeAncre('agent ia pour entreprise'));
  assert.equal(formeAncre('Les agents IA'), 'agent ia');
});

test('rapport (a) a (d) sur un mini-dist', () => {
  const { racine, dist, donnees, gsc, vercel } = fabriquer();
  try {
    const r = analyser({ dist, donnees, gsc, vercel });
    const parPage = Object.fromEntries(r.a.map((x) => [x.page, x]));
    assert.equal(parPage['/blog/a'].statut, 'ok');
    assert.equal(parPage['/blog/b'].statut, 'aucun-lien', 'le lien de nav ne compte pas');
    assert.equal(parPage['/blog/e'].statut, 'hors-premier-tiers');
    // (b) : /blog/b n'a que b->c en maillage ; /blog/e n'a aucun entrant contextuel
    const b = Object.fromEntries(r.b.map((x) => [x.page, x]));
    assert.ok(b['/blog/e'], 'blog/e sans entrant contextuel');
    assert.equal(b['/blog/c'].entrantsMaillage, 1, 'lien de bloc compté à part');
    assert.ok(!b['/services/agents-ia'], 'le pilier a des entrants contextuels');
    // (c) : 2 liens entrants contextuels, 1 exacte (« agent IA entreprise »)
    const c = r.c.find((x) => x.pilier === '/services/agents-ia');
    assert.equal(c.ancres, 2);
    assert.equal(c.exactes, 1, 'seule « agent IA entreprise » est exacte, la variante avec « pour » non');
    assert.equal(c.depasse, false, 'sous le minimum d\'ancres');
    // (d)
    const d = Object.fromEntries(r.d.map((x) => [x.cible, x]));
    assert.equal(d['/ancien'].statut, 'redirection');
    assert.equal(d['/ancien'].vers, '/blog/a');
    assert.equal(d['/blog/nx'].statut, 'noindex');
    assert.equal(d['/blog/perdu'].statut, 'absente');
    // (e)
    const e = Object.fromEntries(r.e.map((x) => [x.source, x.statut]));
    assert.equal(e['/blog/a'], 'present');
    assert.equal(e['/blog/b'], 'manquant');
  } finally {
    rmSync(racine, { recursive: true, force: true });
  }
});

test('ancre exacte : part dépassée au-delà du seuil avec assez d\'ancres', () => {
  const { racine, dist, donnees, gsc, vercel } = fabriquer();
  try {
    const r = analyser({ dist, donnees, gsc, vercel, minAncres: 2 });
    const c = r.c.find((x) => x.pilier === '/services/agents-ia');
    assert.equal(c.depasse, true);
  } finally {
    rmSync(racine, { recursive: true, force: true });
  }
});

test('CLI : code 0 en JSON, code 2 si dist absent', () => {
  const { racine, dist, donnees, gsc } = fabriquer();
  try {
    const f = (n, o) => {
      const p = join(racine, n);
      writeFileSync(p, JSON.stringify(o));
      return p;
    };
    const ok = spawnSync(
      process.execPath,
      [SCRIPT, '--dist', dist, '--json', '--data', f('d.json', donnees), '--gsc', f('g.json', gsc), '--carte', join(racine, 'nope.csv'), '--astro-config', join(racine, 'nope.mjs')],
      { encoding: 'utf8' },
    );
    assert.equal(ok.status, 0, ok.stderr);
    assert.equal(JSON.parse(ok.stdout).a.length, 3);
    const ko = spawnSync(process.execPath, [SCRIPT, '--dist', join(racine, 'absent')], { encoding: 'utf8' });
    assert.equal(ko.status, 2);
  } finally {
    rmSync(racine, { recursive: true, force: true });
  }
});
