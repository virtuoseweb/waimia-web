/**
 * templates-n8n.test.mjs · les dix modèles n8n de public/templates-n8n/ font ce que leur fiche annonce.
 *
 * Chaque test lance le modèle entier dans le petit moteur de _moteur-n8n.mjs, puis lit ce que reçoivent
 * Gmail, Slack, Google Sheets et HubSpot : jamais le nom d'un nœud, seulement ses effets.
 * Limite : n8n n'est pas lancé et Claude répond par des réponses simulées, aux formes de sa documentation.
 * Usage : node --test scripts/tests/templates-n8n.test.mjs
 *         MODELES_N8N_DIR=<dossier> pour rejouer les mêmes tests sur d'autres fichiers.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { charger, courriel, departs, executer, fuseau, logo, pdf, SECRET, utiles } from './_moteur-n8n.mjs';
import page from '../../packages/papier/textes/templates-n8n.mjs';

const DOSSIER = process.env.MODELES_N8N_DIR ?? fileURLToPath(new URL('../../public/templates-n8n/', import.meta.url));
const SLUGS = readdirSync(DOSSIER).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)).sort();
const JOUR = 86_400_000;
const LUNDI = new Date('2026-12-28T08:00:00Z'); // lundi 28 décembre 2026, 9 h à Paris
const CLAUDE = 'https://api.anthropic.com/v1/messages';

// ─── réponses de Claude ──────────────────────────────────────────────────────────────────
const REFLEXION = { type: 'thinking', thinking: '', signature: 'x' };
const texte = (text) => ({ type: 'text', text });
const rep = (content, stop_reason = 'end_turn') => ({ statut: 200, corps: { id: 'msg_1', type: 'message', role: 'assistant', content, stop_reason } });
/** Texte seul par défaut : un test ciblé ne tombe ainsi que pour son propre défaut. */
const ok = (t) => rep([texte(t)]);

/** http(claude, hubspot) : doublure des appels ; `claude` reçoit la requête et le rang de l'appel. */
const http = (claude, hubspot = () => ({ statut: 201, corps: { id: '101' } })) => {
  let n = 0;
  return async (q) => {
    if (q.url === CLAUDE) return claude(q, n++);
    if (q.url.startsWith('https://api.hubapi.com/')) return hubspot(q);
    throw new Error(`Test : adresse inattendue ${q.url}`);
  };
};

// ─── lecture des effets ──────────────────────────────────────────────────────────────────
const nu = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const de = (r, type) => r.effets.filter((e) => e.type === type);
const visibles = (r) => r.effets.filter((e) => e.type !== 'http');
/** Valeur d'une colonne, sans tenir compte des majuscules ni des accents du titre. */
const col = (ligne, nom) => Object.entries(ligne).find(([k]) => nu(k) === nu(nom))?.[1];
const demande = (r, i = 0) => {
  const { corps } = de(r, 'http').filter((e) => e.url === CLAUDE)[i];
  return corps.messages[0].content;
};

/** Rien d'absurde ne part chez quelqu'un, et aucune expression ne tombe en erreur. */
function sain(r) {
  assert.deepEqual(r.erreurs, [], 'le workflow va au bout');
  assert.deepEqual(r.fautives, [], 'aucune expression en erreur');
  for (const e of visibles(r)) {
    assert.doesNotMatch(JSON.stringify(e), /undefined|NaN|\[object Object\]/, `« ${e.noeud} » écrit une valeur absurde`);
    if (e.type !== 'feuille') assert.ok(typeof e.texte === 'string' && e.texte.trim(), `« ${e.noeud} » envoie un texte vide`);
  }
}

// ─── un cas nominal par modèle ───────────────────────────────────────────────────────────
const facture = (f = {}) => ({ numero: 'F-12', client: 'Durand', email: 'compta@durand.fr', montant: 1200, echeance: '2026-12-10', statut: 'à encaisser', litige: '', paliers_envoyes: 0, ...f });
const lue = (f = {}) => ({ fournisseur: 'Martin', siren: '732829320', numero: 'A-101', date: '2026-12-15', total_ht: 100, total_tva: 20, total_ttc: 120, iban: '', ...f });
const TEXTE_PDF = 'Facture A-101 Martin SIREN 732 829 320 Total HT 100,00 TVA 20,00 TTC 120,00';
const prospect = { email: 'Lea@Exemple.fr', prenom: 'Léa', nom: 'Petit', entreprise: 'Petit SARL', message: 'Je veux un devis cette semaine.' };
const arrivee = { prenom: 'Nora', poste: 'Comptable', date_arrivee: '04/01/2027', manager_email: 'chef@exemple.fr', equipe: 'Finance' };
const article = (n) => ({ title: `Texte ${n}`, link: `https://officiel.exemple/${n}`, contentSnippet: `Extrait ${n}` });
const FLUX = { 'https://VOTRE-FLUX-RSS-1': [article(1)], 'https://VOTRE-FLUX-RSS-2': [article(2)] };

/**
 * reponse : ce que Claude rend (objet = JSON attendu, chaîne = texte attendu).
 * monde   : les services au départ.
 * reussi  : vérifie l'effet utile.
 * repli   : vérifie que rien de faux ne part, et rend le texte où une personne doit lire le motif.
 */
const CAS = {
  'tri-emails-claude': {
    reponse: { categorie: 'support', resume: 'Chaudière en panne.', urgent: true, brouillon: 'Bonjour, un technicien vous rappelle.' },
    monde: () => ({ courrier: [courriel({ objet: 'Panne', texte: 'Ma chaudière ne démarre plus.' })], feuilles: { 'A traiter': [] } }),
    reussi(r, x) {
      const [b] = de(r, 'brouillon');
      assert.equal(b.texte, x.brouillon);
      assert.match(b.a, /client@exemple\.fr/);
      assert.equal(de(r, 'feuille').length, 0);
    },
    repli(r) {
      assert.equal(de(r, 'brouillon').length, 0);
      return JSON.stringify(de(r, 'feuille').map((e) => e.ligne));
    },
  },
  'relance-factures-impayees': {
    reponse: 'Bonjour,\n\nLa facture F-12 reste due.\n\nCordialement',
    monde: () => ({ feuilles: { Factures: [facture()] } }),
    reussi(r, x, m) {
      assert.equal(de(r, 'brouillon')[0].texte, x);
      assert.equal(de(r, 'brouillon')[0].a, 'compta@durand.fr');
      assert.equal(m.feuilles.Factures[0].paliers_envoyes, 2);
    },
    repli(r, m) {
      assert.equal(de(r, 'brouillon').length, 0, 'aucun brouillon');
      assert.equal(m.feuilles.Factures[0].paliers_envoyes, 0, 'le palier n’est pas noté');
      return JSON.stringify(m.feuilles.Factures[0]);
    },
  },
  'saisie-factures-fournisseurs': {
    reponse: lue(),
    monde: () => ({ courrier: [courriel({ de: 'facturation@martin.fr', objet: 'Votre facture', pieces: [pdf(TEXTE_PDF)] })], feuilles: { 'Factures fournisseurs': [] } }),
    reussi(r) {
      const [f] = de(r, 'feuille');
      assert.equal(col(f.ligne, 'statut'), 'à valider');
      assert.equal(col(f.ligne, 'numero'), 'A-101');
    },
    repli(r) {
      const lignes = de(r, 'feuille').map((e) => e.ligne);
      assert.deepEqual(lignes.map((l) => col(l, 'statut')), ['à vérifier']);
      return JSON.stringify(lignes);
    },
  },
  'qualification-leads-hubspot': {
    reponse: { niveau: 'chaud', besoin: 'Un devis cette semaine.', raison: 'Demande précise.' },
    monde: () => ({ requete: { headers: { 'x-secret': SECRET }, body: prospect } }),
    reussi(r, x) {
      assert.equal(de(r, 'http').filter((e) => e.url.includes('hubapi')).length, 1);
      assert.match(de(r, 'slack')[0].texte, new RegExp(x.besoin.replace('.', '\\.')));
    },
    repli(r) {
      assert.equal(de(r, 'http').filter((e) => e.url.includes('hubapi')).length, 1, 'le contact est quand même envoyé à HubSpot');
      return de(r, 'slack').map((e) => e.texte).join('\n');
    },
  },
  'veille-reglementaire': {
    reponse: 'Texte 1 : résumé.\nQuestion à trancher : sommes-nous concernés ?',
    monde: () => ({ flux: FLUX }),
    reussi(r, x) {
      assert.ok(de(r, 'envoi').some((e) => e.texte.includes(x)));
    },
    repli(r) {
      return de(r, 'envoi').map((e) => e.texte).join('\n');
    },
  },
  'rapport-kpi-slack': {
    reponse: 'Le chiffre d’affaires progresse.',
    monde: () => ({ feuilles: { KPI: [{ semaine: '2026-12-14', ca: 11000 }, { semaine: '2026-12-21', ca: 12000 }] } }),
    reussi(r, x) {
      const [m] = de(r, 'slack');
      assert.ok(m.texte.includes(x));
      assert.match(m.texte, /ca : 12000/);
      assert.match(m.texte, /11000/);
    },
    repli(r) {
      const [m] = de(r, 'slack');
      assert.match(m.texte, /ca : 12000/, 'les chiffres partent même sans commentaire');
      return m.texte;
    },
  },
  'onboarding-salarie': {
    reponse: '- Matériel\n- Accès\n- Point à une semaine',
    monde: () => ({ requete: { headers: { 'x-secret': SECRET }, body: arrivee }, feuilles: { Arrivées: [] } }),
    reussi(r, x) {
      const courrier = [...de(r, 'brouillon'), ...de(r, 'envoi')];
      assert.deepEqual(courrier.map((e) => [e.a, e.texte]), [['chef@exemple.fr', x]]);
      assert.match(de(r, 'slack')[0].texte, /Nora/);
      assert.equal(col(de(r, 'feuille')[0].ligne, 'prenom'), 'Nora');
    },
    repli(r) {
      assert.equal(de(r, 'envoi').length, 0);
      assert.match(de(r, 'slack')[0].texte, /Nora/, 'l’informatique est prévenue quand même');
      return JSON.stringify(de(r, 'feuille').map((e) => e.ligne));
    },
  },
  'reponses-sav-base-connaissance': {
    reponse: { reponse: 'Bonjour, appuyez dix secondes sur le bouton.', sources: ['3'], confiance: 'haute' },
    monde: () => ({
      courrier: [courriel({ objet: 'Reset', texte: 'Comment réinitialiser ?' })],
      feuilles: { 'Base de connaissance': [{ id: 3, question: 'Réinitialiser', reponse: 'Appuyer dix secondes.' }] },
    }),
    reussi(r, x) {
      const [b] = de(r, 'brouillon');
      assert.equal(b.texte, x.reponse);
      assert.match(b.a, /client@exemple\.fr/);
      assert.equal(de(r, 'slack').length, 0);
    },
    repli(r) {
      assert.equal(de(r, 'brouillon').length, 0);
      return de(r, 'slack').map((e) => e.texte).join('\n');
    },
  },
  'publication-linkedin-relecture': {
    reponse: 'Nous avons ouvert un second atelier.\n\n[chiffre à compléter]',
    monde: () => ({ feuilles: { Idees: [{ id: 7, idee: 'Second atelier', faits: 'Ouvert en novembre', statut: 'idée' }] } }),
    reussi(r, x, m) {
      assert.equal(m.feuilles.Idees[0].statut, 'à relire');
      assert.equal(m.feuilles.Idees[0].texte, x);
      assert.match(de(r, 'slack')[0].texte, /relecture/);
    },
    repli(r, m) {
      assert.equal(m.feuilles.Idees[0].statut, 'idée', 'l’idée reste à faire');
      assert.equal(m.feuilles.Idees[0].texte, undefined, 'rien n’est écrit à la place du post');
      return de(r, 'slack').map((e) => e.texte).join('\n');
    },
  },
};

