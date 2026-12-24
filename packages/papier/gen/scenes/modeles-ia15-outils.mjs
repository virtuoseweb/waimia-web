import { lire, riche, nu, adresse } from '../../kit-v15/textes.mjs'; import { bouton as leBouton } from '../../kit-v15/blocs.mjs'; import { teinte } from '../../kit-v15/teintes.mjs'; import { qui } from './diagnostic12-gens.mjs';
export { riche, nu, teinte, qui };
export const M = await lire('modeles-ia'), S = Object.fromEntries(M.sections.map((s) => [s.id, s]));
export const PHOTO = '/_blob/bc7dd80439284e33239c66b0a9e32f48', AVATAR = '/_blob/783a37e1c787f91a04c42ed89d31bd62';
export const TITRE = (await lire('billet-ressources')).sections.find((s) => s.id === 'auteur').fonction, SIMON = `Simon Beros, ${TITRE}`;
export const n1 = (x) => +(+x).toFixed(1), suite = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

export const CHOIX = S.consigne.choix, N = CHOIX.length;
export const texteNu = (t) => nu(riche(t)).replace(/&amp;/g, '&');
const cssTexte = (t) => `"${texteNu(t).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
export const sansGuillemets = (t) => texteNu(t).replace(/^«[\s\u00a0]*|[\s\u00a0]*»$/g, '');
export const D = Math.max(0, CHOIX.findIndex((c) => c.vitrine === 'Image')), MOT = 'Votre consigne';
export const si = (k, sel) => `${k === D ? `.page:not(:has([name=mx-consigne]:checked:not(#mx-c${D})))` : `.page:has(#mx-c${k}:checked)`} ${sel}`;
export const cssPhrase = CHOIX.map((c, k) => `${k === D ? '.page' : `.page:has(#mx-c${k}:checked)`}{--phrase:${cssTexte(c.t)};--dite:${cssTexte(sansGuillemets(c.t))};--verdict:${cssTexte(c.verdict)};--vitrine:${cssTexte(c.vitrine)};--nb:${texteNu(c.t).length}}`).join('\n');
export const USAGES = S.reponse.bref.map(([nom, d, ancre]) => ({ nom: nu(nom), dit: d, ancre, id: ancre.slice(1), k: CHOIX.findIndex((c) => c.vitrine === nom) }));
export const allume = (id) => USAGES.find((u) => u.id === id)?.k ?? -1;

const MONTANT = /(\d[\d.,]*(?:&nbsp;\d{3})*&nbsp;(?:€|\$)(?:&nbsp;HT)?)/g;
export const prix = (h, c = 'mx-pr') => h.split(/(<[^>]+>)/).map((x, i) => (i % 2 ? x : x.replace(MONTANT, `<b class="${c}">$1</b>`))).join('');
export const dit = (t) => prix(riche(t));
export const paras = (l) => [l].flat().filter(Boolean).map((t) => `<p>${dit(t)}</p>`).join('');

const COUL = ['avant', 'sol', 'nuit', 'n2', 'ciel', 'c1', 'champ', 'c3', 'b45', 'b52', 'b58', 'b64', 'b76', 'b90', 'pale', 'papier', 'lum', 'btn', 'trait', 'vitre', 'encre'];
export const cssCoul = COUL.map((k) => `.mx-f-${k}{fill:var(--${k})}.mx-l-${k}{fill:none;stroke:var(--${k})}`).join('');
export const R = (k, x, y, w, h, o = '') => `<rect class="mx-f-${k}" x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}"${o ? ` ${o}` : ''}/>`;
export const P = (k, d, o = '') => `<path class="mx-f-${k}" d="${d}"${o ? ` ${o}` : ''}/>`;
export const L = (k, d, w = 3, o = '') => `<path class="mx-l-${k}" stroke-width="${w}" d="${d}"${o ? ` ${o}` : ''}/>`;
export const C = (k, x, y, r, o = '') => `<circle class="mx-f-${k}" cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}"${o ? ` ${o}` : ''}/>`;
export const G = (t, h, c = '') => `<g${c ? ` class="${c}"` : ''}${t ? ` transform="${t}"` : ''}>${h}</g>`;

