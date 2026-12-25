import path from 'node:path'; import CATALOGUE from '../../donnees/catalogue.mjs';
import { dire, ecrire } from '../../kit-v15/page.mjs'; import { monte } from '../../kit-v15/moteur.mjs'; import { estAdresse } from '../../kit-v15/textes.mjs'; import { ouverturePapier } from '../../kit-v15/scenes/papiers.mjs';
import { PLAN, PAGES } from './plans15.mjs';
const V2 = path.dirname(path.dirname(path.dirname(new URL(import.meta.url).pathname)));
const CAT = new Map(CATALOGUE.map((p) => [p.url, p]));
const PHOTO = '/_blob/bc7dd80439284e33239c66b0a9e32f48', AVATAR = '/_blob/783a37e1c787f91a04c42ed89d31bd62';
const joint = (...l) => l.flat(9).filter(Boolean).join('\n\n');

const ouverture = (s, o = {}) => ({ id: s.id, bloc: 'heros', h1: s.h1, lede: joint(o.tete, s.lede, s.reponse, s.suite, o.pied), boutons: s.boutons || [], mot: o.mot ?? [s.qui, s.mention].filter((x) => typeof x === 'string').join(' '), motTel: s.prixTel || '', faits: (o.faits || s.reperes || s.prix || []).slice(0, 7), sommaire: o.sommaire || s.sommaire, nf: o.nf });
const fin = (s, o = {}) => [{ id: s.id, bloc: 'cloture', titre: s.h2, texte: joint(s.texte, s.p, o.texte), boutons: s.boutons || [], mot: [s.qui, o.mot ?? s.mention].filter(Boolean).join(' ') }, ...(s.portes || o.portes ? [{ id: `${s.id}-suite`, bloc: 'suite', portes: s.portes || o.portes }] : [])];
const direct = (s, o = {}) => [{ id: s.id, bloc: 'direct', titre: s.h2, texte: joint(s.reponse, s.limites, typeof s.suite === 'string' ? s.suite : ''), faits: o.faits || [] }];
export const lesQuestions = (s, o = {}) => [{ id: s.id, bloc: 'questions', titre: o.titre || s.h2, intro: s.qui || s.intro || '', liste: s.questions.map((x) => ({ q: x.q, r: joint(x.r) })), ...(o.objet ? { objet: o.objet } : {}) }];

const LEGERS = new Set(['aparte', 'cloture']);
function assemble(s, morceaux) {
  const M = morceaux.flat(3).filter((m) => m && !(m.prose && !m.prose.length)), entieres = M.filter((m) => m.entiere); if (entieres.length) { if (entieres.length !== M.length) throw new Error(`${s.id} : morceaux et sections entières mêlés`); return M.map(({ entiere, ...m }) => m); }
  const cs = M.find((m) => m.conseil)?.conseil, vo = M.find((m) => m.voisine)?.voisine, R = [], out = []; let n = 1; const libre = (m) => ({ ...m, id: m.id || `${s.id}-${++n}` });
  for (const m of M) if (m.conseil || m.voisine) continue; else if (m.prose && R.at(-1)?.prose) R[R.length - 1] = { prose: [...R.at(-1).prose, ...m.prose] }; else R.push(m);
  const vrai = (m) => m?.bloc && !LEGERS.has(m.bloc), bref = (m) => m?.prose && m.prose.every((b) => b.p) && m.prose.map((b) => b.p).join('').length <= 620, k = vrai(R[0]) ? 0 : bref(R[0]) && vrai(R[1]) ? 1 : -1;
  if (k >= 0) out.push({ ...R[k], id: s.id, h2: s.h2, intro: k ? R[0].prose.map((b) => b.p).join('\n\n') : '', conseil: cs });
  else { if (!R[0]?.prose) throw new Error(`${s.id} : une section commence par un texte ou par une pièce, pas par un aparté`); out.push({ id: s.id, bloc: 'partie', h2: s.h2, corps: [...(cs ? [{ citation: { texte: cs.texte, nom: cs.nom } }] : []), ...R[0].prose] }); }
  if (vo) out[0].voisine = vo;
  for (const m of R.slice(Math.max(k, 0) + 1)) out.push(m.prose ? libre({ bloc: 'partie', corps: m.prose }) : { ...libre(m), ...(LEGERS.has(m.bloc) ? {} : { rattache: 1 }) });
  return out;
}