async function jouer(slug, { claude, hubspot, ...o } = {}) {
  const cas = CAS[slug];
  const monde = { maintenant: LUNDI, ...cas?.monde(), ...o };
  const attendu = cas?.reponse;
  const parDefaut = () => ok(typeof attendu === 'string' ? attendu : JSON.stringify(attendu));
  const r = await executer(charger(DOSSIER, slug), { ...monde, http: http(claude ?? parDefaut, hubspot) });
  return Object.assign(r, { monde });
}

// ─── lecture de la réponse de Claude, dans les neuf modèles qui l'appellent ──────────────
const brut = (x) => (typeof x === 'string' ? x : JSON.stringify(x));
const BONNES = {
  'texte seul': (x) => ok(brut(x)),
  'réflexion puis texte': (x) => rep([REFLEXION, texte(brut(x))]),
};
const BONNES_JSON = {
  'JSON entre balises': (x) => ok('```json\n' + brut(x) + '\n```'),
  'JSON après une phrase': (x) => ok('Voici le résultat :\n' + brut(x)),
};
const MAUVAISES = {
  'aucun texte': [() => rep([REFLEXION]), /sans texte/],
  'coupée à max_tokens': [(x) => rep([REFLEXION, texte(brut(x).slice(0, 20))], 'max_tokens'), /coupée/],
  'max_tokens avant tout texte': [() => rep([REFLEXION], 'max_tokens'), /coupée/],
  refus: [() => rep([], 'refusal'), /refus/],
  'appel en échec': [() => ({ statut: 529, corps: { type: 'error', error: { type: 'overloaded_error', message: 'Overloaded' } } }), /échoué/],
};
const MAUVAISES_JSON = {
  'JSON invalide': [() => ok('{"categorie": "support", '), /illisible/],
  'phrase sans JSON': [() => ok('Je ne peux pas classer ce message.'), /illisible/],
};

for (const [slug, cas] of Object.entries(CAS)) {
  const json = typeof cas.reponse === 'object';
  for (const [nom, claude] of Object.entries({ ...BONNES, ...(json && BONNES_JSON) })) {
    test(`${slug} · ${nom} : l'effet utile est là`, async () => {
      const r = await jouer(slug, { claude: () => claude(cas.reponse) });
      sain(r);
      cas.reussi(r, cas.reponse, r.monde);
    });
  }
  for (const [nom, [claude, motif]] of Object.entries({ ...MAUVAISES, ...(json && MAUVAISES_JSON) })) {
    test(`${slug} · ${nom} : une personne lit le motif`, async () => {
      const r = await jouer(slug, { claude: () => claude(cas.reponse) });
      sain(r);
      const lu = cas.repli(r, r.monde);
      assert.match(lu, motif);
      assert.ok(!lu.includes(brut(cas.reponse).slice(0, 20)), 'le texte coupé n’est écrit nulle part');
    });
  }
  test(`${slug} · la requête laisse de la place à la réflexion et suit l'API courante`, async () => {
    const { corps, enTetes } = de(await jouer(slug), 'http').find((e) => e.url === CLAUDE);
    assert.equal(corps.model, 'claude-sonnet-5-6');
    assert.ok(corps.max_tokens >= 8000, `max_tokens = ${corps.max_tokens}`);
    assert.deepEqual(Object.keys(corps).sort(), ['max_tokens', 'messages', 'model', 'system']);
    assert.ok(enTetes['anthropic-version']);
  });
}

// ─── tri des e-mails ─────────────────────────────────────────────────────────────────────
const LONG = `${'Bonjour, voici ma demande. '.repeat(120)}Merci, FIN-DU-MESSAGE`;
const TRI = 'tri-emails-claude';

for (const [slug, n] of [[TRI, 'le tri'], ['reponses-sav-base-connaissance', 'le SAV']]) {
  test(`${slug} · ${n} lit le message entier, pas l'extrait`, async () => {
    const r = await jouer(slug, { courrier: [courriel({ texte: LONG })] });
    assert.match(demande(r), /FIN-DU-MESSAGE/);
  });
  test(`${slug} · un message démesuré est coupé, et Claude le sait`, async () => {
    const r = await jouer(slug, { courrier: [courriel({ texte: 'a'.repeat(400_000) })] });
    assert.ok(demande(r).length < 100_000);
    assert.match(demande(r), /coupé/);
  });
  test(`${slug} · la réponse va à l'adresse de réponse quand l'e-mail en donne une`, async () => {
    const r = await jouer(slug, { courrier: [courriel({ de: 'noreply@site.fr', repondreA: 'lea@exemple.fr' })] });
    assert.equal(de(r, 'brouillon')[0].a, 'lea@exemple.fr');
  });
  test(`${slug} · deux e-mails dans le même relevé : chacun reçoit sa réponse`, async () => {
    const courrier = ['a', 'b'].map((x) => courriel({ id: x, fil: `fil-${x}`, de: `${x}@exemple.fr`, objet: `Objet ${x}`, texte: `Question ${x}` }));
    const r = await jouer(slug, {
      courrier,
      claude: (q) => {
        const x = q.corps.messages[0].content.match(/Question (\w)/)[1];
        return ok(JSON.stringify({ categorie: 'support', brouillon: `Réponse ${x}`, reponse: `Réponse ${x}`, confiance: 'haute' }));
      },
    });
    sain(r);
    assert.deepEqual(
      de(r, 'brouillon').map((b) => [b.a.match(/\w@exemple\.fr/)[0], b.fil, b.objet.slice(-7), b.texte]),
      ['a', 'b'].map((x) => [`${x}@exemple.fr`, `fil-${x}`, `Objet ${x}`, `Réponse ${x}`]),
    );
  });
  // « Re: » est la seule forme que la RFC 5322 (3.6.5) prévoit pour une réponse, et une seule fois.
  test(`${slug} · l'objet du brouillon garde un seul « Re: »`, async () => {
    const r = await jouer(slug, { courrier: [courriel({ objet: 'Re: Devis 12' })] });
    assert.equal(de(r, 'brouillon')[0].objet, 'Re: Devis 12');
  });
}
for (const [nom, reponse, motif] of [
  ['catégorie « autre »', { categorie: 'autre', resume: 'Hors sujet.', urgent: false, brouillon: 'Bonjour.' }, /autre/],
  ['aucun brouillon proposé', { categorie: 'facture', resume: 'Hors sujet.', urgent: false, brouillon: '' }, /brouillon/],
]) {
  test(`${TRI} · ${nom} : la feuille dit de qui vient le message et pourquoi`, async () => {
    const r = await jouer(TRI, { claude: () => ok(JSON.stringify(reponse)) });
    sain(r);
    assert.equal(de(r, 'brouillon').length, 0);
    const [ligne] = r.monde.feuilles['A traiter'];
    assert.equal(col(ligne, 'de'), 'client@exemple.fr');
    assert.equal(col(ligne, 'resume'), 'Hors sujet.');
    assert.match(String(col(ligne, 'motif')), motif);
  });
}

