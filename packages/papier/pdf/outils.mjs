// outils.mjs : ce que les documents partagent. Typographie française, mesure du texte sans navigateur, coupe des titres, adresses des liens.
import path from 'node:path'; import fs from 'node:fs'; import fontkit from '@pdf-lib/fontkit'; import { SITE_URL, AUDIT } from './faits.mjs';
export const ICI = import.meta.dirname;
export const n = (x) => +x.toFixed(2);
// A5 : 148 × 210 mm. En px d'écran 559,37 × 793,70 ; en points 419,53 × 595,28.
export const A5 = { l: 148 / 25.4 * 96, h: 210 / 25.4 * 96, pt: 0.75 };
export const mots = (t) => String(t || '').replace(/[\u00a0\u202f]/g, ' ').split(/\s+/).filter((x) => /[\p{L}\p{N}]/u.test(x)).length;
const ech = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// typographie française : apostrophe courbe, espaces insécables avant : ; ? ! », après «, entre un nombre et son unité, dans « 15 à 45 minutes », et jamais un « à » seul en bout de ligne
export const texte = (t) => String(t ?? '').replace(/'/g, '’').replace(/\s*([;?!:»])(?=\s|$|[).,])/g, (m, c, i, s) => (i && /[\d]$/.test(s.slice(0, i)) && c === ':' && /^\d/.test(s.slice(i + 1)) ? m : `\u00a0${c}`)).replace(/«\s*/g, '«\u00a0').replace(/(\d[ \u00a0]h) (?=\d\d\b)/g, '$1\u00a0').replace(/(\d) (?=(€|%|h\b|min\b|minutes?\b|jours?\b|mois\b|ans?\b|heures?\b|semaines?\b|ko\b|mo\b|go\b|personnes\b|salariés\b|sièges?\b|Standard\b|Premium\b|HT\b|octobre|novembre|décembre|janvier|février|mars|avril|mai|juin|juillet|août|septembre)|\d{3}\b)/gi, '$1\u00a0').replace(/(octobre|novembre|décembre|janvier|février|mars|avril|mai|juin|juillet|août|septembre) (?=20\d\d)/gi, '$1\u00a0').replace(/(\d(?:er)?) (?=(?:janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)\b)/gi, '$1\u00a0').replace(/(\d) à (?=\d)/g, '$1\u00a0à\u00a0').replace(/(?<=^|[\s(«])([àÀ]) (?=\S)/g, '$1\u00a0').replace(/(?<=^|\s)([àÀaAyôÔ]|[Ll]e|[Ll]a|[Uu]n|[Ee]t|[Oo]u|[Dd]e|[Dd]u|[Ee]n) (?=\S+[.?!»]?$)/g, '$1\u00a0');
// un mot composé court ne se coupe pas à son trait d'union : « est-il », « passe-t-il », « e-mail », le nom d'un robot
const COMPO = /[\p{L}\p{N}’]+(?:-[\p{L}\p{N}’]+)+/gu, lier = (h) => h.replace(COMPO, (m) => (m.length <= 12 || /-(t-)?(vous|nous|ils?|elles?|on|ce|le|la|les|moi|y|en|là|ci)$/i.test(m) || /-(SearchBot|User)$/.test(m) ? `<span class="nb">${m}</span>` : m));
export const point = (t) => { const s = maj(String(t).trim()); return /[.?!»]$/.test(s) ? s : `${s}.`; };
export const adresse = (t) => ech(String(t));
export const typo = (t) => lier(ech(texte(t))), attr = (t) => ech(texte(t)).replace(/"/g, '&quot;');
// « Arrivée : la suite » : le mot qui annonce passe en gras, on parcourt la liste des yeux
export const annonce = (t) => { const m = texte(t).match(/^([^:.?!«]{2,40})\u00a0: (.+)$/s); return m ? `<b>${typo(m[1])}&nbsp;:</b> ${typo(m[2])}` : typo(t); };
// la plus grande taille (en points) qui tient dans le nombre de lignes voulu
export const tailleDe = (t, tailles, lignes, max = A5.l - 80, ls = -.034) => tailles.find((x) => coupe(t, x * 4 / 3, max, 800, ls).length <= lignes) || tailles[tailles.length - 1];
export const maj = (t) => { const s = String(t || ''); const i = s.search(/\p{L}/u); return i < 0 ? s : s.slice(0, i) + s[i].toUpperCase() + s.slice(i + 1); };
// largeur d'un texte, en px, dans une des trois graisses
const F = {}; export const police = (g = 400) => { if (!F[g]) F[g] = (fontkit.default || fontkit).create(fs.readFileSync(path.join(ICI, 'polices', `SchibstedGrotesk-${g}.ttf`))); return F[g]; };
export const large = (t, px, g = 400, ls = 0) => { const f = police(g); return f.layout(t).advanceWidth / f.unitsPerEm * px + ls * px * [...t].length; };
export const coupe = (t, px, max, g = 800, ls = 0) => { const L = []; let l = ''; for (const m of texte(t).split(/ /)) { const e = l ? `${l} ${m}` : m; if (l && large(e, px, g, ls) > max) { L.push(l); l = m; } else l = e; } if (l) L.push(l); return L; };
// le titre d'affiche : la coupe qui se lit d'un coup. Jamais un petit mot en bout de ligne, une ligne qui finit au deux-points si possible, puis le plus grand corps qui tient
const FAIBLE = /^(le|la|les|un|une|des|de|du|et|ou|où|à|au|aux|en|par|pour|qui|que|quoi|votre|vos|mon|ma|mes|notre|nos|est|quels?|quelles?|sur|avec|peut|vous|nous|d’un|d’une|est-il|l’ia)$/i;
export const affiche = (t, max, { haut = 50, bas = 38, ls = -.036 } = {}) => { const M = texte(t).split(' '), N = M.length; let mieux = null;
  for (let pt = haut; pt >= bas; pt--) { const px = pt * 4 / 3, w = (a, b) => large(M.slice(a, b).join(' '), px, 800, ls); const voir = (i, L) => { if (i === N) { const W = L.map(([a, b]) => w(a, b)), gros = Math.max(...W); let c = (haut - pt) * .055 + (L.length > 3 ? .2 : 0) + Math.max(0, L.length * px * .95 - 195) * .013 + (W.length > 2 && W.slice(1, -1).some((x, k) => x < W[k] * .72 && x < W[k + 2] * .72) ? .4 : 0) + W.reduce((s, x) => s + ((gros - x) / max) ** 2, 0) * .55 + (W[W.length - 1] < gros * .3 ? .5 : 0); L.forEach(([a, b], k) => { if (k < L.length - 1 && FAIBLE.test(M[b - 1].split('\u00a0').at(-1))) c += .9; for (let j = a; j < b - 1; j++) if (/:$/.test(M[j])) c += .8; }); if (!mieux || c < mieux.c) mieux = { c, pt, lignes: L.map(([a, b]) => M.slice(a, b).join(' ')), larg: W }; return; } if (L.length === 4) return; for (let j = i + 1; j <= N; j++) { if (w(i, j) > max) break; voir(j, [...L, [i, j]]); } }; voir(0, []); } return mieux; };
// un titre « sujet : question » se coupe au deux-points quand chaque moitié tient sur une ligne
// et un petit mot y passe à la ligne avec le mot qu'il annonce, tant que cela ne coûte pas une ligne de plus
export const PETIT = /(^|[\s\u00a0])(le|la|les|un|une|des|de|du|et|ou|où|au|aux|en|par|pour|qui|que|ce|se|ne|si)$/i, colle = (x) => x.split(' ').reduce((L, m) => { const d = L.at(-1); if (d && PETIT.test(d) && d.length + m.length < 19) L[L.length - 1] = `${d}\u00a0${m}`; else L.push(m); return L; }, []).join(' ');
export const titre = (t, px, max = A5.l - 80, ls = -.032) => { const x0 = texte(t), x1 = colle(x0), x = coupe(x1, px, max, 800, ls).length <= coupe(x0, px, max, 800, ls).length ? x1 : x0, i = x.indexOf('\u00a0: '); if (i < 0 || large(x, px, 800, ls) <= max) return lier(ech(x)); const a = x.slice(0, i + 2), b = x.slice(i + 3); return large(a, px, 800, ls) <= max && large(b, px, 800, ls) <= max ? `${lier(ech(a))}<br class="t">${lier(ech(b))}` : lier(ech(x)); };
// adresses : toujours complètes, toujours les quatre UTM. ou : couverture, fiche, fin, suite, sources
const utm = (slug, ou) => `utm_source=pdf&utm_medium=ressource&utm_campaign=${slug}&utm_content=${ou}`;
export const versAudit = (slug, ou) => ech(`${SITE_URL}${AUDIT}&${utm(slug, ou)}#rdv`);
export const vers = (slug, page, ou = 'suite') => { const [p, a] = page.split('#'); return ech(`${SITE_URL}${p}?${utm(slug, ou)}${a ? `#${a}` : ''}`); };
