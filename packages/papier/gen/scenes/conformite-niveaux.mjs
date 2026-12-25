// Les quatre niveaux de risque de l'AI Act : la route du calendrier continue, et ce qu'on y trouve en travers dit ce qu'on a le droit de faire.
import { teinte } from '../../kit-v15/teintes.mjs'; import { riche, nu } from '../../kit-v15/textes.mjs'; import { chat } from '../../kit-v15/scenes/chat.mjs';
import { figure } from './tarifs16-gens.mjs';
const B = (x, y, l, pas = 34) => { let d = ''; for (let i = 0; i * pas < l; i += 2) d += `M${x + i * pas} ${y - 9}h${Math.min(pas, l - i * pas)}v18h${-Math.min(pas, l - i * pas)}Z`; return `<path class="cn-b" d="M${x} ${y - 9}h${l}v18h${-l}Z"/><path class="cn-j" d="${d}"/>`; };
const poteau = (x, y, h) => `<path class="cn-om" d="M${x - 20} ${y + 4}h34v8h-34Z"/><path class="cn-n" d="M${x - 11} ${y}V${y - h}a11 11 0 0 1 22 0V${y}Z"/><circle class="cn-l" cx="${x}" cy="${y - h + 2}" r="6"/>`;
const dessins = {
  ferme: `<path class="cn-om" d="M28 158H214v9H20Z"/>${poteau(26, 158, 92)}${B(26, 92, 184)}<path class="cn-n" d="M199 82h12V158h-12Z"/>`,
  garde: `${poteau(206, 158, 92)}<g class="cn-leve">${B(26, 92, 180)}</g>${figure({ qui: 'cliente', x: 58, y: 160, e: .5, s: 1, air: 'lit', b: [0, -140], p: 2, incline: 5, pa: [18, 0], pr: [-18, 0], ma: [52, -168], mr: [40, -150], ga1: 'poing', gr1: 'poing', objet: '<g transform="translate(34 -208) rotate(8)"><path class="cn-n" d="M0 0H56V74H0Z"/><path class="cn-p" d="M5 6H51V69H5Z"/><path class="cn-t" d="M12 20l5 5l9 -10M12 38l5 5l9 -10M12 56l5 5l9 -10M32 21h13M32 39h13M32 57h13"/></g>' })}`,
  signale: `<path class="cn-om" d="M92 160h40v8H86Z"/><path class="cn-n" d="M112 74h12V160h-12Z"/><path class="cn-n" d="M44 14H192a10 10 0 0 1 10 10V78a10 10 0 0 1 -10 10H92L70 108V88H44a10 10 0 0 1 -10 -10V24a10 10 0 0 1 10 -10Z"/><path class="cn-p" d="M46 21H190a5 5 0 0 1 5 5V76a5 5 0 0 1 -5 5H88L77 92V81H46a5 5 0 0 1 -5 -5V26a5 5 0 0 1 5 -5Z"/><text class="cn-x" x="118" y="59">Assistant IA</text><path class="cn-t cn-tt" d="M66 40H170M66 62H134"/>`,
  libre: `<path class="cn-fl" d="M104 6h28V84h26L118 134L78 84h26Z"/>${chat({ x: 52, y: 150, e: .78 })}`,
};
// un niveau dit son nom avant les deux-points, puis ce qu'il permet
const LEQUEL = [[/inacceptable/i, 'ferme'], [/haut risque/i, 'garde'], [/transparence/i, 'signale'], [/minimal/i, 'libre']];
const maj = (t) => t.charAt(0).toUpperCase() + t.slice(1);
export const niveaux = { fond: 'T', h: [1500, 1500], rend: (s, { nom, paras }) => {
  const k = s.corps.findIndex((b) => b.puces), avant = s.corps.slice(0, k).filter((b) => b.p), apres = s.corps.slice(k + 1).filter((b) => b.p);
  return `<section class="s s-teinte cf-voie cf-cat" id="${s.id}" aria-labelledby="t-${s.id}" style="${teinte(nom, 'jour')}" data-visuel><div class="cf-ct"><div class="cf-dit"><h2 class="titre" id="t-${s.id}">${riche(s.h2)}</h2>${avant.map((b) => paras(b.p)).join('')}</div></div>
<ul class="cn">${s.corps[k].puces.map((x) => { const [, t, d] = /^\*{0,2}(.+?)\*{0,2} : (.+)$/s.exec(x) || [0, '', x], q = LEQUEL.find(([r]) => r.test(t))?.[1]; return `<li><p class="cn-nom"><b>${riche(t)}</b>${t ? '&nbsp;:' : ''}</p><span class="cn-i" aria-hidden="true">${q ? `<svg viewBox="0 0 236 172" focusable="false">${dessins[q]}</svg>` : ''}</span><div class="cf-dit">${paras(maj(d))}</div></li>`; }).join('')}</ul>
<div class="cf-ct cn-fin"><div class="cf-dit">${apres.map((b) => paras(b.p)).join('')}</div></div></section>`; } };
export const cssNiveaux = `
.cf-cat{--route:var(--mi);--ligne:var(--papier)}.cn{list-style:none;padding:0;display:grid}.cn>li{display:grid;grid-template-columns:var(--col);column-gap:var(--gx);align-items:center;min-height:212px;position:relative}.cn>li+li::before{content:"";position:absolute;top:0;left:calc(var(--rx) - var(--marge) + var(--rl) + var(--gx));right:0;height:3px;background:var(--sol-s)}
.cn-nom{grid-column:1;grid-row:1;text-align:right;font-family:var(--titre);font-weight:800;font-size:clamp(23px,2.1vw,32px);line-height:1.08;letter-spacing:-.018em;color:var(--t)!important;text-wrap:balance}.cn-i{grid-column:2;grid-row:1;display:block}.cn-i svg{display:block;width:100%;height:auto;overflow:visible}.cn>li>.cf-dit{grid-column:3;grid-row:1;padding-block:24px}.cn>li>.cf-dit p{font-size:20px;color:var(--t)}
.cn-n{fill:var(--nuit)}.cn-j{fill:var(--detail)}.cn-b{fill:var(--nuit)}.cn-l{fill:var(--detail)}.cn-p{fill:var(--papier)}.cn-om{fill:var(--nuit);opacity:.2}.cn-t{fill:none;stroke:var(--champ);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}.cn-x{fill:var(--nuit);font-family:var(--titre);font-weight:800;font-size:23px;text-anchor:middle;letter-spacing:-.02em}.cn-fl{fill:var(--papier)}.cn-tt{display:none}
.cn-leve{transform-origin:206px 92px;transform:rotate(calc(var(--lv,1)*52deg))}@property --lv{syntax:'<number>';inherits:true;initial-value:1}
.cn-fin{padding-block:clamp(26px,4vh,44px) clamp(70px,12vh,124px)!important}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){.cn>li{animation:cn-leve linear both;animation-timeline:view(block);animation-range:cover 34% cover 56%}@keyframes cn-leve{from{--lv:0}to{--lv:1}}}}
@media (max-width:900px){.cn>li{min-height:0;align-items:start;padding-block:16px;row-gap:4px}.cn-nom{grid-column:2;text-align:left;font-size:22px}.cn-i{grid-column:1;grid-row:1/3;margin:2px -12px 0}.cn>li>.cf-dit{grid-column:2;grid-row:2;padding-block:0}.cn>li>.cf-dit p{font-size:18px}.cn-x{display:none}.cn-tt{display:block;stroke-width:12}}
`;
