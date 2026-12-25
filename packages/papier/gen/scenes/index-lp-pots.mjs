// /lp, la suite : « En bref ». La plante du meuble a été rempotée : un pot par chiffre, sur une étagère. Le chiffre est écrit sur le pot.
import { riche, nu } from '../../kit-v15/textes.mjs'; import { feuilleDe } from './index-lp-meuble.mjs';
// quatre plantes, la base du pot à l'origine : [attache x, y, angle, longueur, largeur, ton, pli]
const PLANTES = [
  { f: [[-22, 4, -64, 92, 26, 'c', 30], [22, 4, 62, 96, 26, 'b', -30], [-14, 2, -38, 118, 28, 'a', 24], [16, 2, 36, 112, 28, 'c', -24], [-4, 0, -12, 128, 30, 'b', 16], [8, 0, 14, 120, 28, 'a', -16]] },
  { tige: 'M-6 4C-12 -50 -4 -96 -20 -150M8 4C16 -36 30 -66 34 -104', f: [[-10, -44, -70, 92, 48, 'b', 40], [-9, -84, 48, 84, 44, 'c', -46], [-18, -132, -58, 86, 46, 'a', 44], [-20, -148, 8, 92, 48, 'b', -30], [22, -54, 78, 88, 46, 'a', -40], [34, -102, 34, 96, 50, 'c', -44]] },
  { f: [[-16, 2, -74, 122, 62, 'b', 34], [16, 2, 74, 126, 62, 'c', -34], [-10, 0, -40, 150, 72, 'c', 28], [10, 0, 42, 146, 70, 'a', -28], [0, -2, 2, 168, 78, 'b', 18]] },
  { tige: 'M0 4C-4 -70 4 -130 0 -196', f: [[-2, -40, -58, 100, 50, 'a', 42], [-1, -70, 56, 104, 52, 'b', -42], [1, -110, -54, 96, 48, 'c', 42], [2, -140, 52, 92, 46, 'a', -42], [0, -180, -38, 84, 42, 'b', 40], [0, -194, 20, 88, 42, 'c', -36]] },
];
const plante = (i) => { const p = PLANTES[i % 4]; return `<svg class="lx-pt" viewBox="-150 -290 300 300" width="300" height="300" aria-hidden="true" focusable="false">${p.tige ? `<path class="po-t" d="${p.tige}"/>` : '<path class="po-m" d="M-34 8C-28 -14 28 -14 34 8Z"/>'}${p.f.map(feuilleDe).join('')}</svg>`; };
const corpsDe = (v) => { const l = nu(v).length; return l > 9 ? 'va-3' : l > 6 ? 'va-2' : 'va-1'; };
export const pots = { fond: ['papier', 'pale'], h: [760, 640], visuel: 1, rend: (s, { passe } = {}) => `<section class="s s-papier lx-br" id="${s.id}" aria-labelledby="t-${s.id}"><h2 class="titre" id="t-${s.id}">${riche(s.h2)}</h2><ul class="lx-bl">${s.liste.map((x, i) => `<li><div class="lx-ve" data-visuel>${plante(i)}<p class="lx-va ${corpsDe(riche(x.valeur))}"><b>${riche(x.valeur)}</b></p></div><p class="lx-tx2">${riche(x.texte)}</p></li>`).join('')}</ul></section>` };
export const cssPots = `
/* les couleurs des dossiers clients, d'ordinaire posées par les papiers épinglés */
.page{--ch-auto:var(--b76);--ch-agents:var(--m-agents);--ch-apps:var(--m-apps);--ch-sites:var(--m-sites)}.page .dos-d{text-wrap:balance}
.lx-br{overflow:clip;padding-block:clamp(56px,9svh,96px) clamp(60px,9svh,96px)!important}
.lx-bl{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 clamp(18px,2.4vw,40px)}.lx-br .lx-bl{margin-top:-10px}
.lx-bl li{display:grid;grid-row:span 2;grid-template-rows:subgrid;min-width:0;view-timeline:--lx-b block}
/* l'étagère : chaque pot tire la même planche, d'un bord à l'autre de l'écran */
.lx-ve{position:relative;align-self:end;display:grid;justify-items:center;padding-bottom:20px}.lx-ve::before{content:"";position:absolute;inset:auto -100vw 0;height:20px;background:var(--champ);box-shadow:inset 0 5px 0 var(--b64),0 12px 0 var(--b90)}
.lx-pt{display:block;width:min(100%,300px);height:auto;margin-bottom:-4px;overflow:visible}.lx-pt .po-f{transform:rotate(calc((1 - var(--p))*var(--pl))) scale(calc(.5 + .5*var(--p)))}
.lx-va{position:relative;z-index:1;box-sizing:border-box;display:grid;place-items:center;width:min(84%,216px);height:clamp(112px,16svh,142px);padding:26px 26px 0;text-align:center;font-family:var(--titre);font-weight:800;letter-spacing:-.03em;line-height:.94;color:var(--encre);background:linear-gradient(90deg,color-mix(in srgb,var(--papier) 34%,var(--po)) 0 27%,var(--po) 0);clip-path:polygon(-6% 0,106% 0,106% 26px,97% 26px,87% 100%,13% 100%,3% 26px,-6% 26px)}
.lx-va::before{content:"";position:absolute;inset:0 -14px auto;height:26px;background:linear-gradient(90deg,color-mix(in srgb,var(--papier) 34%,var(--po)) 0 25%,var(--po) 0);box-shadow:0 5px 0 color-mix(in srgb,var(--nuit) 26%,var(--po))}
.lx-va b{font-weight:inherit}.va-1{font-size:clamp(38px,4vw,60px)}.va-2{font-size:clamp(30px,2.9vw,42px)}.va-3{font-size:clamp(25px,2.2vw,32px)}
.lx-bl li:nth-child(4n+1){--po:var(--m-sites)}.lx-bl li:nth-child(4n+2){--po:var(--m-agents)}.lx-bl li:nth-child(4n+3){--po:var(--b76)}.lx-bl li:nth-child(4n){--po:var(--m-apps)}
.lx-br .lx-tx2{padding:30px 6px 0;font-size:19px;line-height:1.4;color:var(--encre);text-align:center;text-wrap:balance}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){.lx-bl li{animation:lx-ouvre linear both;animation-timeline:--lx-b;animation-range:entry 55% cover 52%}}}
@media (max-width:900px){.lx-bl{grid-template-columns:repeat(2,minmax(0,1fr));gap:0 18px}.lx-br .lx-bl{margin-top:8px}.lx-pt{width:78%}.lx-va{width:min(88%,190px);height:96px;padding:22px 14px 0}.va-1{font-size:clamp(32px,9.2vw,58px)}.va-2{font-size:clamp(22px,6.3vw,42px)}.va-3{font-size:clamp(20px,5.7vw,32px)}.lx-br .lx-tx2{padding:26px 0 34px;font-size:17px}.lx-br li:nth-last-child(-n+2) .lx-tx2{padding-bottom:0}}
`;
