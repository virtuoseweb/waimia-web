// billet-pieces.mjs : ce que la lecture demande à tous les articles, guides, comparatifs et actualités compris. Un tableau qui garde ses réponses
// au téléphone, une consigne qui se lit en entier et se copie, un nom de modèle qui ne se coupe pas. Les deux moteurs d'article s'en servent.
import { nu, typo } from '../../kit-v15/textes.mjs'; import { ht, chasse } from '../../kit-v15/lignes.mjs'; import { garde } from '../../kit-v15/compteurs.mjs';
const som = (l, f) => l.reduce((n, x) => n + f(x), 0), long = (x) => nu(x).replace(/&nbsp;/g, ' ').replace(/&\w+;/g, '-').trim().length;

// Un nom tenu par ses traits d'union reste entier : « GPT-6.2 », « garde-fou ». Un nom et son numéro aussi : « Opus 5.6 », « Étape 3 », « le jour J ». Un code court de même : « --allowedTools »
const VERSION = /(?<![\p{L}\d/._-])(\p{Lu}[\p{L}\d]{2,}|n8n|version|étape|voie|jour(?= J)) (?=(?:v?\d{1,2}(?:\.\d{1,3}){0,2}|(?<=jour )J)(?![\p{L}\d]| ?[%€$]|\.\d))/gu;
export const entiers = (m) => m.replace(VERSION, '$1&nbsp;').replace(/(&nbsp;v?\d[\d.]*)(?:\u00a0|&nbsp;)(?=(?:ou|et|à|en|pour|de|sur|dans|par|est|qui)(?:[\s\u00a0]|&nbsp;))/g, '$1 ').replace(/(?<![\p{L}\d/._-])[\p{L}\d’]+(?:[.-][\p{L}\d’]+)+(?![\p{L}\d/_-]|\.\p{L})/gu, (x) => (x.length > (/\d/.test(x) ? 18 : 16) || !x.includes('-') ? x : `<span class="bi-un">${x}</span>`));
export const codesEntiers = (h) => h.replace(/<code>([^<]{1,16})<\/code>/g, '<code class="bi-un">$1</code>');

