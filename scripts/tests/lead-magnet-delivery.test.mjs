/**
 * Preuve de la livraison des ressources verrouillées, SANS build et SANS e-mail réel :
 *  - faux serveur HTTP « Resend » (RESEND_API_URL) qui enregistre les corps reçus ;
 *  - le vrai code de src/lib/resend.ts, src/lib/lead-magnet-delivery.ts et src/lib/honeypot.ts
 *    est exécuté sous node (crochet de chargement : `import.meta.env` -> process.env, imports
 *    TypeScript sans extension) ;
 *  - faux PDF créé dans un dossier temporaire (jamais dans private/) ;
 *  - les deux formulaires .astro sont rendus tels quels et envoyés par leur propre script (jsdom).
 * Lancer : node --test scripts/tests/lead-magnet-delivery.test.mjs
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createRequire, registerHooks } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, relative, resolve } from 'node:path';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, existsSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { PDFDocument } from 'pdf-lib';
import { DIAG, ROI } from './fixtures/lead-tools.mjs';
import { lirePdf, lireZip, pageServie } from './_pdf.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

// Crochet de chargement partagé : extensions .ts, import.meta.env, JSON (cf _src-hooks.mjs).
import './_src-hooks.mjs';

// Aucune inscription réelle à la lettre : la clé est lue au chargement de src/lib/mailerlite.ts.
delete process.env.MAILERLITE_API_KEY;

const srcUrl = (p) => pathToFileURL(join(ROOT, 'src', p)).href;
const { processLeadMagnet } = await import(srcUrl('lib/lead-magnet-delivery.ts'));
const { sendEmail } = await import(srcUrl('lib/resend.ts'));
const { LEAD_MAGNETS, LEAD_CAPTURE_COPY, TOOL_ENTRY_COPY } = await import(srcUrl('data/conversion.ts'));

/** Faux Resend. */
let server;
let received = [];
let failNext = false;
let failAfter = null;
before(async () => {
  server = http.createServer((req, res) => {
    let data = '';
    req.on('data', (c) => (data += c));
    req.on('end', () => {
      received.push({ url: req.url, auth: req.headers.authorization, body: data ? JSON.parse(data) : null });
      if (failAfter !== null && received.filter((x) => x.url === '/emails').length > failAfter && req.url === '/emails') {
        res.writeHead(500, { 'content-type': 'application/json' });
        return res.end('{"message":"boom"}');
      }
      if (failNext) {
        failNext = false;
        res.writeHead(500, { 'content-type': 'application/json' });
        return res.end('{"message":"boom"}');
      }
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end('{"id":"fake-id"}');
    });
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  process.env.RESEND_API_URL = `http://127.0.0.1:${server.address().port}`;
  process.env.RESEND_API_KEY = 'test_key_factice';
});
after(() => server.close());

const tmp = mkdtempSync(join(tmpdir(), 'lm-test-'));
mkdirSync(join(tmp, 'private', 'telechargements'), { recursive: true });
const pdfBytes = Buffer.concat([Buffer.from('%PDF-1.4\n'), Buffer.alloc(5000, 7), Buffer.from('\n%%EOF')]);
writeFileSync(join(tmp, 'private', 'telechargements', 'faux.pdf'), pdfBytes);
after(() => rmSync(tmp, { recursive: true, force: true }));

const magnets = {
  'faux-guide': {
    title: 'Faux guide',
    path: '/ressources/outils/faux-guide',
    attachments: [{ file: 'private/telechargements/faux.pdf', filename: 'faux-guide.pdf' }],
  },
  'faux-absent': {
    title: 'Fichier absent',
    path: '/ressources/outils/faux-absent',
    attachments: [{ file: 'private/telechargements/absent.pdf', filename: 'absent.pdf' }],
  },
  'sans-fichier': { title: 'Sans fichier', path: '/x' },
};
const deps = { magnets, baseDirs: [tmp] };
const good = { firstName: 'Claire', lastName: 'Martin', email: 'visiteur@example.com', slug: 'faux-guide', lang: 'fr', website: '', _t: String(Date.now() - 60_000) };
const reset = () => {
  received = [];
  delete process.env.RELANCE_SECRET;
  process.env.RESEND_API_KEY = 'test_key_factice';
};

test('pièce jointe base64 présente, bon filename, bonne taille, aucun lien public', async () => {
  reset();
  const r = await processLeadMagnet(good, deps);
  assert.equal(r.status, 200);
  assert.equal(r.body.ok, true);
  assert.equal(r.body.attached, true);
  const toVisitor = received.find((x) => x.body.to?.[0] === 'visiteur@example.com');
  assert.ok(toVisitor, 'e-mail au visiteur envoyé');
  assert.equal(toVisitor.auth, 'Bearer test_key_factice');
  assert.equal(toVisitor.body.attachments.length, 1);
  const att = toVisitor.body.attachments[0];
  assert.equal(att.filename, 'faux-guide.pdf');
  assert.equal(Buffer.from(att.content, 'base64').length, pdfBytes.length);
  assert.deepEqual(Buffer.from(att.content, 'base64'), pdfBytes);
  assert.ok(!toVisitor.body.html.includes('/telechargements/'), 'aucune URL de fichier dans le HTML');
  assert.ok(toVisitor.body.html.includes('pièce jointe'));
  assert.equal(received.length, 2, 'visiteur + alerte interne');
  const internal = received.find((x) => x !== toVisitor);
  assert.equal(internal.body.attachments, undefined, "l'alerte interne n'embarque pas le fichier");
});

test('ressource sans fichier : e-mail sans pièce jointe', async () => {
  reset();
  const r = await processLeadMagnet({ ...good, slug: 'sans-fichier' }, deps);
  assert.equal(r.status, 200);
  assert.equal(received.find((x) => x.body.to?.[0] === 'visiteur@example.com').body.attachments, undefined);
});

test('provenance : lignes dans l’alerte interne ; provenance mal formée ignorée sans bloquer', async () => {
  reset();
  const source = { landing: '/ressources/guides/claude-pme', entry: 'google.com', prev: '/services/agents-ia' };
  const r = await processLeadMagnet({ ...good, source }, { ...deps, page: '/ressources/outils/faux-guide' });
  assert.equal(r.status, 200);
  const internal = received.find((x) => x.body.to?.[0] !== 'visiteur@example.com');
  for (const s of ['Venu de', 'google.com', 'arriv', '/ressources/guides/claude-pme', 'Page précédente', '/services/agents-ia', 'Page du formulaire', '/ressources/outils/faux-guide']) {
    assert.ok(internal.body.html.includes(s), `alerte interne sans « ${s} »`);
  }
  const toVisitor = received.find((x) => x.body.to?.[0] === 'visiteur@example.com');
  assert.ok(!toVisitor.body.html.includes('/services/agents-ia'), 'la provenance ne part jamais chez le visiteur');

  reset();
  const bad = await processLeadMagnet({ ...good, source: { landing: 'javascript:alert(1)', entry: '<b>x</b>', prev: 42 } }, deps);
  assert.equal(bad.status, 200, 'une provenance mal formée ne bloque pas la demande');
  const internal2 = received.find((x) => x.body.to?.[0] !== 'visiteur@example.com');
  assert.ok(!internal2.body.html.includes('Venu de'), 'provenance mal formée ignorée');
  assert.ok(!internal2.body.html.includes('javascript:'), 'aucune valeur mal formée recopiée');

  reset();
  const junk = await processLeadMagnet({ ...good, source: 'pas un objet' }, deps);
  assert.equal(junk.status, 200, 'une provenance qui n’est pas un objet ne bloque pas non plus');
});

test('refererPath : même hôte seulement, sans requête ni fragment', async () => {
  const { refererPath } = await import(srcUrl('lib/lead-source.ts'));
  const req = (ref) => new Request('https://waimia.com/api/contact', { method: 'POST', headers: ref ? { referer: ref } : {} });
  assert.equal(refererPath(req('https://waimia.com/services/agents-ia?utm_source=x#rdv')), '/services/agents-ia');
  assert.equal(refererPath(req('https://autre-site.fr/services/agents-ia')), undefined, 'autre hôte ignoré');
  assert.equal(refererPath(req('pas une url')), undefined);
  assert.equal(refererPath(req()), undefined);
});

test('503 email_not_configured sans clé Resend, aucun appel réseau', async () => {
  reset();
  delete process.env.RESEND_API_KEY;
  const r = await processLeadMagnet(good, deps);
  assert.equal(r.status, 503);
  assert.equal(r.body.code, 'email_not_configured');
  assert.equal(received.length, 0);
  process.env.RESEND_API_KEY = 'test_key_factice';
});

test('503 resource_unavailable si le fichier manque, sans révéler de chemin, rien envoyé', async () => {
  reset();
  const logs = [];
  const orig = console.error;
  console.error = (...a) => logs.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '));
  let r;
  try {
    r = await processLeadMagnet({ ...good, slug: 'faux-absent' }, deps);
  } finally {
    console.error = orig;
  }
  assert.equal(r.status, 503);
  assert.equal(r.body.code, 'resource_unavailable');
  assert.ok(!JSON.stringify(r.body).includes('private'), 'pas de chemin dans la réponse');
  assert.ok(!JSON.stringify(r.body).includes('absent.pdf'));
  assert.ok(logs.some((l) => l.includes('resource_unavailable') && l.includes('absent.pdf')), 'chemin dans le log serveur');
  assert.equal(received.length, 0);
});

test('502 send_failed si Resend échoue (pas de faux succès)', async () => {
  reset();
  failNext = true;
  const orig = console.error;
  console.error = () => {};
  let r;
  try {
    r = await processLeadMagnet(good, deps);
  } finally {
    console.error = orig;
  }
  assert.equal(r.status, 502);
  assert.equal(r.body.code, 'send_failed');
});

test('slug inconnu rejeté (y compris propriété héritée) ; e-mail invalide rejeté', async () => {
  reset();
  for (const slug of ['inconnu', 'constructor', '__proto__', 'toString']) {
    const r = await processLeadMagnet({ ...good, slug }, deps);
    assert.equal(r.status, 400, slug);
    assert.equal(r.body.code, 'unknown_resource', slug);
  }
  const bad = await processLeadMagnet({ ...good, email: 'pas-un-email' }, deps);
  assert.equal(bad.status, 400);
  assert.equal(bad.body.code, 'invalid_email');
  assert.equal(received.length, 0);
});

test('honeypot : faux succès identique, rien au visiteur, aucun fichier lu, alerte [Suspect] à l’équipe', async () => {
  reset();
  const ok = await processLeadMagnet(good, deps);
  const before = received.length;
  received = [];
  // Espion sur la lecture de fichiers : baseDirs piégé qui lèverait si on le parcourait.
  let touched = false;
  const trapDirs = new Proxy([], { get(t, k) { touched = true; return Reflect.get(t, k); } });
  const bot = await processLeadMagnet({ ...good, website: 'http://spam.example' }, { magnets, baseDirs: trapDirs });
  const botUnknown = await processLeadMagnet({ ...good, slug: 'nimporte', email: 'x', website: 'x' }, deps);
  assert.equal(bot.status, 200);
  assert.deepEqual(Object.keys(bot.body), ['ok']);
  assert.equal(bot.body.ok, true);
  assert.equal(botUnknown.status, 200);
  assert.equal(botUnknown.body.ok, true);
  assert.equal(touched, false, 'aucune racine de fichiers consultée');
  assert.equal(received.length, 2, 'une alerte [Suspect] par demande écartée');
  for (const r of received) {
    assert.ok(r.body.subject.startsWith('[Suspect] lead-magnet'), r.body.subject);
    assert.notEqual(r.body.to[0], good.email, 'rien ne part chez le visiteur');
    assert.ok(r.body.subject.includes('champ piège'), 'la raison est dans l’objet');
  }
  assert.equal(ok.status, bot.status, 'même statut que le succès');
  assert.ok(before > 0);
});

test('délai minimal et horodatage absent : faux succès, alerte [Suspect], rien au visiteur', async () => {
  reset();
  const now = Date.now();
  const fast = await processLeadMagnet({ ...good, _t: String(now - 500) }, { ...deps, now });
  assert.equal(fast.status, 200);
  assert.deepEqual(Object.keys(fast.body), ['ok']);
  assert.equal(received.length, 1);
  assert.ok(received[0].body.subject.includes('moins de 2 s'), received[0].body.subject);
  assert.notEqual(received[0].body.to[0], good.email);
  received = [];
  const slow = await processLeadMagnet({ ...good, _t: String(now - 5000) }, { ...deps, now });
  assert.equal(slow.body.delivered, true);
  received = [];
  const { _t, ...sansT } = good;
  const noT = await processLeadMagnet(sansT, deps);
  assert.deepEqual(noT.body, { ok: true }, 'sans horodatage : faux succès, rien livré');
  assert.equal(received.length, 1, 'mais une alerte [Suspect] à l’équipe');
  assert.ok(received[0].body.subject.includes('horodatage absent'), received[0].body.subject);
  assert.equal(received[0].body.reply_to, good.email, 'répondre au suspect reste possible');
});

test('sendEmail : attachments ajoutés au corps JSON, absents sinon', async () => {
  reset();
  await sendEmail({ to: 'a@example.com', subject: 's', html: '<p>x</p>', attachments: [{ filename: 'f.pdf', content: 'QUJD' }] });
  await sendEmail({ to: 'a@example.com', subject: 's', html: '<p>x</p>' });
  assert.deepEqual(received[0].body.attachments, [{ filename: 'f.pdf', content: 'QUJD' }]);
  assert.equal('attachments' in received[1].body, false);
});

test('registre réel : le PDF de la checklist expédié est lisible et envoyé tel quel', async () => {
  reset();
  const real = join(ROOT, 'private', 'telechargements', 'checklist-90-jours-claude-pme-waimia.pdf');
  assert.ok(existsSync(real), 'PDF présent hors public/');
  assert.ok(!existsSync(join(ROOT, 'public', 'telechargements', 'checklist-90-jours-claude-pme-waimia.pdf')), 'plus de copie publique');
  const r = await processLeadMagnet({ ...good, slug: 'checklist-90-jours-claude' }, { baseDirs: [ROOT] });
  assert.equal(r.status, 200);
  const att = received.find((x) => x.body.to?.[0] === 'visiteur@example.com').body.attachments[0];
  assert.deepEqual(Buffer.from(att.content, 'base64'), readFileSync(real));
  // les slugs du cluster sont enregistrés avec les bons noms de fichiers
  for (const slug of ['checklist-90-jours-claude', 'charte-ia-entreprise', 'guide-achat-claude-pme', 'grille-audit-site-internet', 'pack-skills-claude-pme', 'kit-conformite-claude-entreprise',
    'grille-cadrage-agent-ia', 'modele-cahier-des-charges-application-metier', 'checklist-systeme-commercial-automatise', 'modele-tableau-de-bord-pme', 'plan-montee-en-competence-ia-equipe', 'grille-audit-visibilite-ia-geo']) {
    assert.ok(LEAD_MAGNETS[slug]?.attachments?.length, slug);
  }
  assert.deepEqual(LEAD_MAGNETS['pack-skills-claude-pme'].attachments.map((a) => a.filename), ['pack-skills-claude-pme.pdf', 'pack-skills-claude-pme.zip']);
});

test('isBotSubmission : champ piège, horodatage, cas neutres', async () => {
  const { isBotSubmission } = await import(srcUrl('lib/honeypot.ts'));
  const now = 1_800_000_000_000;
  assert.equal(isBotSubmission({ website: 'x' }, now), true);
  assert.equal(isBotSubmission({ website: '   ' }, now), false);
  assert.equal(isBotSubmission({ website: '' }, now), false);
  assert.equal(isBotSubmission({ _t: String(now - 1999) }, now), true);
  assert.equal(isBotSubmission({ _t: now - 100 }, now), true);
  assert.equal(isBotSubmission({ _t: String(now - 2000) }, now), false);
  assert.equal(isBotSubmission({ _t: '' }, now), false);
  assert.equal(isBotSubmission({ _t: String(now + 60_000) }, now), false, 'horloge cliente en avance : pas de conclusion');
  assert.equal(isBotSubmission(null, now), false);
});

const T = () => String(Date.now() - 60_000);
const post = (url, body) =>
  new Request(`http://localhost${url}`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-forwarded-for': `10.0.0.${Math.floor(Math.random() * 250)}` }, body: JSON.stringify(body) });

test('endpoints newsletter, contact : champ piège ou envoi trop rapide, rien au robot ; [Suspect] à l’équipe pour contact, refus lisible pour la lettre', async () => {
  reset();
  for (const [name, status, ok] of [['newsletter', 400, false], ['contact', 200, true]]) {
    const { ALL } = await import(srcUrl(`pages/api/${name}.ts`));
    for (const suspect of [{ website: 'http://spam' }, { _t: String(Date.now() - 100) }]) {
      const res = await ALL({ request: post(`/api/${name}`, { email: 'bot@example.com', name: 'x', brief: 'y', slug: 'z', ...suspect }) });
      assert.deepEqual([res.status, (await res.json()).ok], [status, ok], `${name}, ${Object.keys(suspect)}`);
    }
  }
  assert.equal(received.length, 2, 'deux alertes [Suspect] pour contact, aucune pour la newsletter');
  for (const r of received) {
    assert.ok(/^\[Suspect\] contact · bot@example\.com · /.test(r.body.subject), r.body.subject);
    assert.notEqual(r.body.to[0], 'bot@example.com', 'rien ne part chez le robot');
  }
});

test('endpoint contact : la provenance et la page du formulaire arrivent dans l’alerte interne', async () => {
  reset();
  const { ALL } = await import(srcUrl('pages/api/contact.ts'));
  const req = post('/api/contact', {
    email: 'prospect@example.com', name: 'Prospect Test', brief: 'Un besoin réel.', phone: '06 12 34 56 78', _t: T(),
    source: { landing: '/ressources/guides/claude-pme', entry: 'google.com', prev: '/services/agents-ia' },
  });
  req.headers.set('referer', 'http://localhost/contact?offer=audit-ia-pme');
  const res = await ALL({ request: req });
  assert.equal(res.status, 200);
  const internal = received.find((x) => x.body.to?.[0] !== 'prospect@example.com');
  assert.ok(internal, 'alerte interne envoyée');
  assert.ok(internal.body.subject.startsWith('[Lead] '), 'une vraie demande reste un [Lead]');
  assert.equal(internal.body.reply_to, 'prospect@example.com', 'Répondre écrit directement au prospect');
  for (const s of ['google.com', '/ressources/guides/claude-pme', '/services/agents-ia', 'Page du formulaire', '/contact']) {
    assert.ok(internal.body.html.includes(s), `alerte interne sans « ${s} »`);
  }
  const toProspect = received.find((x) => x.body.to?.[0] === 'prospect@example.com');
  assert.ok(!toProspect.body.html.includes('google.com'), 'la provenance ne part jamais chez le prospect');
});

test('endpoint contact : un téléphone donné est contrôlé et arrive dans l’alerte interne', async () => {
  const { ALL } = await import(srcUrl('pages/api/contact.ts'));
  const base = { email: 'prospect@example.com', name: 'Prospect Test', brief: 'Un besoin réel.', _t: T() };
  for (const phone of ['abc', '12345', '0612345678901234567']) {
    reset();
    const res = await ALL({ request: post('/api/contact', { ...base, phone }) });
    assert.equal(res.status, 400, `phone=${JSON.stringify(phone)} doit être refusé`);
    const body = await res.json();
    assert.deepEqual(body.fields, ['phone'], 'seul le champ téléphone est signalé');
    assert.equal(received.length, 0, 'aucun e-mail si le téléphone est invalide');
  }
  reset();
  const ok = await ALL({ request: post('/api/contact', { ...base, phone: '+33 6 12 34 56 78' }) });
  assert.equal(ok.status, 200);
  const internal = received.find((x) => x.body.to?.[0] !== 'prospect@example.com');
  assert.ok(internal.body.html.includes('+33 6 12 34 56 78'), 'alerte interne sans le téléphone');
  const toProspect = received.find((x) => x.body.to?.[0] === 'prospect@example.com');
  assert.ok(!toProspect.body.html.includes('+33 6 12 34 56 78'), 'le téléphone ne revient pas dans la confirmation');
});

test('endpoint contact : un e-mail suffit, et la tâche choisie suit la demande', async () => {
  const { ALL } = await import(srcUrl('pages/api/contact.ts'));
  const lire = async (corps) => {
    reset();
    const res = await ALL({ request: post('/api/contact', { email: 'prospect@example.com', _t: T(), ...corps }) });
    assert.equal(res.status, 200, JSON.stringify(corps));
    assert.equal((await res.json()).redirect, '/bienvenue/contact');
    return [received.find((x) => x.body.to?.[0] !== 'prospect@example.com').body, received.find((x) => x.body.to?.[0] === 'prospect@example.com').body];
  };
  // Champs vides : ce que poste un navigateur sans JavaScript.
  const [alerte, accuse] = await lire({ company: 'Atelier Test', name: '', phone: '', brief: '', tache: 'Relancer les devis' });
  assert.ok(alerte.html.includes('Atelier Test') && alerte.html.includes('Point de départ choisi') && alerte.html.includes('Relancer les devis'));
  assert.ok(!alerte.html.includes('Téléphone') && !alerte.html.includes('undefined'), 'aucune ligne vide dans l’alerte');
  assert.ok(accuse.html.includes('Votre point de départ') && accuse.html.includes('Votre demande est arrivée'));
  assert.ok(!accuse.html.includes('Votre message') && !/undefined|«  »/.test(accuse.html), 'pas de citation vide');
  // Sans tâche ni message, l'accusé tient encore debout, et demande de quoi il s'agit.
  const [, nu] = await lire({});
  assert.ok(/En une ligne, de quoi s.agit-il\s\?/.test(nu.text) && !/undefined|point de départ|Votre message/.test(nu.html), nu.text);
});

test('endpoint lead-magnet (route Astro) : honeypot et slug inconnu', async () => {
  reset();
  const { ALL } = await import(srcUrl('pages/api/lead-magnet.ts'));
  const res = await ALL({ request: post('/api/lead-magnet', { email: 'bot@example.com', slug: 'checklist-90-jours-claude', website: 'x' }) });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(received.length, 1, 'une alerte [Suspect], rien au robot');
  assert.notEqual(received[0].body.to[0], 'bot@example.com');
  const unknown = await ALL({ request: post('/api/lead-magnet', { firstName: 'Ok', lastName: 'Test', email: 'ok@example.com', slug: 'nope', _t: T() }) });
  assert.equal(unknown.status, 400);
  assert.equal((await unknown.json()).code, 'unknown_resource');
});

test('newsletter sans clé Resend : 503 honnête (plus de faux succès)', async () => {
  reset();
  delete process.env.RESEND_API_KEY;
  const { ALL } = await import(srcUrl('pages/api/newsletter.ts'));
  const orig = console.error;
  console.error = () => {};
  let res;
  try {
    res = await ALL({ request: post('/api/newsletter', { email: 'vrai@example.com', _t: T() }) });
  } finally {
    console.error = orig;
  }
  assert.equal(res.status, 503);
  assert.equal((await res.json()).code, 'email_not_configured');
  process.env.RESEND_API_KEY = 'test_key_factice';
});

test('newsletter sans clé MailerLite : 503 honnête, aucun e-mail de bienvenue, l’équipe prévenue, adresse masquée dans le journal', async (t) => {
  reset();
  const journal = [];
  for (const m of ['warn', 'error']) t.mock.method(console, m, (...a) => journal.push(JSON.stringify(a)));
  const { ALL } = await import(srcUrl('pages/api/newsletter.ts'));
  const res = await ALL({ request: post('/api/newsletter', { email: 'vrai@example.com', _t: T() }) });
  assert.equal(res.status, 503);
  assert.equal((await res.json()).code, 'newsletter_not_configured');
  assert.equal(received.length, 1);
  assert.notEqual(received[0].body.to[0], 'vrai@example.com', 'rien ne part chez le visiteur');
  assert.match(received[0].body.html, /clé MailerLite absente/);
  assert.match(journal.join(), /vra\*@example\.com/);
  assert.doesNotMatch(journal.join(), /vrai@example\.com/);
});

test('contact et ressource, case cochée sans clé MailerLite : la demande arrive, l’équipe reçoit l’adresse à inscrire', async () => {
  const { ALL } = await import(srcUrl('pages/api/contact.ts'));
  const contact = async () => (await ALL({ request: post('/api/contact', { email: good.email, name: 'Claire Martin', brief: 'Un besoin réel.', phone: '06 12 34 56 78', newsletter: true, _t: T() }) })).status;
  const livraison = async () => (await processLeadMagnet({ ...good, newsletter: true }, deps)).status;
  for (const [origine, envoyer] of [['formulaire de contact', contact], ['ressource faux-guide', livraison]]) {
    reset();
    assert.equal(await envoyer(), 200, origine);
    assert.equal(received.length, 3, `${origine} : visiteur, alerte interne, adresse à inscrire`);
    const { subject, html } = received[2].body;
    assert.match(subject, /^Lettre\s: à inscrire à la main · visiteur@example\.com$/);
    for (const s of [origine, 'clé MailerLite absente', 'Claire']) assert.ok(html.includes(s), `${origine} : « ${s} » dans l'alerte`);
  }
});

test('slug d’outil sans result : 400 invalid_result, rien envoyé, même avec headline et summary clients', async () => {
  reset();
  const toolMagnets = { ...magnets, 'calculateur-roi-ia': { title: 'Estimation', path: '/ressources/outils/calculateur-roi-ia' } };
  const r = await processLeadMagnet(
    { ...good, slug: 'calculateur-roi-ia', headline: 'FAUX', summary: [{ label: 'Faux', value: 'FAUX' }] },
    { ...deps, magnets: toolMagnets },
  );
  assert.equal(r.status, 400);
  assert.equal(r.body.code, 'invalid_result');
  assert.equal(received.length, 0);
});

// Formulaire à deux champs (décision D31, 3 décembre 2026, qui remplace l'identité obligatoire du
// 15 novembre) : e-mail obligatoire, entreprise facultative, aucune adresse personnelle bloquée.
test('deux champs : e-mail seul accepté, adresse Gmail acceptée, alerte et objet sans nom', async () => {
  reset();
  const { firstName, lastName, ...deuxChamps } = good;
  const seul = await processLeadMagnet(deuxChamps, deps);
  assert.equal(seul.status, 200, 'e-mail seul accepté (ni prénom, ni nom, ni téléphone)');
  const internal = received.find((x) => x.body.to?.[0] !== 'visiteur@example.com');
  assert.equal(internal.body.subject, '[Lead] faux-guide · visiteur@example.com', 'objet sans nom ni « undefined »');
  assert.ok(!internal.body.html.includes('undefined'), 'alerte interne sans « undefined »');
  reset();
  const perso = await processLeadMagnet({ ...deuxChamps, email: 'claire.martin@gmail.com', company: 'Atelier Durand' }, deps);
  assert.equal(perso.status, 200, 'adresse personnelle acceptée, aucun blocage');
  const alerte = received.find((x) => x.body.to?.[0] !== 'claire.martin@gmail.com');
  assert.ok(alerte.body.html.includes('Atelier Durand'), 'entreprise transmise à l’alerte interne');
  assert.ok(received.some((x) => x.body.to?.[0] === 'claire.martin@gmail.com'), 'le fichier part vers l’adresse Gmail');
});

test('deux champs : entreprise trop longue → 400 invalid_fields [company] ; e-mail invalide garde son code', async () => {
  reset();
  const { firstName, lastName, ...deuxChamps } = good;
  const long = await processLeadMagnet({ ...deuxChamps, company: 'x'.repeat(101) }, deps);
  assert.equal(long.status, 400);
  assert.equal(long.body.code, 'invalid_fields');
  assert.deepEqual(long.body.fields, ['company']);
  const bad = await processLeadMagnet({ ...deuxChamps, email: 'pas-un-email' }, deps);
  assert.equal(bad.body.code, 'invalid_email');
  assert.equal(received.length, 0, 'rien envoyé');
});

test('page en cache : prénom, nom vides ou fournis restent acceptés (compatibilité)', async () => {
  reset();
  const blanc = await processLeadMagnet({ ...good, firstName: '   ', lastName: '' }, deps);
  assert.equal(blanc.status, 200, 'champs d’identité vides tolérés');
  reset();
  const ancien = await processLeadMagnet(good, deps);
  assert.equal(ancien.status, 200, 'ancien formulaire (prénom et nom) toujours accepté');
});

test('téléphone facultatif : vide accepté, invalide refusé ; entreprise facultative', async () => {
  reset();
  const vide = await processLeadMagnet({ ...good, phone: '', company: '' }, deps);
  assert.equal(vide.status, 200, 'téléphone et entreprise vides acceptés');
  reset();
  for (const phone of ['123', 'appelez-moi', '06 12 34 56 78 90 12 34 56']) {
    const r = await processLeadMagnet({ ...good, phone }, deps);
    assert.equal(r.status, 400, `téléphone « ${phone} » refusé`);
    assert.deepEqual(r.body.fields, ['phone']);
  }
  assert.equal(received.length, 0);
});

test('alerte interne : nom en tête, téléphone cliquable, entreprise, objet avec le nom ; rien de tout ça chez le visiteur', async () => {
  reset();
  const r = await processLeadMagnet({ ...good, firstName: ' Claire ', phone: '+33 6 12 34 56 78', company: 'Atelier Durand' }, deps);
  assert.equal(r.status, 200);
  const internal = received.find((x) => x.body.to?.[0] !== 'visiteur@example.com');
  assert.equal(internal.body.subject, '[Lead] faux-guide · Claire Martin · visiteur@example.com');
  for (const s of ['Claire Martin', 'href="tel:+33612345678"', '+33 6 12 34 56 78', 'Atelier Durand', 'mailto:visiteur@example.com']) {
    assert.ok(internal.body.html.includes(s), `alerte interne sans « ${s} »`);
  }
  const toVisitor = received.find((x) => x.body.to?.[0] === 'visiteur@example.com');
  assert.ok(!toVisitor.body.html.includes('+33 6 12 34 56 78'), 'le téléphone ne part jamais chez le visiteur');
});

test('identité échappée dans l’alerte interne (HTML et retours à la ligne dans l’objet)', async () => {
  reset();
  const r = await processLeadMagnet({ ...good, firstName: '<b>Eve</b>', lastName: 'X\r\nBcc: a@b.c' }, deps);
  assert.equal(r.status, 200);
  const internal = received.find((x) => x.body.to?.[0] !== 'visiteur@example.com');
  assert.ok(!internal.body.html.includes('<b>Eve</b>'), 'HTML du prénom échappé');
  assert.ok(internal.body.html.includes('&lt;b&gt;Eve&lt;/b&gt;'));
  assert.ok(!/[\r\n]/.test(internal.body.subject), 'aucun retour à la ligne dans l’objet');
});

test('revue PR 189 : lien tel: sans « (0) », objet sans caractère de contrôle ni inversion bidi', async () => {
  reset();
  const r = await processLeadMagnet({ ...good, phone: '+33 (0)6 12 34 56 78', lastName: 'Martin\u0000\u202Etxt.exe' }, deps);
  assert.equal(r.status, 200);
  const internal = received.find((x) => x.body.to?.[0] !== 'visiteur@example.com');
  assert.ok(internal.body.html.includes('href="tel:+33612345678"'), 'le « (0) » n’est pas composé');
  assert.ok(!/[\u0000-\u001F\u202A-\u202E]/.test(internal.body.subject), 'objet sans contrôle ni bidi');
});

test('alerte [Suspect] : champs échappés, objet sans caractère de contrôle, raison lisible', async () => {
  reset();
  const { sendSuspectAlert } = await import(srcUrl('lib/suspect-alert.ts'));
  await sendSuspectAlert('contact', { email: 'x@example.com\r\nBcc: autre@example.com', brief: '<script>alert(1)</script>', website: 'http://spam' });
  assert.equal(received.length, 1);
  const { subject, html, reply_to } = received[0].body;
  assert.ok(!/[\r\n]/.test(subject), 'objet sur une ligne');
  assert.ok(!html.includes('<script>'), 'HTML échappé');
  assert.ok(html.includes('champ piège rempli'), 'raison dans le corps');
  assert.notEqual(reply_to, 'x@example.com\r\nBcc: autre@example.com', 'adresse invalide jamais en Répondre à');
  const { botReason } = await import(srcUrl('lib/honeypot.ts'));
  assert.equal(botReason({ _t: T() }), null);
  assert.match(botReason({}), /horodatage absent/);
});

// ───── Relance personnelle J+3 (lot S92) ─────
const SECRET = 'secret-de-test-relance-0123456789';
const { verifyRelanceSignature, signRelanceId } = await import(srcUrl('lib/relance.ts'));
const refusRoute = await import(srcUrl('pages/api/relance/refus.ts'));
// La route est servie par `ALL` (bogue @astrojs/vercel@10) : tout passe par l'aiguillage sur la méthode.
const refusGet = (qs) => refusRoute.ALL({ request: new Request(`https://waimia.com/api/relance/refus?${qs}`), url: new URL(`https://waimia.com/api/relance/refus?${qs}`) });
const refusReq = (qs) => {
  const body = new URLSearchParams(qs);
  return refusRoute.ALL({ request: new Request('https://waimia.com/api/relance/refus', { method: 'POST', body, headers: { 'content-type': 'application/x-www-form-urlencoded' } }) });
};
const planned = () => received.filter((x) => x.url === '/emails' && x.body.scheduled_at);
const auVisiteur = (email = good.email) => received.filter((x) => x.url === '/emails' && x.body.to?.[0] === email);

test('relance J+3 : planifiée à +3 jours après succès, lien de refus signé et vérifiable dans l’e-mail de livraison', async () => {
  reset();
  process.env.RELANCE_SECRET = SECRET;
  const now = Date.now();
  const r = await processLeadMagnet(good, { ...deps, now });
  assert.equal(r.status, 200);
  assert.equal(r.body.relance, true);
  const [rel] = planned();
  assert.ok(rel, 'relance planifiée');
  assert.equal(rel.body.to[0], 'visiteur@example.com');
  assert.equal(new Date(rel.body.scheduled_at).getTime(), now + 3 * 24 * 3600 * 1000);
  assert.match(rel.body.headers['List-Unsubscribe'], /^<mailto:.+>$/);
  assert.ok(!rel.body.attachments, 'la relance ne porte aucun fichier');
  assert.equal((rel.body.html.match(/\?/g) || []).length >= 1, true);
  const delivery = received.find((x) => x.body.to?.[0] === 'visiteur@example.com' && !x.body.scheduled_at);
  const m = delivery.body.html.match(/api\/relance\/refus\?id=([^&"]+)&amp;sig=([0-9a-f]{64})|api\/relance\/refus\?id=([^&"]+)&sig=([0-9a-f]{64})/);
  assert.ok(m, 'lien de refus dans la livraison');
  const id = m[1] ?? m[3];
  const sig = m[2] ?? m[4];
  assert.equal(id, 'fake-id');
  assert.ok(verifyRelanceSignature(id, sig));
  assert.ok(!verifyRelanceSignature(id, sig.replace(/.$/, sig.endsWith('0') ? '1' : '0')));
  assert.ok(delivery.body.html.includes('refuser en un clic'));
  assert.ok(!received.some((x) => /cancel/.test(x.url)), 'rien annulé en cas de succès');
});

test('relance J+3 : ni planification ni lien sans secret', async () => {
  reset();
  delete process.env.RELANCE_SECRET;
  const r = await processLeadMagnet(good, deps);
  assert.equal(r.status, 200);
  assert.equal(r.body.relance, false);
  assert.equal(planned().length, 0);
  assert.ok(!received.some((x) => (x.body?.html ?? '').includes('relance/refus')));
});

test('relance J+3 : absente en faux succès anti-bot', async () => {
  reset();
  process.env.RELANCE_SECRET = SECRET;
  const r = await processLeadMagnet({ ...good, website: 'http://spam.example' }, deps);
  assert.equal(r.status, 200);
  assert.equal(planned().length, 0);
  assert.ok(!received.some((x) => x.body.to?.[0] === 'visiteur@example.com'));
});

test('relance J+3 : annulée si la livraison échoue', async () => {
  reset();
  process.env.RELANCE_SECRET = SECRET;
  const r = await processLeadMagnet({ ...good, slug: 'faux-absent' }, deps);
  assert.equal(r.status, 503);
  assert.equal(planned().length, 0, 'fichier absent : rien planifié');

  reset();
  process.env.RELANCE_SECRET = SECRET;
  failAfter = 1; // la relance (1re requête) passe, la livraison (2e) échoue
  const f = await processLeadMagnet(good, deps);
  failAfter = null;
  assert.equal(f.status, 502);
  assert.equal(planned().length, 1);
  assert.deepEqual(received.filter((x) => /cancel/.test(x.url)).map((x) => x.url), ['/emails/fake-id/cancel'], 'relance annulée');
});

test('endpoint de refus : signature fausse ou absente refusée sans appel Resend ; signature valide annule', async () => {
  reset();
  process.env.RELANCE_SECRET = SECRET;
  const bad = await refusReq('id=fake-id&sig=' + 'a'.repeat(64));
  assert.equal(bad.status, 400);
  assert.equal((await refusReq('id=fake-id')).status, 400);
  assert.equal((await refusReq('sig=' + 'a'.repeat(64))).status, 400);
  assert.equal(received.filter((x) => /cancel/.test(x.url)).length, 0, 'aucun appel Resend sur signature fausse');
  const body = await bad.text();
  assert.ok(!body.includes(SECRET) && !body.includes('fake-id'), 'aucune fuite');

  // GET (ouverture du lien, y compris par un scanner de messagerie) : confirmation, AUCUNE annulation.
  const confirm = await refusGet(`id=fake-id&sig=${signRelanceId('fake-id')}`);
  assert.equal(confirm.status, 200);
  assert.ok((await confirm.text()).includes('method="post"'), 'bouton de confirmation');
  assert.equal(received.filter((x) => /cancel/.test(x.url)).length, 0, 'GET n’annule rien');
  assert.equal((await refusGet('id=fake-id&sig=' + 'a'.repeat(64))).status, 400);

  const ok = await refusReq(`id=fake-id&sig=${signRelanceId('fake-id')}`);
  assert.equal(ok.status, 200);
  const cancels = received.filter((x) => /cancel/.test(x.url));
  assert.equal(cancels.length, 1);
  assert.equal(cancels[0].url, '/emails/fake-id/cancel');
  assert.equal(cancels[0].auth, 'Bearer test_key_factice');

  delete process.env.RELANCE_SECRET;
  assert.equal((await refusReq(`id=fake-id&sig=${'a'.repeat(64)}`)).status, 400, 'sans secret : tout est refusé');
});

test('route de refus : seule `ALL` est exportée, GET et POST servis, OPTIONS 204, autre méthode 405 avec Allow', async () => {
  assert.equal(typeof refusRoute.ALL, 'function');
  assert.equal(refusRoute.GET, undefined, 'GET nommé exclu du bundle Vercel');
  assert.equal(refusRoute.POST, undefined, 'POST nommé exclu du bundle Vercel');
  reset();
  process.env.RELANCE_SECRET = SECRET;
  const q = `id=fake-id&sig=${signRelanceId('fake-id')}`;
  assert.equal((await refusGet(q)).status, 200, 'GET servi');
  assert.equal((await refusReq(q)).status, 200, 'POST servi');
  const call = (method) => refusRoute.ALL({ request: new Request('https://waimia.com/api/relance/refus?' + q, { method }), url: new URL('https://waimia.com/api/relance/refus?' + q) });
  const opt = await call('OPTIONS');
  assert.equal(opt.status, 204);
  for (const m of ['PUT', 'DELETE', 'PATCH']) {
    const r = await call(m);
    assert.equal(r.status, 405, m);
    assert.equal(r.headers.get('allow'), 'GET, POST, OPTIONS');
  }
  delete process.env.RELANCE_SECRET;
});

test('page de refus : « Rien d’autre » retiré, lettre de Waimia indépendante, version EN selon lang', async () => {
  reset();
  process.env.RELANCE_SECRET = SECRET;
  const sig = signRelanceId('fake-id');
  const fr = await (await refusReq(`id=fake-id&sig=${sig}`)).text();
  assert.ok(!fr.includes('Rien d'), 'plus de « Rien d’autre ne vous sera envoyé »');
  assert.ok(fr.includes('La lettre de Waimia, si vous l&#39;avez demandée') || fr.includes("La lettre de Waimia, si vous l'avez demandée, reste indépendante."));
  const en = await refusReq(`id=fake-id&sig=${sig}&lang=en`);
  const enHtml = await en.text();
  assert.match(enHtml, /<html lang="en">/);
  assert.match(enHtml, /Waimia newsletter, if you asked for it, is independent/);
  const enGet = await (await refusGet(`id=fake-id&sig=${sig}&lang=en`)).text();
  assert.match(enGet, /name="lang" value="en"/, 'la langue survit au bouton de confirmation');
  // Le lien de refus porte lang=en seulement pour une demande en anglais.
  reset();
  process.env.RELANCE_SECRET = SECRET;
  await processLeadMagnet({ ...good, lang: 'en' }, deps);
  const del = received.find((x) => x.body.to?.[0] === 'visiteur@example.com' && !x.body.scheduled_at);
  assert.match(del.body.html, /sig=[0-9a-f]{64}(&amp;|&)lang=en/);
  delete process.env.RELANCE_SECRET;
});

test('page de ressource : la promesse de relance J+3 n’est affichée que si la relance est active (même fonction que l’envoi)', async () => {
  const { afterSubmitLead, relanceEnabled } = await import(srcUrl('lib/relance.ts'));
  process.env.RELANCE_SECRET = SECRET;
  assert.equal(relanceEnabled(), true);
  for (const lang of ['fr', 'en']) {
    assert.match(afterSubmitLead(lang), lang === 'fr'
      ? /trois jours plus tard, .*sauf si vous cochez la case de refus du formulaire\u00a0; un lien dans l'e-mail de livraison permet aussi de refuser\. /
      : /three days later, .*unless you tick the opt-out box in the form; a link in the delivery email also lets you decline\. /, `actif ${lang} : promesse et refus présents`);
  }
  delete process.env.RELANCE_SECRET;
  assert.equal(relanceEnabled(), false);
  for (const lang of ['fr', 'en']) {
    const t = afterSubmitLead(lang);
    assert.doesNotMatch(t, /trois jours|three days|refus|opt-out|decline/, `inactif ${lang} : aucune promesse`);
    assert.match(t, lang === 'fr' ? /lettre de Waimia/ : /Waimia newsletter/, 'la mention de la lettre reste');
  }
  // Câblage : le gabarit n'a plus de texte de relance en dur et passe par la fonction.
  const tpl = readFileSync(join(ROOT, 'src/components/templates/LeadMagnetLanding.astro'), 'utf8');
  assert.ok(!/trois jours plus tard|three days later/.test(tpl), 'plus de promesse en dur dans le gabarit');
  assert.ok(tpl.includes("afterSubmitLead('fr')") && tpl.includes("afterSubmitLead('en')"));
});

// ───── Nombre d'e-mails promis : jamais « un seul e-mail » quand la relance J+3 peut suivre ─────
const { leadLegalMention } = await import(srcUrl('lib/relance.ts'));

/** Formules qui comptent les e-mails ou excluent toute suite. « Un envoi par mois » (la lettre) n'en est pas une. */
const COMPTE = [
  /\bun seul (?:e-?mail|mail|courriel|envoi|message)\b/i,
  /\b(?:e-?mail|courriel|envoi|message) unique\b/i,
  /\bseul (?:e-?mail|message) que vous\b/i,
  /\baucun autre (?:e-?mail|envoi|message)\b/i,
  /\brien d'autre ne (?:suit|part|vous)\b/i,
  /\baucune série d'e-?mails\b|\bn'ouvre pas de séquence\b/i,
  /\b(?:single|one-off|only) (?:e-?mail|message)\b/i,
  /\bone e-?mail\b(?! (?:a|per|every) )/i,
  /\bno other (?:e-?mail|message)\b|\bnothing else follows\b|\bno e-?mail sequence\b/i,
];
const plat = (t) => t.replace(/&nbsp;|[\u00a0\u202f]/g, ' ').replace(/\u2019/g, "'");
/** Première formule trouvée dans le texte, balises gardées puis retirées ; null s'il n'y en a pas. */
const compteEnvois = (t) => {
  for (const s of [plat(t), plat(t.replace(/<[^>]+>/g, ''))]) {
    for (const re of COMPTE) {
      const m = s.match(re);
      if (m) return m[0];
    }
  }
  return null;
};
const json = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));
/** Sections de contenu qui posent un formulaire de ressource, avec leur fichier. Les billets portent aussi
 * `lead_magnet`, à la racine : leur prose parle d'autre chose, seules les sections comptent. */
const sectionsDeRessource = () => {
  const trouvees = [];
  const visiter = (source, o) => {
    if (!o || typeof o !== 'object') return;
    if (o.lead_magnet && ['lead-capture-band', 'cta-form-inline'].includes(o.type)) trouvees.push([source, o]);
    else for (const x of Object.values(o)) visiter(source, x);
  };
  for (const f of readdirSync(join(ROOT, 'src/content'), { recursive: true })) if (f.endsWith('.json')) visiter(`src/content/${f}`, json(`src/content/${f}`));
  const n = (type) => trouvees.filter(([, o]) => o.type === type).length;
  assert.ok(n('lead-capture-band') >= 30 && n('cta-form-inline') >= 3, `découverte des sections cassée : ${n('lead-capture-band')} bandes, ${n('cta-form-inline')} bandes courtes`);
  return trouvees;
};
/** Tous les textes d'un objet de contenu. */
const chaines = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(chaines) : []);
/** Ce que les trois outils à remplir en ligne écrivent autour de leur contenu, avec les données du site qu'ils lisent. */
const { default: EN_LIGNE } = await import('../../packages/papier/textes/outils-en-ligne.mjs');
const DONNEES = { LEAD_CAPTURE_COPY, ...(await import(srcUrl('data/charte-ia-pme.ts'))), ...(await import(srcUrl('data/checklist-90-jours-claude.ts'))) };
const enLigne = (slug) => EN_LIGNE[slug](DONNEES);