export const angle = ({ xc, yh, vg, vd }) => { const Y = (x, y) => n1(yh + (y - yh) * (1 - Math.abs(x - xc) / (x < xc ? vg : vd))); return { Y, xc, quad: (x1, x2, a, b) => `M${x1} ${Y(x1, a)}L${x2} ${Y(x2, a)}V${Y(x2, b)}L${x1} ${Y(x1, b)}Z`, ligne: (x1, x2, a) => `M${x1} ${Y(x1, a)}L${x2} ${Y(x2, a)}`, pente: (cote, a) => Math.atan((yh - a) / (cote === 'g' ? -vg : vd)) * 180 / Math.PI }; };

export const cssGens = `
.mx-g .d-k{fill:var(--b90)}.mx-g .d-u2 .d-k{fill:var(--b64)}.mx-g .d-v,.mx-g .d-x{fill:var(--avant)}
.mx-g .d-q1 .d-h{fill:var(--b64)}.mx-g .d-q1 .d-i{fill:var(--b58)}.mx-g .d-q1 .d-j{fill:var(--b52)}.mx-g .d-q1 .d-w{fill:var(--b45)}.mx-g .d-q1 .d-x{fill:var(--b90)}
.mx-g .d-q2 .d-h{fill:var(--papier)}.mx-g .d-q2 .d-i{fill:var(--b90)}.mx-g .d-q2 .d-j{fill:var(--b45)}.mx-g .d-q2 .d-w{fill:var(--c3)}
.mx-g .d-q3 .d-h{fill:var(--c1)}.mx-g .d-q3 .d-i{fill:var(--champ)}.mx-g .d-q3 .d-j{fill:var(--sol)}.mx-g .d-q3 .d-w{fill:var(--avant)}
.mx-o :is(.d-k,.d-v,.d-x,.d-h,.d-i,.d-j,.d-w){fill:var(--nuit)}`;

export const elle = (o = {}) => qui({ t: 1, coif: 'chignon', haut: 'manteau', ...o });

export const etiquette = (t) => dit(t).replace(/,(?:&nbsp;|\s)*(<b class="mx-pr")/g, ' $1').replace(/<\/a>(?:&nbsp;|\s)*[,:](?:&nbsp;|\s)*/g, '</a> ');
export const suivante = CHOIX.map((_, k) => `<label class="mx-k mx-k${k} mx-suiv" for="mx-c${(k + 1) % N}"></label>`).join('');
export const verdict = (id) => `<span class="mx-vd mx-vd-${id}"><span></span><b></b></span>`;
export const cssVerdict = `.mx-vd{position:absolute;z-index:3;display:flex;align-items:center;gap:11px;background:var(--papier);color:var(--nuit);font-weight:800;font-size:19px;line-height:1.16;padding:8px 16px 8px 8px;min-height:43px;box-shadow:-6px 6px 0 var(--nuit);width:max-content;max-width:430px;pointer-events:none}.mx-vd>span{flex:none;font-style:normal;font-size:.86em;background:var(--lum);padding:6px 9px 7px}.mx-vd>span::before{content:var(--vitrine)}@media (max-width:600px){.mx-vd{max-width:min(290px,78vw)}}.mx-vd b{font-weight:inherit}.mx-vd b::before{content:var(--verdict)}
${USAGES.map((u) => (u.k < 0 ? '' : `${si(u.k, `.mx-vd-${u.id}`)}{background:var(--lum);padding-left:16px}${si(u.k, `.mx-vd-${u.id}>span`)}{padding:0;width:10px;height:10px;border-radius:50%;background:var(--nuit)}${si(u.k, `.mx-vd-${u.id}>span::before`)}{content:""}`)).join('')}
.mx-suiv{position:absolute;inset:0;z-index:4;cursor:pointer}.mx-suiv::after{content:"";position:absolute;right:0;bottom:0;width:34px;height:34px;background:linear-gradient(to top left,var(--coin,var(--papier)) 50%,var(--b76) 50.5%);transition:width .22s,height .22s}.mx-suiv:hover::after{width:58px;height:58px}`;

export const bouton = ([t, h]) => leBouton(riche(t), adresse(h));
