// Les pages du même sujet, rangées par question. La liste vient du site (textes/conformite-ia.mjs) : une page publiée demain s'y range seule.
import { riche } from '../../kit-v15/textes.mjs'; import { titreCourt } from '../../kit-v15/moteur.mjs';
export const bibliotheque = { fond: 'papier', h: [1700, 760], visuel: 0, rend: (s) => `<section class="s s-papier cb" id="${s.id}" aria-labelledby="t-${s.id}"><h2 class="titre" id="t-${s.id}">${riche(s.h2)}</h2><div class="cb-g">${s.groupes.map((g) => `<details open><summary><h3>${riche(g.nom)}</h3></summary><ul>${g.pages.map((p) => `<li><a href="${p.href}">${titreCourt(p.href)}</a></li>`).join('')}</ul></details>`).join('')}</div></section>` };
// au téléphone, un sujet à la fois : la liste entière y ferait deux mètres. Sans script, tout reste ouvert
export const jsSuite = `if(innerWidth<901)document.querySelectorAll('.cb details').forEach((d)=>{d.open=false});`;
export const cssSuite = `
.cb-g{columns:3;column-gap:clamp(28px,3.6vw,56px);margin-top:clamp(28px,5vh,52px)}.cb details{break-inside:avoid;padding-bottom:34px}.cb summary{list-style:none;border-bottom:4px solid var(--encre);padding-bottom:10px}.cb summary::-webkit-details-marker{display:none}.cb h3{font-size:22px}.cb ul{list-style:none;padding:0}.cb li{border-bottom:2px solid var(--trait);line-height:1.35;font-size:18px}.cb li a:not(.btn):not(.carte){display:block;padding:10px 0 11px;color:var(--encre);text-decoration-color:var(--trait)}.cb li a:is(:hover,:focus-visible){text-decoration-color:currentColor}
@media (min-width:901px){.cb summary{pointer-events:none}}
@media (max-width:1100px){.cb-g{columns:2}}
@media (max-width:900px){.cb-g{columns:1;margin-top:20px;border-top:3px solid var(--encre)}.cb details{padding:0}.cb summary{display:flex;justify-content:space-between;align-items:center;gap:20px;min-height:62px;padding:8px 0;border-bottom-width:3px;cursor:pointer}.cb h3{font-size:20px}.cb summary::after{content:"";flex:none;width:20px;height:20px;background:linear-gradient(currentColor,currentColor) 50%/20px 4px no-repeat,linear-gradient(currentColor,currentColor) 50%/4px 20px no-repeat}.cb details[open]>summary::after{rotate:45deg}}
`;