test('mention légale du formulaire : elle annonce le nombre d’e-mails réellement envoyés, relance active ou non', async () => {
  const inactif = {
    fr: { short: 'Sans cette case\u00a0: un seul e-mail, aucune liste.', long: "Sans cette case, vous recevez un seul e-mail et votre adresse n'est ajoutée à aucune liste." },
    en: { short: 'Unless you tick this box: a single email, no mailing list.', long: 'Unless you tick this box, you receive a single email and your address is not added to any list.' },
  };
  const actif = {
    fr: {
      short: /^Simon vous écrit une fois, trois jours plus tard, sauf refus ici ou dans l'e-mail\. Aucune liste sans votre accord\.$/,
      long: /^Simon vous écrit une fois, trois jours plus tard, sauf si vous cochez la case de refus\u00a0; un lien dans l'e-mail de livraison .* aucune liste sans votre accord\.$/,
    },
    en: {
      short: /^Simon writes to you once, three days later, unless you decline here or in the email\. No list without your consent\.$/,
      long: /^Simon writes to you once, three days later, unless you tick the opt-out box; a link in the delivery email .* any list without your consent\.$/,
    },
  };
  for (const lang of ['fr', 'en']) {
    // La relance ne dépend pas de la case de la lettre : même compte, cochée ou non.
    for (const newsletter of [false, true]) {
      reset();
      assert.equal((await processLeadMagnet({ ...good, lang, newsletter }, deps)).status, 200);
      assert.equal(auVisiteur().length, 1, `inactive ${lang} : un seul e-mail part`);
      for (const size of ['short', 'long']) assert.equal(leadLegalMention(lang, size), inactif[lang][size]);

      reset();
      process.env.RELANCE_SECRET = SECRET;
      assert.equal((await processLeadMagnet({ ...good, lang, newsletter }, deps)).status, 200);
      assert.equal(auVisiteur().length, 2, `active ${lang} : livraison et relance`);
      for (const size of ['short', 'long']) {
        const t = leadLegalMention(lang, size);
        assert.match(t, actif[lang][size], `active ${lang} ${size}`);
        if (size === 'short') assert.ok(t.length <= 120, `active ${lang} courte : ${t.length} caractères`);
        assert.equal(compteEnvois(t), null, `active ${lang} ${size} : ne promet plus un seul e-mail`);
      }
    }
  }
  delete process.env.RELANCE_SECRET;
  // Câblage : les deux gabarits de mention passent par la fonction. Les pages d'outil renvoient à la phrase écrite sous leur
  // formulaire, que packages/papier/formulaires.mjs choisit selon la relance (scripts/tests/papier-formulaires.test.mjs).
  const src = (p) => readFileSync(join(ROOT, 'src', p), 'utf8');
  const lc = src('components/ui/organisms/conversion/LeadCapture.astro');
  assert.ok(lc.includes("{leadLegalMention('fr', 'short')} Responsable") && lc.includes("{leadLegalMention('fr', 'long')} Responsable"));
  for (const page of ['charte-ia-entreprise', 'grille-taches-a-automatiser']) {
    assert.match(chaines(json(`src/content/outils/${page}.json`)).join(' '), /Tout autre envoi est annoncé sous le formulaire, avec le moyen de le refuser\./, page);
  }
});

