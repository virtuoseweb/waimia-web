/**
 * Où une page du nouveau design mène ensuite (packages/papier/suites.mjs), SANS build ni navigateur : de vrais contenus sont montés.
 * Le 25/12/2026, la mise en ligne avait donné la même fin à tous les articles, isolé les cas clients et coupé la mesure des clics.
 * Lancer : node --test scripts/tests/papier-suites.test.mjs
 */
import './_src-hooks.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const { papier } = await import('../../packages/papier/hors-build.mjs');
const { contenus, CODE } = await import('../../packages/papier/bin/importe.mjs');
const bloc = (h, classe) => { const i = h.search(new RegExp(`<section[^>]*class="[^"]*\\b${classe}\\b`)); return i < 0 ? '' : h.slice(i, h.indexOf('</section>', i)); };
const adresses = (h) => [...h.matchAll(/\shref="([^"]+)"/g)].map(([, u]) => u.replace(/&amp;/g, '&'));
const monte = async (c, id) => (await papier.page(c, id)).page.corps;

test('chaque article finit sur l’appel de quinze minutes, puis sur ce que son intention appelle', async () => {
  const intentions = new Set();
  for (const { id, data: d } of contenus('blog')) {
    const corps = await monte('blog', id), fin = bloc(corps, 'cloture'), plan = CODE.planCta({ collection: 'blog', id, category: d.category, type: d.type, cta_intent: d.cta_intent, lead_magnet: d.lead_magnet });
    const boutons = adresses(fin.slice(fin.indexOf('class="ctas"')));
    intentions.add(plan.intent);
    // l'appel, puis l'intention ; un article dessiné peut préférer le document de sa page au bouton de l'intention
    assert.ok(boutons.some((u) => /^https:\/\/cal\.com\//.test(u)), id);
    assert.ok(boutons[1] === plan.end.href || boutons[0].startsWith('#'), `${id} : ${boutons}`);
    assert.match(corps, /offer=audit-ia-pme|\/audit-ia-pme/, `${id} : rien ne mène à l’audit`);
    for (const r of plan.rows.filter((x) => x.kind === 'formation')) assert.ok(adresses(corps).includes(r.href), `${id} : ${r.href} manque`);
    // la mesure : l'intention est posée sur la ressource du milieu et sur la fin
    const slots = [...corps.matchAll(/data-cta-intent="([^"]+)" data-cta-slot="([^"]+)"/g)];
    assert.ok(slots.every(([, i]) => i === plan.intent) && slots.some(([, , s]) => s === 'mid') && slots.some(([, , s]) => s === 'end'), `${id} : ${slots.map(([x]) => x)}`);
  }
  assert.deepEqual([...intentions].sort(), ['comprendre', 'formation', 'n8n', 'outil', 'prestataire', 'projet-dev']);
});

test('un cas client mène à d’autres cas, et chacun est atteint depuis un autre', async () => {
  const recus = new Set(), ids = contenus('cases').map((c) => c.id).filter((id) => !CODE.REDIRECTED_PATHS[`/cas-clients/${id}`]); // un cas fondu dans un autre n'a plus de page
  assert.ok(ids.length >= 8, `${ids.length} cas en ligne`);
  for (const id of ids) {
    const autres = adresses(await monte('cases', id)).filter((u) => /^\/cas-clients\/./.test(u) && u !== `/cas-clients/${id}`);
    assert.ok(new Set(autres).size >= 2, `${id} : ${autres}`);
    autres.forEach((u) => recus.add(u.split('/').pop()));
  }
  assert.deepEqual(ids.filter((id) => !recus.has(id)), []);
});

test('une page de service donne toujours une ressource gratuite', async () => {
  const sans = [];
  for (const { id, data } of contenus('services')) if (CODE.SILOS[data.category] && !adresses(await monte('services', id)).some((u) => /^\/ressources\/(outils|diagnostics)\/./.test(u))) sans.push(id);
  assert.deepEqual(sans, []);
});

test('les listes du blog et des cas clients gardent leur chemin vers les services', async () => {
  for (const [nom, maillage] of [['index-blog', CODE.meshForBlogHub()], ['index-cas-clients', CODE.meshForCasClientsHub()]]) {
    const dits = new Set(adresses((await papier.unique(nom)).page.corps));
    assert.deepEqual(maillage.groups.flatMap((g) => g.links.map((l) => l.href)).filter((u) => !dits.has(u)), [], nom);
  }
});

test('un article dessiné demande sa ressource sur place, et ses questions passent dans les données structurées', async () => {
  const { DESSINEES } = await import('../../packages/papier/rend.mjs');
  const ou = { blog: '/blog/', guides: '/ressources/guides/', comparatifs: '/ressources/comparatifs/' }; let vus = 0;
  for (const [route, nom] of Object.entries(DESSINEES)) for (const [collection, prefixe] of Object.entries(ou)) {
    if (!route.startsWith(prefixe)) continue;
    const { contenu, page, dessinee } = await papier.page(collection, route.slice(prefixe.length));
    vus += 1; assert.equal(dessinee, nom, route);
    if (nom !== 'billet') assert.match(page.corps, /action="\/api\/lead-magnet"/, route); // le billet met son calculateur à la place du document
    assert.ok(contenu.sections.some((x) => x.bloc === 'questions' && x.liste.length > 2), `${route} : questions`);
  }
  assert.ok(vus > 5);
});