// ─── relance des devis ───────────────────────────────────────────────────────────────────
const DEVIS = 'relance-devis';
const devis = (d = {}) => ({ numero: 'D-1', email: 'a@exemple.fr', objet_devis: 'Devis D-1', date_envoi: '2026-12-21', statut: 'envoyé', relances: 0, fil_gmail: 'fil-1', ...d });
const LIBELLES = { nous: ['SENT'], client: ['INBOX', 'UNREAD'], brouillon: ['DRAFT'] };
const fil = (...messages) => ({ messages: messages.map(([qui, quand], i) => ({ id: `m-${i}`, labelIds: LIBELLES[qui], internalDate: String(Date.parse(quand)) })) });
const ENVOI = ['nous', '2026-12-21T10:00:00Z'];
const relancer = (messages, d = {}, o = {}) => jouer(DEVIS, { feuilles: { Devis: [devis(d)] }, fils: { 'fil-1': fil(...messages) }, ...o });

for (const [nom, messages, d] of [
  ['notre envoi seul', [ENVOI]],
  ['notre envoi et notre première relance', [ENVOI, ['nous', '2026-12-24T08:30:00Z']], { relances: 1, relance_le: '2026-12-24' }],
  ['notre envoi et un brouillon jamais envoyé', [ENVOI, ['brouillon', '2026-12-24T08:30:00Z']], { relances: 1, relance_le: '2026-12-24' }],
  ['la demande du client, puis notre devis', [['client', '2026-12-18T09:00:00Z'], ENVOI]],
  ['un échange, puis notre devis', [['client', '2026-12-17T09:00:00Z'], ['nous', '2026-12-18T09:00:00Z'], ['client', '2026-12-19T09:00:00Z'], ENVOI]],
]) {
  test(`${DEVIS} · ${nom} : le client n'a pas répondu, le brouillon part`, async () => {
    const r = await relancer(messages, d);
    sain(r);
    assert.equal(de(r, 'brouillon').length, 1);
    assert.deepEqual([de(r, 'brouillon')[0].a, de(r, 'brouillon')[0].fil], ['a@exemple.fr', 'fil-1']);
    assert.notEqual(r.monde.feuilles.Devis[0].statut, 'réponse reçue');
    assert.equal(Number(r.monde.feuilles.Devis[0].relances), (d?.relances ?? 0) + 1);
  });
}
test(`${DEVIS} · l'objet du brouillon est « Re: » suivi de l'objet du devis`, async () => {
  const r = await relancer([ENVOI]);
  assert.equal(de(r, 'brouillon')[0].objet, 'Re: Devis D-1');
});
for (const [nom, messages] of [
  ['une réponse du client', [ENVOI, ['client', '2026-12-22T09:00:00Z']]],
  ['une réponse du client le jour même', [ENVOI, ['client', '2026-12-21T15:00:00Z']]],
  ['une réponse du client, à laquelle nous avons répondu', [ENVOI, ['client', '2026-12-22T09:00:00Z'], ['nous', '2026-12-22T10:00:00Z']]],
]) {
  test(`${DEVIS} · ${nom} arrête les relances`, async () => {
    const r = await relancer(messages);
    sain(r);
    assert.equal(de(r, 'brouillon').length, 0);
    assert.equal(r.monde.feuilles.Devis[0].statut, 'réponse reçue');
  });
}
for (const [forme, date_envoi, attendu] of [
  ['05/12/2026 est le 5 décembre', '05/12/2026', 1],
  ['26/12/2026 est lue, il y a deux jours', '26/12/2026', 0],
  ['2026-12-21 est lue', '2026-12-21', 1],
]) {
  test(`${DEVIS} · date ${forme}`, async () => {
    const r = await relancer([['nous', '2026-12-05T10:00:00Z']], { date_envoi });
    sain(r);
    assert.equal(de(r, 'brouillon').length, attendu);
    assert.equal(r.monde.feuilles.Devis[0].probleme || '', '');
  });
}
test(`${DEVIS} · 05/12 n'est pas le 12 mai : pas de relance deux jours après l'envoi`, async () => {
  const r = await relancer([['nous', '2026-12-05T10:00:00Z']], { date_envoi: '05/12/2026' }, { maintenant: new Date('2026-12-07T08:00:00Z') });
  sain(r);
  assert.equal(de(r, 'brouillon').length, 0);
});
for (const date_envoi of ['le 21 décembre', '12/23/2026', '31/02/2026', '']) {
  test(`${DEVIS} · date « ${date_envoi} » : signalée dans la feuille, sans bloquer les autres devis`, async () => {
    const feuilles = { Devis: [devis({ date_envoi }), devis({ numero: 'D-2', email: 'b@exemple.fr', fil_gmail: 'fil-2' })] };
    const r = await jouer(DEVIS, { feuilles, fils: { 'fil-1': fil(ENVOI), 'fil-2': fil(ENVOI) } });
    sain(r);
    assert.deepEqual(de(r, 'brouillon').map((b) => b.a), ['b@exemple.fr']);
    assert.match(feuilles.Devis[0].probleme, /date_envoi/);
    assert.equal(feuilles.Devis[0].statut, 'envoyé', 'le statut ne bouge pas : la ligne repart dès la date corrigée');
    feuilles.Devis[0].date_envoi = '21/12/2026';
    const apres = await jouer(DEVIS, { feuilles, fils: { 'fil-1': fil(ENVOI), 'fil-2': fil(ENVOI) } });
    assert.deepEqual(de(apres, 'brouillon').map((b) => b.a), ['a@exemple.fr']);
    assert.equal(feuilles.Devis[0].probleme, '', 'le signalement s’efface');
  });
}
for (const [nom, fil_gmail] of [['un fil introuvable', 'perdu'], ['une case fil_gmail vide', '']]) {
  test(`${DEVIS} · ${nom} : signalé, sans relance à l'aveugle ni blocage des autres devis`, async () => {
    const feuilles = { Devis: [devis({ fil_gmail }), devis({ numero: 'D-2', email: 'b@exemple.fr', fil_gmail: 'fil-2' })] };
    const r = await jouer(DEVIS, { feuilles, fils: { 'fil-2': fil(ENVOI) } });
    sain(r);
    assert.deepEqual(de(r, 'brouillon').map((b) => [b.a, b.fil]), [['b@exemple.fr', 'fil-2']]);
    assert.match(feuilles.Devis[0].probleme, /fil/);
    assert.equal(feuilles.Devis[1].relances, 1);
  });
}
test(`${DEVIS} · « Envoyé » avec une majuscule ou un espace compte comme « envoyé »`, async () => {
  assert.equal(de(await relancer([ENVOI], { statut: 'Envoyé ' }), 'brouillon').length, 1);
  assert.equal(de(await relancer([ENVOI], { statut: 'refusé' }), 'brouillon').length, 0);
});
test(`${DEVIS} · deux lignes au même numéro : signalées, aucun brouillon`, async () => {
  // La feuille est mise à jour par numéro : n8n ne modifie que la première ligne trouvée.
  const feuilles = { Devis: [devis(), devis({ email: 'b@exemple.fr' })] };
  const r = await jouer(DEVIS, { feuilles, fils: { 'fil-1': fil(ENVOI) } });
  sain(r);
  assert.equal(de(r, 'brouillon').length, 0);
  assert.match(feuilles.Devis[0].probleme, /double/);
});
test(`${DEVIS} · une ligne sans numéro arrête le workflow avec un message clair, avant tout brouillon`, async () => {
  const r = await relancer([ENVOI], { numero: '' });
  assert.equal(de(r, 'brouillon').length, 0);
  assert.match(r.erreurs[0].message, /numero/);
});
/** Joue chaque départ prévu par le déclencheur, comme le ferait n8n ; la personne envoie chaque brouillon. */
async function vie(debut, fin, d) {
  const feuilles = { Devis: [devis(d)] };
  const messages = [['nous', `${d.envoye_le}T10:00:00Z`]];
  const jours = [];
  for (const maintenant of departs(charger(DOSSIER, DEVIS), new Date(debut), new Date(fin))) {
    const r = await jouer(DEVIS, { maintenant, feuilles, fils: { 'fil-1': fil(...messages) } });
    sain(r);
    if (de(r, 'brouillon').length) {
      jours.push(maintenant.toISOString().slice(0, 10));
      messages.push(['nous', new Date(maintenant.getTime() + 3_600_000).toISOString()]);
    }
  }
  return { jours, statut: feuilles.Devis[0].statut };
}
test(`${DEVIS} · J+3, J+7, puis à appeler : deux brouillons et pas un de plus`, async () => {
  const v = await vie('2026-12-14', '2027-01-09', { envoye_le: '2026-12-14', date_envoi: '14/12/2026' });
  assert.deepEqual(v, { jours: ['2026-12-17', '2026-12-21'], statut: 'à appeler' });
});
test(`${DEVIS} · un vieux devis ne reçoit pas ses deux relances à un jour d'écart`, async () => {
  const v = await vie('2026-12-14', '2027-01-09', { envoye_le: '2026-11-02', date_envoi: '02/11/2026' });
  assert.deepEqual(v, { jours: ['2026-12-14', '2026-12-17'], statut: 'à appeler' });
});

