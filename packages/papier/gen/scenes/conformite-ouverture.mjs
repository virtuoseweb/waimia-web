// L'ouverture de /conformite-ia : une case plus grande que les gens. Elle lit la règle, il passe la coche au rouleau, le chat a marché dans la peinture.
import { teinte } from '../../kit-v15/teintes.mjs'; import { chat } from '../../kit-v15/scenes/chat.mjs'; import { nu } from '../../kit-v15/textes.mjs'; import { ht } from '../../kit-v15/lignes.mjs';
import { n, plan, passage, craie, angle, caseAuSol, cap, pattes, peintre, lectrice } from './conformite-sol.mjs';

// la coche, en unités de sol : le petit trait descend, le grand remonte et sort de la case. part : ce qui est déjà peint quand la page s'ouvre
const coche = ({ X, Y, k = 1, cote, haut, bande, A, C, B, e, part, fuite, monte }) => {
  const P = plan(X, Y, { fuite, haut: monte }), [l2, a2] = cap(C, B), c = P.pt(...C), b = P.pt(...B), D = [b[0] - c[0], b[1] - c[1]], t = (a2 + 90) * Math.PI / 180, tr = [Math.cos(t) * e, Math.sin(t) * e], pose = (x) => `<g transform="translate(${C[0]} ${C[1]}) rotate(${n(a2)})">${x}</g>`;
  return { D, c, part, travers: [tr[0] + fuite * tr[1], -monte * tr[1]].map((x) => x * .98), sol: P.dans(`${caseAuSol(cote, haut, bande)}${pose(craie(l2, e))}${angle(A, C, B, e)}${pose(`<g class="cf-long">${passage(l2, e, { graine: 23, sec: 4, manques: 7 })}</g>`)}`) };
};
const scene = ({ classe, vue, o, e, dx, dy, plus = '', avant = '' }) => { const k = coche(o); return `<svg class="cf-sc ${classe}" viewBox="${vue}" aria-hidden="true" focusable="false" style="--dx:${n(k.D[0])}px;--dy:${n(k.D[1])}px;--part:${k.part}">${k.sol}${plus}<g class="cf-va">${peintre({ R: k.c, travers: k.travers, pied: [k.c[0] + dx, k.c[1] + dy], e, r: 15 * e / .86 })}</g>${avant}</svg>`; };

const bureau = (mots) => scene({ classe: 'hs cf-bu', vue: '0 0 1440 800', e: .94, dx: 190, dy: 62,
  o: { X: 706, Y: 752, cote: 486, haut: 486, bande: 42, A: [62, 290], C: [196, 122], B: [372, 660], e: 46, part: .4, fuite: .28, monte: .74 },
  plus: pattes([[884, 704], [812, 744], [716, 772], [622, 768]], { pas: 34, e: 1.08 }), avant: `${lectrice({ x: 1372, y: 772, e: .94, mots })}${chat({ x: 578, y: 777, e: 1.2, sens: -1, pose: 'marche' })}` });
const telephone = () => scene({ classe: 'cf-te', vue: '0 0 390 236', e: .5, dx: 88, dy: 30,
  o: { X: 22, Y: 222, cote: 250, haut: 262, bande: 23, A: [30, 150], C: [98, 62], B: [186, 244], e: 23, part: .5, fuite: .28, monte: .6 },
  avant: chat({ x: 356, y: 226, e: .62, sens: -1 }) });

/** Le titre se coupe à ses deux-points : le sujet en grand, la question en dessous. */
const titre = (h) => { const m = /^(.*?)(?:&nbsp;| ):\s+(.+)$/.exec(h); return m ? `<span class="cf-g">${m[1]}&nbsp;:</span> <span class="cf-q">${m[2]}</span>` : h; };
export function ouvre(m) {
  const D = m.D, R = m.source.reperes || [], faits = m.faits.map((f) => { const [t, d, a] = Array.isArray(f) ? f : ['', f], r = R.find(([mot]) => nu(d).toLowerCase().includes(mot)); return [t || r?.[1] || '', d, a || r?.[2] || '']; });
  const heros = `${m.entete}<section class="heros heros-plein sombre cf-h" id="heros" style="${teinte(m.nom, 'nuit')}"><div class="heros-corps"><div class="heros-texte texte-haut" id="contenu" tabindex="-1">${m.fil}<h1 class="titre">${titre(m.h1)}</h1><p class="lede">${m.lede}</p><div class="ctas">${m.ctas}</div>${m.qui}</div><div class="heros-scene" aria-hidden="true" data-visuel>${bureau(m.source.regles)}${telephone()}</div></div>
<dl class="heros-faits">${faits.map(([t, d, a]) => `<div class="${a ? 'va' : 'seul'}">${t ? `<dt>${t}</dt>` : ''}<dd>${a ? `<a href="${a}">${d}</a>` : d}</dd></div>`).join('')}</dl></section>`;
  return { heros, direct: D ? repond(D) : '', signets: true, affiche: false };
}
/** « Oui. » : le premier mot de la réponse, s'il en est un, se peint en grand. */
const repond = (D) => { const m = /^\s*<p>(Oui|Non)\.\s*/.exec(D.texte); return `<section class="s s-papier cf-rep${m ? '' : ' cf-rep-1'}" id="${D.id}" aria-labelledby="t-${D.id}"><h2 class="titre" id="t-${D.id}">${D.titre}</h2>${m ? `<p class="cf-oui"><b>${m[1]}.</b></p>` : ''}<div class="cf-rt">${m ? D.texte.replace(m[0], '<p>') : D.texte}</div></section>`; };
ouvre.h = () => [560, 520];

