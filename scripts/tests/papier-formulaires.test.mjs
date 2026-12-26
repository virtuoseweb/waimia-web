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
import { existsSync, readFileSync, realpathSync } from 'node:fs';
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

const { papier, contenus } = await import('../../packages/papier/hors-build.mjs');
const { branche } = await import('../../packages/papier/formulaires.mjs');
const { LEAD_MAGNETS } = await import(src('data/conversion.ts'));
const routes = Object.fromEntries(await Promise.all(['contact', 'lead-magnet', 'newsletter'].map(async (n) => [`/api/${n}`, (await import(src(`pages/api/${n}.ts`))).ALL])));

// Le script du site, tel que Papier.astro le charge
const [{ text: SCRIPT }] = depuis('astro')('esbuild').buildSync({ entryPoints: [join(ROOT, 'src/scripts/papier-formulaires.ts')], bundle: true, format: 'iife', write: false }).outputFiles;

// Le script de provenance, que la mise en page pose avant celui de la page
const [, PROVENANCE] = /<script is:inline>([\s\S]*)<\/script>/.exec(readFileSync(join(ROOT, 'src/components/seo/Provenance.astro'), 'utf8'));

const VISITEUR = 'visiteur@exemple.fr';
let ip = 0;
const attend = async (vrai, quoi) => { for (let i = 0; i < 200; i++) { if (vrai()) return; await new Promise((r) => setTimeout(r, 10)); } assert.fail(`rien ne vient : ${quoi}`); };

/** Ouvre une vraie page ; sans collection, une page unique. `scripts` à faux : ce que voit un navigateur sans JavaScript. */
async function ouvre(collection, slug, scripts = true, requete = '') {
  const { page } = await (collection ? papier.page(collection, slug) : papier.unique(slug)), envois = [], erreurs = [], departs = [], console = new VirtualConsole();
  console.on('jsdomError', (e) => { if (/navigation/.test(e.message)) departs.push(e.message); else if (!/Not implemented|Could not parse CSS/.test(e.message)) erreurs.push(e.detail?.message || e.message); });
  const { window } = new JSDOM(`<!doctype html><html lang="fr-FR"><body>${page.corps}${scripts ? `<script>${PROVENANCE}</script><script>(()=>{${page.script}\n})()</script><script>${SCRIPT}</script>` : ''}</body></html>`, {
    url: `https://waimia.com/${collection ? `${collection}/` : ''}${slug}${requete}`, pretendToBeVisual: true, virtualConsole: console, ...(scripts && { runScripts: 'dangerously' }),
    beforeParse(w) {
      // Ce que jsdom n'a pas et que les scènes appellent : elles restent immobiles, les formulaires marchent
      w.matchMedia = (media) => ({ media, matches: /reduce/.test(media), addEventListener() {}, removeEventListener() {} });
      w.IntersectionObserver = w.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
      w.CSS = { supports: () => false, escape: (x) => x };
      w.scrollTo = w.Element.prototype.scrollIntoView = () => {};
      Object.defineProperty(w.document, 'fonts', { value: { ready: Promise.resolve(), addEventListener() {} } });
      w.fetch = (adresse, init) => { envois.push([adresse, JSON.parse(init.body)]); return appelle(adresse, init.body, 'application/json'); };
    },
  });
  for (const champ of window.document.querySelectorAll('[name="_t"]')) if (champ.value) champ.value = String(champ.value - 60_000); // page ouverte depuis une minute, si elle a noté l'heure
  return { window, document: window.document, envois, erreurs, departs };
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
  const { document, envois, erreurs } = await ouvre(collection, slug, true, '?utm_source=linkedin'), form = document.querySelector('form[data-envoi="ressource"]'), dit = form.querySelector('.fo-dit');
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
  assert.deepEqual([corps.source.utm_source, corps.source.landing, corps.source.entry], ['linkedin', `/${collection}/${slug}`, 'direct'], 'la provenance suit la demande');
  assert.ok(form.querySelector('a[href="/politique-confidentialite"]') && form.textContent.includes('Responsable'), 'qui reçoit l’adresse, et pourquoi');
  assert.equal(appels.some((a) => a.host === 'connect.mailerlite.com'), false, 'sans la case, personne n’est inscrit');
});

