import { riche } from '../../kit-v15/textes.mjs';
import { feuille, papierDe, soude, plaque } from './landing16-meuble.mjs';
import { fondTiroir, ton } from './landing16-scenes.mjs';
const PARAPHE = '<svg class="lt-pa-d" viewBox="0 0 120 70" width="120" height="70" aria-hidden="true" focusable="false"><path pathLength="1" d="M6 46C20 4 34 4 30 34C28 56 14 58 18 40C24 18 50 20 46 40C44 52 54 50 60 38C66 24 74 26 70 40C68 50 80 48 88 36C94 28 102 30 114 24"/><path pathLength="1" d="M20 62C46 54 74 54 106 58"/></svg>';
const genre = (c) => (/service/i.test(c) ? 's' : /test/i.test(c) ? 't' : 'm');

export const choix = (s, o) => {
  const { id, premier, attr } = o, k = s.liste.length, nom = premier ? 'tache' : `tache-${o.rang}`, r = (i) => `lt-${premier ? 'r' : `q${o.rang}-`}${i}`, dit = riche(s.invitation || s.h2 || s.titre), pa = ([a, b], c = '') => `<div class="lt-pa"><div>${a ? `<h3>${riche(a)}</h3>` : ''}<p>${riche(b)}</p></div>${c}</div>`;
  const L = s.liste.map((c, i) => ({ ...c, p: papierDe(c.t, i), parts: (c.lignes || [['', c.d], ['', c.remede]]).filter((x) => x[1]) }));
  const papier = (c, i, cl) => `<svg class="${cl}" viewBox="0 28 100 108" width="100" height="108" aria-hidden="true" focusable="false">${feuille({ x: 0, y: 0, ...c.p, mot: '', ton: ton(i), om: 0 })}</svg>`;
  return `<div class="lt-bo sombre lt-fe-b" style="${o.bois}"><div class="lt-fe-h"><h2 class="titre" id="t-${id}">${soude(riche(s.h2 || s.titre))}</h2><div class="lt-fe-d">${s.intro ? s.intro.split('\n\n').map((p) => `<p>${riche(p)}</p>`).join('') : ''}${s.invitation ? `<p class="lt-dit" aria-hidden="true">${dit}</p>` : ''}</div></div>
<div class="lt-tir" data-visuel style="--k:${k}">${fondTiroir()}<fieldset class="lt-ff${premier ? ' lt-ff1' : ''}"><legend class="lt-lu">${dit}</legend>
${L.map((c, i) => { const [g, v] = [c.parts.filter((_, j) => j % 2 === 0), c.parts.filter((_, j) => j % 2)]; return `<div class="lt-fi lt-fi-${ton(i)}" data-i="${i}" style="--i:${i}"><label><input type="radio" name="${nom}" value="${attr(c.t)}" id="${r(i)}"${premier ? ' form="f-formulaire"' : ''}><span class="lt-fi-t">${riche(c.t)}</span>${c.cachet ? `<span class="lt-cac lt-cac-${genre(c.cachet)}">${riche(c.cachet)}</span>` : ''}${papier(c, i, 'lt-fi-s')}</label>
<div class="lt-res${v.length ? '' : ' lt-res-1'}"><div class="lt-mo lt-mo0">${g.map((x, j) => pa(x, j ? '' : papier(c, i, 'lt-pa-m'))).join('')}</div>${v.length ? `<div class="lt-mo lt-mo1">${v.map((x, j) => pa(x, j ? '' : PARAPHE)).join('')}</div>` : ''}</div></div>`; }).join('\n')}
${s.boutons?.length ? `<div class="lt-va"><a class="btn" href="${s.boutons[0][1]}">${riche(s.boutons[0][0])}</a>${s.mention ? `<p>${riche(s.mention)}</p>` : ''}</div>` : ''}</fieldset>
<div class="lt-levre lt-f" aria-hidden="true">${plaque(o.mot)}</div></div></div>${s.note ? `<div class="lt-note">${s.note.split('\n\n').map((p) => `<p>${riche(p)}</p>`).join('')}</div>` : ''}`;
};

