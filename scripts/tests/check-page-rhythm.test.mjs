import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { assessPage, countWords, duplicateOpenings, unknownTypes } from '../check-page-rhythm.mjs';

const ROOT = new URL('../../', import.meta.url);
const recipe = JSON.parse(readFileSync(new URL('src/data/page-recipes.json', ROOT), 'utf8')).recipes.find((r) => r.archetype === 'service-g1');
const words = (n, w = 'mot') => Array.from({ length: n }, (_, i) => `${w}${i}`).join(' ');

/** Page conforme au G1 : 10 blocs dans l'ordre, environ 1 300 mots, paragraphes de 28 mots au plus. */
function g1Page() {
  const card = (k) => ({ title_fr: `Titre ${k}`, body_fr: words(28) });
  return {
    faq_fr: Array.from({ length: 6 }, (_, i) => ({ q: `Question ${i} ?`, a: words(45) })),
    sections: [
      { type: 'hero-split-media', h1_fr: 'Agence n8n : des workflows qui tournent', lede_fr: words(25), cta_primary: { label_fr: 'Réserver' }, media_src: '/simon.jpg' },
      { type: 'proof-bar', metrics: [{ value_fr: 'Prix fixe', label_fr: 'devis écrit' }, { value_fr: '2 à 6 semaines', label_fr: 'délai' }] },
      { type: 'direct-answer', question_fr: 'Que fait une agence n8n ?', answer_fr: words(50) },
      { type: 'deliverables-grid', title_fr: 'Ce qu’on livre', kicker_fr: 'Livrables', items: Array.from({ length: 8 }, (_, i) => card(i)) },
      { type: 'metric-shift', h2_fr: 'Avant, après', lede_fr: words(25), shifts: Array.from({ length: 4 }, (_, i) => ({ label_fr: `Mesure ${i}`, before_fr: '4 h', after_fr: '20 min', body_fr: words(20) })) },
      { type: 'method-timeline', h2_fr: 'Méthode', steps: Array.from({ length: 5 }, (_, i) => card(i)) },
      { type: 'pricing-cards', h2_fr: 'Prix', tiers: Array.from({ length: 3 }, (_, i) => ({ name_fr: `Palier ${i}`, desc_fr: words(25), features_fr: [words(20), words(20), words(20)] })) },
      { type: 'testimonial-block', h2_fr: 'Ils en parlent', testimonials: [{ quote_fr: words(28), author: 'Client' }] },
      { type: 'faq-accordion', h2_fr: 'Questions', items: Array.from({ length: 6 }, (_, i) => ({ q_fr: `Question ${i} ?`, a_fr: words(58) })) },
      { type: 'cta-final', h2_fr: 'Parlons-en', body_fr: words(20), reassurance_fr: '45 minutes, sans engagement', cta_primary: { label_fr: 'Réserver' } },
    ],
  };
}

test('rythme : la recette G1 ne cite que des types du catalogue src/sections/', () => {
  const dir = new URL('src/sections/', ROOT);
  const catalogue = readdirSync(dir).filter((f) => statSync(new URL(f, dir)).isDirectory());
  assert.deepEqual(unknownTypes(recipe, catalogue), []);
});

test('rythme : une faute de frappe dans la recette est signalée', () => {
  const typo = { ...recipe, blocks: [...recipe.blocks, { id: 'x', types: ['logo-wal'] }] };
  assert.deepEqual(unknownTypes(typo, ['logo-wall', ...recipe.blocks.flatMap((b) => b.types)]), ['logo-wal']);
});

test('rythme : une page au gabarit G1 est conforme', () => {
  const { problems, metrics } = assessPage(g1Page(), recipe);
  assert.deepEqual(problems, []);
  assert.ok(metrics.words >= 1200 && metrics.words <= 1800, `mots : ${metrics.words}`);
});

test('rythme : automatisation-n8n, passée au gabarit G1, reste conforme', () => {
  const page = JSON.parse(readFileSync(new URL('src/content/services/automatisations/automatisation-n8n.json', ROOT), 'utf8'));
  assert.deepEqual(assessPage(page, recipe).problems, []);
});