/** Un outil n'a pas de fichier : son formulaire emporte ce que la page a calculé. Le serveur recompte les réponses brutes, joint son rapport, et la page le donne. */
const coche = (document, reponses) => reponses.forEach((v, q) => { const c = document.querySelector(`input[name="dg-q${q + 1}"][value="${v}"]`); c.checked = true; c.dispatchEvent(new document.defaultView.Event('change', { bubbles: true })); });
const tape = (document, valeurs) => { for (const [k, v] of Object.entries(valeurs)) { const c = document.querySelector(`[data-ci="${k}"]`); c.value = v; c.dispatchEvent(new document.defaultView.Event('input', { bubbles: true })); } };
const OUTILS = [
  { de: ['outils', 'calculateur-roi-ia'], faux: (d) => tape(d, { partAuto: '150' }), erreur: /entre 0 et 100/, juste: (d) => tape(d, { partAuto: '50', coutMensuel: '150' }), envoye: { tool: 'calculateur-roi-ia', inputs: { heuresTaches: 20, semaines: 46, tauxHoraire: 50, partAuto: 50, coutMensuel: 150 } }, titre: /460/ },
  { de: ['', 'diagnostic'], faux: (d) => coche(d, [0, 1]), erreur: /Il manque des réponses/, juste: (d) => coche(d, [0, 1, 1, 0, 1, 0, 0, 1, 0, 0]), envoye: { tool: 'diagnostic-maturite-ia', answers: { q1: 0, q2: 1, q3: 1, q4: 0, q5: 1, q6: 0, q7: 0, q8: 1, q9: 0, q10: 0 } }, titre: /Niveau 1 \(Exploration\) · 4\/30/ },
];
for (const { de, faux, erreur, juste, envoye, titre } of OUTILS) test(`${de[1]} : le résultat part, le serveur le recompte, le rapport arrive par e-mail et se télécharge`, async () => {
  const { document, envois, erreurs } = await ouvre(...de), form = document.querySelector('form[data-envoi="ressource"]'), dit = form.querySelector('.fo-dit');
  assert.deepEqual(erreurs, []);
  remplis(form, { email: VISITEUR });
  faux(document);
  envoie(form);
  assert.match(dit.textContent, erreur);
  assert.equal(envois.length, 0, 'un résultat incomplet ou hors bornes ne part pas');
  juste(document);
  envoie(form);
  await attend(() => form.dataset.etat === 'envoyee', 'la confirmation');
  const [[adresse, corps]] = envois, [courrier] = chez(VISITEUR);
  assert.equal(adresse, '/api/lead-magnet');
  assert.deepEqual(corps.result, envoye);
  assert.match(corps.headline.replace(/\s/g, ' '), titre);
  assert.equal(courrier.attachments.length, 1);
  assert.match(courrier.attachments[0].filename, /\.pdf$/);
  assert.match(Buffer.from(courrier.attachments[0].content, 'base64').subarray(0, 5).toString(), /%PDF-/, 'un vrai rapport');
  assert.ok(/rapport est envoyé/.test(dit.textContent) && dit.textContent.includes(VISITEUR), dit.textContent);
  assert.ok(document.querySelector('[data-rapport]'), 'le rapport se télécharge sans attendre l’e-mail');
});

test('grille des tâches : le classement part dans l’e-mail, sans pièce jointe', async () => {
  const { document, envois, erreurs } = await ouvre('outils', 'grille-taches-a-automatiser'), form = document.querySelector('form[data-envoi="ressource"]');
  assert.deepEqual(erreurs, []);
  document.querySelector('[data-gr-vider]').click();
  const ligne = document.querySelector('[data-gr-l]'), pose = (k, v) => { const c = ligne.querySelector(`[data-f="${k}"]`); c.value = v; c.dispatchEvent(new document.defaultView.Event('input', { bubbles: true })); };
  for (const [k, v] of [['task', 'Saisie des factures'], ['n', '12'], ['per', 'day'], ['min', '5'], ['rules', '1'], ['data', '0.3']]) pose(k, v);
  remplis(form, { email: VISITEUR });
  envoie(form);
  await attend(() => form.dataset.etat === 'envoyee', 'la confirmation');
  const [[, corps]] = envois, [courrier] = chez(VISITEUR);
  assert.deepEqual([corps.slug, corps.headline, corps.result], ['grille-taches-a-automatiser', '1 tâche · 21 h par mois', undefined]);
  assert.deepEqual(corps.summary, [{ label: 'Total recensé', value: '21 h par mois' }, { label: '1. Saisie des factures', value: '12 fois par jour, 5 min · 21 h par mois · priorité 6,3' }]);
  assert.ok(courrier.html.includes('Saisie des factures') && courrier.html.includes('priorité 6,3') && !courrier.attachments?.length);
  assert.doesNotMatch(form.querySelector('.fo-dit').textContent, /pièce jointe/);
});

