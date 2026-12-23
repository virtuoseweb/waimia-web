/**
 * page-dates.test.mjs · une page ne porte qu'une seule date de mise à jour.
 * La signature d'auteur (haut de page) et « Page mise à jour le » (bas de page) sont rendues par leurs
 * vrais composants, à l'adresse réelle de chaque page : elles disent la date de lib/seo/lastmod.mjs,
 * celle du JSON-LD et du sitemap. Le 23/12/2026, 54 signatures affichaient une date saisie et périmée.
 * Les billets passent par une autre signature, celle d'EssayTemplate : leur page entière est rendue, et la
 * date affichée comparée à celle du JSON-LD de la même page.
 * Usage : node --test scripts/tests/page-dates.test.mjs
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { importerAstro, rendre } from './_astro-hooks.mjs';
import { dayLabel, lastmodFor, listRouteSources } from '../../src/lib/seo/lastmod.mjs';

const Signature = await importerAstro('components/sections/AuthorByline.astro');
const BasDePage = await importerAstro('components/seo/PageUpdated.astro');
const PageDeBillet = await importerAstro('components/templates/EssayTemplate.astro');
const { buildEssayProps } = await import('../../src/lib/templates/essay.ts');
const texte = (html) => html.replace(/<(style|script)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\s+/g, ' ');
const DATE = String.raw`(\d{1,2}(?:er)? \p{L}+ \d{4})`;
const dateDe = (t, avant) => t.match(new RegExp(`${avant} ${DATE}`, 'u'))?.[1] ?? null;

const contenus = listRouteSources(process.cwd())
  .filter(({ file }) => file.endsWith('.json'))
  .map(({ route, file }) => ({ route, sections: JSON.parse(readFileSync(file, 'utf8')).sections }))
  .filter(({ sections }) => Array.isArray(sections));
const signees = contenus.flatMap(({ route, sections }) => {
  const data = sections.find((s) => s.type === 'author-byline' && s.updatedDate);
  return data ? [{ route, data }] : [];
});

test('la signature et le bas de page disent la même date, sur chaque page signée', async () => {
  assert.ok(signees.length > 50, `${signees.length} pages signées trouvées`);
  const ecarts = [];
  for (const { route, data } of signees) {
    const jour = lastmodFor(route);
    const haut = dateDe(texte(await rendre(Signature, { data, lang: 'fr' }, `https://waimia.com${route}`)), 'Mis à jour le');
    const bas = dateDe(texte(await rendre(BasDePage, { date: jour })), 'mise à jour le');
    if (!haut || haut !== bas) ecarts.push(`${route} : haut « ${haut} », bas « ${bas} »`);
  }
  assert.deepEqual(ecarts, []);
});

test('la date suit la page, pas le texte saisi ; sans route connue, le texte saisi reste', async () => {
  const data = { ...signees[0].data, updatedDate: '1 janvier 2020' };
  const rendu = async (chemin, d = data) => texte(await rendre(Signature, { data: d, lang: 'fr' }, `https://waimia.com${chemin}`));
  const attendue = dayLabel(lastmodFor(signees[0].route));
  assert.ok((await rendu(signees[0].route)).includes(`Mis à jour le ${attendue}`));
  assert.ok((await rendu(`${signees[0].route}/`)).includes(`Mis à jour le ${attendue}`), 'barre finale sans effet');
  assert.ok((await rendu('/page-inconnue')).includes('Mis à jour le 1 janvier 2020'));
  const { updatedDate, ...sansDate } = data;
  assert.ok(!(await rendu(signees[0].route, sansDate)).includes('Mis à jour'), 'aucune date ajoutée où la page n’en demande pas');
});

test('aucune date de mise à jour saisie dans une pastille de haut de page', () => {
  const saisies = contenus.flatMap(({ route, sections }) =>
    sections.flatMap((s) => (s.badges ?? []).filter((b) => /mise? à jour le \d/i.test(b.label_fr ?? '')).map((b) => `${route} : ${b.label_fr}`)),
  );
  assert.deepEqual(saisies, []);
});

const billets = listRouteSources(process.cwd())
  .filter(({ route, file }) => route.startsWith('/blog/') && file.endsWith('.json'))
  .map(({ route, file }) => ({ route, data: JSON.parse(readFileSync(file, 'utf8')) }));

/** Dernière date de la signature et `dateModified` du JSON-LD, lues dans la même page rendue. */
async function datesDuBillet({ route, data }) {
  const dates = { publishedAt: new Date(data.publishedAt), updatedAt: data.updatedAt && new Date(data.updatedAt) };
  const props = buildEssayProps({ data: { ...data, ...dates }, lang: 'fr', authorSlug: data.author, readingTimeMin: 5, headings: [], relatedCards: [] });
  const html = await rendre(PageDeBillet, props, `https://waimia.com${route}`, { headline: data.title_fr, lede: data.description_fr, body: '<p>Texte.</p>' });
  const [signature] = html.match(/<div class="byline [\s\S]*?min de lecture/);
  const article = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap(([, json]) => JSON.parse(json)['@graph'] ?? JSON.parse(json))
    .find((bloc) => /Article$/.test(bloc['@type']));
  return { affichee: [...signature.matchAll(/<time datetime="([^"]+)"/g)].at(-1)[1], jsonLd: article.dateModified };
}

test('billet : la signature dit la date du JSON-LD, sur chaque billet', async () => {
  assert.ok(billets.length > 100, `${billets.length} billets trouvés`);
  const ecarts = [];
  for (const billet of billets) {
    const { affichee, jsonLd } = await datesDuBillet(billet);
    if (affichee !== jsonLd) ecarts.push(`${billet.route} : signature ${affichee}, JSON-LD ${jsonLd}`);
  }
  assert.deepEqual(ecarts, []);
});

test('billet : une date saisie trop ancienne ne s’affiche pas ; une actualité garde son jour et son heure', async () => {
  const { route, data } = billets[0];
  const ancien = await datesDuBillet({ route, data: { ...data, type: 'post', publishedAt: '2020-01-01', updatedAt: '2020-02-02' } });
  assert.notEqual(ancien.jsonLd, '2020-02-02', 'la page est plus récente que la date saisie');
  assert.equal(ancien.affichee, ancien.jsonLd);
  const heure = '2020-02-02T17:30:00+01:00';
  const actualite = await datesDuBillet({ route, data: { ...data, type: 'actualite', publishedAt: '2020-02-02T09:00:00+01:00', updatedAt: heure } });
  assert.deepEqual(actualite, { affichee: heure, jsonLd: heure });
});
