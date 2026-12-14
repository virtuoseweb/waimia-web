/**
 * Preuve de la livraison des ressources verrouillées, SANS build et SANS e-mail réel :
 *  - faux serveur HTTP « Resend » (RESEND_API_URL) qui enregistre les corps reçus ;
 *  - le vrai code de src/lib/resend.ts, src/lib/lead-magnet-delivery.ts et src/lib/honeypot.ts
 *    est exécuté sous node (crochet de chargement : `import.meta.env` -> process.env, imports
 *    TypeScript sans extension) ;
 *  - faux PDF créé dans un dossier temporaire (jamais dans private/).
 * Lancer : node --test scripts/tests/lead-magnet-delivery.test.mjs
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

// Crochet de chargement partagé : extensions .ts, import.meta.env, JSON (cf _src-hooks.mjs).
import './_src-hooks.mjs';

const srcUrl = (p) => pathToFileURL(join(ROOT, 'src', p)).href;
const { processLeadMagnet } = await import(srcUrl('lib/lead-magnet-delivery.ts'));
const { sendEmail } = await import(srcUrl('lib/resend.ts'));
const { LEAD_MAGNETS } = await import(srcUrl('data/conversion.ts'));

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

test('endpoints newsletter, contact, devis : honeypot = faux succès, rien au robot, [Suspect] à l’équipe pour contact et devis', async () => {
  reset();
  for (const name of ['newsletter', 'contact', 'devis']) {
    const { ALL } = await import(srcUrl(`pages/api/${name}.ts`));
    const res = await ALL({ request: post(`/api/${name}`, { email: 'bot@example.com', website: 'http://spam', name: 'x', brief: 'y', slug: 'z' }) });
    assert.equal(res.status, 200, name);
    assert.deepEqual(await res.json(), { ok: true }, name);
    const fast = await ALL({ request: post(`/api/${name}`, { email: 'bot@example.com', _t: String(Date.now() - 100), name: 'x', brief: 'y', slug: 'z' }) });
    assert.equal(fast.status, 200, name);
    assert.deepEqual(await fast.json(), { ok: true }, name);
  }
  assert.equal(received.length, 4, 'deux alertes [Suspect] pour contact, deux pour devis, aucune pour la newsletter');
  for (const r of received) {
    assert.ok(/^\[Suspect\] (contact|devis) · bot@example\.com · /.test(r.body.subject), r.body.subject);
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

test('endpoint contact : le téléphone est obligatoire et arrive dans l’alerte interne', async () => {
  const { ALL } = await import(srcUrl('pages/api/contact.ts'));
  const base = { email: 'prospect@example.com', name: 'Prospect Test', brief: 'Un besoin réel.', _t: T() };
  for (const phone of [undefined, '', 'abc', '12345', '0612345678901234567']) {
    reset();
    const res = await ALL({ request: post('/api/contact', phone === undefined ? base : { ...base, phone }) });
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
    res = await ALL({ request: post('/api/newsletter', { email: 'vrai@example.com' }) });
  } finally {
    console.error = orig;
  }
  assert.equal(res.status, 503);
  assert.equal((await res.json()).code, 'email_not_configured');
  process.env.RESEND_API_KEY = 'test_key_factice';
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

test('page de refus : « Rien d’autre » retiré, lettre mensuelle indépendante, version EN selon lang', async () => {
  reset();
  process.env.RELANCE_SECRET = SECRET;
  const sig = signRelanceId('fake-id');
  const fr = await (await refusReq(`id=fake-id&sig=${sig}`)).text();
  assert.ok(!fr.includes('Rien d'), 'plus de « Rien d’autre ne vous sera envoyé »');
  assert.ok(fr.includes('La lettre mensuelle, si vous l&#39;avez demandée') || fr.includes("La lettre mensuelle, si vous l'avez demandée, reste indépendante."));
  const en = await refusReq(`id=fake-id&sig=${sig}&lang=en`);
  const enHtml = await en.text();
  assert.match(enHtml, /<html lang="en">/);
  assert.match(enHtml, /monthly newsletter, if you asked for it, is independent/);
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
    assert.match(afterSubmitLead(lang), lang === 'fr' ? /trois jours plus tard/ : /three days later/, `actif ${lang} : promesse présente`);
  }
  delete process.env.RELANCE_SECRET;
  assert.equal(relanceEnabled(), false);
  for (const lang of ['fr', 'en']) {
    const t = afterSubmitLead(lang);
    assert.doesNotMatch(t, /trois jours|three days|refuser cet e-mail|decline that email/, `inactif ${lang} : aucune promesse`);
    assert.match(t, lang === 'fr' ? /lettre mensuelle/ : /monthly newsletter/, 'la mention de la lettre reste');
  }
  // Câblage : le gabarit n'a plus de texte de relance en dur et passe par la fonction.
  const tpl = readFileSync(join(ROOT, 'src/components/templates/LeadMagnetLanding.astro'), 'utf8');
  assert.ok(!/trois jours plus tard|three days later/.test(tpl), 'plus de promesse en dur dans le gabarit');
  assert.ok(tpl.includes("afterSubmitLead('fr')") && tpl.includes("afterSubmitLead('en')"));
});