test('rythme : une page hors gabarit échoue pour les motifs attendus', () => {
  const page = g1Page();
  // Ancienne forme : 15 sections, sans preuve chiffrée ni témoignage, FAQ courte, paragraphe long.
  page.sections = page.sections.filter((s) => !['metric-shift', 'testimonial-block'].includes(s.type));
  page.sections.find((s) => s.type === 'deliverables-grid').items[0].body_fr = words(40);
  const faq = page.sections.find((s) => s.type === 'faq-accordion');
  faq.items = faq.items.slice(0, 2);
  while (page.sections.length < 15) page.sections.splice(3, 0, { type: 'editorial-prose', h2_fr: 'Prose', html_fr: `<p>${words(20)}</p>` });
  const p = assessPage(page, recipe).problems.join('\n');
  assert.match(p, /15 sections \(attendu 9 à 11\)/);
  assert.match(p, /paragraphe de \d+ mots/);
  assert.match(p, /bloc « preuve-1 » absent/);
  assert.match(p, /bloc « preuve-2 » absent/);
  assert.match(p, /questions dans faq-accordion/);
});

test('rythme : paragraphe de 31 mots signalé, titre long ignoré', () => {
  const page = g1Page();
  page.sections[3].items[0].body_fr = words(31);
  page.sections[3].title_fr = words(40);
  const p = assessPage(page, recipe).problems;
  assert.equal(p.filter((x) => x.startsWith('paragraphe')).length, 1);
  assert.match(p.join('\n'), /paragraphe de 31 mots dans deliverables-grid/);
});

test('rythme : preuve n° 1 après le milieu de la page signalée', () => {
  const page = g1Page();
  const [proof] = page.sections.splice(4, 1);
  page.sections.splice(6, 0, proof);
  assert.match(assessPage(page, recipe).problems.join('\n'), /preuve n° 1 en section 7 sur 10/);
});

test('rythme : une image n’est pas une preuve n° 2, une vidéo l’est', () => {
  const page = g1Page();
  page.sections[7] = { type: 'media-block', media_kind: 'image', src: '/a.png' };
  assert.match(assessPage(page, recipe).problems.join('\n'), /bloc « preuve-2 » absent/);
  page.sections[7].media_kind = 'video';
  assert.deepEqual(assessPage(page, recipe).problems, []);
});

test('rythme : réponse directe hors de 40 à 60 mots signalée', () => {
  const page = g1Page();
  page.sections[2].answer_fr = words(70);
  assert.match(assessPage(page, recipe).problems.join('\n'), /réponse directe de 70 mots/);
});

test('rythme : FAQ de schéma et FAQ affichée contrôlées toutes les deux', () => {
  const page = g1Page();
  page.faq_fr = page.faq_fr.slice(0, 3);
  assert.match(assessPage(page, recipe).problems.join('\n'), /3 questions dans faq_fr/);
});

test('rythme : comptage des mots sans balises ni espaces insécables', () => {
  assert.equal(countWords('<p>Prix fixe : 999 € HT</p>'), 4); // « € » seul n'est pas un mot
});

test('rythme (O2) : hero sans visuel signalé', () => {
  const page = g1Page();
  delete page.sections[0].media_src;
  assert.match(assessPage(page, recipe).problems.join('\n'), /hero sans visuel/);
});

test('rythme (O2) : trois sections texte consécutives signalées, deux admises', () => {
  const page = g1Page();
  page.sections.splice(3, 0, { type: 'editorial-prose', html_fr: `<p>${words(20)}</p>` });
  assert.doesNotMatch(assessPage(page, recipe).problems.join('\n'), /consécutives/);
  page.sections.splice(3, 0, { type: 'rich-text', html_fr: `<p>${words(20)}</p>` });
  assert.match(assessPage(page, recipe).problems.join('\n'), /3 sections texte consécutives à partir de la section 3/);
});

test('rythme (O2) : deux pages aux 5 mêmes sections d’ouverture signalées', () => {
  const a = g1Page();
  const b = g1Page();
  assert.equal(duplicateOpenings([{ rel: 'a', page: a }, { rel: 'b', page: b }], recipe.checks.distinctOpening).length, 1);
  b.sections[0].type = 'hero-media-medallion';
  assert.deepEqual(duplicateOpenings([{ rel: 'a', page: a }, { rel: 'b', page: b }], recipe.checks.distinctOpening), []);
});
