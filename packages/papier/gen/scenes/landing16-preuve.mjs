import { riche } from '../../kit-v15/textes.mjs'; import { objet } from '../../kit-v15/objets.mjs';
import { feuille, plaque, poignee, soude } from './landing16-meuble.mjs'; import { dedans } from './landing16-reponse.mjs';
const svg = (c, l, h, d, k = '') => `<svg class="${c}" viewBox="0 0 ${l} ${h}" width="${l}" height="${h}" aria-hidden="true" focusable="false"${k}>${d}</svg>`;
const brut = (h) => String(h).replace(/<[^>]+>/g, '').replace(/\*\*/g, '');
const nom = (mot, tag = 'h3') => plaque(mot, 'pv-n', tag).replace(' aria-hidden="true"', '');

const PH = (d) => brut(d).split(/(?<=[.!?])\s+(?=[A-ZÀÉL])/);
const gestes = (d) => (PH(d).map((ph) => (/^L['’]agent\s/i.test(ph) ? ph.replace(/^L['’]agent\s+/i, '').replace(/\.$/, '').split(/,\s*(?:puis\s+)?|\s+puis\s+/).map((x) => x.trim().replace(/ pour .*$/, '')).filter((x) => x && x.length < 40) : [])).find((l) => l.length >= 3 && /accord/i.test(l.at(-1))) || []);
const DESSIN = '<span class="pv-de">Dessin</span>';
const coche = '<svg viewBox="0 0 26 26" width="26" height="26"><path class="ac-c" d="M1.500 1.500h23v23h-23z"/><path class="ac-v" d="M6 13.500l5 5 9 -11"/></svg>';
const accord = (g) => { const t = objet('tampon'), em = /<g class="ob-em">[\s\S]*?<\/g><\/g>/.exec(t)[0], ta = /<g class="ob-ta">[\s\S]*<\/g>(?=<\/svg>)/.exec(t)[0];
  return `<div class="pv-fe pv-ac" aria-hidden="true" data-visuel>${DESSIN}${svg('ac-b', 300, 84, '<path class="ac-bu" d="M0 0H282V52H300L282 68V74H0Z"/><path class="ac-li" d="M20 20h206v10h-206zM20 43h132v10h-132z"/>')}
<ul class="ac-l">${g.map((x, i) => `<li class="ac-${i === g.length - 1 ? 'der' : 'li0'}" style="--j:${i}">${coche}<span>${riche(x)}</span></li>`).join('')}</ul><svg class="ac-t cr-ob" viewBox="84 40 384 266" width="384" height="266" focusable="false">${em}${ta}</svg></div>`; };
const LI = [[24, 104, 190, 15], [24, 128, 138, 15], [24, 162, 226, 7], [24, 177, 206, 7], [24, 192, 218, 7], [24, 207, 148, 7]];
const redaction = () => `<div class="pv-fe pv-re" aria-hidden="true" data-visuel>${DESSIN}${svg('ac-b', 300, 84, '<path class="ac-bu" d="M300 0H18V52H0L18 68V74H300Z"/><path class="ac-li" d="M40 20h176v10h-176zM40 43h222v10h-222z"/>')}
${svg('re-p', 420, 300, `<g class="re-g"><path class="re-o" d="M-10 12H368V312H-10Z"/><path class="re-f" d="M0 0H378V300H0Z"/><path class="re-h" d="M0 0H378V34H0Z"/><path class="re-m" d="M24 13h44v8h-44zM84 14h26v6h-26zM120 14h34v6h-34z"/><path class="re-i" d="M24 52H354V88H24Z"/>${LI.map(([x, y, l, h], j) => `<path class="re-l${j < 2 ? ' re-t' : ''}" style="--j:${j}" d="M${x} ${y}h${l}v${h}h-${l}z"/>`).join('')}<path class="re-c" d="M182 203v15"/></g>`)}</div>`;
const DESSINS = [[(c) => gestes(c.d).length, (c) => accord(gestes(c.d))], [(c) => /agent[\s\S]*écrit la page/i.test(brut(c.d)), () => redaction()]];
const dessin = (c) => DESSINS.find(([si]) => si(c))?.[1](c) || '';

