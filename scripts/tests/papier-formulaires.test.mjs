/**
 * Formulaires des pages du nouveau design (packages/papier), SANS build ni navigateur, SANS e-mail ni abonné réel :
 * de vrais contenus du site sont montés, ouverts dans jsdom avec leurs scripts, remplis puis envoyés.
 * `fetch` y appelle les vraies routes /api/*, dont les appels à Resend et à MailerLite sont faux.
 * Lancer : node --test scripts/tests/papier-formulaires.test.mjs
 */
import './_src-hooks.mjs';
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync, realpathSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const src = (p) => pathToFileURL(join(ROOT, 'src', p)).href;
const depuis = (paquet) => createRequire(realpathSync(join(ROOT, 'node_modules', paquet, 'package.json')));
const { JSDOM, VirtualConsole } = depuis('@4hse/astro-llms-txt')('jsdom');

process.env.MAILERLITE_API_KEY = 'ml_test_factice'; // lue au chargement de src/lib/mailerlite.ts
process.env.RESEND_API_KEY = 're_test_factice';
delete process.env.RESEND_API_URL;
delete process.env.RELANCE_SECRET;

let appels = [];
let panne = false;
let statut = 'active'; // ce que MailerLite dit d'une adresse acceptée
globalThis.fetch = async (url, init = {}) => {
  const { host, pathname } = new URL(url);
  assert.ok(['api.resend.com', 'connect.mailerlite.com'].includes(host), `appel réseau non prévu : ${url}`);
  appels.push({ host, chemin: pathname, corps: init.body && JSON.parse(init.body) });
  if (panne) return new Response('boom', { status: 500 });
  return Response.json(host === 'api.resend.com' ? { id: 'fake-id' } : { data: { id: 'abonne-1', status: statut } });
};
beforeEach(() => { appels = []; panne = false; statut = 'active'; });
const chez = (adresse) => appels.filter((a) => a.chemin === '/emails' && a.corps.to[0] === adresse).map((a) => a.corps);

const { papier } = await import('../../packages/papier/hors-build.mjs');
const { branche } = await import('../../packages/papier/formulaires.mjs');
const { LEAD_MAGNETS } = await import(src('data/conversion.ts'));
const routes = Object.fromEntries(await Promise.all(['contact', 'lead-magnet', 'newsletter'].map(async (n) => [`/api/${n}`, (await import(src(`pages/api/${n}.ts`))).ALL])));

// Le script du site, tel que Papier.astro le charge
const [{ text: SCRIPT }] = depuis('astro')('esbuild').buildSync({ entryPoints: [join(ROOT, 'src/scripts/papier-formulaires.ts')], bundle: true, format: 'iife', write: false }).outputFiles;

const VISITEUR = 'visiteur@exemple.fr';
let ip = 0;
const attend = async (vrai, quoi) => { for (let i = 0; i < 200; i++) { if (vrai()) return; await new Promise((r) => setTimeout(r, 10)); } assert.fail(`rien ne vient : ${quoi}`); };

/** Ouvre une vraie page. `scripts` à faux : ce que voit un navigateur sans JavaScript. */
async function ouvre(collection, slug, scripts = true) {
  const { page } = await papier.page(collection, slug), envois = [], erreurs = [], console = new VirtualConsole();
  console.on('jsdomError', (e) => { if (!/Not implemented|Could not parse CSS/.test(e.message)) erreurs.push(e.detail?.message || e.message); });
  const { window } = new JSDOM(`<!doctype html><html lang="fr-FR"><body>${page.corps}${scripts ? `<script>(()=>{${page.script}\n})()</script><script>${SCRIPT}</script>` : ''}</body></html>`, {
    url: `https://waimia.com/${collection}/${slug}`, pretendToBeVisual: true, virtualConsole: console, ...(scripts && { runScripts: 'dangerously' }),
    beforeParse(w) {
      // Ce que jsdom n'a pas et que les scènes appellent : elles restent immobiles, les formulaires marchent
      w.matchMedia = (media) => ({ media, matches: /reduce/.test(media), addEventListener() {}, removeEventListener() {} });
      w.IntersectionObserver = w.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
      w.CSS = { supports: () => false, escape: (x) => x };
      w.scrollTo = () => {};
      Object.defineProperty(w.document, 'fonts', { value: { ready: Promise.resolve(), addEventListener() {} } });
      w.fetch = (adresse, init) => { envois.push([adresse, JSON.parse(init.body)]); return appelle(adresse, init.body, 'application/json'); };
    },
  });
  for (const champ of window.document.querySelectorAll('[name="_t"]')) if (scripts) champ.value = String(Date.now() - 60_000); // page ouverte depuis une minute
  return { window, document: window.document, envois, erreurs, texte: page.corps };
}
const appelle = (adresse, body, type, entetes = {}) => {
  assert.ok(routes[adresse], `aucune route ${adresse}`);
  return routes[adresse]({ request: new Request(`https://waimia.com${adresse}`, { method: 'POST', body, headers: { 'content-type': type, 'x-forwarded-for': `10.3.${ip >> 8}.${++ip & 255}`, ...entetes } }) });
};
const remplis = (form, valeurs) => { for (const [nom, v] of Object.entries(valeurs)) { const c = form.elements.namedItem(nom); c.value = v; c.dispatchEvent(new form.ownerDocument.defaultView.Event('input', { bubbles: true })); } };
const envoie = (form) => form.dispatchEvent(new form.ownerDocument.defaultView.Event('submit', { bubbles: true, cancelable: true }));

