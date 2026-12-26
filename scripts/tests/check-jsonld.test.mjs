// Les deux contrôles des données structurées, sur un petit site écrit par les vrais constructeurs (src/lib/seo, src/lib/papier-montre.ts) :
// il passe tel quel, puis chaque faute y est posée seule et doit être refusée, et elle seule.
//   check-jsonld.mjs lit les pages indexables (CI, après la construction) ; check-schema.mjs lit aussi les campagnes hors de l'index.
// S'y ajoutent l'identité donnée aux moteurs et la position du siège, face à l'adresse publiée.
// Lancer : node --test scripts/tests/check-jsonld.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import './_src-hooks.mjs';

const { serviceDe, serviceLocal } = await import('../../src/lib/papier-montre.ts');
const { finalizePageSchema } = await import('../../src/lib/seo/page-schema.ts');
const { LLMS_SUMMARY } = await import('../../src/lib/seo/llms-summary.ts');
const { buildArticle, buildBreadcrumbList, buildCityService, buildLocalBusiness, buildPricingCatalog, buildWebPage, webPageId } = await import('../../src/lib/seo/schema-builder.ts');
const { ENGAGEMENT_OFFERS } = await import('../../src/data/pricing.ts');
const { SITE } = await import('../../src/site.config.ts');

const HUB = '/services/systemes-operationnels-ia', METIER = '/secteurs/juridique', SIEGE = '/implantations/bordeaux', VILLE = '/implantations/lyon', LOCALE = '/implantations/bordeaux/agence-web', USAGE = '/cas-usages/rh', CAMPAGNE = '/lp/logiciel-metier', TARIFS = '/tarifs';
const JOUR = '2026-12-01', MAJ = '<p>Page mise à jour le <time datetime="2026-12-01">1er décembre 2026</time></p>';
const DES = '<p>Dès 2 000 € HT, sur devis</p>';
const fiche = (titre) => ({ title_fr: `${titre} · Waimia`, description_fr: `${titre}, par Waimia.` });

/** Une page saine : ce qu'elle montre, et les blocs que sa route émet, passés par la même finition que le site. */
function page(route, titre, montre, bloc, { noindex = false } = {}) {
  const url = `${SITE.url}${route}`, corps = `<main><h1>${titre}</h1>${montre}</main>`;
  const principal = bloc(url, { corps }), nom = fiche(titre).title_fr;
  const blocs = [
    ...(noindex ? [] : [buildWebPage({ url, name: nom, dateModified: JOUR, about: principal })]),
    principal,
    buildBreadcrumbList([{ name: 'Accueil', url: '/' }, { name: titre, url: route }]),
  ];
  return { corps, noindex, blocs: finalizePageSchema(blocs, { pathname: route, canonicalUrl: url, lang: 'fr', ogImage: `${SITE.url}/api/og.png`, lastmod: JOUR }) };
}
const article = (route, titre) => buildArticle({ headline: titre, description: `${titre}.`, image: `${SITE.url}/api/og.png`, datePublished: JOUR, dateModified: JOUR, mainEntityOfPage: { '@id': webPageId(`${SITE.url}${route}`) } });
const vend = (route, titre) => (_url, montee) => serviceDe(route, fiche(titre), montee);

const sain = () => ({
  [HUB]: page(HUB, "Agence d'automatisation IA pour PME", `${DES}${MAJ}<a href="/services/automatisation-n8n"><b>Agence d’automatisation n8n pour PME</b></a><li><a href="/services/agents-ia"><span>Agents IA pour entreprise</span></a></li>`, vend(HUB, 'Agence IA')),
  [METIER]: page(METIER, 'Avocat IA', `${DES}${MAJ}`, vend(METIER, 'Avocat IA')),
  [SIEGE]: page(SIEGE, 'Agence IA à Bordeaux', MAJ, () => buildLocalBusiness()),
  [VILLE]: page(VILLE, 'Agence IA à Lyon', MAJ, (url) => buildCityService({ city: 'Lyon', url, description: 'Missions à distance pour Lyon.' })),
  [LOCALE]: page(LOCALE, 'Agence web à Bordeaux', `<p>Vitrine 2 000 € HT, boutique 5 000 € HT, site complet 8 900 € HT</p>${MAJ}`, (_url, montee) => serviceLocal(LOCALE, fiche('Agence web à Bordeaux'), montee)),
  [USAGE]: page(USAGE, 'Automatisation RH', MAJ, () => article(USAGE, 'Automatisation RH')),
  [TARIFS]: page(TARIFS, 'Tarifs', ENGAGEMENT_OFFERS.map((o) => `<p>${o.name} : ${o.pricing.price} €</p>`).join(''), (url) => buildPricingCatalog('Tarifs', url)),
  [CAMPAGNE]: page(CAMPAGNE, 'Logiciel métier', DES, vend(CAMPAGNE, 'Logiciel métier'), { noindex: true }),
});

