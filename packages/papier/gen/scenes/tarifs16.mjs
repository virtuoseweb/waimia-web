import { textes, nu, adresse } from '../../kit-v15/textes.mjs'; import { teinte } from '../../kit-v15/teintes.mjs';
import * as O from './tarifs16-objets.mjs'; import { caisse, reserve, bobine } from './tarifs16-comptoir.mjs'; import { script as leScript } from './tarifs16-mouvement.mjs'; import { etage, etageTel } from './tarifs16-metre.mjs'; import * as X from './tarifs16-scenes.mjs'; import { css as leCss } from './tarifs16-css.mjs';
const T = await textes('tarifs'), PHOTO = '/_blob/bc7dd80439284e33239c66b0a9e32f48';
const esc = (u) => adresse(u).replace(/&(?!amp;)/g, '&amp;'), a = ([t, u], c = '') => `<a${c ? ` class="${c}"` : ''} href="${esc(u)}">${t}</a>`, btn = ([t, u], i = 0) => a([t, u], `btn${i ? ' btn-2' : ''}`);
const cle = (t) => nu(t).replace(/[\s\u00a0]+/g, ' ').trim();
const montant = (h) => h.replace(/([−-]?\d+(?:&nbsp;\d{3})*(?:&nbsp;| )€)/, '<span class="tv-ch">$1</span>');
const PARIS = (h) => +cle(h).replace(/^\D*/, '').replace(/ (?=\d{3})/g, '').replace(/\D.*$/, '');
const perfo = '<span class="tv-pf" aria-hidden="true"></span>', dents = (ou) => `<span class="tv-de tv-de-${ou}" aria-hidden="true"></span>`;
const rouleau = (h, c = '', x = '') => `<div class="tv-r${c ? ` ${c}` : ''}"${x}>${h}</div>`;
const lie = (t) => t.replace(/\b(notre) (travail)/, '$1&nbsp;$2').replace(/(agence) (IA)\b/, '$1&nbsp;$2').replace(/\b(trois) (forfaits)/, '$1&nbsp;$2').replace(/\b([Vv]otre) (projet)/, '$1&nbsp;$2').replace(/(\d) ou (?=\d)/, '$1&nbsp;ou&nbsp;');
const compte = (t) => t.replace(/<[^>]*>|(\d) à (?=\d)|(\d) (?=[a-zà-ÿ])/g, (m, de, d) => (de ? `${de}&nbsp;à&nbsp;` : d ? `${d}&nbsp;` : m));
const h2 = (id, t, c = '') => `<h2 class="titre${c ? ` ${c}` : ''}" id="t-${id}">${lie(t)}</h2>`;
const section = (id, c, h, x = '') => `<section class="tv ${c}" id="${id}" aria-labelledby="t-${id}"${x}>${h}</section>`;
const acte = (b, m, c = '') => `<div class="tv-act tv-act2${c ? ` ${c}` : ''}"><div class="ctas">${b.map(btn).join('')}</div><p class="tv-pt2">${m}</p></div>`;
const fleche = '<svg class="tv-fl2" viewBox="0 0 28 28" aria-hidden="true" focusable="false"><path d="M5 3H17L23 9V25H5Z"/><path d="M10 19L18 11M11 11H18V18"/></svg>';

