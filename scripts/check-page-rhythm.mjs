#!/usr/bin/env node
/**
 * check-page-rhythm.mjs : longueur et preuves des pages services au gabarit G1 révisé (S15).
 *
 * À ne pas confondre avec check-section-rhythm.mjs, qui contrôle l'espacement vertical CSS
 * des sections. Ici on mesure le CONTENU d'une page : nombre de sections, mots, longueur des
 * paragraphes, réponse directe, FAQ et blocs de preuve (pack SEO/GEO, P04 26.5 et 26.6).
 *
 * Source unique : la recette `service-g1` de src/data/page-recipes.json porte les blocs, les
 * types admis et les seuils. Ce script ne recopie aucun seuil.
 *   - `pages`   : pages refondues au G1, contrôle BLOQUANT (sortie 1 au premier écart) ;
 *   - `targets` : pages à refondre (S16), mesurées seulement avec --report.
 * Avec --report, toutes les pages services sont mesurées en plus (dette, non bloquante).
 *
 * Règles O2 (R2) : visuel obligatoire dans le hero, pas plus de deux sections texte d'affilée,
 * pas deux pages de `pages` aux mêmes 5 sections d'ouverture (le rapport compte les doublons du parc).
 *
 * Choix de mesure :
 *   - texte français = valeurs des clés `*_fr` (dont `html_fr`), `q` et `a` ; clés `*_en`,
 *     `href`, `src`, `alt` et `media_*` ignorées ; balises retirées, espaces insécables normalisés ;
 *   - paragraphe = segment d'un champ de prose (`html_fr` coupé sur </p>, </li>, <br> ; `body_fr`,
 *     `lede_fr`, `answer_fr`, etc. entiers) ; titres, kickers et étiquettes comptent dans les mots
 *     mais pas comme paragraphes ;
 *   - la limite de paragraphe exclut la réponse directe (40 à 60 mots, contrôlée à part) et les
 *     réponses de FAQ, qui servent les extraits des moteurs ;
 *   - FAQ : les items de `faq-accordion` ET `faq_fr` (schéma FAQPage) doivent être dans la plage.
 *
 * Sortie : 0 conforme · 1 écart sur une page de `pages` · 2 recette invalide (type inconnu du
 * catalogue, page listée introuvable, aucune section lue).
 * Usage : node scripts/check-page-rhythm.mjs [--report]
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP_KEYS = /(_en$|^href$|^src$|^alt$|^media_|^type$|^background$|^id$)/;
// Champs de prose : seuls eux comptent comme paragraphes (titres, kickers, étiquettes exclus).
const PROSE_KEY = /^(html|body|lede|lead|intro|subtitle|description|desc|answer|statement|text|summary|quote|detail|content)_fr$|^a$/;

const clean = (s) => s.replace(/<[^>]+>/g, ' ').replace(/[  ]/g, ' ').replace(/\s+/g, ' ').trim();
export const countWords = (s) => (clean(s).match(/[\p{L}\p{N}][\p{L}\p{N}'’.,€%-]*/gu) || []).length;

/** Segments de texte français d'une valeur de section (paragraphes pour html_fr). */
export function frenchSegments(value, key = '') {
  if (typeof value === 'string') {
    if (!(key.endsWith('_fr') || key === 'q' || key === 'a')) return [];
    const parts = key === 'html_fr' || /<(p|li|br)\b/i.test(value) ? value.split(/<\/p>|<\/li>|<br\s*\/?>/i) : [value];
    return parts.map(clean).filter(Boolean);
  }
  if (Array.isArray(value)) return value.flatMap((v) => frenchSegments(v, key));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => (SKIP_KEYS.test(k) ? [] : frenchSegments(v, k)));
  }
  return [];
}

/** Paragraphes de prose d'une valeur de section (sous-ensemble de frenchSegments). */
export function proseParagraphs(value, key = '') {
  if (typeof value === 'string') return PROSE_KEY.test(key) ? frenchSegments(value, key) : [];
  if (Array.isArray(value)) return value.flatMap((v) => proseParagraphs(v, key));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => (SKIP_KEYS.test(k) ? [] : proseParagraphs(v, k)));
  }
  return [];
}

/** Bloc de la recette auquel appartient une section (null si aucun). */
function blockOf(section, recipe) {
  const b = recipe.blocks.find((blk) => blk.types.includes(section.type));
  if (b?.id === 'preuve-2' && section.type === 'media-block' && !['video', 'embed'].includes(section.media_kind)) return null;
  return b?.id ?? null;
}

