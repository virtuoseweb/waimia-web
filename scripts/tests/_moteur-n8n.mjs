/**
 * _moteur-n8n.mjs · exécute un modèle de public/templates-n8n/ sans n8n, pour les tests.
 *
 * Le code des nœuds Code et les expressions {{ … }} du fichier tournent tels quels. Seuls les services
 * extérieurs sont des doublures (Gmail, Slack, Google Sheets, RSS, HTTP, lecture de PDF) : aucun réseau.
 * Les règles reprises viennent du code source de n8n 3.7.4 : expression fermée au premier « }} », branche
 * la plus haute d'abord et jusqu'au bout (ordre v1), lien entre éléments (pairedItem), « Execute Once »,
 * « Always Output Data », « Retry On Fail », « On Error », « Loop Over Items », « Simplify » de Gmail,
 * correspondance des colonnes de Google Sheets.
 * Un type de nœud ou un réglage inconnu lève une erreur : la doublure ne laisse rien passer en silence.
 * Limite : n8n n'est pas lancé. L'import dans l'éditeur et les vrais services ne sont pas éprouvés ici.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const AsyncFunction = Object.getPrototypeOf(async () => {}).constructor;
const copie = (v) => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
const P = 'n8n-nodes-base.';
/** Réglages de nœud que ce moteur suit ou peut ignorer sans fausser un test. */
const REGLAGES = [
  'id', 'name', 'type', 'typeVersion', 'position', 'parameters', 'credentials', 'webhookId',
  'onError', 'executeOnce', 'alwaysOutputData', 'retryOnFail', 'maxTries', 'waitBetweenTries',
];
/** Lien direct vers l'élément d'origine, pour les tours de boucle. */
const SOURCE = Symbol('source');

export const charger = (dossier, slug) => JSON.parse(readFileSync(join(dossier, `${slug}.json`), 'utf8'));
export const utiles = (modele) => modele.nodes.filter((n) => n.type !== `${P}stickyNote`);

const horloge = (maintenant) =>
  class extends Date {
    constructor(...a) {
      if (a.length) super(...a);
      else super(maintenant);
    }
    static now() {
      return maintenant;
    }
  };

// ─── déclencheur horaire ─────────────────────────────────────────────────────────────────
/** Sans fuseau dans le modèle, n8n prend celui de l'instance, New York par défaut. */
export const fuseau = (modele) => modele.settings?.timezone ?? 'America/New_York';
/** Sans minute dans le fichier, n8n en tire une au hasard : 37 la représente ici. */
const MINUTE_TIREE = 37;
const JOURS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** Instants de départ d'un Schedule Trigger entre deux dates (fin exclue). */
export function departs(modele, debut, fin) {
  const t = utiles(modele).find((n) => n.type === `${P}scheduleTrigger`);
  const lire = new Intl.DateTimeFormat('en-US', {
    timeZone: fuseau(modele), weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  });
  const out = [];
  for (let ms = debut.getTime(); ms < fin.getTime(); ms += 60_000) {
    const p = Object.fromEntries(lire.formatToParts(ms).map((x) => [x.type, x.value]));
    const part = t.parameters.rule.interval.some((r) => {
      if (Number(p.hour) !== r.triggerAtHour || Number(p.minute) !== (r.triggerAtMinute ?? MINUTE_TIREE)) return false;
      if (r.field === 'days' && r.daysInterval === 1) return true;
      if (r.field === 'weeks' && r.weeksInterval === 1) return r.triggerAtDay.includes(JOURS.indexOf(p.weekday));
      throw new Error(`Règle horaire non modélisée : ${JSON.stringify(r)}`);
    });
    if (part) out.push(new Date(ms));
  }
  return out;
}

// ─── expressions ─────────────────────────────────────────────────────────────────────────
class ErreurExpression extends Error {}

