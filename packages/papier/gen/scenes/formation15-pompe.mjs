import { teinte } from '../../kit-v15/teintes.mjs'; import { F, T, veloSeul } from './formation15-gens.mjs'; import { ombre, paves, briques } from './formation15-cour.mjs';

const ARCHE = 'M0 244V112C0 46 50 0 114 0H306C370 0 420 46 420 112V244Z';
const pompe = `${ombre(66, 214, 44, 6)}<g class="ve-tige">${T('b76', 'M66 128V92', 5)}${T('p', 'M38 88H94', 11)}</g>${F('b64', 'M57 122H75V204H57Z')}${F('b76', 'M57 122H63V204H57Z')}${F('b90', 'M53 116H79V126H53Z')}${T('n', 'M78 200C98 218 110 220 118 208S124 196 131 192', 4.500)}${F('n', 'M34 214L42 203H90L98 214Z')}<circle class="ve-n" cx="66" cy="190" r="17"/><circle class="ve-p" cx="66" cy="190" r="12.500"/><g class="ve-aig">${T('n', 'M66 192V182', 3)}</g>`;
export const FIGURE = `<svg class="ve-gonf" style="${teinte('conseil', 'jour')}" viewBox="0 0 420 244" aria-hidden="true" focusable="false"><clipPath id="ve-gc"><path d="${ARCHE}"/></clipPath><g clip-path="url(#ve-gc)">${F('ch', 'M0 0H420V166H0Z')}${briques(300, 34, [[0, 0], [52, 0, 40], [-24, 20, 50], [32, 20]])}${F('c1', 'M0 160H420V168H0Z')}${F('h2', 'M0 168H420V244H0Z')}<g transform="translate(0 -388)">${paves({ de: 562, a: 660, x0: -40, x1: 460, cx: 210, fin: .8 })}</g>${ombre(250, 214, 150, 8)}<g transform="translate(244 213) scale(.84)">${veloSeul({ cadre: 'ecole', c: 'vi' })}</g>${pompe}</g></svg>`;
export const avecPompe = (html) => (/class="[^"]*\bquestions\b/.test(html) && !/q-image/.test(html) ? html.replace(/(<div class="q-tete">[\s\S]*?)(<\/div><div class="qr">)/, (x, a, b) => a + FIGURE + b).replace(/<summary>[\s\S]*?<\/summary>/g, (x) => x.replace(/[\wÀ-ÿ]+[-\u2011]t[-\u2011](?:ils?|elles?|on)(?![\wÀ-ÿ])/g, '<span class="ve-nc">$&</span>')) : html);
export const cssPompe = `
.ve-gonf{display:block;width:min(100%,410px);height:auto;margin-top:clamp(6px,1.6vh,16px)}
.ve-tige,.ve-aig{transform-box:view-box}.ve-aig{transform-origin:66px 192px;rotate:58deg}
@media (max-width:900px){.ve-gonf{width:min(100%,460px);margin-top:2px}}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
.questions:has(.ve-gonf){view-timeline:--ve-gq block}
.ve-tige{animation:ve-pompe linear both;animation-timeline:--ve-gq;animation-range:entry 40% cover 58%}@keyframes ve-pompe{0%,25%,50%,75%,100%{translate:0 0}12.500%,37.500%,62.500%,87.500%{translate:0 30px}}
.ve-aig{animation:ve-aig linear both;animation-timeline:--ve-gq;animation-range:entry 40% cover 58%}@keyframes ve-aig{from{rotate:-62deg}to{rotate:58deg}}
@media (max-width:900px){.ve-tige,.ve-aig{animation-range:entry 10% cover 34%}}
}}
`;
