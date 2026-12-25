// Prix balisé des pages de service et de campagne (JSON-LD `Service.offers`, src/lib/seo/schema-builder.ts).
// Le prix d'entrée d'un service est celui que sa page annonce : un prix de src/data/pricing.ts, affiché, par mois quand il se paie par mois.
// 999 € HT paie le sprint de cadrage, pas la prestation : à ce prix, l'offre porte ce nom et un prix fixe,
// et aucune description ni aucun badge ne vend une prestation « dès 999 € ».
// Les contenus réels de src/content sont passés au vrai générateur, avec les champs que les pages lui donnent, et leurs pages sont montées.
// Lancer : node --test scripts/tests/service-offer.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import './_src-hooks.mjs';

const { buildService } = await import('../../src/lib/seo/schema-builder.ts');
const PRICING = await import('../../src/data/pricing.ts');
const { SCOPING_SPRINT_EUR, applyPricingTokens } = PRICING;
const { papier, contenus, CODE } = await import('../../packages/papier/hors-build.mjs');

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

/** Les services servis, comme src/pages/services/[...slug].astro les choisit, et les campagnes. */
const SERVIES = [
  ...contenus('services').filter(({ id }) => id !== 'template-service-ref' && !CODE.DEPUBLISHED_SERVICE_IDS.has(id)),
  ...contenus('lp').filter(({ id }) => id !== 'hub'),
];
const montants = (v) => (typeof v === 'number' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(montants) : []);
/** Les prix que le site pratique : src/data/pricing.ts, et rien d'autre. */
const PRIX = new Set(montants([
  PRICING.PRICING_GRID.map((palier) => palier.price), SCOPING_SPRINT_EUR, PRICING.HOURLY_RATE_EUR, PRICING.MAINTENANCE_TIERS_EUR,
  PRICING.TRAINING_FORMATS.map((format) => format.price), PRICING.SALES_SYSTEM_FLOOR_EUR, PRICING.WEB_PRICING_EUR,
]));
/** Ce qu'un visiteur lit dans la page, espaces ordinaires. */
const lu = (corps) => corps.slice(corps.indexOf('<main'), corps.lastIndexOf('</main>'))
  .replace(/<(script|style|svg)\b[\s\S]*?<\/\1>|<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
/** Ce qui suit un montant à chaque fois que la page l'écrit : « 2 000 € HT, sur devis ». Le « 2 000 » de « 12 000 € » n'en est pas un. */
const apres = (texte, prix) => [...texte.matchAll(new RegExp(`(?<!\\d)(?<!\\d )${prix.toLocaleString('fr-FR').replace(/\s/g, ' ')} ?€(.{0,16})`, 'g'))].map(([, suite]) => suite);
const PAR_MOIS = /^(?: HT)?(?: par| ?\/) ?mois/;

test('chaque page de service donne à Google un prix de src/data/pricing.ts, que la page affiche', async () => {
  assert.ok(SERVIES.length >= 30, `${SERVIES.length} page(s) de service : le contenu n’est plus lu`);
  const fautes = [];
  for (const { collection, id, data } of SERVIES) {
    const offre = offerOf({ file: `${collection}/${id}`, data });
    if (!offre) { fautes.push(`${collection}/${id} : aucun prix`); continue; }
    const { price, minPrice, maxPrice, unitCode } = offre.priceSpecification;
    const texte = lu((await papier.page(collection, id)).page.corps);
    const donnes = [...new Set([offre.price, price, minPrice, maxPrice])].filter((x) => x !== undefined);
    if (!donnes.length) fautes.push(`${collection}/${id} : une offre sans montant`);
    for (const prix of donnes) {
      if (!PRIX.has(prix)) fautes.push(`${collection}/${id} : ${prix} € n’est pas dans src/data/pricing.ts`);
      if (!apres(texte, prix).length) fautes.push(`${collection}/${id} : ${prix} € n’est pas sur la page`);
    }
    const mensuel = donnes.some((prix) => apres(texte, prix).some((suite) => PAR_MOIS.test(suite)));
    if (mensuel !== (unitCode === 'MON')) fautes.push(`${collection}/${id} : la page le dit ${mensuel ? '' : 'non '}mensuel, Google le reçoit ${unitCode === 'MON' ? '' : 'non '}mensuel (seo.priceRange : « ${data.seo.priceRange} »)`);
  }
  assert.deepEqual(fautes, []);
});

/** Un service au prix du sprint : la règle reste éprouvée le jour où plus aucun contenu n'est à ce prix. */
const TEMOIN = { file: 'un service au prix du sprint', data: { title_fr: 'Un service', description_fr: 'Un service, à cadrer.', seo: { priceMin: SCOPING_SPRINT_EUR } } };

test('au prix du sprint, l’offre balisée est le sprint de cadrage, à prix fixe', () => {
  const pages = [TEMOIN, ...PAGES].filter((p) => p.data.seo?.priceMin === SCOPING_SPRINT_EUR && p.data.seo?.priceMax == null);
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
