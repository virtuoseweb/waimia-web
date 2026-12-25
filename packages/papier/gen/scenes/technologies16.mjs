import { textes } from '../../kit-v15/textes.mjs'; import { teinte } from '../../kit-v15/teintes.mjs'; import { cssChat } from '../../kit-v15/scenes/chat.mjs';
import * as C from './technologies16-cabine.mjs'; import { symboles } from './technologies16-gens.mjs'; import { css as leCss } from './technologies16-css.mjs'; import { palier, mur, question, cssPalier } from './technologies16-palier.mjs';
import { rez, sol, placeDuBureau, cssRez } from './technologies16-rez.mjs'; import { trajet, cssTrajet } from './technologies16-trajet.mjs'; import { etages, cssEtages, voyage, scriptEtages } from './technologies16-etages.mjs'; import { cssOutils } from './technologies16-outils.mjs'; import { preuves, questions, finir as laFin, cssFin } from './technologies16-fin.mjs';
const T = await textes('technologies'), { nu, larg } = C;
export const css = leCss + cssChat + cssOutils + cssPalier + cssRez + cssTrajet + cssEtages + cssFin;

const coupe = (l) => { let m = [1e9, 1]; for (let i = 1; i < l.length; i++) { const a = larg(l.slice(0, i).join(' ')), b = larg(l.slice(i).join(' ')); m = [m, [Math.max(a * 1.12, b), i]].sort((x, y) => x[0] - y[0])[0]; } return m[1]; };
const beau = (t) => t.replace(/\u00a0/g, '&nbsp;');
function titre(h1) {
  const W = nu(h1).split(/[ \u00a0](?![:;?!])/), k = W.findIndex((m) => m.includes(':')) + 1 || W.length, phrases = [W.slice(0, k), W.slice(k)].filter((l) => l.length);
  const G = [], D = [], M = phrases.map((l) => { const c = l.findIndex((m) => /,$/.test(m)) + 1 || coupe(l), a = l.slice(0, c), b = l.slice(c); G.push(a.join(' ')); return [a, b]; }), seuil = 1.25 * Math.min(...M.map(([, b]) => larg(b.join(' '))));
  const H = M.map(([a, b]) => { const j = b.length > 1 && larg(b.join(' ')) > seuil ? coupe(b) : b.length, L = [b.slice(0, j), b.slice(j)].filter((x) => x.length); D.push(...L.map((x) => x.join(' '))); return `<span class="ph"><span class="a">${beau(a.join(' '))}</span> <span class="b">${L.map((x) => `<span class="l">${beau(x.join(' '))}</span>`).join(' ')}</span></span>`; });
  return { h: H.join(' '), v: `--lg:${Math.max(...G.map(larg)).toFixed(3)};--ld:${Math.max(...D.map(larg)).toFixed(3)};--nl:${D.length}` };
}

const ETAGES = T.heros.etages.map((t, i) => { const [a, ...b] = t.split(/(?<=:)\s/); return { i, t, rang: a, nom: b.join(' '), ancre: i ? `#etage-${i}` : '#rez' }; });
const plaque = () => `<nav class="tq-pq" aria-label="Les étages"><ol>${[...ETAGES].reverse().map((e) => `<li><a href="${e.ancre}" class="tq-v${e.i}">${C.bouton(e.i)}<span><span class="tq-vh">${e.rang} </span>${e.nom}</span></a></li>`).join('')}</ol>${C.siege()}</nav>`;

const QUI = ['metier', 'info', 'equipe', 'personne'], qui = T.repreneur.choix.map((c, i) => ({ ...c, i, k: QUI[i] }));
const ctas = (l) => l.map(([t, h], i) => `<a class="btn${i ? ' btn-2' : ''}" href="${h}">${t}</a>`).join('');
const RANG = T.etages.table.etages.flatMap((q, i) => Array(q).fill(i + 1)), LIGNES = T.etages.table.lignes.map(([a], i) => ({ k: RANG[i], nom: nu(a).split(',')[0].trim() }));
export const nomme = (nom, t) => new RegExp(`(?<![\\p{L}\\d])${nom.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\d])`, 'iu').test(nu(t));
const vers = (q) => { const l = [...new Set(LIGNES.filter((x) => nomme(x.nom, `${q.outil} ${q.prenons}`)).map((x) => x.k))]; return l.length ? l : [0]; };

export const ouvre = (m) => { const t = titre(T.heros.h1), tete = m.entete.replace('sur-hero"', 'sur-hero sur-clair"'); if (tete === m.entete) throw new Error('en-tête : sur-hero introuvable');
  return { signets: false, affiche: false, heros: `${tete}<div class="tq-ouv" style="${t.v};--lq0:${question(T.repreneur.h2).v.toFixed(3)}">${symboles()}<div class="tq-o1"><section class="heros claire tq-h" id="heros" style="${teinte('apps', 'jour')}">
<div class="tq-cb"><div class="tq-fd" aria-hidden="true">${C.attente()}</div><div class="heros-texte texte-haut" id="contenu" tabindex="-1">${m.fil}<h1 class="titre">${t.h}</h1><div class="tq-fb" aria-hidden="true">${C.attente(1)}</div><div class="tq-t"><p class="lede">${T.heros.reponse}</p><div class="ctas">${m.ctas}</div><p class="tq-me">${T.heros.mention}</p></div></div>
<div class="tq-de" aria-hidden="true"><div class="tq-p tq-pg">${C.vantail(1)}</div><div class="tq-p tq-pd">${C.vantail(0)}</div><div class="tq-v">${C.croisillons()}</div><div class="tq-lin"></div>${C.cadran()}${C.grille()}</div>${plaque()}</div></section></div>` }; };

export const place = () => '';
const rien = { fond: 'champ', h: [0, 0], rend: () => '' };
export const propres = {
  repreneur: { fond: 'pale', h: [1900, 1700], visuel: 1, rend: () => palier({ R: T.repreneur, qui, ETAGES, vers, suite: T.heros.suite }) }, 'repreneur-2': rien,
  rez: { fond: 'papier', h: [1000, 761], visuel: 1, rend: () => rez({ Z: T.rez }) }, 'rez-2': rien, 'rez-3': rien,
  etages: { fond: 'champ', h: [4400, 5200], visuel: 1, rend: () => placeDuBureau() + trajet({ J: T.etages.trajet, ETAGES }) + etages({ E: T.etages, ETAGES, RANG, qui, ctas: ctas(T.etages.boutons) }) + sol({ ETAGES, qui, vers }) }, 'etages-2': rien,
  preuves: { fond: 'papier', h: [1170, 1468], visuel: 1, rend: () => preuves({ P: T.preuves }) }, 'preuves-2': rien,
  questions: { fond: 'pale', h: [900, 699], visuel: 1, rend: () => questions({ Q: T.questions }) },
};
export const finir = (S) => { delete S['etages-2']; laFin(S, { qui, pancarte: T.cloture.pancarte }); S.repreneur = `<div class="tq-o2">${S.repreneur}</div></div>${mur({ R: T.repreneur, qui })}${voyage(ETAGES)}`; if (!S.etages.includes('<!--sol-->')) throw new Error('étages : sol introuvable'); S.etages = `<div class="tq-cage"><div class="tq-cg">${S.etages.replace('<!--sol-->', '</div>')}</div>`; };
export const script = [scriptEtages];
