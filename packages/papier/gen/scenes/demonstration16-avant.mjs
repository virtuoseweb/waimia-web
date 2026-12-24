import { nu } from '../../kit-v15/textes.mjs';
import { anneau, grandTitre, TOURS, n } from './demonstration16-outils.mjs';
const DEUX = /^<p([^>]*)>\s*(Avant(?:&nbsp;|\s)*:[\s\S]*?)\s+(Après(?:&nbsp;|\s)*:[\s\S]*?)<\/p>$/, MORCEAU = /<(p|h3|ul)\b[^>]*>[\s\S]*?<\/\1>/g;
const points = (h) => {
  const p = [...h.matchAll(/<div class="prose[^"]*">([\s\S]*?)<\/div>/g)].map((x) => x[1]).join(''), m = p.match(MORCEAU) || []; if (p.replace(MORCEAU, '').trim()) return null;
  const intro = [], L = []; for (const x of m) { if (x.startsWith('<h3')) L.push({ t: x.replace(/^<h3[^>]*>|<\/h3>$/g, ''), p: [], li: [] }); else if (!L.length) intro.push(x); else if (x.startsWith('<ul')) L.at(-1).li.push(...x.match(/<li\b[^>]*>[\s\S]*?<\/li>/g).map((y) => y.replace(/^<li\b[^>]*>|<\/li>$/g, ''))); else L.at(-1).p.push(x); }
  return L.length > 1 && L.every((x) => x.p.length && x.li.length) ? { intro, L } : null;
};
const rang = ({ t, p, li }, i) => {
  const g = grandTitre(nu(t).replace(/&nbsp;/g, '\u00a0'), 206, 170, { max: 29, il: 1.080, kmax: 6 }), d = DEUX.exec(p[0]), liste = `<ul class="ow-s">${li.map((x, j) => `<li style="--j:${j}">${anneau(TOURS[(i + j) % 4])}${x}</li>`).join('')}</ul>`;
  const [a, b] = d ? [`<p class="ow-av">${d[2]}</p>`, `<p class="ow-ap">${d[3]}</p>${p.slice(1).join('')}${liste}`] : [p.join(''), liste];
  return `<div class="ow-v"><div class="ow-l" style="--t:${n(g.t)}"><h3>${t}</h3></div><div class="ow-d${d ? ' deux' : ''}"><div class="ow-a">${a}</div><div class="ow-b">${b}</div></div></div>`;
};
export function verresEssai(S) {
  for (const k of Object.keys(S)) if (/class="mo-p /.test(S[k])) S[k] = S[k].replace(/<section class="mo-p [^"]*" id="([^"]+)"([^>]*)>([\s\S]*?)<\/section>/g, (x, id, at, h) => { const q = points(h), t = /<h2[\s\S]*?<\/h2>/.exec(h); return q && t ? `<section class="mo-p oc ow" id="${id}"${at}><div class="ow-h">${t[0]}<div>${q.intro.join('')}</div></div><div class="ow-r" data-visuel>${q.L.map(rang).join('')}</div></section>` : x; });
}
export const cssAvant = `
.ow{--d:292px;display:block}.ow-h{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px clamp(40px,6vw,96px);align-items:end;margin-bottom:clamp(44px,6vh,72px)}.ow-h h2{font-size:clamp(34px,4.150vw,62px);line-height:1.02;text-wrap:balance}.ow-h p{font-size:19px;line-height:1.52}
/* le râtelier : un montant, et un bras par verre */
.ow-r{position:relative;display:grid;gap:clamp(34px,5vh,56px);padding:26px 0 30px}.ow-r::before{content:"";position:absolute;left:0;top:0;bottom:0;width:18px;background:var(--nuit)}
.ow-v{position:relative;display:grid;grid-template-columns:var(--d) minmax(0,1fr);gap:0 clamp(28px,3.600vw,56px);align-items:center;padding-left:64px}.ow-d{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 clamp(28px,3.600vw,56px);align-items:center}.ow-d.deux{align-items:start}
.ow-l{position:relative;box-sizing:border-box;width:var(--d);height:var(--d);display:grid;place-items:center;padding:20px;border:18px solid var(--nuit);border-radius:50%;background:var(--papier);box-shadow:-12px 15px 0 -1px var(--mi,var(--b90));text-align:center}.ow-l::before{content:"";position:absolute;right:calc(100% + 16px);top:50%;width:52px;height:30px;margin-top:-15px;background:var(--nuit)}.ow-l::after{content:"";position:absolute;inset:0;border:5px solid var(--b90);border-radius:50%}
.ow-l h3{position:relative;z-index:1;margin:0;font-size:calc(var(--t)*1px);line-height:1.08;text-wrap:balance;color:var(--encre)}
.ow-v p{font-size:18px;line-height:1.5;color:var(--encre)}.ow-v p+p{margin-top:12px}.ow :is(.ow-av,.ow-ap){padding-top:14px;border-top:6px solid var(--mi,var(--b76))}.ow .ow-ap{border-color:var(--nuit);font-weight:500}
.ow-s{list-style:none;margin:0;padding:0;display:grid;gap:10px}.ow-b p+.ow-s{margin-top:18px}.ow-s li{display:flex;align-items:center;gap:12px;font-size:18px;line-height:1.3;font-weight:700;color:var(--encre)}.ow-s .oc-an{width:24px;height:24px}/* le jaune veut dire « bon signe » : seulement du côté de l'après */.deux .ow-s{--an-f:var(--lum)}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){.ow-v{view-timeline:--essai block}.ow-l{transform-origin:-60px 50%;animation:ow-l linear both;animation-timeline:--essai;animation-range:entry 0% entry 80%}@keyframes ow-l{from{transform:rotate(24deg)}to{transform:none}}.deux .ow-s .f{animation:ow-f linear both;animation-timeline:--essai;animation-range:entry calc(70% + var(--j)*18%) entry calc(74% + var(--j)*18%)}@keyframes ow-f{from{fill:transparent}}}}
@media (max-width:1100px){.ow-d{grid-template-columns:minmax(0,1fr);gap:18px}}
@media (max-width:900px){
.ow{--d:236px}.ow-h{grid-template-columns:minmax(0,1fr);margin-bottom:30px}.ow-h p{font-size:18px}.ow-r{padding:0;gap:46px}.ow-r::before{display:none}.ow-v{display:block;padding:0}.ow-l{margin:0 0 36px 22px;padding:14px;border-width:14px}.ow-l h3{font-size:calc(var(--t)*.800px)}.ow-l::before{width:100vw}
}
`;
