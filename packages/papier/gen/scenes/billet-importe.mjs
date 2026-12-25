import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url'; import { liste } from '../../bin/affiche.mjs';
const G = process.env.G && path.resolve(process.env.G), { applyPricingTokens } = G ? await import(pathToFileURL(path.join(G, '../../data/pricing.ts')).href) : { applyPricingTokens: (x) => x }, DESSINS = new Set(liste());
const deco = (s) => s.replace(/&nbsp;|\u00a0|\u202f/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|\u2019/g, "'").replace(/&#x([\da-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&amp;/g, '&');
const resolu = (h) => { const x = applyPricingTokens(h); if (/\{\{prix\./.test(x)) throw new Error(`prix non résolu : ${x.slice(0, 80)}. Donner G, ou un contenu dont les prix sont posés`); return x; };
export const ligne = (h) => deco(resolu(h).replace(/<code[^>]*>([\s\S]*?)<\/code>/g, '`$1`').replace(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_, u, x) => `[${x.replace(/<[^>]+>/g, '').replace(/[[\]]/g, '').replace(/\s*→\s*$/, '')}](${u.replace(/\(/g, '%28').replace(/\)/g, '%29')})`).replace(/<\/?(strong|b)\b[^>]*>/g, '**').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
export const nMots = (s) => (s.replace(/\]\([^)]*\)/g, '').match(/[\p{L}\d][\p{L}\d’'.,/-]*/gu) || []).length;
export const phrases = (s) => { const r = []; let d = 0; for (const m of s.matchAll(/(?<=[.!?…](?: ?»)?(?:\*\*)?(?:\))?) (?=[A-ZÀ-ÝŒ«[*`\d])/g)) { const a = s.slice(d, m.index); if (/(?:\b(?:M|MM|Mme|art|p|n°|vs|etc|cf|ex|no|al)\.)$/i.test(a) || (a.match(/\(/g) || []).length > (a.match(/\)/g) || []).length || (a.match(/«/g) || []).length > (a.match(/»/g) || []).length || (a.match(/\*\*/g) || []).length % 2) continue; r.push(a); d = m.index + 1; } r.push(s.slice(d)); return r; };
export const decoupe = (s, max = 60) => { if (nMots(s) <= max) return [s]; const r = []; for (const p of phrases(s)) { if (r.length && nMots(`${r.at(-1)} ${p}`) <= max) r[r.length - 1] += ` ${p}`; else r.push(p); } if (r.length > 1 && nMots(r.at(-1)) < 9) { const f = r.pop(); r[r.length - 1] += ` ${f}`; } return r; };
const RESERVES = new Set(['heros', 'reponse', 'suite', 'suites', 'questions', 'cloture', 'sources', 'sommaire', 'contenu', 'main']);
export const idDe = (id) => (RESERVES.has(id) ? `partie-${id}` : id);
const items = (h) => [...h.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((m) => ligne(m[1]));
export function blocs(html, vu = {}) {
  const r = []; let fin = 0;
  for (const m of html.matchAll(/<(h2|h3|p|ul|ol|table|pre|blockquote|figure|div|aside|dl)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
    const reste = html.slice(fin, m.index).trim(); if (reste) (vu.hors ??= []).push(reste.slice(0, 80)); fin = m.index + m[0].length;
    const [, k, att, x] = m;
    if (k === 'h2' || k === 'h3') r.push({ [k]: ligne(x), id: /id="([^"]+)"/.exec(att)?.[1] });
    else if (k === 'p') { const s = ligne(x); if (s) for (const p of decoupe(s)) r.push({ p }); }
    else if (k === 'ul' || k === 'ol') { if (/<(ul|ol)\b/.test(x)) (vu.imbriquees ??= []).push(x.slice(0, 80)); r.push({ [k === 'ul' ? 'puces' : 'etapes']: items(x) }); }
    else if (k === 'table') { const R = [...x.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map((l) => [...l[1].matchAll(/<(?:td|th)\b[^>]*>([\s\S]*?)<\/(?:td|th)>/g)].map((c) => ligne(c[1]))); const legende = /<caption\b[^>]*>([\s\S]*?)<\/caption>/.exec(x)?.[1]; r.push({ table: { ...(legende ? { legende: ligne(legende) } : {}), tetes: R[0], lignes: R.slice(1) } }); }
    else if (k === 'pre') r.push({ code: deco(x.replace(/<[^>]+>/g, '')).replace(/^\n+|\s+$/g, '') });
    else if (k === 'blockquote') r.push({ citation: [...x.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map((p) => ligne(p[1])).join(' ') || ligne(x) });
    else (vu.ignores ??= []).push(k);
  }
  return r;
}
// La réponse prend les premières phrases, si possible jusqu'au bout d'un paragraphe. Ce qui suit garde ses paragraphes et son ordre : une phrase
// qui finit par « : » reste devant la liste ou le tableau qu'elle annonce. Seule une liste courte que rien n'annonce monte dans « En bref ».
const ANNONCE = /:\s*$/, estBref = (l) => l.length > 1 && l.length < 7 && l.every((x) => nMots(x) < 34 && x.replace(/\]\([^)]*\)/g, '').length <= 200);
export function ouverture(corps) {
  const P = corps.map((b, i) => (b.p ? { i, ph: phrases(i ? b.p : b.p.replace(/^\*\*(?:Réponse courte|En bref|L'essentiel) ?:\*\* (.)/i, (_, c) => c.toUpperCase())) } : { i, b })), tete = P.findIndex((x) => x.b), avant = tete < 0 ? P : P.slice(0, tete);
  const F = avant.flatMap(({ i, ph }) => ph.map((s, k) => ({ s, i, fin: k + 1 === ph.length, reste: nMots(ph.slice(k + 1).join(' ')) }))), lede = F.length > 1 ? F.shift().s : ''; let n = 0, mieux = 1e9, mots = 0, traverse = 0;
  if (lede) F.forEach((f, k) => { if (k && f.i !== F[k - 1].i) traverse++; mots += nMots(f.s); const suit = k + 1 === F.length && tete >= 0, prix = Math.max(0, 40 - mots) + Math.max(0, mots - 60) * 1.2 + traverse * 14 + (f.fin ? 0 : 10 + (f.reste < 12 ? 10 : 0)) + (ANNONCE.test(f.s) && (suit || !f.fin) ? 1e3 : 0); if (prix < mieux) { mieux = prix; n = k + 1; } }); if (mieux >= 1e3) n = 0;
  const prises = F.slice(0, n), libres = F.slice(n), rep = prises.map((f) => f.s).join(' '), suite = []; let bref = [];
  for (const { i, b } of P) { if (!b) { const x = libres.filter((f) => f.i === i).map((f) => f.s).join(' '), y = avant.some((z) => z.i === i) ? x : P[i].ph.join(' '); if (y) suite.push(...decoupe(y).map((p) => ({ p }))); continue; }
    const annoncee = ANNONCE.test(i ? corps[i - 1].p || '' : ''); if (b.puces && !bref.length && !annoncee && estBref(b.puces)) bref = b.puces; else suite.push(b); }
  return { lede, rep, bref, suite };
}
// Ce que montre le dessin, pour qui ne le voit pas. Les couleurs de l'ancienne palette n'y sont plus.
export const sansCouleurs = (s) => s.replace(/\bun ciel (?:bleu|rouge)\b/g, 'le ciel').replace(/\bune mer bleue\b/g, 'la mer').replace(/\b(seule?\b[^,;.]{0,40}?) bleue?\b/g, '$1 de couleur').replace(/ (?:en )?(?:bleue?s?|roses?|rouges?|oranges?)(?: (?:ou|et) (?:bleue?s?|roses?|rouges?|oranges?))?(?![\wÀ-ÿ])/g, '').trim().replace(/([^.!?])$/, '$1.');
export function importe(d) {
  const vu = {}, B = blocs((d.body_sections || []).filter((b) => b.type === 'editorial-prose').map((b) => b.html_fr).join('\n'), vu), dec = [], parties = []; const autres = (d.body_sections || []).filter((b) => b.type !== 'editorial-prose').map((b) => b.type); if (autres.length) dec.push(`blocs non repris : ${autres.join(', ')}`);
  for (const b of B) { if (b.h2 !== undefined) parties.push({ id: idDe(b.id), h2: b.h2, corps: [] }); else { if (!parties.length) parties.push({ id: 'reponse', h2: '', corps: [] }); if (b.h3 !== undefined) delete b.id; parties.at(-1).corps.push(b); } }
  const p0 = parties.shift(), { rep, bref, suite, ...o } = ouverture(p0.corps), lede = o.lede || d.description_fr;
  if (!o.lede) dec.push('chapô : la première partie n’a pas de paragraphe, la méta description servie en tient lieu');
  if (!rep) dec.push('réponse directe de 40 à 60 mots : absente de l’article servi'); else if (nMots(rep) < 40 || nMots(rep) > 60) dec.push(`réponse directe : ${nMots(rep)} mots (40 à 60)`);
  if (bref.length < 3 || bref.length > 5) dec.push(`trois à cinq repères : l’article servi en donne ${bref.length}`);
  if (/^(en bref|l'essentiel|réponse courte)/i.test(p0.h2) || !p0.h2) dec.push(`titre de la réponse : « ${p0.h2} » ne répond pas à la requête`);
  for (const k of Object.keys(vu)) dec.push(`${k} : ${vu[k].length} (${vu[k][0]})`);
  for (const p of parties) { if (p.h2.length > 62) dec.push(`titre de ${p.h2.length} signes : « ${p.h2} »`); for (const b of p.corps) if (b.table) { const n = b.table.lignes.flat().filter((c) => c.replace(/\]\([^)]*\)/g, '').length > 78).length; if (n) dec.push(`« ${p.h2} » : ${n} cases de tableau de plus de 78 signes`); } }
  const H = d.heroIllustration || {}, dessin = sansCouleurs(H.alt_fr || ''), affiche = [path.basename(H.src || '').replace(/(-paper)?\.\w+$/, '')].flatMap((x) => [x, x.replace(/^hero-/, '')]).find((x) => DESSINS.has(x));
  return { d, dec, lede, rep, bref, suite, p0, parties, dessin, affiche, faq: (d.faq_fr || []).map((x) => ({ q: ligne(x.q), r: decoupe(ligne(x.a)) })), sources: (d.sources || []).map((s) => [ligne(s.name), s.url]), suites: (d.relatedPosts || []).map((s) => `/blog/${s}`) };
}
const js = (o, n = 2) => { const p = ' '.repeat(n); if (typeof o === 'string') return o.includes("'") || o.includes('\n') ? JSON.stringify(o) : `'${o.replace(/\\/g, '\\\\')}'`; if (Array.isArray(o)) { const c = `[${o.map((x) => js(x, n + 2)).join(', ')}]`; return c.length < 150 ? c : `[\n${o.map((x) => `${p}  ${js(x, n + 2)}`).join(',\n')}]`; } const c = `{ ${Object.entries(o).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}: ${js(v, n + 2)}`).join(', ')} }`; return c; };
const jourDe = (v) => (v ? new Date(v).toISOString().slice(0, 10) : undefined), pleins = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== ''));
export const texteDe = (x, page = {}) => { const { d } = x, corps = x.suite;
  return { page: { modele: 'billet', route: `/blog/${d.slug}`, requete: '', ...pleins({ title: d.seoTitle_fr || d.title_fr, ressource: d.lead_magnet, theme: d.category, publie: jourDe(d.publishedAt), maj: jourDe(d.updatedAt), affiche: x.affiche }), ...pleins(page) }, faits: [],
    sections: [{ id: 'heros', h1: d.h1_fr || d.title_fr, lede: x.lede, ...pleins({ bande: x.dessin }) }, { id: 'reponse', ...pleins({ h2: x.p0.h2 }), reponse: x.rep, bref: x.bref, ...(corps.length ? { corps } : {}) },
      ...x.parties, { id: 'sources', sources: x.sources }, { id: 'suites', affiches: x.suites.map((href) => ({ href })) }, { id: 'questions', questions: x.faq }] }; };
export function module(nom, x) {
  const { d } = x, T = texteDe(x), vides = x.faq.length < 5 || x.faq.length > 7 ? [`questions : ${x.faq.length} (5 à 7)`] : [];
  const section = (s) => { const { id, ...r } = s; return `    { id: '${id}',${id === 'reponse' && !s.h2 ? ' // h2 : l’article servi n’en a pas, le modèle met le sien' : ''}\n${Object.entries(r).filter(([, v]) => v !== undefined).map(([k, v]) => `      ${k}: ${js(v, 6)}`).join(',\n')} }`; };
  return `// textes/${nom}.mjs : /blog/${d.slug}. Importé tel quel par gen/scenes/billet-importe.mjs depuis l'article servi, mis à jour le ${T.page.maj || T.page.publie}.
// Ce que le modèle remplit seul : affiche, teinte, nom de l'arrêt, titre court, durée, date, sommaire, ressource du milieu, affiches et raisons du quai, correspondances, clôture.
${[...x.dec, ...vides].map((v) => `// À DÉCIDER · ${v}`).join('\n')}
export default {
  page: ${js(T.page)},
  faits: [],
  sections: [
${T.sections.map(section).join(',\n')},
  ],
};
`; }
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) { const [, , slug, nom, ou = 'textes'] = process.argv; if (!G) { console.error('G = le dossier des articles servis, src/content/blog'); process.exit(2); } const x = importe(JSON.parse(fs.readFileSync(path.join(G, `${slug}.json`), 'utf8'))), f = path.join(ou, `${nom}.mjs`); if (fs.existsSync(f) && !process.env.FORCE) { console.error(`${f} existe déjà : FORCE=1 pour le refaire, les décisions prises à la main seraient perdues`); process.exit(1); } fs.writeFileSync(f, module(nom, x)); console.log(`${f} : ${x.parties.length} parties, ${x.faq.length} questions, ${x.sources.length} sources\n${x.dec.map((v) => `  à décider : ${v}`).join('\n')}`); }