export const cssOuverture = `
.cf-h .cf-te{display:none}.cf-h .tg-si .tg-bas{fill:var(--b64)}.cf-h .tg-bas{fill:var(--b52)}/* au repos, sans mouvement : la coche se lit et le peintre est encore dans le cadre */.cf-h{--chat:var(--avant);--repos:.42}
.cf-h .heros-scene{animation-range:0 46vh}.cf-long{transform:scaleX(calc(var(--part)*var(--cf-e) + (1 - var(--part))*var(--p)));transform-origin:0 0}.cf-va{transform:translate(calc(var(--dx)*(var(--part)*var(--cf-e) + (1 - var(--part))*var(--p))),calc(var(--dy)*(var(--part)*var(--cf-e) + (1 - var(--part))*var(--p))))}
@property --cf-e{syntax:'<number>';inherits:true;initial-value:1}
.cf-h h1 span{display:block}.cf-h h1 .cf-q{font-size:.5em;line-height:1.14;letter-spacing:-.008em;margin-top:.44em;text-wrap:balance}.cf-h .heros-texte{--col:min(660px,46vw)}
@media (prefers-reduced-motion:no-preference){.cf-h .cf-sc{animation:cf-peint 1.5s cubic-bezier(.35,.1,.2,1) .3s both}@keyframes cf-peint{from{--cf-e:.06}}}
.cf-rep{display:grid;grid-template-columns:minmax(0,.62fr) minmax(0,1fr);grid-template-rows:auto 1fr;gap:24px clamp(40px,6vw,104px);align-items:start}.cf-rep>*{grid-column:2}.cf-rep h2{font-size:calc(clamp(30px,3.1vw,48px)*var(--ech));line-height:1.06}.cf-rt{display:grid;gap:18px}.cf-rt p:first-of-type{font-size:clamp(19px,1.5vw,22px);line-height:1.5;color:var(--t)}
.cf-rep>.cf-oui{grid-column:1;grid-row:1/3;align-self:center;font-family:var(--titre);font-weight:800;line-height:.8;letter-spacing:-.05em;color:var(--t)}.cf-oui b{display:inline-block;font-size:clamp(120px,16.4vw,262px);padding:.06em .1em .1em 0;background:linear-gradient(var(--lum),var(--lum)) 0 84%/100% .2em no-repeat}
.cf-h .heros-faits dd a{display:inline-block;padding-block:12px;margin-block:-12px}
@media (max-width:900px){.cf-h{--hm:clamp(150px,calc(100svh - 606px),340px)}.cf-h .heros-texte>.lede{font-size:17.500px;line-height:1.45}.cf-h .cf-bu{display:none}.cf-h .cf-te{display:block;position:absolute;left:50%;bottom:0;height:min(100%,60.500vw);width:auto;aspect-ratio:390/236;translate:-50% 0;overflow:visible}.cf-rep{grid-template-columns:minmax(0,1fr);grid-template-rows:none;gap:18px}.cf-rep>*,.cf-rep>.cf-oui{grid-column:1;grid-row:auto}.cf-oui b{font-size:clamp(104px,34vw,200px)}}
/* un téléphone dont la barre du navigateur est ouverte : le premier bouton reste au-dessus de la pliure */
@media (max-width:900px) and (max-height:700px){.cf-h{--hm:clamp(112px,calc(100svh - 552px),150px)}.cf-h .heros-texte>.lede{font-size:16.500px;line-height:1.42;padding-top:12px}.cf-h .heros-texte>.ctas{margin-top:12px}}
`;