test('charte et checklist : le PDF part, et l’e-mail rappelle ce que la page a retenu', async () => {
  for (const [slug, remplit, rappel] of [
    ['charte-ia-entreprise', (d) => { const c = d.querySelector('[data-gb="entreprise"]'); c.value = 'Atelier Durand'; c.dispatchEvent(new d.defaultView.Event('input', { bubbles: true })); }, 'Atelier Durand'],
    ['checklist-90-jours-claude', (d) => d.querySelectorAll('[data-ck]').forEach((c, i) => { if (i < 7) c.click(); }), '7 sur 49'],
  ]) {
    appels = [];
    const { document, erreurs } = await ouvre('outils', slug), form = document.querySelector('form[data-envoi="ressource"]');
    assert.deepEqual(erreurs, []);
    remplit(document);
    remplis(form, { email: VISITEUR });
    envoie(form);
    await attend(() => form.dataset.etat === 'envoyee', 'la confirmation');
    const [courrier] = chez(VISITEUR);
    assert.deepEqual(courrier.attachments.map((a) => a.filename), LEAD_MAGNETS[slug].attachments.map((a) => a.filename));
    assert.ok(courrier.html.includes(rappel), `${slug} : ${rappel}`);
  }
});

test('ressource : la case cochée inscrit à la lettre ; un échec se lit et l’adresse reste', async () => {
  const { document } = await ouvre('guides', 'claude-skills'), form = document.querySelector('form[data-envoi="ressource"]'), dit = form.querySelector('.fo-dit');
  remplis(form, { email: VISITEUR });
  panne = true;
  envoie(form);
  await attend(() => form.dataset.etat === 'echec', 'l’échec');
  assert.ok(dit.textContent.includes('contact@virtuoseweb.fr') && form.elements.namedItem('email').value === VISITEUR, dit.textContent);
  assert.equal(form.elements.namedItem('email').getAttribute('aria-invalid'), null, 'l’adresse n’y est pour rien');
  panne = false;
  form.elements.namedItem('newsletter').checked = true;
  envoie(form);
  await attend(() => form.dataset.etat === 'envoyee', 'la confirmation');
  assert.equal(appels.filter((a) => a.host === 'connect.mailerlite.com').length, 1);
});

test('lettre du pied : inscrite, ou échec dit à l’écran ; jamais un envoi joué', async () => {
  const { document, envois, erreurs, departs } = await ouvre('secteurs', 'batiment'), form = document.querySelector('form.pied-lettre');
  assert.deepEqual(erreurs, []);
  remplis(form, { email: 'visiteur' });
  envoie(form);
  assert.equal(form.dataset.etat, 'invalide');
  remplis(form, { email: VISITEUR });
  panne = true;
  envoie(form);
  await attend(() => form.dataset.etat === 'echec', 'l’échec');
  assert.ok(document.querySelector('#pied-etat').textContent.includes('contact@virtuoseweb.fr'));
  panne = false;
  envoie(form);
  await attend(() => form.dataset.etat === 'envoyee', 'la confirmation');
  await attend(() => departs.length, 'la page de remerciement');
  assert.deepEqual(envois.map(([a, c]) => [a, c.email]), [['/api/newsletter', VISITEUR], ['/api/newsletter', VISITEUR]]);
  assert.equal(appels.filter((a) => a.host === 'connect.mailerlite.com').at(-1).corps.email, VISITEUR);
});

/** Les listes qui proposent la lettre sous leurs lignes. */
const LETTRES = ['index-blog', 'index-actualites'];