/** Problèmes d'une page au regard de la recette G1 (liste vide si conforme) + mesures. */
export function assessPage(page, recipe) {
  const c = recipe.checks;
  const sections = page.sections || [];
  const problems = [];
  const n = sections.length;
  if (n < c.sections[0] || n > c.sections[1]) problems.push(`${n} sections (attendu ${c.sections[0]} à ${c.sections[1]})`);

  const words = sections.reduce((t, s) => t + frenchSegments(s).reduce((u, seg) => u + countWords(seg), 0), 0);
  if (words < c.words[0] || words > c.words[1]) problems.push(`${words} mots (attendu ${c.words[0]} à ${c.words[1]})`);

  const paras = [];
  for (const s of sections) {
    const b = blockOf(s, recipe);
    if (b === 'reponse-directe' || b === 'faq') continue;
    for (const seg of proseParagraphs(s)) paras.push({ type: s.type, words: countWords(seg), text: seg });
  }
  const long = paras.filter((p) => p.words > c.paragraphMaxWords);
  for (const p of long.slice(0, 3)) problems.push(`paragraphe de ${p.words} mots dans ${p.type} (max ${c.paragraphMaxWords}) : « ${p.text.slice(0, 50)}… »`);
  if (long.length > 3) problems.push(`… et ${long.length - 3} autres paragraphes trop longs`);

  const blocks = sections.map((s) => blockOf(s, recipe));
  let cursor = 0;
  for (const blk of recipe.blocks) {
    const at = blocks.indexOf(blk.id, cursor);
    if (at === -1) problems.push(blocks.includes(blk.id) ? `bloc « ${blk.id} » hors de l'ordre du gabarit` : `bloc « ${blk.id} » absent (${blk.types.join(', ')})`);
    else cursor = at + 1;
  }

  const p1 = blocks.indexOf('preuve-1');
  const p2 = blocks.indexOf('preuve-2');
  if (c.proof1BeforeMiddle && p1 !== -1 && p1 >= n / 2) problems.push(`preuve n° 1 en section ${p1 + 1} sur ${n} : après le milieu de la page`);
  if (p1 !== -1 && p2 !== -1 && sections[p1].type === sections[p2].type) problems.push('preuves n° 1 et n° 2 du même type');

  for (const s of sections.filter((x) => blockOf(x, recipe) === 'reponse-directe')) {
    const w = frenchSegments(s).filter((seg) => seg !== clean(s.question_fr || s.kicker_fr || '')).reduce((t, seg) => t + countWords(seg), 0);
    const answer = countWords(s.answer_fr || s.statement_fr || '') || w;
    if (answer < c.directAnswerWords[0] || answer > c.directAnswerWords[1]) problems.push(`réponse directe de ${answer} mots (attendu ${c.directAnswerWords[0]} à ${c.directAnswerWords[1]})`);
  }

  const faqCounts = [];
  for (const s of sections.filter((x) => x.type === 'faq-accordion')) faqCounts.push(['faq-accordion', (s.items || []).length]);
  if (Array.isArray(page.faq_fr)) faqCounts.push(['faq_fr', page.faq_fr.length]);
  for (const [where, k] of faqCounts) if (k < c.faqItems[0] || k > c.faqItems[1]) problems.push(`${k} questions dans ${where} (attendu ${c.faqItems[0]} à ${c.faqItems[1]})`);

  const hero = sections[0] || {};
  if (!c.heroVisualKeys.some((k) => typeof hero[k] === 'string' ? hero[k].trim() : hero[k])) problems.push(`hero sans visuel (${c.heroVisualKeys.join(', ')})`);

  let run = 0;
  for (const [i, s] of sections.entries()) {
    run = c.textTypes.includes(s.type) ? run + 1 : 0;
    if (run === c.maxConsecutiveText + 1) problems.push(`${run} sections texte consécutives à partir de la section ${i + 1 - c.maxConsecutiveText}`);
  }

  const mean = paras.length ? paras.reduce((t, p) => t + p.words, 0) / paras.length : 0;
  const h2 = sections.reduce((t, s) => t + (JSON.stringify(s).match(/<h2\b/g) || []).length + (s.h2_fr || s.title_fr ? 1 : 0), 0);
  return { problems, metrics: { sections: n, words, h2, maxParagraph: Math.max(0, ...paras.map((p) => p.words)), meanParagraph: Math.round(mean * 10) / 10, proof1: p1 !== -1, proof2: p2 !== -1 } };
}

