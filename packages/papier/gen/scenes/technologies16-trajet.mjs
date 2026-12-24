import { TEINTES } from '../../kit-v15/teintes.mjs'; import { svg, bouton } from './technologies16-cabine.mjs'; import { quelqu, doigt } from './technologies16-gens.mjs';
const T1 = TEINTES.bleu.jour, T2 = TEINTES.agents.jour;
const K = [0, 1, 2, 0], FO = ['var(--lum)', T1.fond, T2.fond, 'var(--lum)'], FL = ['var(--tq-be2)', T1.mi, T2.mi, 'var(--tq-be2)'];
const trombone = svg('0 0 64 40', '<path class="tqm-tb" d="M4 8H34L60 8a0 0 0 0 1 0 0V36H4Z"/><path class="tqm-tt" d="M12 17H36M12 26H28"/><path class="tqm-tc" d="M46 28V10a6 6 0 0 0 -12 0V26a9 9 0 0 0 18 0V12"/>', 'tqm-pj');
const main = () => { const d = 'M-52 -15C-150 -22 -260 -27 -420 -31H-1500V31H-420C-260 27 -150 22 -52 15Z'; let z = ''; for (let q = -70; q > -1500; q -= 19) z += `M${q} -40q5 40 0 80h9q5 -40 0 -80Z`;
  return svg('-60 -30 80 60', `<g class="tg tg-metier"><clipPath id="tqm-cm"><path d="${d}"/></clipPath><path class="tg-h" d="${d}"/><g clip-path="url(#tqm-cm)"><path class="tg-n" d="${z}"/></g>${doigt([-44, 4], 0)}</g>`, 'tqm-m'); };
const mot = (b, t, neuf, c = '') => (neuf ? `<${b}${c}>${t}</${b}>` : `<${b}${c} data-t="${t.replace(/"/g, '&quot;')}"></${b}>`), cache = (oui) => (oui ? ' aria-hidden="true"' : '');
const lettre = (n, { champs: C, message: M, resultat: R }) => { const l = (i, t, c = '') => `<div${c}>${mot('dt', C[i], !n)} ${mot('dd', t, !n)}</div>`, w = n === 2;
  return `<div class="tqm tqm-${n}" data-visuel><div class="tqm-f"><dl${cache(n)}>${l(0, M.de)}${l(1, M.objet)}${l(2, M.corps, ' class="tqm-c"')}</dl>${trombone}</div>${n > 1 ? `<div class="tqm-r"${cache(!w)}>${mot('p', R.categorie, w, ' class="tqm-k"')}<p class="tqm-s">${mot('b', R.titre, w)} ${mot('span', R.resume, w)}</p></div><div class="tqm-b">${w ? mot('p', R.brouillon, 1) : `<p aria-hidden="true" data-t="${R.brouillon}"></p><span class="tqm-e" aria-hidden="true">${R.envoyer}</span>${main()}`}</div>` : '<div class="tqm-v" aria-hidden="true"><span></span><span></span><span></span></div>'}</div>`; };
export const trajet = ({ J, ETAGES }) => { const bande = (n, corps) => `<div class="tq-jb tq-jb${n}" data-k="${K[n]}" style="--fo:${FO[n]};--fl:${FL[n]}"><div class="tq-jt">${corps}</div><div class="tq-jp">${lettre(n, J)}</div></div>`;
  const ou = (n, l) => `<span class="tq-jk">${bouton(K[n])}<span>${K[n] ? l : ETAGES[0].nom}</span></span>`, pas = (e, n) => `<h3>${ou(n, e.lieu)} ${e.nom}</h3><p>${e.p}</p>`;
  return `<div class="tq-j" id="trajet"><div class="tq-j0"><h2>${J.h2}</h2><p>${J.intro}</p></div>${J.etapes.map((e, n) => bande(n, pas(e, n))).join('')}${bande(3, `<div class="tq-jo">${ou(3)}${J.sorties.map((s, i) => `<div class="tq-jo${i}"><h3>${s.nom}</h3><p>${s.p}</p></div>`).join('')}</div>`)}</div>`; };