for (const nom of LETTRES) test(`${nom} : la lettre sous la liste inscrit, ou dit son échec`, async () => {
  // jsdom lit mal `:has()` : le tri de la liste s'y arrête. La lettre, montée avant lui, n'en dépend pas.
  const { document, envois, departs } = await ouvre(null, nom), form = document.querySelector('#f-lettre'), dit = form.querySelector('.fo-dit');
  for (const [email, phrase] of [['', /Il manque votre adresse/], ['visiteur@exemple', /n’est pas valide/]]) {
    remplis(form, { email });
    envoie(form);
    assert.match(dit.textContent, phrase);
  }
  assert.equal(envois.length, 0, 'une adresse fausse ne part pas');
  remplis(form, { email: VISITEUR });
  assert.equal(dit.textContent, '', 'l’erreur s’efface à la saisie');
  panne = true;
  envoie(form);
  await attend(() => form.dataset.etat === 'echec', 'l’échec');
  assert.ok(dit.textContent.includes('contact@virtuoseweb.fr') && form.elements.namedItem('email').value === VISITEUR, dit.textContent);
  panne = false;
  envoie(form);
  await attend(() => form.dataset.etat === 'envoyee', 'la confirmation');
  await attend(() => departs.length, 'la page de remerciement');
  assert.deepEqual(envois.map(([a, c]) => [a, c.email, c.website, c.lang]), Array(2).fill(['/api/newsletter', VISITEUR, '', 'fr']));
  assert.equal(appels.filter((a) => a.host === 'connect.mailerlite.com').at(-1).corps.email, VISITEUR);
});

test('lettre du pied : une adresse à confirmer se lit dans les mots du serveur', async () => {
  const { document } = await ouvre('secteurs', 'batiment'), form = document.querySelector('form.pied-lettre');
  statut = 'unconfirmed';
  remplis(form, { email: VISITEUR });
  envoie(form);
  await attend(() => /confirm/.test(document.querySelector('#pied-etat').textContent), 'la phrase du serveur');
});

test('contact : le message, l’offre et la provenance arrivent à l’équipe ; un échec se lit et rien ne s’efface', async () => {
  const { document, envois, departs } = await ouvre(null, 'contact', true, '?offer=formation-claude&intent=formation&utm_source=linkedin'), form = document.querySelector('form[name="contact"]'), etat = form.querySelector('.ct-etat2');
  remplis(form, { email: 'visiteur@exemple' });
  envoie(form);
  assert.deepEqual([envois.length, form.elements.namedItem('email').getAttribute('aria-invalid')], [0, 'true'], 'une adresse sans extension se corrige sur place');
  remplis(form, { email: VISITEUR, company: 'Atelier Test', brief: 'Former trois personnes à Claude.' });
  panne = true;
  envoie(form);
  await attend(() => etat.textContent.includes('contact@virtuoseweb.fr'), 'l’échec');
  assert.equal(form.elements.namedItem('brief').value, 'Former trois personnes à Claude.');
  panne = false;
  envoie(form);
  await attend(() => departs.length, 'la page de remerciement');
  const [adresse, corps] = envois.at(-1), alerte = appels.filter((a) => a.chemin === '/emails' && a.corps.to[0] !== VISITEUR).at(-1).corps;
  assert.deepEqual([adresse, corps.email, corps.offer, corps.intent, corps.website, corps.lang], ['/api/contact', VISITEUR, 'formation-claude', 'formation', '', 'fr']);
  assert.match(alerte.subject, /^\[Lead\] contact/);
  for (const mot of ['Former trois personnes à Claude.', 'Atelier Test', 'formation-claude', 'linkedin', VISITEUR]) assert.ok(alerte.html.includes(mot), `absent de l’alerte : ${mot}`);
  assert.ok(chez(VISITEUR).at(-1).html.includes('Former trois personnes à Claude.'), 'l’accusé reprend le message');
});

