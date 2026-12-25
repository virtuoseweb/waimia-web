// monter.mjs : d'un texte à ses pages. Deux passages dans le navigateur : mesurer les morceaux, puis poser les pages.
import * as G from './gabarits.mjs'; import { css } from './style.mjs'; import { A5, mots, typo, attr } from './outils.mjs'; import { repartir, MOTS_MAX } from './repartir.mjs'; import { objetPour, objet } from '../kit-v15/objets.mjs'; import { REGLAGES } from './reglages.mjs';
const nu = (h) => h.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<\/?(b|span)\b[^>]*>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
export const compte = (h) => mots(nu(h));
export const gabaritHtml = (d, corps, titre) => `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${attr(titre)}</title><meta name="author" content="Waimia, Simon Beros"><meta name="description" content="${attr(d.promesse)}"><style>${css(d.silo)}</style></head><body>${corps}</body></html>`;
// le navigateur rend la hauteur de chaque morceau posé dans une colonne de la bonne largeur, et celle des pages d'essai
const mesure = async (p, d, listes, essais = []) => { await p.setHtml(gabaritHtml(d, listes.map(([c, L]) => `<div class="page mes ${c}" style="height:auto;overflow:visible;display:block;padding:0 40px;background:#fff">${L.map((h) => `<div class="mz" style="display:flow-root">${h}</div>`).join('')}</div>`).join('') + `<div class="essais">${essais.join('')}</div>`, 'mesure')); return p.page.evaluate(() => ({ g: [...document.querySelectorAll('.mes')].map((g) => [...g.querySelectorAll(':scope>.mz')].map((x) => x.getBoundingClientRect().height)), e: [...document.querySelectorAll('.essais>*')].map((x) => (x.querySelector('.sc') || x).getBoundingClientRect().height) })); };
const som = (L) => L.reduce((a, b) => a + b, 0);

