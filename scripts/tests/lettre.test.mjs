/**
 * La lettre de Waimia (MailerLite) et l'envoi des formulaires, SANS build, SANS e-mail ni abonné réel :
 *  - formulaires de contact : personne n'est inscrit sans avoir coché la case, et rien d'autre que
 *    l'alerte à l'équipe ne fait échouer la demande ;
 *  - formulaires de la lettre : un échec d'inscription est dit, jamais maquillé en succès ;
 *  - envoi sans JavaScript : une page lisible, jamais du JSON ni une adresse dans l'URL.
 * Tout ce que le serveur envoie passe par un faux `fetch` (Resend, MailerLite ; autre hôte = échec).
 * Les vrais formulaires .astro sont rendus, puis envoyés par leur propre script (jsdom), ou sans.
 * Lancer : node --test scripts/tests/lettre.test.mjs
 */
import { importerAstro, rendre, JSDOM } from './_astro-hooks.mjs';
import { test, beforeEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { inspect } from 'node:util';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const src = (p) => pathToFileURL(join(ROOT, 'src', p)).href;

// Clés factices. Celle de MailerLite est lue au CHARGEMENT de src/lib/mailerlite.ts : posée avant l'import.
process.env.MAILERLITE_API_KEY = 'ml_test_factice';
process.env.RESEND_API_KEY = 're_test_factice';
process.env.RESEND_AUDIENCE_ID = 'audience-test'; // sans elle, l'audience Resend n'est jamais appelée
delete process.env.RESEND_API_URL;

/** Groupe MailerLite de la lettre, commun aux trois portes d'entrée. */
const GROUPE_LETTRE = '114701253078942792';
/** Boîte de l'équipe (`SITE.email`, aucune variable d'environnement ici). */
const EQUIPE = 'contact@virtuoseweb.fr';

let appels = [];
let mailerlite;
let resend;
/** Réponse de MailerLite à une adresse acceptée, avec le statut qu'il lui donne. */
const inscrit = (status, http = 201) => () => Response.json({ data: { id: 'abonne-1', status } }, { status: http });
const cree = inscrit('active');
const envoye = () => Response.json({ id: 'fake-id' });
const boom = () => new Response('boom', { status: 500 });
const coupe = () => {
  throw new TypeError('fetch failed');
};
/** Service qui ne répond jamais : seul le délai de l'appelant le coupe. */
const muet = ({ signal }) => new Promise((_, rejeter) => signal?.addEventListener('abort', () => rejeter(signal.reason)));
/** MailerLite n'inscrit pas : ce qu'il répond, et le motif que l'équipe doit lire. */
const REFUS = {
  'adresse refusée (422)': [() => Response.json({ message: 'The given data was invalid.' }, { status: 422 }), /422.*The given data was invalid/],
  'ancien désabonné (200)': [inscrit('unsubscribed', 200), /unsubscribed/],
  'adresse en erreur (200)': [inscrit('bounced', 200), /bounced/],
  'indésirable (200)': [inscrit('junk', 200), /junk/],
};
const PANNES = {
  'clé refusée (401)': [() => Response.json({ message: 'Unauthenticated.' }, { status: 401 }), /401/],
  'panne (500)': [boom, /500/],
  'injoignable': [coupe, /n'a pas répondu/],
};
const remettre = () => {
  appels = [];
  mailerlite = cree;
  resend = envoye;
};
beforeEach(remettre);
globalThis.fetch = async (url, init = {}) => {
  const { host, pathname } = new URL(url);
  const service = { 'api.resend.com': resend, 'connect.mailerlite.com': mailerlite }[host];
  assert.ok(service, `appel réseau non prévu : ${url}`);
  appels.push({ host, chemin: pathname, corps: init.body && JSON.parse(init.body), signal: init.signal });
  return service(init, pathname);
};
const emails = () => appels.filter((a) => a.chemin === '/emails').map((a) => a.corps);
const audience = () => appels.filter((a) => a.chemin.startsWith('/audiences/'));
const abonnes = () => appels.filter((a) => a.host === 'connect.mailerlite.com').map((a) => a.corps);

const { ALL: routeContact } = await import(src('pages/api/contact.ts'));
const { ALL: routeNewsletter } = await import(src('pages/api/newsletter.ts'));
const { ALL: routeDevis } = await import(src('pages/api/devis.ts'));
const { ALL: routeLeadMagnet } = await import(src('pages/api/lead-magnet.ts'));
const { cancelEmail } = await import(src('lib/resend.ts'));

const T = () => String(Date.now() - 60_000); // page ouverte depuis une minute
let ip = 0;
/** Appelle la vraie route, une adresse IP par appel (la limite d'envois est par adresse). */
const appeler = (route, corps, type = 'application/json', entetes = {}) =>
  route({ request: new Request('https://waimia.com/api', { method: 'POST', body: typeof corps === 'string' ? corps : JSON.stringify(corps), headers: { accept: '*/*', 'content-type': type, 'x-forwarded-for': `10.2.${ip >> 8}.${++ip & 255}`, ...entetes } }) });
/** Rend `null` si la promesse n'a pas répondu à temps : une route bloquée est un échec lisible, pas une suite figée. */
const avant = async (ms, promesse) => {
  let minuteur;
  try {
    return await Promise.race([promesse, new Promise((ok) => (minuteur = setTimeout(ok, ms, null)))]);
  } finally {
    clearTimeout(minuteur);
  }
};

/** Ce que les journaux ont reçu pendant `action`, et son résultat. */
async function lireJournal(action) {
  const lignes = [];
  const espions = ['log', 'info', 'warn', 'error'].map((m) => mock.method(console, m, (...a) => lignes.push(a.map((x) => (typeof x === 'string' ? x : inspect(x))).join(' '))));
  try {
    return { reponse: await action(), journal: lignes.join('\n') };
  } finally {
    for (const e of espions) e.mock.restore();
  }
}

/** Seconde alerte à l'équipe : elle suffit pour inscrire la personne à la main, sauf une adresse que MailerLite refuse. */
function verifierAlerteLettre(nom, alerte, { adresse, prenom = 'non donné', origine, motif }) {
  assert.ok(alerte, `${nom} : l'équipe doit recevoir l'adresse`);
  assert.deepEqual(alerte.to, [EQUIPE], nom);
  const [sujet, consigne] = nom in REFUS ? [/^Lettre\s: adresse refusée/, /ne pas la réinscrire sans réponse/] : [/^Lettre\s: à inscrire à la main/, /À ajouter à la main/];
  assert.match(alerte.subject, sujet, nom);
  assert.match(texte(alerte.html), consigne, nom);
  const lignes = Object.fromEntries([...new JSDOM(alerte.html).window.document.querySelectorAll('tr')].map((l) => [...l.cells].map((c) => c.textContent)));
  assert.deepEqual([lignes.Adresse, lignes['Prénom'], lignes.Origine], [adresse, prenom, origine], nom);
  assert.match(lignes.Motif, motif, nom);
}

/* ───── Formulaires de contact ───── */

const LETTRE = {
  fr: 'Je veux aussi recevoir la lettre de Waimia, une fois par mois au plus.',
  en: 'I also want to receive the Waimia newsletter, once a month at most.',
};
const demande = () => ({ email: 'prospect@example.com', name: 'Claire Martin', brief: 'Un besoin réel.', phone: '06 12 34 56 78', website: '', _t: T() });
const texte = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

/** La demande est arrivée : alerte à l'équipe d'abord, puis accusé au visiteur, redirection. Rend le texte de l'alerte. */
async function verifierDemande(reponse, nom, nombre = 2) {
  assert.ok(reponse, `${nom} : la route n'a pas répondu`);
  assert.equal(reponse.status, 200, nom);
  assert.deepEqual(await reponse.json(), { ok: true, redirect: '/bienvenue/contact' }, nom);
  const [alerte, accuse] = emails();
  assert.equal(emails().length, nombre, `${nom} : e-mails partis (${emails().map((e) => e.subject).join(' | ')})`);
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

test('contact avec la case : l’inscription échoue, la demande arrive et l’équipe reçoit l’adresse à inscrire', { timeout: 60_000 }, async () => {
  for (const [nom, [reponse, motif]] of Object.entries({ ...REFUS, ...PANNES, muet: [muet, /n'a pas répondu/] })) {
    appels = [];
    mailerlite = reponse;
    const alerte = await verifierDemande(await avant(8_000, appeler(routeContact, { ...demande(), newsletter: true })), nom, 3);
    verifierInscription(nom, true, alerte);
    verifierAlerteLettre(nom, emails()[2], { adresse: 'prospect@example.com', prenom: 'Claire', origine: 'formulaire de contact', motif });
  }
});

test('contact avec la case : une audience Resend en panne ne fait pas échouer la demande', async () => {
  for (const [nom, audienceEnPanne] of [['injoignable', coupe], ['500', boom]]) {
    appels = [];
    resend = (init, chemin) => (chemin === '/emails' ? envoye() : audienceEnPanne(init));
    verifierInscription(nom, true, await verifierDemande(await appeler(routeContact, { ...demande(), newsletter: true }), nom));
  }
});

test('contact : seul l’échec de l’alerte interne est annoncé ; un accusé refusé reste un succès, écrit au journal', async () => {
  const refuser = (adresse) => (init) => (JSON.parse(init.body).to[0] === adresse ? boom() : envoye());
  resend = refuser('prospect@example.com');
  const accuse = await lireJournal(() => appeler(routeContact, demande()));
  assert.deepEqual([accuse.reponse.status, await accuse.reponse.json()], [200, { ok: true, message: PHRASES.fr.contactRecu }], 'accusé refusé, demande reçue : la page de remerciement, qui annonce un e-mail, ne s’ouvre pas');
  assert.match(accuse.journal, /accusé non envoyé/);

  resend = refuser(EQUIPE);
  appels = [];
  const interne = await appeler(routeContact, demande());
  assert.deepEqual([interne.status, (await interne.json()).ok], [500, false], 'alerte interne refusée : la demande est perdue, on le dit');
  assert.deepEqual(emails().map((e) => e.to[0]), [EQUIPE], 'aucun accusé au visiteur quand l’équipe n’a rien reçu');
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

/** Fichiers de src/ (hors routes) qui appellent ce point d'API : un nouveau venu doit entrer dans ces tests.
 *  Les pages du nouveau design ont les leurs : papier-formulaires.test.mjs. */
const appelants = (chemin) => readdirSync(join(ROOT, 'src'), { recursive: true }).filter((f) => /\.(astro|tsx?)$/.test(f) && !f.startsWith('pages/api/') && f !== 'scripts/papier-formulaires.ts' && new RegExp(`['"]${chemin}['"]`).test(readFileSync(join(ROOT, 'src', f), 'utf8'))).sort();

test('tout formulaire qui appelle /api/contact porte la case : facultative, décochée, étiquette liée, clavier', () => {
  assert.deepEqual(appelants('/api/contact'), Object.keys(CONTACTS).sort());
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

test('formulaires : sans script, le navigateur exige une adresse bien écrite ; avec, nos messages nomment le champ', () => {
  for (const { nom, html } of formulaires) {
    const ouvrir = (scripts) => new JSDOM(html, { url: 'https://waimia.com/', ...(scripts && { runScripts: 'dangerously' }) }).window.document.querySelector('form:has([name="email"])');
    const brut = ouvrir(false);
    assert.deepEqual([brut.noValidate, ouvrir(true).noValidate], [false, true], nom);
    const email = brut.querySelector('[name="email"]');
    for (const faux of ['', 'pas-une-adresse']) {
      email.value = faux;
      assert.equal(email.checkValidity(), false, `${nom} : « ${faux} » bloque l'envoi`);
    }
  }
});

test('contact : accusé refusé, le formulaire affiche la phrase du serveur et reste sur la page', { timeout: 30_000 }, async () => {
  const { nom, html } = formulairesContact.find((f) => f.nom.includes('organisms/conversion'));
  let fini;
  const lue = new Promise((ok) => (fini = ok));
  const { document } = new JSDOM(html, {
    url: 'https://waimia.com/',
    runScripts: 'dangerously',
    beforeParse: (fenetre) => void (fenetre.fetch = async () => (setTimeout(fini, 20), Response.json({ ok: true, message: PHRASES.fr.contactRecu }))),
  }).window;
  const { _t, email, name, phone, brief } = demande();
  for (const [champ, valeur] of Object.entries({ _t, email, name, phone, brief })) document.querySelector(`[name="${champ}"]`).value = valeur;
  const bouton = document.querySelector('[type="submit"]');
  bouton.click();
  await lue;
  const statut = document.querySelector('[data-contact-status]');
  assert.deepEqual([statut.hidden, statut.textContent, bouton.disabled], [false, PHRASES.fr.contactRecu, true], nom);
});

test('contact et lettre : une espace dans le champ piège ne perd pas la demande', async () => {
  await verifierDemande(await appeler(routeContact, { ...demande(), website: ' ' }), 'contact');
  appels = [];
  assert.equal((await appeler(routeNewsletter, inscription({ website: ' ' }))).status, 200);
  assert.equal(abonnes().length, 1);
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

test('devis : route retirée, elle répond 410 et n’envoie rien à personne', async () => {
  const { email, brief, website, _t } = demande();
  const reponse = await appeler(routeDevis, { email, brief, website, _t, slug: 'site-web-ia', firstName: 'Claire', newsletter: true });
  assert.deepEqual([reponse.status, (await reponse.json()).ok], [410, false]);
  assert.deepEqual(appels, [], 'aucun appel extérieur');
});

/* ───── Formulaires de la lettre ───── */

const ABONNE = 'lectrice@example.com';
const PHRASES = {
  fr: {
    panne: "Votre inscription n'a pas été enregistrée. Réessayez dans quelques minutes, ou écrivez-nous à contact@virtuoseweb.fr.",
    refus: "Nous n'avons pas pu enregistrer cette adresse. Écrivez-nous à contact@virtuoseweb.fr et nous l'ajoutons à la main.",
    aConfirmer: 'Un e-mail de confirmation vous attend dans votre boîte. Cliquez sur son lien pour recevoir la lettre.',
    sansBienvenue: "Vous êtes inscrit·e. L'e-mail de bienvenue n'est pas parti, la prochaine lettre arrivera normalement.",
    indisponible: "L'inscription est indisponible pour le moment. Écrivez-nous à contact@virtuoseweb.fr.",
    malEcrite: 'Adresse email invalide.',
    prenom: 'Prénom invalide.',
    envoi: "Erreur lors de l'envoi. Veuillez réessayer.",
    contactRecu: 'Votre message est bien arrivé. Nous vous répondons par e-mail, sous 24 h ouvrées.',
    recue: "Votre demande est bien arrivée, mais l'envoi automatique n'a pas pu se faire. Nous vous répondons par e-mail.",
    retour: 'Revenir à la page précédente',
  },
  en: {
    panne: 'Your subscription was not saved. Try again in a few minutes, or write to contact@virtuoseweb.fr.',
    refus: 'We could not save this address. Write to contact@virtuoseweb.fr and we will add it by hand.',
    aConfirmer: 'A confirmation email is waiting in your inbox. Click its link to receive the newsletter.',
    sansBienvenue: 'You are subscribed. The welcome email was not sent; the next newsletter will arrive as usual.',
    indisponible: 'Signup is unavailable right now. Write to contact@virtuoseweb.fr.',
    malEcrite: 'Invalid email address.',
    prenom: 'Invalid first name.',
    envoi: 'Send error. Please try again.',
    contactRecu: 'Your message has arrived. We will reply by email within 24 business hours.',
    recue: 'Your request has arrived, but the automatic delivery could not run. We will reply by email.',
    retour: 'Back to the previous page',
  },
};
const LANGUES = Object.keys(PHRASES);
const inscription = (champs = {}) => ({ email: ABONNE, lang: 'fr', website: '', _t: T(), ...champs });
const RESSOURCE = 'charte-ia-entreprise';
const telechargement = (champs = {}) => ({ email: ABONNE, slug: RESSOURCE, lang: 'fr', website: '', _t: T(), ...champs });

test('/api/newsletter : MailerLite en panne, la personne lit de réessayer, l’équipe reçoit l’adresse et le motif', async () => {
  for (const [nom, [reponse, motif]] of Object.entries(PANNES)) {
    for (const lang of LANGUES) {
      appels = [];
      mailerlite = reponse;
      const r = await appeler(routeNewsletter, inscription({ lang }));
      assert.deepEqual([r.status, await r.json()], [502, { ok: false, code: 'subscription_failed', error: PHRASES[lang].panne }], `${nom}, ${lang}`);
      assert.deepEqual([emails().length, audience().length], [1, 0], `${nom} : l'alerte à l'équipe, ni « Vous êtes inscrit·e », ni audience`);
      verifierAlerteLettre(nom, emails()[0], { adresse: ABONNE, origine: 'formulaire de la lettre', motif });
    }
  }
});

test('/api/newsletter : champ piège rempli ou envoi en moins de 2 s, personne n’est inscrit et la phrase propose de réessayer', async () => {
  for (const suspecte of [{ website: 'http://spam.example' }, { _t: String(Date.now()) }]) {
    for (const lang of LANGUES) {
      const r = await appeler(routeNewsletter, inscription({ lang, ...suspecte }));
      assert.deepEqual([r.status, await r.json()], [400, { ok: false, code: 'subscription_failed', error: PHRASES[lang].panne }], `${Object.keys(suspecte)}, ${lang}`);
    }
  }
  assert.deepEqual(appels, []);
});

test('/api/newsletter : adresse que MailerLite n’accepte pas, phrase neutre à l’écran, motif à l’équipe seulement', async () => {
  for (const [nom, [reponse, motif]] of Object.entries(REFUS)) {
    for (const lang of LANGUES) {
      appels = [];
      mailerlite = reponse;
      const r = await appeler(routeNewsletter, inscription({ lang }));
      assert.deepEqual([r.status, await r.json()], [422, { ok: false, code: 'not_saved', error: PHRASES[lang].refus }], `${nom}, ${lang}`);
      assert.deepEqual([emails().length, audience().length], [1, 0], `${nom} : l'alerte à l'équipe, rien d'autre`);
      verifierAlerteLettre(nom, emails()[0], { adresse: ABONNE, origine: 'formulaire de la lettre', motif });
    }
  }
});

test('/api/newsletter : nouvelle adresse (201) ou déjà inscrite (200), succès et bienvenue après l’inscription', async () => {
  for (const http of [201, 200]) {
    appels = [];
    mailerlite = inscrit('active', http);
    const r = await appeler(routeNewsletter, inscription());
    assert.deepEqual([r.status, await r.json()], [200, { ok: true, redirect: '/bienvenue/newsletter' }]);
    assert.deepEqual(abonnes(), [{ email: ABONNE, groups: [GROUPE_LETTRE] }]);
    assert.deepEqual(emails().map((e) => e.to[0]), [ABONNE]);
    assert.equal(appels[0].host, 'connect.mailerlite.com', 'inscrire d’abord, confirmer ensuite');
  }
});

test('/api/newsletter : adresse à confirmer, on annonce l’e-mail de confirmation et rien ne dit « Vous êtes inscrit·e »', async () => {
  mailerlite = inscrit('unconfirmed');
  for (const lang of LANGUES) {
    const r = await appeler(routeNewsletter, inscription({ lang }));
    assert.deepEqual([r.status, await r.json()], [200, { ok: true, message: PHRASES[lang].aConfirmer }], lang);
  }
  assert.deepEqual([emails(), audience()], [[], []]);
});

test('/api/newsletter : bienvenue en panne après l’inscription, on dit « inscrit·e » et le journal garde la trace', async () => {
  for (const [nom, panne] of [['refusée', boom], ['injoignable', coupe]]) {
    for (const lang of LANGUES) {
      appels = [];
      resend = (init, chemin) => (chemin === '/emails' ? panne() : envoye());
      const { reponse, journal } = await lireJournal(() => appeler(routeNewsletter, inscription({ lang })));
      assert.deepEqual([reponse.status, await reponse.json()], [200, { ok: true, message: PHRASES[lang].sansBienvenue }], `${nom}, ${lang}`);
      assert.equal(abonnes().length, 1, nom);
      assert.match(journal, /inscription enregistrée, bienvenue non envoyée/, nom);
    }
  }
});

test('/api/newsletter : sans horodatage lisible, personne n’est inscrit et la phrase le dit', async () => {
  for (const _t of [undefined, null, '', 'demain']) {
    for (const lang of LANGUES) {
      const r = await appeler(routeNewsletter, inscription({ lang, _t }));
      assert.deepEqual([r.status, await r.json()], [400, { ok: false, code: 'not_saved', error: PHRASES[lang].refus }], `_t = ${JSON.stringify(_t)}, ${lang}`);
    }
  }
  assert.deepEqual(appels, []);
});

test('/api/newsletter : le prénom va dans un e-mail signé Waimia, ni adresse, ni balise, ni saut de ligne, ni texte long n’y entrent', async () => {
  for (const firstName of ['x'.repeat(81), 'a@b.fr', 'claire@exemple', '<b>Claire', 'Claire>', 'Claire\nMartin', 'Claire\rMartin', 'Claire\u2028Martin', 'exemple.com', 'Voir www.exemple.fr', 'https://exemple']) {
    for (const lang of LANGUES) {
      const r = await appeler(routeNewsletter, inscription({ firstName, lang }));
      assert.deepEqual([r.status, (await r.json()).error], [400, PHRASES[lang].prenom], JSON.stringify(firstName));
    }
  }
  assert.deepEqual(appels, [], 'ni inscription ni e-mail');
  for (const firstName of ['Claire', 'Jean-Pierre', 'J.-P.', 'M. Martin', 'Zoé Éléonore', 'x'.repeat(80)]) {
    appels = [];
    assert.equal((await appeler(routeNewsletter, inscription({ firstName }))).status, 200, firstName);
    assert.equal(abonnes()[0].fields.name, firstName);
    assert.ok(emails()[0].html.includes(firstName), `${firstName} : repris dans la bienvenue`);
  }
});

const livrer = async (champs) => {
  appels = [];
  const r = await appeler(routeLeadMagnet, telechargement(champs));
  const { delivered, subscribed } = await r.json();
  return { status: r.status, delivered, subscribed, emails: emails().length };
};
test('/api/lead-magnet : le fichier part dans tous les cas ; `subscribed` ne dit vrai que si l’inscription est enregistrée, sinon l’équipe est prévenue', async () => {
  assert.deepEqual(await livrer({ newsletter: false }), { status: 200, delivered: true, subscribed: false, emails: 2 }, 'case non cochée');
  assert.deepEqual(await livrer({ newsletter: true }), { status: 200, delivered: true, subscribed: true, emails: 2 }, 'case cochée');
  for (const [nom, [reponse, motif]] of Object.entries({ ...REFUS, ...PANNES })) {
    mailerlite = reponse;
    assert.deepEqual(await livrer({ newsletter: true, firstName: 'Claire' }), { status: 200, delivered: true, subscribed: false, emails: 3 }, nom);
    verifierAlerteLettre(nom, emails()[2], { adresse: ABONNE, prenom: 'Claire', origine: `ressource ${RESSOURCE}`, motif });
  }
});

test('/api/lead-magnet : fichier livré, audience Resend en panne, personne ne lit que l’e-mail n’est pas parti', async () => {
  for (const [nom, audienceEnPanne] of [['injoignable', coupe], ['500', boom]]) {
    resend = (init, chemin) => (chemin === '/emails' ? envoye() : audienceEnPanne());
    assert.deepEqual(await livrer({ newsletter: true }), { status: 200, delivered: true, subscribed: true, emails: 2 }, `audience ${nom}`);
  }
});

test('alerte de la lettre en panne : la réponse au visiteur ne change pas, le journal le dit', async () => {
  for (const [nom, route, corps, attendu] of [
    ['contact', routeContact, { ...demande(), newsletter: true }, [200, true]],
    ['ressource', routeLeadMagnet, telechargement({ newsletter: true }), [200, true]],
    ['lettre', routeNewsletter, inscription(), [422, false]],
  ]) {
    [mailerlite] = REFUS['adresse refusée (422)'];
    resend = (init, chemin) => (chemin === '/emails' && JSON.parse(init.body).subject.startsWith('Lettre') ? boom() : envoye());
    const { reponse, journal } = await lireJournal(() => appeler(route, corps));
    assert.deepEqual([reponse.status, (await reponse.json()).ok], attendu, nom);
    assert.match(journal, /\[lettre\] alerte à l'équipe non envoyée/, nom);
  }
});

test('demande suspecte (contact, ressource) : si l’alerte [Suspect] ne part pas, la réponse est une erreur', async () => {
  for (const [nom, route, corps, echec] of [
    ['contact', routeContact, demande(), 500],
    ['ressource', routeLeadMagnet, telechargement(), 502],
  ]) {
    for (const suspecte of [{ _t: '' }, { website: 'x' }]) {
      const repondre = async () => {
        const r = await appeler(route, { ...corps, ...suspecte });
        return [r.status, (await r.json()).ok];
      };
      remettre();
      assert.deepEqual(await repondre(), [200, true], nom);
      assert.deepEqual(emails().map((e) => [e.to[0], e.subject.split(' ')[0]]), [[EQUIPE, '[Suspect]']], nom);
      for (const panne of [boom, coupe]) {
        resend = panne;
        assert.deepEqual(await repondre(), [echec, false], `${nom} : la demande n'est nulle part`);
      }
      delete process.env.RESEND_API_KEY;
      try {
        assert.deepEqual(await repondre(), [echec, false], `${nom}, sans clé Resend`);
      } finally {
        process.env.RESEND_API_KEY = 're_test_factice';
      }
    }
  }
});

test('délais : 10 s pour un e-mail, 5 s pour l’audience et la lettre ; un service muet ne retient jamais le formulaire', async (t) => {
  const delais = new Map();
  const vrai = AbortSignal.timeout.bind(AbortSignal);
  t.mock.method(AbortSignal, 'timeout', (ms) => {
    const signal = vrai(20); // on coupe tout de suite, on retient le délai demandé
    delais.set(signal, ms);
    return signal;
  });
  const attendu = (chemin) => (chemin.startsWith('/emails') ? 10_000 : 5_000);
  const coche = { newsletter: true };
  for (const [nom, muette, action, resultat] of [
    ['contact, e-mails', /^\/emails/, () => appeler(routeContact, { ...demande(), ...coche }), [500, false]],
    ['contact, audience', /^\/audiences/, () => appeler(routeContact, { ...demande(), ...coche }), [200, true]],
    ['ressource, e-mails', /^\/emails/, () => appeler(routeLeadMagnet, telechargement(coche)), [502, false]],
    ['ressource, audience', /^\/audiences/, () => appeler(routeLeadMagnet, telechargement(coche)), [200, true]],
    ['lettre, bienvenue', /^\/emails/, () => appeler(routeNewsletter, inscription()), [200, true]],
    ['lettre, audience', /^\/audiences/, () => appeler(routeNewsletter, inscription()), [200, true]],
    ['annulation d’une relance', /cancel$/, async () => Response.json(await cancelEmail('id-1')), [200, false]],
  ]) {
    appels = [];
    resend = (init, chemin) => (muette.test(chemin) ? muet(init) : envoye());
    const r = await avant(3_000, action());
    assert.ok(r, `${nom} : le service muet retient la réponse`);
    assert.deepEqual([r.status, (await r.json()).ok], resultat, nom);
    assert.ok(appels.some((a) => muette.test(a.chemin)), `${nom} : service appelé`);
    for (const { chemin, signal } of appels) assert.equal(delais.get(signal), attendu(chemin), `${nom} : délai de ${chemin}`);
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
const formulairesLettre = [];
for (const [fichier, props] of LETTRES) {
  const lang = props.lang ?? 'fr';
  formulairesLettre.push({ nom: `${fichier} (${lang})`, lang, html: await rendre(await importerAstro(fichier), props) });
}
/** Ouvre la page dans jsdom, scripts compris ; `fetch` remplace celui du navigateur. */
function ouvrirLettre({ html }, fetch) {
  const { document } = new JSDOM(html, { url: 'https://waimia.com/', runScripts: 'dangerously', beforeParse: (fenetre) => void (fenetre.fetch = fetch) }).window;
  const form = document.querySelector('form:has([name="email"])');
  const [email, _t, bouton, erreur] = ['[name="email"]', '[name="_t"]', '[type="submit"]', '[data-nl-error], [data-newsletter-error]'].map((s) => form.querySelector(s));
  return { document, form, email, _t, bouton, erreur, confirmation: document.querySelector('[data-nl-confirm], [data-newsletter-confirm]') };
}

test('formulaires de la lettre : l’écran dit ce qui s’est passé ; après un échec, l’adresse reste et un nouvel essai est possible', { timeout: 60_000 }, async () => {
  assert.deepEqual(appelants('/api/newsletter'), [...new Set(LETTRES.map(([f]) => f))].sort());
  for (const f of formulairesLettre) {
    const dit = PHRASES[f.lang];
    for (const [issue, { erreur = '', message, ...services }] of Object.entries({
      'inscription enregistrée': {},
      'MailerLite en panne': { mailerlite: boom, erreur: dit.panne },
      'adresse refusée': { mailerlite: REFUS['adresse refusée (422)'][0], erreur: dit.refus },
      'adresse à confirmer': { mailerlite: inscrit('unconfirmed'), message: dit.aConfirmer },
      'bienvenue non partie': { resend: boom, message: dit.sansBienvenue },
    })) {
      const nom = `${f.nom}, ${issue}`;
      ({ mailerlite = cree, resend = envoye } = services);
      let fini;
      const lue = new Promise((ok) => (fini = ok));
      const page = ouvrirLettre(f, async (url, { body, headers }) => {
        assert.equal(url, '/api/newsletter');
        assert.ok(JSON.parse(body)._t, `${nom} : horodatage envoyé`);
        const r = await appeler(routeNewsletter, body, headers['Content-Type']);
        setTimeout(fini, 20); // le script a lu la réponse et mis la page à jour
        return r;
      });
      page._t.value = T();
      page.email.value = ABONNE;
      page.bouton.click();
      await lue;
      assert.deepEqual([page.erreur.hidden, page.erreur.textContent], [!erreur, erreur], `${nom} : message d'erreur`);
      assert.equal(page.email.value, ABONNE, `${nom} : adresse conservée`);
      if (message) {
        assert.deepEqual([page.confirmation?.hidden, page.confirmation?.textContent, page.form.style.display], [false, message, 'none'], `${nom} : phrase du serveur à la place du formulaire`);
      } else if (erreur) {
        assert.equal(page.bouton.disabled, false, `${nom} : nouvel essai possible`);
        assert.notEqual(page.form.style.display, 'none', `${nom} : formulaire toujours là`);
        assert.ok(!page.document.cookie.includes('waimia_newsletter_signed'), `${nom} : pas de cookie d'inscrit`);
        assert.ok(!page.confirmation || page.confirmation.hidden, `${nom} : pas de confirmation`);
      }
    }
  }
});

test('formulaires de la lettre : une adresse mal écrite se lit à l’écran, rien ne part', () => {
  for (const f of formulairesLettre) {
    const page = ouvrirLettre(f, () => assert.fail('aucun envoi attendu'));
    page.email.value = 'pas-une-adresse';
    page.bouton.click();
    assert.deepEqual([page.erreur.hidden, page.erreur.textContent], [false, PHRASES[f.lang].malEcrite], f.nom);
  }
});

/* ───── Envoi par le navigateur seul : aucun script n'intercepte l'envoi ───── */

const PAGE = '/ma-page';
const NAVIGATEUR = { accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8', referer: `https://waimia.com${PAGE}` };
const ROUTES = { '/api/contact': routeContact, '/api/newsletter': routeNewsletter, '/api/lead-magnet': routeLeadMagnet };
const MERCI = { '/api/contact': '/bienvenue/contact', '/api/newsletter': '/bienvenue/newsletter', '/api/lead-magnet': '/bienvenue/livre-blanc' };
const formulaires = [
  ...formulairesContact.map((f) => ({ ...f, chemin: '/api/contact' })),
  ...formulairesLettre.map((f) => ({ ...f, chemin: '/api/newsletter' })),
];
for (const [fichier, props] of [
  ['components/sections/CtaFormInline.astro', { lang: 'fr', data: { ...bande, lead_magnet: RESSOURCE } }],
  ['components/sections/CtaFormInline.astro', { lang: 'en', data: { ...bande, lead_magnet: RESSOURCE } }],
  ['components/ui/organisms/conversion/LeadCapture.astro', { slug: RESSOURCE, required: true }],
]) {
  const lang = props.lang ?? 'fr';
  formulaires.push({ nom: `${fichier} (${lang}), ressource`, lang, chemin: '/api/lead-magnet', html: await rendre(await importerAstro(fichier), props) });
}
const formulaireLettre = (lang) => formulaires.find((f) => f.chemin === '/api/newsletter' && f.lang === lang);

/** Remplit le formulaire rendu et envoie à la vraie route la requête qu'il décrit, sans exécuter un seul script. */
function envoyerSansScript(f, champs = {}, entetes = {}) {
  const { document, FormData } = new JSDOM(f.html, { url: NAVIGATEUR.referer }).window;
  const form = document.querySelector('form:has([name="email"])');
  for (const [nom, valeur] of Object.entries({ email: 'prospect@example.com', name: 'Claire Martin', phone: '06 12 34 56 78', brief: 'Un besoin réel.', ...champs })) {
    const champ = form.querySelector(`[name="${nom}"]`);
    if (champ) champ.value = valeur;
  }
  assert.deepEqual([form.method, new URL(form.action).pathname], ['post', f.chemin], `${f.nom} : l'adresse part à la route, jamais dans l'URL de la page`);
  return appeler(ROUTES[f.chemin], new URLSearchParams([...new FormData(form)]).toString(), 'application/x-www-form-urlencoded', { ...NAVIGATEUR, ...entetes });
}

/** Courte page rendue à un envoi natif : la phrase, notre adresse, le retour. Jamais du JSON. */
async function verifierPage({ nom, lang }, reponse, status, phrase, retour = PAGE) {
  assert.deepEqual([reponse.status, reponse.headers.get('content-type')], [status, 'text/html; charset=utf-8'], nom);
  const { document } = new JSDOM(await reponse.text()).window;
  assert.equal(document.documentElement.lang, lang, nom);
  assert.ok(document.body.textContent.includes(phrase), `${nom} : « ${phrase} » absente de « ${document.body.textContent} »`);
  const liens = [...document.querySelectorAll('a')].map((a) => [a.getAttribute('href'), a.textContent]);
  assert.deepEqual(liens, [[`mailto:${EQUIPE}`, EQUIPE], [retour, PHRASES[lang].retour]], nom);
}

test('envoi natif avec un horodatage valable : tout part, redirection 303 vers une page qui existe', async () => {
  for (const f of formulaires) {
    appels = [];
    const r = await envoyerSansScript(f, { _t: T() });
    assert.deepEqual([r.status, r.headers.get('location'), await r.text()], [303, MERCI[f.chemin], ''], f.nom);
    assert.ok(emails().some((e) => e.to[0] === 'prospect@example.com'), `${f.nom} : le visiteur reçoit son e-mail`);
  }
  for (const merci of Object.values(MERCI)) assert.ok(existsSync(join(ROOT, 'src/pages', `${merci}.astro`)), merci);
});

test('envoi natif, JavaScript bloqué : l’équipe reçoit contact et ressource ; la lettre dit qu’elle n’a rien enregistré', async () => {
  for (const f of formulaires) {
    appels = [];
    const r = await envoyerSansScript(f);
    if (f.chemin === '/api/contact') await verifierPage(f, r, 200, PHRASES[f.lang].contactRecu);
    else if (f.chemin === '/api/newsletter') await verifierPage(f, r, 400, PHRASES[f.lang].refus);
    else await verifierPage(f, r, 200, PHRASES[f.lang].recue);
    assert.deepEqual(emails().map((e) => [e.to[0], e.subject.split(' ')[0]]), f.chemin === '/api/newsletter' ? [] : [[EQUIPE, '[Suspect]']], f.nom);
    assert.deepEqual(abonnes(), [], f.nom);
  }
});

test('envoi natif en échec : une page lisible dans la langue du formulaire, notre adresse, un lien de retour', async () => {
  for (const f of formulaires) {
    const dit = PHRASES[f.lang];
    remettre();
    if (f.chemin === '/api/newsletter') {
      mailerlite = boom;
      await verifierPage(f, await envoyerSansScript(f, { _t: T() }), 502, dit.panne);
      [mailerlite] = REFUS['adresse refusée (422)'];
      await verifierPage(f, await envoyerSansScript(f, { _t: T() }), 422, dit.refus);
      mailerlite = inscrit('unconfirmed');
      await verifierPage(f, await envoyerSansScript(f, { _t: T() }), 200, dit.aConfirmer);
      mailerlite = cree;
      resend = boom;
      await verifierPage(f, await envoyerSansScript(f, { _t: T() }), 200, dit.sansBienvenue);
    } else {
      resend = boom;
      const echec = f.chemin === '/api/contact' ? 500 : 502;
      await verifierPage(f, await envoyerSansScript(f, { _t: T() }), echec, dit.envoi);
      await verifierPage(f, await envoyerSansScript(f), echec, dit.envoi); // l'alerte [Suspect] n'est pas partie
    }
  }
});

test('envoi natif : trop de tentatives, retour sur le site même si l’on vient d’ailleurs, robot sans JSON', async () => {
  const f = formulaireLettre('fr');
  const ailleurs = { 'x-forwarded-for': '10.9.9.9', referer: 'https://autre-site.example/page' };
  for (let i = 0; i < 5; i++) await envoyerSansScript(f, {}, ailleurs);
  await verifierPage(f, await envoyerSansScript(f, {}, ailleurs), 429, 'Trop de tentatives. Veuillez patienter.', '/');
  for (const g of formulaires) {
    const r = await envoyerSansScript(g, { _t: T(), website: 'http://spam.example' });
    assert.ok(!(await r.text()).includes('{"ok"'), `${g.nom} : pas de JSON à l'écran`);
  }
  assert.deepEqual(abonnes(), [], 'aucun robot inscrit');
});

test('/api/newsletter : sans clé Resend, personne n’est inscrit et la phrase dit où écrire, avec ou sans JavaScript', async () => {
  delete process.env.RESEND_API_KEY;
  try {
    for (const lang of LANGUES) {
      const r = await appeler(routeNewsletter, inscription({ lang }));
      assert.deepEqual([r.status, await r.json()], [503, { ok: false, code: 'email_not_configured', error: PHRASES[lang].indisponible }]);
      const f = formulaireLettre(lang);
      await verifierPage(f, await envoyerSansScript(f, { _t: T() }), 503, PHRASES[lang].indisponible);
    }
    assert.deepEqual(appels, []);
  } finally {
    process.env.RESEND_API_KEY = 're_test_factice';
  }
});

/* ───── Journaux ───── */

test('journaux : aucune adresse en clair, quel que soit le résultat', async () => {
  const email = 'prospect@example.com';
  /** Refus qui recopie l'adresse reçue, comme le font Resend et MailerLite. */
  const recopier = ({ body }) => Response.json({ message: `refusé : ${JSON.parse(body).email ?? JSON.parse(body).to}` }, { status: 422 });
  const envois = () => [
    [routeContact, { ...demande(), newsletter: true }],
    [routeContact, { ...demande(), _t: '' }],
    [routeLeadMagnet, telechargement({ email, newsletter: true })],
    [routeNewsletter, inscription({ email })],
    [routeDevis, { email, brief: 'Un besoin réel.', website: '', _t: T(), slug: 'site-web-ia', firstName: 'Claire' }],
  ];
  let lu = '';
  for (const [nom, { sans, ...services }] of Object.entries({
    'tout part': {},
    'refus de MailerLite': { mailerlite: recopier },
    'refus de Resend': { resend: recopier },
    'services injoignables': { mailerlite: coupe, resend: coupe },
    'sans audience': { sans: 'RESEND_AUDIENCE_ID' },
    'sans clé Resend': { sans: 'RESEND_API_KEY' },
  })) {
    ({ mailerlite = cree, resend = envoye } = services);
    const valeur = process.env[sans];
    if (sans) delete process.env[sans];
    try {
      const { journal } = await lireJournal(async () => {
        for (const [route, corps] of envois()) await appeler(route, corps);
      });
      assert.notEqual(journal, '', nom);
      assert.ok(!journal.includes(email), `${nom} : adresse en clair dans le journal\n${journal}`);
      lu += journal;
    } finally {
      if (sans) process.env[sans] = valeur;
    }
  }
  assert.ok(lu.includes('pro*****@example.com'), 'adresse masquée, encore reconnaissable');
});

test('masque : trois signes visibles au plus, jamais l’adresse entière, seule ou dans une phrase', async () => {
  const { maskEmail } = await import(src('lib/mask-email.ts'));
  for (const [clair, masque] of [
    ['camille@exemple.fr', 'cam****@exemple.fr'],
    ['ab@exemple.fr', 'a*@exemple.fr'],
    ['a@exemple.fr', '*@exemple.fr'],
    ['[Lead] contact · jean.dupont@exemple.fr', '[Lead] contact · jea********@exemple.fr'],
    ['{"email":"camille@exemple.fr","to":["ab@exemple.fr"]}', '{"email":"cam****@exemple.fr","to":["a*@exemple.fr"]}'],
    ['aucune adresse', 'aucune adresse'],
  ]) assert.equal(maskEmail(clair), masque);
});
