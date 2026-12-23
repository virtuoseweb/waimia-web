/**
 * La lettre de Waimia (MailerLite), SANS build, SANS e-mail ni abonné réel :
 *  - formulaires de contact : personne n'est inscrit sans avoir coché la case, et la lettre ne fait
 *    jamais échouer la demande ;
 *  - formulaires de la lettre : un échec d'inscription est dit, jamais maquillé en succès.
 * Tout ce que le serveur envoie passe par un faux `fetch` (Resend, MailerLite ; autre hôte = échec).
 * Les vrais formulaires .astro sont rendus, puis envoyés par leur propre script (jsdom).
 * Lancer : node --test scripts/tests/lettre.test.mjs
 */
import { importerAstro, rendre, JSDOM } from './_astro-hooks.mjs';
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const src = (p) => pathToFileURL(join(ROOT, 'src', p)).href;

// Clés factices. Celle de MailerLite est lue au CHARGEMENT de src/lib/mailerlite.ts : posée avant l'import.
process.env.MAILERLITE_API_KEY = 'ml_test_factice';
process.env.RESEND_API_KEY = 're_test_factice';
process.env.RESEND_AUDIENCE_ID = 'audience-test'; // sans elle, l'audience Resend n'est jamais appelée
delete process.env.RESEND_API_URL;

/** Groupe MailerLite de la lettre, commun aux trois portes d'entrée. */
const GROUPE_LETTRE = '114701253078942792';

let appels = [];
let mailerlite;
let resend;
const cree = () => Response.json({ data: { id: 'abonne-1' } }, { status: 201 });
beforeEach(() => {
  appels = [];
  mailerlite = cree;
  resend = () => Response.json({ id: 'fake-id' });
});
globalThis.fetch = async (url, init = {}) => {
  const { host, pathname } = new URL(url);
  const service = { 'api.resend.com': resend, 'connect.mailerlite.com': mailerlite }[host];
  assert.ok(service, `appel réseau non prévu : ${url}`);
  appels.push({ host, chemin: pathname, corps: JSON.parse(init.body) });
  return service(init, pathname);
};
const emails = () => appels.filter((a) => a.chemin === '/emails').map((a) => a.corps);
const audience = () => appels.filter((a) => a.chemin.startsWith('/audiences/'));
const abonnes = () => appels.filter((a) => a.host === 'connect.mailerlite.com').map((a) => a.corps);

const { ALL: routeContact } = await import(src('pages/api/contact.ts'));
const { ALL: routeNewsletter } = await import(src('pages/api/newsletter.ts'));
const { ALL: routeDevis } = await import(src('pages/api/devis.ts'));
const { ALL: routeLeadMagnet } = await import(src('pages/api/lead-magnet.ts'));

const T = () => String(Date.now() - 60_000); // page ouverte depuis une minute
let ip = 0;
/** Appelle la vraie route, une adresse IP par appel (la limite d'envois est par adresse). */
const appeler = (route, corps, type = 'application/json') =>
  route({ request: new Request('https://waimia.com/api', { method: 'POST', body: typeof corps === 'string' ? corps : JSON.stringify(corps), headers: { 'content-type': type, 'x-forwarded-for': `10.2.0.${++ip}` } }) });
/** Rend `null` si la promesse n'a pas répondu à temps : une route bloquée est un échec lisible, pas une suite figée. */
const avant = async (ms, promesse) => {
  let minuteur;
  try {
    return await Promise.race([promesse, new Promise((ok) => (minuteur = setTimeout(ok, ms, null)))]);
  } finally {
    clearTimeout(minuteur);
  }
};

/* ───── Formulaires de contact ───── */

const LETTRE = {
  fr: 'Je veux aussi recevoir la lettre de Waimia, une fois par mois au plus.',
  en: 'I also want to receive the Waimia newsletter, once a month at most.',
};
const demande = () => ({ email: 'prospect@example.com', name: 'Claire Martin', brief: 'Un besoin réel.', phone: '06 12 34 56 78', website: '', _t: T() });
const texte = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

/** La demande est arrivée : accusé au visiteur, alerte à l'équipe, redirection. Rend le texte de l'alerte. */
async function verifierDemande(reponse, nom) {
  assert.ok(reponse, `${nom} : la route n'a pas répondu`);
  assert.equal(reponse.status, 200, nom);
  assert.deepEqual(await reponse.json(), { ok: true, redirect: '/bienvenue/contact' }, nom);
  const [accuse, alerte] = emails();
  assert.equal(emails().length, 2, `${nom} : accusé et alerte interne`);
  assert.equal(accuse.to[0], 'prospect@example.com', nom);
  assert.match(alerte.subject, /^\[Lead\] contact/, nom);
  return texte(alerte.html);
}
function verifierInscription(nom, coche, alerte) {
  assert.deepEqual(abonnes().map((a) => [a.email, a.groups]), coche ? [['prospect@example.com', [GROUPE_LETTRE]]] : [], `${nom} : MailerLite`);
  assert.equal(audience().length, coche ? 1 : 0, `${nom} : audience Resend`);
  assert.ok(alerte.includes(`Lettre mensuelle ${coche ? 'inscription demandée' : 'non (ne pas ajouter à une liste)'}`), `${nom} : l'alerte interne dit le choix (${alerte})`);
}