/** Découpe comme n8n : le premier « }} » non échappé ferme l'expression, même au milieu d'un objet. */
function decouper(texte) {
  const morceaux = [];
  let reste = texte;
  while (reste) {
    const o = reste.indexOf('{{');
    if (o < 0) {
      morceaux.push({ texte: reste });
      break;
    }
    if (o) morceaux.push({ texte: reste.slice(0, o) });
    const f = reste.indexOf('}}', o + 2);
    if (f < 0) throw new Error(`Expression non fermée : ${texte.slice(0, 80)}`);
    morceaux.push({ code: reste.slice(o + 2, f) });
    reste = reste.slice(f + 2);
  }
  return morceaux;
}

function evaluer(valeur, contexte, fautives) {
  if (Array.isArray(valeur)) return valeur.map((v) => evaluer(v, contexte, fautives));
  if (valeur && typeof valeur === 'object') {
    return Object.fromEntries(Object.entries(valeur).map(([k, v]) => [k, evaluer(v, contexte, fautives)]));
  }
  if (typeof valeur !== 'string' || !valeur.startsWith('=')) return valeur;
  const noms = Object.keys(contexte);
  const morceaux = decouper(valeur.slice(1)).map((m) => {
    if (m.code === undefined) return m.texte;
    const f = new Function(...noms, `return (${m.code}\n);`); // une syntaxe invalide lève ici, comme dans n8n
    try {
      return f(...noms.map((n) => contexte[n]));
    } catch (e) {
      if (e instanceof ErreurExpression) throw e;
      fautives.push(`${m.code.trim().slice(0, 80)} : ${e.message}`); // n8n rend null sur une TypeError
      return null;
    }
  });
  return morceaux.length === 1 ? morceaux[0] : morceaux.map((v) => v ?? '').join('');
}

// ─── exécution ───────────────────────────────────────────────────────────────────────────
/**
 * @param modele   le JSON du modèle
 * @param o.maintenant  instant de l'exécution (Date)
 * @param o.courrier    e-mails reçus par le Gmail Trigger (forme neutre, voir `courriel`)
 * @param o.requete     requête reçue par le Webhook ({ headers, body })
 * @param o.feuilles    onglets Google Sheets, { nom: [lignes] }, modifiés sur place
 * @param o.fils        fils Gmail, { id: { messages } }
 * @param o.flux        flux RSS, { url: [articles] }
 * @param o.http        doublure des appels HTTP : (requete) => ({ statut, corps }), ou lève (réseau coupé)
 * @param o.memoire     données statiques du workflow, gardées seulement si l'exécution réussit
 * @param o.panne       (noeud, parametres) => message d'erreur ou undefined, pour simuler Gmail ou Sheets en panne
 */