test('garde : aucun texte fixe lié à une ressource ne compte les e-mails (il ignore l’état de la relance)', async () => {
  // Témoins : ce que la garde doit voir, et ce qu'elle doit laisser passer.
  for (const t of [
    'Un seul e-mail, sans inscription à une liste', 'Un seul envoi\u00a0: le PDF.', 'Un envoi unique, sans inscription à la lettre', 'Il déclenche un seul message.',
    'Rien d’autre ne suit, sauf si vous cochez la case', 'Aucun autre e-mail ne suit', 'Aucune série d’e-mails', 'Un <b>seul</b> e-mail',
    'A single email, no mailing list', 'One email: the PDF.', 'A one-off email, no newsletter sign-up', 'It triggers a single message.', 'No other email follows', 'No email sequence',
  ]) assert.ok(compteEnvois(t), `la garde ne voit pas : ${t}`);
  for (const t of [
    'Envoyé par e-mail, sans inscription à une liste', 'Le PDF par e-mail. La lettre de Waimia seulement si vous cochez la case.', 'une fois par mois au plus, désinscription en un clic',
    'Sent by email, no mailing list', 'The PDF is sent by email only, as an attachment.', 'once a month at most, unsubscribe in one click',
  ]) assert.equal(compteEnvois(t), null, `la garde accuse à tort : ${t}`);

  const lu = [];
  const ajouter = (source, v) => lu.push(...chaines(v).map((t) => [source, t]));

  // 1. Sections de contenu qui posent un formulaire de ressource.
  for (const [source, section] of sectionsDeRessource()) ajouter(source, section);

  // 2. Textes partagés et pages de ressource (valeurs, pas le source : les commentaires peuvent nommer la phrase).
  ajouter('src/data/conversion.ts', [LEAD_CAPTURE_COPY, TOOL_ENTRY_COPY]);
  const donnees = readdirSync(join(ROOT, 'src/data/lead-magnets')).filter((f) => f !== 'types.ts');
  for (const f of donnees) {
    const { data } = await import(srcUrl(`data/lead-magnets/${f}`));
    assert.ok(data, `src/data/lead-magnets/${f} : export data absent`);
    ajouter(`src/data/lead-magnets/${f}`, data);
  }
  const fiches = Object.keys(LEAD_MAGNETS).map((s) => `src/content/outils/${s}.json`).filter((p) => existsSync(join(ROOT, p)));
  assert.ok(donnees.length >= 8 && fiches.length >= 10, `découverte des ressources cassée : ${donnees.length} données, ${fiches.length} fiches`);
  for (const p of [...fiches, 'src/content/outils/score-maturite-ia.json', 'src/content/diagnostics/maturite-ia.json', 'src/content/legal/bienvenue-livre-blanc.json']) ajouter(p, json(p));
  assert.equal(Object.keys(EN_LIGNE).length, 3, 'découverte des outils à remplir cassée');
  for (const slug of Object.keys(EN_LIGNE)) ajouter(`packages/papier/textes/outils-en-ligne.mjs, ${slug}`, enLigne(slug));

  // 3. Gabarits et pages qui posent le formulaire, lus en texte.
  const poseurs = readdirSync(join(ROOT, 'src'), { recursive: true }).filter((f) => f.endsWith('.astro')).map((f) => [`src/${f}`, readFileSync(join(ROOT, 'src', f), 'utf8')])
    .filter(([, t]) => /LeadCapture|LeadMagnetLanding|lead_magnet|\/api\/lead-magnet/.test(t));
  for (const attendu of ['components/ui/organisms/conversion/LeadCapture', 'components/sections/CtaFormInline', 'components/templates/LeadMagnetLanding']) {
    assert.ok(poseurs.some(([f]) => f === `src/${attendu}.astro`), `découverte des gabarits cassée : ${attendu}`);
  }
  lu.push(...poseurs);

  const fautes = [...new Set(lu.flatMap(([source, t]) => (compteEnvois(t) ? [`${source} : « ${compteEnvois(t)} »`] : [])))];
  assert.deepEqual(fautes, [], 'Écrire une phrase vraie avec et sans relance (« Envoyé par e-mail, sans inscription à une liste »), ou passer par src/lib/relance.ts');
});

