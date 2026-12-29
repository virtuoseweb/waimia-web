// Ce que chaque page qui vend dit à Google (JSON-LD `Service`) : son nom, son genre et ses prix, une ligne par page dans src/data/page-services.ts.
//   · Un prix est un prix de src/data/pricing.ts, affiché sur la page avec le même sens : « dès », fixe ou par mois.
//   · 999 € HT paie le cadrage, pas la prestation : à ce prix, l'offre porte ce nom et un prix fixe, et aucune
//     description ni aucun badge ne vend une prestation « dès 999 € ». Deux exceptions, chacune sous son nom et sur ses pages :
//     l'installation de Claude Team (25 décembre 2026) et l'agent branché sur un site que le client garde (27 décembre 2026).
//   · Un total sur deux ou trois ans n'a pas de jeton : il est écrit en chiffres dans deux pages, et comparé ici au calcul.
//   · Une marque ou un sigle du nom ou du genre se lit sur la page : elle parle de ce qui y est promis.
//   · Un service de catalogue est un service que la page montre, sous le nom qu'elle lui donne.
// Les vraies pages sont montées sans construire le site, puis passées à la fonction que leurs routes appellent (src/lib/papier-montre.ts → serviceDe).
// Lancer : node --test scripts/tests/service-offer.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import './_src-hooks.mjs';

const PRICING = await import('../../src/data/pricing.ts');
const { SCOPING_SPRINT_EUR, WEB_PRICING_EUR, applyPricingTokens } = PRICING;
const { PAGE_SERVICES } = await import('../../src/data/page-services.ts');
const { papier, contenus, CODE } = await import('../../packages/papier/hors-build.mjs');
const { serviceDe, serviceLocal, servicesMontres } = await import('../../src/lib/papier-montre.ts');
const { AREA_SERVED, HQ_CITY_SLUG, buildCityService, citySlug } = await import('../../src/lib/seo/schema-builder.ts');