/** Écrit le site, lance les deux contrôles ; rend leurs codes et les règles enfreintes, page par page. */
function controle(site) {
  const dist = mkdtempSync(join(tmpdir(), 'jsonld-'));
  try {
    writeFileSync(join(dist, 'favicon-256.png'), ''); // le logo des fiches d'identité : check-jsonld refuse une image absente
    for (const [route, { corps, blocs, noindex }] of Object.entries(site)) {
      mkdirSync(join(dist, route), { recursive: true });
      writeFileSync(join(dist, route, 'index.html'), `<!doctype html><html><head>${noindex ? '<meta name="robots" content="noindex">' : ''}${blocs.map((b) => `<script type="application/ld+json">${JSON.stringify(b)}</script>`).join('')}</head><body>${corps}</body></html>`);
    }
    const lance = (nom, ...options) => spawnSync(process.execPath, [fileURLToPath(new URL(`../${nom}`, import.meta.url)), '--dist', dist, ...options], { encoding: 'utf8' });
    const jsonld = lance('check-jsonld.mjs', '--json'), schema = lance('check-schema.mjs');
    return {
      jsonld: { code: jsonld.status, fautes: JSON.parse(jsonld.stdout).failing.flatMap(({ pathname, errors }) => errors.map(({ rule, msg }) => `${pathname} · ${rule} · ${msg}`)) },
      schema: { code: schema.status, dit: schema.stdout + schema.stderr },
    };
  } finally {
    rmSync(dist, { recursive: true, force: true });
  }
}
const bloc = ({ blocs }, type) => blocs.find((b) => b['@type'] === type);

test('un site sain passe les deux contrôles', () => {
  const site = sain();
  const { jsonld, schema } = controle(site);
  assert.deepEqual(jsonld, { code: 0, fautes: [] });
  assert.equal(schema.code, 0, schema.dit);
  assert.equal(bloc(site[METIER], 'WebPage').name, 'Avocat IA', 'le nom d’une page, sans le suffixe de marque');
});

// Ce que les deux contrôles refusent (scripts/lib/jsonld.mjs) : [la faute, sa page, la pose, la règle, le message].
const COMMUNES = [
  ['une ville déclarée en article', VILLE, (p) => p.blocs.push(article(VILLE, 'Agence IA à Lyon')), 'article', /Article sur une page de ville/],
  ['le siège déclaré en article', SIEGE, (p) => p.blocs.push(article(SIEGE, 'Agence IA à Bordeaux')), 'article', /Article sur une page de ville/],
  ['un métier déclaré en article', METIER, (p) => p.blocs.push(article(METIER, 'Avocat IA')), 'article', /Article sur une page qui vend/],
  ['une prestation de Bordeaux déclarée en article', LOCALE, (p) => p.blocs.push(article(LOCALE, 'Agence web à Bordeaux')), 'article', /Article sur une page qui vend/],
  ['une prestation de Bordeaux dont le genre recopie le nom', LOCALE, (p) => { bloc(p, 'Service').serviceType = bloc(p, 'Service').name; }, 'nom', /serviceType recopie le nom/],
  ['un nom de service réduit au mot-clé', METIER, (p) => { bloc(p, 'Service').name = 'Avocat IA'; }, 'nom', /« Avocat IA » : un mot-clé/],
  ['un nom long qui ne dit pas à qui', HUB, (p) => { bloc(p, 'Service').name = 'Intégrer l’IA dans son SaaS'; }, 'nom', /un mot-clé/],
  ['un genre réduit au mot-clé', METIER, (p) => { bloc(p, 'Service').serviceType = 'Avocat IA'; }, 'nom', /serviceType « Avocat IA » ne dit pas à qui/],
  ['un genre qui recopie le nom', METIER, (p) => { bloc(p, 'Service').serviceType = bloc(p, 'Service').name; }, 'nom', /serviceType recopie le nom/],
  ['un service du catalogue absent de la page', HUB, (p) => { p.corps = p.corps.replace(/<li>.*?<\/li>/, ''); }, 'catalogue', /\/services\/agents-ia\) est déclaré, mais la page n'y mène pas/],
  ['un service du catalogue sous un ancien nom', HUB, (p) => { bloc(p, 'Service').hasOfferCatalog.itemListElement[0].itemOffered.name = 'CRM, scoring et routing'; }, 'catalogue', /« CRM, scoring et routing » .* aucun lien de la page ne porte ce nom/],
  ['une ligne de prix sous un nom que la page ne dit pas', TARIFS, (p) => { p.corps = p.corps.replace('Premier système', 'Pilote'); }, 'catalogue', /« Premier système » est déclaré, mais ne se lit pas sur la page/],
  ['un catalogue qui compte plus de services qu’il n’en déclare', HUB, (p) => { bloc(p, 'Service').hasOfferCatalog.numberOfItems = 13; }, 'catalogue', /numberOfItems 13, 2 service/],
];
for (const [faute, route, pose, regle, message] of COMMUNES) {
  test(`refusé par les deux contrôles : ${faute}`, () => {
    const site = sain();
    pose(site[route]);
    const { jsonld, schema } = controle(site);
    assert.deepEqual([jsonld.code, jsonld.fautes.length], [1, 1], jsonld.fautes.join('\n'));
    assert.match(jsonld.fautes[0], message);
    assert.ok(jsonld.fautes[0].startsWith(`${route} · ${regle} · `), jsonld.fautes[0]);
    assert.equal(schema.code, 1, schema.dit);
    assert.ok(schema.dit.includes(`✗ VENTE (${regle})  ${route.slice(1)}  `), schema.dit);
  });
}