// ───── Refus de la relance dès le formulaire (`no_followup`) ─────
// Les vrais composants .astro sont compilés puis rendus sans build : le secret est lu à chaque rendu. Leur
// script tourne ensuite dans jsdom (dépendance de @4hse/astro-llms-txt), où `fetch` appelle la vraie route.
const { NO_FOLLOWUP_LABEL, isPersonalMailbox } = await import(srcUrl('lib/relance.ts'));
const { ALL: routeLeadMagnet } = await import(srcUrl('pages/api/lead-magnet.ts'));
const { experimental_AstroContainer } = await import('astro/container');
const depuis = (paquet) => createRequire(realpathSync(join(ROOT, 'node_modules', paquet, 'package.json')));
const { transform } = depuis('astro')('@astrojs/compiler');
const { JSDOM } = depuis('@4hse/astro-llms-txt')('jsdom');
const compiles = new Map();
for (const p of ['components/ui/organisms/conversion/LeadCapture', 'components/sections/CtaFormInline', 'sections/lead-capture-band/Component', 'components/ui/atoms/FormGuard', 'components/ui/atoms/Kicker']) {
  const filename = join(ROOT, 'src', `${p}.astro`);
  const { code } = await transform(readFileSync(filename, 'utf8'), { filename, compact: true, internalURL: 'astro/compiler-runtime', resolvePath: async (s) => s });
  compiles.set(pathToFileURL(filename).href, code);
}
registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: '', shortCircuit: true };
    return compiles.has(url) ? { format: 'module-typescript', source: compiles.get(url), shortCircuit: true } : nextLoad(url, context);
  },
});
const { default: LeadCapture } = await import(srcUrl('components/ui/organisms/conversion/LeadCapture.astro'));
const { default: CtaFormInline } = await import(srcUrl('components/sections/CtaFormInline.astro'));
const { default: LeadCaptureBand } = await import(srcUrl('sections/lead-capture-band/Component.astro'));
const conteneur = await experimental_AstroContainer.create();

