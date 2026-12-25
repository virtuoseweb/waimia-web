import { riche, nu } from '../../kit-v15/textes.mjs';
import { ouvre as laOuverture, pose, cssOuverture } from './secteur16-ouverture.mjs'; import { choisit, choisitDans, lignesDe } from './secteur16-pieces.mjs'; import { cssMatiere } from './secteur16-css.mjs'; import { cssMains } from './rival-mains.mjs';
import { onglet, cssLivre } from './secteur16-livre.mjs'; import { compte, lits, brouillons, logiciel, editeurs, aCote, marche, cssPages } from './secteur16-pages.mjs'; import { casiers, laListe, message, etats, cssMois } from './secteur16-mois.mjs';
import { tableau, regles, secret, choix, engagement, lesFenetres, ordre, avant, cssTaches } from './secteur16-taches.mjs';
import { coute, cssAutres } from './secteur16-autres.mjs';
import { essai, laPage, apresEssai, questions, fin, scriptFin, cssFin } from './secteur16-fin.mjs';
export const ouvre = laOuverture;
const bout = (rend, h = [120, 90]) => ({ fond: 'papier', h, rend }), garde = (nom, h) => bout((s) => `<!--gl:${nom}-->${JSON.stringify(s)}`, h);
export const propres = {
  'compte-471': compte,
  'ia-cabinet': brouillons, 'ia-cabinet-2': bout(aCote, [90, 90]), logiciel, 'logiciel-2': bout(aCote, [90, 90]),
  'bloc:casiers': casiers, 'mois-2': garde('message', [360, 260]),
  'bloc:tableau': tableau, 'taches-2': bout(regles, [520, 330]),
  secret, 'secret-2': bout(ordre, [90, 90]), 'secret-3': bout(avant, [260, 230]),
  'bloc:prix': essai, 'essai-2': bout(apresEssai, [320, 260]), 'bloc:questions': questions, 'bloc:coute': coute,
  marche, 'marche-2': bout((s) => `<div class="gl-mars-f" id="${s.id}">${s.corps.map((b) => `<p>${riche(b.p)}</p>`).join('')}</div>`),
};
const range = (S, de) => { if (!S[de]) return; const r = `<!--gl:${de}-->`, k = Object.keys(S).find((x) => S[x].includes(r)); if (!k) throw new Error('repère absent : ' + r); const x = S[de]; delete S[de]; S[k] = S[k].replace(r, () => x); };
const scene = (M, mod) => {
  const D = mod.sections.find((s) => s.bloc === 'direct'), c = mod.sections.find((s) => s.bloc === 'coute'), datees = M !== mod && M.sections.find((s) => s.liste?.lignes)?.liste.lignes;
  const p = D ? choisitDans(nu(D.texte)) : choisit(c?.liste), point = c?.liste?.[p.i] || {};
  if (datees) { const fin = Math.max(...datees.map((l) => l[4])), k = datees.findIndex((l) => l[4] === fin); return { ...p, lignes: datees.slice(0, k + 1).map(([date, nom], i) => ({ date, nom, manque: i === k })), longues: 0, titre: point.t, texte: [point.d], faits: [] }; }
  const L = lignesDe(c?.liste, p.i, p.forme); return { ...p, lignes: L.l.map((nom, i) => ({ nom, manque: i === L.manque })), longues: L.longues, titre: point.t || mod.sections[0].h1, texte: [point.d].filter(Boolean), faits: faitsDe(mod) };
};
const faitsDe = (mod) => { if (mod.sections[0].faits?.length) return []; const p = mod.sections.find((s) => s.bloc === 'prix'), r = mod.sections.find((s) => s.bloc === 'cocher'); return [...(p?.cartes || []).filter((x) => /\d/.test(x.prix || '')).slice(0, 2).map((x) => { const [u, h] = String(x.unite || '').split(' · '), ht = /HT/.test(x.unite || '') ? ' HT' : ''; return [x.nom, `${x.prix}${ht}${/^\d/.test(u) ? `, ${u}` : ''}`, `#${p.id}`]; }), ...(r?.liste || []).slice(1, 3).map((x) => ['', x, `#${r.id}`])].slice(0, 4); };
const PETITS = /(?<![\wÀ-ÿ’'\-\u2011])(à|au|aux|de|du|des|le|la|les|en|et|ou|un|une|pour|par|sur|sans|avec|ne|ce) (?=\S|$)/gi;
const serre = (h) => h.replace(/<[^>]+>|[^<]+/g, (m) => (m[0] === '<' ? m : m.replace(PETITS, '$1&nbsp;')));
const TITRES = /<(th|summary)\b[^>]*>[\s\S]*?<\/\1>|(?<=<div class="gl-mars-f"[^>]*>)<p>[\s\S]*?<\/p>/g;
export const finir = (S, { M, mod }) => {
  const V = scene(M, mod), de = (id) => (M !== mod && M.sections.find((s) => s.id === id)) || null, ou = (repere) => Object.keys(S).find((k) => S[k].includes(repere)); S.heros = pose(S.heros, V);
  const qs = mod.sections.find((x) => x.bloc === 'questions')?.id; if (qs) S.heros = S.heros.replaceAll('href="#questions"', `href="#${qs}"`);
  const manque = V.lignes.find((l) => l.manque && l.date), q = manque ? [manque.date, manque.nom] : null;
  if (S['compte-471']) S['compte-471'] = S['compte-471'].replace('<!--gl:lits-->', () => (q ? lits(q, 630, 'gl-lits-g') + lits(q, 476, 'gl-lits-m') : ''));
  if (S.logiciel) S.logiciel = S.logiciel.replace('<!--gl:editeurs-->', () => editeurs(de('logiciel')));
  const km = ou('<!--gl:mini-0-->'), mois = de('mois'); if (km) S[km] = laListe(S[km], mois) + (mois?.liste ? `<style>${etats(mois.liste)}</style>` : '');
  if (S['mois-2']) S['mois-2'] = message(JSON.parse(S['mois-2'].replace('<!--gl:message-->', '')), mois?.liste, mois?.message?.etats);
  if (S.secret) { const x = de('secret'); S.secret = S.secret.replace('<!--gl:choix-->', () => choix(x)).replace('<!--gl:fenetre-->', () => (q ? lesFenetres(q) : '')).replace('<!--gl:engagement-->', () => engagement(x)); }
  for (const k of Object.keys(S)) if (S[k].includes('<!--gl:registre-->')) S[k] = laPage(S[k], de('essai'));
  for (const k of ['ia-cabinet-2', 'logiciel-2', 'marche-2', 'mois-2', 'taches-2', 'secret-2', 'secret-3', 'essai-2']) range(S, k);
  if (S['taches-3']) { const x = S['taches-3'], a = x.indexOf('<div class="mo-talon'), b = x.lastIndexOf('</section>'); S['taches-3'] = x.slice(a, b).replace(/^(<div class="mo-talon[^>]*)>/, '$1 id="taches-3">').trim(); range(S, 'taches-3'); }
  const so = [...(/<nav class="gl-so"[\s\S]*?<\/nav>/.exec(S.heros)?.[0] || '').matchAll(/<a href="#([^"]+)"><span>(.+?)<\/span><\/a>/g)];
  so.forEach(([, id, mot], i) => { const k = Object.keys(S).find((x) => S[x].includes(` id="${id}"`) && /^\s*(?:<!--[\s\S]*?-->\s*)*<section/.test(S[x])); if (!k || k === 'heros' || /<section[^>]* id="([^"]+)"/.exec(S[k])?.[1] !== id) return; S[k] = S[k].replace(/<section[^>]*>/, (x) => x + onglet(i, so.length, mot)); });
  if (S.audit) S.audit = fin(S.audit, V.lignes.filter((l) => !l.manque).slice(-1).concat(V.lignes.filter((l) => l.manque)).map((l) => [l.date || l.nom, l.date ? l.nom : '']), { forme: V.forme, qui: V.qui, tirer: M !== mod ? M.sections.at(-1).tirer : '' });
  const pages = Object.keys(S).filter((k) => /<section[^>]*class="gl-s/.test(S[k]));
  pages.forEach((k, i) => { const v = i / Math.max(1, pages.length - 1); S[k] = S[k].replace(/<section([^>]*class="gl-s[^>]*)>/, (_, a) => `<section${a} style="--tg:${(1 + 11 * v).toFixed(1)}px;--td:${(12 - 11 * v).toFixed(1)}px">`); });
  for (const k of Object.keys(S)) S[k] = S[k].replace(TITRES, serre);
};
export const css = cssMatiere + cssMains + cssOuverture + cssLivre + cssPages + cssMois + cssTaches + cssFin + cssAutres;
export const cssSite = '.gl-s{z-index:1}.gl-s .ge-li{list-style:none;padding:0;margin-top:18px;display:grid;gap:8px;font-size:17px;line-height:1.4;color:var(--encre)}.ge-li li{position:relative;padding-left:20px}.ge-li li::before{content:"";position:absolute;left:0;top:.42em;width:9px;height:12px;background:var(--champ)}@media (max-width:900px){.gl-s .ge-li{margin-top:6px;gap:5px;font-size:16px;line-height:1.37}.gl-s .ge-c:has(.ge-li) .ge-p{position:static;padding:2px 0 0}}';
export const script = [scriptFin];