export const cssTrajet = `
.tq-j{--anneau:var(--encre);position:relative;z-index:1;color:var(--encre);background:var(--lum)}
.tq-j0{position:relative;display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:16px clamp(32px,5vw,80px);align-items:end;padding:clamp(48px,7.4vh,80px) var(--marge) clamp(30px,4.6vh,48px);background:var(--champ);color:var(--sur-champ);box-shadow:inset 0 6px 0 var(--nuit),inset 0 14px 0 var(--b45)}.tq-j0 h2{margin:0;max-width:none;color:inherit;font-size:clamp(34px,min(4.6vw,8.6vh),78px);line-height:1;letter-spacing:-.022em;text-wrap:balance}.tq-j0 p{margin:0 0 .3em;font-size:clamp(17px,1.35vw,21px);line-height:1.45;max-width:30em}
.tq-jb{--gp:clamp(32px,5vw,80px);position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 var(--gp);align-items:center;padding:54px var(--marge) 54px;background:var(--fo);overflow:clip}
.tq-jb::before{content:"";position:absolute;inset:0 0 auto;height:22px;background:var(--champ);box-shadow:inset 0 5px 0 var(--nuit),inset 0 -5px 0 var(--b45)}
.tq-jt h3{margin:0;font-size:clamp(30px,3.4vw,56px);line-height:1.02;letter-spacing:-.022em;text-wrap:balance}.tq-jk{display:flex;align-items:center;gap:12px;margin-bottom:14px;font-weight:700;font-family:var(--titre);font-size:clamp(19px,1.6vw,24px);letter-spacing:-.01em;line-height:1}.tq-jt p{margin:16px 0 0;font-size:clamp(18px,1.5vw,23px);line-height:1.42;max-width:25em;text-wrap:pretty}
.tq-jo{display:grid;gap:clamp(24px,4vh,40px)}.tq-jo h3{font-size:clamp(26px,2.5vw,40px)}.tq-jo p{margin-top:10px}
/* la lettre : une feuille, toujours de la même taille, avec sa place pour ce qui viendra */
.tqm{--w:min(500px,100%);--hh:clamp(500px,calc(100vh - 230px),536px);position:relative;justify-self:center;width:var(--w);height:var(--hh);padding:24px 26px;background:var(--papier);color:var(--encre);box-shadow:0 0 0 3px var(--nuit),-12px 14px 0 3px var(--fl);border-radius:4px;font-size:17px;line-height:1.42}
.tqm [data-t]::before{content:attr(data-t)}.tqm-f{position:relative}.tqm dl{margin:0;display:grid;gap:8px}.tqm dl>div{display:flex;gap:10px;align-items:baseline;padding:6px 10px;border-radius:4px}.tqm dt{flex:none;width:74px;color:var(--b45);font-weight:600}.tqm dd{margin:0;font-weight:700}.tqm .tqm-c dd{font-weight:500}
.tqm-pj{position:absolute;right:4px;top:4px;width:64px;overflow:visible}.tqm-tb{fill:var(--b90);stroke:var(--nuit);stroke-width:2.5;stroke-linejoin:round}.tqm-tt{fill:none;stroke:var(--b58);stroke-width:4;stroke-linecap:round}.tqm-tc{fill:none;stroke:var(--nuit);stroke-width:3.5;stroke-linecap:round}
.tqm-v{display:grid;margin-top:16px}.tqm-v span{border:2.5px dashed var(--b76);border-radius:7px;height:102px;margin-top:14px}.tqm-v span:nth-child(1){width:196px;height:43px;margin-top:0;rotate:-3deg}.tqm-v span:nth-child(2){height:48px;margin-top:10px}.tqm-v span:nth-child(3){border-radius:14px 14px 14px 3px}
.tqm:not(.tqm-0) dl>div{background:var(--b90);box-shadow:inset 5px 0 0 var(--champ)}.tqm:not(.tqm-0) .tqm-pj{right:-122px;top:18px;rotate:8deg}
.tqm-r{display:grid;gap:10px;margin-top:16px}.tqm-r p,.tqm-b p{margin:0}.tqm-k{justify-self:start;padding:5px 14px 7px;border:4px solid var(--champ);color:var(--champ);border-radius:7px;font-weight:800;font-size:21px;line-height:1.1;rotate:-3deg}.tqm-s b{color:var(--champ)}
.tqm-b{position:relative;margin-top:14px;padding:14px 16px 16px;background:var(--m-agents);border-radius:14px 14px 14px 3px}
.tqm-3 .tqm-b{margin:18px -14px 0;padding:18px 20px 20px;background:var(--papier);border-radius:10px;box-shadow:0 0 0 3px var(--nuit),-8px 9px 0 3px var(--b76)}.tqm-e{display:inline-block;margin-top:14px;padding:9px 26px 11px;background:var(--champ);color:var(--papier);border-radius:22px;font-weight:700}.tqm-m{position:absolute;left:118px;bottom:-9px;width:80px;overflow:visible;scale:-1 1}.tqm-m :is(.tg-h,.tg-p){stroke:var(--nuit);stroke-width:3;stroke-linejoin:round}
@media (max-width:900px){
.tq-j0{display:block;padding:32px var(--marge) 20px}.tq-j0 h2{font-size:clamp(28px,8.1vw,54px);line-height:1.03}.tq-j0 p{margin-top:10px;font-size:16px;line-height:1.42}
.tq-jb{display:flex;flex-direction:column;align-items:stretch;padding:28px var(--marge) 24px}.tq-jp{display:contents}.tq-jb::before{height:12px;box-shadow:inset 0 3px 0 var(--nuit),inset 0 -3px 0 var(--b45)}.tq-jt h3{font-size:25px;line-height:1.08}.tq-jk{margin:0 0 7px;font-size:16px;gap:11px;--tb:36px}.tq-jt>h3{display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:11px;align-items:end}.tq-jt>h3 .tq-jk{display:contents}.tq-jt>h3 .tq-jk>span:last-child{font-size:16px;line-height:1.15}.tq-jt>h3 .tq-b{--tb:46px;grid-row:1/3;align-self:center}.tq-jt p{margin-top:7px;font-size:16px;line-height:1.42}
/* à chaque étage, seulement le morceau que cet étage change : la lettre entière, puis ce que l'on en garde, puis ce que Claude y ajoute, puis le brouillon et la main */
.tqm{--w:100%;height:auto;min-height:0;margin-top:14px;padding:10px 8px 11px;font-size:16px;line-height:1.36;box-shadow:0 0 0 3px var(--nuit),-6px 7px 0 3px var(--fl)}.tqm dl{gap:2px}.tqm dl>div{padding:4px 8px}
.tqm:is(.tqm-2,.tqm-3)>.tqm-f,.tqm-3>.tqm-r,.tqm-v{display:none}
.tqm-1{width:calc(100% - 92px)}.tqm.tqm-1 .tqm-pj{right:-92px;top:-3px;rotate:7deg}.tqm-1 dl{display:flex;gap:6px}.tqm.tqm-1 dl>div{flex:1 1 auto;padding:7px 8px 8px 12px}.tqm-1 dt{width:auto;color:var(--encre);font-weight:700}.tqm-1 dd{display:none}
.tqm-r{margin-top:0;padding:6px 8px 0;gap:8px}.tqm-k{font-size:19px;padding:4px 12px 6px}.tqm-b{margin-top:10px;padding:11px 14px 13px}
.tqm-3.tqm{padding:0;background:none;box-shadow:none}.tqm-3 .tqm-b{margin:0;padding:14px 16px 16px;box-shadow:0 0 0 3px var(--nuit),-6px 7px 0 3px var(--b76)}.tqm-e{margin-top:11px}
.tq-jb3 .tq-jt,.tq-jb3 .tq-jo{display:contents}.tq-jb3 .tq-jk{order:0}.tq-jo0{order:1}.tqm-3{order:2}.tq-jo1{order:3;margin-top:22px}
}
/* ── la lettre ne bouge pas de l'écran : chaque bande porte la sienne au même endroit, dans son état, et n'en montre que ce qu'elle contient. La dalle qui passe fait le reste */
@media (min-width:901px) and (min-height:640px) and (max-height:1600px) and (prefers-reduced-motion:no-preference){
.tq-jb{height:74vh;align-items:start;padding-block:0}.tq-jb3{height:90vh}
.tq-jp{position:absolute;inset:-100vh auto;left:calc(75% - var(--marge)/2 + var(--gp)/4 - 250px);width:500px}.tqm{position:sticky;top:calc(56px + (100vh - 56px - var(--so) - var(--hh))/2);width:500px}
.tq-jt{position:sticky;top:calc(56px + (100vh - 56px - var(--so))/2 - 130px);margin:calc(20vh - 40px) 0 calc(16vh - 40px)}.tq-jb3 .tq-jt{top:calc(56px + (100vh - 56px - var(--so))/2 - 180px)}
}
/* grand écran : la lettre et la phrase grandissent avec l'étage */
@media (min-width:1800px) and (min-height:960px){.tqm{scale:1.18}.tq-jt h3{font-size:64px}.tq-jt p{font-size:26px}.tq-jk{font-size:27px;margin-bottom:20px}.tq-jo h3{font-size:46px}}
@media (min-width:2300px) and (min-height:1200px){.tqm{scale:1.4}.tq-jt h3{font-size:72px}.tq-jt p{font-size:28px}.tq-jo h3{font-size:54px}}
`;