const ressource = 'charte-ia-entreprise';
const bandeCourte = (lang, lead_magnet) => ({ lang, data: { type: 'cta-form-inline', background: 'paper', h2_fr: 'Titre', h2_en: 'Title', submit_label_fr: 'Recevoir', submit_label_en: 'Get it', lead_magnet } });
const FORMULAIRES = [
  { nom: 'LeadCapture court', de: LeadCapture, props: { slug: ressource, required: true, bare: true }, lang: 'fr', taille: 'short' },
  { nom: 'LeadCapture long', de: LeadCapture, props: { slug: ressource, required: true }, lang: 'fr', taille: 'long' },
  { nom: 'CtaFormInline fr', de: CtaFormInline, props: bandeCourte('fr', ressource), lang: 'fr', taille: 'short' },
  { nom: 'CtaFormInline en', de: CtaFormInline, props: bandeCourte('en', ressource), lang: 'en', taille: 'short' },
];
/** Rend un formulaire comme le ferait le build, relance active ou non. */
const rendre = ({ de, props }, relance) => {
  reset();
  if (relance) process.env.RELANCE_SECRET = SECRET;
  return conteneur.renderToString(de, { props });
};
const sansScript = (html) => html.replace(/<script[^]*?<\/script>/g, '');

test('case de refus : rendue, décochée, seulement si la relance est active et la section liée à une ressource', async () => {
  const lire = (html) => new JSDOM(sansScript(html)).window.document;
  const legale = (doc) => doc.querySelector('.lc-legal, .cta-form__legal').textContent;
  for (const f of FORMULAIRES) {
    const inactif = lire(await rendre(f, false));
    const mentionInactive = leadLegalMention(f.lang, f.taille);
    assert.equal(inactif.querySelectorAll('[name="no_followup"]').length, 0, `${f.nom}, relance inactive : pas de case`);
    assert.equal(legale(inactif).includes(mentionInactive), f.de === LeadCapture, `${f.nom}, relance inactive : ligne légale inchangée`);

    const actif = lire(await rendre(f, true));
    const mention = leadLegalMention(f.lang, f.taille);
    const cases = actif.querySelectorAll('form input[type="checkbox"][name="no_followup"]');
    assert.equal(cases.length, 1, `${f.nom}, relance active : une case`);
    assert.equal(cases[0].checked, false, `${f.nom} : jamais cochée d'avance`);
    const ligne = cases[0].closest('label');
    assert.equal(ligne.textContent.trim(), NO_FOLLOWUP_LABEL[f.lang]);
    assert.equal(ligne.className, actif.querySelector('[name="newsletter"]').closest('label').className, `${f.nom} : même style que la case de la lettre`);
    assert.ok(mention !== mentionInactive && legale(actif).includes(`${mention} `), `${f.nom} : la mention annonce la relance`);

    // La case et la mention mises à part, la relance ne change rien au formulaire.
    ligne.remove();
    const reste = (doc, m) => doc.body.innerHTML.replace(`${m.replaceAll('\u00a0', '&nbsp;')} `, '');
    assert.equal(reste(actif, mention), reste(inactif, mentionInactive), f.nom);
  }
  const lettre = { de: CtaFormInline, props: bandeCourte('fr') };
  const html = await rendre(lettre, false);
  assert.ok(html.includes('action="/api/newsletter"') && !sansScript(html).includes('no_followup'));
  assert.equal(await rendre(lettre, true), html, 'section sans ressource : rien ne change, la lettre ne déclenche aucune relance');
});

