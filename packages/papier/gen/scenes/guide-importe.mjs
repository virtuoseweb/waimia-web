import fs from 'node:fs'; import { decoupe, phrases, nMots, idDe } from './billet-importe.mjs'; import CATALOGUE from '../../donnees/catalogue.mjs';
const CAT = Object.fromEntries(CATALOGUE.map((x) => [x.url, x])), LETTRE = '#pied-email';
// cinq guides n'ont au catalogue qu'une image de l'ancien fonds, que l'affiche ne sait pas redessiner : chacun prend le dessin du fonds qui parle de son sujet, pas celui de la première page du même thème
const DESSINS = { 'agent-sav-architecture': 'ia-sav-bouee', 'chatbot-transparence-article-50': 'ai-act-cartel', 'claude-en-panne': 'claude-platform-vs-openai-platform-v2-robinet', 'mode-agent-chatgpt-agents-claude': 'claude-extension-side-car', 'second-cerveau-entreprise': 'claude-fonctionnalites-reservoir' };
const paras = (s) => (s || '').split(/\n\n+/).map((x) => x.replace(/\n/g, ' ').trim()).filter(Boolean), sansPoint = (s) => s.replace(/ · /g, ', '), chemin = (u) => u.replace('https://waimia.com', '').split(/[?#]/)[0];
const js = (x, k = 2) => { const p = ' '.repeat(k), o = typeof x === 'string' ? sansPoint(x) : x; if (typeof o === 'string') return o.includes("'") || o.includes('\n') ? JSON.stringify(o) : `'${o.replace(/\\/g, '\\\\')}'`; if (typeof o !== 'object' || o === null) return String(o); if (Array.isArray(o)) { const c = `[${o.map((x) => js(x, k + 2)).join(', ')}]`; return c.length < 150 ? c : `[\n${o.map((x) => `${p}  ${js(x, k + 2)}`).join(',\n')}]`; } return `{ ${Object.entries(o).filter(([, v]) => v !== undefined && v !== '').map(([c, v]) => `${/^[a-z]\w*$/i.test(c) ? c : `'${c}'`}: ${js(v, k + 2)}`).join(', ')} }`; };
const morceaux = (s) => (s || '').split(/\n\n+/).map((x) => x.split('\n').map((y) => y.trim()).filter(Boolean)).filter((l) => l.length);
const LIEN_SEUL = /^\[([^\]]+)\]\(([^)]+)\)(?: · ([^.]{1,40}))?$/, minuscule = (x) => x && x[0].toLowerCase() + x.slice(1);
const fiche = (x) => { const l = paras(x.d), k = l.findIndex((y) => LIEN_SEUL.test(y)), m = k < 0 ? null : LIEN_SEUL.exec(l.splice(k, 1)[0]), d = l.join(' '), g = /^\*\*(.+?)\.?\*\*\s*/.exec(d); return { t: x.t, genre: g?.[1], d: d.slice(g ? g[0].length : 0) || undefined, format: [x.format, minuscule(m?.[3])].filter(Boolean).join(', ') || undefined, lien: m ? [m[1], m[2]] : x.lien }; };
const point = (x) => (x.t ? `**${x.t}** ${x.d || ''}`.trim() : x.d);
const source = (x) => { const m = /^\[([^\]]+)\]\(([^)]+)\)\.?$/.exec(x); return m ? [m[1], m[2]] : [x]; };
const film = (f) => ({ forme: 'film', img: f.img, source: f.video.src, l: f.video.l, h: f.video.h, alt: f.alt, legende: f.legende });
// un encadré bref tient dans la marge, son premier membre en gras ; plus long, il prend la largeur de la feuille au lieu de descendre seul dans une colonne de 260 px
const EN_MARGE = 150, aCote = (s) => { const M = morceaux(s.texte), [un, ...suite] = s.titre ? [s.titre] : phrases(M.shift().join(' ')), l = [suite.join(' '), ...M.map((x) => (x.length > 1 ? x : x[0]))].filter((x) => x.length); return [un, ...l].flat().join(' ').length > EN_MARGE ? { forme: 'encadre', fort: s.ton === 'attention' || undefined, t: un, l } : { note: [un, ...l.flat()] }; };
const volets = ({ avant, apres }) => ({ forme: 'volets', liste: [avant, apres].map((x) => (avant.e === apres.e ? { t: [x.e, x.t].filter(Boolean).join(' '), l: x.l } : { t: x.e, sous: x.t, l: x.l })) });
export function versParties(M, { ressource = '' } = {}) {
  const dec = [], S = M.sections, parties = [], fin = {}, enTete = [], dernier = (k) => S.findLast((s) => s.bloc === k), etagere = dernier('suite'), finale = dernier('cloture'); let H, R;
  const res = S.filter((s) => s.bloc === 'ressource' && s.slug), slugR = ressource || M.page.ressource || '', gardee = res.find((s) => s.slug === slugR) || res.toSorted((a, b) => Math.abs(S.indexOf(a) / S.length - .5) - Math.abs(S.indexOf(b) / S.length - .5))[0];
  const ajoute = (s, corps) => { const c = corps.filter(Boolean); if (s.h2) parties.push({ id: idDe(s.id), h2: s.h2, corps: c }); else (parties.findLast((x) => x.corps)?.corps || enTete).push(...c); };
  const p = (s) => morceaux(s).flatMap((l) => (l.length > 1 ? [{ puces: l }] : decoupe(sansPoint(l[0])).map((x) => ({ p: x }))));
  const carte = (s, lien, couverture) => ({ forme: 'document', t: s.h2, textes: [...morceaux(s.texte).flat(), s.mention].filter(Boolean).flatMap((x) => decoupe(sansPoint(x))), points: s.contenu, couverture, lien });
  for (const s of S) { const intro = p(s.intro), note = p(s.note), k = s.bloc;
    if (k === 'heros') { H = s; continue; }
    if (k === 'direct' && !R) { const M1 = morceaux(s.texte), n1 = M1.findIndex((l) => l.length > 1), T1 = n1 < 0 ? M1 : M1.slice(0, n1), ph = phrases(T1.flat().join(' ').replace(/^\*\*(?:Réponse courte|En bref) ?:\*\* /, '')); let rep = ''; while (ph.length && (nMots(rep) < 40) && (!rep || nMots(`${rep} ${ph[0]}`) <= 62)) rep = `${rep} ${ph.shift()}`.trim(); R = { id: 'reponse', h2: s.h2, reponse: rep, corps: [...decoupe(ph.join(' ')).filter(Boolean).map((x) => ({ p: x })), ...(n1 < 0 ? [] : p(M1.slice(n1).map((l) => l.join('\n')).join('\n\n')))] }; if (nMots(rep) < 40 || nMots(rep) > 60) dec.push(`réponse directe : ${nMots(rep)} mots (40 à 60)`); continue; }
    if (/^sources$/i.test(s.h2 || '')) { fin.sources = [...(fin.sources || []), ...s.corps.flatMap((b) => b.puces || b.etapes || paras(b.p)).map(source)]; continue; }
    if (k === 'questions') { fin.questions = { id: 'questions', h2: s.h2, questions: s.liste.map((x) => ({ q: x.q, r: paras(x.r).flatMap((y) => decoupe(y)) })) }; if (s.liste.length > 7 || s.liste.length < 5) dec.push(`questions : ${s.liste.length} (5 à 7)`); continue; }
    if (k === 'suite' && s !== etagere) { ajoute(s, [...intro, { puces: s.portes.map((x) => `[${x.titre}](${x.href})${x.raison ? ` : ${x.raison}` : ''}`) }]); continue; }
    if (k === 'suite') { fin.suites = { id: 'suites', h2: s.h2, affiches: s.portes.map((x) => ({ href: x.href, titre: x.titre, raison: x.raison })) }; continue; }
    if (k === 'cloture' && s !== finale) { const [mot, u] = s.boutons[0], c = CAT[chemin(u)]; ajoute({ ...s, h2: '' }, [/^\/ressources\/(?:outils|diagnostics)\//.test(u) ? carte(s, [mot, u], (c?.h1 || c?.titre || s.h2).split(/ ?[:?(]/)[0]) : { note: [s.h2, ...morceaux(s.texte).flat(), ...s.boutons.map(([x, y]) => `[${x}](${y})`)] }]); continue; }
    if (k === 'cloture') { fin.cloture = { id: 'cloture', h2: s.h2, p: paras(s.texte), boutons: s.boutons, minutes: s.minutes || 45 }; continue; }
    if (k === 'ressource' && s === gardee) { parties.push({ id: idDe(s.id), h2: s.h2, forme: 'ressource', source: s.slug }); continue; }
    if (k === 'ressource') { const u = s.slug && Object.keys(CAT).find((x) => x.startsWith('/ressources/') && x.endsWith(`/${s.slug}`)); ajoute({ ...s, h2: '' }, [carte(s, [s.bouton, s.slug ? u || '/ressources' : LETTRE], s.couverture?.titre)]); continue; }
    const C = { partie: () => s.corps.flatMap((b) => (b.p ? p(b.p) : b.figure ? (b.figure.video ? [film(b.figure)] : []) : b.note ? p(b.note) : b.code?.lignes ? [{ code: b.code.lignes.map((x) => x.t).join('\n') }] : [b])), tableau: () => [{ table: { tetes: s.tetes, lignes: s.lignes } }], etapes: () => [{ forme: 'marches', liste: s.liste.map((x) => ({ t: x.t, p: paras(x.d).flatMap((y) => decoupe(y)) })) }], cocher: () => [{ forme: 'cocher', liste: s.liste, signe: s.signe || 'oui' }], choisir: () => [{ forme: 'choisir', oui: { t: s.oui.t, l: s.oui.l.map(point) }, non: { t: s.non.t, l: s.non.l.map(point) } }], avantApres: () => [volets(s)],
      code: () => { const notes = s.lignes.filter((x) => x.note).map((x) => `\`${x.t.trim().replace(/\s*\\$/, '')}\` : ${x.note}`); return [s.fichier && { p: `\`${s.fichier}\` :` }, { code: s.lignes.map((x) => x.t).join('\n') }, notes.length && { puces: notes }]; },
      livrables: () => [{ forme: 'dossiers', liste: s.liste.map(fiche) }], chiffres: () => [{ forme: 'chiffres', liste: s.liste.map((x) => [x.valeur, x.texte]) }], montrer: () => [{ forme: 'profils', liste: s.liste.map((x) => ({ t: x.t, p: paras(x.d).flatMap((y) => decoupe(y)), points: x.points, lien: x.lien, img: x.img })) }], aparte: () => [aCote(s)], direct: () => p(s.texte) }[k];
    if (!C) { dec.push(`bloc « ${k} » non repris : ${s.h2 || s.id}`); continue; } ajoute(s, [...intro, ...C(), ...note]); }
  for (const x of parties) if (x.h2.length > 62) dec.push(`titre de ${x.h2.length} signes : « ${x.h2} »`);
  if (!R) dec.push('réponse directe : absente du contenu servi');
  if (enTete.length) { R ||= { id: 'reponse', h2: '', reponse: '', corps: [] }; R.corps.push(...enTete); }
  const nus = (s) => s.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').length, ledes = phrases(H.lede), lede = [ledes.shift()]; while (ledes.length && nus(`${lede.join(' ')} ${ledes[0]}`) <= 335) lede.push(ledes.shift()); if (ledes.length) { R ||= { id: 'reponse', h2: '', reponse: '', corps: [] }; R.corps.unshift(...decoupe(ledes.join(' ')).map((p) => ({ p }))); } if (nus(lede.join(' ')) > 335) dec.push(`chapô : première phrase de ${nus(lede.join(' '))} signes (330 au plus)`);
  const c = CAT[M.page.route] || {}, affiche = DESSINS[M.page.route.split('/').at(-1)] || c.affiche || (H.affiche || '').replace(/-paper$/, '');
  return { dec, page: { modele: M.page.modele, route: M.page.route, requete: '', title: M.page.title, ressource: gardee?.slug || slugR || undefined, theme: M.page.theme, publie: M.page.publie, maj: M.page.maj || undefined, affiche: affiche || undefined },
    sections: [{ id: 'heros', h1: H.h1, lede: lede.join(' ') }, R || { id: 'reponse', h2: '', reponse: '', corps: [] }, ...parties, ...(fin.suites ? [fin.suites] : []), ...(fin.questions ? [fin.questions] : []), ...(fin.sources?.length ? [{ id: 'sources', sources: fin.sources }] : []), ...(fin.cloture ? [fin.cloture] : [])].map((x) => (x.id === 'reponse' && H.faits?.length >= 3 ? { ...x, bref: H.faits } : x)) };
}
const net = (x) => (typeof x === 'string' ? sansPoint(x) : Array.isArray(x) ? x.map(net) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).filter(([, v]) => v !== undefined && v !== '').map(([k, v]) => [k, net(v)])) : x);
export const texteDe = (M, o) => { const X = versParties(M, o); return { dec: X.dec, page: net(X.page), faits: [], sections: X.sections.map((s) => Object.fromEntries(Object.entries(s).filter(([, v]) => v !== undefined).map(([k, v]) => [k, net(v)]))) }; };
if (process.argv[1]?.endsWith('guide-importe.mjs')) {
  const { importe } = await import('../../bin/importe.mjs'), [, , collection, slug, nom] = process.argv, M = await importe(collection, slug), X = texteDe(M.default || M);
  const S = X.sections.map((s) => { const { id, h2, ...r } = s; return `    { id: '${id}'${h2 !== undefined ? `, h2: ${js(h2)}` : ''},\n${Object.entries(r).filter(([, v]) => v !== undefined).map(([k, v]) => `      ${k}: ${js(v, 6)}`).join(',\n')} }`; }).join(',\n');
  fs.writeFileSync(new URL(`../../textes/${nom}.mjs`, import.meta.url), `// textes/${nom}.mjs : ${X.page.route}. Importé tel quel par gen/scenes/guide-importe.mjs depuis la page servie, mise à jour le ${X.page.maj || X.page.publie}. Mot pour mot : aucune phrase n'a été écrite.
// Ce que le modèle remplit seul : affiche et sa place, teinte, corps du titre, durée, date, onglets, ressource du milieu, affiches et raisons de la suite, pages voisines.
${X.dec.map((v) => `// À DÉCIDER · ${v}`).join('\n')}
export default {
  page: ${js(X.page)},
  faits: [],
  sections: [
${S},
  ],
};
`); console.log(`textes/${nom}.mjs : ${X.sections.length} sections`); X.dec.forEach((x) => console.log('  à décider ·', x)); }