const DEHORS = T.compris.dehors, MENSUEL = DEHORS.l.find((x) => /par mois/.test(x) && /HT/.test(x)) || DEHORS.l.at(-1), [LQUOI, LCOMBIEN] = (() => { const m = /^(.*?),\s*(d[èe]s .*?)\.?$/.exec(MENSUEL); return m ? [m[1], m[2].split(/(?:&nbsp;|\s);/)[0]] : [MENSUEL, '']; })();
const LCOURT = LQUOI.replace(/^L.{1,8}hébergement et la maintenance/, 'La maintenance'); if (LCOURT === LQUOI) throw new Error('la ligne « en plus du devis » a changé : revoir le premier écran');
const PREMIER = Math.max(0, T.heros.prix.findIndex(([, x]) => /^D[èe]s\b/.test(x)));
const C = T.composer;
const touche = (c, i) => `<div class="tv-k" style="--i:${i}"><input type="radio" name="tv-projet" id="tv-p-${c.id}"${i ? '' : ' checked'}><label for="tv-p-${c.id}"><span class="tv-kn">${c.t}</span> <span class="tv-kx">${c.prix.replace(/(?:&nbsp;| )HT/, '<span class="tv-kq">$&</span>').replace(/(,.*)$/, '<span class="tv-kq">$1</span>')}</span></label></div>`;
const affiche = `<span class="tv-aff" aria-hidden="true">${C.choix.map((c) => `<span data-b="${c.id}">${c.prix}</span>`).join('')}</span>`;
const clavier = `<div class="tv-ecran">${h2('composer', C.invitation)}${affiche}</div><div class="tv-clav"><div class="tv-ks" role="radiogroup" aria-labelledby="t-composer">${C.choix.map(touche).join('')}</div><a class="tv-esp" href="${C.autre[1]}"><span>${C.autre[0]}</span></a></div>`;
const colle = (t) => t.replace(/:(?:\s|&nbsp;)(?=\d)/g, ':&nbsp;').replace(/\sà\s(?=\d)/g, '&nbsp;à&nbsp;').replace(/\b([Dd]ès)\s(?=\d)/g, '$1&nbsp;').replace(/(Site) (complet)/, '$1&nbsp;$2').replace(/ (et|par|un|une|le|la) (?=[^\s<]{3,})/g, ' $1&nbsp;');
const reponse = (c) => `<div class="tv-rx" data-b="${c.id}"><h3 class="tv-rb"><span class="tv-rn">${c.t}</span> <span class="tv-rm">${montant(c.prix)}</span></h3><p class="tv-rd1"><b>${compte(c.dit)}</b> <span>${colle(c.exemple)}</span></p><p class="tv-rl">${fleche}${a(c.lien)}</p></div>`;
export const ouvre = (m) => { const tete = m.entete.replace('sur-hero"', 'sur-hero sur-clair"'); if (tete === m.entete) throw new Error('en-tête : sur-hero introuvable');
  return { signets: false, affiche: false, heros: `${tete}<section class="heros claire tv tv-h" id="heros" style="${teinte('bleu', 'jour')}">
<div class="tv-fo" aria-hidden="true"></div>
<div class="tv-r tv-r0">${dents('h')}<div class="texte-haut tv-ht" id="contenu" tabindex="-1">${m.fil}<h1 class="titre">${m.h1}</h1>
<ul class="tv-q">${T.heros.prix.map(([q, x, d], i) => `<li${i === PREMIER ? ' class="tv-q1"' : ''}><span class="tv-qn">${q}</span> <span class="tv-qd">${d}</span> <b class="tv-qm">${montant(x)}</b></li>`).join('')}</ul>
<div class="tv-act"><div class="ctas">${m.ctas}</div>${m.qui}</div>
${perfo}<div class="tv-ta"><p class="tv-tt">${DEHORS.h3}</p> <p class="tv-tl"><span>${LCOURT}${LCOMBIEN ? ',' : ''}</span>${LCOMBIEN ? ` <b>${LCOMBIEN}</b>` : ''}</p></div></div></div>
<div class="tv-r tv-rq"><p class="tv-rep">${colle(T.heros.reponse)}</p></div>
${caisse({ classe: 'tv-c1', id: 'composer', dedans: clavier })}
<div class="tv-r tv-ro">${perfo}<div class="tv-rs" aria-live="polite">${C.choix.map(reponse).join('')}</div></div><div class="tv-r tv-ra">${acte(C.boutons, C.mention)}</div>${reserve()}</section>` }; };