let ip = 0;
const appeler = (corps, type) =>
  routeLeadMagnet({ request: new Request('https://waimia.com/api/lead-magnet', { method: 'POST', body: corps, headers: { 'content-type': type, 'x-forwarded-for': `10.1.0.${++ip}` } }) });
const ANNONCE = /relance\/refus|dans 3 jours|in 3 days|e-mail de Simon|Simon's email/;
/** Ce qui est parti : un e-mail au visiteur, deux si la relance suit, et une alerte qui dit pourquoi elle ne suit pas. */
const verifierEnvois = (nom, { relance, refus = false, personnelle = false, email = good.email }) => {
  const visiteur = auVisiteur(email);
  assert.equal(visiteur.length, relance ? 2 : 1, `${nom} : e-mails au visiteur`);
  assert.equal(planned().length, relance ? 1 : 0, `${nom} : relance planifiée`);
  const livraison = visiteur.find((x) => !x.body.scheduled_at).body.html;
  assert.equal(ANNONCE.test(livraison), relance, `${nom} : la livraison annonce la relance si elle suit, avec son lien de refus`);
  const alertes = received.filter((x) => !visiteur.includes(x));
  assert.equal(alertes.length, 1, `${nom} : une alerte interne`);
  assert.doesNotMatch(alertes[0].body.html, ANNONCE, nom);
  assert.equal(alertes[0].body.html.includes('Relance refusée au formulaire'), refus, `${nom} : le refus dans l'alerte interne`);
  assert.equal(alertes[0].body.html.includes('aucune relance, messagerie personnelle'), personnelle, `${nom} : la messagerie personnelle dans l'alerte interne`);
};

test('formulaire envoyé par son script : deux e-mails au visiteur si la relance suit, un seul si elle est refusée ou inactive', { timeout: 30_000 }, async () => {
  for (const f of FORMULAIRES) {
    for (const [relanceActive, refus] of [[false, false], [true, false], [true, true]]) {
      const nom = `${f.nom}, relance ${relanceActive ? 'active' : 'inactive'}, case ${refus ? 'cochée' : 'non cochée'}`;
      const html = await rendre(f, relanceActive);
      let recue;
      const reponse = new Promise((ok) => (recue = ok));
      const { document } = new JSDOM(html, {
        url: 'https://waimia.com/',
        runScripts: 'dangerously',
        beforeParse(fenetre) {
          fenetre.fetch = async (url, { body, headers }) => {
            assert.equal(url, '/api/lead-magnet');
            const r = await appeler(body, headers['Content-Type']);
            recue(r.clone());
            return r;
          };
        },
      }).window;
      document.querySelector('[name="email"]').value = good.email;
      document.querySelector('[name="_t"]').value = T(); // page ouverte depuis une minute
      if (refus) document.querySelector('[name="no_followup"]').closest('label').click();
      document.querySelector('[type="submit"]').click();
      const r = await reponse;
      assert.equal(r.status, 200, nom);
      assert.equal((await r.json()).relance, relanceActive && !refus, nom);
      verifierEnvois(nom, { relance: relanceActive && !refus, refus });
    }
  }
});

test('formulaire envoyé sans JavaScript : le refus arrive aussi, dans l’alerte [Suspect] comme dans une demande normale', async () => {
  const formulaire = 'application/x-www-form-urlencoded';
  for (const f of FORMULAIRES) {
    const { FormData, document } = new JSDOM(await rendre(f, true)).window; // aucun script exécuté
    document.querySelector('[name="email"]').value = good.email;
    document.querySelector('[name="no_followup"]').checked = true;
    const champs = Object.fromEntries(new FormData(document.querySelector('form')));
    // `_t` n'est posé que par un script : la demande est mise de côté pour l'équipe, refus compris.
    assert.equal((await appeler(new URLSearchParams(champs), formulaire)).status, 200);
    assert.equal(received.length, 1, f.nom);
    assert.match(received[0].body.subject, /^\[Suspect\]/);
    assert.notEqual(received[0].body.to[0], good.email);
    assert.ok(received[0].body.html.includes('Relance refusée au formulaire'), `${f.nom} : l'équipe lit le refus`);

    // Horodatée, la même demande (case à « on ») est livrée sans relance.
    received = [];
    const r = await appeler(new URLSearchParams({ slug: ressource, ...champs, _t: T() }), formulaire);
    assert.equal(r.status, 200, f.nom);
    verifierEnvois(`${f.nom} sans JavaScript`, { relance: false, refus: true });
  }
});

test('`no_followup` : facultatif, booléen ou « on », refusé sinon ; vaut aussi pour un outil et sans relance active', async () => {
  const envoyer = async (corps, d = deps, relanceActive = true) => {
    reset();
    if (relanceActive) process.env.RELANCE_SECRET = SECRET;
    return processLeadMagnet({ ...good, ...corps }, d);
  };
  for (const [no_followup, refus] of [[undefined, false], [false, false], [true, true], ['true', true], ['on', true]]) {
    assert.equal((await envoyer({ no_followup })).body.relance, !refus);
    verifierEnvois(`no_followup=${no_followup}`, { relance: !refus, refus });
  }
  for (const refus of [false, true]) {
    const r = await envoyer({ slug: 'diagnostic-maturite-ia', result: DIAG.moyen, no_followup: refus }, {});
    assert.equal(r.status, 200);
    verifierEnvois(`diagnostic, refus ${refus}`, { relance: !refus, refus });
  }
  await envoyer({ no_followup: true }, deps, false);
  verifierEnvois('champ envoyé alors que la relance est inactive', { relance: false, refus: true });
  const invalide = await envoyer({ no_followup: 'peut-être' });
  assert.equal(invalide.status, 400);
  assert.equal(invalide.body.code, 'invalid_request');
  assert.equal(received.length, 0, 'valeur inconnue : rien ne part');
});

test('relance J+3 : jamais vers une messagerie personnelle, reconnue à son domaine exact', async () => {
  const personnels =
    'gmail.com googlemail.com outlook.com outlook.fr hotmail.com hotmail.fr hotmail.co.uk live.com live.fr msn.com yahoo.com yahoo.fr yahoo.com.br ymail.com icloud.com me.com mac.com ' +
    'orange.fr wanadoo.fr free.fr sfr.fr neuf.fr cegetel.net numericable.fr bbox.fr laposte.net aol.com aol.fr gmx.com gmx.fr proton.me protonmail.com pm.me';
  for (const d of personnels.split(' ')) assert.equal(isPersonalMailbox(`claire@${d}`), true, d);
  for (const d of ['exemple.fr', 'gmail.com.exemple.fr', 'mon-orange.fr', 'outlook.com.exemple.fr', 'mon-outlook.fr', 'live.exemple.fr']) assert.equal(isPersonalMailbox(`claire@${d}`), false, d);
  assert.equal(isPersonalMailbox('gmail.com@exemple.fr'), false, 'seul le domaine compte');
  assert.equal(isPersonalMailbox('Claire@GMail.COM'), true, 'casse ignorée');
  assert.equal(isPersonalMailbox(' claire@gmail.com '), true, 'espaces ignorés');

  // Par la vraie route : même effet que la case de refus, avec son propre motif dans l'alerte interne.
  const personnelle = { relance: false, personnelle: true };
  for (const [email, corps, attendu, relanceActive = true] of [
    ['claire@gmail.com', {}, personnelle],
    ['Claire@Hotmail.CO.UK', {}, personnelle],
    ['claire@orange.fr', { slug: 'diagnostic-maturite-ia', result: DIAG.moyen }, personnelle],
    ['claire@gmail.com', { no_followup: true }, { relance: false, refus: true }],
    ['claire@gmail.com', {}, { relance: false }, false],
    ['claire@exemple.fr', {}, { relance: true }],
    ['claire@gmail.com.exemple.fr', {}, { relance: true }],
    ['claire@mon-orange.fr', {}, { relance: true }],
  ]) {
    const nom = `${email} ${JSON.stringify(Object.keys(corps))}, relance ${relanceActive ? 'active' : 'inactive'}`;
    reset();
    if (relanceActive) process.env.RELANCE_SECRET = SECRET;
    const r = await appeler(JSON.stringify({ slug: ressource, email, _t: T(), ...corps }), 'application/json');
    assert.equal(r.status, 200, nom);
    assert.equal((await r.json()).relance, attendu.relance, nom);
    verifierEnvois(nom, { ...attendu, email });
  }
});