export async function executer(modele, o) {
  const maintenant = (o.maintenant ?? new Date()).getTime();
  const DateFigee = horloge(maintenant);
  const { nodes, connections, settings } = modele;
  if (settings?.executionOrder !== 'v1') throw new Error('Seul l’ordre d’exécution v1 est modélisé');
  const parNom = new Map(nodes.map((n) => [n.name, n]));
  const journal = { effets: [], erreurs: [], fautives: [], executes: [], refuse: false };
  const sorties = new Map(); // nom du nœud → sorties de sa dernière exécution
  const origine = new WeakMap(); // élément → { noeud, parent }
  const boucles = new Map(); // nom du nœud « Loop Over Items » → { reste, faits }
  const memoire = copie(o.memoire ?? {});

  /** Remonte le lien entre éléments jusqu'au nœud demandé, comme $('Nœud').item. */
  const remonter = (element, nom) => {
    for (let e = element; e; e = origine.get(e)?.parent) if (origine.get(e)?.noeud === nom) return e;
    throw new ErreurExpression(`Lien vers « ${nom} » introuvable pour cet élément`);
  };
  const acces = (element) => (nom) => {
    if (!parNom.has(nom)) throw new ErreurExpression(`Le nœud « ${nom} » n'existe pas`);
    if (!sorties.has(nom)) throw new ErreurExpression(`Le nœud « ${nom} » n'a pas été exécuté`);
    const [premiere] = sorties.get(nom);
    return {
      get item() {
        if (!element) throw new ErreurExpression('.item demande le mode « Run Once for Each Item »');
        return remonter(element, nom);
      },
      all: () => premiere,
      first: () => premiere[0],
      last: () => premiere.at(-1),
    };
  };
  const contexte = (element) => ({
    $json: element.json, $binary: element.binary ?? {}, $input: { item: element }, $: acces(element), Date: DateFigee,
  });
  const effet = (noeud, type, champs) => journal.effets.push({ noeud: noeud.name, type, ...champs });
  const inconnus = (noeud, objet, connus) => {
    const autres = Object.keys(objet ?? {}).filter((k) => !connus.includes(k));
    if (autres.length) throw new Error(`Réglage non modélisé dans « ${noeud.name} » : ${autres.join(', ')}`);
  };
  /** Le nœud Gmail refuse une adresse sans « @ », y compris dans une liste séparée par des virgules. */
  const verifierAdresses = (v) => {
    const fautive = String(v ?? '').split(',').find((a) => !a.includes('@'));
    if (fautive !== undefined) throw new Error(`Invalid email address : « ${fautive.trim()} »`);
  };

  /** Chaque nœud : (noeud, elements, lire, entrees) => sorties. `lire(i)` évalue les paramètres pour l'élément i. */
  const TYPES = {
    async code(noeud, elements) {
      const { mode = 'runOnceForAllItems', jsCode } = noeud.parameters;
      inconnus(noeud, noeud.parameters, ['mode', 'jsCode', 'language']);
      const noms = ['$input', '$json', '$', '$getWorkflowStaticData', 'Date'];
      const f = new AsyncFunction(...noms, jsCode);
      const statiques = () => memoire;
      const verifier = (r) => {
        if (!r || typeof r !== 'object' || !r.json || typeof r.json !== 'object' || Array.isArray(r.json)) {
          throw new Error(`« ${noeud.name} » ne rend pas un élément n8n ({ json: … })`);
        }
        return { json: copie(r.json), binary: r.binary, pairedItem: r.pairedItem };
      };
      if (mode === 'runOnceForAllItems') {
        const r = await f({ all: () => elements, first: () => elements[0], last: () => elements.at(-1) }, undefined, acces(null), statiques, DateFigee);
        return [(Array.isArray(r) ? r : [r]).map(verifier)];
      }
      const out = [];
      for (const [i, e] of elements.entries()) {
        const r = await f({ item: e }, e.json, acces(e), statiques, DateFigee);
        if (r !== null && r !== undefined) out.push({ ...verifier(r), pairedItem: { item: i } });
      }
      return [out];
    },

    async httpRequest(noeud, elements, lire) {
      const out = [];
      for (const i of elements.keys()) {
        const p = lire(i);
        inconnus(noeud, p, ['method', 'url', 'authentication', 'genericAuthType', 'sendHeaders', 'headerParameters', 'sendBody', 'specifyBody', 'jsonBody', 'options']);
        inconnus(noeud, p.options, ['timeout', 'response']);
        const { fullResponse = false, neverError = false } = p.options?.response?.response ?? {};
        const requete = {
          methode: p.method ?? 'GET', url: p.url, corps: p.sendBody ? JSON.parse(p.jsonBody) : undefined,
          enTetes: Object.fromEntries((p.headerParameters?.parameters ?? []).map((h) => [h.name, h.value])),
        };
        effet(noeud, 'http', requete);
        let rep;
        let echec;
        try {
          rep = await o.http(requete);
          if (rep.statut >= 400 && !neverError) echec = { message: `${rep.statut} - ${JSON.stringify(rep.corps)}`, name: 'AxiosError', status: rep.statut };
        } catch (e) {
          echec = { message: e.message, name: 'Error', code: 'ECONNREFUSED' };
        }
        if (echec && noeud.onError !== 'continueRegularOutput') throw new Error(echec.message);
        const json = echec
          ? { error: echec }
          : fullResponse
            ? { body: rep.corps, headers: {}, statusCode: rep.statut, statusMessage: '' }
            : rep.corps;
        out.push({ json, pairedItem: { item: i } });
      }
      return [out];
    },

    async if(noeud, elements, lire) {
      const vrai = [];
      const faux = [];
      for (const [i, e] of elements.entries()) {
        const { conditions } = lire(i);
        const tests = conditions.conditions.map((c) => {
          if (c.operator.type !== 'boolean' || c.operator.operation !== 'true') throw new Error(`Condition non modélisée dans « ${noeud.name} »`);
          return c.leftValue === true;
        });
        const ok = conditions.combinator === 'and' ? tests.every(Boolean) : tests.some(Boolean);
        (ok ? vrai : faux).push({ json: e.json, binary: e.binary, pairedItem: { item: i } });
      }
      return [vrai, faux];
    },

    /**
     * Le premier appel fixe la liste. Les suivants ne lisent plus leur entrée que pour la sortie « done » :
     * ils servent la suite de la liste, chaque élément restant lié à celui d'origine. Sortie 0 : « done », 1 : « loop ».
     */
    async splitInBatches(noeud, elements) {
      inconnus(noeud, noeud.parameters, ['batchSize', 'options']);
      inconnus(noeud, noeud.parameters.options, []);
      const lier = (e) => ({ json: e.json, binary: e.binary, [SOURCE]: e });
      const boucle = boucles.get(noeud.name);
      if (boucle) boucle.faits.push(...elements.map(lier));
      else boucles.set(noeud.name, { reste: [...elements], faits: [] });
      const { reste, faits } = boucles.get(noeud.name);
      const lot = reste.splice(0, noeud.parameters.batchSize ?? 1).map(lier);
      return lot.length ? [[], lot] : [faits, []];
    },

    async merge(noeud, _elements, _lire, entrees) {
      inconnus(noeud, noeud.parameters, ['mode', 'numberInputs']);
      if ((noeud.parameters.mode ?? 'append') !== 'append') throw new Error('Seul le mode Append est modélisé');
      return [entrees.flatMap((liste, input) => (liste ?? []).map((e, item) => ({ json: e.json, binary: e.binary, pairedItem: { item, input } })))];
    },

    async rssFeedRead(_noeud, _elements, lire) {
      const { url } = lire(0);
      if (!o.flux?.[url]) throw new Error(`Flux injoignable : ${url}`);
      return [o.flux[url].map((a) => ({ json: copie(a), pairedItem: { item: 0 } }))];
    },

    async extractFromFile(noeud, elements, lire) {
      const out = [];
      for (const [i, e] of elements.entries()) {
        const { operation, binaryPropertyName: nom } = lire(i);
        if (operation !== 'pdf') throw new Error('Seule la lecture de PDF est modélisée');
        const piece = e.binary?.[nom];
        const echec = !piece ? `Aucune pièce « ${nom} »` : piece.illisible ? 'Invalid PDF structure' : !/pdf/i.test(piece.mimeType + piece.fileName) ? 'Invalid PDF structure' : '';
        if (echec && noeud.onError !== 'continueRegularOutput') throw new Error(echec);
        out.push({ json: echec ? { error: echec } : { numpages: 1, info: {}, text: piece.texte }, pairedItem: { item: i } });
      }
      return [out];
    },

    async gmail(noeud, elements, lire) {
      const out = [];
      for (const i of elements.keys()) {
        const p = lire(i);
        const action = `${p.resource}.${p.operation}`;
        const panne = o.panne?.(noeud, p);
        if (panne) throw new Error(panne);
        if (action === 'draft.create') {
          inconnus(noeud, p.options, ['sendTo', 'threadId']);
          if (p.options.sendTo) verifierAdresses(p.options.sendTo); // une case vide donne un brouillon sans destinataire
          effet(noeud, 'brouillon', { a: p.options.sendTo, objet: p.subject, texte: p.message, fil: p.options.threadId, format: p.emailType ?? 'text' });
          out.push({ json: { id: 'r-1', message: { id: 'b-1', threadId: p.options.threadId, labelIds: ['DRAFT'] } }, pairedItem: { item: i } });
        } else if (action === 'message.send') {
          inconnus(noeud, p.options, ['appendAttribution']);
          verifierAdresses(p.sendTo);
          effet(noeud, 'envoi', { a: p.sendTo, objet: p.subject, texte: p.message, format: p.emailType ?? 'html' });
          out.push({ json: { id: 'e-1', labelIds: ['SENT'] }, pairedItem: { item: i } });
        } else if (action === 'thread.get') {
          // Sans identifiant, l'adresse appelée est celle de la liste des fils : Gmail répond, mais sans message.
          const fil = p.threadId ? o.fils?.[p.threadId] : { messages: [] };
          if (!fil && noeud.onError !== 'continueRegularOutput') throw new Error(`Fil Gmail introuvable : ${p.threadId}`);
          // « Simplify » demande le format metadata, dont la doc de Google ne promet que l'id, les libellés et les en-têtes.
          const messages = fil?.messages.map(({ labelIds, internalDate, ...m }) => ({
            ...m, labels: labelIds.map((id) => ({ id, name: id })), ...(p.simple ? {} : { internalDate }),
          }));
          out.push({ json: fil ? { id: p.threadId, messages } : { error: 'Requested entity was not found.' }, pairedItem: { item: i } });
        } else throw new Error(`Action Gmail non modélisée : ${action}`);
      }
      return [out];
    },

    async slack(noeud, elements, lire) {
      return [[...elements.keys()].map((i) => {
        const p = lire(i);
        effet(noeud, 'slack', { canal: p.channelId.value, texte: p.text });
        return { json: { ok: true }, pairedItem: { item: i } };
      })];
    },

    async googleSheets(noeud, elements, lire) {
      // Toutes les lignes d'une mise à jour partent dans un seul appel : en panne, aucune n'est écrite.
      const panne = o.panne?.(noeud, lire(0));
      if (panne && noeud.onError === 'continueRegularOutput') return [[{ json: { error: panne } }]];
      if (panne) throw new Error(panne);
      const out = [];
      for (const [i, e] of elements.entries()) {
        const p = lire(i);
        const nom = p.sheetName.value;
        const lignes = o.feuilles?.[nom];
        if (!lignes) throw new Error(`Onglet absent : ${nom}`);
        if (p.operation === 'read') {
          lignes.forEach((l, n) => out.push({ json: { row_number: n + 2, ...copie(l) }, pairedItem: { item: i } }));
          continue;
        }
        inconnus(noeud, p.options, ['cellFormat']);
        const auto = p.columns.mappingMode === 'autoMapInputData';
        // Depuis n8n 2.30, un ajout « colonne par colonne » sans schéma s'arrête sur une erreur.
        if (o.ajoutStrict && p.operation === 'append' && !auto && !p.columns.schema?.length) {
          throw new Error('`columns.schema` is required when `columns.mappingMode` is `defineBelow`');
        }
        const { row_number: _n, ...ligne } = auto
          ? copie(e.json)
          : Object.fromEntries(Object.entries(p.columns.value).map(([k, v]) => [k, v ?? '']));
        if (p.operation === 'append') lignes.push(ligne);
        else if (p.operation === 'update') {
          const [cle] = p.columns.matchingColumns;
          const trouvee = lignes.find((l) => ligne[cle] !== undefined && String(l[cle]) === String(ligne[cle]));
          if (!trouvee) throw new Error(`Test : aucune ligne de « ${nom} » pour ${cle} = ${ligne[cle]}`);
          Object.assign(trouvee, ligne);
        } else throw new Error(`Opération Sheets non modélisée : ${p.operation}`);
        effet(noeud, 'feuille', { operation: p.operation, feuille: nom, ligne, format: p.options?.cellFormat ?? 'USER_ENTERED' });
        out.push({ json: auto ? e.json : ligne, pairedItem: { item: i } });
      }
      return [out];
    },
  };

  // ─── élément de départ ───
  const depart = utiles(modele).find((n) => /Trigger$|webhook$/.test(n.type));
  let premiers = [{ json: { timestamp: new Date(maintenant).toISOString() } }];
  if (depart.type === `${P}webhook`) {
    const { authentication = 'none' } = depart.parameters;
    const secret = o.requete.headers?.['x-secret'];
    if (!['none', 'headerAuth'].includes(authentication)) throw new Error(`Authentification non modélisée : ${authentication}`);
    if (authentication === 'headerAuth' && !depart.credentials?.httpHeaderAuth) throw new Error('Webhook sans identifiant');
    if (authentication === 'headerAuth' && secret !== SECRET) return { ...journal, refuse: true, memoire: o.memoire ?? {} };
    premiers = [{ json: { headers: o.requete.headers ?? {}, params: {}, query: {}, body: copie(o.requete.body) } }];
  } else if (depart.type === `${P}gmailTrigger`) {
    premiers = o.courrier.map((m) => forme(m, depart.parameters));
  }

  // ─── file d'exécution ───
  const poser = (noeud, sorties1, entrees) => {
    for (const liste of sorties1) {
      liste.forEach((e, i) => {
        const nEntree = entrees[0]?.length ?? 0;
        let lien = Array.isArray(e.pairedItem) ? (e.pairedItem.length === 1 ? e.pairedItem[0] : {}) : e.pairedItem;
        if (lien === undefined && entrees.length === 1) {
          if (nEntree === 1) lien = { item: 0 };
          else if (sorties1.length === 1 && liste.length === nEntree) lien = { item: i };
          else if (sorties1.length === 1 && liste.length === 1) lien = { item: 0 };
        }
        const { item, input = 0 } = typeof lien === 'number' ? { item: lien } : (lien ?? {});
        origine.set(e, { noeud: noeud.name, parent: e[SOURCE] ?? (item === undefined ? undefined : entrees[input]?.[item]) });
      });
    }
    sorties.set(noeud.name, sorties1);
  };
  poser(depart, [premiers], [[]]);
  const pile = [];
  const attente = new Map();
  const nbEntrees = (nom) => {
    const index = new Set();
    for (const c of Object.values(connections)) for (const b of c.main) for (const x of b) if (x.node === nom) index.add(x.index);
    return Math.max(...index) + 1;
  };
  const suivre = (nom, sorties1) => {
    const suivants = [];
    (connections[nom]?.main ?? []).forEach((branche, s) => {
      if (sorties1[s]?.length) for (const c of branche) suivants.push({ noeud: parNom.get(c.node), index: c.index, elements: sorties1[s] });
    });
    suivants.sort((a, b) => a.noeud.position[1] - b.noeud.position[1] || a.noeud.position[0] - b.noeud.position[0]);
    const prets = [];
    for (const s of suivants) {
      const n = nbEntrees(s.noeud.name);
      if (n === 1) prets.push({ noeud: s.noeud, entrees: [s.elements] });
      else {
        const recu = attente.get(s.noeud) ?? new Array(n).fill(undefined);
        recu[s.index] = s.elements;
        attente.set(s.noeud, recu);
        if (recu.every(Boolean)) {
          attente.delete(s.noeud);
          prets.push({ noeud: s.noeud, entrees: recu });
        }
      }
    }
    pile.unshift(...prets);
  };
  suivre(depart.name, [premiers]);
  while (pile.length || attente.size) {
    if (!pile.length) {
      const [[noeud, recu]] = attente;
      attente.delete(noeud);
      pile.push({ noeud, entrees: recu });
    }
    const { noeud, entrees: recues } = pile.shift();
    const entrees = noeud.executeOnce ? recues.map((l) => l?.slice(0, 1)) : recues;
    const elements = entrees.find((l) => l?.length) ?? [];
    elements.forEach((e, i) => { e.pairedItem = { item: i }; }); // n8n numérote les éléments à l'entrée du nœud
    const type = TYPES[noeud.type.slice(P.length)];
    if (!type) throw new Error(`Type de nœud non modélisé : ${noeud.type}`);
    inconnus(noeud, noeud, REGLAGES);
    const lire = (i) => evaluer(noeud.parameters, contexte(elements[i]), journal.fautives);
    journal.executes.push(noeud.name);
    // « Retry On Fail » : 2 à 5 essais. n8n réessaie aussi quand le premier élément rendu porte une erreur.
    const essais = noeud.retryOnFail ? Math.min(5, Math.max(2, noeud.maxTries || 3)) : 1;
    let brut;
    let echec;
    for (let essai = 1; essai <= essais; essai++) {
      echec = undefined;
      try {
        brut = await type(noeud, elements, lire, entrees);
        if (!brut[0]?.[0]?.json.error) break;
      } catch (e) {
        if (/non modélisé|^Test :/.test(e.message)) throw e;
        echec = e;
      }
    }
    if (echec) {
      if (noeud.onError) throw new Error(`« On Error » non modélisé pour « ${noeud.name} » : ${echec.message}`);
      journal.erreurs.push({ noeud: noeud.name, message: echec.message });
      break; // « Stop Workflow » : tout s'arrête, y compris les branches qui restaient
    }
    // « Always Output Data » : sans aucune donnée, la première sortie rend un élément vide.
    if (noeud.alwaysOutputData && !brut.some((l) => l.length)) brut = [[{ json: {}, pairedItem: elements.map((_e, item) => ({ item })) }]];
    const resultat = brut.map((l) => l.map((e) => ({ ...e, json: copie(e.json) })));
    poser(noeud, resultat, entrees);
    suivre(noeud.name, resultat);
  }
  // n8n n'enregistre les données statiques que si l'exécution réussit.
  return { ...journal, memoire: journal.erreurs.length ? copie(o.memoire ?? {}) : copie(memoire) };
}