export function adapte(M, modele) {
  const F = PAGES[modele], T = PLAN[modele] || {}, S = Object.fromEntries(M.sections.map((s) => [s.id, s])), c = CAT.get(M.page.route), der = M.sections.length - 1; if (!F) throw new Error('modèle absent de PAGES : ' + modele);
  const chez = {}, sections = M.sections.flatMap((s, i) => { const l = decoupe(s, i); chez[s.id] = l.map((x) => x.id); return l; });
  function decoupe(s, i) {
    if (!i) return [ouverture(s, F.heros?.(s, S) || {}), ...(F.apres?.(s, S) || [])];
    const f = T[s.id]; if (f) return assemble(s, f(s, S));
    if (i === der && (s.boutons || s.portes)) return fin(s, F.fin?.(s, S));
    if (i === 1 && s.reponse) return direct(s, F.direct?.(s, S));
    if (s.questions) return lesQuestions(s, { objet: PAGES[modele]?.objets?.[s.id] });
    throw new Error(`pas de plan pour ${modele}#${s.id}`);
  }
  const h = M.sections[0], z = M.sections[der];
  return { page: { title: M.page.title, description: c?.meta || c?.extrait || '', modele, collection: F.collection || 'pages', slug: M.page.route.split('/').pop(), route: M.page.route, theme: F.theme ?? c?.theme ?? '', nos: 1, maj: z.maj || F.maj?.(h, z) || '', ...(F.signe && dateDe(F.signe(h, z)) ? { signe: dateDe(F.signe(h, z)) } : {}), ...(F.lecture ? { lecture: F.lecture(h, z) } : {}), ...(F.teinte ? { teinte: F.teinte } : {}), ...(F.voisines ? { voisines: F.voisines } : {}), ...(F.affiche || c?.affiche ? { affiche: F.affiche || c.affiche } : {}), ...(F.sansAppel ? { sansAppel: 1 } : {}), ...(F.lp ? { lp: F.lp } : {}) }, sections, ancres: M.sections.flatMap((s) => (s.ancres || []).map((a) => [s.id, a])), chez };
}

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const dateDe = (t) => { const m = new RegExp(`(\\d{1,2})(?:er)? (${MOIS.join('|')}) (\\d{4})`).exec(t || ''); return m && [`${m[3]}-${String(MOIS.indexOf(m[2]) + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}`, m[0]]; };

const TECH = new Set(['id', 'ancres', 'fond', 'forme', 'scene', 'metier', 'slug', 'img', 'teinte', 'source', 'auto', 'href', 'route', 'si', 'alt']), REFAIT = [/^\w[\w-]*\.(?:sommaire|fil)\b/];
const mots = (t) => ` ${t.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}€%]+/gu, ' ').trim()} `, brut = (t) => t.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*|`/g, '');
const NOMS = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', shy: '', thinsp: ' ' }, visible = (h) => h.replace(/<(style|script|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/<wbr[^>]*>/g, '').replace(/<[^>]+>/g, ' ').replace(/&(#x?[\da-f]+|\w+);/gi, (x, e) => (e[0] === '#' ? String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1)) : NOMS[e] ?? x)).replace(/\u00ad/g, '');
function* chaines(o, p) { if (typeof o === 'string') { if (o && !estAdresse(o)) yield [p, o]; } else if (Array.isArray(o)) for (const [i, v] of o.entries()) yield* chaines(v, `${p}.${i}`); else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!TECH.has(k)) yield* chaines(v, `${p}.${k}`); }
export function perdus(M, sections, sauf = [], ids = {}) {
  const H = Object.values(sections), toute = mots(visible(H.join(' '))), chez = new Map(), out = [], ailleurs = [];
  const ici = (id, i) => { if (!chez.has(id)) chez.set(id, mots(visible(H.filter((h, k) => (!i && !k) || [id, ...(ids[id] || [])].some((x) => h.includes(` id="${x}"`) || h.includes(` id="${x}-`))).join(' ')))); return chez.get(id); };
  M.sections.forEach((s, i) => { for (const [p, t] of chaines(s, s.id)) {
    if ([...REFAIT, ...sauf].some((r) => (typeof r === 'string' ? p === r || p.startsWith(`${r}.`) : r.test(p)))) continue; const m = mots(brut(t)); if (!m.trim()) continue;
    if (!toute.includes(m)) out.push([p, t]); else if (m.trim().split(' ').length < 4 && !ici(s.id, i).includes(m)) ailleurs.push([p, t]); } });
  return [out, ailleurs];
}

export async function page(modele, version, o = {}) {
  const M = (await import(`../../textes/${o.texte || modele}.mjs`)).default, F = PAGES[modele], { ancres, chez, ...mod } = adapte(M, modele);
  const R = monte(mod, { ouvre: o.ouvre || Object.assign((m) => ouverturePapier(F.papier ? { ...m, papier: F.papier } : m), { h: ouverturePapier.h }), ...(o.propres ? { propres: o.propres } : {}), ...(o.place ? { place: o.place } : {}), photo: PHOTO, avatar: AVATAR, filArbre: M.sections[0].fil || null });
  if (o.finir) o.finir(R.sections, { M, mod });
  for (const [id, a] of ancres) { const k = Object.keys(R.sections).find((x) => new RegExp(`<section[^>]*\\bid="${id}"`).test(R.sections[x])); if (!k) throw new Error(`ancre ${a} : section ${id} introuvable`); R.sections[k] = R.sections[k].replace(new RegExp(`(<section[^>]*\\bid="${id}"[^>]*>)`), `$1<span id="${a}" class="mo-anc"></span>`); }
  const [manque, ailleurs] = perdus(M, R.sections, F.sauf, chez);
  if (process.env.PLAN) console.table(R.plan);
  for (const x of R.aVoir) dire('à voir :', x);
  dire(`${modele} : ${M.sections.length} sections, hauteur comptée ${JSON.stringify(R.hauteur)}, ${manque.length} texte(s) absent(s)`); for (const [p, t] of manque) dire(`  ABSENT ${p} : ${t.slice(0, 150)}`); for (const [p, t] of ailleurs) dire(`  HORS DE SA SECTION ${p} : ${t}`);
  const rendue = ecrire({ modele, version, contenu: mod, absents: manque, nom: F.nom, titre: M.page.title, css: R.css + (o.css || ''), sections: R.sections, script: [...R.script, ...[o.script || []].flat()], feuille: R.feuille });
  if (manque.length && !rendue && !process.env.SOUPLE) process.exitCode = 1;
}
