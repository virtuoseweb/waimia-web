import { teinte } from '../../kit-v15/teintes.mjs'; import { riche, verbe } from '../../kit-v15/textes.mjs';
import { n, JOURS, coupeTitre, coupeChapeau, corps, soude, papierDe, plaque, poignee, fenetre, chaussette, feuille } from './landing16-meuble.mjs';
import { tasHeros, listing, fondTiroir, cartographie, lectrice, enveloppe, ton, svg } from './landing16-scenes.mjs';
import { elle, POSES } from './landing16-elle.mjs';
import { enTrois, troisTiroirs, extrait, passages } from './landing16-reponse.mjs'; import { choix } from './landing16-choix.mjs'; import { clients, derriere } from './landing16-preuve.mjs'; import { cout, etapes, cartes } from './landing16-prix.mjs'; import { pieces } from './landing16-pieces.mjs'; import { salle, finSemaine, reponses } from './landing16-fin.mjs';
import { cssLanding } from './landing16-css.mjs'; import { jsLanding } from './landing16-geste.mjs';
import { garde } from '../../kit-v15/compteurs.mjs';

const JOUR = /\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\b/i, brut = (h) => String(h).replace(/<[^>]+>/g, ''), attr = (t) => brut(riche(t)).replace(/&nbsp;/g, '\u00a0').replace(/"/g, '&quot;');
let P = {}; garde(() => P, (v) => { P = v; });
const signetsDe = (h) => [...(h || '').matchAll(/<a href="(#[^"]+)">([^<]+)<\/a>/g)].map((m) => ({ a: m[1], mot: m[2] }));
const paras = (t) => String(t || '').split('\n\n').filter(Boolean).map((p) => `<p>${riche(p).replace(/([.?!:]\s(?:La|Le|Les|Un|Une|Il|Elle)) /g, '$1&nbsp;')}</p>`).join('');
const bois = () => teinte(P.nom, 'nuit');

const QUI = /<p class="qui">\s*(<img[^>]*>)?\s*(?:<span class="qt">)?([\s\S]*?)(?:<\/span>)?\s*<\/p>\s*$/;
export const ouvre = (m) => {
  const jours = JOUR.test(m.source.lede || ''), sig = signetsDe(m.signets), quatre = sig.slice(-4);
  P = { jours, nom: m.nom, avatar: m.avatar, photo: m.photo, sig, mots: jours ? JOURS : ['', '', '', ...quatre.map((s) => s.mot)], liens: jours ? [] : ['', '', '', ...quatre.map((s) => s.a)], geste: 0 };
  const [ta, tb] = coupeTitre(m.h1), [ch, rep] = coupeChapeau(m.source.lede), T = enTrois(rep), dans = (t, l, a, b, c, d) => { const s = corps(t, l, 2, a, b); return s > b ? s : corps(t, l, 3, c, d); };
  const A = dans(ta, 730, 86, 56, 62, 44), B = dans(tb, 650, 56, 41, 46, 30), Am = dans(ta, 350, 40, 33, 36, 26), Bm = dans(tb, 350, 30, 25, 27, 22);
  const faits = (m.faits || []).map((f) => (Array.isArray(f) ? f : ['', f])).filter((f) => f[1]), fait = (f) => (f ? `<p class="lt-fait">${f[0] ? `<span>${f[0]}</span>` : ''}<b>${f[1]}</b></p>` : '');
  const q = QUI.exec(m.qui || ''), portrait = m.photo || m.avatar, surPapier = !jours && quatre.length && rep ? faits : []; // un tiroir qui porte le nom d'une section n'annonce qu'elle : les faits s'impriment sur la feuille
  const reponse = T ? troisTiroirs(T, { b: Math.min(...T.trois.map((x) => corps(x, 590, 1, 62, 30))), m: Math.min(...T.trois.map((x) => corps(x, 186, 2, 36, 24))) })
    : `<div class="lt-suite">${[3, 4, 5, 6].map((i, k) => `<div class="lt-f">${P.liens[i] ? plaque(P.mots[i], '', 'a', P.liens[i]) : poignee()}${surPapier.length ? '' : fait(faits[k])}${i === 6 ? chaussette() : ''}</div>`).join('')}</div>${rep ? `<div class="lt-rep"><span class="lt-rep-pli" aria-hidden="true"></span><div class="lt-rep-f">${paras(rep)}${surPapier.length ? `<ul class="lt-rep-l">${surPapier.map((f) => `<li>${f[0] ? `${f[0]} : ` : ''}${f[1]}</li>`).join('')}</ul>` : ''}</div></div>` : ''}`;
  return { signets: false, heros: `${m.entete}<section class="lt-h lt-bo seuil sombre${T ? ' lt-tri' : ''}" id="heros" style="${bois()};--a:${n(A)};--av:${n(A / 14.4)}vw;--ah:${n(A / 8.7)}svh;--bv:${n(B / 14.4)}vw;--bh:${n(B / 8.7)}svh;--am:${n(Am / 3.9)}vw;--bm:${n(Bm / 3.9)}vw">
<div class="lt-piece" aria-hidden="true">${fenetre()}</div><!--lieu-->
<div class="lt-m"><span class="lt-fil texte-haut" aria-hidden="true"></span>
<div class="lt-f lt-f1">${poignee()}</div><div class="lt-trou" aria-hidden="true"><!--tas--></div><div class="lt-f lt-l">${jours ? plaque(P.mots[1], 'lt-usee') : poignee('lt-usee')}</div>
<h1 class="lt-t1" id="contenu" tabindex="-1"><span class="lt-ta">${ta}</span> <span class="lt-tb">${tb}</span></h1>
<div class="lt-f lt-f3"></div>
<div class="lt-acte"><p class="lt-chapeau">${riche(ch)}</p><div class="ctas">${m.ctas}</div>
<div class="lt-qui"><figure class="lt-cadre"><span class="lt-cadre-p"><img src="${portrait}" alt="Simon Beros" width="118" height="118"></span><!--signe--></figure><p class="lt-qui-t">${q ? q[2].replace(/^<span>([\s\S]*)<\/span>$/, '$1') : ''}</p></div></div>
${reponse}
<div class="lt-bande"><!--carte--></div>
</div><div class="lt-socle" aria-hidden="true"></div></section>` };
};
ouvre.h = () => [900, 600];

const motDe = (id) => (P.sig.find((s) => s.a === `#${id}`) || {}).mot || P.etiquettes?.[id] || '';
const jourDe = (id) => (motDe(id) ? plaque(motDe(id)) : poignee());
const tete = (id, titre, intro = '', c = '') => `<div class="lt-tete${c ? ` ${c}` : ''}"><div class="lt-tete-e">${jourDe(id)}</div><h2 class="titre" id="t-${id}">${soude(titre)}</h2>${intro ? `<div class="lt-intro">${intro}</div>` : ''}</div>`;
const sec = (id, c, fond, corpsHtml, style = '') => `<section class="s s-${fond}${fond === 'nuit' ? ' sombre' : ''} lt-s ${c}" id="${id}" aria-labelledby="t-${id}"${style ? ` style="${style}"` : ''}>${corpsHtml}</section>`;

const feuilles = (s) => { const premier = !P.geste++, id = s.id; return sec(id, `lt-fe${premier ? ' lt-fe1' : ''}`, 'pale', choix(s, { id, premier, rang: P.geste, attr, bois: bois(), mot: motDe(id) })); };

const crans = (s) => { const id = s.id, L = s.liste.map((c) => ({ t: c.t, objet: c.objet, l: c.lignes || [['', c.d]] }));
  return sec(id, 'lt-cr lt-bo', 'nuit', `${tete(id, riche(s.h2 || s.titre), s.intro ? paras(s.intro) : '')}${s.invitation ? `<p class="lt-inv">${riche(s.invitation)}</p>` : ''}${pieces(L)}<!--suite:${id}-->`, bois()); };

const prix = (s) => { const id = s.id, titre = s.h2 || s.titre || '', tab = s.bloc === 'tableau';
  return sec(id, `lt-px${tab ? '' : ' lt-pc'}`, 'pale', `${tete(id, riche(titre), s.intro ? paras(s.intro) : '')}${tab ? `<!--cout-->${etapes(s, titre, bois(), '<!--facade-->')}` : cartes(s, bois())}${s.note ? `<p class="lt-note">${riche(s.note)}</p>` : ''}<!--suite:${id}-->`); };

const preuve = (s) => { const id = s.id; return sec(id, 'lt-pv', 'papier', `${tete(id, riche(s.h2 || s.titre), s.intro ? paras(s.intro) : '')}${clients(s.liste, bois())}<!--suite:${id}-->`); };

const questions = (s) => { const id = s.id; return sec(id, 'lt-qu', 'pale', `<div class="lt-qu-t">${tete(id, riche(s.titre || s.h2), s.intro ? paras(s.intro) : '')}</div><div class="lt-ql lt-bo sombre" style="${bois()}">${s.liste.map((q, i) => { const ex = /«\s*(.+?)\s*»/.exec(q.r || ''), c = ex ? ex[1].split(/,\s+/) : []; return `<details${i ? '' : ' open'}><summary><span>${verbe(riche(q.q))}</span><span class="lt-qp" aria-hidden="true"></span></summary><div class="lt-qr"><div>${paras(q.r)}</div>${c.length > 3 ? cartographie(c.map((x) => riche(x))) : ''}</div></details>`; }).join('')}<div class="lt-pieds" aria-hidden="true"></div></div>${lectrice()}`); };

const RENDUS = { fichier: feuilles, cocher: feuilles, coute: feuilles, plateau: crans, etapes: crans, montrer: preuve, questions, tableau: prix, prix }, ici = (fond, h) => ({ fond, rend: (s) => `<!--lt:${s.id}-->`, h, visuel: 1 }), vide = { fond: ['papier', 'pale', 'nuit'], rend: () => '', h: [0, 0] };
export const propres = {
  'bloc:fichier': ici('pale', [1300, 900]), 'bloc:cocher': ici('pale', [1300, 900]), 'bloc:coute': ici('pale', [1300, 900]),
  'mardi-2': ici('papier', [900, 900]), 'mardi-3': vide, 'mardi-4': vide,
  'bloc:plateau': ici('nuit', [2200, 2200]), 'bloc:etapes': ici('nuit', [2200, 2200]), 'pieces-2': vide,
  prix: ici('pale', [1400, 1000]), 'prix-2': vide, 'prix-3': vide,
  'bloc:montrer': ici('papier', [1500, 1000]), 'preuve-2': vide, 'bloc:questions': ici('pale', [900, 900]),
};

const fin = (C, etats, R) => { const f = C.formulaire, id = 'formulaire', F = 'f-formulaire', choisies = P.taches.map((t, i) => `<p class="lt-fo-n lt-fo-n${i}">${riche(t)}</p>`).join('');
  const qui = (h) => `<div class="lt-fo-qui"><img src="${P.avatar}" alt="" width="56" height="56"><p>${h}</p></div>`;
  const fo = f ? `<form class="lt-fo" id="${F}" method="post"><div class="lt-fo-ta"><p class="lt-fo-l">${riche(f.tache.titre)}</p>${choisies}<p class="lt-fo-0">${riche(f.tache.aucune).split(/(?<=[.!?])\s+/).map((x) => `<span>${x}</span>`).join(' ')}</p><p class="lt-fo-1">${riche(f.tache.choisie)}</p></div>
<div class="lt-fo-c">${f.champs.map(([nom, lib, type, ac, req, ex]) => `<p class="lt-ch-p${req ? ' lt-ch-r' : ''}"><label for="${F}-${nom}">${riche(lib)}</label><input id="${F}-${nom}" name="${nom}" type="${type}" autocomplete="${ac}"${ex ? ` placeholder="${ex}"` : ''}${req ? ` required aria-describedby="${F}-err"` : ''}>${req && etats ? `<span class="lt-err" id="${F}-err" role="alert"><span hidden>${riche(etats.invalide)}</span></span>` : ''}</p>`).join('')}
<button class="btn" type="submit"${etats ? ` data-encours="${attr(etats.encours)}"` : ''}>${riche(f.bouton)}</button>
${etats ? `<p class="lt-echec" role="alert"><span hidden>${riche(etats.echec)}</span></p>` : ''}</div>${qui(riche(f.mention))}<p class="lt-fo-d">${riche(f.donnees)}</p></form>${etats ? `${enveloppe()}<p class="lt-envoyee" role="status"><span hidden>${riche(etats.envoyee)}</span></p>` : ''}`
    : `<div class="lt-fo lt-fo-s">${choisies ? `<div class="lt-fo-ta">${choisies}</div>` : ''}<div class="lt-fo-c"><div class="ctas">${(C.boutons || []).map(([t, a], i) => `<a class="${i ? 'lien' : 'btn'}" href="${a}">${riche(t)}</a>`).join('')}</div></div>${C.mot ? qui(riche(C.mot)) : ''}</div>`;
  return `<section class="lt-fin lt-bo sombre" id="${id}" aria-labelledby="t-${id}" style="${bois()}"><div class="lt-sa" aria-hidden="true">${salle(P.mots)}</div><div class="lt-fin-d"><h2 class="titre" id="t-${id}">${soude(riche(C.titre || C.h2))}</h2><div class="lt-fin-x">${paras(C.texte)}</div><div class="lt-fin-f">${fo}</div></div>${reponses(R)}<div class="lt-sb" aria-hidden="true">${finSemaine(P.mots)}</div></section>`; };

export const finir = (S, { M, mod }) => {
  const par = Object.fromEntries(mod.sections.map((s) => [s.id, s])), L = mod.sections.find((s) => /^(fichier|cocher|coute)$/.test(s.bloc))?.liste || [];
  P.taches = L.map((c) => c.t); P.papiers = P.taches.slice(0, 5).map(papierDe);
  const H = M.sections[0], G = M.sections.find((s) => s.choix?.[0]?.cachet), g = G && mod.sections.find((s) => s.id === G.id);
  P.etiquettes = Object.fromEntries(M.sections.filter((s) => s.etiquette).map((s) => [s.id, s.etiquette]));
  if (g) { g.liste.forEach((c, i) => { const x = G.choix[i]; c.cachet = x.cachet; c.lignes = [...c.lignes, [G.libelles[3], x.preuve]]; }); g.boutons = G.boutons; g.mention = G.mention; }
  S.heros = S.heros.replace('<!--lieu-->', H.lieu ? `<p class="lt-lieu">${riche(H.lieu)}</p>` : '').replace('<!--tas-->', tasHeros(P.papiers, P.taches.length)).replace('<!--signe-->', H.signe ? `<figcaption>${riche(H.signe)}</figcaption>` : '').replace('<!--carte-->', H.carte ? extrait(H.carte) + listing(4) : listing(5)).replace('<!--exemple-->', H.exemple ? passages(H.exemple) : '').replace('<!--plis-->', listing(2));
  for (const s of mod.sections) if (s.bloc === 'montrer') { const cle = (t) => String(t).normalize('NFD').toLowerCase().replace(/[^a-z0-9]/g, ''), pool = s.liste.map(({ img, alt }) => ({ img, alt })), va = s.liste.map((c) => pool.find((x) => cle(x.img).includes(cle(c.t)))); if (va.every(Boolean)) s.liste.forEach((c, i) => Object.assign(c, va[i])); }
  for (const s of mod.sections) if (S[s.id] === `<!--lt:${s.id}-->` && RENDUS[s.bloc]) S[s.id] = RENDUS[s.bloc](s);
  const suite = (id, h) => { if (S[id]) S[id] = S[id].replace(`<!--suite:${id}-->`, h); };
  const T = par['mardi-3'], ouPrix = mod.sections.find((s) => s.bloc === 'tableau' && RENDUS[s.bloc] && S[s.id]?.includes('<!--cout-->'));
  if (ouPrix) { const c = T ? cout('mardi-2', par['mardi-2'].corps[0].h3, T, par['mardi-4']?.corps[0].p) : { haut: '', facade: '' }; S[ouPrix.id] = S[ouPrix.id].replace('<!--cout-->', () => c.haut).replace('<!--facade-->', () => c.facade).replace(c.haut ? /$^/ : ' px-haut', ''); }
  if (par['pieces-2']) suite('pieces', `<p class="lt-suite-p">${riche(par['pieces-2'].corps[0].p)}</p>`);
  if (par['prix-2']) suite('prix', `<div class="lt-ord"><div class="lt-ord-a"><p>${riche(par['prix-2'].corps[0].p)}</p></div><div class="lt-ord-b"><p>${riche(par['prix-3'].titre)}</p>${par['prix-3'].boutons.map(([t, a]) => `<a class="btn" href="${a}">${riche(t)}</a>`).join('')}</div></div>`);
  if (par['preuve-2']) { const attend = (g?.liste || []).map((c, i) => ({ i, c: c.cachet || '' })).filter((x) => /mod[èe]le/i.test(x.c)); suite('preuve', derriere({ h3: par['preuve-2'].titre, p: par['preuve-2'].texte, ...(({ label, bouton, mention } = {}) => ({ label, bouton, mention }))(M.sections.find((s) => s.id === 'preuve')?.simon), photo: P.photo, bois: bois() }, attend.map((x) => P.papiers[x.i]), attend.map((x) => ton(x.i)))); }
  for (const id of ['mardi-2', 'mardi-3', 'mardi-4', 'pieces-2', 'prix-2', 'prix-3', 'preuve-2']) if (par[id] && id in S) S[id] = '';
  // une rubrique de deux mots ne vaut pas une colonne : elle passe sous le titre, qui retrouve la largeur
  for (const s of mod.sections) if (s.intro?.length <= 24 && S[s.id]) S[s.id] = S[s.id].replace(/^(<section\b[^>]*\bclass="s s-\w+)\s*"/, '$1 t-dessus"');
  const C = mod.sections.findLast((s) => s.bloc === 'cloture'); S.audit = fin(C, M.sections.at(-1).etats, M.sections.at(-1).reponses);
  const ordre = M.sections.map((s) => s.id); for (const k of Object.keys(S)) S[k] = S[k].replace(/<!--jour:([\w-]+)-->/g, (_, id) => plaque(P.mots[ordre.indexOf(id)] || '')).replace(/<!--suite:[\w-]+-->/g, '');
};
export const css = cssLanding;
export const script = [jsLanding];