test('contact sans la case : la demande arrive comme avant, personne n’est inscrit', async () => {
  for (const [nom, choix] of [['champ absent', {}], ['false', { newsletter: false }]]) {
    appels = [];
    const alerte = await verifierDemande(await appeler(routeContact, { ...demande(), ...choix }), nom);
    verifierInscription(nom, false, alerte);
  }
});

test('contact avec la case : une inscription, à la lettre seulement', async () => {
  const formulaire = new URLSearchParams({ ...demande(), newsletter: 'on' }).toString();
  for (const [nom, corps, type] of [
    ['JSON, true', { ...demande(), newsletter: true }],
    ['JSON, « on »', { ...demande(), newsletter: 'on' }],
    ['form-encoded', formulaire, 'application/x-www-form-urlencoded'],
  ]) {
    appels = [];
    const alerte = await verifierDemande(await appeler(routeContact, corps, type), nom);
    verifierInscription(nom, true, alerte);
  }
});

test('contact : une valeur de case inattendue vaut un refus, la demande arrive quand même', async () => {
  for (const newsletter of ['', 'off', 'false', 'non', 0, 1, null, [], ['on'], { on: true }]) {
    appels = [];
    const nom = JSON.stringify(newsletter);
    verifierInscription(nom, false, await verifierDemande(await appeler(routeContact, { ...demande(), newsletter }), nom));
  }
});

test('contact avec la case : un refus ou une panne de la lettre ne fait jamais échouer la demande', { timeout: 60_000 }, async () => {
  const coupe = () => {
    throw new TypeError('fetch failed');
  };
  const muet = ({ signal }) => new Promise((_, rejeter) => signal?.addEventListener('abort', () => rejeter(signal.reason)));
  for (const [nom, panne] of [
    ['MailerLite 401', { mailerlite: () => Response.json({ message: 'Unauthenticated.' }, { status: 401 }) }],
    ['MailerLite 422', { mailerlite: () => Response.json({ message: 'The given data was invalid.' }, { status: 422 }) }],
    ['MailerLite 500', { mailerlite: () => new Response('boom', { status: 500 }) }],
    ['MailerLite injoignable', { mailerlite: coupe }],
    ['MailerLite muet', { mailerlite: muet }],
    ['audience Resend injoignable', { resend: (_, chemin) => (chemin === '/emails' ? Response.json({ id: 'fake-id' }) : coupe()) }],
  ]) {
    appels = [];
    ({ mailerlite = cree, resend = () => Response.json({ id: 'fake-id' }) } = panne);
    verifierInscription(nom, true, await verifierDemande(await avant(8_000, appeler(routeContact, { ...demande(), newsletter: true })), nom));
  }
});

const section = { type: 'contact-form', background: 'paper', h2_fr: 'Titre', h2_en: 'Title', submit_label_fr: 'Envoyer', submit_label_en: 'Send' };
const CONTACTS = {
  'components/ui/organisms/conversion/ContactForm.astro': [{ lang: 'fr', props: {} }],
  'components/sections/ContactForm.astro': [{ lang: 'fr', props: { lang: 'fr', data: section } }, { lang: 'en', props: { lang: 'en', data: section } }],
};
const formulairesContact = [];
for (const [fichier, variantes] of Object.entries(CONTACTS)) {
  const de = await importerAstro(fichier);
  for (const v of variantes) formulairesContact.push({ nom: `${fichier} (${v.lang})`, lang: v.lang, html: await rendre(de, v.props) });
}