// ─── relance des factures ────────────────────────────────────────────────────────────────
const IMPAYES = 'relance-factures-impayees';
const relance = (f, o = {}) => jouer(IMPAYES, { feuilles: { Factures: [facture(f)] }, ...o });

test(`${IMPAYES} · 10/12/2026 est le 10 décembre : palier 2, pas « dernier rappel »`, async () => {
  const r = await relance({ echeance: '10/12/2026' });
  sain(r);
  assert.match(demande(r), /Palier : 2/);
  assert.match(demande(r), /Jours de retard : 18/);
});
test(`${IMPAYES} · une facture pas encore échue n'est pas relancée`, async () => {
  const r = await relance({ echeance: '05/01/2027' });
  sain(r);
  assert.equal(de(r, 'http').length, 0);
});
// Les trois paliers de la fiche (1, 15 et 30 jours), la veille et le jour de chacun.
for (const [jours, palier] of [[0, 0], [1, 1], [14, 1], [15, 2], [29, 2], [30, 3]]) {
  test(`${IMPAYES} · retard de ${jours} j : ${palier ? `palier ${palier}` : 'aucune relance'}`, async () => {
    const Factures = [facture({ echeance: new Date(LUNDI.getTime() - jours * JOUR).toISOString().slice(0, 10) })];
    const r = await jouer(IMPAYES, { feuilles: { Factures } });
    sain(r);
    assert.equal(de(r, 'brouillon').length, palier ? 1 : 0);
    if (palier) assert.match(demande(r), new RegExp(`Palier : ${palier}\\b`));
    assert.equal(Factures[0].paliers_envoyes, palier);
  });
}
test(`${IMPAYES} · une échéance illisible est signalée, les autres factures partent`, async () => {
  const Factures = [facture({ echeance: 'fin décembre' }), facture({ numero: 'F-13', email: 'b@exemple.fr' })];
  const r = await jouer(IMPAYES, { feuilles: { Factures } });
  sain(r);
  assert.deepEqual(de(r, 'brouillon').map((b) => b.a), ['b@exemple.fr']);
  assert.match(Factures[0].probleme, /echeance/);
  assert.equal(Factures[0].paliers_envoyes, 0);
});
for (const litige of ['oui', 'Oui', 'OUI ', true, 'en cours']) {
  test(`${IMPAYES} · litige ${JSON.stringify(litige)} : aucune relance`, async () => {
    const r = await relance({ litige });
    sain(r);
    assert.equal(visibles(r).length, 0);
  });
}
for (const litige of ['', 'non', 'Non', false, undefined]) {
  test(`${IMPAYES} · litige ${JSON.stringify(litige)} : la relance part`, async () => {
    assert.equal(de(await relance({ litige }), 'brouillon').length, 1);
  });
}
test(`${IMPAYES} · « À encaisser » avec une majuscule compte, « payée » non`, async () => {
  assert.equal(de(await relance({ statut: 'À encaisser' }), 'brouillon').length, 1);
  assert.equal(de(await relance({ statut: 'payée' }), 'brouillon').length, 0);
});
test(`${IMPAYES} · sans texte de Claude, la relance est retentée le lundi suivant`, async () => {
  const feuilles = { Factures: [facture()] };
  await jouer(IMPAYES, { feuilles, claude: () => rep([REFLEXION], 'max_tokens') });
  const r = await jouer(IMPAYES, { feuilles, maintenant: new Date(LUNDI.getTime() + 7 * JOUR) });
  assert.equal(de(r, 'brouillon').length, 1);
  assert.equal(feuilles.Factures[0].probleme, '');
});
test(`${IMPAYES} · deux factures, une seule réponse exploitable : chacune suit sa route`, async () => {
  const Factures = [facture(), facture({ numero: 'F-13', email: 'b@exemple.fr' })];
  const r = await jouer(IMPAYES, { feuilles: { Factures }, claude: (q) => (/F-12/.test(q.corps.messages[0].content) ? rep([], 'refusal') : ok('Pour F-13')) });
  sain(r);
  assert.deepEqual(de(r, 'brouillon').map((b) => [b.a, b.texte]), [['b@exemple.fr', 'Pour F-13']]);
  assert.match(de(r, 'brouillon')[0].objet, /F-13/);
  assert.deepEqual(Factures.map((f) => f.paliers_envoyes), [0, 2]);
});
test(`${IMPAYES} · deux factures au même numéro : signalées, aucun brouillon`, async () => {
  const Factures = [facture(), facture({ email: 'b@exemple.fr' })];
  const r = await jouer(IMPAYES, { feuilles: { Factures } });
  sain(r);
  assert.equal(de(r, 'brouillon').length, 0);
  assert.match(Factures[0].probleme, /double/);
});
test(`${IMPAYES} · une facture sans numéro arrête le workflow avec un message clair, avant tout brouillon`, async () => {
  const r = await relance({ numero: '' });
  assert.equal(visibles(r).length, 0);
  assert.match(r.erreurs[0].message, /numero/);
});