const trou = (k) => `<div class="pv-tr" aria-hidden="true">${dedans(k)}</div>`;
const client = (c, i, bois) => { const D = dessin(c); return `<li class="pv-c pv-c${i % 2}${D ? ' pv-avec' : ''}"><div class="pv-m"><figure class="pv-i"><span class="pv-ba" aria-hidden="true"></span><img src="${c.img}" alt="${c.alt || ''}" width="1440" height="900" loading="lazy"></figure>${D}</div><div class="lt-bo sombre pv-w" style="${bois}">${trou(i)}<div class="lt-f pv-f">${nom(riche(c.t))}<p>${riche(c.d)}</p></div></div></li>`; };
export const clients = (liste, bois) => `<ul class="pv-l${liste.some(dessin) ? '' : ' pv-nu'}" style="--n:${liste.length}">${liste.map((c, i) => client(c, i, bois)).join('\n')}</ul>`;

export const derriere = (o, papiers, tons) => `<aside class="pv-s"><div class="pv-ph">${papiers.length ? svg('pv-pa', 560, 330, papiers.slice(0, 3).map((p, i) => feuille({ ...p, ton: tons[i], x: [-4, 336, 398][i], y: [92, 122, 62][i], r: [-8, 6, 12][i], e: [1.8, 1.7, 1.7][i] })).reverse().join('')) : ''}<img class="pv-si" src="${o.photo}" alt="Simon Beros" width="500" height="500" loading="lazy"></div>
<div class="pv-st"><h3>${soude(riche(o.h3))}</h3><p>${riche(o.p)}</p>${o.bouton ? `<div class="pv-cta"><a class="btn" href="${o.bouton[1]}">${riche(o.bouton[0])}</a>${o.mention ? `<p>${riche(o.mention)}</p>` : ''}</div>` : ''}</div><div class="lt-bo sombre pv-w" style="${o.bois}">${trou(1)}<div class="lt-f pv-f pv-f1">${poignee()}${o.label ? `<p>${riche(o.label)}</p>` : ''}</div></div></aside>`;