/** Un contenu par modèle de page où l'on demande une ressource par e-mail ; la ressource vient du contenu, jamais d'ici. */
const PAGES = [['guides', 'claude-skills'], ['comparatifs', 'claude-vs-chatgpt-pme'], ['blog', 'claude-max-pme'], ['blog', 'claude-opus-5-6-sonnet-5-6'], ['outils', 'guide-achat-claude-pme'], ['services', 'integration-claude'], ['services', 'consultant-ia-claude']];

for (const [collection, slug] of PAGES) test(`${collection}/${slug} : la ressource demandée part en pièce jointe, et la page le dit`, async () => {
  const { document, envois, erreurs } = await ouvre(collection, slug), form = document.querySelector('form[data-envoi="ressource"]'), dit = form.querySelector('.fo-dit');
  assert.deepEqual(erreurs, []);
  remplis(form, { email: 'visiteur@' });
  envoie(form);
  assert.match(dit.textContent, /n’est pas valide/);
  assert.equal(envois.length, 0, 'une adresse fausse ne part pas');
  remplis(form, { email: VISITEUR, company: 'Atelier Test' });
  assert.equal(dit.textContent, '', 'l’erreur s’efface à la saisie');
  envoie(form);
  await attend(() => form.dataset.etat === 'envoyee', 'la confirmation');
  const [[adresse, corps]] = envois, ressource = LEAD_MAGNETS[corps.slug];
  assert.deepEqual([adresse, corps.email, corps.company, corps.website, corps.lang], ['/api/lead-magnet', VISITEUR, 'Atelier Test', '', 'fr']);
  assert.deepEqual(chez(VISITEUR).flatMap((e) => (e.attachments || []).map((a) => a.filename)), ressource.attachments.map((a) => a.filename));
  assert.ok(dit.textContent.includes(VISITEUR));
  assert.equal(appels.some((a) => a.host === 'connect.mailerlite.com'), false, 'sans la case, personne n’est inscrit');
});

test('ressource : la case cochée inscrit à la lettre ; un échec se lit et l’adresse reste', async () => {
  const { document } = await ouvre('guides', 'claude-skills'), form = document.querySelector('form[data-envoi="ressource"]'), dit = form.querySelector('.fo-dit');
  remplis(form, { email: VISITEUR });
  panne = true;
  envoie(form);
  await attend(() => form.dataset.etat === 'erreur', 'l’erreur');
  assert.ok(dit.textContent.length > 20 && form.elements.namedItem('email').value === VISITEUR, dit.textContent);
  panne = false;
  form.elements.namedItem('newsletter').checked = true;
  envoie(form);
  await attend(() => form.dataset.etat === 'envoyee', 'la confirmation');
  assert.equal(appels.filter((a) => a.host === 'connect.mailerlite.com').length, 1);
});

test('lettre du pied : inscrite, ou échec dit à l’écran ; jamais un envoi joué', async () => {
  const { document, envois, erreurs } = await ouvre('secteurs', 'batiment'), form = document.querySelector('form.pied-lettre');
  assert.deepEqual(erreurs, []);
  remplis(form, { email: 'visiteur' });
  envoie(form);
  assert.equal(form.dataset.etat, 'invalide');
  remplis(form, { email: VISITEUR });
  panne = true;
  envoie(form);
  await attend(() => form.dataset.etat === 'echec', 'l’échec');
  panne = false;
  envoie(form);
  await attend(() => form.dataset.etat === 'envoyee', 'la confirmation');
  assert.deepEqual(envois.map(([a, c]) => [a, c.email]), [['/api/newsletter', VISITEUR], ['/api/newsletter', VISITEUR]]);
  assert.equal(appels.filter((a) => a.host === 'connect.mailerlite.com').at(-1).corps.email, VISITEUR);
});