test('refusé par check-schema : un métier sans sa page, le siège sans sa fiche', () => {
  const site = sain();
  for (const [route, type] of [[METIER, 'WebPage'], [SIEGE, 'ProfessionalService']]) site[route].blocs = site[route].blocs.filter((b) => b['@type'] !== type);
  const { code, dit } = controle(site).schema;
  assert.equal(code, 1);
  assert.match(dit, /✗ PATTERN VENTE {2}secteurs\/juridique {2}manque: WebPage/);
  assert.match(dit, /✗ PATTERN VENTE {2}implantations\/bordeaux {2}manque: ProfessionalService/);
});

test('refusé par check-schema : le mot-clé d’une campagne hors de l’index', () => {
  const site = sain();
  bloc(site[CAMPAGNE], 'Service').name = 'Logiciel métier';
  const { jsonld, schema } = controle(site);
  assert.equal(jsonld.code, 0, 'check-jsonld ne lit que les pages indexables');
  assert.equal(schema.code, 1);
  assert.match(schema.dit, /✗ VENTE \(nom\) {2}lp\/logiciel-metier {2}Service « Logiciel métier »/);
});

// Ce que check-jsonld tient seul : la page et sa date, la fiche du siège, le service rendu à une ville.
const PROPRES = [
  ['une page sans nœud WebPage', METIER, (p) => { p.blocs = p.blocs.filter((b) => b['@type'] !== 'WebPage'); }, 'couverture', /page datée : bloc WebPage manquant/],
  ['deux nœuds WebPage', METIER, (p) => p.blocs.push({ ...bloc(p, 'WebPage') }), 'unicité', /2 blocs WebPage/],
  ['une date que la page n’affiche pas', METIER, (p) => { bloc(p, 'WebPage').dateModified = '2026-12-25'; }, 'page datée', /dateModified 2026-12-25, la page affiche 1er décembre 2026/],
  ['une page qui ne dit plus sa date', METIER, (p) => { p.corps = p.corps.replace(MAJ, ''); }, 'page datée', /aucune date de mise à jour/],
  ['une page sans date donnée', METIER, (p) => { delete bloc(p, 'WebPage').dateModified; }, 'page datée', /sans dateModified/],
  ['un WebPage qui désigne une autre page', METIER, (p) => { bloc(p, 'WebPage').url = `${SITE.url}/`; }, 'page datée', /@id ou url/],
  ['un auteur recopié au lieu d’être désigné', METIER, (p) => { bloc(p, 'WebPage').author = { '@type': 'Person', name: 'Simon Beros' }; }, 'page datée', /author ou isPartOf sans référence/],
  ['un article qui déclare une seconde page', USAGE, (p) => { bloc(p, 'Article').mainEntityOfPage = { '@type': 'WebPage', '@id': `${SITE.url}${USAGE}` }; }, 'page datée', /mainEntityOfPage déclare une seconde page/],
  ['le siège sans position', SIEGE, (p) => { delete bloc(p, 'ProfessionalService').geo; }, 'villes', /sans position/],
  ['le siège à l’adresse de l’accueil', SIEGE, (p) => { bloc(p, 'ProfessionalService').url = `${SITE.url}/`; }, 'villes', /la page du siège est \/implantations\/bordeaux/],
  ['la page du siège qui ne parle pas de sa fiche', SIEGE, (p) => { delete bloc(p, 'WebPage').about; }, 'villes', /about doit désigner/],
  ['une ville servie comme toute la France', VILLE, (p) => { bloc(p, 'Service').areaServed.push({ '@type': 'Country', name: 'France' }); }, 'villes', /zone servie « Lyon, France »/],
  ['la zone d’une autre ville', VILLE, (p) => { bloc(p, 'Service').areaServed = [{ '@type': 'City', name: 'Paris' }]; }, 'villes', /zone servie « Paris »/],
  ['une ville sans bureau qui ne le dit pas', VILLE, (p) => Object.assign(bloc(p, 'Service'), { name: 'Automatisation et agents IA pour PME à Lyon', serviceType: 'Automatisation et agents IA pour PME' }), 'villes', /dire « à distance »/],
  ['une prestation de Bordeaux qui recopie la fiche du siège', LOCALE, (p) => p.blocs.push(buildLocalBusiness()), 'villes', /seconde fiche de l'établissement/],
  ['une prestation de Bordeaux rendue par toute l’organisation', LOCALE, (p) => { bloc(p, 'Service').provider = { '@id': `${SITE.url}/#organization` }; }, 'identité', /provider doit référencer .*#localbusiness/],
  ['une prestation de Bordeaux servie comme toute la France', LOCALE, (p) => { bloc(p, 'Service').areaServed = [{ '@type': 'City', name: 'Bordeaux' }, { '@type': 'Country', name: 'France' }]; }, 'villes', /zone servie « Bordeaux, France », et non Bordeaux Métropole/],
];
for (const [faute, route, pose, regle, message] of PROPRES) {
  test(`refusé par check-jsonld : ${faute}`, () => {
    const site = sain();
    pose(site[route]);
    const { code, fautes } = controle(site).jsonld;
    assert.deepEqual([code, fautes.length], [1, 1], fautes.join('\n'));
    assert.ok(fautes[0].startsWith(`${route} · ${regle} · `), fautes[0]);
    assert.match(fautes[0], message);
  });
}

test('une ville sans bureau n’a pas de prestation sur place : ni construite, ni acceptée', () => {
  assert.throws(() => serviceLocal('/implantations/lyon/agence-web', fiche('Agence web à Lyon'), { corps: '<main></main>' }), /le seul est à Bordeaux/);
  const ailleurs = '/implantations/lyon/agence-web', site = sain();
  site[ailleurs] = page(ailleurs, 'Agence web à Lyon', site[LOCALE].corps, () => ({ ...bloc(site[LOCALE], 'Service'), '@id': `${SITE.url}${ailleurs}#service`, url: `${SITE.url}${ailleurs}` }));
  const { code, fautes } = controle(site).jsonld;
  assert.deepEqual([code, fautes.length], [1, 1], fautes.join('\n'));
  assert.match(fautes[0], /prestation sur place dans une ville sans bureau/);
});

test('l’identité donnée aux moteurs dit « agence IA », la même phrase partout', () => {
  const { blocs } = sain()[SIEGE];
  for (const type of ['Organization', 'WebSite', 'ProfessionalService']) assert.equal(bloc({ blocs }, type).description, LLMS_SUMMARY, type);
  assert.match(LLMS_SUMMARY, /^Waimia est une agence IA française, basée à Bordeaux/);
  assert.doesNotMatch(LLMS_SUMMARY, /studio/i);
});

test('la fiche du siège est à l’adresse publiée, au millième de degré près', () => {
  // Réponse de la Base Adresse Nationale le 25 décembre 2026 : le numéro, score 0,99. Un déménagement demande une nouvelle réponse.
  // https://api-adresse.data.gouv.fr/search/?q=221+avenue+de+la+République+33200+Bordeaux&limit=1
  const BAN = { label: '221 Avenue de la République 33200 Bordeaux', latitude: 44.839371, longitude: -0.611148 };
  const { address, geo, areaServed } = buildLocalBusiness();
  assert.equal(`${address.streetAddress} ${address.postalCode} ${address.addressLocality}`.toLowerCase(), BAN.label.toLowerCase());
  assert.ok(Math.abs(geo.latitude - BAN.latitude) < 0.001 && Math.abs(geo.longitude - BAN.longitude) < 0.001, JSON.stringify(geo));
  assert.deepEqual(areaServed.map((zone) => zone.name), ['Bordeaux Métropole', 'France']);
});
