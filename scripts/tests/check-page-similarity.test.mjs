import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COMMERCIALE, jaccard, pairesSimilaires, shingles, texteDeHtml } from '../check-page-similarity.mjs';

const phrase = (k) => Array.from({ length: 40 }, (_, i) => `${k}${i}`).join(' ');

test('texteDeHtml garde <main> et retire scripts et balises', () => {
  const t = texteDeHtml('<body><nav>menu</nav><main><h1>Titre</h1><script>x()</script><p>un&nbsp;deux</p></main></body>');
  assert.equal(t, 'Titre un deux');
});

test('jaccard : identique = 1, disjoint = 0', () => {
  assert.equal(jaccard(shingles(phrase('a')), shingles(phrase('a'))), 1);
  assert.equal(jaccard(shingles(phrase('a')), shingles(phrase('b'))), 0);
});

test('pairesSimilaires signale la paire proche et pas la paire distincte', () => {
  const p = pairesSimilaires({ '/services/a': phrase('a'), '/services/b': phrase('a') + ' fin', '/lp/c': phrase('c') }, 0.35);
  assert.equal(p.length, 1);
  assert.deepEqual(p[0].slice(0, 2), ['/services/a', '/services/b']);
});

test('seuil : la même paire alerte à 0,1 et pas à 0,9', () => {
  const moitie = `${phrase('a').split(' ').slice(0, 20).join(' ')} ${phrase('z').split(' ').slice(0, 20).join(' ')}`;
  const pages = { '/lp/a': phrase('a'), '/lp/b': moitie };
  assert.equal(pairesSimilaires(pages, 0.1).length, 1);
  assert.equal(pairesSimilaires(pages, 0.9).length, 0);
});

test('périmètre commercial', () => {
  assert.ok(COMMERCIALE.test('/services/x') && COMMERCIALE.test('/lp/x') && COMMERCIALE.test('/offres/x'));
  assert.ok(!COMMERCIALE.test('/blog/x') && !COMMERCIALE.test('/services'));
});
