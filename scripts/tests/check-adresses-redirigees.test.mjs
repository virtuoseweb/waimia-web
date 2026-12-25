/**
 * check-adresses-redirigees.mjs sur un petit site factice : chaque endroit où une adresse retirée peut rester est essayé une fois,
 * et chaque endroit où elle a le droit d'être aussi. Puis le vrai dépôt.
 * Lancer : node --test scripts/tests/check-adresses-redirigees.test.mjs
 */
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const DEPOT = resolve(import.meta.dirname, '../..');
const joue = (racine) => { const { status, stdout, stderr } = spawnSync(process.execPath, [join(DEPOT, 'scripts/check-adresses-redirigees.mjs'), '--racine', racine], { encoding: 'utf8' }); return { status, dit: stdout + stderr }; };
const racines = []; after(() => racines.forEach((r) => rmSync(r, { recursive: true, force: true })));
const SAIN = {
  'src/data/depublished.ts': "export const DEPUBLISHED_SERVICES: Readonly<Record<string, string>> = { vieux: 'neuf' };\nexport const REDIRECTED_PATHS: Readonly<Record<string, string>> = { '/blog/parti': '/blog/reste', '/cas-clients/clos': '/cas-clients/vivant', '/equipe': '/equipe/simon' };\n",
  'astro.config.mjs': "export default { redirects: { '/services/vieux': '/services/neuf', '/ressources/blog/[...slug]': '/blog/[...slug]', '/fiche.pdf': { status: 301, destination: '/ressources' } } };\n",
  'src/content/blog/parti.json': '{ "slug": "parti", "html_fr": "<a href=\\"/services/vieux\\">une page retirée peut dire ce qu\'elle veut</a>" }',
  'src/content/blog/reste.json': '{ "slug": "reste", "relatedPosts": ["autre"], "html_fr": "<a href=\\"/services/neuf\\">neuf</a> <a href=\\"/blog/parti-pris\\">une autre page</a>" }',
  'src/content/authors/simon.json': '{ "slug": "simon" }',
  'src/lib/menu.ts': "// /services/vieux a été fondu dans neuf\nconst S = '/services/';\nexport const MENU = [S + 'neuf', '/blog/reste'];\nexport const auteur = (id: string) => `/equipe/${id}`;\n",
  'docs/seo/keywords.json': '{ "keywords": [{ "query": "neuf", "target": "/services/neuf" }] }',
};
const site = (plus = {}) => { const racine = mkdtempSync(join(tmpdir(), 'adresses-')); racines.push(racine); for (const [f, t] of Object.entries({ ...SAIN, ...plus })) { mkdirSync(dirname(join(racine, f)), { recursive: true }); writeFileSync(join(racine, f), t); } return racine; };

test('un site propre passe : page retirée, commentaire, adresse qui commence pareil et préfixe d’un hub ne comptent pas', () => {
  const { status, dit } = joue(site()); assert.equal(status, 0, dit); assert.match(dit, /aucune des \d+ adresses/);
});

const FAUTES = {
  'un lien dans la prose': ['src/content/blog/reste.json', '{ "slug": "reste", "html_fr": "<a href=\\"/services/vieux#prix\\">x</a>" }', '/services/vieux'],
  'une adresse entière': ['src/content/blog/reste.json', '{ "slug": "reste", "canonical": "https://waimia.com/blog/parti" }', '/blog/parti'],
  'un article lié par son slug': ['src/content/blog/reste.json', '{ "slug": "reste", "relatedPosts": ["autre", "parti"] }', '/blog/parti'],
  'un cas cité par sa fiche': ['src/content/services/neuf.json', '{ "slug": "neuf", "sections": [{ "cases": [{ "ref": "cases/clos" }] }] }', '/cas-clients/clos'],
  'un hub retiré, lié depuis un contenu': ['src/content/blog/reste.json', '{ "slug": "reste", "html_fr": "<a href=\\"/equipe\\">x</a>" }', '/equipe'],
  'une adresse composée': ['src/lib/menu.ts', "const S = '/services/';\nexport const MENU = [S + 'vieux'];\n", '/services/vieux'],
  'un gabarit de chaîne': ['src/lib/menu.ts', "const O = 'https://waimia.com';\nexport const url = `${O}/blog/parti`;\n", '/blog/parti'],
  'un composant': ['src/components/Pied.astro', '---\n// /blog/parti est retiré\n---\n<a href="/services/vieux">Vieux</a>\n', '/services/vieux'],
  'le texte d’une page dessinée': ['packages/papier/textes/accueil.mjs', "export default { p: 'Lisez [ce billet](/blog/parti).' };\n", '/blog/parti'],
  'un document envoyé': ['private/lead-magnets-src/guide/texte.mjs', "export default { lien: ['Vieux', '/services/vieux'] };\n", '/services/vieux'],
  'une requête de la routine': ['docs/seo/keywords.json', '{ "keywords": [{ "query": "vieux", "target": "/services/vieux" }] }', '/services/vieux'],
  'un fichier retiré': ['public/plan.txt', 'https://waimia.com/fiche.pdf\n', '/fiche.pdf'],
};
for (const [quoi, [fichier, contenu, adresse]] of Object.entries(FAUTES)) test(`${quoi} se voit`, () => {
  const { status, dit } = joue(site({ [fichier]: contenu }));
  assert.equal(status, 1, dit); assert.match(dit, /^✗ 1 adresse/, dit); assert.ok(dit.includes(`${fichier}:`) && dit.includes(`${adresse} → `), dit);
});

test('sans redirection lisible, le contrôle s’arrête au lieu de dire que tout va bien', () => {
  assert.equal(joue(site({ 'src/data/depublished.ts': 'export {};\n', 'astro.config.mjs': 'export default {};\n' })).status, 2);
});

test('le site : aucune adresse redirigée n’est citée', () => { const { status, dit } = joue(DEPOT); assert.equal(status, 0, dit); });
