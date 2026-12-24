import { ouvre as laOuverture, cssOuverture } from './formation15-ouverture.mjs'; import { cssPapiers } from './formation15-gens.mjs'; import { cssCour } from './formation15-cour.mjs'; import { btns, paras, texteDe } from './formation15-outils.mjs'; import { riche } from '../../kit-v15/textes.mjs';
import { frise, friseTexte, enNiveaux, cssChoix, cssNiveaux, jsNiveaux } from './formation15-niveaux.mjs'; import { tache, cssTache } from './formation15-tache.mjs'; import { prix, tarif, estTarif, cssPrix, cssPrixChoix } from './formation15-prix.mjs'; import { laFin, cssFin } from './formation15-fin.mjs';
import { consigne, cssConsigne } from './formation15-consigne.mjs'; import { atelier, cssAtelier } from './formation15-atelier.mjs'; import { poteau, cssPoteau } from './formation15-poteau.mjs'; import { slalom, cssSlalom } from './formation15-slalom.mjs'; import { avecPompe, cssPompe } from './formation15-pompe.mjs';
import { garde } from '../../kit-v15/compteurs.mjs';
let photo = ''; garde(() => photo, (v) => { photo = v; });
export const ouvre = Object.assign((m) => { photo = m.photo || ''; return laOuverture(m); }, { h: laOuverture.h });
export const propres = {}; garde(propres);
export const place = () => '';
const groupe = (mod, id) => { const L = mod.sections, i = L.findIndex((s) => s.id === id); if (i < 0) return []; let j = i + 1; while (j < L.length && L[j].bloc !== 'suite' && !L[j].h2 && !(L[j].bloc === 'cloture' && !/-\d+$/.test(L[j].id || ''))) j++; return L.slice(i, j); };
const demande = (x) => `<div class="ve-dem"><div><h3>${riche(x.h2 || x.titre)}</h3>${paras(x.texte || '')}</div><div><div class="ctas">${btns(x.boutons)}</div>${x.mot || x.mention ? `<p>${riche(x.mot || x.mention)}</p>` : ''}</div></div>`;
const court = (t, k) => t.replace(/[*_]|\]\([^)]*\)/g, '').length <= k, style = (html, css) => (css ? html.replace(/<\/section>\s*$/, `<style>${css}</style></section>`) : html);
export const finir = (S, { mod }) => {
  const L = mod.sections, vu = new Set(), derniere = L.filter((s) => s.bloc === 'cloture' && s.h2 !== undefined || s.id === 'cloture').at(-1);
  const milieu = (g) => { const x = L[L.indexOf(g.at(-1)) + 1]; return x?.bloc === 'cloture' && x !== derniere && (x.h2 || x.titre) && !S[x.id] ? demande(x) : ''; };
  const un = (nom, s, f) => { if (vu.has(nom) || !S[s.id]) return; vu.add(nom); const g = groupe(mod, s.id), d = milieu(g); S[s.id] = f(g.slice(1)); if (d) S[s.id] = S[s.id].replace(/(<style>[^<]*<\/style>)?<\/section>\s*$/, (x) => d + x); };
  const c = L.find((s) => s.bloc === 'fichier'), i = c ? L.indexOf(c) : -1, t = c && L[i + 1]?.bloc === 'tableau' && L[i + 1].lignes.length <= 3 ? L[i + 1] : null;
  if (t && S[c.id]) { const g = groupe(mod, t.id); vu.add('frise'); S[c.id] = style(frise({ id: c.id, titre: c.h2, c, t, p: g.find((s) => s.bloc === 'fiches'), suite: texteDe(g.find((s) => s.bloc === 'partie')) }), cssChoix(c)); delete S[t.id]; }
  for (const s of L) {
    if (s.bloc === 'tableau' && s.lignes.length === 3 && s.lignes.every((l) => /^(?:niveau\s*)?\d/i.test(l[0]))) un('frise', s, () => frise({ id: s.id, titre: s.h2, intro: s.intro, t: s, note: s.note }));
    if (s.bloc === 'partie' && s.h2 && enNiveaux(s)) un('frise', s, () => friseTexte({ s, e: enNiveaux(s) }));
    if (s.bloc === 'tableau' && s.h2 && estTarif(s)) un('prix', s, (g) => (g.every((x) => ['aparte', 'partie'].includes(x.bloc)) ? tarif({ s, apres: g }) : S[s.id]));
    if (s.bloc === 'fiches' && s.h2 && s.liste.length === 3 && s.liste.every((x) => court(x.t, 22) && court(x.d || '', 90))) un('consigne', s, (g) => consigne({ s, suite: texteDe(g.find((x) => x.bloc === 'partie')) }));
    if (s.bloc === 'niveaux' && s.liste.length === 3) un('tache', s, (g) => tache({ s, talon: g.find((x) => x.bloc === 'cloture') }));
    if (s.bloc === 'montrer' && s.liste.every((x) => x.img)) un('atelier', s, (g) => atelier({ s: { ...s, photo }, suite: texteDe(g.find((x) => x.bloc === 'partie')) }));
    if (s.bloc === 'tableau' && s.tetes.length === 3 && s.lignes.length <= 5 && s.lignes.filter((l) => /^\*\*/.test(l[1].trim())).length === 1) un('poteau', s, () => poteau({ s }));
    if (s.bloc === 'etapes' && s.h2 && s.liste.length <= 8) un('slalom', s, (g) => slalom({ s, aparte: g.find((x) => x.bloc === 'aparte') }));
    if (s.bloc === 'prix' && s.cartes.length <= 2) un('prix', s, (g) => style(prix({ s, base: g.find((x) => x.bloc === 'cloture'), prepare: g.find((x) => x.bloc === 'aparte'), fin: g.find((x) => x.bloc === 'partie') }), cssPrixChoix(c, s.cartes)));
  }
  for (const k of Object.keys(S)) S[k] = /^<section[^>]*class="cloture /.test(S[k]) ? laFin(S[k]) : avecPompe(S[k]);
};
export const script = [jsNiveaux];
export const css = cssPapiers + cssCour + cssOuverture + cssNiveaux + cssConsigne + cssTache + cssAtelier + cssPoteau + cssSlalom + cssPrix + cssPompe + cssFin + `
.ve-nc{white-space:nowrap}.page .questions .q-tete h2{font-size:calc(clamp(33px,3.300vw,54px)*var(--ech,1))}
.ve-dem{position:relative;margin:clamp(34px,5vh,54px) 0 0;padding:26px 30px;background:var(--papier);border-left:9px solid var(--encre);display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:18px clamp(28px,4vw,60px);align-items:center}.ve-dem h3{font-size:25px;font-weight:800;line-height:1.15;margin-bottom:8px}.page .ve-dem p{font-size:18px;line-height:1.46;color:var(--encre)}@media (max-width:900px){.ve-dem{grid-template-columns:minmax(0,1fr);padding:22px 20px}}
`;