const metre = () => { const m = C.intro.split(/<b>(.*?)<\/b>/), coupes = []; for (let i = 1; i < m.length; i += 2) coupes.push([m[i], m[i + 1]]); const prix = coupes.map(([x]) => PARIS(x)); if (coupes.length < 3 || prix.some((x, i) => !(x > (prix[i - 1] || 0)))) return `<p class="tv-p">${C.intro}</p>`;
  const [, dit, reste] = /^(.*?\.)(\s+.*)?$/.exec(coupes.at(-1)[1]) || ['', coupes.at(-1)[1], '']; coupes.at(-1)[1] = dit;
  return `<p class="tv-p">${m[0]}</p><ol class="tv-me" data-visuel style="--n:${prix.at(-1)}">${coupes.map(([x, d], i) => `<li style="--de:${prix[i - 1] || 0};--a:${prix[i]}" data-prix="${prix[i]}">${etage(i)}${etageTel(i)}<b class="tv-mp">${montant(x)}</b><span class="tv-md">${d.replace(/^(?:&nbsp;|\s|:|,)+/, '')}</span></li>`).join('')}<li class="tv-coup" aria-hidden="true"><svg viewBox="-110 -60 220 120" focusable="false">${O.ciseaux(15)}</svg></li></ol>${reste ? `<p class="tv-p tv-moins">${reste.trim()}</p>` : ''}`; };
const composer = () => `<section class="tv tv-di" id="difference" aria-labelledby="t-difference">${rouleau(`${perfo}${h2('difference', C.h2)}${metre()}`)}</section>`;

const liste = (l) => `<ul class="tv-l">${l.map(compte).map((x) => `<li>${/<a /.test(x) ? `<p>${x}</p>` : x}</li>`).join('')}</ul>`, D = T.compris;
const compris = () => section('compris', 'tv-cm', `${rouleau(h2('compris', D.h2), 'tv-cm0')}<div class="tv-dc"><div class="tv-mo tv-mo1"><h3>${D.dedans.h3}</h3>${liste(D.dedans.l)}</div><div class="tv-mo tv-mo2"><h3>${D.dehors.h3}</h3>${liste(D.dehors.l)}</div>${X.tireur('simon')}${X.tireur('cliente')}<span class="tv-reg" aria-hidden="true"></span></div><div class="tv-tps"><div class="tv-tpo" aria-hidden="true">${O.montre()}</div><div class="tv-tpt"><h3>${D.temps.h3}</h3><p>${D.temps.p}</p></div></div>`);

const F = T.facture;
const remise = (i) => { const v = Math.abs(PARIS(F.lignes[i][1])), j = F.lignes.findIndex(([, x], k) => k < i && PARIS(x) === v); return j < 0 ? '' : `<svg class="tv-lien" style="--k:${i - j}" viewBox="0 0 38 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="M4 3C46 8 46 88 5 95L17 85M5 95L18 100"/></svg>`; };
const coche = '<svg class="tv-vu" viewBox="0 0 22 22" aria-hidden="true" focusable="false"><path d="M4 12L9 17L18 5"/></svg>';
const facture = () => section('facture', 'tv-fa', `<div class="tv-fw"><div class="tv-r tv-fr">${dents('h')}${h2('facture', F.h2)}<p class="tv-p">${F.intro}</p><table class="tv-fl"><tbody>${F.lignes.map(([t, x], i) => { const moins = /^[−-]/.test(x); return `<tr${moins ? ' class="tv-moi"' : ''}><th scope="row"><span class="tv-fn">${t.replace(/ à (?=\d)/g, ' à&nbsp;')}</span> <span class="tv-ou">${coche}${F.ou[i]}</span></th><td>${x}${moins ? remise(i) : ''}</td></tr>`; }).join('')}</tbody><tfoot><tr><th scope="row"><span class="tv-ft">${F.total[0].replace(/(hors) (taxes)/, '$1&nbsp;$2')}</span></th><td><b>${F.total[1]}</b></td></tr></tfoot></table><div class="tv-fb"><p class="tv-lec">${F.lecture}</p><div class="tv-mois"><h3>${F.mois.h3}</h3><p>${F.mois.p}</p></div></div></div>${caisse({ classe: 'tv-c2', dedans: bobine })}</div>${rouleau(`<p class="tv-ap titre">${lie(C.appel)}</p>${acte(C.boutons, F.mention)}`, 'tv-fs')}`);