/** Ce qu'un visiteur lit dans la page, espaces ordinaires. */
const lu = (corps) => corps.slice(corps.indexOf('<main'), corps.lastIndexOf('</main>'))
  .replace(/<(script|style|svg)\b[\s\S]*?<\/\1>|<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');

/** Chaque page montée, et le `Service` que sa route en tire. */
async function monte(entrees, enService = ({ data }, route, page) => serviceDe(route, data, page)) {
  const pages = [];
  for (const entree of entrees) {
    const route = `/${entree.collection}/${entree.id}`;
    const { page } = await papier.page(entree.collection, entree.id);
    const service = enService(entree, route, page);
    pages.push({ route, texte: lu(page.corps), service, offres: [service.offers ?? []].flat() });
  }
  return pages;
}
/** Une ville ou, sous son adresse, ce que le siège y vend (bordeaux/agence-web). */
const surPlace = ({ id }) => id.includes('/');
/** Ce qui a un prix d'entrée : les services servis, comme leur route les choisit, les métiers, les campagnes et ce que le siège vend à Bordeaux. */
const PAGES = [...await monte([
  ...contenus('services').filter(({ id }) => id !== 'template-service-ref' && !CODE.DEPUBLISHED_SERVICE_IDS.has(id)),
  ...contenus('secteurs'),
  ...contenus('lp').filter(({ id }) => id !== 'hub'),
]), ...await monte(contenus('implantations').filter(surPlace), ({ data }, route, page) => serviceLocal(route, data, page))];
/** Les formations (leurs prix sont dans le bloc `Course`) et les villes sans bureau, dont la phrase est la même pour toutes. */
const SANS_PRIX = [
  ...await monte(contenus('formations').filter(({ id }) => id !== 'index')),
  ...await monte(contenus('implantations').filter((e) => e.id !== HQ_CITY_SLUG && !surPlace(e)), ({ id, data }, route) =>
    buildCityService({ city: AREA_SERVED.find((zone) => citySlug(zone.name) === id).name, url: `https://waimia.com${route}`, description: data.description_fr })),
];

const montants = (v) => (typeof v === 'number' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(montants) : []);
/** Les prix que le site pratique : src/data/pricing.ts, et rien d'autre. */
const PRIX = new Set(montants([
  PRICING.PRICING_GRID.map((palier) => palier.price), SCOPING_SPRINT_EUR, PRICING.HOURLY_RATE_EUR, PRICING.MAINTENANCE_TIERS_EUR,
  PRICING.TRAINING_FORMATS.map((format) => format.price), PRICING.SALES_SYSTEM_FLOOR_EUR, PRICING.CLAUDE_TEAM_SETUP.price, WEB_PRICING_EUR,
]));

/** Ce qu'une offre dit à Google : son sens et son montant. Un sens mal formé n'en est pas un. */
function dit({ price, priceCurrency, priceSpecification: s }) {
  assert.deepEqual([priceCurrency, s.priceCurrency, s.valueAddedTaxIncluded], ['EUR', 'EUR', false], 'en euros, hors taxes');
  if (s.unitCode === 'MON' && s['@type'] === 'UnitPriceSpecification' && price === undefined) return ['par mois', s.price];
  if (s.minPrice !== undefined && s.price === undefined && price === undefined) return ['dès', s.minPrice];
  if (s.price !== undefined && s.price === price && s.unitCode === undefined) return ['fixe', price];
  return ['sans sens', price ?? s.price ?? s.minPrice];
}
/** Ce que la page dit d'un montant, chaque fois qu'elle l'écrit. Le « 2 000 » de « 12 000 € » n'en est pas un. */
const sensLus = (texte, prix) => [...texte.matchAll(new RegExp(`(.{0,12})(?<!\\d)(?<!\\d )${prix.toLocaleString('fr-FR').replace(/\s/g, ' ')} ?€(.{0,16})`, 'g'))]
  .map(([, avant, suite]) => (/^(?: HT)?(?: par| ?\/) ?mois/.test(suite) ? 'par mois' : /(?:dès|à partir de) $/i.test(avant) ? 'dès' : 'fixe'));

test('chaque service, métier et campagne a sa ligne, et chaque ligne a sa page', () => {
  assert.ok(PAGES.length >= 60, `${PAGES.length} page(s) : le contenu n’est plus lu`);
  const servies = new Set([...PAGES.map(({ route }) => route), ...contenus('formations').map(({ id }) => `/formations/${id}`), '/lp']);
  assert.deepEqual([...servies].filter((route) => !route.startsWith('/formations/') && !PAGE_SERVICES[route]), [], 'page sans ligne dans src/data/page-services.ts');
  assert.deepEqual(Object.keys(PAGE_SERVICES).filter((route) => !servies.has(route)), [], 'ligne sans page');
});

test('chaque prix donné à Google vient de src/data/pricing.ts, et la page l’affiche avec le même sens', () => {
  const fautes = [];
  for (const { route, texte, offres } of PAGES) {
    if (!offres.length) fautes.push(`${route} : aucun prix`);
    for (const offre of offres) {
      const [sens, prix] = dit(offre), lus = sensLus(texte, prix);
      if (!PRIX.has(prix)) fautes.push(`${route} : ${prix} € n’est pas dans src/data/pricing.ts`);
      if (!lus.includes(sens)) fautes.push(`${route} : Google reçoit ${prix} € « ${sens} », la page dit ${lus.join(', ') || 'autre chose : ce prix n’y est pas'}`);
    }
  }
  assert.deepEqual(fautes, []);
});

test('un prix fixe, un cadrage, deux offres : les trois pages reprises à l’audit du 25 décembre 2026', () => {
  const offresDe = (route) => PAGES.find((p) => p.route === route).offres.map((o) => [o.name, ...dit(o)]);
  assert.deepEqual(offresDe('/services/landing-pages-tunnels').map(([, ...prix]) => prix), [['fixe', WEB_PRICING_EUR.extra.page]]);
  assert.deepEqual(offresDe('/services/consultant-ia-claude'), [['Cadrage de dix heures, facultatif', 'fixe', SCOPING_SPRINT_EUR]]);
  assert.deepEqual(offresDe('/services/ia-marketing'), [
    ['Pack Visibilité, référencement', 'par mois', WEB_PRICING_EUR.pack.visibilite],
    ['Premier système, sur devis', 'dès', PRICING.PILOT_FLOOR_EUR],
  ]);
});

test('l’installation de Claude Team se vend à prix fixe, sous son nom, et la page dit jusqu’à combien de personnes', () => {
  const page = PAGES.find(({ route }) => route === '/services/licences-claude-team-enterprise');
  assert.deepEqual(page.offres.map((o) => [o.name, ...dit(o)]), [["Installation de Claude Team, jusqu'à dix personnes", 'fixe', PRICING.CLAUDE_TEAM_SETUP.price]]);
  assert.equal(PRICING.CLAUDE_TEAM_SETUP.people, 10);
  assert.match(page.texte, /jusqu[’']à dix personnes/);
});

test('un agent se branche sur un site existant à prix fixe, le même partout où la page le vend', () => {
  const agents = PAGES.flatMap(({ route, offres }) => offres.filter((o) => /^Agent branché sur/.test(o.name)).map((o) => [route, ...dit(o).slice(-2)]));
  assert.deepEqual(agents.map(([route]) => route).sort(), ['/services/shopify', '/services/webflow', '/services/wordpress']);
  for (const [route, sens, prix] of agents) assert.deepEqual([sens, prix], ['fixe', PRICING.SITE_ASSISTANT_SETUP_EUR], route);
});

test('au prix du sprint, l’offre est le cadrage, l’installation de Claude Team ou l’agent branché sur un site, à prix fixe ; ailleurs, elle porte son nom ou celui de la prestation', () => {
  const nommee = (route, nom) => /cadrage/i.test(nom) || (route === '/services/licences-claude-team-enterprise' && /^Installation de Claude Team\b/.test(nom)) || (/^\/services\/(wordpress|webflow|shopify)$/.test(route) && /^Agent branché sur/.test(nom));
  const auSprint = PAGES.flatMap(({ route, offres }) => offres.filter((o) => dit(o)[1] === SCOPING_SPRINT_EUR).map((o) => [route, dit(o)[0], nommee(route, o.name)]));
  assert.ok(auSprint.length > 0);
  assert.deepEqual(auSprint.filter(([, sens, nomme]) => sens !== 'fixe' || !nomme), []);
  for (const { route, service, offres } of PAGES) if (offres.length > 1) assert.equal(new Set(offres.map((o) => o.name)).size, offres.length, `${route} : deux offres du même nom`);
    else assert.ok(offres[0].name, `${route} : ${service.name}, une offre sans nom`);
});

test('les totaux d’un site sur deux et trois ans, écrits en chiffres, sont ceux que donne src/data/pricing.ts', () => {
  const { site: { vitrine: achat }, maintenance: { essentielle: entretien }, waas: { vitrine: loyer, rachat } } = WEB_PRICING_EUR;
  /** Au bout de `mois`, entretien compris : le site acheté, l'abonnement, l'abonnement racheté après 24 mois. */
  const total = (mois) => [achat + mois * entretien, mois * loyer, 24 * loyer + rachat + (mois - 24) * entretien];
  const [deux, trois] = [total(24), total(36)];
  const PASSAGES = {
    '/services/site-internet-restaurant': [/Sur deux ans, entretien compris(.*?)si vous rachetez/, deux],
    '/services/site-web-ia': [/Après 24 mois Après 36 mois(.*?)Après le rachat/, [achat, entretien, deux[0], trois[0], loyer, deux[1], trois[1], rachat, deux[2], trois[2]]],
  };
  for (const [route, [passage, attendus]] of Object.entries(PASSAGES)) {
    const lus = PAGES.find((p) => p.route === route).texte.match(passage)?.[1];
    assert.ok(lus, `${route} : le passage des totaux a changé, ce test doit le suivre`);
    assert.deepEqual([...lus.matchAll(/(\d{1,3}(?: \d{3})*) €/g)].map(([, n]) => Number(n.replace(/ /g, ''))), attendus, `${route} : totaux à refaire`);
  }
});

test('les marques et les sigles d’un nom de service se lisent sur sa page', () => {
  const plat = (s) => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const fautes = [];
  for (const { route, texte, service } of [...PAGES, ...SANS_PRIX]) {
    const mots = new Set(plat(texte).match(/[a-z0-9]+/g));
    // La capitale d'un début de phrase n'est pas une marque ; un sigle ou un nom à chiffre en est toujours un.
    const marques = [service.name, service.serviceType].flatMap((s) => s.match(/[\p{L}\p{N}]+/gu).filter((mot, i) => (i ? /[\p{Lu}\p{N}]/u : /\p{Lu}.*\p{Lu}|\p{N}/u).test(mot)));
    const absentes = [...new Set(marques)].filter((mot) => !mots.has(plat(mot)));
    if (absentes.length) fautes.push(`${route} : ${absentes.join(', ')}`);
  }
  assert.deepEqual(fautes, []);
});

test('un catalogue ne garde que les services que la page montre, sous le nom affiché', () => {
  const corps = `<nav><a href="/services/menu">Un lien du menu</a></nav><main>
    <a class="vg" href="/services/carte"><span>01</span><b>Agence n8n &amp; Make</b><span>Dès 2 000 €</span></a>
    <p>Voyez <a href="/services/phrase#prix">la publicité en ligne</a>, ou <a href="/services/carte">lisez la suite</a>.</p>
    <ul><li><a href="/services/liste"><span>Agents IA pour entreprise</span></a></li></ul></main>`;
  const enfants = ['carte', 'absente', 'liste', 'phrase', 'menu'].map((nom) => ({ name: `Ancien nom : ${nom}`, url: `/services/${nom}` }));
  assert.deepEqual(servicesMontres({ corps }, enfants), [
    { name: 'Agence n8n & Make', url: '/services/carte' },
    { name: 'Agents IA pour entreprise', url: '/services/liste' },
    { name: 'Publicité en ligne', url: '/services/phrase' },
  ]);
  const hub = PAGES.find(({ route }) => route === '/services/systemes-operationnels-ia').service.hasOfferCatalog;
  assert.equal(hub.numberOfItems, hub.itemListElement.length);
  assert.ok(hub.numberOfItems > 0);
});

test('ni description ni badge ne vend une prestation « dès » le prix du sprint', () => {
  const ROOT = fileURLToPath(new URL('../../', import.meta.url));
  const from = new RegExp(`(dès|à partir de|from)\\s*€?${SCOPING_SPRINT_EUR}(?!\\d)`, 'i');
  const faulty = [];
  for (const file of globSync('src/content/{services,lp}/**/*.json', { cwd: ROOT })) {
    const data = JSON.parse(applyPricingTokens(readFileSync(`${ROOT}${file}`, 'utf8')));
    if (data.seo?.noindex && file.includes('template-service-ref')) continue; // gabarit interne, jamais servi
    const badges = (data.sections ?? []).flatMap((s) => (Array.isArray(s.badges) ? s.badges : []));
    const texts = [data.description_fr, data.description_en, ...badges.flatMap((b) => [b.label_fr, b.label_en])];
    for (const text of texts) if (typeof text === 'string' && from.test(text)) faulty.push(`${file} : ${text}`);
  }
  assert.deepEqual(faulty, []);
});