test('tout formulaire qui appelle /api/contact porte la case : facultative, décochée, étiquette liée, clavier', () => {
  const appelants = readdirSync(join(ROOT, 'src'), { recursive: true }).filter((f) => /\.(astro|tsx?)$/.test(f) && !f.startsWith('pages/api/') && /['"]\/api\/contact['"]/.test(readFileSync(join(ROOT, 'src', f), 'utf8')));
  assert.deepEqual(appelants.sort(), Object.keys(CONTACTS).sort(), 'un nouvel appelant doit entrer dans ce test');
  for (const { nom, lang, html } of formulairesContact) {
    const { document } = new JSDOM(html).window;
    const cases = document.querySelectorAll('form input[type="checkbox"]');
    assert.equal(cases.length, 1, `${nom} : une seule case`);
    const [box] = cases;
    assert.equal(box.name, 'newsletter', nom);
    assert.deepEqual([box.checked, box.required, box.disabled, box.tabIndex], [false, false, false, 0], `${nom} : décochée, facultative, atteinte au clavier`);
    assert.deepEqual([...box.labels].map((l) => l.textContent.trim()), [LETTRE[lang]], `${nom} : étiquette liée`);
  }
});

test('formulaire de contact envoyé par son script : la case décide, et elle seule', { timeout: 30_000 }, async () => {
  for (const { nom, html } of formulairesContact) {
    for (const coche of [false, true]) {
      appels = [];
      let recue;
      const reponse = new Promise((ok) => (recue = ok));
      const { document } = new JSDOM(html, {
        url: 'https://waimia.com/',
        runScripts: 'dangerously',
        beforeParse(fenetre) {
          fenetre.fetch = async (url, { body, headers }) => {
            assert.equal(url, '/api/contact');
            const r = await appeler(routeContact, body, headers['Content-Type']);
            recue(r.clone());
            return r;
          };
        },
      }).window;
      const { _t, email, name, phone, brief } = demande();
      for (const [champ, valeur] of Object.entries({ _t, email, name, phone, brief })) document.querySelector(`[name="${champ}"]`).value = valeur;
      if (coche) document.querySelector('[name="newsletter"]').closest('label').click();
      document.querySelector('[type="submit"]').click();
      const cas = `${nom}, case ${coche ? 'cochée' : 'non cochée'}`;
      verifierInscription(cas, coche, await verifierDemande(await reponse, cas));
    }
  }
});

test('devis : la route n’a pas de case, elle n’inscrit donc personne', async () => {
  const { email, brief, website, _t } = demande();
  const reponse = await appeler(routeDevis, { email, brief, website, _t, slug: 'site-web-ia', firstName: 'Claire', newsletter: true });
  assert.equal(reponse.status, 200);
  assert.equal(emails().length, 2, 'récapitulatif au visiteur et alerte interne');
  assert.deepEqual([abonnes().length, audience().length], [0, 0], 'ni lettre ni audience');
});

/* ───── Formulaires de la lettre ───── */

const ABONNE = 'lectrice@example.com';
const PANNES = {
  'adresse refusée (422)': () => Response.json({ message: 'The given data was invalid.' }, { status: 422 }),
  'clé refusée (401)': () => Response.json({ message: 'Unauthenticated.' }, { status: 401 }),
  'panne (500)': () => new Response('boom', { status: 500 }),
  'injoignable': () => {
    throw new TypeError('fetch failed');
  },
};
const NON_INSCRIT = {
  fr: "Votre inscription n'a pas été enregistrée. Réessayez dans quelques minutes, ou écrivez-nous à contact@virtuoseweb.fr.",
  en: 'Your subscription was not saved. Try again in a few minutes, or write to contact@virtuoseweb.fr.',
};

test('/api/newsletter : une inscription refusée ou en panne est dite, dans la langue de la page, sans e-mail de bienvenue', async () => {
  for (const [nom, panne] of Object.entries(PANNES)) {
    for (const lang of ['fr', 'en']) {
      appels = [];
      mailerlite = panne;
      const r = await appeler(routeNewsletter, { email: ABONNE, lang, website: '', _t: T() });
      assert.equal(r.status, 502, `${nom}, ${lang}`);
      assert.deepEqual(await r.json(), { ok: false, code: 'subscription_failed', error: NON_INSCRIT[lang] }, `${nom}, ${lang}`);
      assert.deepEqual(emails(), [], `${nom} : « Vous êtes inscrit·e » ne part pas`);
      assert.equal(audience().length, 0, nom);
    }
  }
});

test('/api/newsletter : nouvelle adresse (201) ou déjà inscrite (200), succès et bienvenue après l’inscription', async () => {
  for (const status of [201, 200]) {
    appels = [];
    mailerlite = () => Response.json({ data: { id: 'abonne-1' } }, { status });
    const r = await appeler(routeNewsletter, { email: ABONNE, lang: 'fr', website: '', _t: T() });
    assert.equal(r.status, 200);
    assert.deepEqual(await r.json(), { ok: true, redirect: '/bienvenue/newsletter' });
    assert.deepEqual(abonnes(), [{ email: ABONNE, groups: [GROUPE_LETTRE] }]);
    assert.deepEqual(emails().map((e) => e.to[0]), [ABONNE]);
    assert.equal(appels[0].host, 'connect.mailerlite.com', 'inscrire d’abord, confirmer ensuite');
  }
});

test('/api/newsletter : bienvenue en panne après l’inscription, l’erreur est dite et un nouvel essai réussit', async () => {
  resend = () => new Response('boom', { status: 500 });
  const essai = () => appeler(routeNewsletter, { email: ABONNE, lang: 'en', website: '', _t: T() });
  const r = await essai();
  assert.deepEqual([r.status, (await r.json()).error, abonnes().length], [500, 'Send error. Please try again.', 1]);
  resend = () => Response.json({ id: 'fake-id' });
  assert.equal((await essai()).status, 200);
});

test('/api/newsletter : sans clé Resend, 503 et personne n’est inscrit', async () => {
  delete process.env.RESEND_API_KEY;
  try {
    const r = await appeler(routeNewsletter, { email: ABONNE, lang: 'fr', website: '', _t: T() });
    assert.equal(r.status, 503);
    assert.equal((await r.json()).code, 'email_not_configured');
    assert.deepEqual(appels, []);
  } finally {
    process.env.RESEND_API_KEY = 're_test_factice';
  }
});

test('/api/lead-magnet : `subscribed` ne dit vrai que si l’inscription est enregistrée ; le fichier part dans tous les cas', async () => {
  for (const [nom, reponse, newsletter, attendu] of [
    ['case cochée', cree, true, true],
    ['case cochée, MailerLite en panne', PANNES['panne (500)'], true, false],
    ['case non cochée', cree, false, false],
  ]) {
    appels = [];
    mailerlite = reponse;
    const r = await appeler(routeLeadMagnet, { email: ABONNE, slug: 'charte-ia-entreprise', lang: 'fr', website: '', _t: T(), newsletter });
    const corps = await r.json();
    assert.deepEqual([r.status, corps.delivered, corps.subscribed], [200, true, attendu], nom);
  }
});

const bande = { type: 'cta-form-inline', background: 'paper', h2_fr: 'Titre', h2_en: 'Title', submit_label_fr: 'Recevoir', submit_label_en: 'Get it' };
const LETTRES = [
  ['components/ui/molecules/NewsletterSignup.astro', { lang: 'fr' }],
  ['components/ui/molecules/NewsletterSignup.astro', { lang: 'en' }],
  ['components/sections/CtaFormInline.astro', { lang: 'fr', data: bande }],
  ['components/sections/CtaFormInline.astro', { lang: 'en', data: bande }],
  ['components/ui/organisms/ResourcesHub.astro', { items: [] }],
];

test('formulaires de la lettre : l’échec s’affiche, l’adresse reste, rien ne passe pour une inscription', { timeout: 30_000 }, async () => {
  const appelants = readdirSync(join(ROOT, 'src'), { recursive: true }).filter((f) => f.endsWith('.astro') && /['"]\/api\/newsletter['"]/.test(readFileSync(join(ROOT, 'src', f), 'utf8')));
  assert.deepEqual(appelants.sort(), [...new Set(LETTRES.map(([f]) => f))].sort(), 'un nouvel appelant doit entrer dans ce test');
  for (const [fichier, props] of LETTRES) {
    const html = await rendre(await importerAstro(fichier), props);
    const lang = props.lang ?? 'fr';
    for (const reussite of [false, true]) {
      const nom = `${fichier} (${lang}), ${reussite ? 'inscription enregistrée' : 'MailerLite en panne'}`;
      mailerlite = reussite ? cree : PANNES['panne (500)'];
      let fini;
      const lue = new Promise((ok) => (fini = ok));
      const { window } = new JSDOM(html, {
        url: 'https://waimia.com/',
        runScripts: 'dangerously',
        beforeParse(fenetre) {
          fenetre.fetch = async (url, { body, headers }) => {
            assert.equal(url, '/api/newsletter');
            const r = await appeler(routeNewsletter, body, headers['Content-Type']);
            setTimeout(fini, 20); // le script a lu la réponse et mis la page à jour
            return r;
          };
        },
      });
      const form = window.document.querySelector('form:has([name="email"])');
      const [email, bouton, erreur] = ['[name="email"]', '[type="submit"]', '[data-nl-error], [data-newsletter-error]'].map((s) => form.querySelector(s));
      form.querySelector('[name="_t"]').value = T();
      email.value = ABONNE;
      bouton.click();
      await lue;
      assert.equal(erreur.hidden, reussite, `${nom} : message d'erreur`);
      assert.equal(erreur.textContent, reussite ? '' : NON_INSCRIT[lang], nom);
      assert.equal(email.value, ABONNE, `${nom} : adresse conservée`);
      if (reussite) continue;
      assert.equal(bouton.disabled, false, `${nom} : nouvel essai possible`);
      assert.notEqual(form.style.display, 'none', `${nom} : formulaire toujours là`);
      assert.ok(!window.document.cookie.includes('waimia_newsletter_signed'), `${nom} : pas de cookie d'inscrit`);
      const confirmation = window.document.querySelector('[data-nl-confirm]');
      assert.ok(!confirmation || confirmation.hidden, `${nom} : pas de confirmation`);
    }
  }
});
