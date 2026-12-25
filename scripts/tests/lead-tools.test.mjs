/**
 * Outils gratuits (diagnostic de maturité IA, calculateur ROI) : calcul, validation, page du
 * diagnostic, rapport PDF, e-mails et API, SANS build et SANS e-mail réel (faux serveur Resend via
 * RESEND_API_URL).
 * Lancer : node --test scripts/tests/lead-tools.test.mjs
 */
import { importerAstro, rendre, JSDOM, VirtualConsole } from './_astro-hooks.mjs';
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { PDFDocument } from 'pdf-lib';
import { lirePdf, pageServie } from './_pdf.mjs';
import { DIAG, ROI, LONG_EMAIL } from './fixtures/lead-tools.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const src = (p) => pathToFileURL(join(ROOT, 'src', p)).href;
const { computeDiagnostic, computeRoi, computeLeadTool, DIAGNOSTIC_QUESTION_IDS } = await import(src('lib/lead-tools/index.ts'));
const { LeadToolPayloadSchema } = await import(src('lib/lead-tools/schema.ts'));
const { gmailComposeUrl, digestLeadTool, replyDraft } = await import(src('lib/lead-tools/digest.ts'));
const { AUDIT_RDV_URL } = await import(src('lib/lead-tools/links.ts'));
const { texteRapport } = await import(src('lib/emails/rapports.ts'));
const { renderLeadToolPdf } = await import(src('lib/pdf/index.ts'));
const { fr } = await import(src('lib/pdf/kit.ts'));
const { AUDIT_NEXT, levels, dimensions } = await import(src('data/diagnostic-maturite-ia.ts'));
const { processLeadMagnet } = await import(src('lib/lead-magnet-delivery.ts'));

const RDV = 'https://waimia.com/contact?offer=audit-ia-pme&intent=audit#rdv';
const MESSAGE = 'https://waimia.com/contact?intent=message#message';
/** Le même lien, avec sa provenance (docs/mesure-des-leads.md) : `ou` est l'e-mail ou le PDF, `place` l'endroit où il est posé. */
const suivi = (url, ou, outil, place) => url.replace('#', `&utm_source=${ou}&utm_medium=ressource&utm_campaign=${outil}&utm_content=${place}#`);
const ids = dimensions.flatMap((d) => d.questions.map((q) => q.id));

/* ───── Calculs ───── */

test('URL du rendez-vous : exactement celle demandée', () => {
  assert.equal(AUDIT_RDV_URL, RDV);
});

test('diagnostic : faible, moyen, fort, égalité', () => {
  const f = computeDiagnostic(DIAG.faible.answers);
  assert.equal(f.total, 0);
  assert.equal(f.level.level, 1);
  assert.equal(f.weak.key, 'donnees');
  const m = computeDiagnostic(DIAG.moyen.answers);
  assert.equal(m.total, 16);
  assert.equal(m.level.level, 3);
  assert.deepEqual(m.dims.map((d) => d.score), [3, 3, 4, 3, 3]);
  assert.equal(m.weak, null, 'des notes de 3 et 4 sur 6 : aucun point faible');
  const s = computeDiagnostic(DIAG.fort.answers);
  assert.equal(s.total, 30);
  assert.equal(s.level.level, 5);
  const e = computeDiagnostic(DIAG.egalite.answers);
  assert.equal(e.weak.key, 'donnees', 'égalité : première dimension dans l’ordre');
  assert.equal(e.dims[2].questions[0].answer, dimensions[2].questions[0].options[3].label);
});

test('diagnostic : chaque borne de niveau de la source donne le bon niveau', () => {
  for (const l of levels) {
    for (const target of [l.min, l.max]) {
      const a = {};
      let rest = target;
      for (const id of ids) {
        a[id] = Math.min(3, rest);
        rest -= a[id];
      }
      assert.equal(computeDiagnostic(a).level.level, l.level, `score ${target}`);
    }
  }
});

/** Réponses qui donnent ces cinq notes sur 6, dans l'ordre des dimensions. */
const notes = (...scores) => Object.fromEntries(scores.flatMap((n, i) => [[ids[2 * i], Math.min(3, n)], [ids[2 * i + 1], n - Math.min(3, n)]]));

test('diagnostic : un point faible est une note de 2 au plus, la première dans l’ordre ; aucun au-delà (toutes les notes possibles)', () => {
  let sans = 0;
  for (let n = 0; n < 7 ** 5; n++) {
    const scores = [0, 1, 2, 3, 4].map((i) => Math.floor(n / 7 ** i) % 7);
    const r = computeDiagnostic(notes(...scores));
    assert.deepEqual(r.dims.map((d) => d.score), scores);
    const min = Math.min(...scores);
    assert.equal(r.weak?.key ?? null, min <= 2 ? dimensions[scores.indexOf(min)].key : null, `notes ${scores}`);
    if (!r.weak) sans++;
    if (r.level.level === 5) assert.equal(r.weak, null, `niveau 5, notes ${scores}`);
    if (r.level.level <= 2) assert.ok(r.weak, `niveau ${r.level.level}, notes ${scores}`);
  }
  assert.equal(sans, 4 ** 5);
});

/** Ce que le résultat dit de la priorité, selon l'état. */
const ETATS = {
  ordre: "Commencez par ce point. L'étape de votre niveau vient ensuite.",
  niveau1: "Aucun projet pour l'instant. Préparez d'abord ce point.",
  egalite: "D'autres points ont la même note : traitez-les dans l'ordre du questionnaire.",
  rien: 'Aucune note à 2 ou moins : rien ne bloque.',
};
const plat = (t) => t.replace(/[\u00a0\s]+/g, ' ').replaceAll('’', "'").trim();