// ─── un lot de relances interrompu ───────────────────────────────────────────────────────
const TROIS = ['a', 'b', 'c'];
const LOTS = {
  [DEVIS]: {
    onglet: 'Devis',
    ligne: (x) => devis({ numero: `D-${x}`, email: `${x}@exemple.fr`, objet_devis: `Devis D-${x}`, fil_gmail: `fil-${x}` }),
    services: { fils: Object.fromEntries(TROIS.map((x) => [`fil-${x}`, fil(ENVOI)])) },
    attendu: (x) => ({ objet: `Re: Devis D-${x}`, fil: `fil-${x}` }),
    note: { colonne: 'relances', avant: 0, apres: 1 },
    suivant: new Date(LUNDI.getTime() + JOUR),
  },
  [IMPAYES]: {
    onglet: 'Factures',
    ligne: (x) => facture({ numero: `F-${x}`, client: `Client ${x}`, email: `${x}@exemple.fr` }),
    services: { claude: (q) => ok(`Pour F-${q.corps.messages[0].content.match(/F-(\w)/)[1]}`) },
    attendu: (x) => ({ texte: `Pour F-${x}` }),
    note: { colonne: 'paliers_envoyes', avant: 0, apres: 2 },
    suivant: new Date(LUNDI.getTime() + 7 * JOUR),
  },
};
for (const [slug, { onglet, ligne, services, attendu, note, suivant }] of Object.entries(LOTS)) {
  const lot = (corrections = {}) => ({ [onglet]: TROIS.map((x) => ({ ...ligne(x), ...corrections[x] })) });
  const clients = (r) => de(r, 'brouillon').map((b) => String(b.a).charAt(0));
  const notes = (feuilles) => feuilles[onglet].map((l) => l[note.colonne]);
  const { avant, apres } = note;

  test(`${slug} · trois relances : chacune est notée juste après son brouillon, avant la suivante`, async () => {
    const r = await jouer(slug, { feuilles: lot(), ...services });
    sain(r);
    const suite = visibles(r).map((e) => (e.type === 'brouillon' ? `brouillon ${e.a.charAt(0)}` : `note ${e.ligne.numero.slice(-1)}`));
    assert.deepEqual(suite, TROIS.flatMap((x) => [`brouillon ${x}`, `note ${x}`]));
    de(r, 'brouillon').forEach((b, i) => assert.deepEqual(b, { ...b, ...attendu(TROIS[i]) }, 'chaque client reçoit son propre texte'));
    assert.deepEqual(notes(r.monde.feuilles), [apres, apres, apres]);
  });
  test(`${slug} · Gmail refuse le deuxième brouillon : au passage suivant, le premier n'est pas refait`, async () => {
    const feuilles = lot();
    const panne = (_n, p) => (p.options?.sendTo === 'b@exemple.fr' ? 'Gmail indisponible' : undefined);
    // Tant que Gmail refuse cette ligne, elle bloque la suite : la page le dit.
    for (const [maintenant, faits] of [[LUNDI, ['a']], [suivant, []]]) {
      const coupe = await jouer(slug, { feuilles, ...services, maintenant, panne });
      assert.equal(coupe.erreurs.length, 1, 'l’arrêt est visible dans n8n');
      assert.deepEqual([clients(coupe), notes(feuilles)], [faits, [apres, avant, avant]]);
    }
    const reprise = await jouer(slug, { feuilles, ...services, maintenant: suivant });
    sain(reprise);
    assert.deepEqual([clients(reprise), notes(feuilles)], [['b', 'c'], [apres, apres, apres]]);
  });
  test(`${slug} · Gmail refuse le premier brouillon : l'adresse à corriger est quand même signalée dans la feuille`, async () => {
    const feuilles = lot({ b: { email: 'b.exemple.fr' } });
    const r = await jouer(slug, { feuilles, ...services, panne: (_n, p) => (p.options?.sendTo ? 'Gmail indisponible' : undefined) });
    assert.equal(r.erreurs.length, 1);
    assert.deepEqual(clients(r), []);
    assert.match(feuilles[onglet][1].probleme, /email/);
  });
  const ecriture = (n, p) => n.type.endsWith('googleSheets') && p.operation === 'update';
  test(`${slug} · la feuille refuse une écriture, puis répond : aucun brouillon en double`, async () => {
    const feuilles = lot();
    let refus = 0;
    const r = await jouer(slug, { feuilles, ...services, panne: (n, p) => (ecriture(n, p) && refus++ === 0 ? 'Quota exceeded' : undefined) });
    sain(r);
    assert.deepEqual([clients(r), notes(feuilles)], [TROIS, [apres, apres, apres]]);
  });
  test(`${slug} · la feuille ne répond plus : le workflow s'arrête après un seul brouillon`, async () => {
    const r = await jouer(slug, { feuilles: lot(), ...services, panne: (n, p) => (ecriture(n, p) ? 'Service indisponible' : undefined) });
    assert.equal(r.erreurs.length, 1);
    assert.deepEqual(clients(r), ['a'], 'un seul brouillon peut être refait au passage suivant');
  });
  // Une adresse sans « @ » arrête le nœud Gmail ; une case vide y crée un brouillon sans destinataire.
  for (const email of ['b.exemple.fr', '', undefined, 'b@exemple.fr, compta']) {
    test(`${slug} · adresse ${JSON.stringify(email)} : signalée, les deux autres relances partent`, async () => {
      const feuilles = lot({ b: { email } });
      const r = await jouer(slug, { feuilles, ...services });
      sain(r);
      assert.deepEqual([clients(r), notes(feuilles)], [['a', 'c'], [apres, avant, apres]]);
      assert.match(feuilles[onglet][1].probleme, /email/);
      feuilles[onglet][1].email = 'b@exemple.fr';
      const corrigee = await jouer(slug, { feuilles, ...services, maintenant: suivant });
      assert.deepEqual([clients(corrigee), feuilles[onglet][1].probleme], [['b'], '']);
    });
  }
  test(`${slug} · des lignes, mais aucune à relancer : rien ne part et rien n'échoue`, async () => {
    const r = await jouer(slug, { feuilles: { [onglet]: [{ ...ligne('a'), statut: 'payée' }, { ...ligne('b'), statut: '' }] }, ...services });
    sain(r);
    assert.deepEqual(r.effets, []);
  });
}

// ─── factures fournisseurs ───────────────────────────────────────────────────────────────
const SAISIE = 'saisie-factures-fournisseurs';
const saisir = async (f, pieces = [pdf(TEXTE_PDF)]) => {
  const r = await jouer(SAISIE, { courrier: [courriel({ de: 'facturation@martin.fr', objet: 'Votre facture', pieces })], claude: () => ok(JSON.stringify(lue(f))) });
  sain(r);
  const [ligne] = r.monde.feuilles['Factures fournisseurs'];
  return Object.assign(r, { ligne, statut: col(ligne, 'statut'), motif: col(ligne, 'motif') });
};
for (const [nom, f, motif] of [
  ['aucun total', { total_ht: null, total_tva: null, total_ttc: null }, /total/i],
  ['totaux vides', { total_ht: '', total_tva: '', total_ttc: '' }, /total/i],
  ['totaux à zéro', { total_ht: 0, total_tva: 0, total_ttc: 0 }, /total/i],
  ['TVA absente', { total_ht: 120, total_tva: null, total_ttc: 120 }, /total/i],
  ['HT plus TVA différent du TTC', { total_ttc: 125 }, /TTC/],
  ['SIREN à neuf chiffres, clé fausse', { siren: '123456789' }, /SIREN/],
  ['SIREN absent', { siren: '' }, /SIREN/],
  ['numéro absent', { numero: '' }, /num/i],
]) {
  test(`${SAISIE} · ${nom} : à vérifier, avec le motif`, async () => {
    const { statut, motif: lu } = await saisir(f);
    assert.equal(statut, 'à vérifier');
    assert.match(String(lu), motif);
  });
}
for (const [nom, f] of [
  ['TVA à zéro et HT égal au TTC', { total_ht: 120, total_tva: 0, total_ttc: 120 }],
  ['SIREN écrit avec des espaces', { siren: '443 061 841' }],
  ['centimes', { total_ht: 99.99, total_tva: 20, total_ttc: 119.99 }],
]) {
  test(`${SAISIE} · ${nom} : à valider`, async () => {
    assert.equal((await saisir(f)).statut, 'à valider');
  });
}
test(`${SAISIE} · une facture trop longue est coupée, et part à vérifier`, async () => {
  const { statut, motif } = await saisir({}, [pdf('x'.repeat(200_000))]);
  assert.equal(statut, 'à vérifier');
  assert.match(String(motif), /coupé/);
});
test(`${SAISIE} · un scan sans texte part à vérifier, et la requête n'est pas vide`, async () => {
  const r = await saisir({ numero: '', total_ttc: null }, [pdf('')]);
  assert.ok(demande(r).trim(), 'l’API refuse un message vide');
  assert.match(String(r.motif), /scan/);
});
test(`${SAISIE} · le logo de la signature ne prend pas la place du PDF`, async () => {
  const r = await saisir({}, [logo(), pdf(TEXTE_PDF)]);
  assert.match(demande(r), /Facture A-101/);
  assert.equal(r.statut, 'à valider');
});
test(`${SAISIE} · deux PDF dans l'e-mail : le premier est lu, le second est signalé`, async () => {
  const { statut, motif } = await saisir({}, [pdf(TEXTE_PDF), pdf('Facture A-102')]);
  assert.equal(statut, 'à vérifier');
  assert.match(String(motif), /PDF/);
});
test(`${SAISIE} · un PDF illisible n'arrête pas les autres factures`, async () => {
  const r = await jouer(SAISIE, {
    courrier: [courriel({ id: 'a', objet: 'Protégée', pieces: [pdf('', { illisible: true })] }), courriel({ id: 'b', objet: 'Bonne', pieces: [pdf(TEXTE_PDF)] })],
    claude: (q) => ok(JSON.stringify(/A-101/.test(q.corps.messages[0].content) ? lue() : lue({ numero: '', siren: '', total_ht: null, total_tva: null, total_ttc: null }))),
  });
  sain(r);
  const lignes = r.monde.feuilles['Factures fournisseurs'];
  assert.deepEqual(lignes.map((l) => col(l, 'statut')), ['à vérifier', 'à valider']);
  assert.match(JSON.stringify(lignes[0]), /Protégée/, 'la ligne dit de quel e-mail il s’agit');
});