/** Valeur de l'en-tête secret attendue par la doublure du Webhook. */
export const SECRET = 'secret-du-test';

/** E-mail reçu, dans une forme neutre que la doublure du Gmail Trigger traduit selon « Simplify ». */
export const courriel = (m = {}) => ({
  id: 'm-1', fil: 'fil-1', de: 'client@exemple.fr', nom: 'Client', objet: 'Question', texte: 'Bonjour.', pieces: [], ...m,
});
export const pdf = (texte, p = {}) => ({ mimeType: 'application/pdf', fileName: 'facture.pdf', texte, ...p });
export const logo = () => ({ mimeType: 'image/png', fileName: 'logo.png' });

function forme(m, { simple, options }) {
  const binary = options?.downloadAttachments ? Object.fromEntries(m.pieces.map((p, i) => [`attachment_${i}`, copie(p)])) : undefined;
  if (simple) {
    return {
      json: {
        id: m.id, threadId: m.fil, snippet: m.texte.slice(0, 200), payload: { mimeType: 'text/plain' },
        labels: [{ id: 'UNREAD', name: 'UNREAD' }], From: `${m.nom} <${m.de}>`, Subject: m.objet,
      },
    };
  }
  const adresse = (a, nom) => ({ value: [{ address: a, name: nom }], html: a, text: a });
  return {
    json: copie({
      id: m.id, threadId: m.fil, labelIds: ['UNREAD'], headers: {}, subject: m.objet, text: m.texte, html: false,
      from: adresse(m.de, m.nom), replyTo: m.repondreA && adresse(m.repondreA, ''),
    }),
    binary,
  };
}
