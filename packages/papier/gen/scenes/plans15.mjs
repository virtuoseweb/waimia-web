import { colonneCle } from '../../kit-v15/blocs.mjs';
const P = (...t) => ({ prose: t.flat(9).filter(Boolean).map((p) => ({ p })) }), H3 = (t, ...p) => ({ prose: [{ h3: t }, ...p.flat(9).filter(Boolean).map((x) => ({ p: x }))] }), L = (l) => ({ prose: [{ puces: l }] });
const cit = (texte, nom) => ({ prose: [{ citation: nom ? { texte, nom } : texte }] }), bloc = (nom, o) => ({ bloc: nom, ...o });
const tab = (t, o = {}) => bloc('tableau', { legende: t.legende, tetes: t.tetes, lignes: t.lignes, note: t.note, forte: colonneCle(t.tetes), ...o });
const principal = (l, k) => k ?? Math.max(0, l.findIndex((x) => !/facultati/i.test(JSON.stringify(x))));
const aparte = (titre, x, ton = 'note') => bloc('aparte', { titre, texte: Array.isArray(x) ? x.join('\n') : x, ton });
const conseil = (texte, nom, role, lien) => ({ conseil: { texte, nom, role, lien } });
const talon = (s, titre) => bloc('cloture', { titre: titre || s.appel || s.mention, boutons: s.boutons, mot: titre || s.appel ? s.mention : '' });
const voisine = (u) => ({ voisine: u });
const auBillet = (l, k) => { const b = l.findIndex((c) => c.boutons?.length); if (k < 0 || b < 0 || b === k || l[k].boutons?.length || !/audit/i.test(l[b].boutons[0].join(' '))) return l; return l.map((c, i) => (i === k ? { ...c, boutons: l[b].boutons, mention: l[b].mention } : i === b ? { ...c, boutons: undefined, mention: undefined } : c)); };
const cartesPrix = (l0, note, k, l = auBillet(l0, principal(l0, k))) => bloc('prix', { cartes: l.map((c, i) => ({ nom: c.h3, prix: c.prix, unite: c.unite, d: c.p, inclus: c.l, bouton: c.boutons?.[0], note: c.mention, ...(i === principal(l, k) ? { forte: 1 } : {}) })), note });
const fiches = (l) => bloc('fiches', { liste: l });
const ALT = { 'amploi-net': 'Premier écran du site Amploi.', 'carnets-page': 'Page d’accueil des Carnets de Montpellier.', 'balzeo-page': 'Page d’accueil complète de la boutique Balzeo.', browx: 'Page d’accueil de la boutique Brow.X Professionnel.', createca: 'Page d’accueil de Createca, centre d’art-thérapie à Bordeaux.', desangles: 'Page d’accueil complète du site Desangles Peinture.', inbound: 'Page d’accueil du site de l’agence Inbound Value.', izakaya: 'Page d’accueil d’Izakaya Marrakech, version française, avec les boutons « Voir la carte » et « Réserver une table ».', airess: 'Page Blog du site d’Airess.' };
const montrer = (cas, imgs) => bloc('montrer', { liste: cas.map((c, i) => ({ img: `/_blob/local-${imgs[i]}`, alt: ALT[imgs[i]], t: c.h3 || c.nom || c.titre, d: [c.h3 && c.nom ? `**${c.nom}.**` : '', c.secteur ? `**${c.secteur}.**` : '', c.p].filter(Boolean).join(' '), lien: c.lien })) });

const gesteDe = (g, o = {}) => ({ invitation: g.invitation, defaut: g.defaut, note: o.note, liste: g.choix.map((c, i) => { const [t, ...l] = Object.values(c), n = g.etiquettes.length; return { t, ...(o.objets ? { objet: o.objets[i] } : {}), lignes: l.slice(0, n).map((v, k) => [g.etiquettes[k], v]), ...(l[n] ? { texte: l[n] } : {}) }; }) });
const lienDe = (x) => { const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(x || ''); return m ? [m[1], m[2]] : x; };
const montant = (x) => { const m = /^(.*?€)\s+(HT\b(?! et| à).*)$/.exec(x); return m ? { prix: m[1], unite: m[2] } : { prix: x }; };
const prixDe = (l, note, k) => bloc('prix', { cartes: l.map(([nom, prix, d], i) => ({ nom, ...montant(prix), d, ...(i === principal(l, k) ? { forte: 1 } : {}) })), note });
const deux = (l, o = {}) => l.map(([t, d]) => ({ t, d, ...o })), volets = (a, b) => bloc('depliant', { a: { t: a.h3, l: a.l }, b: { t: b.h3, l: b.l } });
const portes = (s) => [{ entiere: 1, id: s.id, bloc: 'suite', h2: s.h2, portes: s.portes }];

