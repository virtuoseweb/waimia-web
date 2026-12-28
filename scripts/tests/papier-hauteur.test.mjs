/**
 * La hauteur d'écran d'une page est lue une fois (packages/papier/hauteur.mjs) : au téléphone, le haut de page garde sa taille quand la
 * barre d'adresse se replie. SANS build ni navigateur : de vrais contenus sont montés, leur feuille allégée comme sur le site.
 * Le 28/12/2026, 276 pages sur 281 changeaient de taille pendant le défilement dans Chrome sur iPhone.
 * Lancer : node --test scripts/tests/papier-hauteur.test.mjs
 */
import './_src-hooks.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const { papier, contenus, COLLECTIONS, PAGES_UNIQUES, SITE } = await import('../../packages/papier/hors-build.mjs');
const { allege } = await import('../../packages/papier/allege.mjs');
const { fige, figeStyles, LIS_HAUTEUR } = await import('../../packages/papier/hauteur.mjs');
const postcss = createRequire(createRequire(createRequire(path.join(SITE, 'package.json')).resolve('astro/package.json')).resolve('vite/package.json'))('postcss');

test('svh et vh deviennent des variables, dvh et le reste ne bougent pas', () => {
  assert.equal(fige('clamp(600px,100svh,1000px)'), 'clamp(600px,calc(var(--svh)*100),1000px)');
  assert.equal(fige('0 -3svh'), '0 calc(var(--svh)*-3)');
  assert.equal(fige('calc(var(--fa)*.121svh)'), 'calc(var(--fa)*calc(var(--svh)*.121))');
  for (const v of ['100dvh', 'url(a4vh.png)', '"4vh"', '62vw', 'var(--h4vh)']) assert.equal(fige(v), v);
  assert.equal(figeStyles('<i style="--h:3vh" title="3vh">3vh</i>'), '<i style="--h:calc(var(--vh)*3)" title="3vh">3vh</i>');
});

test('aucune page ne garde une taille qui suivrait la barre d’adresse', async () => {
  const pages = [];
  for (const c of Object.keys(COLLECTIONS)) for (const { id, data } of contenus(c).filter((x) => x.data.visible !== false).slice(0, 4)) { const p = await papier.page(c, id).catch(() => null); if (p) pages.push([`${c}/${id}`, p.page, data]); }
  for (const nom of PAGES_UNIQUES) pages.push([nom, (await papier.unique(nom)).page]);
  assert.ok(pages.length > 30, `${pages.length} pages montées`);
  for (const [nom, page] of pages) {
    const restes = []; postcss.parse(allege(postcss, page)).walkDecls((d) => { if (/(?<![\w#-])\d*\.?\d+(svh|vh)\b/.test(d.value.replace(/url\([^)]*\)/g, ''))) restes.push(`${d.prop}:${d.value}`); });
    assert.deepEqual(restes, [], nom);
    assert.doesNotMatch(figeStyles(page.corps), /\sstyle="[^"]*(?<![\w#-])\d*\.?\d+(?:svh|vh)\b/, nom);
  }
});

/**
 * Un écran de poche : la barre d'adresse et la rotation changent sa taille ; svh et les règles de hauteur y suivent la hauteur visible, comme dans
 * Chrome sur iPhone. Sa feuille : une règle dans un @supports, une qui ne parle que de largeur, une qui vise les impressions pleine page.
 */
const ecran = (tactile = true) => {
  const E = { largeur: 390, hauteur: 664, vars: {}, minuteurs: [], sur: {} }, regle = (mediaText, cssRules = []) => ({ media: { mediaText }, cssRules });
  const seuil = regle('(max-width: 900px) and (max-height: 740px)'), feuille = [regle('(max-width: 900px)'), regle('(max-height: 1600px)'), { conditionText: '(display: grid)', cssRules: [seuil] }, { selectorText: '.x' }];
  const document = { styleSheets: [{ cssRules: feuille }], documentElement: { get clientWidth() { return E.largeur; }, appendChild: (e) => e, style: { setProperty: (k, v) => { E.vars[k] = v; } } }, createElement: () => ({ style: {}, remove() {} }) };
  const matchMedia = (q) => { const [, sens, px] = /\((min|max)-height: ?(\d+)px\)/.exec(q) || []; return { matches: px ? (sens === 'max' ? E.hauteur <= +px : E.hauteur >= +px) : tactile }; };
  vm.runInNewContext(LIS_HAUTEUR, { document, matchMedia, getComputedStyle: () => ({ height: `${E.hauteur}px`, paddingTop: `${E.hauteur}px` }), addEventListener: (n, f) => { E.sur[n] = f; }, setTimeout: (f) => E.minuteurs.push(f), parseFloat });
  E.change = (l, h) => { E.largeur = l; E.hauteur = h; E.sur.resize?.(); }; E.regles = () => [feuille[0], feuille[1], seuil].map((r) => r.media.mediaText); return E;
};

test('la hauteur est lue au chargement, puis seulement quand la largeur change', () => {
  const E = ecran(), figees = ['(max-width: 900px)', '(max-height: 1600px)', '(max-width: 900px) and (min-width:0px)'];
  assert.deepEqual([{ ...E.vars }, E.regles()], [{ '--svh': '6.64px', '--vh': '6.64px' }, figees]);
  E.change(390, 745); assert.deepEqual([E.vars['--svh'], E.regles()], ['6.64px', figees], 'la barre d’adresse se replie');
  E.change(373, 745); assert.equal(E.vars['--svh'], '6.64px', 'une barre de défilement paraît');
  E.change(844, 800); assert.deepEqual([E.vars['--svh'], E.regles()[2]], ['8px', '(max-width: 900px) and (max-width:0px)'], 'l’écran change de largeur');
  E.hauteur = 332; for (const f of E.minuteurs) f(); assert.deepEqual([E.vars['--svh'], E.regles()[2]], ['3.32px', figees[2]], 'la rotation finie');
});

test('à la souris, rien n’est fixé : la page suit la fenêtre', () => { const E = ecran(false); assert.deepEqual([E.vars, E.sur, E.regles()[2]], [{}, {}, '(max-width: 900px) and (max-height: 740px)']); });

test('au téléphone, l’affiche d’un article glisse sans grossir, la feuille d’un guide attend qu’on la tourne', async () => {
  const { id } = contenus('blog').find((x) => x.data.visible !== false && x.data.heroIllustration), { page } = await papier.page('blog', id);
  assert.match(page.corps, /class="ap /, id); assert.match(page.css, /@media \(max-width:900px\)\{\.ap\{--k:1!important\}\}/, id);
  const guide = await papier.page('guides', contenus('guides').find((x) => x.data.visible !== false).id); assert.match(guide.page.css, /@media \(max-width:900px\)\{\.gu-garde\{animation:gu-tourne linear both;/);
});