// ─── leads ───────────────────────────────────────────────────────────────────────────────
const LEADS = 'qualification-leads-hubspot';
for (const [nom, hubspot, dit] of [
  ['contact déjà présent (409)', () => ({ statut: 409, corps: { status: 'error', message: 'Contact already exists. Existing ID: 551', category: 'CONFLICT' } }), /déjà/],
  ['jeton refusé (401)', () => ({ statut: 401, corps: { status: 'error', message: 'Authentication credentials not found' } }), /non créée/],
  ['HubSpot injoignable', () => { throw new Error('getaddrinfo ENOTFOUND api.hubapi.com'); }, /non créée/],
]) {
  test(`${LEADS} · ${nom} : l'équipe est prévenue du lead chaud`, async () => {
    const r = await jouer(LEADS, { hubspot });
    sain(r);
    const [m] = de(r, 'slack');
    assert.match(m.texte, /Petit SARL/);
    assert.match(m.texte, /lea@exemple\.fr/, 'le message permet de rappeler le prospect');
    assert.match(m.texte, dit);
  });
}
const niveau = (n) => () => ok(JSON.stringify({ niveau: n, besoin: 'x', raison: 'y' }));
test(`${LEADS} · un lead froid créé sans incident ne dérange personne`, async () => {
  const r = await jouer(LEADS, { claude: niveau('froid') });
  sain(r);
  assert.equal(de(r, 'slack').length, 0);
  assert.equal(de(r, 'http').at(-1).corps.properties.email, 'lea@exemple.fr');
});
test(`${LEADS} · sans réponse de Claude, l'alerte porte le message : une personne peut qualifier`, async () => {
  const r = await jouer(LEADS, { claude: () => rep([], 'refusal') });
  sain(r);
  assert.match(de(r, 'slack')[0].texte, /Je veux un devis cette semaine/);
});
test(`${LEADS} · un lead tiède déjà connu ne dérange personne, une fiche refusée si`, async () => {
  assert.equal(de(await jouer(LEADS, { claude: niveau('tiede'), hubspot: () => ({ statut: 409, corps: {} }) }), 'slack').length, 0);
  assert.equal(de(await jouer(LEADS, { claude: niveau('tiede'), hubspot: () => ({ statut: 400, corps: {} }) }), 'slack').length, 1);
});
for (const slug of [LEADS, 'onboarding-salarie']) {
  test(`${slug} · une requête sans l'en-tête secret est refusée`, async () => {
    for (const headers of [{}, { 'x-secret': 'deviné' }]) {
      const { requete } = CAS[slug].monde();
      const r = await jouer(slug, { requete: { ...requete, headers } });
      assert.equal(r.refuse, true);
      assert.deepEqual(r.effets, []);
    }
  });
  test(`${slug} · l'identifiant du Webhook ne se confond pas avec la clé Anthropic`, () => {
    const noms = utiles(charger(DOSSIER, slug)).filter((n) => n.credentials?.httpHeaderAuth).map((n) => [n.type.split('.')[1], n.credentials.httpHeaderAuth.name]);
    const [, webhook] = noms.find(([t]) => t === 'webhook') ?? [];
    assert.ok(webhook);
    assert.equal(noms.filter(([, n]) => n === webhook).length, 1);
  });
}

// ─── veille ──────────────────────────────────────────────────────────────────────────────
const VEILLE = 'veille-reglementaire';
test(`${VEILLE} · les deux flux arrivent dans un seul e-mail, en texte simple`, async () => {
  const r = await jouer(VEILLE);
  sain(r);
  assert.equal(de(r, 'envoi').length, 1);
  assert.equal(de(r, 'envoi')[0].format, 'text', 'en HTML, les retours à la ligne disparaissent');
  for (const n of [1, 2]) assert.match(de(r, 'envoi')[0].texte, new RegExp(`https://officiel\\.exemple/${n}`));
});
test(`${VEILLE} · un texte envoyé ne revient pas, un texte jamais envoyé revient`, async () => {
  const perdu = await jouer(VEILLE, { panne: (_n, p) => (p.operation === 'send' ? 'Gmail indisponible' : undefined) });
  assert.equal(perdu.erreurs.length, 1);
  const lundi2 = await jouer(VEILLE, { memoire: perdu.memoire });
  assert.equal(de(lundi2, 'envoi').length, 1);
  const lundi3 = await jouer(VEILLE, { memoire: lundi2.memoire });
  assert.equal(de(lundi3, 'envoi').length, 0);
});
test(`${VEILLE} · sans fiche de Claude, la liste des textes part quand même`, async () => {
  const r = await jouer(VEILLE, { claude: () => rep([REFLEXION], 'max_tokens') });
  sain(r);
  const [e] = de(r, 'envoi');
  for (const n of [1, 2]) assert.match(e.texte, new RegExp(`https://officiel\\.exemple/${n}`));
  assert.equal(de(await jouer(VEILLE, { memoire: r.memoire }), 'envoi').length, 0, 'la liste a été lue une fois');
});

// ─── KPI ─────────────────────────────────────────────────────────────────────────────────
const KPI = 'rapport-kpi-slack';
const rapport = async (lignes) => jouer(KPI, { feuilles: { KPI: lignes } });
test(`${KPI} · 07/12, 14/12 et 21/12 sont dans l'ordre : la dernière semaine est la bonne`, async () => {
  const r = await rapport([
    { semaine: '30/11/2026', ca: 1 }, { semaine: '07/12/2026', ca: 2 }, { semaine: '21/12/2026', ca: 4 }, { semaine: '14/12/2026', ca: 3 },
  ]);
  sain(r);
  const [m] = de(r, 'slack');
  assert.match(m.texte, /21\/12\/2026/);
  assert.match(m.texte, /ca : 4 .*3/);
});
test(`${KPI} · le numéro de ligne de la feuille n'est pas un indicateur`, async () => {
  assert.doesNotMatch(de(await jouer(KPI), 'slack')[0].texte, /row_number/);
});
test(`${KPI} · « 12,5 » est un nombre, un commentaire n'en est pas un, une case vide n'est pas zéro`, async () => {
  const r = await rapport([
    { semaine: '14/12/2026', taux: '10,0', panier: 80, note: 'RAS' }, { semaine: '21/12/2026', taux: '12,5', panier: '', note: 'Salon' },
  ]);
  sain(r);
  const [m] = de(r, 'slack');
  assert.match(m.texte, /taux : 12,5 .*10/);
  assert.match(m.texte, /panier : non renseigné/);
  assert.doesNotMatch(m.texte, /note|Salon/);
});
test(`${KPI} · « 12 500 € » et « 8 % » sont des nombres`, async () => {
  const r = await rapport([{ semaine: '14/12/2026', ca: '10 000 €', marge: '10 %' }, { semaine: '21/12/2026', ca: '12 500 €', marge: '8 %' }]);
  sain(r);
  const [m] = de(r, 'slack');
  assert.match(m.texte, /ca : 12500 .*\+25 %/);
  assert.match(m.texte, /marge : 8 .*-20 %/);
});
test(`${KPI} · aucune colonne chiffrée : le workflow s'arrête avec un message clair, sans rien poster`, async () => {
  const r = await rapport([{ semaine: '21/12/2026', note: 'Salon' }]);
  assert.equal(de(r, 'slack').length, 0);
  assert.match(r.erreurs[0].message, /aucun indicateur/);
});
test(`${KPI} · l'écart est calculé par le workflow, pas par Claude`, async () => {
  const r = await rapport([{ semaine: '14/12/2026', ca: 200 }, { semaine: '21/12/2026', ca: 150 }]);
  assert.match(de(r, 'slack')[0].texte, /-25 %/);
  assert.match(demande(r), /-25/);
});
test(`${KPI} · une date illisible arrête le workflow avec un message clair, sans rien poster`, async () => {
  const r = await rapport([{ semaine: 'S51', ca: 1 }, { semaine: '14/12/2026', ca: 2 }]);
  assert.equal(de(r, 'slack').length, 0);
  assert.match(r.erreurs[0].message, /S51/);
});
test(`${KPI} · une seule semaine : pas de comparaison inventée`, async () => {
  const r = await rapport([{ semaine: '21/12/2026', ca: 5 }]);
  sain(r);
  assert.match(de(r, 'slack')[0].texte, /ca : 5\n/);
});

// ─── arrivée d'un salarié ────────────────────────────────────────────────────────────────
const ACCUEIL = 'onboarding-salarie';
test(`${ACCUEIL} · la liste du manager est un brouillon à relire, et le suivi le dit`, async () => {
  const r = await jouer(ACCUEIL);
  sain(r);
  assert.equal(de(r, 'envoi').length, 0);
  assert.equal(de(r, 'brouillon').length, 1);
  assert.match(col(r.monde.feuilles.Arrivées[0], 'statut'), /relire/);
});
test(`${ACCUEIL} · Claude ne reçoit que le strict nécessaire`, async () => {
  const { requete } = CAS[ACCUEIL].monde();
  const r = await jouer(ACCUEIL, { requete: { ...requete, body: { ...arrivee, salaire: 32000, adresse: '1 rue X' } } });
  assert.doesNotMatch(JSON.stringify(r.effets), /32000|rue X/);
});