const phrases = (t) => t.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ý«])/), bas = (t) => t[0].toLowerCase() + t.slice(1), haut = (t) => t[0].toUpperCase() + t.slice(1);
const h3s = (l) => fiches(deux(l, { h3: 1 })), lignesDeGeste = (L, c, cles) => cles.map((k) => [L[k], c[k]]);

export const PAGES = {
  'sous-service': { nom: 'SousService', collection: 'services', theme: 'agents' },
  implantation: { nom: 'Implantation', collection: 'implantations', voisines: ['/cas-clients/createca', '/ressources/guides/choisir-agence-ia-pme', '/secteurs/industrie-logistique'] },
  secteur: { nom: 'Secteur', collection: 'secteurs' },
  'cas-usage': { nom: 'CasUsage', collection: 'cas-usages' },
  demonstration: { nom: 'Demonstration', collection: 'demonstrations' },
  'cas-client': { nom: 'CasClient', collection: 'cases', heros: (s) => ({ pied: s.provenance }), maj: (h) => h.signe, signe: (h) => h.signe },
  'service-autonome': { nom: 'ServiceAutonome', collection: 'services' },
  audit: { nom: 'Audit', theme: 'conseil', sauf: ['heros.apercu'] },
  tarifs: { nom: 'Tarifs', theme: 'commercial', objets: { questions: 'tampon' }, heros: (s) => ({ faits: s.prix }), fin: (s) => ({ texte: s.devis }) },
  'hub-services': { nom: 'HubServices', theme: 'applications', papier: 'fiches', sauf: ['liste.tetes', 'liste.tous'], apres: (s) => [{ id: 'pannes', bloc: 'fiches', h2: s.invitation, liste: s.pannes.map((x) => ({ t: x.t, d: x.l.map(([a, h]) => `[${a}](${h})`).join('\n'), h3: 1 })) }, { bloc: 'partie', corps: [{ p: s.sinon }] }] },
  agence: { nom: 'Agence', theme: 'conseil', teinte: 'bleu', voisines: ['/services/consultant-ia-claude', '/cas-clients/waimia-os', '/ressources/guides/choisir-agence-ia-pme', '/ressources/outils/grille-taches-a-automatiser'], heros: (s) => ({ sommaire: [...s.reperes.filter((r) => /seul|arret/.test(r[2])).map(([t, , a]) => [t, a]), ['Étapes', '#cles'], ['Questions', '#questions']] }), fin: (s, S) => ({ mot: `${S.heros.legende} ${s.mention}` }) },
  auteur: { nom: 'Auteur', theme: 'conseil', teinte: 'bleu', voisines: ['/services/consultant-ia-claude', '/cas-clients/les-carnets-de-montpellier'], sauf: ['heros.profils', 'heros.acces'], heros: (s) => ({ sommaire: s.acces, faits: [...s.profils.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map(([, t, u]) => [t, u.replace(/\/$/, '').split('/').pop(), u]) }), fin: (s, S) => ({ mot: `${S.heros.legende} ${s.mention}` }) },
  formation: { nom: 'Formation', collection: 'formations', theme: 'formation', heros: () => ({ sommaire: [['Niveaux', '#niveaux'], ['Étapes', '#deroule'], ['Prix', '#prix'], ['Questions', '#questions']] }) },
  methode: { nom: 'Methode', theme: 'conseil', voisines: ['/services/consultant-ia-claude', '/cas-clients/les-carnets-de-montpellier', '/ressources/guides/roi-automatisation', '/ressources/outils/grille-taches-a-automatiser'], heros: (s, S) => ({ faits: S.relais.choix.map((c, i) => [c.t, c.temps, `#${['audit', 'pilote', 'mesure', 'transfert'][i]}`]) }) },
  manifeste: { nom: 'Manifeste', theme: 'agents', fin: (s) => ({ texte: s.signature }) },
  technologies: { nom: 'Technologies', theme: 'applications', heros: (s) => ({ nf: 5, faits: s.etages.map((x, i) => { const [a, b] = x.split(' : '); return [a, haut(b), i ? '#etages' : '#rez']; }) }) },
  'sources-methodologie': { nom: 'Sources', theme: 'conformite', sansAppel: 1, heros: (s) => ({ faits: s.sommaire.map(([t, a]) => ['', t, a]), pied: s.revision, sommaire: [] }) },
  legal: { nom: 'Legal', theme: 'conformite', teinte: 'bleu', sansAppel: 1, heros: (s) => ({ faits: [s.revision], sommaire: [] }), apres: (s) => [{ id: 'sommaire', bloc: 'depliant', h2: 'Sur cette page', a: { corps: s.sommaire.map(([t, h]) => `[${t}](${h})`).join('\n') }, b: { t: s.autres.t, corps: s.autres.liens.map(([t, h]) => `[${t}](${h})`).join('\n') } }] },
  'modeles-ia': { nom: 'ModelesIa', theme: 'claude', sauf: ['heros.signature'], heros: (s, S) => ({ sommaire: S.reponse.sommaire }), direct: (s) => ({ faits: s.bref }), maj: (h) => `${h.signature.maj} par ${h.signature.nom}.`, signe: (h) => h.signature.maj, lecture: (h) => h.signature.lecture.replace(/ de lecture$/, ''), fin: (s) => ({ portes: s.suites }) },
  landing: { nom: 'Landing', collection: 'lp', theme: 'automatisation', lp: "Réserver l'audit gratuit", sauf: ['formulaire.etats', 'formulaire.pied', 'formulaire.champs.0.exemple'], objets: { questions: 'cles' }, heros: (s) => ({ faits: [s.clients, ['', s.label]], sommaire: [['Votre tâche', '#mardi'], ['Prix', '#prix'], ['Clients', '#preuve'], ['Questions', '#questions']] }) },
  outil: { nom: 'Outil', collection: 'outils', theme: 'conformite', maj: (h) => `${h.signature.maj} par ${h.signature.nom}.` },
};

export const PLAN = {
  'sous-service': {
    exemple: (s) => [P(s.intro), bloc('annote', { message: s.message, surligne: ['un deuxième site', 'une quarantaine de postes', 'avant la fin du mois', ''], champs: s.lu.champs, titreChamps: s.lu.h3, etiquette: s.ecrit.note, titreEtiquette: s.ecrit.h3, pour: s.ecrit.pour }), P(s.sans), H3(s.fait.h3), bloc('depliant', { a: { t: s.fait.choix[0][0], l: [s.fait.choix[0][1]] }, b: { t: s.fait.choix[1][0], l: [s.fait.choix[1][1]] } })],
    preuve: (s) => [P(s.intro), montrer(s.cas, ['amploi-net', 'browx'])],
    criteres: (s) => [P(s.intro), bloc('tri', { cases: s.cases, bilan: s.bilan, etiquettes: s.etiquettes, liste: s.messages.map((m) => ({ ...m, si: { claire: ['date', 'taille'], six: ['date'], agences: ['taille', 'budget'] }[m.id] })) }), talon(s)],
    erreur: (s) => [P(s.p), aparte(s.court.h3, s.court.p), voisine('/blog/trier-emails-entrant-claude-n8n')],
    choisir: (s) => [conseil(s.avis.t, s.avis.signe), tab(s.table), aparte(s.pasBon.titre, s.pasBon.l), P(s.suite)],
    methode: (s) => [P(s.intro), bloc('etapes', { liste: s.etapes }), P(s.garde)],
    prix: (s) => [cartesPrix([s.cadrage, s.pilote, s.heure], s.note)],
  },
  implantation: {
    distance: (s) => [P(s.intro), bloc('casiers', gesteDe(s.geste)), P(s.franchise)],
    projets: (s) => [P(s.texte), montrer(s.cartes.map((c) => ({ ...c, lien: lienDe(c.lien) })), ['desangles', 'carnets-page', 'browx']), P(s.passage)],
    plan: (s) => { const [mot, sens] = s.suite[0].split(/\s*:\s*/); return [P(s.texte, s.clause.avant), bloc('annote', { message: { de: s.clause.apres.replace(/^\(|\)\.$/g, '').replace(/\[(.)/, (x, c) => `[${c.toUpperCase()}`), t: s.clause.citation }, surligne: ['à quiconque', 'sans accord écrit préalable'], champs: [[mot, sens[0].toUpperCase() + sens.slice(1)]], etiquette: s.clause.note }), P(s.suite[1]), talon(s)]; },
    consultation: (s) => [P(s.intro), tab(s.table), fiches(s.encadres.map((e) => ({ t: e.h3, d: e.p, h3: 1 })))],
    prix: (s) => [prixDe(s.lignes.slice(1), s.note, 1), aparte(`${s.lignes[0][0]} : ${s.lignes[0][1].toLowerCase()}`, s.lignes[0][2])],
  },
  secteur: {
    reponse: (s) => [{ entiere: 1, id: s.id, bloc: 'direct', titre: s.h2, texte: s.reponse, faits: [] }, { entiere: 1, id: 'compte-471', bloc: 'partie', h2: s.attente.h3, corps: [{ p: s.attente.p }, { p: s.suite }] }],
    'ia-cabinet': (s) => [P(s.reponse, s.texte, s.entreprise), H3(s.brouillons.h3), L(s.brouillons.l), aparte(s.retirer.h3, s.retirer.p.join('\n\n'))],
    logiciel: (s) => [P(s.texte), H3(s.reste.h3), L(s.reste.l), aparte(s.facture.h3, s.facture.p)],
    marche: (s) => [P(`**${s.etiquette}**`), bloc('depliant', { a: { t: s.cas[0].nom, corps: s.cas[0].p }, b: { t: s.cas[1].nom, corps: s.cas[1].p } }), P(s.chute)],
    mois: (s) => [P(s.intro), bloc('casiers', gesteDe(s.geste)), aparte(s.message.h3, `**${s.message.etiquette}**\n\n${s.message.p}\n\n${s.message.note}`)],
    taches: (s) => [tab(s.table), P(s.regle), talon(s)],
    secret: (s) => [P(s.texte), aparte(s.ordre.h3, s.ordre.p), aparte(s.ecrit.h3, s.ecrit.l)],
    essai: (s) => [P(s.texte), prixDe(s.lignes, '', 1), P(s.mesure, s.note)],
  },
  'cas-usage': {
    reponse: (s) => [{ entiere: 1, id: s.id, bloc: 'direct', titre: s.h2, texte: s.reponse, faits: [] }, { entiere: 1, id: 'ou-est-la-reponse', bloc: 'niveaux', onglet: '', h2: s.tri.h3, liste: s.tri.lieux.map(([t, exemple, agent]) => ({ t, d: `${exemple}\n**${agent}**` })) }, { entiere: 1, id: 'reponse-3', bloc: 'partie', corps: [{ p: s.suite }] }],
    demandes: (s) => [bloc('casiers', gesteDe(s.geste, { note: s.note }))],
    pilote: (s) => [P(s.intro), bloc('etapes', { liste: deux(s.etapes) }), voisine('/services/agent-support-client'), P(s.exemple), aparte(s.preuve.h3, s.preuve.p), talon(s)],
    garantie: (s) => [P(s.texte), bloc('avantApres', { avant: { t: s.etiquettes[0][0], l: [s.etiquettes[0][1]] }, apres: { t: s.etiquettes[1][0], l: [s.etiquettes[1][1]] } }), P(s.conseil, s.pro)],
    litige: (s) => [P(s.texte), volets(s.signaux, s.gardez), aparte(s.marche.h3, `**${s.marche.etiquette}**\n\n${s.marche.p}`), P(s.loi)],
    marche: (s) => [P(s.intro, `**${s.etiquette}**`), tab(s.table), P(s.chute)],
    prix: (s) => [prixDe(s.lignes, s.note), aparte(s.contre.h3, s.contre.l)],
    suites: portes,
  },
  demonstration: {
    difference: (s) => [P(s.intro), bloc('plateau', gesteDe(s.geste, { objets: ['telephone', 'loupe', 'fichier'] })), aparte(s.equipe.h3, s.equipe.p)],
    ia: (s) => [P(s.texte)],
    test: (s) => [P(s.intro), tab(s.table), P(s.suite), talon(s)],
    mesures: (s) => { const [, dit, mot, h] = /^([\s\S]*?)\s*\[([^\]]+)\]\(([^)]+)\)$/.exec(s.texte[0]); return [montrer([{ titre: 'Balzeo', p: dit, lien: [mot, h] }], ['balzeo-page']), cit(s.citation.texte, s.citation.auteur), P(s.texte.slice(1), s.autre)]; },
    prix: (s) => [prixDe(s.lignes, s.note, 1), bloc('etapes', { liste: deux(s.etapes) })],
    suites: portes,
  },
  'cas-client': {
    metier: (s) => [P(s.intro), bloc('plateau', gesteDe(s.geste, { objets: ['sprinkler', 'ria', 'colonne'], note: s.note })), P(s.chute)],
    decision: (s) => [P(s.intro), tab(s.table), aparte(s.conseil.h3, s.conseil.p)],
    voir: (s) => [P(s.intro), bloc('montrer', { liste: [{ img: s.img, alt: s.alt, t: s.legende, d: '', points: s.parties, lien: lienDe(s.lien) }] }), talon(s)],
    mesure: (s) => [volets(s.moities[0], s.moities[1]), H3(s.exiger.h3), fiches(deux(s.exiger.l, { h3: 1 })), P(s.exiger.p, s.suite)],
    prix: (s) => [tab(s.table), bloc('choisir', { oui: { t: s.pour.h3, l: s.pour.l }, non: { t: s.contre.h3, l: s.contre.l } }), P(s.suite)],
    realisations: portes,
  },
  'service-autonome': {
    appel: (s) => [P(s.intro), bloc('dialogue', { liste: s.repliques }), aparte(s.refus.h3, s.refus.p)],
    motifs: (s) => [P(s.intro), volets(s.seul, s.passe), bloc('touches', { genre: 'prises', invitation: s.invitation, liste: s.choix.map((c) => ({ t: c.t, lignes: [[s.libelles.dit, c.dit], [s.libelles.tient, c.tient], [s.libelles.fin, c.fin]] })) })],
    limites: (s) => [fiches(s.points.map((e) => ({ t: e.h3, d: e.p, h3: 1 }))), P(s.essai)],
    preuve: (s) => [P(s.intro), bloc('depliant', { a: { e: s.cas[0].h3, t: s.cas[0].nom, corps: s.cas[0].p }, b: { e: s.cas[1].h3, t: s.cas[1].nom, corps: `${s.cas[1].p}\n\n[${s.cas[1].lien[0]}](${s.cas[1].lien[1]})` } })],
    choisir: (s) => [conseil(s.avis.t, s.avis.signe), tab(s.table), aparte(s.pasBon.titre, s.pasBon.l), talon(s)],
    'cadre-legal': (s) => [tab(s.table), P(s.responsable, s.suite)],
    methode: (s) => [P(s.intro), bloc('etapes', { liste: s.etapes }), P(s.garde, s.suite)],
    prix: (s) => [cartesPrix([s.cadrage, s.pilote, s.heure], s.note)],
  },
  audit: {
    reponse: (s) => [{ entiere: 1, id: s.id, bloc: 'direct', titre: s.h2, texte: s.reponse, faits: [] }, { entiere: 1, id: 'simon', bloc: 'partie', h2: s.simon.h3, corps: [{ citation: { texte: s.simon.p, nom: s.simon.signe } }, { p: `[${s.label[0]}](${s.label[1]})` }, { h3: s.vente.h3 }, { p: s.vente.p }] }],
    livrable: (s) => [P(s.intro), tab(s.table), aparte(s.attend.h3, s.attend.p)],
    deroule: (s) => [P(s.intro), bloc('etapes', { liste: s.etapes.map((e) => ({ t: e.t, d: e.d, r: e.quand })) }), talon(s)],
    preparer: (s) => [P(s.intro), bloc('fichier', { invitation: s.invitation, liste: s.choix.map((c) => ({ t: c.service, lignes: [[s.libelles[0], c.demande], [s.libelles[1], c.apporte]], lien: c.lien })) })],
    apres: (s) => [P(s.intro), fiches(s.issues.map((e) => ({ t: e.h3, d: e.p, h3: 1 }))), prixDe(s.prix), P(s.suite)],
    inutile: (s) => [conseil(s.intro, s.signe), tab(s.table)],
    'site-web-logiciel': (s) => [P(s.intro), fiches(deux(s.verdicts, { h3: 1 })), P(s.preuve)],
  },
  tarifs: {
    etapes: (s) => [tab(s.table)],
    compris: (s) => [volets(s.dedans, s.dehors), aparte(s.temps.h3, s.temps.p), P(s.suite)],
    facture: (s) => [P(s.intro), bloc('facture', { lignes: s.lignes, total: s.total, lecture: s.lecture, talon: s.mois })],
    preuve: (s) => [P(s.intro), montrer(s.cas, ['balzeo-page', 'carnets-page', 'amploi-net'])],
    composer: (s) => [P(s.intro), bloc('touches', { genre: 'caisse', invitation: s.invitation, liste: s.choix.map((c) => ({ t: c.t, fort: c.prix, texte: c.dit, pied: c.exemple })), note: s.note }), talon(s)],
    abonnement: (s) => [tab(s.table), P(s.suite)],
    maintenance: (s) => [P(s.intro), cartesPrix(s.forfaits, s.note, -1)],
    autres: (s) => [tab(s.table)],
  },
  'hub-services': {
    metier: (s) => [P(s.intro), fiches(s.familles.map((e) => ({ t: e.h3, d: e.p, h3: 1 }))), aparte(s.reste.h3, s.reste.p), aparte(s.limite.h3, s.limite.p), P(s.suite)],
    premiers: (s) => [tab({ tetes: s.tetes, lignes: s.lignes.map((l) => [l.dit, `[${l.lien[0]}](${l.lien[1]})`, l.gain, l.prix]), note: s.note })],
    liste: (s) => [P(s.intro), bloc('fichier', { invitation: s.invitation, liste: s.problemes.map((x) => ({ t: x.t, sous: x.compte, lignes: [...x.services.map((y) => [y.dit, `[${y.nom}](/services/${y.slug})\n${y.gain}`]), ...(x.plus ? [[x.plus.dit, `[${x.plus.lien[0]}](${x.plus.lien[1]})\n${x.plus.gain}`]] : [])] })) })],
    trajet: (s) => [P(s.intro), bloc('etapes', { liste: s.arrets.map((a) => ({ t: a.t, d: a.par, r: a.quand })) }), P(s.fin)],
    preuve: (s) => [montrer(s.cas, ['carnets-page', 'amploi-net']), P(s.suite)],
  },
  agence: {
    prototype: (s) => [P(s.annonce), bloc('depliant', { a: { t: s.temps[0].h3, corps: s.temps[0].p }, b: { t: s.temps[1].h3, corps: s.temps[1].p } }), P(s.texte)],
    seul: (s) => [P(s.texte), tab(s.table), P(s.signature)],
    cles: (s) => [P(s.intro), bloc('etapes', { liste: s.etapes.map((e) => ({ t: e.h3, d: `${e.p}\n**${s.libelles.ouvre} :** ${bas(e.ouvre)}`, r: `${s.libelles.cle} : ${bas(e.cle)}` })) }), P(s.suite), talon(s)],
    arret: (s) => [bloc('choisir', { oui: { t: s.blocs[0].h3, l: phrases(s.blocs[0].p) }, non: { t: s.blocs[1].h3, l: phrases(s.blocs[1].p) } }), aparte(s.devis.h3, s.devis.l), cit(s.phrase.p, s.phrase.qui)],
    preuves: (s) => [montrer(s.cartes.map((c) => ({ ...c, lien: lienDe(c.lien) })), ['amploi-net', 'createca', 'inbound']), P(s.suite)],
    questions: (s) => [{ entiere: 1, id: 'fiche', bloc: 'tableau', h2: s.table.legende, legende: s.table.legende, tetes: s.table.tetes, lignes: s.table.lignes }, { entiere: 1, id: s.id, bloc: 'questions', titre: s.h2, intro: '', liste: s.questions.map((x) => ({ q: x.q, r: x.r.join('\n\n') })) }],
  },
  auteur: {
    theatre: (s) => [P(s.texte), bloc('avantApres', { avant: { t: s.colonnes[0], l: s.paires.map((p) => p[0]) }, apres: { t: s.colonnes[1], l: s.paires.map((p) => p[1]) } }), aparte(s.exemple.h3, s.exemple.p), P(s.suite)],
    contre: (s) => [P(s.intro), bloc('verso', { genre: 'carte', invitation: s.question, liste: s.choix.map((c, i) => ({ t: c.t, objet: ['enveloppe', 'clavier', 'cahier', 'loupe', 'prise'][i], fort: c.citation, lignes: [[s.libelles.appel, c.appel]], pied: c.origine })) })],
    verifier: (s) => [tab(s.table)],
    parcours: (s) => [bloc('etapes', { liste: deux(s.dates) }), P(s.texte)],
    ecrits: (s) => [fiches(s.groupes.map((g) => ({ t: g.h3, d: g.l.map(([a, q]) => `${a}, ${q}`).join('\n'), h3: 1 }))), P(s.suite)],
  },
  formation: {
    consigne: (s) => [h3s(s.champs), P(s.p)],
    niveaux: (s) => [{ entiere: 1, id: s.id, bloc: 'fichier', h2: s.h2, invitation: s.invitation, liste: s.choix.map((c) => ({ t: c.t, fort: c.niveau, texte: c.p })) }, { entiere: 1, id: 'comparer', bloc: 'tableau', h2: s.table.legende, legende: s.table.legende, tetes: s.table.tetes, lignes: s.table.lignes }, { entiere: 1, bloc: 'fiches', liste: s.programme.map((p) => ({ t: p.h3, d: p.l.join('\n'), h3: 1 })) }, { entiere: 1, bloc: 'partie', corps: [{ p: s.suite }] }],
    tache: (s) => [P(s.annonce), bloc('niveaux', { onglet: '', liste: s.fiches.map((f) => ({ phase: f.niveau, t: f.h3, d: [...(f.champs || []).map(([a, b]) => `**${a} :** ${bas(b)}`), f.p].join('\n') })) }), talon(s)],
    preuves: (s) => [conseil(s.citation.t, s.citation.signe, '', s.citation.lien), montrer(s.cas, ['createca', 'amploi-net']), P(s.precision)],
    academy: (s) => [P(s.p), tab(s.table)],
    deroule: (s) => [bloc('etapes', { liste: s.etapes.map((e) => ({ t: e.t, d: e.p })) }), aparte(s.suivi.h3, s.suivi.p)],
    prix: (s) => [prixDe(s.formats.map((f) => [f.h3, f.prix, f.p]), '', -1), talon(s, s.base), aparte(s.prerequis.h3, s.prerequis.l.map(([a, b]) => `**${a}.** ${b}`)), P(s.financement)],
  },
  methode: {
    relais: (s) => [P(s.intro), bloc('touches', { genre: 'relais', liste: s.choix.map((c) => ({ t: c.t, sous: c.temps, lignes: lignesDeGeste(s.libelles, c, ['nous', 'vous', 'decision']) })) })],
    prix: (s) => [tab(s.table, { note: s.note }), talon(s)],
    audit: (s) => [cit(s.question), P(`**${s.etape}.** ${s.texte[0]}`, s.texte.slice(1)), voisine('/ressources/guides/taches-a-automatiser-pme')],
    pilote: (s) => [P(`**${s.etape}.** ${s.annonce}`), bloc('depliant', { signes: ['oui', 'neutre'], a: { t: s.colonnes[0], l: s.paires.map((p) => p[0]) }, b: { t: s.colonnes[1], l: s.paires.map((p) => p[1]) } }), P(s.texte)],
    mesure: (s) => [P(`**${s.etape}.** ${s.texte[0]}`, s.texte.slice(1)), h3s(s.issues), P(s.preuve, s.aveu)],
    transfert: (s) => [P(`**${s.etape}.** ${s.texte[0]}`, s.texte.slice(1), s.exemple)],
  },
  manifeste: {
    constat: (s) => [P(s.texte), L(s.barrees.map((x) => `~~${x}~~`)), cit(s.nette), P(s.suite)],
    phrases: (s) => [P(s.intro), bloc('verso', { genre: 'barre', liste: s.choix.map((c) => ({ t: c.t, lignes: lignesDeGeste(s.libelles, c, ['nous', 'cout']) })), note: `${s.compte.aucune} ${s.compte.toutes}` })],
    erreur: (s) => [P(s.texte[0]), cit(s.texte[1], s.signature), P(s.suite)],
    couche: (s) => [P(s.intro), h3s(s.lignes)],
    preuves: (s) => [tab(s.table), P(s.suite)],
  },
  technologies: {
    repreneur: (s) => [P(s.intro), bloc('verso', { genre: 'carte', liste: s.choix.map((c, i) => ({ t: c.t, objet: ['postits', 'clavier', 'cahier', 'cles'][i], lignes: lignesDeGeste(s.libelles, c, ['prenons', 'laissons']) })) }), cit(s.avis.texte, s.avis.nom)],
    rez: (s) => [P(s.texte)],
    etages: (s, S) => { const [duree, recu] = phrases(S.heros.mention); return [P(s.intro), tab(s.table, { note: s.note }), bloc('cloture', { titre: duree, boutons: s.boutons, mot: recu })]; },
    preuves: (s) => [montrer([{ titre: 'Balzeo', p: s.texte.join(' ') }, ...s.cas.map(([t, p]) => ({ titre: t, p }))], ['balzeo-page', 'inbound', 'carnets-page']), P(s.aveu)],
  },
  'sources-methodologie': {
    etiquettes: (s) => [P(s.intro), bloc('verso', { genre: 'etiquette', liste: s.choix.map((c) => ({ t: c.t, sous: c.marque, lignes: lignesDeGeste(s.libelles, c, ['dit', 'tait']), pied: c.ou })) })],
    suivre: (s) => [P(s.intro), bloc('etapes', { liste: deux(s.etapes) })],
    etudes: (s) => [P(s.intro), tab(s.table, { note: s.note })],
    regles: (s) => [bloc('cocher', { liste: s.regles, note: s.exemple })],
    erreur: (s) => [P(s.texte, s.signature)],
  },
  legal: {
    essentiel: (s) => [tab(s.table)],
    responsable: (s) => [P(s.texte), L(s.liste)],
    'donnees-collectees': (s) => [volets(...s.parties.map((p) => ({ h3: p.h3, l: p.liste.map((x) => [x].flat().join(' ')) })))],
    finalites: (s) => [L(s.liste.map((x) => [x].flat().join(' ')))],
    'bases-legales': (s) => [L(s.liste)],
    cookies: (s) => [P(s.texte)],
    conservation: (s) => [L(s.liste)],
    destinataires: (s) => [P(s.texte), L(s.liste), P(s.fin)],
    droits: (s) => [P(s.texte), L(s.encadre)],
    contact: (s) => [P(s.texte)],
  },
  'modeles-ia': {
    consigne: (s) => [bloc('plateau', { invitation: s.annonce, liste: s.choix.map((c, i) => ({ t: c.t, objet: ['calendrier', 'nuancier', 'telephone', 'combine'][i], sous: c.vitrine, fort: c.verdict, texte: c.p })) })],
    texte: (s) => [P(s.intro), tab(s.table, { note: s.note }), P(s.apres)],
    image: (s) => [P(s.defaut), h3s(s.colonnes), P(s.p)],
    video: (s) => [P(s.defaut), tab(s.table), P(s.apres)],
    voix: (s) => [bloc('depliant', { a: { t: s.colonnes[0].t, corps: s.colonnes[0].p.join('\n\n') }, b: { t: s.colonnes[1].t, corps: s.colonnes[1].p.join('\n\n') } }), talon(s)],
    verifier: (s) => [bloc('cocher', { liste: deux(s.cases) }), P(s.suite)],
    brancher: (s) => [P(s.p, s.aveu)],
  },
  landing: {
    mardi: (s) => [P(s.intro), bloc('fichier', { invitation: s.invitation, liste: s.choix.map((c) => ({ t: c.tache, lignes: lignesDeGeste(s.libelles, c, ['ia', 'garde', 'faut']).map(([, v], i) => [s.libelles[i], v]) })) }), H3(s.cout.h3), tab({ tetes: s.cout.tetes, lignes: s.cout.lignes, note: s.cout.note }), P(s.cout.suite)],
    pieces: (s) => [P(s.intro), bloc('plateau', { invitation: s.invitation, liste: s.pieces.map((x, i) => ({ t: x.t, objet: ['calendrier', 'prise', 'tampon', 'cahier'][i], lignes: [[s.libelles[0], x.sans], [s.libelles[1], x.avec]] })) }), P(s.suite)],
    prix: (s) => [P(s.intro), tab(s.table), P(s.ordre), bloc('cloture', { titre: s.mention, boutons: s.boutons, mot: '', rdv: 1 })],
    preuve: (s) => [montrer(s.cas, ['amploi-net', 'createca']), aparte(s.simon.h3, s.simon.p)],
    formulaire: (s) => [{ entiere: 1, id: s.id, bloc: 'cloture', titre: s.h2, texte: s.texte, minutes: 45, formulaire: { simple: 1, tache: s.tache, bouton: s.envoi, mention: s.mention, donnees: s.donnees, champs: [['email', s.champs[0].libelle, 'email', 'email', 1, s.champs[0].exemple], ['entreprise', s.champs[1].libelle, 'text', 'organization', 0]] } }],
  },
  outil: {
    remplir: (s) => [P(s.p), bloc('gabarit', { titre: s.charte.t, bandes: [['', s.charte.preambule], ...s.charte.extraits], champs: s.champs.map((c, i) => ({ ...c, cle: ['entreprise', 'referent', 'outils', 'contact', 'date'][i], ac: i ? 'off' : 'organization' })), etats: s.etats, suite: s.charte.suite, bouton: s.bouton, form: 'f-pdf' }), P(s.apres)],
    articles: (s) => [P(s.p), fiches(s.articles.map(([t, d], i) => ({ t: `${i + 1}. ${t}`, d })))],
    interdits: (s) => [P(s.p, s.extrait.intro), bloc('cocher', { liste: s.extrait.l.map((t) => ({ t })), signe: 'non' }), P(s.apres)],
    pourqui: (s) => [P(s.p), h3s(s.cas.map((c) => [c.h3, c.p]))],
    pdf: (s) => [{ entiere: 1, id: s.id, bloc: 'ressource', slug: 'charte-ia-entreprise', h2: s.h2, texte: s.p, couverture: { titre: s.couverture, sous: s.mention, nom: "[Nom de l'entreprise]" }, champs: [['email', s.champs[0], 'email', 'email', 1]], bouton: s.bouton, mention: s.mention }],
    loi: (s) => [P(s.p), h3s(s.lignes), P(s.note, s.apres)],
    suites: portes,
  },
};