test('lettre du pied : une adresse à confirmer se lit dans les mots du serveur', async () => {
  const { document } = await ouvre('secteurs', 'batiment'), form = document.querySelector('form.pied-lettre');
  statut = 'unconfirmed';
  remplis(form, { email: VISITEUR });
  envoie(form);
  await attend(() => /confirm/.test(document.querySelector('#pied-etat').textContent), 'la phrase du serveur');
});

test('page de campagne : la demande et le point de départ choisi arrivent à l’équipe', async () => {
  const { document, envois, erreurs } = await ouvre('lp', 'implementation-ia'), form = document.querySelector('form.lt-fo'), choix = document.querySelector('input[name="tache"]');
  assert.deepEqual(erreurs, []);
  choix.checked = true;
  remplis(form, { email: VISITEUR });
  envoie(form);
  await attend(() => chez(VISITEUR).length, 'l’accusé de réception');
  assert.deepEqual([envois[0][0], envois[0][1].tache, envois[0][1].intent], ['/api/contact', choix.value, 'audit']);
  const alerte = appels.find((a) => a.chemin === '/emails' && a.corps.to[0] !== VISITEUR).corps;
  assert.match(alerte.subject, /^\[Lead\] contact/);
  assert.ok(alerte.html.includes('Point de départ choisi'));
});

test('demande tenue pour suspecte : l’équipe la reçoit, et la page ne promet ni document ni redirection', async () => {
  for (const [collection, slug, choix, dit] of [['guides', 'claude-skills', 'form[data-envoi="ressource"]', '.fo-dit'], ['lp', 'implementation-ia', 'form.lt-fo', '.lt-envoyee']]) {
    appels = [];
    const { document } = await ouvre(collection, slug), form = document.querySelector(choix);
    remplis(form, { email: VISITEUR, website: 'rempli par le navigateur' });
    envoie(form);
    await attend(() => /bien arrivée/.test(document.querySelector(dit).textContent), `${slug} : la phrase`);
    assert.doesNotMatch(document.querySelector(dit).textContent, /pièce jointe|Redirection/);
    assert.deepEqual([chez(VISITEUR).length, appels.filter((a) => /^\[Suspect\]/.test(a.corps?.subject)).length], [0, 1], slug);
  }
});

test('sans JavaScript : chaque formulaire porte tout ce que sa route attend, et la réponse est une page', async () => {
  for (const [collection, slug] of [...PAGES, ['lp', 'implementation-ia'], ['secteurs', 'batiment']]) {
    const { window, document } = await ouvre(collection, slug, false);
    for (const form of document.forms) {
      const nom = `${collection}/${slug}, ${form.className}`;
      assert.equal(form.method, 'post', nom);
      remplis(form, { email: VISITEUR, _t: String(Date.now() - 60_000) }); // `_t` est vide sans script : la route le dit, et l'équipe est prévenue (lettre.test.mjs)
      const reponse = await appelle(new URL(form.action).pathname, new URLSearchParams([...new window.FormData(form)]), 'application/x-www-form-urlencoded', { accept: 'text/html', referer: window.location.href });
      assert.equal(reponse.status, 303, nom);
      const page = new URL(reponse.headers.get('location'), 'https://waimia.com').pathname;
      assert.ok(existsSync(join(ROOT, 'src/pages', `${page}.astro`)), `${nom} : ${page}`);
    }
  }
});

test('un formulaire sans destination, une ressource inconnue ou un envoi encore joué arrêtent la page', () => {
  const options = { ressources: { guide: {} }, slugDe: () => 'guide', relance: true };
  const page = (corps, script = '') => () => branche({ corps, script }, options);
  assert.throws(page('<form class="nouveau"><input name="email"></form>'), /sans destination/);
  assert.throws(() => branche({ corps: '<form class="formulaire" id="f-x"></form>', script: '' }, { ...options, slugDe: () => 'autre' }), /ressource inconnue/);
  assert.throws(page('', "setTimeout(()=>dit(navigator.onLine?'envoyee':'echec'),900)"), /encore joué/);
  assert.match(page('<form role="search"></form>')().corps, /data-form-local/);
});

test('relance à trois jours : annoncée et refusable seulement si le site l’envoie', async () => {
  const { formulaire } = await import('../../packages/papier/kit-v15/blocs.mjs');
  const corps = (relance) => branche({ corps: formulaire({ id: 'f-x', bouton: 'Recevoir' }), script: '' }, { ressources: { guide: {} }, slugDe: () => 'guide', relance }).corps;
  assert.ok(corps(true).includes('name="no_followup"') && corps(true).includes('trois jours plus tard'));
  assert.ok(!corps(false).includes('no_followup') && !corps(false).includes('trois jours') && corps(false).includes('Un seul e-mail'));
});