const tableau = (t, c, lig = () => '') => `<table class="tv-tb ${c}"${c === 'tv-cl' ? ' data-visuel' : ''}><caption>${t.legende}</caption><thead><tr>${t.tetes.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${t.lignes.map((l, i) => `<tr${lig(l, i)}>${l.map((x, j) => (j ? `<td data-t="${cle(t.tetes[j])}"><div>${x}</div></td>` : `<th scope="row"><div>${x}</div></th>`)).join('')}</tr>`).join('')}</tbody></table>${t.note ? `<p class="tv-no">${t.note}</p>` : ''}`;
const etapes = () => section('etapes', 'tv-et', rouleau(`${h2('etapes', T.etapes.h2)}${tableau(T.etapes.table, 'tv-pl', (l, i) => ` style="--i:${i}"`)}`));

const [AV, AP] = (() => { const m = /(\d+)\s*(?:€\s*)?à\s*(\d+)\s*€/.exec(cle(T.preuve.h2)); return m ? [+m[1], +m[2]] : [0, 0]; })();
const preuve = () => section('preuve', 'tv-pr', `${rouleau(`${h2('preuve', T.preuve.h2)}${AV > AP && AP ? `<div class="tv-ba" data-visuel aria-hidden="true" style="--r:${(AP / AV).toFixed(4)}"><span class="tv-ba3">${AP}&nbsp;€</span><span class="tv-ba1"></span><span class="tv-ba2"></span><span class="tv-ba0"><b>${AV}&nbsp;€</b></span><svg viewBox="-110 -60 220 120" focusable="false">${O.ciseaux(13)}</svg></div>` : ''}<p class="tv-p">${T.preuve.intro}</p>${dents('b')}`)}<div class="tv-pi">${X.pique}${T.preuve.cas.map((c, i) => `<article class="tv-ca3" style="--i:${i}">${dents('h')}<h3>${c.nom}</h3><p>${c.p.replace(/^([^.<]{4,24}\.)/, '<span class="tv-tam">$1</span>')}</p><p class="tv-su">${a(c.lien)}</p></article>`).join('')}${X.relies()}<span class="tv-reg" aria-hidden="true"></span></div>`);

const estNous = (l) => /<b>/.test(l[1]), DERNIER = T.abonnement.table.lignes.reduce((k, l, i) => (estNous(l) ? k : i), 0), nous = (l, i) => (estNous(l) ? ' class="tv-nous"' : i === DERNIER ? ' class="tv-der"' : ''), abonnement = () => section('abonnement', 'tv-ab', rouleau(`${dents('h')}${h2('abonnement', T.abonnement.h2)}${tableau(T.abonnement.table, 'tv-cl', nous)}`));

const heures = (f) => { const m = /(\d+)(?:&nbsp;|\s)heures?/.exec(f.l.find((x) => /heures?/.test(x) && !/en moins de/.test(x)) || ''); return m ? +m[1] : 0; };
const mois = (h, dim) => `<svg class="tv-mo-c" viewBox="0 -26 196 158" aria-hidden="true" focusable="false"><path class="tv4" d="M0 -26H196V-2H0Z"/><path class="tv-ann" d="M44 -31V-13M152 -31V-13"/>${Array.from({ length: 31 }, (_, i) => { const c = (i + 1) % 7, y = Math.floor((i + 1) / 7), plein = [8, 15, 17, 24, 27].slice(0, h).includes(i); return `<rect class="${plein ? 'tvl' : c === 6 && !dim ? 'tv7' : 'tvp'}" x="${c * 28 + 2}" y="${y * 26 + 2}" width="24" height="22"/>`; }).join('')}</svg>`;
const maintenance = () => section('maintenance', 'tv-ma', rouleau(`${h2('maintenance', T.maintenance.h2)}<p class="tv-p">${T.maintenance.intro}</p><p class="tv-no tv-no1">${T.maintenance.note}</p><div class="tv-cou3"><svg class="tv-cic" viewBox="-110 -60 220 120" aria-hidden="true" focusable="false">${O.ciseaux(16)}</svg>${T.maintenance.forfaits.map((f, i) => `<div class="tv-cou1" style="--i:${i}">${mois(heures(f), f.l.some((x) => /dimanche/.test(x)))}<h3>${f.h3}</h3><p class="tv-px"><b>${f.prix}</b> ${f.unite}</p>${liste(f.l)}</div>`).join('')}</div>`));

