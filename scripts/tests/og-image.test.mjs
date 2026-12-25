/**
 * Image de partage, SANS build et SANS police système : la vraie route src/pages/api/og.png.ts est
 * appelée, son PNG est relu et l'encre comptée zone par zone. Le 23/12/2026, l'image servie en
 * production n'avait plus aucun texte (police absente de Vercel, paramètres retirés par l'ISR) alors
 * qu'elle était juste sur un Mac : d'où une mesure de pixels, pas de statut HTTP.
 * Lancer : node --test scripts/tests/og-image.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { createContext } from 'astro/middleware';

// Crochet de chargement partagé : extensions .ts, import.meta.env, JSON (cf _src-hooks.mjs).
import './_src-hooks.mjs';
registerHooks({ resolve: (nom, contexte, suite) => suite(nom === 'astro:middleware' ? 'astro/middleware' : nom, contexte) });

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const srcUrl = (p) => pathToFileURL(join(ROOT, 'src', p)).href;
const { GET } = await import(srcUrl('pages/api/og.png.ts'));
const { ogImageSvg, OG_WIDTH: W, OG_HEIGHT: H } = await import(srcUrl('lib/og-image.ts'));

const LONG = 'Main-d’œuvre et IA générative\u00a0: où gagner du temps, à quel coût, et ce qui reste à l’équipe';

/** Zones du dessin : [x0, y0, x1, y1]. */
const ZONES = {
  surtitre: [80, 70, 1120, 120],
  titre: [70, 136, 1130, 446],
  signature: [80, 562, 300, 612],
  adresse: [900, 566, 1120, 612],
};

async function get(params = {}) {
  const url = new URL('https://waimia.com/api/og.png');
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  const res = await GET({ url, request: new Request(url) });
  return { res, png: Buffer.from(await res.arrayBuffer()) };
}

/** Pixels RGBA du PNG servi (relu par resvg, toujours sans police système). */
function pixels(png) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><image width="${W}" height="${H}" href="data:image/png;base64,${png.toString('base64')}"/></svg>`;
  return new Resvg(svg, { font: { loadSystemFonts: false } }).render().pixels;
}

/** Nombre de pixels clairs (lettres) dans une zone : le ciel et la ville sont sombres. */
function ink(px, [x0, y0, x1, y1]) {
  let count = 0;
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) if (px[(y * W + x) * 4 + 1] > 0x90) count++;
  }
  return count;
}

test('titre, surtitre, signature et adresse sont dessinés, sans police système', async () => {
  const { res, png } = await get({ title: 'Agence IA pour PME', kicker: 'Agence IA pour PME' });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('content-type'), 'image/png');
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [W, H], 'dimensions du PNG');
  const px = pixels(png);
  assert.ok(ink(px, ZONES.titre) > 8000, `titre : ${ink(px, ZONES.titre)} pixels d'encre`);
  assert.ok(ink(px, ZONES.surtitre) > 1000, `surtitre : ${ink(px, ZONES.surtitre)}`);
  assert.ok(ink(px, ZONES.signature) > 800, `signature : ${ink(px, ZONES.signature)}`);
  assert.ok(ink(px, ZONES.adresse) > 500, `adresse : ${ink(px, ZONES.adresse)}`);
});

test('le titre demandé change l\'image, accents compris ; sans titre lisible, repli sur la marque', async () => {
  const [court, long, sans, vide, emoji, waimia] = await Promise.all([
    get({ title: 'Contact' }),
    get({ title: LONG }),
    get(),
    get({ title: '   ' }),
    get({ title: '🚀🚀' }),
    get({ title: 'Waimia' }),
  ]);
  assert.ok(ink(pixels(long.png), ZONES.titre) > 2 * ink(pixels(court.png), ZONES.titre), 'plus de lettres, plus d\'encre');
  for (const [nom, cas] of Object.entries({ sans, vide, emoji })) {
    assert.equal(cas.res.status, 200, nom);
    assert.ok(cas.png.equals(waimia.png), `${nom} : repli sur « Waimia »`);
  }
  const [nu, accents] = await Promise.all([get({ title: 'cout hote oeuvre' }), get({ title: 'coût hôte œuvre' })]);
  assert.ok(!nu.png.equals(accents.png), 'accents et ligature dessinés');
});

