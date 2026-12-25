import { teinte } from '../../kit-v15/teintes.mjs';
import { T, svg, P, insec, n } from './auteur15-objets.mjs';
const H = T.heros, [NOM, ...METIER] = H.h1.split(/(?<=,) /), [N1, N2] = NOM.split(' ');
const partage = (m, c) => { const i = m.lastIndexOf('o'); return `<span class="fd-l ${c}"><span class="fd-g">${m.slice(0, i)}</span><span class="fd-lo">o</span><span class="fd-d">${m.slice(i + 1)}</span></span>`; };
export const nom = () => `<span class="fd-nom">${partage(N1, 'fd-l1')} ${partage(N2, 'fd-l2')}</span>`;
export const devine = (c = 'fd-dev') => svg('0 0 200 200', `<rect class="fd-dv0" width="200" height="200"/>${P('dv', 'M0 62H200V68H0ZM18 20H44V62H18ZM50 34H62V62H50ZM160 26H188V62H160ZM146 40H156V62H146Z')}${P('dv', 'M12 86H26V92H22V140H16V92H12ZM40 86H46V132L38 146V92ZM168 84H184V104H179V146H173V104H168Z')}`, c);
const N = 28;
export const anneau = (r = 90.6, k = 2.9) => svg('0 0 200 200', Array.from({ length: N }, (_, i) => { const a = (i / N) * 2 * Math.PI - Math.PI / 2; return `<g style="--i:${i}" transform="translate(${n(100 + r * Math.cos(a))} ${n(100 + r * Math.sin(a))})"><circle class="fd-dou" r="${n(k * 1.55)}"/><circle class="fd-amp" r="${k}"/></g>`; }).join(''), 'fd-ann');
const joints = (id, w, h) => `<svg class="fd-app" aria-hidden="true" focusable="false"><defs><pattern id="${id}" width="${w}" height="${2 * h}" patternUnits="userSpaceOnUse"><path d="M0 1H${w}M0 ${h + 1}H${w}M${n(w * .28)} 1V${h}M${n(w * .78)} ${h + 1}V${2 * h}"/></pattern></defs><rect width="100%" height="100%" fill="url(#${id})"/></svg>`;
export { joints };
const bord = () => svg('0 0 1440 96', `${P('w2', 'M0 0H1440V72H0Z')}${P('w3', 'M0 58H1440V72H0Z')}${P('bas', 'M0 0H1440V26L1392 22L1358 31L1300 24L1246 33L1190 25L1121 30L1077 22L1012 34L948 27L902 31L840 21L786 29L731 24L664 35L602 26L548 30L496 22L431 33L372 25L318 31L262 23L204 34L148 26L96 30L44 22L0 29Z')}${Array.from({ length: 19 }, (_, i) => `<circle class="fd-clou" cx="${36 + i * 76}" cy="47" r="4"/>`).join('')}${P('n', 'M0 72H1440V96H0Z')}`, 'fd-bord', ' preserveAspectRatio="none"');
export const rond = (photo, alt = H.h1) => `<div class="fd-rond">${anneau()}<div class="fd-trou">${devine()}<img class="fd-ph" src="${photo}" alt="${alt}" width="500" height="500" sizes="(max-width: 600px) 57vw, (max-width: 900px) 345px, 32vw" loading="eager"></div></div>`;
export const ouvre = (m) => ({ signets: false, affiche: false, heros: `${m.entete.replace('sur-hero"', 'sur-hero sur-clair"')}<section class="heros claire fd-h" id="heros" style="${teinte('bleu', 'jour')}">
<div class="fd-mur" aria-hidden="true">${joints('fd-j1', 260, 74)}</div><div class="fd-frise" aria-hidden="true"></div>
<div class="fd-hc texte-haut" id="contenu" tabindex="-1">${m.fil}
<h1 class="titre" aria-label="${H.h1}">${nom()} <span class="fd-metier">${METIER.join(' ')}</span></h1>${rond(m.photo)}<p class="fd-plaque">${insec(H.legende)}</p>
<div class="fd-soc">${joints('fd-j2', 420, 92)}<p class="fd-rep">${H.reponse}</p><div class="fd-agir"><div class="ctas">${m.ctas}</div><p class="fd-men">${H.mention}</p></div>
<div class="fd-puis"><p>${H.suite}</p><ul class="fd-acces">${H.acces.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul><p class="fd-pro">${H.profils}</p></div></div></div>
${bord()}</section>` });
export const css = `
/* tout le haut se mesure à partir de --f, le corps des lettres ; --d est le diamètre du rond, --hm la hauteur du mur, --fr celle de la frise */
.fd-h{--f:min(18.200vw,28.400svh,300px);--y0:calc(max(120px,var(--f)*.550 - 20px) + clamp(0px,(290px + var(--marge) - 50vw + var(--f)*1.405)*3,15px));--d:calc(var(--f)*1.560);--r:calc(var(--f)*.182);--fr:min(5.300vw,8.500svh,84px);--hm:calc(var(--y0) + var(--d) + var(--f)*.085);--cx:calc(50% + var(--f)*.480);display:block;min-height:0;background:var(--papier);isolation:isolate;--t:var(--sur-champ);--t2:var(--sur-champ-2);--lien-s:var(--lum);--anneau:var(--sur-champ);--ombre:var(--avant)}
.fd-hc{position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,1fr);min-height:100svh;padding:var(--y0) var(--marge) 0;grid-template-rows:auto 1fr}
.fd-soc{position:relative;display:grid;grid-template-columns:minmax(0,1.340fr) minmax(0,1fr) minmax(0,1fr);column-gap:clamp(28px,4.400vw,72px);align-content:start;margin:0 calc(var(--marge)*-1);padding:0 var(--marge) 34px;background:var(--champ)}.fd-soc>*{position:relative}
.fd-hc>.fil{position:absolute;left:var(--marge);top:70px;z-index:2;margin:0;--t2:var(--encre);color:var(--encre)}
.fd-h h1{grid-column:1/-1;display:grid;justify-content:center;height:calc(var(--hm) - var(--y0) + var(--fr));font-size:var(--f)!important;line-height:1;letter-spacing:-.055em}
.fd-nom{display:grid;align-content:center;height:var(--d);translate:calc(var(--f)*.045) 0}.fd-l{display:grid;grid-template-columns:1.800em calc(var(--d) + .060em) .930em;align-items:end;height:.780em;white-space:nowrap}
.fd-g{justify-self:end}.fd-d{justify-self:start}.fd-lo{color:transparent;width:0;justify-self:center;overflow:hidden}
.fd-l>span{line-height:.780;text-shadow:-.030em .030em 0 var(--b76)}.fd-l>.fd-lo{text-shadow:none}.fd-l2 .fd-g{letter-spacing:-.030em}
.fd-l1{translate:0 -.045em}.fd-l2{translate:0 -.020em}
.fd-rond{position:absolute;left:calc(var(--cx) - var(--d)/2);top:var(--y0);width:var(--d);height:var(--d);border-radius:50%;background:var(--nuit);box-shadow:calc(var(--f)*-.030) calc(var(--f)*.030) 0 var(--b76)}
.fd-trou{position:absolute;inset:var(--r);border-radius:50%;overflow:hidden;overflow:clip;background:var(--lum);box-shadow:0 0 0 1px var(--nuit)}
.fd-ann{position:absolute;inset:0;width:100%;height:100%}.fd-dou{fill:var(--c1)}.fd-amp{fill:var(--lum)}
.fd-dev{position:absolute;inset:0;width:100%;height:100%}.fd-dv0{fill:var(--lum)}.fd-dv{fill:color-mix(in oklab,var(--m-apps) 82%,var(--s-apps))}
.fd-ph{position:absolute;left:50%;top:-8%;width:146%;height:auto;aspect-ratio:1;max-width:none;translate:-48.600% 0}
.fd-metier{position:absolute;left:var(--marge);top:calc(var(--hm) + 8px);height:calc(var(--fr) - 8px);background:var(--nuit);display:flex;align-items:center;font-size:min(2.900vw,4.900svh,46px);letter-spacing:-.025em;color:var(--sur-champ);white-space:nowrap}
/* le mur, la frise, le soubassement : trois bandes */
.fd-mur,.fd-frise{position:absolute;left:0;right:0;overflow:hidden}
.fd-mur{top:0;height:var(--hm);background:var(--papier)}.fd-frise{top:var(--hm);height:var(--fr);background:var(--nuit);box-shadow:inset 0 7px 0 var(--b45),0 9px 0 var(--c1)}
.fd-app,.fd-soc>.fd-app{position:absolute;inset:0;width:100%;height:100%}.fd-app path{fill:none;stroke:var(--b90);stroke-width:2}.fd-soc .fd-app path{stroke:var(--c1)}
.fd-plaque{position:absolute;z-index:3;left:max(var(--cx),34.700vw + 251px);top:calc(var(--hm) - 22px);translate:-50% 0;padding:9px 18px 10px;background:var(--lum);color:var(--encre)!important;font-weight:800;font-size:clamp(16px,1.320vw,20px);line-height:1.2;white-space:nowrap;max-width:none!important;box-shadow:-5px 6px 0 var(--avant)}
.fd-rep,.fd-agir,.fd-puis{margin-top:clamp(22px,3.600svh,34px)!important}
.fd-rep{color:var(--sur-champ);font-size:clamp(16px,min(1.320vw,2.120svh),20px);line-height:1.46;text-wrap:pretty;max-width:34em}
.fd-agir .ctas{margin:0}.fd-agir .btn{width:100%;min-height:clamp(54px,7.200svh,66px);background:var(--btn);color:var(--btnt)!important;font-size:clamp(18px,1.400vw,21px)}
.fd-men{margin-top:14px!important;color:var(--sur-champ);font-size:clamp(16px,1.200vw,18px);line-height:1.42;text-wrap:pretty}
.fd-puis{color:var(--sur-champ);font-size:clamp(16px,1.200vw,18px);line-height:1.44}.fd-puis p{color:inherit}:is(.fd-rep,.fd-puis) a{color:var(--sur-champ);text-underline-offset:5px;text-decoration-thickness:2px;font-weight:700}.fd-puis a:hover{text-decoration-thickness:4px}
.fd-acces{list-style:none;padding:0;margin-top:8px!important}.fd-acces a,.fd-pro a{display:inline-flex;align-items:center;min-height:34px}
.fd-bord{position:relative;z-index:1;display:block;width:100%;height:96px}.fd-bas{fill:var(--champ)}.fd-clou{fill:var(--b45)}
@media (min-height:1601px){.fd-hc{min-height:900px}}
@media (max-width:900px){
.fd-h{--y0:110px;--f:min(15.800vw,96px);--d:calc(var(--f)*3.040);--r:calc(var(--f)*.290);--fr:clamp(52px,11vw,76px);--hm:calc(var(--y0) + var(--d) + 24px)}
.fd-hc{grid-template-rows:none;min-height:0}.fd-soc{grid-template-columns:minmax(0,1fr);padding-bottom:22px}.fd-hc>.fil{top:72px}
.fd-l{height:.830em}.fd-l>span{line-height:.830}
.fd-metier{font-size:clamp(22px,6.700vw,44px);top:calc(var(--hm) + 14px);height:calc(var(--fr) - 16px)}
.fd-plaque{left:50%;top:calc(var(--hm) - 28px)}
.fd-bord{height:62px}.fd-rep{margin-top:18px!important;font-size:clamp(16px,2.300vw,19px);max-width:none}.fd-agir{margin-top:18px!important}.fd-puis{margin-top:20px!important;padding-top:16px;border-top:2px solid var(--b52)}.fd-acces a,.fd-pro a{min-height:44px}.fd-acces{display:flex;flex-wrap:wrap;column-gap:30px}
}
/* petits téléphones : le bouton passe avant le paragraphe, sinon il sort du premier écran d’un iPhone SE. Réglé sur la largeur : la hauteur change quand la barre du navigateur se replie. */
@media (max-width:380px){.fd-plaque{padding-inline:12px}.fd-agir{display:contents}.fd-agir .ctas{position:relative;z-index:1;order:-1;margin-top:16px!important}.fd-men{position:relative}}
@media (max-width:352px){.fd-plaque{white-space:normal;width:236px;text-align:center;top:calc(var(--hm) - 50px)}}
@media (min-width:600px) and (max-width:900px){.fd-soc{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.fd-rep{grid-column:1/-1}.fd-puis{padding-top:0;border:0;margin-top:18px!important}}
@media (prefers-reduced-motion:no-preference){.fd-amp{animation:fd-file .5s linear calc(var(--i)*38ms + .15s) backwards}}
@keyframes fd-file{0%{fill:var(--b45)}60%{fill:var(--papier)}}
/* il est derrière la façade, pas collé dessus : quand elle monte, lui monte moins vite */
@supports (animation-timeline:scroll()){@media (prefers-reduced-motion:no-preference){.fd-ph,.fd-dev{animation:fd-reste linear both;animation-timeline:scroll();animation-range:0 420px}.fd-dev{animation-name:fd-loin}@keyframes fd-reste{to{transform:translateY(7%)}}@keyframes fd-loin{from{transform:scale(1.240)}to{transform:scale(1.240) translateY(9%)}}}}
`;