export const cssPreuve = `
/* ── la preuve : un mur clair, des tiroirs ouverts devant */
.lt-s.lt-pv{padding:0}
.lt-pv .lt-tete{margin:0;padding:clamp(56px,8.6svh,92px) var(--marge) 0}
.pv-l{list-style:none;margin:0;padding:0}.pv-w{display:contents}
.pv-c,.pv-s{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto clamp(50px,6.6svh,62px) auto}
.pv-tr{grid-area:2/1/3/-1;position:relative;background:var(--trou);overflow:clip}
.pv-f{grid-area:3/1/4/-1;z-index:3;display:grid;grid-template-columns:var(--col) minmax(0,1fr);align-items:center;min-height:clamp(118px,15svh,144px);padding:24px var(--marge) 26px;background:var(--bois-2);box-shadow:inset 0 4px 0 var(--bord),0 10px 0 var(--trou)}.pv-f::before{inset:13px -20px;border-color:var(--objet-2)}
.pv-f>*{position:relative}.pv-f .lt-pl{width:auto;min-width:118px;justify-self:start;margin:0}.pv-f .lt-et{padding:0 10px;font-size:20px}
.lt-s .pv-f p{color:var(--t);font-size:clamp(18px,1.4vw,20px);line-height:1.46;max-width:50em;text-wrap:pretty}
.pv-m{grid-area:1/1/3/2;z-index:1;display:grid;align-items:end;padding:clamp(36px,5.6svh,58px) var(--marge) 0}
.pv-c+.pv-c .pv-m{padding-top:clamp(56px,8svh,84px)}
.pv-avec .pv-m{grid-template-columns:minmax(0,1.86fr) minmax(0,1fr)}.pv-c1.pv-avec .pv-m{grid-template-columns:minmax(0,1fr) minmax(0,1.86fr)}
.pv-i{position:relative;z-index:1;margin:0;border:3px solid var(--encre);border-bottom:0;background:var(--papier);box-shadow:-11px 12px 0 var(--b90)}.pv-i img{display:block;width:100%;height:auto;aspect-ratio:1440/790;object-fit:cover;object-position:0 0}
.pv-ba{display:block;height:24px;background:var(--encre);position:relative}.pv-ba::before{content:"";position:absolute;left:14px;top:7px;width:42%;height:9px;background:var(--b52)}
.pv-c1.pv-avec .pv-i{grid-area:1/2}.pv-c1 .pv-i{box-shadow:none}
/* sans dessin à côté, les sites vont par deux */
.pv-nu{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,600px),1fr))}.pv-nu .pv-c{grid-row:span 3;grid-template-rows:subgrid}.pv-nu .pv-m,.pv-nu .pv-c+.pv-c .pv-m{padding:clamp(36px,5.6svh,58px) 28px 0 var(--marge)}.pv-nu .pv-c1 .pv-m{padding-inline:28px var(--marge)!important}.pv-nu .pv-f{align-items:start;grid-template-columns:minmax(0,1fr);gap:16px;padding-right:28px}.pv-nu .pv-c1 .pv-f{padding-inline:28px var(--marge)}
/* la feuille de couleur, rangée contre la capture */
.pv-fe{position:relative;z-index:2;box-sizing:border-box;color:var(--encre)}
.pv-ac{margin-left:-34px;background:var(--lum);padding:30px 26px 40px 34px;box-shadow:-10px 12px 0 var(--encre)}
.pv-de{position:absolute;right:16px;top:-15px;z-index:3;padding:4px 12px 5px;background:var(--cone);border:2.5px solid var(--encre);font-weight:700;font-size:16px;line-height:1.15;rotate:3deg}
.ac-b{display:block;width:min(100%,264px);height:auto;margin-left:auto;overflow:visible}.ac-bu{fill:var(--b52)}.ac-li{fill:var(--papier)}
.page .ac-l{list-style:none;margin:18px 0 0;padding:0;display:grid;gap:9px}.ac-l li{display:grid;grid-template-columns:26px minmax(0,1fr);gap:0 13px;align-items:center;font-size:clamp(17px,1.4vw,20px);font-weight:600;line-height:1.2}.ac-l span{display:block}.ac-l span::first-letter{text-transform:uppercase}.ac-l svg{display:block;overflow:visible}
.ac-c{fill:var(--papier);stroke:var(--encre);stroke-width:2.600}.ac-v{fill:none;stroke:var(--encre);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}.ac-der span{font-weight:800}
.ac-t{--lum:var(--m-agents);display:block;width:min(100%,384px);height:auto;margin:clamp(-46px,-3vw,-20px) -8px 0 auto;overflow:visible}.ac-t .ob-tx{font:800 29px/1 var(--titre);letter-spacing:.02em;fill:var(--ob-c)}
.pv-re{background:var(--m-agents);padding:30px 0 0 26px;z-index:0;margin-right:-34px;box-shadow:-10px 12px 0 var(--b90)}.pv-c1 .pv-i{z-index:2}.pv-re .ac-b{margin:0}.pv-re .pv-de{right:auto;left:24px;rotate:-3deg}
.re-p{display:block;width:calc(100% + 44px);max-width:none;height:auto;margin:22px 0 0 clamp(14px,1.8vw,30px);overflow:visible}.re-o{fill:var(--encre)}.re-f{fill:var(--papier)}.re-h{fill:var(--champ)}.re-m{fill:var(--b76)}.re-i{fill:var(--b90)}.re-l{fill:var(--b76)}.re-t{fill:var(--encre)}.re-c{fill:none;stroke:var(--encre);stroke-width:4}
/* Simon */
.pv-s{grid-template-columns:minmax(0,.86fr) minmax(0,1fr)}
.pv-ph{grid-area:1/1/3/2;z-index:1;position:relative;align-self:end;display:grid;justify-items:center;padding:clamp(46px,7svh,70px) 20px 0 var(--marge);overflow:clip}.pv-ph>*{grid-area:1/1;align-self:end}
.pv-pa{width:min(100%,580px);height:auto;overflow:visible}.pv-pa .lf-o{fill:var(--b90);opacity:1}.pv-pa .lf-f{stroke:var(--b76);stroke-width:1.2}.pv-si{position:relative;display:block;width:min(68%,390px);height:auto;translate:-3% 5.9%}
.pv-st{grid-area:1/2;z-index:1;align-self:center;padding:clamp(46px,7svh,70px) var(--marge) 20px 24px}.lt-s .pv-st h3{font-size:clamp(28px,2.7vw,40px);line-height:1.06;letter-spacing:-.022em;text-wrap:balance}.lt-s .pv-st p{margin-top:16px;font-size:clamp(18px,1.4vw,20px);line-height:1.5;max-width:33em;text-wrap:pretty}
.pv-cta{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center;margin-top:24px}.pv-cta .btn{flex:none}.lt-s .pv-st .pv-cta p{margin:0;flex:1 1 220px;font-size:17px;line-height:1.4;color:var(--t)}
.pv-f1{min-height:88px;padding-block:16px 18px}.lt-s .pv-f1 p{font-weight:600}
@media (max-width:900px){
.lt-pv .lt-tete{padding-top:52px}.pv-c,.pv-s{grid-template-rows:auto 40px auto auto}
.pv-m,.pv-c+.pv-c .pv-m{padding:30px var(--marge) 0}.pv-avec .pv-m,.pv-c1.pv-avec .pv-m{grid-template-columns:minmax(0,1fr)}.pv-c1.pv-avec .pv-i{grid-area:auto}
.pv-i{box-shadow:-7px 8px 0 var(--b90)}.pv-i img{aspect-ratio:350/262}
.pv-f,.pv-nu .pv-f,.pv-nu .pv-c1 .pv-f{grid-template-columns:minmax(0,1fr);gap:14px;padding:22px var(--marge) 28px}.pv-f .lt-et{min-height:34px}
.lt-s .pv-f p{font-size:18px}
.pv-ac{margin:-64px 0 0 26px;padding:22px 18px 20px 20px}.ac-b{width:190px}.page .ac-l{margin-top:12px;gap:7px}.ac-t{width:min(62%,216px);margin:-40px 0 0 auto}
.pv-re{margin:0 26px -70px 0;padding:22px 0 0 18px;order:-1}.pv-c1 .pv-re~*{z-index:2}.re-p{width:calc(100% - 16px);margin:14px 0 0}
.pv-nu{display:block}.pv-nu .pv-c{grid-template-rows:auto 40px auto}.pv-nu .pv-m,.pv-nu .pv-c+.pv-c .pv-m,.pv-nu .pv-c1 .pv-m{padding:30px var(--marge) 0!important}
.pv-ph{grid-area:1/1/3/-1;padding:40px var(--marge) 0}.pv-pa{width:min(100%,360px)}.pv-si{width:250px}
.pv-st{grid-area:4/1/5/-1;padding:34px var(--marge) 48px}.pv-cta{margin-top:20px}.pv-cta .btn{flex:1 1 100%}.pv-f1{grid-template-columns:auto minmax(0,1fr);gap:18px;min-height:0;padding-block:18px 20px}.pv-f1 .lt-pl{min-width:0}.lt-s .pv-f1 p{font-size:17px}
}
`;