test('un titre long, sans espace ou démesuré reste dans le cadre', async () => {
  for (const title of [LONG, 'x'.repeat(90), 'Automatisation '.repeat(400), 'É'.repeat(5000), 'WWWW '.repeat(30)]) {
    const { res, png } = await get({ title, kicker: 'k'.repeat(3000) });
    assert.equal(res.status, 200);
    const px = pixels(png);
    assert.ok(ink(px, ZONES.titre) > 5000, `titre présent (${title.slice(0, 12)}…)`);
    assert.equal(ink(px, [0, 0, 74, H]), 0, `marge gauche vide (${title.slice(0, 12)}…)`);
    assert.equal(ink(px, [1126, 0, W, H]), 0, `marge droite vide (${title.slice(0, 12)}…)`);
    assert.equal(ink(px, [80, 122, 1120, 136]), 0, `titre et surtitre séparés (${title.slice(0, 12)}…)`);
    assert.equal(ink(px, [80, 446, 1120, 470]), 0, `titre et ville séparés (${title.slice(0, 12)}…)`);
  }
});

test('la ligne ne se coupe jamais avant « : », « ? » ou « % »', () => {
  // Un <g> par ligne : l'espace insécable colle le signe au mot qui le précède.
  const groupes = (title) => ogImageSvg({ title, kicker: 'x' }).split('<g ').length;
  assert.equal(groupes('IA\u00a0:'), groupes('IA'), 'mot et deux-points sur une même ligne');
  assert.ok(groupes(LONG) > groupes('IA'), 'un titre long passe à la ligne');
});

test('rien de l\'adresse n\'entre dans le SVG', () => {
  const attaque = '"/><script>alert(1)</script><image href="https://exemple.test/x.png"/><text>&lt;';
  const svg = ogImageSvg({ title: attaque, kicker: attaque });
  assert.deepEqual([...new Set(svg.match(/<\/?[a-z]+/g))].sort(), ['</g', '</svg', '<g', '<path', '<rect', '<svg'].sort());
  assert.doesNotMatch(svg, /script|alert|href|exemple|text|&/);
});

test('cache : gardée au CDN, jamais « immutable » ; route hors ISR et ouverte aux robots', async () => {
  const { res } = await get({ title: 'Agence IA' });
  const cache = res.headers.get('cache-control');
  assert.match(cache, /public/);
  assert.match(cache, /s-maxage=\d+/);
  assert.doesNotMatch(cache, /immutable/);
  const config = readFileSync(join(ROOT, 'astro.config.mjs'), 'utf8');
  const exclude = /isr:\s*\{[\s\S]*?exclude:\s*\[([^\]]*)\]/.exec(config)?.[1] ?? '';
  assert.match(exclude, /'\/api\/og\.png'/, 'astro.config.mjs : isr.exclude (l\'ISR retire titre et surtitre)');
  assert.match(config, /ROBOTS_ALLOW = \[[^\]]*'\/api\/og\.png'/);
});

test('aucun cookie sur l\'image : ni la route ni un middleware n\'en pose', async () => {
  // Le CDN de Vercel ne garde pas une réponse qui porte un `set-cookie`. Astro ajoute cet en-tête
  // après la réponse : le contexte réel est donc lu, en plus des en-têtes.
  const contexte = createContext({ request: new Request('https://waimia.com/api/og.png?title=Agence%20IA') });
  const middleware = ['middleware.ts', 'middleware.js', 'middleware.mjs', 'middleware/index.ts', 'middleware/index.js']
    .map((fichier) => join(ROOT, 'src', fichier))
    .find(existsSync);
  const route = async () => GET(contexte);
  const res = middleware ? await (await import(pathToFileURL(middleware).href)).onRequest(contexte, route) : await route();
  assert.equal(res.status, 200);
  assert.deepEqual([...res.headers.getSetCookie(), ...contexte.cookies.headers()], []);
});