// ─── SAV ─────────────────────────────────────────────────────────────────────────────────
const SAV = 'reponses-sav-base-connaissance';
const basse = () => ok(JSON.stringify({ reponse: '', sources: [], confiance: 'basse' }));
const fiches = (n) => Array.from({ length: n }, (_, i) => ({ id: i + 1, question: `Question numéro ${i + 1}`, reponse: 'r'.repeat(100) }));
test(`${SAV} · hors base : une personne reçoit l'objet, l'expéditeur et le motif`, async () => {
  const r = await jouer(SAV, { claude: basse });
  sain(r);
  assert.equal(de(r, 'brouillon').length, 0);
  const [m] = de(r, 'slack');
  for (const x of [/Reset/, /client@exemple\.fr/, /base/]) assert.match(m.texte, x);
});
test(`${SAV} · une base trop longue pour être lue en entier : le message le dit`, async () => {
  const feuilles = { 'Base de connaissance': fiches(2000) };
  const r = await jouer(SAV, { feuilles, claude: basse });
  sain(r);
  const envoyees = demande(r).match(/^\[\d+\]/gm).length;
  assert.ok(envoyees < 2000);
  assert.match(de(r, 'slack')[0].texte, new RegExp(`${envoyees} fiches lues sur 2000`));
  assert.doesNotMatch(de(await jouer(SAV, { claude: basse }), 'slack')[0].texte, /fiches lues/);
});
const BASE = 'Base de connaissance';
for (const [nom, base, panne] of [
  ['base vide', []],
  ['colonnes mal nommées', [{ ref: 3, texte: 'Appuyer dix secondes.' }]],
  ['fiches sans réponse', [{ id: 3, question: 'Réinitialiser', reponse: '' }, { id: 4, question: 'Garantie' }]],
  ['feuille inaccessible', fiches(3), (n) => (n.type.endsWith('googleSheets') ? 'The caller does not have permission' : undefined)],
]) {
  test(`${SAV} · ${nom} : chaque message du client va vers une personne, avec le motif, sans appel à Claude`, async () => {
    const courrier = ['a', 'b'].map((x) => courriel({ id: x, de: `${x}@exemple.fr`, objet: `Panne ${x}` }));
    const r = await jouer(SAV, { courrier, feuilles: { [BASE]: base }, panne });
    sain(r);
    assert.deepEqual(r.effets.map((e) => e.type), ['slack', 'slack']);
    ['a', 'b'].forEach((x, i) => {
      for (const motif of [`Panne ${x}`, `${x}@exemple.fr`, 'aucune fiche lue dans la base']) assert.ok(r.effets[i].texte.includes(motif), motif);
    });
  });
}
test(`${SAV} · une fiche sans réponse n'est pas envoyée à Claude`, async () => {
  const r = await jouer(SAV, { feuilles: { [BASE]: [{ id: 3, question: 'Réinitialiser', reponse: 'Appuyer dix secondes.' }, { id: 4, question: 'Garantie' }] } });
  sain(r);
  assert.deepEqual(demande(r).match(/^\[.*$/gm), ['[3] Réinitialiser => Appuyer dix secondes.']);
});
// Le nœud Google Sheets lit la feuille une fois par élément reçu : avec deux messages, la base serait doublée.
test(`${SAV} · deux e-mails dans le même relevé : chaque fiche de la base part une seule fois`, async () => {
  const r = await jouer(SAV, { courrier: [courriel({ id: 'a' }), courriel({ id: 'b' })], feuilles: { 'Base de connaissance': fiches(3) } });
  for (const i of [0, 1]) assert.equal(demande(r, i).match(/^\[\d+\]/gm).length, 3);
});

// ─── LinkedIn ────────────────────────────────────────────────────────────────────────────
const POST = 'publication-linkedin-relecture';
for (const statut of ['Idée', 'IDÉE', ' idée ', 'idee']) {
  test(`${POST} · le statut « ${statut} » est reconnu`, async () => {
    const r = await jouer(POST, { feuilles: { Idees: [{ id: 6, idee: 'x', statut: 'à relire' }, { id: 7, idee: 'y', statut }] } });
    sain(r);
    assert.equal(r.monde.feuilles.Idees[1].statut, 'à relire');
  });
}
test(`${POST} · après un échec, l'idée est reprise le lundi suivant`, async () => {
  const { feuilles } = CAS[POST].monde();
  await jouer(POST, { feuilles, claude: () => rep([REFLEXION]) });
  const r = await jouer(POST, { feuilles, maintenant: new Date(LUNDI.getTime() + 7 * JOUR) });
  assert.equal(feuilles.Idees[0].statut, 'à relire');
  assert.match(de(r, 'slack')[0].texte, /relecture/);
});
test(`${POST} · plus aucune idée à rédiger : Slack le dit, sans appel à Claude ni changement dans la feuille`, async () => {
  const Idees = [{ id: 6, idee: 'x', statut: 'publié' }, { id: 7, idee: 'y', statut: '' }];
  const r = await jouer(POST, { feuilles: { Idees } });
  sain(r);
  assert.deepEqual(r.effets.map((e) => e.type), ['slack']);
  assert.match(r.effets[0].texte, /aucune ligne au statut « idée »/);
  Idees[1].statut = 'idée';
  assert.match(de(await jouer(POST, { feuilles: { Idees } }), 'slack')[0].texte, /relecture/, 'une idée ajoutée repart la semaine suivante');
});
for (const [nom, Idees] of [
  ['une idée sans id', [{ idee: 'y', statut: 'idée' }]],
  ['deux lignes au même id', [{ id: 7, idee: 'x', statut: 'publié' }, { id: 7, idee: 'y', statut: 'idée' }]],
]) {
  test(`${POST} · ${nom} : le workflow s'arrête avec un message clair, avant l'appel à Claude`, async () => {
    const r = await jouer(POST, { feuilles: { Idees } });
    assert.deepEqual(r.effets, []);
    assert.match(r.erreurs[0].message, /colonne id/);
  });
}

// ─── feuille vide ────────────────────────────────────────────────────────────────────────
// Un nœud qui ne rend rien arrête la suite sans erreur : l'exécution paraît réussie et personne n'est prévenu.
const VIDES = {
  [SAV]: ['slack', /aucune fiche lue dans la base/],
  [POST]: ['slack', /aucune ligne au statut « idée » dans l'onglet Idees/],
  [KPI]: ['slack', /aucune ligne dans l'onglet KPI/],
  [DEVIS]: ['erreur', /Onglet Devis : aucune ligne lue/],
  [IMPAYES]: ['erreur', /Onglet Factures : aucune ligne lue/],
};
test('chaque modèle qui lit une feuille dit ce qu\'il fait quand elle est vide', () => {
  const lecteurs = SLUGS.filter((slug) => utiles(charger(DOSSIER, slug)).some((n) => n.type.endsWith('googleSheets') && n.parameters.operation === 'read'));
  assert.deepEqual(lecteurs, Object.keys(VIDES).sort());
});
for (const [slug, [ou, dit]] of Object.entries(VIDES)) {
  test(`${slug} · feuille vide : le workflow ne se tait pas (${ou}), et rien d'autre ne part`, async () => {
    const onglet = utiles(charger(DOSSIER, slug)).find((n) => n.parameters.operation === 'read').parameters.sheetName.value;
    const r = await jouer(slug, { feuilles: { [onglet]: [] } });
    const slack = de(r, 'slack').map((e) => e.texte);
    const erreurs = r.erreurs.map((e) => e.message);
    assert.equal(r.effets.length, slack.length, 'ni Claude, ni brouillon, ni écriture');
    const [dits, reste] = ou === 'slack' ? [slack, erreurs] : [erreurs, slack];
    assert.deepEqual([dits.length, reste], [1, []]);
    assert.match(dits[0], dit);
  });
}

// ─── déclencheurs horaires ───────────────────────────────────────────────────────────────
/** Départs du lundi 28 décembre 2026 à midi au lundi suivant à midi, lus dans un fuseau : « mardi 09:00 ». */
function semaine(slug, timeZone) {
  const lire = new Intl.DateTimeFormat('fr-FR', { timeZone, weekday: 'long', hour: '2-digit', minute: '2-digit' });
  return departs(charger(DOSSIER, slug), new Date('2026-12-28T12:00:00Z'), new Date('2027-01-04T12:00:00Z')).map((d) => {
    const { weekday, hour, minute } = Object.fromEntries(lire.formatToParts(d).map((x) => [x.type, x.value]));
    return `${weekday} ${hour}:${minute}`;
  });
}

test(`${DEVIS} · aucun départ le samedi 2 ni le dimanche 3 janvier 2027`, () => {
  const jours = semaine(DEVIS, fuseau(charger(DOSSIER, DEVIS))); // même dans le fuseau par défaut de n8n
  assert.ok(jours.length >= 5);
  assert.deepEqual(jours.filter((j) => /samedi|dimanche/.test(j)), []);
});
for (const [slug, attendu] of [
  [DEVIS, ['mardi 09:00', 'mercredi 09:00', 'jeudi 09:00', 'vendredi 09:00', 'lundi 09:00']],
  [IMPAYES, ['lundi 08:00']], [VEILLE, ['lundi 07:00']], [KPI, ['lundi 08:00']], [POST, ['lundi 09:00']],
]) {
  test(`${slug} · avec le fuseau du fichier, part à l'heure de Paris et à la minute dite`, () => {
    assert.deepEqual(semaine(slug, 'Europe/Paris'), attendu);
  });
}

// ─── fichiers ────────────────────────────────────────────────────────────────────────────
/** Ce que la page écrit de chaque modèle (packages/papier/textes/templates-n8n.mjs), sans les espaces insécables. */
const plat = (t) => t.replace(/[\u00a0\u202f]/g, ' ').replace(/’/g, "'");
const FICHES = page.sections.find((s) => s.id === 'liste').lignes;
const OUTILS = { gmail: 'Gmail', gmailTrigger: 'Gmail', slack: 'Slack', googleSheets: 'Google Sheets', webhook: 'un formulaire', rssFeedRead: 'RSS' };

test('dix modèles, dix fiches, un fichier à télécharger par fiche', () => {
  assert.equal(SLUGS.length, 10);
  assert.deepEqual(Object.keys(FICHES).sort(), SLUGS);
  for (const slug of SLUGS) assert.deepEqual(FICHES[slug].boutons, [[`${slug}.json`, `/templates-n8n/${slug}.json`]]);
});
for (const slug of SLUGS) {
  const modele = charger(DOSSIER, slug);
  const noeuds = utiles(modele);
  const noms = noeuds.map((n) => plat(n.name));
  test(`${slug} · chaque étape de la fiche est un nœud du fichier, dans l'ordre où il s'exécute`, () => {
    const { gares, fin, noeud } = FICHES[slug];
    // « Flux RSS 1 et Flux RSS 2 », « Ajouter à la feuille, « à valider » ou… » : une ligne peut nommer deux nœuds, ou dire la suite
    const cites = (ligne) => noms.filter((nom) => plat(ligne).includes(nom));
    for (const ligne of [...gares, ...fin]) assert.ok(cites(ligne).length, `« ${ligne} » n'est le nom d'aucun nœud`);
    const suivants = (nom) => (modele.connections[noeuds.find((n) => plat(n.name) === nom).name]?.main ?? []).flat().map((x) => plat(x.node));
    const apres = (nom, vus = new Set()) => { for (const x of suivants(nom)) if (!vus.has(x)) { vus.add(x); apres(x, vus); } return vus; };
    for (let i = 1; i < gares.length; i++) for (const avant of cites(gares[i - 1])) for (const ici of cites(gares[i])) assert.ok(apres(avant).has(ici), `« ${ici} » ne suit pas « ${avant} »`);
    assert.ok(typeof noeud === 'number' ? gares[noeud] : noms.includes(plat(noeud)), "le nœud à ouvrir en cas d'échec");
  });
  test(`${slug} · la fiche nomme les outils à brancher, l'onglet et ses colonnes`, () => {
    const { brancher, faut } = FICHES[slug];
    const attendus = new Set(noeuds.map((n) => OUTILS[n.type.split('.')[1]]).filter(Boolean));
    if (JSON.stringify(modele).includes(CLAUDE)) attendus.add('Claude');
    if (JSON.stringify(modele).includes('api.hubapi.com')) attendus.add('HubSpot');
    for (const outil of [...Object.values(OUTILS), 'Claude', 'HubSpot']) assert.equal(new RegExp(`(?<!sans )${outil}`).test(plat(brancher)), attendus.has(outil), outil);
    const onglets = [...new Set(noeuds.filter((n) => n.type.endsWith('googleSheets')).map((n) => n.parameters.sheetName.value))];
    assert.deepEqual([...plat(faut).matchAll(/feuille « ([^»]+) »/g)].map((m) => m[1]).sort(), onglets.sort());
    const note = plat(modele.nodes.find((n) => n.type.endsWith('stickyNote')).parameters.content);
    for (const [, colonnes] of plat(faut).matchAll(/ : ([a-z_]+(?:, [a-z_]+)+)/g)) for (const c of colonnes.split(', ')) assert.match(note, new RegExp(`\\b${c}\\b`), `la note cite la colonne ${c}`);
  });
  test(`${slug} · la page nomme le modèle Claude que le fichier appelle`, () => {
    const dit = plat(JSON.stringify(page.sections.find((s) => s.id === 'questions')));
    for (const [, claude] of JSON.stringify(modele).matchAll(/model: '([^']+)'/g)) {
      const [, gamme, version] = /^claude-([a-z]+)-([\d-]+)$/.exec(claude);
      assert.ok(dit.includes(`Claude ${gamme[0].toUpperCase()}${gamme.slice(1)} ${version.replace('-', '.')}`), claude);
    }
  });
  test(`${slug} · structure : ids uniques, liens et références vers des nœuds présents, tout est relié`, () => {
    const noms = modele.nodes.map((n) => n.name);
    assert.equal(new Set(noms).size, noms.length);
    assert.equal(new Set(modele.nodes.map((n) => n.id)).size, noms.length);
    const cibles = Object.entries(modele.connections).flatMap(([k, c]) => [k, ...c.main.flat().map((x) => x.node)]);
    for (const c of cibles) assert.ok(noms.includes(c), `lien vers « ${c} »`);
    const declencheurs = noeuds.filter((n) => /Trigger$|webhook$/.test(n.type)).map((n) => n.name);
    assert.equal(declencheurs.length, 1);
    const atteints = new Set(declencheurs);
    for (const nom of atteints) for (const x of (modele.connections[nom]?.main ?? []).flat()) atteints.add(x.node);
    assert.deepEqual(noeuds.map((n) => n.name).filter((n) => !atteints.has(n)), []);
    for (const [, , cite] of JSON.stringify(noeuds.map((n) => n.parameters)).matchAll(/\$\((\\*['"])(.+?)\1\)/g)) {
      const nom = cite.replace(/\\+'/g, "'");
      assert.ok(noms.includes(nom), `$('${nom}')`);
    }
  });
  test(`${slug} · aucun secret ; la note garde l'avertissement et nomme chaque onglet`, () => {
    for (const n of noeuds) for (const c of Object.values(n.credentials ?? {})) assert.deepEqual(Object.keys(c), ['name']);
    assert.doesNotMatch(JSON.stringify(modele), /sk-ant-|xoxb-|pat-(na|eu)/);
    const note = modele.nodes.find((n) => n.type.endsWith('stickyNote')).parameters.content;
    assert.match(note, /Modèle non exécuté sur vos comptes/);
    for (const n of noeuds.filter((x) => x.type.endsWith('googleSheets'))) assert.ok(note.includes(n.parameters.sheetName.value), `la note cite l'onglet ${n.parameters.sheetName.value}`);
  });
  // « Import JSON » ne reprend que les nœuds, les liens et le nom : ni le fuseau, ni le nom des identifiants.
  test(`${slug} · la note donne ce que l'import dans l'éditeur ne reprend pas`, () => {
    const note = modele.nodes.find((n) => n.type.endsWith('stickyNote')).parameters.content;
    const contient = (motif) => noeuds.some((n) => motif.test(`${n.type} ${n.parameters.url} ${n.parameters.operation}`));
    if (contient(/scheduleTrigger/)) assert.match(note, /Timezone sur Europe\/Paris/);
    if (contient(/api\.anthropic\.com/)) assert.match(note, /x-api-key/);
    if (contient(/api\.hubapi\.com/)) assert.match(note, /Authorization, valeur : Bearer/);
    if (contient(/\.webhook /)) assert.match(note, /Header Auth à part/);
    if (contient(/googleSheets .*update/)) assert.match(note, /Column to Match On/);
  });
  // Le moteur de test ne rejoue pas un appel : ce réglage se lit dans le fichier.
  const appels = noeuds.filter((n) => n.type.endsWith('.httpRequest'));
  if (appels.length) {
    test(`${slug} · un appel à Claude ou à HubSpot qui échoue est tenté une seconde fois`, () => {
      for (const n of appels) assert.ok(n.retryOnFail === true && n.maxTries >= 2, n.name);
    });
  }
  const ecritures = noeuds.filter((n) => n.type.endsWith('googleSheets') && n.parameters.operation !== 'read');
  if (ecritures.length) {
    test(`${slug} · l'écriture dans la feuille survit au choix de la feuille dans l'éditeur, et n'exécute aucune formule`, () => {
      // Choisir sa feuille dans n8n vide une correspondance « colonne par colonne », et un ajout sans schéma s'arrête.
      for (const n of ecritures) {
        assert.equal(n.parameters.columns.mappingMode, 'autoMapInputData', n.name);
        assert.equal(n.parameters.options.cellFormat, 'RAW', `${n.name} : un texte reçu commençant par « = » deviendrait une formule`);
        if (n.parameters.operation === 'update') assert.equal(n.parameters.columns.matchingColumns.length, 1);
      }
    });
  }
}
for (const slug of [TRI, SAISIE, ACCUEIL]) {
  test(`${slug} · l'ajout dans la feuille passe sur les n8n qui exigent un schéma`, async () => {
    const sansBrouillon = { claude: () => ok(JSON.stringify({ categorie: 'autre', resume: 'x', brouillon: '' })) };
    const r = await jouer(slug, { ajoutStrict: true, ...(slug === TRI && sansBrouillon) });
    assert.deepEqual(r.erreurs, []);
    assert.equal(de(r, 'feuille').length, 1);
  });
}