/** Paires de pages qui ouvrent sur les mêmes N types de section. */
export function duplicateOpenings(entries, n) {
  const seen = new Map();
  const dups = [];
  for (const { rel, page } of entries) {
    const key = (page.sections || []).slice(0, n).map((s) => s.type).join(' > ');
    if (seen.has(key)) dups.push([seen.get(key), rel, key]);
    else seen.set(key, rel);
  }
  return dups;
}

/** Types de la recette absents du catalogue src/sections/. */
export function unknownTypes(recipe, catalogue) {
  return [...new Set(recipe.blocks.flatMap((b) => b.types).concat(recipe.sections))].filter((t) => !catalogue.includes(t));
}

function listJson(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? listJson(p) : f.endsWith('.json') ? [p] : [];
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const report = process.argv.includes('--report');
  const recipes = JSON.parse(readFileSync(join(ROOT, 'src/data/page-recipes.json'), 'utf8')).recipes;
  const recipe = recipes.find((r) => r.archetype === 'service-g1');
  if (!recipe) { console.error('recette « service-g1 » absente de page-recipes.json'); process.exit(2); }
  const catalogue = readdirSync(join(ROOT, 'src/sections')).filter((f) => statSync(join(ROOT, 'src/sections', f)).isDirectory());
  const unknown = unknownTypes(recipe, catalogue);
  if (unknown.length) { console.error(`types absents du catalogue src/sections/ : ${unknown.join(', ')}`); process.exit(2); }

  let failed = 0;
  const listed = [];
  for (const rel of recipe.pages) {
    const file = join(ROOT, rel);
    if (!existsSync(file)) { console.error(`page listée introuvable : ${rel}`); process.exit(2); }
    const page = JSON.parse(readFileSync(file, 'utf8'));
    if (!page.sections?.length) { console.error(`aucune section lue : ${rel}`); process.exit(2); }
    listed.push({ rel, page });
    const { problems } = assessPage(page, recipe);
    console.log(`${problems.length ? 'ÉCHEC' : 'ok   '}  ${rel}`);
    for (const p of problems) console.log(`       - ${p}`);
    if (problems.length) failed += 1;
  }
  for (const [a, b, key] of duplicateOpenings(listed, recipe.checks.distinctOpening)) {
    console.log(`ÉCHEC  ${a} et ${b} ouvrent sur les mêmes ${recipe.checks.distinctOpening} sections : ${key}`);
    failed += 1;
  }
  console.log(`G1 bloquant : ${recipe.pages.length} page(s) listée(s), ${failed} écart(s).`);

  if (report) {
    const services = listJson(join(ROOT, 'src/content/services')).map((f) => relative(ROOT, f)).filter((f) => !f.endsWith('template-service-ref.json'));
    const all = [...new Set([...recipe.targets, ...services])];
    console.log('\nRapport (non bloquant) · sections · mots · H2 · paragraphe max · moyen · preuves 1/2 · écarts');
    const measured = [];
    for (const rel of all) {
      const page = JSON.parse(readFileSync(join(ROOT, rel), 'utf8'));
      if (!page.sections?.length) continue;
      measured.push({ rel, page });
      const { problems, metrics: m } = assessPage(page, recipe);
      console.log(`${rel.replace('src/content/', '').padEnd(58)} ${String(m.sections).padStart(3)} ${String(m.words).padStart(5)} ${String(m.h2).padStart(3)} ${String(m.maxParagraph).padStart(4)} ${String(m.meanParagraph).padStart(5)}  ${m.proof1 ? 'o' : '-'}/${m.proof2 ? 'o' : '-'}  ${problems.length}`);
    }
    const dups = duplicateOpenings(measured, recipe.checks.distinctOpening);
    console.log(`\nOuvertures identiques (${recipe.checks.distinctOpening} premières sections) : ${dups.length} page(s) en doublon d'une autre.`);
    for (const [a, b] of dups.slice(0, 10)) console.log(`  ${b.replace('src/content/', '')} = ${a.replace('src/content/', '')}`);
  }
  process.exit(failed ? 1 : 0);
}