test('information : le pied de la relance mène à la politique de confidentialité, qui la décrit ; la FAQ des ressources dit où elle est annoncée', async () => {
  for (const lang of ['fr', 'en']) {
    reset();
    process.env.RELANCE_SECRET = SECRET;
    await processLeadMagnet({ ...good, lang }, deps);
    assert.match(planned()[0].body.html, lang === 'fr'
      ? /<a href="https:\/\/waimia\.com\/politique-confidentialite"[^>]*>Politique de confidentialité<\/a>/
      : /<a href="https:\/\/waimia\.com\/politique-confidentialite"[^>]*>Privacy policy<\/a>/);
  }
  const { sectionsHtml } = json('src/content/legal/politique-confidentialite.json');
  const section = (id) => plat(sectionsHtml.match(new RegExp(`<section id="${id}">[^]*?</section>`))[0]);
  assert.match(section('finalites'), /<li>Vous écrire une fois, trois jours après l'envoi d'une ressource, lorsque cette relance est annoncée sous le formulaire ; une case permet de la refuser\. Elle ne part jamais vers une messagerie personnelle courante \(Gmail, Outlook, Yahoo, iCloud, Orange, Free, SFR, La Poste\)\.<\/li>/);
  assert.match(section('bases-legales'), /<li>Intérêt légitime \([^)]*relance unique entre professionnels annoncée sous le formulaire\)\.<\/li>/);
  let reponses = 0;
  for (const f of readdirSync(join(ROOT, 'src/data/lead-magnets')).filter((n) => n !== 'types.ts')) {
    const { data } = await import(srcUrl(`data/lead-magnets/${f}`));
    for (const { q, a } of [...data.faq_fr, ...data.faq_en]) {
      if (!/^(?:Que devient mon adresse e-mail|What happens to my email address)/.test(q)) continue;
      reponses++;
      assert.match(a, /Tout autre envoi est annoncé sous le formulaire, avec le moyen de le refuser\.|Any other email is announced under the form, with a way to decline it\./, `${f} : ${q}`);
    }
  }
  assert.ok(reponses >= 10, `FAQ sur l'adresse introuvable : ${reponses} réponses`);
});

// ───── Une section décrit la ressource qu'elle envoie ─────
const NOMBRES = ['deux two', 'trois three', 'quatre four', 'cinq five', 'six', 'sept seven', 'huit eight', 'neuf nine', 'dix ten', 'onze eleven', 'douze twelve', 'treize thirteen', 'quatorze fourteen', 'quinze fifteen'];
const PAGES = new RegExp(`(?<![\\w-])(\\d+|${NOMBRES.join(' ').replaceAll(' ', '|')})[ -]pages?\\b`, 'gi');
const nombre = (m) => Number(m) || NOMBRES.findIndex((n) => n.split(' ').includes(m.toLowerCase())) + 2;
/** Nombres de pages annoncés par un texte (« 14 pages », « cinq pages »). « D'une page » parle d'un document du fichier. */
const pagesAnnoncees = (t) => [...plat(t).matchAll(PAGES)].map((m) => nombre(m[1]));

test('garde : une section annonce le nombre de pages du PDF joint, et son titre ne sert qu’à une ressource', async () => {
  // Deux règles sûres, qui voient chacune le kit de conformité promis à la place du guide d'achat (décembre
  // 2026). Le reste d'un texte (chapitres, tableaux) ne se vérifie qu'à la lecture du PDF.
  assert.deepEqual(['Un PDF de 11\u00a0pages', 'An 11-page PDF', 'Cinq pages qui disent', 'PDF · 14 pages · envoyé'].flatMap(pagesAnnoncees), [11, 11, 5, 14]);
  assert.deepEqual(["un modèle de politique d'usage d'une page", 'a one-page policy', 'la grille en une page', 'Tout le contenu de la page'].flatMap(pagesAnnoncees), []);

  const pages = {};
  for (const [slug, { attachments = [] }] of Object.entries(LEAD_MAGNETS)) {
    const pdf = attachments.find((a) => a.file.endsWith('.pdf'));
    if (pdf) pages[slug] = (await PDFDocument.load(readFileSync(join(ROOT, pdf.file)))).getPageCount();
  }
  const textes = [
    ...sectionsDeRessource().map(([source, o]) => [source, o.lead_magnet, o, [o.h2_fr, o.h2_en]]),
    ...Object.entries(LEAD_CAPTURE_COPY).map(([slug, o]) => ['LEAD_CAPTURE_COPY (src/data/conversion.ts)', slug, o, [o.fr.h2, o.en.h2]]),
  ];
  const fautes = [];
  const titres = new Map();
  let comptees = 0;
  for (const [source, slug, o, h2] of textes) {
    for (const n of chaines(o).flatMap(pagesAnnoncees)) {
      comptees++;
      if (n !== pages[slug]) fautes.push(`${source} : ${n} pages annoncées, ${slug} en a ${pages[slug] ?? 0}`);
    }
    for (const titre of h2.filter(Boolean)) {
      if ((titres.get(titre) ?? slug) !== slug) fautes.push(`${source} : « ${titre} » sert déjà à ${titres.get(titre)}`);
      titres.set(titre, slug);
    }
  }
  assert.ok(comptees >= 40 && titres.size >= 60, `garde devenue creuse : ${comptees} nombres de pages, ${titres.size} titres`);
  assert.deepEqual(fautes, [], 'Le texte de la section doit décrire la ressource de son `lead_magnet`');
});

// ───── La charte : le PDF envoyé est vierge, la version à faire signer est le fichier Word ─────
/** Phrase qui dit la charte à signer sans dire qu'elle se complète d'abord ; null s'il n'y en a pas. « Signer
 * avec un prestataire » et « sign-up » parlent d'autre chose. */