const I = [0, 1, 2, 3, 4, 5, 6, 7];
const DENTS = [0, 9, 3, 13, 5, 11, 1, 12, 6, 14, 2, 10, 4], dent = (f) => DENTS.map((d, i) => f(d, +(i * 100 / (DENTS.length - 1)).toFixed(1)));
export const cssChoix = `
/* ── le choix */
.lt-s.lt-fe{padding:0}.lt-fe .lt-note{margin:0 var(--marge) 0 calc(var(--marge) + var(--col));padding-block:clamp(28px,4.4svh,42px)}
.lt-fe-b{position:relative;z-index:2;background:var(--creux)}
.lt-fe-h{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,2.75fr) minmax(0,1fr);gap:0 44px;align-items:end;padding:clamp(34px,5.4svh,56px) var(--marge) clamp(24px,3.6svh,34px);background:var(--bois);box-shadow:inset 0 3px 0 var(--h3),inset 0 -5px 0 var(--h1)}
.lt-fe-h::before{content:"";position:absolute;inset:14px 16px 10px;border:2px solid var(--filet);opacity:.5;pointer-events:none}
@media (min-width:901px){.lt-s .lt-fe-h .titre{font-size:calc(clamp(32px,min(3.5vw,5.8svh),50px)*var(--ech))}}
.lt-fe-d{position:relative;font-size:19px;line-height:1.5}.lt-fe-d p{color:var(--t2)}.lt-s .lt-dit{font-weight:700;font-size:clamp(20px,1.65vw,24px);line-height:1.28;letter-spacing:-.01em;color:var(--t)}
.lt-tir{--off:26px;--bande:120px;--zone:clamp(372px,52svh,480px);--fh:104px;--g:14px;position:relative;box-shadow:inset 0 16px 0 var(--trou)}
.lt-fd{position:absolute;left:0;right:0;top:0;width:100%;height:var(--zone);opacity:.62}
.lt-ff{position:relative;box-sizing:border-box;display:grid;grid-template-columns:repeat(var(--k),minmax(0,1fr));gap:0 var(--g);margin:0;padding:0 var(--marge);border:0;min-width:0;height:var(--zone)}
.lt-fi{display:contents;--fo:var(--papier)}.lt-fi-b{--fo:var(--b90)}.lt-fi-c{--fo:var(--lum)}.lt-fi-d{--fo:var(--m-agents)}
.lt-fi label{position:relative;z-index:1;box-sizing:border-box;display:grid;grid-template-rows:auto auto minmax(0,1fr);align-content:start;height:calc(var(--zone) - var(--off) + 12px);margin-top:var(--off);overflow:clip;overflow-clip-margin:14px;cursor:pointer;color:var(--encre);background:var(--fo);box-shadow:-9px 10px 0 var(--avant);translate:0 calc(var(--dy,0)*1px);rotate:var(--ro,0deg);transition:translate .28s cubic-bezier(.3,1.5,.5,1),rotate .28s}
.lt-fi:nth-of-type(5n+1) label{--dy:8;--ro:.7deg}.lt-fi:nth-of-type(5n+2) label{--dy:24;--ro:-1.1deg}.lt-fi:nth-of-type(5n+3) label{--dy:4;--ro:.9deg}.lt-fi:nth-of-type(5n+4) label{--dy:26;--ro:-.8deg}.lt-fi:nth-of-type(5n) label{--dy:12;--ro:1.2deg}
.lt-fi label:hover{--dy:-8!important}
.lt-fi input{position:absolute;z-index:3;top:14px;right:14px;width:30px;height:30px;margin:0;appearance:none;border:2.5px solid var(--encre);border-radius:50%;background:var(--papier);cursor:pointer}
.lt-fi label:hover input:not(:checked){background:var(--encre);box-shadow:inset 0 0 0 7px var(--papier)}
.lt-fi input:checked{border-width:9px}.lt-fi input:focus-visible{outline:0;border-radius:50%!important}
.lt-fi label:has(input:focus-visible){outline:4px solid var(--papier);outline-offset:4px}.lt-doigt .lt-fi label{outline:0!important}
.lt-fi-t{padding:14px 50px 0 clamp(12px,1.25vw,18px);min-height:46px;font-weight:800;font-size:clamp(17px,1.4vw,21px);line-height:1.12;letter-spacing:-.012em;text-wrap:balance}
.lt-cac{justify-self:start;margin:9px 0 0 clamp(12px,1.25vw,18px);padding:4px clamp(7px,.76vw,11px) 5px;white-space:nowrap;border:2px solid var(--encre);font-weight:700;font-size:16px;line-height:1.2;color:var(--encre)}
.lt-cac-s{background:var(--champ);border-color:var(--champ);color:var(--papier)}.lt-cac-t{border-width:2px 2px 2px 9px}
.lt-fi-s{display:block;margin-top:18px;width:100%;height:auto;aspect-ratio:100/108;overflow:hidden}.lt-fi-s .lf-f,.lt-pa-m .lf-f{fill:none}
/* la feuille ouverte : elle part de sa colonne et prend toute la largeur ; son titre lui sert d'onglet */
.lt-res{position:absolute;z-index:2;left:var(--marge);right:var(--marge);top:calc(var(--off) + var(--bande));height:calc(var(--zone) - var(--off) - var(--bande) + 6px);display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);background:var(--trou);box-shadow:0 -6px 0 var(--trou),-9px 10px 0 var(--trou);color:var(--encre);visibility:hidden;clip-path:inset(0 calc((100% + var(--g))*(var(--k) - 1 - var(--i))/var(--k)) 0 calc((100% + var(--g))*var(--i)/var(--k)))}
.lt-mo{display:grid;align-content:space-evenly;gap:12px;padding:18px 30px 22px 26px;background:var(--fo)}.lt-mo1{background:var(--papier);padding:18px 28px 22px 38px;margin-left:-4px}
.lt-mo0{clip-path:polygon(0 0,${dent((d, y) => `calc(100% - ${d}px) ${y}%`).join(',')},0 100%)}
.lt-mo1{clip-path:polygon(100% 0,100% 100%,${dent((d, y) => `${14 - d}px ${y}%`).reverse().join(',')})}
.lt-res-1{grid-template-columns:minmax(0,1fr)}.lt-res-1 .lt-mo0{clip-path:none}
.lt-pa{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 20px;align-items:start}
.lt-s .lt-pa h3{font-size:clamp(19px,1.6vw,23px);line-height:1.2;margin-bottom:5px}.lt-s .lt-pa p{font-size:clamp(17px,1.4vw,20px);line-height:1.42;color:var(--encre);text-wrap:pretty}
.lt-pa-m{width:clamp(74px,7vw,100px);height:auto;margin:2px 12px 0 0}
.lt-pa-d{width:clamp(104px,9.6vw,138px);height:auto}.lt-pa-d path{fill:none;stroke:var(--champ);stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
/* un contenu qui n'a qu'une phrase par feuille : elle se lit en grand, son dessin aussi */
@media (min-width:1261px){.lt-res-1 .lt-mo0{padding:22px clamp(40px,6vw,96px) 26px 40px}.lt-res-1 .lt-pa{align-items:center;gap:0 48px}.lt-s .lt-res-1 .lt-pa p{font-size:clamp(22px,2.1vw,30px);line-height:1.3;font-weight:600;letter-spacing:-.012em;max-width:23em}.lt-res-1 .lt-pa-m{width:clamp(130px,12.5vw,180px)}}
.lt-ff:has(input:checked) .lt-fi label{--dy:5;--ro:0deg}.lt-ff:has(input:checked) .lt-fi label:not(:has(input:checked)):hover{--dy:-7!important}
.lt-fi:has(input:checked) label{--dy:-10!important;z-index:3;clip-path:inset(-14px -4px calc(100% - var(--bande) - 12px) -14px)}
.lt-fi:has(input:checked) .lt-fi-s{opacity:0}
.lt-fi:has(input:checked) .lt-res{visibility:visible;clip-path:inset(-6px -4px -4px -20px)}
/* la façade du tiroir : vide tant que l'on n'a rien pris, puis le bouton */
.lt-levre{z-index:3;min-height:var(--fh);display:grid;align-items:center;padding:12px var(--marge);background:var(--bois-2);box-shadow:inset 0 4px 0 var(--bord),0 14px 0 var(--trou)}
.lt-levre::before{inset:11px -20px;border-color:var(--objet-2)}
.lt-va{position:absolute;z-index:4;top:100%;left:calc(var(--marge) + var(--col));right:var(--marge);min-height:var(--fh);display:flex;gap:10px 26px;align-items:center;visibility:hidden}
.lt-ff:has(input:checked) .lt-va{visibility:visible}
.lt-va .btn{flex:none}.lt-s .lt-va p{font-size:18px;line-height:1.4;color:var(--t);max-width:40em}
@media (min-width:1261px){.lt-fe-b{padding-bottom:14px}}
/* portable de 1280 : le cachet le plus long garde, à droite, la marge qu'il a à gauche */
@media (min-width:1261px) and (max-width:1360px){.lt-cac{padding-inline:6px;letter-spacing:-.018em}}
@media (max-width:1260px){
.lt-fe-h{display:block;padding-block:36px 24px}.lt-fe-d{margin-top:14px}
.lt-tir{--marge-f:14px;padding:22px 0 0}
.lt-fd,.lt-fi-s,.lt-pa-m{display:none}
.lt-ff{display:flex;flex-direction:column;height:auto;padding:0 14px;overflow-anchor:none}
.lt-fi{display:block;order:calc(var(--i)*2);position:relative}
.lt-fi label,.lt-fi:nth-of-type(n) label{--dy:0;--ro:0deg;height:auto;min-height:84px;margin:0;grid-template-rows:auto auto;align-content:center;padding:10px 0 12px;overflow:visible;box-shadow:0 -6px 0 var(--avant)}
.lt-fi label:hover,.lt-fi:has(input:checked) label{--dy:0!important;clip-path:none}
.lt-fi input{top:50%;right:18px;margin-top:-15px}.lt-fi label:has(input:focus-visible){outline-color:var(--champ);outline-offset:-4px}
.lt-fi-t{padding:0 64px 0 18px;min-height:0;font-size:19px;line-height:1.16}.lt-cac{margin:7px 0 0 18px;padding:2px 10px 3px}
.lt-res{position:relative;left:auto;right:auto;top:auto;height:auto;display:none;clip-path:none;box-shadow:none}
.lt-fi:has(input:checked) .lt-res{display:grid;margin-top:-1px;clip-path:none}
.lt-va{position:static;order:calc(var(--ci,0)*2 + 1);min-height:0;display:none;padding:16px 4px 26px}.lt-ff:has(input:checked) .lt-va{display:grid;gap:10px}.lt-va .btn{width:100%}.lt-s .lt-va p{font-size:17px}
${I.map((i) => `.lt-ff:has(.lt-fi[data-i="${i}"] input:checked){--ci:${i}}`).join('')}
.lt-levre{min-height:58px;padding:10px var(--marge)}.lt-levre .lt-pl .lt-co{display:none}
}
@media (max-width:900px){.lt-fe-h::before{inset:12px -20px 9px}}
@media (min-width:701px) and (max-width:1260px){.lt-ff:has(input:checked) .lt-va{display:flex;gap:10px 22px;padding:18px 18px 28px}.lt-va .btn{width:auto}}
@media (max-width:700px){
.lt-res{grid-template-columns:minmax(0,1fr)}
.lt-mo{gap:14px;padding:4px 18px 24px}.lt-mo1{margin:-6px 0 0;padding:22px 18px 18px}
.lt-mo0{clip-path:polygon(0 0,100% 0,${dent((d, x) => `${100 - x}% calc(100% - ${d}px)`).join(',')})}
.lt-mo1{clip-path:polygon(0 100%,${dent((d, x) => `${x}% ${14 - DENTS[Math.round((100 - x) / 100 * (DENTS.length - 1))]}px`).join(',')},100% 100%)}
.lt-res-1 .lt-mo0{clip-path:none}
.lt-s .lt-pa h3{font-size:19px;margin-bottom:3px}.lt-s .lt-pa p{font-size:17px}.lt-pa-d{width:88px;height:52px}
}
`;