// ===== le nom d'une partie, au sommaire et dans la barre de lecture =====
// « Mission 1 : la veille » se dit « La veille ». Un titre long s'arrête à sa première articulation, jamais dans une énumération ni sur un mot de liaison.
// Un premier mot trop vague garde sa suite : « Exemple : le départ d'un commercial », « Votre rôle : déployeur, sauf deux bascules ».
const NUMERO = /^\p{Lu}[\p{Ll}]+ (?:\d+|[IVX]+) ?: (?=\S)/u, LIAISONS = 'au|aux|à|de|du|des|en|et|ou|où|par|pour|dans|sur|avec|sans|selon|si|avant|après|quand|qui|que|dont|entre|vers|chez|un|une|le|la|les|ce|ces|son|sa|ses|votre|vos|notre|nos|ne|se|plus|très', FIN = new RegExp(`(?:[,;:«(\\s]+(?:${LIAISONS}))*[,;:«(\\s]*$`, 'i');
const majuscule = (x) => (/^\p{Ll}+(?:[\s’',.-]|$)/u.test(x) ? x[0].toUpperCase() + x.slice(1) : x), PROPRE = /\p{Lu}.*\p{Lu}/u, VAGUE = /^(?:un )?exemples?\b|^annexe |\d$/i;
const articule = (x, max, apres = 0) => {
  const coupe = (r, long) => [...x.matchAll(r)].map((m) => x.slice(0, m.index).replace(FIN, '')).find((y) => y.length > 14 + apres && y.length <= long && y.includes(' ')) || '', cause = /^(?:pourquoi|quand|si|comment)\b/i.test(x), virgules = [...x.matchAll(/(?<!\d), /g)].map((m) => m.index);
  if (x.length <= 46 && (virgules.length > 1 || virgules[0] < 15)) return '';
  return coupe(/(?<!\d), (?![\d\p{Lu}])/gu, max) || coupe(/ (?:selon|avant|quand|pour|par rapport|sans|sur(?! mesure)) /g, max) || (cause ? '' : coupe(/(?<! entre) (?:qui|dans|à partir|entre(?! (?:dans|en|chez|au))|avec) /g, max)) || coupe(/(?<!\d), (?!\p{Lu})/gu, 46);
};
export const nomDePartie = (h2, max = 34) => {
  const titre = majuscule(h2.replace(NUMERO, '')).trim(), tete = titre.split(/ ?[:(]| \?/)[0].trim(), reste = titre.slice(tete.length).replace(/^ ?: ?/, ''), deux = /^ ?: /.test(titre.slice(tete.length)), question = (x) => (titre.startsWith(`${x} ?`) ? `${x} ?` : x);
  if (deux && !/\?/.test(titre) && (VAGUE.test(tete) || (tete.length < 16 && !PROPRE.test(tete)))) return titre.length <= 44 ? titre : articule(titre, 44, tete.length + 3) || (reste.length > 11 && reste.length < 47 ? majuscule(reste) : tete);
  return tete.length <= max ? question(tete) : articule(tete, max) || question(tete);
};
// Un article neuf n'a pas encore de nom court écrit à la main : son affiche prend le début de son titre, « Trier ses e-mails entrants »
export const nomDAffiche = (h, max = 34) => { const x = (h || '').split(/ ?[:,?(]/)[0].trim(); return [...x.matchAll(/ (?:par|pour|avec|sans|dans|chez|selon|sur|qui|quand|avant|après|en|à) /g)].map((m) => x.slice(0, m.index).replace(FIN, '')).filter((y) => y.length > 9 && y.length <= max).at(-1) || ''; };
export const nomDeBarre = (x, max = 234) => { if (chasse(x, 16, 700) <= max) return x; const tete = x.split(/(?:\s|&nbsp;):(?:\s|&nbsp;)/)[0]; if (tete.length > 5 && chasse(tete, 16, 700) <= max) return tete; const mots = x.split(' '); while (mots.length > 1 && chasse(`${mots.join(' ')}…`, 16, 700) > max) mots.pop(); return `${mots.join(' ').replace(FIN, '')}…`; };

// ===== une consigne à copier, ou du code =====
// Une consigne est faite de phrases : elle se lit comme un texte. Du code garde ses lignes ; une ligne trop longue passe dessous, en retrait.
const PHRASE = /(?:[\p{L}’'-]{2,}[ ,;:.()«»]+){4}/u, DE_CODE = /^\s*(?:[\w.$"'/-]+\s*[:=](?:\s|$)(?!.*[.!?]\s*$)|[{}<>#$|&]|-\s+["'\w-]+:|--?\w|(?:if|for|import|export|const|let|curl|git|npm|npx|pnpm|docker|sudo|claude)\s)/;
export const consigne = (s) => { const l = s.split('\n').filter((x) => x.trim()); return l.length > 0 && l.filter((x) => PHRASE.test(x) && !DE_CODE.test(x)).length / l.length > .5; };
let copies = 0; garde(() => copies, (v) => { copies = v; });
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\{\{/g, '{<wbr>{');
export const code = (s) => {
  const id = `copie-${++copies}`, dit = consigne(s), lignes = s.split('\n').map((x) => { const r = /^\s*/.exec(x)[0].length, seul = r && x.length - r > 24 && x.slice(r).search(/\s/) < 0; return dit ? `<code>${esc(x).replace(/(\[[^[\]]{2,}\])( [:;?!»][.,;:)]*)?/g, (_, trou, signe) => `<span class="bi-trou">${trou}</span>${signe ? `<span class="bi-un">${signe}</span>` : ''}`).replace(/« [^«»<]{1,20} »[.,;:)]*|« [^\s<>«»]+|[^\s<>«»]+ [:;?!»][.,;:)]*/g, '<span class="bi-un">$&</span>')}</code>` : `<code${r ? ` style="--r:${r}"` : ''}>${seul ? `<span class="bi-tient">${esc(x.slice(0, r + 1))}</span>${esc(x.slice(r + 1))}` : esc(x)}</code>`; });
  return `<div class="bi-cop${dit ? ' bi-dit' : ''}"><pre class="bi-code" id="${id}">${lignes.join('\n')}</pre><button class="bi-copie" type="button" aria-live="polite" data-copier="${id}">Copier</button></div>`;
};
export const hautCode = (s) => { const l = s.split('\n'); return consigne(s) ? { h: som(l, (x) => ht(x, 18, 306, 27) + 8) + 104, H: som(l, (x) => ht(x, 18, 612, 27) + 8) + 104 } : { h: som(l, (x) => Math.max(1, Math.ceil(x.length / 34)) * 24.8) + 110, H: som(l, (x) => Math.max(1, Math.ceil(x.length / 62)) * 24.8) + 110 }; };

// ===== les tableaux =====
// Au téléphone, chaque ligne devient un petit bloc sous son nom. Quatre allures : 'chiffres' (une vraie grille), 'court' (les valeurs brèves deux par deux),
// 'plie' (le nom et sa réponse, le reste s'ouvre), et '' (tout, l'un sous l'autre). Deux colonnes, des valeurs brèves ou une comparaison ne se replient jamais.
const EXPLIQUE = /^(?:ce (?:qu|que|qui)|ce [a-zé]+ |pour(?:quoi)? ?(?:quoi|qui|quelle?|une?)?\b|comment|quand|qui\b|quoi\b|où\b|à |au |en |et |mon |ma |mes |votre |vos |notre |sur |dans |après|d[’']après|selon|prix|premier prix|tarif|coût|budget|limite|risque|remède|cause|source|dates?\b|statut|exemple|condition|rôle|effet|livrable|contrôle|étapes?\b|délai|durée|texte|niveau|verdict|décision|valeur|formule|usages?\b|mode d|outil|règle|geste|obligation|preuve|réponse|bonne réponse|entrée|sortie|contexte|données|droits?\b|type|réglage|garde-fou|bon (?:choix|premier)|le (?:bon|piège|point|réglage)|question|situation|tâche|offre |voie|objectif|définition|vérifi|autonomie|destinataire|base |.*\?$)/i;
const cases = (tb) => tb.lignes.flatMap((l) => l.slice(1));
export const compare = (tb) => tb.tetes.length > 2 && tb.tetes.slice(1).every((x) => long(x) && !EXPLIQUE.test(nu(x).trim()));
// une case de chiffres tient dans sa colonne, mot par mot ; un nombre et son unité ne se séparent pas, sauf dans une tête : « 272 000 / jetons »
const PLACE = { 2: 169, 3: 108, 4: 83 }, souple = (x) => x.replace(/(?:&nbsp;|\u00a0)(?=\p{L}{3})/gu, ' '), tient = (x, w, corps, graisse) => x.replace(/&nbsp;/g, '\u00a0').split(' ').every((m) => chasse(m, corps, graisse) <= w);
const enChiffres = (tb) => { const w = PLACE[tb.tetes.length - 1], c = cases(tb); return !!w && tb.lignes.length > 2 && c.every((x) => long(x) <= 22 && tient(typo(nu(x)), w, 17)) && c.filter((x) => /\d/.test(x)).length >= c.length * .6 && tb.tetes.slice(1).every((x) => tient(souple(typo(nu(x))), w, 16, 600)); };
// deux valeurs brèves qui se suivent se posent côte à côte, comme A en face de B ; une valeur longue prend toute la largeur
const tetes2 = (tb, k) => tient(souple(typo(nu(tb.tetes[k]))), 154, 16, 600) && ht(tb.tetes[k], 16, 166, 1, 600) < 3, breve = (tb, k) => tetes2(tb, k) && tb.lignes.every((l) => long(l[k] || '') <= 26 && tient(typo(nu(l[k] || '')), 154, 17));
const moities = (tb) => { const n = tb.tetes.length - 1, M = new Set(); if (n === 2 && compare(tb) && tetes2(tb, 1) && tetes2(tb, 2) && som(cases(tb), long) / cases(tb).length <= 75) return M.add(1).add(2); for (let k = 1; k < n; k++) if (breve(tb, k) && breve(tb, k + 1)) M.add(k).add(++k); return M; };
const pile = (tb) => { const M = moities(tb), demi = (l, k) => 10 + ht(tb.tetes[k] || '', 16, 166, 20.8, 600) + ht(l[k] || '', 17, 166, 24.65); return som(tb.lignes, (l) => { let h = (l.length < 3 ? 36 : 60) + ht(l[0], 21, 350, 26.25, 700); for (let k = 1; k < l.length; k++) h += M.has(k) ? Math.max(demi(l, k), demi(l, ++k)) : 34 + ht(l[k], 17, 350, 24.65); return h; }); };
const grille = (tb) => { const w = PLACE[tb.tetes.length - 1]; return 16 + Math.max(...tb.tetes.slice(1).map((x) => ht(x, 16, w, 20, 600))) + som(tb.lignes, (l) => 29 + ht(l[0], 18, 350, 23.4, 700) + Math.max(...l.slice(1).map((c) => ht(c, 17, w, 24.65)))); };
const HAUT = 1400, SERRE = 900;
export const allure = (tb) => { if (tb.scene || tb.tetes.length < 3) return ''; if (enChiffres(tb)) return 'chiffres'; const M = moities(tb); return M.size < tb.tetes.length - 2 && !compare(tb) && pile(tb) > (tb.plier ? SERRE : HAUT) ? 'plie' : M.size ? 'court' : ''; };
// la colonne qui répond : celle qu'on impose (forte), un avis, un total, un prix, sinon la première. Une date ou un nom ne répondent à rien, un produit parmi trois non plus
const REPOND = /^(?:priorité|verdict|(?:mon|notre) (?:avis|choix|conseil|verdict)|ce que je (?:fais|ferais|règle|réglerais|conseille|choisis)|décision|à faire|total|résultat)/i, PRIX = /^(?:prix|premier prix|tarif|coût|budget)/i, MUET = /^(?:dates?|statut|stade|où|qui)$/i;
const doubles = (tb) => tb.tetes.length > 2 && new Set(tb.lignes.map((l) => l[0])).size < tb.lignes.length;
export const cle = (tb) => { const T = tb.tetes.map((x) => nu(x).trim()), rang = (r) => Math.max(0, T.findIndex((x, i) => i && r.test(x))), k = tb.forte || rang(REPOND) || rang(PRIX); if (k) return k; const apres = T.slice(1).findIndex((x) => EXPLIQUE.test(x)); return apres > 2 ? apres + 1 : (MUET.test(T[1]) || doubles(tb)) && T.length > 2 ? 2 : 1; };
const replie = (tb) => { const k = cle(tb), reste = (l) => som(l.slice(1).filter((_, i) => i + 1 !== k), (c) => 34 + ht(c, 17, 350, 24.65)); return som(tb.lignes, (l) => 36 + ht(l[0], 19, 302, 23.75, 800) + ht(`${tb.tetes[k]} : ${l[k] || ''}`, 17, 302, 24.65, 600)) + (tb.ferme ? 0 : reste(tb.lignes[0])); };
export const hautTable = (tb) => ({ chiffres: grille, plie: replie }[allure(tb)] || pile)(tb);
export const serrable = (tb) => tb.lignes.length > 2 && !tb.ferme && (allure(tb) === 'plie' || (!tb.plier && allure({ ...tb, plier: 1 }) === 'plie'));
// un tableau rythme déjà la page : dans le compte de ce qui se lit sans image, il vaut un écran au plus
export const compte = (tb) => Math.min(hautTable(tb), SERRE);
// au bureau, la colonne des noms prend la place que ses mots demandent, entre 18 et 38 % (46 % quand il n'y a qu'une réponse)
export const colonne1 = (tb) => { if (tb.lignes.length < 2) return 0; const seule = tb.tetes.length < 3, un = som(tb.lignes, (l) => long(l[0])) * 1.08, tout = un + som(cases(tb), long), nom = Math.max(...tb.lignes.map((l) => (/<code/.test(l[0]) ? long(l[0]) * 10.8 + 48 : long(l[0]) * 9.6 + 30))) / 9.92, part = Math.round(Math.min(seule ? 46 : 38, un / tout * 100, nom)); return part > (seule ? 32 : 18) + 3 ? part : 0; };
export const largeTable = (tb, l1) => {
  const n = tb.tetes.length - 1, c1 = colonne1(tb), th = c1 ? 9.92 * c1 : n > 1 ? 180 : 320, col = Array.from({ length: n }, (_, k) => tb.lignes.map((l) => l[k + 1] || '')), mot = col.map((c) => Math.max(...c.flatMap((x) => nu(x).split(' ').map(l1))) * 17 + 30), tout = col.map((c) => Math.max(...c.map(l1)) * 17 + 30), part = (1000 - th - som(mot, (x) => x)) / Math.max(1, som(tout, (x) => x) - som(mot, (x) => x)), w = mot.map((x, k) => x + (tout[k] - x) * part);
  return 89 + som(tb.lignes, (l) => 33 + Math.max(ht(l[0], 17, th - 20, 24.65, 700), ...l.slice(1).map((c, k) => ht(c, 17, w[k] - 30, 24.65))));
};
const ouiNon = (h) => h.replace(/^(<b>)?(Oui|Non)\b/, (m, b, x) => `<span class="bi-on bi-${x === 'Oui' ? 'oui' : 'nn'}" aria-hidden="true"></span>${m}`), attribut = (x) => x.replace(/<[^>]+>/g, '').replace(/"/g, '&quot;');
export const nomDe = (c) => { const m = /^<b>(.+?)<\/b>\s+(.+)$/.exec(c); return m ? `${m[1]}<span class="bi-sous">${m[2]}</span>` : c.replace(/^<b>(.+)<\/b>$/, '$1'); };
// Dans un tableau, un code long se coupe après un séparateur ou devant une capitale, jamais au milieu d'un mot : « invalid_request_ / error »
const coupeCode = (h) => h.replace(/(<code[^>]*>)([\s\S]*?)(<\/code>)/g, (_, a, c, z) => a + c.replace(/<wbr>/g, '').replace(/[^\s<>]{17,}/g, (m) => m.split(/(&#?\w+;)/).map((x, i) => (i % 2 ? x : x.replace(/(?<=[_/.:=?@-])(?=[\p{L}\d])|(?<=[\p{Ll}\d])(?=\p{Lu})/gu, '<wbr>').replace(/[^<>]{25,}/g, (y) => y.replace(/.{20}(?=.)/g, '$&<wbr>')))).join('')) + z);
// la largeur sous laquelle un tableau de bureau ne peut plus descendre sans couper un mot : le mot le plus large de chaque colonne
const large = (h, corps, graisse) => Math.max(0, ...coupeCode(h || '').split(/(<code[^>]*>[\s\S]*?<\/code>)/).flatMap((x, i) => (i % 2 ? x.replace(/<code[^>]*>|<\/code>/g, '').split(/<wbr>|\s/).map((m) => m.replace(/&\w+;/g, '-').length * corps * .56 + corps * .6) : x.replace(/<span class="bi-un">([^<]*)<\/span>/g, (_, m) => m.replace(/-/g, '\u2011')).replace(/<br>/g, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, '\u00a0').split(/[ \n]|(?<=-)/).map((m) => chasse(m, corps, graisse)))));
// d'abord serrer (codes et marges un peu plus petits), couper les mots ensuite, au trait d'union ; un code ne reçoit jamais de trait qui n'est pas à lui
const serre = (ou) => `${ou} .tab code{font-size:.83em}${ou} .tab :is(th,td){padding-right:10px}`, lache = (ou) => `${ou} .tab :is(th,td,span){overflow-wrap:anywhere;white-space:normal;-webkit-hyphens:auto;hyphens:auto}${ou} .tab code{-webkit-hyphens:none;hyphens:none}`;
export const besoin = (tb) => Math.round(som(tb.tetes.map((x, j) => Math.max(j ? 0 : 144, large(x, 16, 600), ...tb.lignes.map((l) => large(l[j], 17, j ? 400 : 700))) + 20), (x) => x));
export const tableauDe = (tb, titre, al) => {
  const { legende, ferme } = tb, lignes = tb.lignes.map((l) => l.map(coupeCode)), tetes = al === 'chiffres' ? tb.tetes.map(souple) : tb.tetes, plie = al === 'plie', k = plie ? cle(tb) : 0, double = doubles(tb), c1 = colonne1(tb), sobre = k && som(lignes, (l) => long(l[k] || '')) / lignes.length > 40, M = al === 'court' ? moities(tb) : new Set(), px = besoin(tb), etroit = px > 930 ? ' bi-l3' : px > 870 ? ' bi-l2' : px > 660 ? ' bi-l1' : '';
  const pli = (l, i) => (plie ? `<input class="tab-pli" type="checkbox" aria-label="Déplier&nbsp;: ${attribut(double ? `${l[0]}, ${l[1]}` : l[0])}"${i || ferme ? '' : ' checked'}>` : '');
  return `<div class="bi-large bi-tab bi-c${tetes.length}${al && !plie ? ` bi-${al}` : ''}${etroit}"><div class="tab-boite${plie ? ' tab-plie' : ''}${double ? ' tab-double' : ''}${sobre ? ' bi-sobre' : ''}"><table class="tab"${c1 ? ` style="--c1:${c1}%"` : ''}><caption>${legende || `<span class="vh">${titre}</span>`}</caption><thead><tr>${tetes.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${lignes.map((l, i) => `<tr>${l.map((c, j) => (j ? `<td${j === k ? ` class="cle${/\?$/.test(tetes[j]) ? ' bi-ask' : ''}"` : M.has(j) ? ' class="bi-m"' : ''} data-t="${attribut(tetes[j] || '')}">${M.has(j) ? `<span>${ouiNon(c)}</span>` : ouiNon(c)}</td>` : `<th scope="row">${nomDe(c)}${pli(l, i)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div></div>`;
};

export const cssPieces = `
/* une consigne ressemble au champ où on la colle : du texte, des crochets à remplir, un bouton */
.bi-cop{display:grid;min-width:0;background:var(--nuit)}.bi-cop .bi-code{margin:0;padding:18px 20px 6px;background:none;overflow:visible;white-space:normal}
.bi-cop .bi-code code{all:unset;display:block;min-height:1.55em;white-space:pre-wrap;overflow-wrap:anywhere;padding-left:calc((var(--r,0) + 2)*1ch);text-indent:calc((var(--r,0) + 2)*-1ch)}.bi-tient{white-space:pre}
.bi-copie{justify-self:end;margin:4px 14px 14px;min-height:44px;padding:0 18px;border:0;border-radius:4px;background:none;box-shadow:inset 0 0 0 2px currentColor;color:var(--sur-champ);font:700 16px/1.2 var(--texte);cursor:pointer}.bi-copie:is(:hover,:focus-visible){text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}
.bi-dit{border:2px solid var(--encre);border-radius:4px;background:var(--papier)}.bi-dit .bi-code{padding:20px 22px 2px;color:var(--encre);font:500 18px/1.5 var(--texte)}.bi-dit .bi-code code{min-height:0;padding:0;text-indent:0;overflow-wrap:break-word}.bi-dit .bi-code code+code{margin-top:8px}.bi-dit .bi-copie{margin:8px 10px 10px;background:var(--encre);box-shadow:none;--anneau:var(--encre)}
.bi-trou{background:color-mix(in srgb,var(--lum) 60%,transparent);padding:0 .1em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
/* le sommaire replié s'ouvre au même signe que les autres volets */
.bi .som-m summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:18px}.bi .som-m summary::-webkit-details-marker{display:none}.bi .som-m summary::after{content:"";flex:none;width:20px;height:20px;background:linear-gradient(var(--champ),var(--champ)) 50%/20px 4px no-repeat,linear-gradient(var(--champ),var(--champ)) 50%/4px 20px no-repeat}.bi .som-m[open] summary::after{background-size:20px 4px,0 0}
.bi-tab .tab-boite{grid-template-columns:minmax(0,1fr)}.bi-c3{--n:2}.bi-c4{--n:3}.bi-c5{--n:4}
@media (min-width:901px){.bi-tab .tab[style] tbody th{width:var(--c1)}}.bi .bi-tab code{overflow-wrap:break-word}
/* un tableau exigeant ne se serre que là où sa boîte est plus étroite que ses mots */
@media (min-width:901px){:is(.bi-l1,.bi-l2) .tab-boite{container-type:inline-size}@container (max-width:800px){${serre('.bi-l1')}${lache('.bi-l1')}}@container (max-width:900px){${serre('.bi-l2')}}${serre('.bi-l3')}${lache('.bi-l3')}.bi-l3 .tab code{overflow-wrap:anywhere;white-space:normal}}
@media (max-width:900px){.bi-txt{max-width:36em}.bi-cop:not(.bi-dit){margin-inline:calc(var(--marge)*-1);border-radius:0}.bi-cop:not(.bi-dit) .bi-code{padding-inline:var(--marge)}.bi-dit .bi-code{padding:16px 18px 2px}
/* deux cases côte à côte : des valeurs brèves, ou A en face de B */
.bi-court .tab tbody tr{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 18px;padding:14px 0 16px}.bi-court .tab tbody :is(th,td){grid-column:1/-1;margin:0}.bi-court .tab tbody td.bi-m{grid-column:auto;display:grid;grid-row:span 2;grid-template-rows:subgrid;gap:0}.bi-court .tab td.bi-m::before{align-self:end}
/* un tableau à une seule réponse : son nom ne se dit qu'une fois */
.bi-c2 .tab tbody tr+tr td::before{content:none}.bi-c2 .tab tbody tr{padding:12px 0 16px}.bi-c2 .tab tbody th{margin-bottom:4px}.bi-c2 .tab td{margin-top:4px}
/* des chiffres : une vraie grille, dont les têtes ne s'écrivent qu'une fois */
.bi-chiffres .tab thead{position:static;display:block;width:auto;height:auto;overflow:visible;clip-path:none}.bi-chiffres .tab tr{display:grid!important;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:2px 12px}.bi-chiffres .tab thead tr{align-items:end;padding-bottom:9px;border-bottom:4px solid var(--encre)}.bi-c5.bi-chiffres .tab tr{column-gap:6px}.bi-chiffres .tab thead th{padding:0;border:0;font-size:16px;font-weight:600;line-height:1.25}.bi-chiffres .tab thead th:first-child{display:none}
.bi-chiffres .tab tbody tr{padding:12px 0 13px;border-top:2px solid var(--trait)}.bi-chiffres .tab tbody tr:first-child{border-top:0}.bi-chiffres .tab tbody th{grid-column:1/-1;margin:0;font-size:18px;line-height:1.3}.bi-chiffres .tab td{margin:0;color:var(--encre)}.bi-chiffres .tab td::before{content:none}
/* une réponse longue se lit comme du texte : le gras reste aux réponses d'un mot. Une tête qui questionne n'a pas besoin de deux-points */
.bi-tab .tab tbody :is(th,td){min-width:0;overflow-wrap:break-word}.bi-tab .tab tbody th{text-wrap:balance}.bi-tab .bi-sobre .tab td.cle{font-weight:400}.bi-tab .bi-sobre.tab-double .tab td.cle:nth-child(2){font-size:18px;line-height:1.45}.bi-tab .tab td.bi-ask::before{content:attr(data-t) "\\00a0"}.bi-tab .tab-double .tab td.cle:nth-child(2)::before{content:none}}
@media (max-width:385px){.bi-c5.bi-chiffres .tab thead th{-webkit-hyphens:auto;hyphens:auto}.bi-tab .tab code.bi-un{white-space:normal}.bi-chiffres .tab td{font-size:16px;-webkit-hyphens:auto;hyphens:auto}}@media (max-width:359px){.bi-chiffres .tab thead th{-webkit-hyphens:auto;hyphens:auto}}
`;