const V = T.autres.options;
const autres = () => section('autres', 'tv-au', `<div class="tv-tw">${O.tour()}</div>${rouleau(`${h2('autres', T.autres.h2)}${tableau(T.autres.table, 'tv-dos')}<div class="tv-op"><h3>${V.h3}</h3><ul>${V.l.map(([t, x]) => `<li><span>${t}</span> <b>${x}</b></li>`).join('')}</ul></div>`, 'tv-rd')}`);

const ACCORD = ['BON POUR', 'ACCORD'];
const Q = T.questions, questions = () => section('questions', 'tv-qu', `<div class="tv-tw">${O.tour({ sens: -1, ombre: 42 })}</div>${rouleau(`<div class="tv-qt"><div>${h2('questions', Q.h2)}<p class="tv-p">${Q.qui}</p>${X.accord(ACCORD)}</div><div class="tv-qp">${O.trombone}<span class="tv-ph" data-visuel><img src="${PHOTO}" alt="Simon Beros, ingénieur en systèmes IA" width="190" height="230" loading="lazy"></span></div></div><div class="tv-qr">${Q.questions.map((q, i) => `<details${i ? '' : ' open'}><summary><span>${q.q}</span></summary><div class="tv-rp">${q.r.map((x) => `<p>${x}</p>`).join('')}</div></details>`).join('')}</div>${X.piste}`)}`);

const CHAT = `<svg class="tv-cht tv-gr" viewBox="-60 -130 130 180" aria-hidden="true" focusable="false">${X.chat}</svg>`;
const Z = T.audit, porte = (x) => `<li class="tv-k"><a href="${esc(x.href)}"><span class="tv-gen">${x.type}</span> <span class="tv-kn">${x.titre}</span> <span class="tv-kr">${x.raison}</span></a></li>`;
const mienne = `<ul class="tv-mi">${C.choix.map((c) => `<li data-b="${c.id}"><span>${c.t}</span> <b>${montant(c.prix)}</b></li>`).join('')}</ul>`;
const fin = () => section('audit', 'tv-fi sombre', `<div class="tv-nui">${X.lampe}${rouleau(`${mienne}${h2('audit', Z.h2)}${Z.texte.map((x) => `<p class="tv-p">${x}</p>`).join('')}<div class="tv-act tv-act2"><div class="ctas">${Z.boutons.map(btn).join('')}</div><p class="tv-pt2">${Z.mention}</p></div><p class="tv-p tv-dv">${Z.devis}</p>`, 'tv-rf')}${caisse({ classe: 'tv-c3', simon: 2, cliente: 0, plus: X.depart() + CHAT, tel: X.soir, dedans: `<nav class="tv-clav" aria-label="Pages voisines"><ul class="tv-ks">${Z.portes.map(porte).join('')}</ul></nav>` })}</div><p class="tv-maj">${Z.maj}</p>`, ` style="${teinte('bleu', 'nuit')}"`);

export const place = () => '';
const vide = { fond: 'champ', h: [0, 0], rend: () => '' }, dessin = (rend, h) => ({ fond: 'champ', h, visuel: 1, rend });
const PIECES = { etapes, compris, facture, preuve, composer, abonnement, maintenance, autres, questions };
export const propres = { ...Object.fromEntries(Object.entries(PIECES).flatMap(([k, f]) => [[k, dessin(f, [1200, 1000])], ...[2, 3, 4].map((i) => [`${k}-${i}`, vide])])), cloture: fin() };
const ORDRE = ['heros', 'composer', 'compris', 'facture', 'etapes', 'preuve', 'abonnement', 'maintenance', 'autres', 'questions', 'audit'];
export const finir = (S) => { for (const k of Object.keys(S)) if (/-\d$/.test(k)) delete S[k]; const reste = Object.keys(S).filter((k) => !ORDRE.includes(k)), L = [...ORDRE, ...reste].map((k) => [k, S[k]]); for (const [k, h] of L) { if (!h) throw new Error('section absente : ' + k); delete S[k]; } for (const [k, h] of L) S[k] = h; };
const REGLE = Object.fromEntries(C.choix.filter(({ id }) => ['tache', 'agent', 'espace', 'outil', 'relier'].includes(id)).map(({ id, prix }) => [id, PARIS(prix)]));
export const css = leCss({ choix: C.choix.map((c) => c.id), regle: REGLE }), script = leScript;