export async function monter(p, d) {
  const R = REGLAGES[d.slug] || {}, H = A5.h, F = d.fiche.champs, OB = R.objets || {};
  const tient = (T, nb, quoi) => { if (!T) return null; if (T.at(-1)[1] === nb) return T; console.log(`${d.slug} : réglage « ${quoi} » périmé (${T.at(-1)[1]} morceaux réglés, ${nb} dans le texte), répartition automatique`); return null; };
  // 1. les morceaux
  const fch = F.map((c, i) => (G.enGrille(F, i) ? G.grilleLigne(c, i) : G.champ(c, i))), nc = d.verdicts.cas.length, cas = d.verdicts.cas.map((c, i) => G.cas(d, c, i === 0, i === nc - 1));
  const com = []; const pousse = (h, o = {}) => com.push({ html: h, m: compte(h), ...o });
  for (const b of d.blocs || []) { pousse(G.blTete(b), { titre: 1, dans: G.blTete(b, 1), b }); for (const c of b.cartes || []) pousse(G.carte(c, 88, R.alerte), { carte: c }); if (b.tableau) { if (G.enCartes(b.tableau)) b.tableau.lignes.forEach((l, i) => pousse((i ? '' : G.legende(b.tableau)) + G.ligneCarte(b.tableau, l), { poids: 1 })); else pousse(G.tableau(b.tableau)); } (b.texte || []).forEach((t, i, T) => pousse(G.para(t), { poids: .4, colle: i && /:\s*$/.test(T[i - 1]) ? 1 : 0 })); if (b.encadre) pousse(G.encadre(b.encadre), { poids: 1 }); }
  if (d.exemple) pousse(G.exemple(d.exemple), { poids: 1.5, seul: 1 });
  if (d.sources?.length || d.limites) { pousse(G.srcTete(), { titre: 1, dans: G.srcTete(1), annexe: 1 }); (d.sources || []).forEach((s) => pousse(`<ul class="srcs un">${G.srcUne(d, s)}</ul>`, { annexe: 1 })); if (d.limites) pousse(G.limites(d.limites), { annexe: 1 }); }
  // les objets : ceux que l'on a choisis d'abord, jamais deux fois le même, la loupe pour les sources
  const pris = new Set(['sprinkler', 'ria', 'colonne', 'loupe', ...(R.sauf || []), ...Object.values(OB).filter(Boolean)]); const prend = (t, titre) => { const o = objetPour(t, { titre, sauf: pris }); const nom = o ? o.nom : 'tasse'; pris.add(nom); return nom; };
  const obRep = objet(OB.reponse || prend(`${d.reponse.titre} ${d.reponse.texte}`, d.titre));
  const { g: [hF, hT, hG, hC, hC2, hC3, hK, hB, hD], e: hE } = await mesure(p, d, [['fiche', fch], ['fiche', [G.ficheTete(d), G.ficheSuite(d, 2, 2)]], ['fiche', F.map((c, i) => (G.enGrille(F, i) ? G.grilleTete(c, R.titres?.[i]) : ''))], ['ver', [G.verTete(d), ...cas]], ['ver grand', [G.verTete(d), ...cas]], ['ver grand moyen', [G.verTete(d), ...cas]], ['com', com.map((x) => x.html)], ['ver', [G.appel2(d)]], ['com', com.map((x) => x.dans || '')]], [...G.TAILLES_REP.map((x, v) => G.pRep(d, obRep, 2, v, 1)), G.pFin(d), G.pFin(d, { dense: 1 })]);
  const nR = G.TAILLES_REP.length, hR = hE.slice(0, nR), [scA, scB] = hE.slice(nR);
  const vRep = R.reponse ?? Math.max(0, hR.findIndex((h) => h <= H + .5)); if (hR[vRep] > H + .5) throw new Error(`la réponse ne tient pas sur une page (${Math.round(hR[vRep])} px)`);
  // 2. la fiche : ses pages se remplissent en agrandissant les zones d'écriture
  const colle = F.map((c, i) => (G.suiteGrille(F, i) ? 10 : c.type === 'case' && F[i - 1]?.type === 'case' ? 5 : 0)), MF = F.map((c, i) => ({ h: hF[i] - colle[i] + (G.enGrille(F, i) && !G.suiteGrille(F, i) ? hG[i] + 4 : 0), m: compte(fch[i]) }));
  const TF = tient(R.fiche, F.length, 'fiche') || repartir(MF, { H: H - 36 - 70, tete: (i) => (i ? hT[1] : hT[0]) + 14 + colle[i] + (G.suiteGrille(F, i) ? hG[i] + 4 : 0), jeu: 14 });
  // 3. le verdict : sur une page quand tout tient ; sinon sur deux, en plus grand, la ligne passant de l'une à l'autre
  const hBande = hB[0], mTete = compte(G.verTete(d)), mCas = cas.map(compte), mBande = compte(G.appel2(d)), mots1 = mTete + som(mCas) + mBande, besoin = 38 + hC[0] + 28 + som(hC.slice(1)) + hBande, un = !R.verdict && besoin <= H + 14 * nc + 30 && mots1 <= MOTS_MAX, serre = un && besoin > H; let kV = 0, r1 = 0, r2 = 0, mode = 'grand';
  if (!un) for (const [m, h, hm] of [['grand', hC2, 20], ['grand moyen', hC3, 14]]) { if (kV) break; mode = m; let mieux = Infinity; for (let k = 1; k < nc; k++) { const a = H - 48 - (42 + h[0] + hm + 20 + som(h.slice(1, k + 1))), b = H - (42 + som(h.slice(k + 1)) + 14 + hBande); if (a < 0 || b < 0 || mTete + som(mCas.slice(0, k)) > MOTS_MAX || som(mCas.slice(k)) + mBande > MOTS_MAX) continue; const c = a ** 2 + 1.5 * Math.max(0, b - 260) ** 2; if (R.verdict ? k === R.verdict : c < mieux) { mieux = c; kV = k; r1 = a; r2 = b; } } }
  if (!un && !kV) throw new Error('le verdict ne tient pas sur deux pages');
  // 4. pour comprendre : les blocs coulent, l'objet prend la place qui reste. Les sources restent ensemble si elles tiennent sur une page
  const PIED = 60, MOU = 9.5, HC = H - PIED, MC = com.map((x, i) => ({ ...x, h: hK[i] + (x.titre && x.annexe ? 6 : 0), hd: x.dans ? hD[i] + 8 : 0, mou: MOU * (x.carte ? 1 : x.poids || 0) })), annexe = MC.filter((x) => x.annexe), ensemble = som(annexe.map((x) => x.h)) <= HC; if (ensemble) annexe.slice(1).forEach((x) => { x.colle = 1; });
  const TC = tient(R.comprendre, com.length, 'comprendre') || repartir(MC, { H: HC, tete: (i) => (MC[i].titre ? 0 : 42), jeu: 0 });
  // 5. poser. Les numéros de page des sources sont connus à présent
  let n = 1; const P = [G.pCouv(d)]; n++; P.push(G.pRep(d, obRep, n++, vRep));
  TF.forEach(([a, b], k) => { const idx = Array.from({ length: b - a }, (_, i) => a + i); P.push(G.pFiche(d, k ? G.ficheSuite(d, k + 1, TF.length) : G.ficheTete(d), G.grouper(d, idx, { nat: hF, tete: hG, dispo: H - 36 - 70 - 14 - hT[k ? 1 : 0] }), n++)); });
  if (un) P.push(G.pVer(d, G.verTete(d), cas, 1, n++, serre ? 'serre' : '')); else { const j1 = Math.min(30, r1 / kV), debout = OB.verdict !== 0 && r2 >= 170, j2 = debout ? Math.min(12, (r2 - 170) / (nc - kV)) : Math.min(30, r2 / (nc - kV)); P.push(G.pVer(d, G.verTete(d), cas.slice(0, kV), 0, n++, mode, '', j1)); P.push(G.pVer(d, '', cas.slice(kV), 1, n++, mode, debout ? G.surBande(OB.verdict || prend(cas.slice(kV).map(nu).join(' '), d.titre), r2 - j2 * (nc - kV) + 6) : '', j2)); }
  const debut = n, iS = TC.findIndex(([a, b]) => com.slice(a, b).some((x) => x.annexe)), pageSrc = debut + iS, vides = [];
  TC.forEach(([a, b], k) => { const L = com.slice(a, b), nuP = !L[0].titre, reste = HC - som(MC.slice(a, b).map((x, i) => (i && x.hd) || x.h)) - (nuP ? 42 : 0); vides.push(Math.round(reste));
    const ht = L.map((x, i) => (x.carte ? G.carte(x.carte, pageSrc, R.alerte) : x.titre && i && x.dans ? x.dans : x.html)), t = L.map((x) => nu(x.html)).join(' '), tb = L.filter((x) => x.b).map((x) => x.b.titre).join(' ');
    const fin = b === com.length && L.some((x) => x.annexe), choisi = OB[k + 1], o = reste + PIED > 168 && choisi !== 0 ? choisi || (fin ? 'loupe' : prend(t, tb)) : null, poids = L.reduce((s, x) => s + (x.carte ? 1 : x.poids || 0), 0), jeu = !poids ? 0 : reste < 0 ? Math.max(-MOU, reste / poids) : Math.min(o ? 14 : 34, Math.max(0, reste - (o ? 150 : 8)) / poids);
    P.push(G.pCom(d, ht, n++, { nu: nuP, dec: o ? G.decor(o, reste + PIED - jeu * poids, k % 2) : '', jeu })); });
  P.push(G.pFin(d, scA >= 236 ? { sc: scA } : { sc: scB, dense: 1 }));
  return { html: gabaritHtml(d, P.join('\n'), d.titre), pages: P.length, plan: { reponse: vRep, fiche: TF, verdict: un ? 1 : [kV, nc - kV], comprendre: TC, vides, mots1, hauteurs: MC.map((x) => [Math.round(x.h), Math.round(x.hd), x.m, x.titre ? 'titre' : x.annexe ? 'source' : x.carte ? 'carte' : 'autre']), utile: Math.round(HC) } };
}