const SIGNER = /\bsign(?:er|ez|ed|ing)?(?![\w-]| avec\b| with\b)/i;
const vierge = (t) => plat(t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')).split(/(?<=[.!?])\s+/).find((p) => SIGNER.test(p) && !/compléter|complete|adapt/i.test(p)) ?? null;

test('charte : le PDF n’est jamais dit prêt à signer ; la page et l’e-mail nomment la version Word à compléter', async () => {
  for (const t of ['Recevez la charte en PDF, prête à faire signer', 'Le modèle complet en neuf articles, mis en page pour être imprimé et signé', 'A template each user can sign']) assert.ok(vierge(t), `la garde ne voit pas : ${t}`);
  for (const t of ["Vos règles d'usage, à adapter et à faire signer.", 'Avant de signer avec qui que ce soit', 'Sent by email, no newsletter sign-up']) assert.equal(vierge(t), null, `la garde accuse à tort : ${t}`);

  // 1. Textes : la copie partagée, les sections qui posent le formulaire de la charte, les cartes vers sa page.
  const lu = [['src/data/conversion.ts', LEAD_CAPTURE_COPY[ressource]], ...sectionsDeRessource().filter(([, o]) => o.lead_magnet === ressource)];
  const sections = lu.length - 1;
  for (const f of readdirSync(join(ROOT, 'src/content'), { recursive: true }).filter((f) => f.endsWith('.json'))) {
    JSON.parse(readFileSync(join(ROOT, 'src/content', f), 'utf8'), (_, o) => (o?.href === LEAD_MAGNETS[ressource].path && lu.push([`src/content/${f}`, o]), o));
  }
  assert.ok(sections >= 10 && lu.length >= sections + 6, `découverte cassée : ${sections} sections, ${lu.length} textes`);
  // La page du modèle : son contenu, et ce qu'elle écrit autour. Seules comptent ici les phrases sur le fichier envoyé.
  const textes = chaines([json(`src/content/outils/${ressource}.json`), enLigne(ressource)]), page = textes.join('\n');
  lu.push(['page du modèle', textes.filter((t) => /PDF|e-mail/i.test(t))]);
  assert.deepEqual(lu.flatMap(([source, o]) => chaines(o).filter(vierge).map((t) => `${source} : ${t}`)), []);

  // 2. La bande telle qu'elle est servie (formulaire et mention légale compris), puis l'e-mail de la vraie route.
  const MOT = { fr: /à compléter puis à faire signer est le fichier Word/, en: /to complete and then have signed is the Word file/ };
  const lire = (html) => new JSDOM(sansScript(html).replace(/<style[^]*?<\/style>/g, '')).window.document.body.textContent.replace(/\s+/g, ' ');
  assert.match(page, MOT.fr, 'page du modèle');
  for (const lang of ['fr', 'en']) {
    const bande = lire(await rendre({ de: LeadCaptureBand, props: { lang, data: { type: 'lead-capture-band', lead_magnet: ressource } } }, true));
    assert.equal(vierge(bande), null, `bande ${lang}`);
    assert.match(bande, MOT[lang], `bande ${lang}`);
    for (const summary of [undefined, [{ label: 'Entreprise', value: 'Atelier Durand' }]]) {
      reset();
      const r = await appeler(JSON.stringify({ ...good, slug: ressource, lang, summary }), 'application/json');
      assert.equal(r.status, 200);
      const email = lire(auVisiteur()[0].body.html);
      assert.equal(vierge(email), null, `e-mail ${lang}`);
      assert.match(email, MOT[lang], `e-mail ${lang}, champs personnalisés : ${Boolean(summary)}`);
      assert.ok(email.includes(LEAD_MAGNETS[ressource].path), `e-mail ${lang} : lien vers la page du modèle`);
    }
  }
  // Une ressource sans version Word ne dit rien de tel.
  reset();
  await processLeadMagnet(good, deps);
  assert.doesNotMatch(auVisiteur()[0].body.html, /Word/);
});

// ───── Les documents et les e-mails, tels qu'ils partent ─────
const { SLUGS, SOURCES, LIVRES, code, fichierPdf, texteDe } = await import('../../packages/papier/pdf/envois.mjs');
const { resout } = await import('../../packages/papier/pdf/faits.mjs');
const { default: cartographie } = await import('../../packages/papier/pdf/textes/exemple-cartographie-audit.mjs');
const REFAIRE = 'relancer node scripts/gen-lead-pdf.mjs';
/** Une chaîne sans espaces, tirets de coupe ni guillemets : la mise en page les déplace. */
const brut = (t) => t.replace(/[\s\u00ad\u2011-]+/g, '').replace(/[’‘]/g, "'").replace(/[«»“”"]/g, '').toLowerCase();
/** Textes d'un document, avec leur place. Ce qui ne s'imprime pas reste dehors : repères, genres de champs, e-mail d'envoi. */
const HORS_PAGE = new Set(['slug', 'silo', 'modele', 'id', 'type', 'ligne', 'outils', 'duree', 'email']);
const imprimes = (v, place = '') => (typeof v === 'string' ? [[place, v]] : v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => (HORS_PAGE.has(k) ? [] : imprimes(x, `${place}.${k}`))) : []);

test('documents : chaque phrase et chaque adresse du texte est dans le PDF livré ; polices, champs, liens, poids', { timeout: 120_000 }, async () => {
  const documents = [['exemple-cartographie-audit', 'exemple-cartographie-audit.pdf', resout(cartographie), []]];
  for (const slug of SLUGS) documents.push([slug, fichierPdf(slug), await texteDe(slug), [3, 4]]);
  assert.deepEqual(SLUGS, Object.keys(LEAD_MAGNETS).filter((s) => LEAD_MAGNETS[s].attachments).sort(), 'un texte par ressource envoyée en pièce jointe');
  for (const [slug, fichier, texte, fiche] of documents) {
    const octets = readFileSync(join(LIVRES, fichier));
    const { pages, polices, signets, langue } = await lirePdf(octets);
    assert.ok(octets.length < 1.5 * 1024 * 1024, `${fichier} : ${octets.length} octets`);
    assert.match(langue, /^fr/, fichier);
    assert.ok(signets.length >= 4, `${fichier} : ${signets.length} signets`);
    assert.ok(polices.size && [...polices.values()].every(Boolean), `${fichier} : police non incorporée parmi ${[...polices.keys()]}`);
    // « Ouvrez-le à la page 3 : c'est la fiche à remplir. »
    assert.deepEqual(pages.flatMap((p, i) => (p.champs.length ? [i + 1] : [])), fiche, `${fichier} : pages à remplir`);
    assert.ok(pages.every((p) => p.champs.every((c) => c.trim().length > 2)), `${fichier} : un champ sans nom`);

    const liens = pages.flatMap((p) => p.liens.map((l) => l.uri));
    for (const uri of liens) {
      if (/^(mailto|tel):/.test(uri)) continue;
      const { origin, pathname, searchParams, protocol } = new URL(uri);
      assert.equal(protocol, 'https:', `${fichier} : ${uri}`);
      if (origin !== 'https://waimia.com') continue;
      assert.ok(pathname === '/' || pageServie(pathname), `${fichier} : page absente ou redirigée, ${uri}`);
      assert.deepEqual([searchParams.get('utm_source'), searchParams.get('utm_medium'), searchParams.get('utm_campaign')], ['pdf', 'ressource', slug], `${fichier} : ${uri}`);
    }
    const lu = brut(pages.flatMap((p) => [p.texte, ...p.champs]).join(' '));
    const sansProvenance = liens.map((u) => { const x = new URL(u); for (const k of [...x.searchParams.keys()]) if (k.startsWith('utm_')) x.searchParams.delete(k); return x.href.replace('https://waimia.com/', '/'); });
    const perdus = imprimes(texte).filter(([place, t]) => {
      if (/^(\/|https:)/.test(t)) return !sansProvenance.includes(new URL(t, 'https://waimia.com').href.replace('https://waimia.com/', '/'));
      return !place.endsWith('.colonnes.0') && !lu.includes(brut(t)); // la première colonne d'un tableau mis en cartes n'a pas d'en-tête
    });
    assert.deepEqual(perdus, [], `${fichier} n'est plus à jour : ${REFAIRE} ${slug}`);
  }
  assert.equal(readFileSync(join(ROOT, 'src/data/ressources-envoi.generated.ts'), 'utf8'), await code(), `src/data/ressources-envoi.generated.ts n'est plus à jour : ${REFAIRE} --tout`);
});

test('documents : l’exemple de cartographie n’est annoncé par aucune ressource ; l’archive du pack contient les consignes du dépôt, et un zip par consigne', () => {
  assert.ok(!JSON.stringify(LEAD_MAGNETS).includes('exemple-cartographie'));
  const dossier = join(SOURCES, 'pack-skills-claude-pme', 'skills');
  const attendus = new Map(readdirSync(dossier, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name)).map((f) => [relative(dossier, f), readFileSync(f, 'utf8')]));
  const enTexte = (zip) => new Map([...lireZip(zip)].map(([f, octets]) => [f, octets.toString('utf8')]));
  const archive = lireZip(readFileSync(join(LIVRES, 'pack-skills-claude-pme.zip')));
  const consignes = readdirSync(dossier).sort();
  assert.equal(consignes.length, 8);
  assert.deepEqual([...archive.keys()].filter((f) => f.startsWith('pour-claude-ai/')).sort(), consignes.map((c) => `pour-claude-ai/${c}.zip`));
  assert.equal(archive.get('LISEZ-MOI.txt').toString('utf8'), readFileSync(join(SOURCES, 'pack-skills-claude-pme/LISEZ-MOI.txt'), 'utf8'));
  const trie = (m) => [...m].sort(([a], [b]) => (a < b ? -1 : 1));
  const memes = (m, quoi) => assert.deepEqual(trie(m), trie(attendus), `${quoi} : refaire l'archive (commande en tête de scripts/gen-lead-pdf.mjs)`);
  memes(new Map([...archive].filter(([f]) => f.startsWith('skills/')).map(([f, o]) => [f.slice('skills/'.length), o.toString('utf8')])), 'dossier skills/');
  memes(new Map(consignes.flatMap((c) => [...enTexte(archive.get(`pour-claude-ai/${c}.zip`))])), 'zips par consigne');
});

test('e-mails : version texte entière, un seul bouton, 600 px, images du site avec leur texte, liens suivis vers des pages qui existent', { timeout: 60_000 }, async () => {
  const { AUDIT_PROMISE, AUDIT_DUREE, AUDIT_DELAI } = await import(srcUrl('data/conversion.ts'));
  const { RELANCE_DELAY_MS } = await import(srcUrl('lib/relance.ts'));
  const { enTexte } = await import(srcUrl('lib/emails/_texte.ts'));
  const lettre = await import(srcUrl('lib/emails/WelcomeNewsletter.ts'));
  const devis = await import(srcUrl('lib/emails/DevisRecap.ts'));
  // Les faits de l'audit que citent e-mails et rapports sont ceux de la promesse affichée sur le site.
  for (const l of ['fr', 'en']) {
    const promesse = AUDIT_PROMISE.general.short[l].replace('-minute', ' minutes');
    for (const fait of [AUDIT_DUREE[l], AUDIT_DELAI[l]]) assert.ok(promesse.includes(fait), `${l} : la promesse de l'audit ne dit plus « ${fait} »`);
  }

  const recus = [];
  const garde = (nom, medium, campagne, boutons, m) => recus.push({ nom, medium, campagne, boutons, sujet: m.subject, html: m.html, texte: m.text });
  const resultats = { 'diagnostic-maturite-ia': DIAG.moyen, 'calculateur-roi-ia': ROI.moyen };
  for (const slug of Object.keys(LEAD_MAGNETS)) for (const lang of ['fr', 'en']) {
    reset();
    process.env.RELANCE_SECRET = SECRET;
    const r = await processLeadMagnet({ ...good, slug, lang, result: resultats[slug] }, { baseDirs: [ROOT] });
    assert.equal(r.status, 200, `${slug} : ${JSON.stringify(r.body).slice(0, 200)}`);
    garde(`${slug} ${lang}`, 'ressource', slug, 1, auVisiteur().find((x) => !x.body.scheduled_at).body);
    garde(`relance ${slug} ${lang}`, 'relance', null, 0, planned()[0].body);
  }
  const { ALL } = await import(srcUrl('pages/api/contact.ts'));
  for (const corps of [{}, { name: 'Claire Martin', brief: 'Bonjour,\nmerci.' }, { tache: 'Relancer les devis' }]) {
    reset();
    assert.equal((await ALL({ request: post('/api/contact', { email: good.email, _t: T(), ...corps }) })).status, 200);
    garde(`contact ${JSON.stringify(corps)}`, 'contact', 'contact', 1, auVisiteur()[0].body);
  }
  const seul = (nom, medium, campagne, subject, html) => garde(nom, medium, campagne, 1, { subject, html, text: enTexte(html) });
  seul('lettre', 'lettre', 'bienvenue', lettre.welcomeSubject(), lettre.default({ firstName: 'Claire' }));
  seul('devis', 'contact', 'devis', devis.devisSubject('DV-1'), devis.default({ firstName: 'Claire', reference: 'DV-1', offerSlug: 'application-metier', offerLabel: 'Application métier', budget: 'standard', brief: 'Un portail' }));

  for (const { nom, medium, campagne, boutons, sujet, html, texte } of recus) {
    assert.ok(sujet && sujet.length <= 50 && !/undefined|\n/.test(sujet), `${nom} : objet « ${sujet} »`);
    assert.equal(html.match(/data-action="principal"/g)?.length ?? 0, boutons, `${nom} : boutons`);
    assert.doesNotMatch(html, /data-action="second"|<script|<link|@import|@font-face|undefined|\u2014/, nom);
    const larges = [...html.matchAll(/\swidth="(\d+)"|(?<![-\w])width:(\d+)px/g)].map((m) => Number(m[1] ?? m[2]));
    assert.ok(html.includes('max-width:600px') && Math.max(0, ...larges) <= 600, `${nom} : largeur ${Math.max(0, ...larges)}`);
    for (const [, img] of html.matchAll(/<img ([^>]*)>/g)) {
      const a = (n) => img.match(new RegExp(`\\b${n}="([^"]*)"`))?.[1];
      assert.ok(a('alt') && a('width') && a('height') && a('src').startsWith('https://waimia.com/') && existsSync(join(ROOT, 'public', new URL(a('src')).pathname)), `${nom} : ${img}`);
    }
    assert.ok(texte.length > 200 && !/<\/?(?:p|td|table|a|br|strong|div|img)\b|&(?:nbsp|amp|#\d+);|undefined/.test(texte), `${nom} : version texte ${texte.slice(0, 200)}`);
    const liens = [...html.matchAll(/<a\s[^>]*?href="([^"]*)"/g)].map((m) => m[1].replaceAll('&amp;', '&'));
    for (const href of liens.filter((h) => !/^(mailto|tel):/.test(h))) {
      assert.ok(texte.includes(href), `${nom} : la version texte perd ${href}`);
      const { origin, pathname, searchParams } = new URL(href);
      assert.equal(origin, 'https://waimia.com', `${nom} : ${href}`);
      if (pathname === '/api/relance/refus') continue;
      assert.ok(pathname === '/' || pageServie(pathname), `${nom} : page absente ou redirigée, ${href}`);
      if (pathname === '/politique-confidentialite') continue;
      assert.deepEqual([searchParams.get('utm_source'), searchParams.get('utm_medium')], ['email', medium], `${nom} : ${href}`);
      if (campagne) assert.equal(searchParams.get('utm_campaign'), campagne, `${nom} : ${href}`);
    }
    // Le délai de la relance est un nombre du code, pas une phrase recopiée.
    const jours = RELANCE_DELAY_MS / 86_400_000;
    assert.equal(jours, 3, 'src/lib/emails/RelanceJ3.ts dit « il y a trois jours » en toutes lettres');
    if (medium === 'ressource') assert.match(plat(texte), nom.endsWith(' en') && !resultats[campagne] ? new RegExp(`I will write to you once, in ${jours} days`) : new RegExp(`Je vous écrirai une fois, dans ${jours} jours`), nom);
  }
  assert.ok(recus.length >= 60, `${recus.length} e-mails`);
});

test('un texte piégé ne fige pas la fonction, et un prénom ne porte pas de lien', async () => {
  const { enTexte } = await import(srcUrl('lib/emails/_texte.ts'));
  for (const vide of [' ', '\n', '\t', '\u00a0', ' \n']) {
    const debut = performance.now();
    enTexte(`<p>a${vide.repeat(300_000)}b</p>`);
    assert.ok(performance.now() - debut < 1500, `${JSON.stringify(vide)} : temps linéaire`);
  }

  // un nom de champ vient aussi du visiteur : l'alerte [Suspect] le borne
  const { ALL } = await import(srcUrl('pages/api/contact.ts'));
  reset();
  const debut = performance.now();
  assert.equal((await ALL({ request: post('/api/contact', { [`a${' '.repeat(200_000)}b`]: 'x' }) })).status, 200);
  assert.ok(performance.now() - debut < 1500, 'réponse sans attente');

  const { salut } = await import(srcUrl('lib/emails/_layout.ts'));
  assert.match(salut('Claire'), />Bonjour Claire,</);
  assert.match(salut('Jean-Luc'), />Bonjour Jean-Luc,</);
  for (const nom of ['vous avez gagné : https://evil.example/lot', 'gagnez sur evil.example', 'a@b.fr', '<b>x', undefined]) assert.match(salut(nom), />Bonjour,</, String(nom));
});

test('contact : une adresse refusée se dit, et nomme son champ', async () => {
  const { ALL } = await import(srcUrl('pages/api/contact.ts'));
  reset();
  const r = await ALL({ request: post('/api/contact', { email: 'rené@exemple.fr', _t: T() }) }), corps = await r.json();
  assert.equal(r.status, 400);
  assert.equal(corps.code, 'invalid_email');
  assert.deepEqual(corps.fields, ['email']);
  assert.match(corps.error, /accents/);
});