test('page de campagne : la demande et le point de départ choisi arrivent à l’équipe', async () => {
  const { document, envois, erreurs } = await ouvre('lp', 'implementation-ia'), form = document.querySelector('form.lt-fo'), choix = document.querySelector('input[name="tache"]');
  assert.deepEqual(erreurs, []);
  remplis(form, { email: 'jean@gmail' });
  envoie(form);
  assert.deepEqual([envois.length, form.elements.namedItem('email').getAttribute('aria-invalid')], [0, 'true'], 'une adresse sans extension se corrige sur place');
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

test('estimateur : trois réponses changent un prix, sans une heure affichée ; le MVP SaaS, à prix fixe, ne s’y choisit pas', async () => {
  const pages = contenus('services').filter(({ data }) => data.sections?.some((s) => s.type === 'project-estimator'));
  assert.ok(pages.length, 'aucune page ne porte l’estimateur');
  for (const { id } of pages) {
    const { window, document, erreurs } = await ouvre('services', id), z = document.querySelector('[data-estime]'), dit = () => z.querySelector('.es-r').textContent.replace(/\s/g, ' ');
    assert.equal(z.querySelectorAll('dd').length, 1, id);
    assert.match(dit(), /^Fourchette par défaut.*2 800 € à 5 900 € HT$/, id);
    const choix = [...z.querySelectorAll('label')]; assert.ok(!choix.some((l) => /MVP/.test(l.textContent)), id);
    const repond = (debuts) => { for (const debut of debuts) { const i = choix.find((l) => l.textContent.trim().startsWith(debut)).querySelector('input'); i.checked = true; i.dispatchEvent(new window.Event('change', { bubbles: true })); } };
    repond(['ERP ou', '3 ou plus', 'Plus de 50']); assert.match(dit(), /^Votre estimation.*13 200 € à 23 800 € HT$/, id);
    repond(['CRM (', 'Aucun', 'Jusqu']); assert.match(dit(), /^Votre estimation.*4 000 € à 9 900 € HT$/, id);
    assert.doesNotMatch(z.textContent + z.dataset.estime, /\d\s*h\b|Temps de projet/, id);
    assert.deepEqual(erreurs, [], id);
  }
});

test('sans JavaScript : chaque formulaire porte tout ce que sa route attend, et la réponse est une page', async () => {
  for (const [collection, slug] of [...PAGES, ['lp', 'implementation-ia'], ['secteurs', 'batiment'], ...LETTRES.map((nom) => [null, nom]), [null, 'contact']]) {
    const { window, document } = await ouvre(collection, slug, false);
    for (const form of document.forms) {
      if ('formLocal' in form.dataset) continue; // un filtre ou une recherche : rien ne part
      const nom = `${collection}/${slug}, ${form.className}`;
      assert.equal(form.method, 'post', nom);
      const chemin = new URL(form.action).pathname, poste = () => appelle(chemin, new URLSearchParams([...new window.FormData(form)]), 'application/x-www-form-urlencoded', { accept: 'text/html', referer: window.location.href });
      // sans script, l'heure d'arrivée manque : l'équipe reçoit la demande, marquée [Suspect] ; la lettre, elle, dit qu'elle n'a rien enregistré
      remplis(form, { email: VISITEUR });
      const seul = await poste();
      assert.deepEqual([seul.status, /<html/.test(await seul.text())], [chemin === '/api/newsletter' ? 400 : 200, true], nom);
      remplis(form, { _t: String(Date.now() - 60_000) });
      const reponse = await poste();
      assert.equal(reponse.status, 303, nom);
      const page = new URL(reponse.headers.get('location'), 'https://waimia.com').pathname;
      assert.ok(existsSync(join(ROOT, 'src/pages', `${page}.astro`)), `${nom} : ${page}`);
    }
  }
});

test('un formulaire sans destination, une ressource sans fichier ou un envoi encore joué arrêtent la page', async () => {
  const options = { ressources: { guide: { fichier: true } }, slugDe: () => 'guide', relance: true };
  const page = (corps, script = '') => () => branche({ corps, script }, options);
  assert.throws(page('<form class="nouveau"><input name="email"></form>'), /sans destination/);
  assert.throws(() => branche({ corps: '<form class="formulaire" id="f-x"></form>', script: '' }, { ...options, slugDe: () => 'autre' }), /aucun fichier à envoyer/);
  // une ressource sans fichier ne part que si le script de la page y joint son résultat
  const outil = (script) => () => branche({ corps: '<form class="formulaire" id="f-x"></form>', script }, { ressources: { calcul: {} }, slugDe: () => 'calcul', relance: true });
  assert.throws(outil(''), /aucun fichier à envoyer/);
  assert.match(outil("document.addEventListener('cv:collect',joint)")().corps, /data-resultat/);
  assert.throws(page('', "setTimeout(()=>dit(navigator.onLine?'envoyee':'echec'),900)"), /encore joué/);
  assert.match(page('<form role="search"></form>')().corps, /data-form-local/);
});

test('relance à trois jours : annoncée et refusable seulement si le site l’envoie', async () => {
  const { formulaire } = await import('../../packages/papier/kit-v15/blocs.mjs');
  const corps = (relance) => branche({ corps: formulaire({ id: 'f-x', bouton: 'Recevoir' }), script: '' }, { ressources: { guide: { fichier: true } }, slugDe: () => 'guide', relance }).corps;
  assert.ok(corps(true).includes('name="no_followup"') && corps(true).includes('trois jours plus tard'));
  assert.ok(!corps(false).includes('no_followup') && !corps(false).includes('trois jours') && /Un seul e.mail/.test(corps(false)));
});