test('diagnostic : au niveau 1, le conseil de Direction ne fait lancer aucun projet ; aux autres niveaux il ne change pas', () => {
  const niveau1 = computeDiagnostic(notes(1, 1, 1, 1, 0));
  assert.match(niveau1.level.next, /^Ne lancez pas de projet IA maintenant\./);
  assert.equal(niveau1.weak.key, 'direction');
  assert.equal(niveau1.weak.advice, "Il manque un cap. Nommez une personne responsable, et demandez-lui d'écrire vos tâches récurrentes. Le cas d'usage et le budget viendront après.");
  assert.equal(niveau1.weak.link, null, 'pas de calculateur de budget au niveau 1');
  const niveau2 = computeDiagnostic(notes(2, 2, 2, 2, 0));
  assert.equal(niveau2.weak.advice, dimensions[4].advice);
  assert.equal(niveau2.weak.link.href, '/ressources/outils/calculateur-roi-ia');
  // Aucun autre conseil ne pousse un lecteur de niveau 1 à choisir un cas d'usage ou un budget.
  for (const i of dimensions.keys()) {
    const { weak } = computeDiagnostic(notes(...dimensions.map((_, k) => (k === i ? 0 : 1))));
    assert.equal(weak.key, dimensions[i].key);
    assert.doesNotMatch(weak.advice, /un seul cas d'usage|enveloppe|budget à ne pas dépasser/, weak.key);
  }
});

test('ROI : formules du JSON, scénarios bornés 0 à 100', () => {
  const m = computeRoi(ROI.moyen.inputs);
  assert.equal(m.values.heuresAn, 460);
  assert.equal(m.values.valeurAn, 23000);
  assert.equal(m.values.plafond, 23000);
  assert.deepEqual(m.scenarios.map((s) => s.partAuto), [30, 50, 70]);
  const f = computeRoi(ROI.faible.inputs);
  assert.equal(f.values.plafond, 4 * 40 * 0.15 * 30 - 200 * 12);
  const z = computeRoi(ROI.zero.inputs);
  assert.deepEqual(z.scenarios.map((s) => s.partAuto), [0, 0, 20]);
  const x = computeRoi(ROI.maxima.inputs);
  assert.deepEqual(x.scenarios.map((s) => s.partAuto), [80, 100, 100]);
  assert.equal(x.values.heuresAn, 104000);
  assert.throws(() => computeRoi({ ...ROI.moyen.inputs, partAuto: 101 }));
});

/* ───── Validation stricte ───── */

test('schéma : refuse réponses manquantes, hors barème, clés en trop, types et valeurs hostiles', () => {
  const ok = (p) => LeadToolPayloadSchema.safeParse(p).success;
  assert.ok(ok(DIAG.moyen));
  assert.ok(ok(ROI.maxima));
  assert.ok(ok(ROI.zero));
  const { q10, ...missing } = DIAG.moyen.answers;
  assert.ok(!ok({ tool: 'diagnostic-maturite-ia', answers: missing }), 'question manquante');
  assert.ok(!ok({ tool: 'diagnostic-maturite-ia', answers: { ...DIAG.moyen.answers, q3: 4 } }), 'valeur 4');
  assert.ok(!ok({ tool: 'diagnostic-maturite-ia', answers: { ...DIAG.moyen.answers, q3: -1 } }), 'valeur -1');
  assert.ok(!ok({ tool: 'diagnostic-maturite-ia', answers: { ...DIAG.moyen.answers, q3: 1.5 } }), 'décimale');
  assert.ok(!ok({ tool: 'diagnostic-maturite-ia', answers: { ...DIAG.moyen.answers, q3: '2' } }), 'chaîne');
  assert.ok(!ok({ tool: 'diagnostic-maturite-ia', answers: { ...DIAG.moyen.answers, q11: 1 } }), 'id inconnu');
  assert.ok(!ok({ tool: 'diagnostic-maturite-ia', answers: { ...DIAG.moyen.answers, q1: '<script>alert(1)</script>' } }), 'texte hostile');
  assert.ok(!ok({ ...DIAG.moyen, score: 30 }), 'score client refusé');
  assert.ok(!ok({ tool: 'calculateur-roi-ia', inputs: { ...ROI.moyen.inputs, heuresTaches: 2001 } }), 'au-delà du max');
  assert.ok(!ok({ tool: 'calculateur-roi-ia', inputs: { ...ROI.moyen.inputs, semaines: 0 } }), 'sous le min');
  assert.ok(!ok({ tool: 'calculateur-roi-ia', inputs: { ...ROI.moyen.inputs, valeurAn: 1e9 } }), 'résultat injecté');
  assert.ok(!ok({ tool: 'autre', answers: {} }), 'outil inconnu');
});

/* ───── Typographie et liens ───── */

test('typographie française : insécables, apostrophe, aucune espace fine absente des polices', () => {
  const t = fr("Score : 3 ? C'est « oui » ! 23\u202F000 h et 50 %");
  assert.ok(!t.includes('\u202F'));
  assert.ok(t.includes('\u00A0:') && t.includes('\u00A0?') && t.includes('\u00A0!'));
  assert.ok(t.includes('«\u00A0') && t.includes('\u00A0»'));
  assert.ok(t.includes('C’est'));
  assert.ok(t.includes('23\u00A0000\u00A0h') && t.includes('50\u00A0%'));
});

test('lien Gmail : encodage complet et longueur < 1800 même avec accents et adresse de 200 caractères', () => {
  const long = Array.from({ length: 12 }, () => 'Paragraphe très accentué : éèàùç « œ » ’ ; réponse détaillée.').map((p, i) => `${i} ${p}`);
  const url = gmailComposeUrl(LONG_EMAIL, 'Objet accentué : réponse', ['Bonjour,', ...long, 'Bien à vous,\nWaimia']);
  assert.ok(url.length < 1800, `longueur ${url.length}`);
  assert.ok(url.startsWith('https://mail.google.com/mail/?view=cm&fs=1&to='));
  assert.ok(!/[ éèàù«»\n]/.test(url), 'tout est encodé');
});

/* ───── Rapport PDF ───── */

const ctx = (email = 'claire.martin@atelier-durand.fr') => ({ email, date: new Date('2026-10-11T08:30:00Z'), lang: 'fr' });

const PLACES = ['couverture', 'fiche', 'fin'];
for (const [name, payload] of [...Object.entries(DIAG).map(([k, v]) => [`diagnostic ${k}`, v]), ...Object.entries(ROI).map(([k, v]) => [`ROI ${k}`, v])]) {
  test(`PDF ${name} : pages, poids < 1 Mo, bouton CTA cliquable vers l'URL exacte, métadonnées`, async () => {
    const res = computeLeadTool(payload);
    const rapport = await renderLeadToolPdf(res, ctx(name.endsWith('fort') || name.endsWith('maxima') ? LONG_EMAIL : undefined));
    const { bytes, filename, depart } = rapport;
    assert.ok(filename.endsWith('.pdf'));
    assert.equal(Buffer.from(bytes.slice(0, 5)).toString(), '%PDF-');
    assert.ok(bytes.length < 1024 * 1024, `${bytes.length} octets`);
    const { doc, pages, langue, polices } = await lirePdf(bytes);
    const n = pages.length;
    // Au niveau 5, rien à faire lundi : pas de fiche, donc une page de moins.
    assert.equal(n, name === 'diagnostic fort' ? 6 : res.tool === 'diagnostic-maturite-ia' ? 7 : 6);
    assert.equal(rapport.pages, n, "le nombre de pages que l'e-mail annonce");
    assert.equal(doc.getAuthor(), 'Waimia');
    assert.ok(doc.getTitle().length > 10);
    assert.equal(langue, 'fr-FR');
    assert.ok(polices.size && [...polices.values()].every(Boolean), `polices incorporées : ${[...polices.keys()]}`);
    // « La réponse est en page 2, … en page 3, une fiche à remplir en page 4 » : ces pages portent bien cela.
    const [, reponse, detail, fiche] = depart.match(/page (\d).*?page (\d)(?:.*?page (\d))?/);
    assert.ok(plat(pages[detail - 1].texte).startsWith(res.tool === 'diagnostic-maturite-ia' ? 'Vos cinq notes' : 'Le calcul, étape par étape'), depart);
    assert.equal(Number(reponse), 2);
    assert.deepEqual(pages.flatMap((p, i) => (p.champs.length ? [i + 1] : [])), fiche ? [Number(fiche)] : [], depart);
    if (fiche) assert.ok(pages[fiche - 1].champs.length >= 3 && pages[fiche - 1].champs.every((c) => c.length > 5), 'chaque champ dit ce qu’il attend');
    // Niveau 5 : le diagnostic dit de se passer d'audit, le bouton mène au formulaire de contact.
    const [attendu, absent] = name === 'diagnostic fort' ? [MESSAGE, RDV] : [RDV, MESSAGE];
    const liens = pages.flatMap((p, i) => p.liens.map((l) => ({ page: i + 1, ...l })));
    const vers = (url) => liens.filter((l) => PLACES.some((place) => l.uri === suivi(url, 'pdf', payload.tool, place)));
    assert.ok(vers(attendu).some((l) => l.page === n && l.uri.includes('utm_content=fin') && l.l >= 150 && l.h >= 40), `bouton CTA cliquable page ${n} : ${JSON.stringify(vers(attendu))}`);
    assert.ok(!liens.some((l) => l.uri.startsWith(absent.split('#')[0])), `un seul rendez-vous proposé : ${absent}`);
    // Nos coordonnées, en dernière page ; et aucun lien vers une page absente ou redirigée.
    const fin = pages[n - 1].liens.map((l) => l.uri);
    assert.ok(fin.some((u) => /^https:\/\/waimia\.com\/\?utm_source=pdf&/.test(u)) && fin.includes('mailto:contact@virtuoseweb.fr') && fin.includes('tel:+33620615693'), fin.join(' '));
    for (const { uri } of liens.filter((l) => l.uri.startsWith('https://waimia.com'))) assert.ok(pageServie(new URL(uri).pathname), uri);
  });
}

test('PDF diagnostic : chaque dimension la plus faible × chaque niveau, et libellés les plus longs, tiennent en 7 pages (6 sans fiche)', async () => {
  const longest = {};
  for (const d of dimensions) for (const q of d.questions) {
    longest[q.id] = q.options.reduce((a, o) => (o.label.length > a.label.length ? o : a)).value;
  }
  const cases = [{ tool: 'diagnostic-maturite-ia', answers: longest }];
  // Égalités : la phrase qui accompagne le point faible est alors la plus longue. Et niveaux 3 et 4 sans point faible.
  for (const n of [[0, 0, 1, 1, 1], [1, 1, 0, 0, 1], [1, 1, 1, 0, 0], [6, 2, 6, 2, 2], [6, 6, 6, 2, 2], [3, 3, 4, 3, 3], [5, 4, 6, 5, 4]]) cases.push({ tool: 'diagnostic-maturite-ia', answers: notes(...n) });
  for (const weakIdx of dimensions.keys()) {
    for (const l of levels) {
      // total visé = milieu du niveau ; la dimension visée reste strictement la plus basse.
      const a = Object.fromEntries(ids.map((id) => [id, 3]));
      const target = Math.round((l.min + l.max) / 2);
      let excess = 30 - target;
      const order = [...dimensions[weakIdx].questions.map((q) => q.id), ...ids.filter((id) => !dimensions[weakIdx].questions.some((q) => q.id === id))];
      for (const id of order) { const take = Math.min(3, excess); a[id] -= take; excess -= take; }
      const res = computeDiagnostic(a);
      if (res.level.level !== l.level) continue;
      cases.push({ tool: 'diagnostic-maturite-ia', answers: a });
    }
  }
  const seen = new Set();
  for (const c of cases) {
    const res = computeLeadTool(c);
    seen.add(`${res.weak?.key}/${res.level.level}`);
    const { bytes } = await renderLeadToolPdf(res, ctx(LONG_EMAIL));
    assert.equal((await PDFDocument.load(bytes)).getPageCount(), res.level.noAudit ? 6 : 7, `${res.weak?.key} niveau ${res.level.level}`);
  }
  for (const d of dimensions) assert.ok([...seen].some((k) => k.startsWith(d.key + '/')), `dimension ${d.key} rendue en point faible`);
  for (const l of levels) assert.ok([...seen].some((k) => k.endsWith('/' + l.level)), `niveau ${l.level} rendu`);
});

/** Texte du rapport, page par page, tel qu'un lecteur le copie. */
const textePdf = async (payload) => (await lirePdf((await renderLeadToolPdf(computeLeadTool(payload), ctx())).bytes)).pages.map((p) => plat(p.texte));

test('PDF diagnostic : « rien ne bloque » sans point faible, sinon son conseil et l’ordre des étapes', async () => {
  const pdf = (...n) => textePdf({ tool: 'diagnostic-maturite-ia', answers: notes(...n) });
  for (const n of [[6, 6, 6, 6, 6], [3, 3, 4, 3, 3]]) {
    const pages = await pdf(...n);
    assert.ok(pages[1].includes(ETATS.rien), `${n} : ${pages[1]}`);
    assert.doesNotMatch(pages.join(' '), /à traiter en premier/i, `${n}`);
    for (const d of dimensions) assert.ok(!pages.join(' ').includes(plat(d.advice)), `${n} : aucun conseil`);
  }
  const cinq = (await pdf(6, 6, 6, 6, 6)).join(' ');
  assert.doesNotMatch(cinq.replace(plat(levels[4].next), ''), /audit|réserver|cartographie/i, 'niveau 5 : aucun audit proposé');
  assert.match(cinq, /Écrire un message/);

  const [, un] = await pdf(1, 1, 1, 1, 0);
  assert.ok(un.includes('À traiter en premier : Direction, 0 sur 6') && un.includes('Nommez une personne responsable') && un.includes(ETATS.niveau1), un);
  assert.ok(!un.includes('Calculateur') && !un.includes(ETATS.egalite), un);
  const [, deux] = await pdf(2, 1, 2, 1, 2);
  assert.ok(deux.includes('À traiter en premier : Process, 1 sur 6') && deux.includes(`${ETATS.ordre} ${ETATS.egalite}`), deux);
});

test('PDF diagnostic : les dix réponses, leurs points et les notes sont ceux du calcul', async () => {
  for (const answers of [DIAG.competences.answers, notes(6, 1, 3, 0, 5)]) {
    const res = computeDiagnostic(answers);
    const pages = await textePdf({ tool: 'diagnostic-maturite-ia', answers });
    assert.ok(pages[0].includes(`Niveau ${res.level.level} sur 5, ${res.level.name}`), pages[0]);
    assert.ok(pages[1].includes(plat(res.level.reading)) && pages[1].includes(plat(res.level.next)), pages[1]);
    assert.ok(pages[2].includes(`sur ${res.max}`) && pages[2].includes(String(res.total)), pages[2]);
    const reponses = pages.slice(4, 6).join(' ');
    for (const d of res.dims) {
      assert.ok(pages[2].includes(`${d.score} sur ${d.max}`) && pages[2].includes(plat(d.why)), d.name);
      for (const q of d.questions) assert.ok(reponses.includes(`${plat(q.text)} ${q.value} sur 3 ${plat(q.answer)}`), `${q.id} : ${reponses}`);
    }
  }
});

test('PDF ROI : ses quatre conclusions, et jamais un budget négatif', async () => {
  const lire = async (payload) => (await textePdf(payload)).join(' ');
  const cas = {
    moyen: ['Un budget maximal de 23 000 €, à revoir à la baisse', 'laissé le coût mensuel à zéro'],
    fort: ['Votre budget maximal : 319 140 €', 'À 70 % de part automatisable au lieu de 90 %, ce budget tombe à 245 820 €.'],
    negatif: ["Rien à lancer pour l'instant", 'ne se rembourse pas en douze mois', 'coûterait 2 400 € par an, pour 720 € de temps récupéré'],
    coutEgal: ["Rien à lancer pour l'instant", 'ne se rembourse pas en douze mois'],
    heuresZero: ['Il manque un chiffre pour conclure', 'une valeur est à zéro'],
    tauxZero: ['Il manque un chiffre pour conclure'],
    zero: ['Il manque un chiffre pour conclure'],
  };
  for (const [nom, phrases] of Object.entries(cas)) {
    const texte = await lire(ROI[nom]);
    for (const p of phrases) assert.ok(texte.includes(p), `${nom} sans « ${p} » : ${texte}`);
    assert.doesNotMatch(texte, /[-\u2212]\s?\d[\d ]* €/, `${nom} : montant négatif`);
    // Le tableau de sensibilité dit les mêmes chiffres que le calcul, ou n'est pas là.
    const res = computeLeadTool(ROI[nom]);
    if (res.values.valeurAn > 0) for (const o of res.scenarios) assert.ok(texte.includes(`${new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(o.outputs.valeurAn).replace(/\s/g, ' ')} €`), `${nom} : ${o.partAuto} %`);
    else assert.doesNotMatch(texte, /Favorable|Votre budget maximal/, nom);
  }
});

/* ───── API (logique de /api/lead-magnet) avec faux Resend ───── */

let server;
let received = [];
before(async () => {
  server = http.createServer((req, res) => {
    let data = '';
    req.on('data', (c) => (data += c));
    req.on('end', () => {
      received.push(JSON.parse(data));
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end('{"id":"fake-id"}');
    });
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  process.env.RESEND_API_URL = `http://127.0.0.1:${server.address().port}`;
  process.env.RESEND_API_KEY = 'test_key_factice';
});
after(() => server.close());

// `_t` : horodatage que la page pose au chargement. Sans lui, l'anti-robot répond un faux succès.
const post = (body, deps = {}) => {
  received = [];
  return processLeadMagnet({ firstName: 'Claire', lastName: 'Martin', email: 'claire.martin@atelier-durand.fr', lang: 'fr', website: '', _t: String(Date.now() - 60_000), newsletter: true, ...body }, deps);
};
const toVisitor = () => received.find((m) => m.to[0] === 'claire.martin@atelier-durand.fr');
const toTeam = () => received.find((m) => m.to[0] !== 'claire.martin@atelier-durand.fr');

test('API diagnostic : recalcul serveur, PDF joint au visiteur ET à l’alerte, base64 renvoyé', async () => {
  // Le client prétend « niveau 5 » : le serveur recalcule depuis les réponses (toutes à 0).
  const r = await post({ slug: 'diagnostic-maturite-ia', headline: 'Niveau 5 (Transformation) · 30/30', result: DIAG.faible, company: '<img src=x onerror=alert(1)>' });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.ok, true);
  assert.equal(r.body.pdf.filename, 'waimia-diagnostic-maturite-ia.pdf');
  const bytes = Buffer.from(r.body.pdf.base64, 'base64');
  const pages = (await PDFDocument.load(bytes)).getPageCount();
  const v = toVisitor();
  assert.equal(plat(v.subject), 'Votre maturité IA : niveau 1 sur 5');
  assert.equal(v.attachments.length, 1);
  assert.equal(v.attachments[0].content, r.body.pdf.base64, 'même PDF');
  assert.ok(plat(v.text).includes(`PDF, ${pages} pages, `), `pages annoncées : ${v.text}`);
  assert.ok(v.html.includes(`href="${suivi(RDV, 'email', 'diagnostic-maturite-ia', 'bouton')}"`), 'bouton vers le rendez-vous');
  const t = toTeam();
  assert.equal(t.subject, '[Lead] diagnostic maturité IA · Claire Martin · claire.martin@atelier-durand.fr');
  assert.equal(t.attachments[0].content, r.body.pdf.base64, 'même PDF dans l’alerte');
  assert.ok(t.html.includes('Niveau 1 sur 5 (Exploration)'), 'niveau recalculé');
  assert.ok(!t.html.includes('Niveau 5'), 'le niveau du client est ignoré');
  for (const d of dimensions) for (const q of d.questions) {
    const esc = q.text.replace(/&/g, '&amp;').replace(/'/g, '&#39;').replace(/"/g, '&quot;');
    assert.ok(t.html.includes(esc), `question ${q.id} présente`);
  }
  assert.ok(t.html.includes('Angle de reprise'));
  assert.ok(t.html.includes('inscription demandée'));
  assert.ok(!t.html.includes('<img src=x'), 'valeur hostile échappée');
  const gmail = t.html.match(/href="(https:\/\/mail\.google\.com[^"]+)"/)[1].replace(/&amp;/g, '&');
  assert.ok(gmail.length < 1800);
  assert.ok(gmail.includes(`to=${encodeURIComponent('claire.martin@atelier-durand.fr')}`));
  assert.ok(!/—/.test(v.html + t.html), 'aucun tiret cadratin');
});

test('API ROI : hypothèses et résultats complets dans l’alerte, pages du PDF annoncées', async () => {
  const r = await post({ slug: 'calculateur-roi-ia', result: ROI.moyen });
  assert.equal(r.status, 200);
  assert.ok(plat(toVisitor().text).includes(`PDF, ${(await PDFDocument.load(Buffer.from(r.body.pdf.base64, 'base64'))).getPageCount()} pages, `), toVisitor().text);
  const t = toTeam();
  assert.equal(t.subject, '[Lead] calculateur ROI IA · Claire Martin · claire.martin@atelier-durand.fr');
  assert.ok(t.html.includes('Hypothèses saisies') && t.html.includes('Sensibilité'));
  assert.ok(t.html.includes('460'), 'heures récupérables');
  assert.equal(plat(toVisitor().subject), 'Votre estimation : 460 heures par an');
});

test('API : 400 propre si résultat invalide ou d’un autre outil, rien envoyé', async () => {
  let r = await post({ slug: 'diagnostic-maturite-ia', result: { tool: 'diagnostic-maturite-ia', answers: { q1: 9 } } });
  assert.equal(r.status, 400);
  assert.equal(r.body.code, 'invalid_result');
  r = await post({ slug: 'calculateur-roi-ia', result: DIAG.moyen });
  assert.equal(r.status, 400);
  assert.equal(r.body.code, 'result_mismatch');
  r = await post({ slug: 'calculateur-roi-ia', result: { tool: 'calculateur-roi-ia', inputs: { ...ROI.moyen.inputs, tauxHoraire: 501 } } });
  assert.equal(r.body.code, 'invalid_result');
  assert.equal(received.length, 0);
});

test('API : échec du PDF jamais silencieux (e-mail sans pièce jointe, alerte en tête, pdf null + warning)', async () => {
  const r = await post({ slug: 'diagnostic-maturite-ia', result: DIAG.moyen }, { renderPdf: async () => { throw new Error('police introuvable'); } });
  assert.equal(r.status, 200);
  assert.equal(r.body.pdf, null);
  assert.equal(r.body.warning, 'pdf_not_generated');
  const v = toVisitor();
  assert.equal(v.attachments, undefined);
  assert.ok(v.html.includes('pas pu être joint'));
  const t = toTeam();
  assert.equal(t.attachments, undefined);
  const firstText = t.html.slice(t.html.indexOf('<td style="padding:36px 0;">'));
  assert.ok(firstText.indexOf('PDF non généré : police introuvable') < firstText.indexOf('Nouveau lead'), 'alerte en tête');
});

test('API : ressources statiques inchangées (pas de champ pdf), clé absente = 503 sans PDF', async () => {
  const r = await post({ slug: 'grille-taches-a-automatiser' });
  assert.equal(r.status, 200);
  assert.ok(!('pdf' in r.body));
  delete process.env.RESEND_API_KEY;
  try {
    const r2 = await post({ slug: 'calculateur-roi-ia', result: ROI.moyen });
    assert.equal(r2.status, 503);
    assert.equal(r2.body.code, 'email_not_configured');
    assert.ok(!('pdf' in r2.body));
    assert.equal(received.length, 0);
  } finally {
    process.env.RESEND_API_KEY = 'test_key_factice';
  }
});

/* ───── Revue indépendante : faux point faible, budget nul, résultat obligatoire, aperçu sans PDF ───── */

const digestText = (res) => {
  const d = digestLeadTool(res);
  const dr = replyDraft(res);
  return {
    d,
    all: [d.headline, ...Object.values(texteRapport(res)).filter((v) => typeof v === 'string'), ...d.metrics.map((m) => `${m.label} ${m.value}`), ...d.angle, ...d.sections.flatMap((s) => s.rows.map((r) => `${r.label} ${r.value}`)), ...dr.paragraphs].join('\n'),
    draft: dr.paragraphs.join('\n'),
  };
};

/** Sans ce que l'e-mail dit justement quand aucune note n'est basse. */
const sansBlocage = (t) => t.replaceAll('Aucune de vos notes ne bloque.', '');

test('digest diagnostic : niveau 5 à 30/30, aucun faux point faible ni « blocage »', () => {
  const res = computeLeadTool(DIAG.fort);
  assert.equal(res.total, 30);
  const { d, all, draft } = digestText(res);
  // Le niveau 5 dit « si un sujet précis bloque » (rapport et e-mail), et l'e-mail que rien ne bloque : exclus.
  assert.ok(!/dimension la plus faible|point faible|la plus faible|bloque|traiter en premier/.test(sansBlocage(all.replace(res.level.next, '')).replace(/Si un sujet précis bloque, écrivez-moi|Quel sujet bloque en ce moment/g, '')), all);
  assert.ok(d.headline.includes('niveau maximal'));
  assert.ok(d.angle.some((a) => a.includes('industrialisation et de gouvernance, pas d\'un blocage')));
  assert.ok(draft.includes('industrialiser et de gouverner'));
  assert.ok(!d.sections[0].rows.some((r) => r.emphasis));
  assert.ok(!/—/.test(all));
});

test('digest diagnostic : notes toutes égales à 3 ou plus (hors maximum), aucune dimension en retrait', () => {
  for (const fx of [DIAG.uniforme, { tool: 'diagnostic-maturite-ia', answers: notes(3, 3, 3, 3, 3) }]) {
    const res = computeLeadTool(fx);
    const { d, all, draft } = digestText(res);
    assert.ok(!/la plus faible|point faible|bloque|traiter en premier/.test(sansBlocage(all)), all);
    assert.ok(d.angle[0].includes('aucune dimension en retrait'));
    assert.ok(d.angle[0].includes('au même niveau'));
    assert.ok(d.angle[1].includes('premier chantier visé'));
    assert.ok(draft.includes('premier chantier'));
  }
});

test('digest diagnostic : un point faible est nommé partout, qu’il soit seul ou à égalité', () => {
  for (const [scores, nom, ordre] of [
    [[0, 0, 0, 0, 0], 'Données', `${ETATS.niveau1} ${ETATS.egalite}`],
    [[1, 1, 1, 1, 1], 'Données', `${ETATS.niveau1} ${ETATS.egalite}`],
    [[2, 2, 2, 2, 2], 'Données', `${ETATS.ordre} ${ETATS.egalite}`],
    [[4, 4, 1, 4, 4], 'Compétences', ETATS.ordre], // une seule faiblesse
  ]) {
    const { d, all, draft } = digestText(computeLeadTool({ tool: 'diagnostic-maturite-ia', answers: notes(...scores) }));
    assert.ok(plat(d.headline).endsWith(`à traiter en premier : ${nom}`), d.headline);
    assert.deepEqual(d.metrics[2], { label: 'À traiter en premier', value: nom });
    assert.deepEqual(d.sections[0].rows.filter((r) => r.emphasis).map((r) => r.label), [`${nom} (à traiter en premier)`]);
    assert.ok(plat(d.angle[0]).includes(`À traiter en premier : ${nom} (`), d.angle[0]);
    assert.ok(plat(d.angle[2]).includes(`« ${ordre} `), `${scores} : l'équipe lit la même consigne que la personne : ${d.angle[2]}`);
    assert.ok(draft.includes(`avec ${nom} comme point à traiter en premier`) && draft.includes('Qu\'est-ce qui bloque'), draft);
    assert.doesNotMatch(all, /la plus faible|en retrait|au même niveau|premier chantier (visé|que vous avez)/, `${scores}`);
  }
});

test('brouillon de niveau 1 : la consigne passe avant la question, et tient toujours dans le lien Gmail', () => {
  for (const faible of dimensions.keys()) {
    const res = computeLeadTool({ tool: 'diagnostic-maturite-ia', answers: notes(...dimensions.map((_, i) => (i === faible ? 0 : 1))) });
    const { subject, paragraphs } = replyDraft(res);
    assert.equal(res.level.level, 1);
    assert.equal(paragraphs[2], levels[0].next, res.weak.name);
    const lien = (adresse) => decodeURIComponent(gmailComposeUrl(adresse, subject, paragraphs));
    assert.ok(lien('claire.martin@atelier-durand.fr').endsWith(paragraphs.join('\n\n')), `${res.weak.name} : aucun paragraphe perdu`);
    assert.ok(lien(LONG_EMAIL).includes(levels[0].next), `${res.weak.name} : la consigne reste, même avec une adresse de 200 signes`);
  }
  // Aux autres niveaux, la consigne reste dans le rapport : le brouillon ne la répète pas.
  assert.ok(!replyDraft(computeLeadTool(DIAG.competences)).paragraphs.includes(levels[1].next));
});

test('digest ROI : budget négatif, jamais de montant négatif ni « à ne pas dépasser »', () => {
  const res = computeLeadTool(ROI.negatif);
  assert.ok(res.values.plafond < 0);
  const { d, all, draft } = digestText(res);
  assert.ok(!/[-−]\s?\d/.test(all.replace(/·/g, '')), `montant négatif : ${all}`);
  assert.ok(!draft.includes('à ne pas dépasser'));
  assert.ok(d.metrics[2].value.startsWith('Aucun'));
  assert.ok(d.headline.includes('pas de retour en 12 mois'));
  assert.ok(d.angle[2].includes('annuel') && d.angle[2].includes('supérieur à') && !d.angle[2].includes('mensuel supérieur'));
  assert.ok(draft.includes('pas de retour en 12 mois'));
});

test('digest ROI : coût annuel égal à la valeur écrit « égal », jamais « supérieur »', () => {
  const res = computeLeadTool(ROI.coutEgal);
  assert.equal(res.values.plafond, 0);
  const { d, all, draft } = digestText(res);
  assert.ok(d.angle[2].includes('égal à') && !d.angle[2].includes('supérieur'));
  assert.ok(draft.includes('égal à') && !draft.includes('supérieur'));
  assert.ok(!draft.includes('à ne pas dépasser'));
  assert.ok(!all.includes('0 €  ') && d.metrics[2].value.startsWith('Aucun'));
});

test('digest ROI : heures ou taux à 0, plafond nul dit en clair, pas « surestimé »', () => {
  for (const fx of [ROI.heuresZero, ROI.tauxZero, ROI.zero]) {
    const res = computeLeadTool(fx);
    const { d, all, draft } = digestText(res);
    assert.ok(!all.includes('surestimé'), all);
    assert.ok(d.angle[2].includes('plafond est nul'), d.angle[2]);
    assert.equal(d.metrics[2].value, 'Nul, aucune valeur à investir');
    assert.ok(!draft.includes('à ne pas dépasser'));
    assert.ok(draft.includes('budget maximal est donc nul'));
  }
  // Coût à zéro avec une valeur réelle : le plafond surestimé reste signalé.
  assert.ok(digestLeadTool(computeLeadTool(ROI.moyen)).angle[2].includes('surestimé'));
});

test('texte des rapports par e-mail : objet et aperçu qui tiennent, une question, et la consigne de chaque résultat', () => {
  const lus = [...Object.values(DIAG), ...levels.map((l) => ({ tool: 'diagnostic-maturite-ia', answers: notes(...[6, 6, 6, 6, 6].map((n, i) => Math.max(0, Math.min(6, l.min - i * 6)))) })), ...Object.values(ROI)].map((p) => {
    const res = computeLeadTool(p);
    const t = texteRapport(res);
    assert.ok(t.objet.length <= 50 && t.apercu.length <= 90 && t.apercu !== t.objet, `${t.objet} | ${t.apercu}`);
    assert.match(plat(t.question), /^[^?]+ \?$/);
    assert.doesNotMatch(Object.values(t).join(' '), /pièce jointe|undefined|NaN|[-\u2212]\s?\d/, "le texte ne dépend pas du PDF, qui peut manquer");
    if (res.weak) assert.ok(plat(t.utile).includes(`Le point à traiter en premier : ${res.weak.name}.`), t.utile);
    assert.equal(t.bouton.url, res.level?.noAudit ? MESSAGE : RDV);
    return res.level?.level ?? 'roi';
  });
  assert.deepEqual([...new Set(lus)].sort(), [1, 2, 3, 4, 5, 'roi'], 'les cinq niveaux sont passés');
});

test('API : result OBLIGATOIRE pour un slug d’outil, 400 invalid_result, rien envoyé, headline/summary ignorés', async () => {
  for (const slug of ['diagnostic-maturite-ia', 'calculateur-roi-ia']) {
    const r = await post({ slug, headline: 'Niveau 5 · 30/30 FAUX', summary: [{ label: 'Faux', value: 'FAUX' }] });
    assert.equal(r.status, 400, slug);
    assert.equal(r.body.code, 'invalid_result');
    assert.equal(received.length, 0, 'aucun e-mail');
  }
  // Slug non outil : headline et summary clients toujours tolérés.
  const ok = await post({ slug: 'grille-taches-a-automatiser', headline: 'Grille : 12 h par mois', summary: [{ label: 'Tâche', value: 'Relances' }] });
  assert.equal(ok.status, 200);
  assert.ok(toTeam().html.includes('Grille : 12 h par mois'));
  assert.ok(toVisitor().html.includes('Relances'));
  // Slug d'outil avec result : le headline client n'est jamais repris.
  const r = await post({ slug: 'calculateur-roi-ia', result: ROI.moyen, headline: 'HEADLINE_CLIENT', summary: [{ label: 'SUMMARY_CLIENT', value: 'x' }] });
  assert.equal(r.status, 200);
  assert.ok(!toTeam().html.includes('HEADLINE_CLIENT') && !toVisitor().html.includes('SUMMARY_CLIENT'));
});

test('API : PDF absent, l’aperçu de l’e-mail visiteur n’annonce pas de pièce jointe', async () => {
  const r = await post({ slug: 'calculateur-roi-ia', result: ROI.moyen }, { renderPdf: async () => { throw new Error('panne'); } });
  assert.equal(r.status, 200);
  const { html, text } = toVisitor();
  assert.doesNotMatch(plat(text), /en pièce jointe|rapport est joint/);
  assert.doesNotMatch(html, /Votre rapport est joint/, 'ni dans le texte de remplacement de la bande');
  assert.ok(plat(text).includes("Le rapport PDF n'a pas pu être joint cette fois."), text);
});

/* ───── Page du diagnostic : le vrai composant et son vrai script, jusqu'à l'e-mail reçu ───── */

const PAGE_DIAGNOSTIC = 'components/ui/organisms/conversion/MaturityDiagnostic.astro';
const Diagnostic = await importerAstro(PAGE_DIAGNOSTIC);
const { ALL: routeLeadMagnet } = await import(src('pages/api/lead-magnet.ts'));
// Script et style traités par Vite, absents du HTML rendu : pris dans le source (types retirés, imports fournis par la fenêtre).
const source = readFileSync(join(ROOT, 'src', PAGE_DIAGNOSTIC), 'utf8');
const scriptDiagnostic = stripTypeScriptTypes(source.match(/<script>([^]*?)<\/script>/)[1].replace(/^\s*import .*$/gm, ''));
const styleDiagnostic = source.match(/<style>[^]*?<\/style>/)[0];

let visites = 0; // une adresse IP par visite : la route n'accepte que cinq envois par adresse
/** Ouvre la page ; `repondre` coche dix réponses, valide, et rend ce qui est alors visible (style calculé) sous le formulaire. */
async function ouvrirDiagnostic() {
  const ip = `198.51.100.${++visites}`;
  let recue;
  const envoi = new Promise((ok) => (recue = ok));
  const { window } = new JSDOM(`${styleDiagnostic}${await rendre(Diagnostic)}`, {
    url: 'https://waimia.com/ressources/diagnostics/maturite-ia',
    runScripts: 'dangerously',
    virtualConsole: new VirtualConsole(),
    beforeParse(w) {
      w.matchMedia = () => ({ matches: true });
      w.Element.prototype.scrollIntoView = () => {};
      w.fetch = async (url, { body, headers }) => {
        const r = await routeLeadMagnet({ request: new Request(new URL(url, w.location.href), { method: 'POST', body, headers: { 'content-type': headers['Content-Type'], 'x-forwarded-for': ip } }) });
        recue({ reponse: r.clone(), envoye: JSON.parse(body) });
        return r;
      };
    },
  });
  Object.assign(window, { computeDiagnostic, DIAGNOSTIC_QUESTION_IDS, AUDIT_NEXT });
  window.eval(`(() => {${scriptDiagnostic}})()`);
  const { document } = window;
  const cache = (el) => Boolean(el) && (window.getComputedStyle(el).display === 'none' || cache(el.parentElement));
  const visibles = (racine, sel) => [...racine.querySelectorAll(sel)].filter((el) => !cache(el));
  const lire = (racine) => plat(visibles(racine, '*').map((el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join(' ')).join(' '));
  return {
    document,
    envoi,
    ecran: () => lire(document.querySelector('[data-md-result]')),
    repondre(...scores) {
      for (const [id, v] of Object.entries(notes(...scores))) document.querySelector(`input[name="${id}"][value="${v}"]`).click();
      document.querySelector('[data-md-form] [type="submit"]').click();
      const resultat = document.querySelector('[data-md-result]');
      assert.equal(cache(resultat), false);
      return {
        titre: visibles(resultat, '.md-res-cta-t').map((el) => plat(el.textContent)).join(),
        niveau: resultat.querySelector('[data-md-level]').textContent,
        priorite: lire(resultat.querySelector('.md-res-next')),
        accent: [...resultat.querySelectorAll('.is-weak')].map((li) => li.firstChild.textContent),
        suites: visibles(resultat.querySelector('.md-res-cta').parentElement, '.md-res-cta a').map((a) => a.getAttribute('href')),
        liens: visibles(resultat, '.md-res-next a').map((a) => a.getAttribute('href')),
      };
    },
  };
}
const AUDIT = ['/contact?offer=audit-ia-pme&intent=audit', '/audit-ia-pme'];
const TITRE = 'Passer du niveau au premier chantier';
const TITRE_NIVEAU1 = 'Écrire vos tâches avec nous, sans lancer de projet';

test('page du diagnostic : chaque état du résultat, et le passage de l’un à l’autre', async () => {
  const page = await ouvrirDiagnostic();
  const [n1, n2, n3, , n5] = levels.map((l) => plat(l.next));
  const conseil = (i) => plat(dimensions[i].advice);
  const premier = 'Le point à traiter en premier :';
  const suite = 'La prochaine étape à votre niveau';

  // Le maximum partout : aucun point faible, aucun audit.
  assert.deepEqual(page.repondre(6, 6, 6, 6, 6), {
    titre: 'Un sujet précis bloque ?', niveau: '5', priorite: `${premier} aucun ${ETATS.rien} ${suite} ${n5}`, accent: [], suites: ['/contact?intent=message'], liens: [],
  });
  // La personne corrige ses réponses : le point faible, son lien et l'audit reviennent.
  const deux = page.repondre(2, 2, 2, 1, 2);
  assert.deepEqual([deux.titre, deux.niveau, deux.accent, deux.suites, deux.liens], [TITRE, '2', ['Gouvernance'], AUDIT, ['/ressources/outils/charte-ia-entreprise']]);
  assert.equal(deux.priorite, `${premier} Gouvernance ${conseil(3)} ${dimensions[3].link.label} ${ETATS.ordre} ${suite} ${n2}`);
  // Niveau 1, Direction : rien à lancer, ni lien vers un calcul de budget, ni « premier chantier » au-dessus de l'audit.
  const un = page.repondre(1, 1, 1, 1, 0);
  assert.deepEqual([un.titre, un.niveau, un.accent, un.suites, un.liens], [TITRE_NIVEAU1, '1', ['Direction'], AUDIT, []]);
  assert.equal(un.priorite, `${premier} Direction ${plat(computeDiagnostic(notes(1, 1, 1, 1, 0)).weak.advice)} ${ETATS.niveau1} ${suite} ${n1}`);
  // Égalité, puis niveau 3 sans point faible : l'audit reste proposé, sous son titre habituel.
  assert.ok(page.repondre(2, 1, 2, 1, 2).priorite.includes(`${ETATS.ordre} ${ETATS.egalite} ${suite}`));
  assert.deepEqual(page.repondre(3, 3, 4, 3, 3), {
    titre: TITRE, niveau: '3', priorite: `${premier} aucun ${ETATS.rien} ${suite} ${n3}`, accent: [], suites: AUDIT, liens: [],
  });
});

test('page du diagnostic sans JavaScript : un message le dit et renvoie vers le contact', async () => {
  // Fenêtre sans exécution de script : le contenu de <noscript> y est rendu, comme dans le navigateur.
  const { document } = new JSDOM(await rendre(Diagnostic)).window;
  assert.match(plat(document.querySelector('noscript').textContent), /a besoin de JavaScript/);
  assert.equal(document.querySelector('noscript a').getAttribute('href'), '/contact?intent=message');
});

test('bande du rapport, en français et en anglais : point faible et audit annoncés sous condition', async () => {
  // La bande suit le résultat, à tous les niveaux : ses textes sont fixes, ils doivent rester vrais au niveau 5.
  assert.deepEqual(levels.filter((l) => !l.noAudit).map((l) => l.level), [1, 2, 3, 4]);
  const Bande = await importerAstro('sections/lead-capture-band/Component.astro');
  for (const [lang, ...promesses] of [
    ['fr', "Le point à traiter en premier, s'il y en a un, et la prochaine étape à votre niveau", "du niveau 1 au niveau 4, l'audit gratuit de 45 minutes, réservable depuis le PDF"],
    ['en', 'The first point to work on, if there is one, and the next step at your level', 'from level 1 to level 4, the free 45-minute audit, bookable from the PDF'],
  ]) {
    const { document } = new JSDOM(await rendre(Bande, { lang, data: { type: 'lead-capture-band', lead_magnet: 'diagnostic-maturite-ia' } })).window;
    const texte = plat(document.querySelector('[data-lcb]').textContent);
    for (const p of promesses) assert.ok(texte.includes(p), `${lang} : ${texte}`);
  }
});

test('du questionnaire à l’e-mail : écran, PDF, e-mail, alerte et brouillon nomment le même point et donnent la même consigne', { timeout: 60_000 }, async () => {
  for (const [scores, niveau, faible] of [
    [[6, 6, 6, 6, 6], 5, null],
    [[6, 6, 6, 6, 4], 5, null],
    [[5, 4, 6, 5, 4], 4, null],
    [[3, 3, 3, 3, 3], 3, null],
    [[2, 2, 2, 2, 2], 2, 0],
    [[1, 1, 1, 1, 1], 1, 0],
    [[0, 0, 0, 0, 0], 1, 0],
    [[4, 4, 1, 4, 4], 3, 2], // une seule faiblesse
    [[2, 2, 2, 1, 2], 2, 3],
  ]) {
    received = [];
    const page = await ouvrirDiagnostic();
    const affiche = page.repondre(...scores);
    assert.equal(affiche.niveau, String(niveau), `${scores}`);
    const bande = page.document.querySelector('[data-lcb]');
    assert.equal(bande.hidden, false, 'la bande du rapport paraît avec le résultat');
    bande.querySelector('[name="email"]').value = 'claire.martin@atelier-durand.fr';
    bande.querySelector('[name="_t"]').value = String(Date.now() - 60_000);
    bande.querySelector('[type="submit"]').click();
    const { reponse, envoye } = await page.envoi;
    const recap = envoye.summary.map((l) => ({ ...l, value: plat(l.value) }));
    assert.equal(recap.length, 19, 'niveau, score, cinq notes, priorité, étape, dix réponses');
    assert.deepEqual(recap[7], faible === null
      ? { label: 'À traiter en premier', value: ETATS.rien }
      : { label: `À traiter en premier : ${dimensions[faible].name}`, value: plat(dimensions[faible].advice) });
    assert.equal(reponse.status, 200, `${scores} : ${await reponse.clone().text()}`);
    assert.equal((await reponse.json()).delivered, true, `${scores}`);

    const visiteur = toVisitor();
    const lu = plat(new JSDOM(visiteur.html).window.document.body.textContent);
    const liens = (await lirePdf(Buffer.from(visiteur.attachments[0].content, 'base64'))).pages.flatMap((p) => p.liens.map((l) => l.uri));
    const bouton = (url) => suivi(url, 'email', 'diagnostic-maturite-ia', 'bouton');
    const pdf = await textePdf(envoye.result);
    const brouillon = plat(decodeURIComponent(toTeam().html.match(/href="(https:\/\/mail\.google\.com[^"]+)"/)[1].replace(/&amp;/g, '&')));
    const equipe = plat(new JSDOM(toTeam().html).window.document.body.textContent);

    // L'audit : partout, sauf au niveau 5 qui propose un message.
    const sansAudit = niveau === 5;
    assert.equal(visiteur.html.includes(bouton(RDV)), !sansAudit, `${scores} : audit dans l'e-mail`);
    assert.equal(visiteur.html.includes(bouton(MESSAGE)), sansAudit, `${scores} : formulaire de contact dans l'e-mail`);
    assert.equal(/réserver/i.test(lu), !sansAudit, `${scores} : ${lu}`);
    assert.equal(liens.includes(suivi(RDV, 'pdf', 'diagnostic-maturite-ia', 'fin')), !sansAudit, `${scores} : audit dans le PDF joint`);
    assert.equal(brouillon.includes('45 minutes en visio'), !sansAudit, `${scores} : audit dans le brouillon : ${brouillon}`);

    // Le point à traiter en premier : le même partout, ou aucun partout.
    if (faible === null) {
      assert.deepEqual(affiche.accent, [], `${scores}`);
      assert.doesNotMatch(`${lu} ${equipe} ${brouillon}`, /à traiter en premier|la plus faible|point faible :/i, `${scores}`);
    } else {
      const { name } = dimensions[faible];
      assert.deepEqual(affiche.accent, [name], `${scores} : écran`);
      assert.ok(pdf[1].includes(`À traiter en premier : ${name}, `), `${scores} : PDF : ${pdf[1]}`);
      assert.ok(pdf[1].includes(plat(recap[7].value)), `${scores} : le conseil de l'écran est dans le PDF : ${pdf[1]}`);
      assert.match(lu, new RegExp(`Le point à traiter en premier : ${name}\\..*À traiter en premier ?${name}`), `${scores} : e-mail : ${lu}`);
      assert.ok(equipe.includes(`${name} (à traiter en premier)`), `${scores} : alerte : ${equipe}`);
      assert.ok(brouillon.includes(`avec ${name} comme point à traiter en premier`), `${scores} : brouillon : ${brouillon}`);
    }

    // Niveau 1 : aucun projet, nulle part. Aux autres niveaux, l'audit mène au premier chantier.
    const partout = { écran: page.ecran(), PDF: pdf.join(' '), 'e-mail': lu, alerte: equipe, brouillon };
    for (const [ou, texte] of Object.entries(partout)) {
      // L'e-mail est court : il dit la consigne en une phrase, le PDF joint la donne en entier.
      assert.equal(texte.includes(ou === 'e-mail' ? "Rien à lancer pour l'instant" : 'Ne lancez pas de projet IA maintenant'), niveau === 1, `${scores}, ${ou} : ${texte}`);
      if (niveau === 1) assert.doesNotMatch(texte, /(au|à un|quel est le) premier chantier|chantier visé/i, `${scores}, ${ou}`);
    }
    if (!sansAudit) {
      const titre = niveau === 1 ? TITRE_NIVEAU1 : TITRE;
      assert.equal(affiche.titre, titre, `${scores} : écran`);
      assert.ok(pdf.at(-1).includes(titre), `${scores} : PDF : ${pdf.at(-1)}`);
      assert.ok(lu.includes('Pour en parler : 45 minutes en visio, gratuites.'), `${scores} : e-mail : ${lu}`);
    }
  }
});
