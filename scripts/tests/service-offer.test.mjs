// Prix balisé des pages de service et de campagne (JSON-LD `Service.offers`, src/lib/seo/schema-builder.ts).
// 999 € HT paie le sprint de cadrage, pas la prestation : l'offre porte ce nom et un prix fixe,
// et aucune description ni aucun badge ne vend une prestation « dès 999 € ».
// Les contenus réels de src/content sont passés au vrai générateur, avec les champs que les pages lui donnent.
// Lancer : node --test scripts/tests/service-offer.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import './_src-hooks.mjs';

const { buildService } = await import('../../src/lib/seo/schema-builder.ts');
const { SCOPING_SPRINT_EUR, applyPricingTokens } = await import('../../src/data/pricing.ts');

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const PAGES = globSync('src/content/{services,lp}/**/*.json', { cwd: ROOT }).map((file) => ({
  file,
  data: JSON.parse(applyPricingTokens(readFileSync(`${ROOT}${file}`, 'utf8'))),
}));

/** Même appel que src/pages/services/[...slug].astro et src/pages/lp/[...slug].astro. */
const offerOf = ({ file, data }) =>
  buildService({
    name: data.title_fr,
    description: data.description_fr,
    url: `https://waimia.com/${file}`,
    serviceType: data.seo?.serviceType,
    priceRange: data.seo?.priceRange,
    priceMin: data.seo?.priceMin,
    priceMax: data.seo?.priceMax,
  }).offers;

test('au prix du sprint, l’offre balisée est le sprint de cadrage, à prix fixe', () => {
  const pages = PAGES.filter((p) => p.data.seo?.priceMin === SCOPING_SPRINT_EUR && p.data.seo?.priceMax == null);
  assert.ok(pages.length >= 30, `${pages.length} page(s) au prix du sprint : le contenu n’est plus lu`);
  for (const page of pages) {
    const offer = offerOf(page);
    assert.equal(offer.name, 'Sprint de cadrage', page.file);
    assert.equal(offer.price, SCOPING_SPRINT_EUR, page.file);
    assert.equal(offer.priceCurrency, 'EUR', page.file);
    assert.equal(offer.priceSpecification.minPrice, undefined, `${page.file} : « à partir de » sur un prix fixe`);
    assert.equal(offer.priceSpecification.valueAddedTaxIncluded, false, page.file);
  }
});

test('à un autre prix, l’offre reste la prestation, « à partir de »', () => {
  const site = PAGES.find((p) => p.file === 'src/content/services/site-web-ia.json');
  const offer = offerOf(site);
  assert.equal(offer.name, site.data.title_fr);
  assert.equal(offer.priceSpecification.minPrice, site.data.seo.priceMin);
  assert.notEqual(site.data.seo.priceMin, SCOPING_SPRINT_EUR);
});

test('ni description ni badge ne vend une prestation « dès » le prix du sprint', () => {
  const from = new RegExp(`(dès|à partir de|from)\\s*€?${SCOPING_SPRINT_EUR}(?!\\d)`, 'i');
  const faulty = [];
  for (const { file, data } of PAGES) {
    if (data.seo?.noindex && file.includes('template-service-ref')) continue; // gabarit interne, jamais servi
    const badges = (data.sections ?? []).flatMap((s) => (Array.isArray(s.badges) ? s.badges : []));
    const texts = [data.description_fr, data.description_en, ...badges.flatMap((b) => [b.label_fr, b.label_en])];
    for (const text of texts) if (typeof text === 'string' && from.test(text)) faulty.push(`${file} : ${text}`);
  }
  assert.deepEqual(faulty, []);
});
