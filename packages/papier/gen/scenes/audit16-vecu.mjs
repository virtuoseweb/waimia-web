import { T, n, lie } from './audit16-reseau.mjs'; import { editrice } from './audit16-gens.mjs';
const LIVRES = [[62, 13, '--champ'], [68, 7, '--s-apps'], [66, 19, '--m-conseil'], [94, 1, '--s-agents'], [78, 13, '--s-conseil'], [88, 4, '--champ'], [97, 2, '--encre']];
export const vecu = () => { const L = T.livrable, V = L.vecu, [b] = L.boutons, N = V.points.length;
  return `<div class="ag-vecu"><div class="ag-ve1"><p class="ag-vrai">${V.tag}</p><h3>${lie(V.h3, 'dans une')}</h3><p>${V.p}</p></div>
<div class="ag-tas"><svg class="ag-edi" viewBox="-60 -128 170 184" aria-hidden="true" focusable="false">${editrice()}</svg><p class="ag-tasl">${V.liste}</p><ul class="ag-pile">${V.points.map((t, i) => { const [l, x, c] = LIVRES[i % LIVRES.length]; return `<li style="--w:${l}%;--x:${x}%;--c:var(${c});--j:${N - 1 - i}"><span>${t}</span></li>`; }).join('')}</ul></div>
<p class="ag-ve2">${V.suite}</p>
<div class="ag-jq"><h3>${L.attend.h3}</h3><p>${L.attend.p}</p><a class="btn" href="${b[1]}">${b[0]}</a><p class="ag-jm">${L.mention}</p></div></div>`; };
const NB = 7, D0 = 7, PAS = 4;
const hisse = (a, b) => `from{transform:translateY(calc(var(--lv)*${NB}))}${Array.from({ length: NB }, (_, k) => `${n(((k + a) / NB) * 100)}%{transform:translateY(calc(var(--lv)*${NB - k}))}${n(((k + b) / NB) * 100)}%{transform:translateY(calc(var(--lv)*${NB - k - 1}))}`).join('')}to{transform:none}`;
export const cssVecu = `
.page .ag-vecu{--lv:52px;--tb:26px;position:relative;margin:clamp(50px,7vh,76px) calc(var(--marge)*-1) 0;padding:clamp(48px,7vh,72px) var(--marge) calc(var(--tb) + 44px);background:var(--papier);color:var(--encre);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.14fr);grid-template-rows:auto auto 1fr;column-gap:clamp(40px,6vw,96px);overflow:hidden;overflow:clip}
.ag-vecu::after{content:"";position:absolute;left:0;right:0;bottom:0;height:var(--tb);background:var(--s-conseil)}
.page .ag-vrai{display:inline-flex;align-items:center;height:37px;padding:0 30px 1px 16px;margin-left:-16px;background:var(--champ);color:var(--papier);font-weight:700;font-size:17px;line-height:1;clip-path:polygon(0 0,100% 0,calc(100% - 13px) 50%,100% 100%,0 100%)}
.page .ag-ve1 h3{margin-top:16px;font-family:var(--titre);font-weight:var(--gr);font-size:clamp(30px,3.1vw,44px);line-height:1.04;letter-spacing:-.018em;text-wrap:balance}.ag-ve1 h3+p{margin-top:14px;font-size:19px;line-height:1.48;color:var(--encre-2);text-wrap:pretty}.page .ag-ve2{margin-top:12px;font-size:19px;line-height:1.48;color:var(--encre-2);text-wrap:pretty}.ag-ve2 b{color:var(--encre)}
.ag-jq{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 24px;align-items:center;align-self:start;margin-top:26px;background:var(--pale);border:3px solid var(--encre);box-shadow:-9px 9px 0 0 color-mix(in oklab,var(--s-conseil) 40%,transparent);padding:20px 24px 22px}.page .ag-jq h3{grid-column:1/3;font-family:var(--titre);font-weight:var(--gr);font-size:clamp(27px,2.5vw,36px);line-height:1.06;letter-spacing:-.015em}.ag-jq>p{grid-column:1/3;font-size:18px;line-height:1.4;text-wrap:balance}.page .ag-jq .btn{margin-top:14px}.page .ag-jq .ag-jm{grid-column:2;font-size:16px;line-height:1.35;color:var(--encre-2);margin-top:14px}
.ag-tas{grid-area:1/2/4/3;align-self:end;position:relative;margin-bottom:-44px;padding-top:calc(var(--lv)*3.5)}.ag-pile{position:relative;list-style:none;margin:0;padding:0}
.page .ag-tasl{position:absolute;left:6px;bottom:calc(var(--lv)*7 + 16px);font-weight:700;font-size:18px;line-height:1.25}
.ag-pile li{position:relative;display:flex;align-items:center;width:var(--w);min-width:max-content;margin-left:var(--x);height:var(--lv);padding:0 30px 2px 34px;background:var(--c);color:var(--papier);font-weight:700;font-size:19px;line-height:1.1;white-space:nowrap;border-radius:4px;box-shadow:inset 0 -6px 0 0 color-mix(in oklab,var(--avant,var(--encre)) 34%,transparent)}
.ag-pile li::before,.ag-pile li::after{content:"";position:absolute;top:0;bottom:0;left:13px;width:9px;border:solid var(--lum);border-width:0 3px}.ag-pile li::after{left:auto;right:13px}
.ag-edi{position:absolute;z-index:2;left:49%;bottom:calc(var(--lv)*7 - 52*var(--e));width:calc(170*var(--e));height:calc(184*var(--e));overflow:visible;--e:1.3px}.ag-g-edit{--kh:var(--encre);--ki:var(--b58);--kv:var(--b76);--kj:var(--champ);--kw:var(--b45)}
@media (prefers-reduced-motion:no-preference){.ag-pile li span{transition:translate .2s cubic-bezier(.2,.8,.2,1)}.ag-pile li{transition:translate .2s cubic-bezier(.2,.8,.2,1)}.ag-pile li:hover{translate:-10px 0}}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
.ag-tas{view-timeline:--ag-ta block}
.ag-pile li{animation:ag-glisse5 linear both;animation-timeline:--ag-ta;animation-range:cover calc(${D0}% + var(--j)*${PAS}% + ${n(PAS * .3)}%) cover calc(${D0}% + (var(--j) + 1)*${PAS}%)}@keyframes ag-glisse5{from{transform:translateX(64vw);visibility:hidden}2%{visibility:visible}to{transform:none;visibility:visible}}
/* le titre s'imprime sur le dos quand le livre est posé : rien ne passe jamais devant lui */
.ag-pile li span{animation:ag-imprime linear both;animation-timeline:--ag-ta;animation-range:cover calc(${D0}% + (var(--j) + .96)*${PAS}%) cover calc(${D0}% + (var(--j) + 1.300)*${PAS}%)}@keyframes ag-imprime{from{clip-path:inset(0 100% 0 0);visibility:hidden}1%{visibility:visible}to{clip-path:inset(0 0 -4px 0);visibility:visible}}
.ag-edi{animation:ag-hisse linear both;animation-timeline:--ag-ta;animation-range:cover ${D0}% cover ${n(D0 + PAS * NB)}%}@keyframes ag-hisse{${hisse(.68, .82)}}@media (max-width:900px){.ag-edi{animation-name:ag-hisse2}@keyframes ag-hisse2{${hisse(.36, .5)}}}
.ag-prop{transform-box:fill-box;transform-origin:0 100%;animation:ag-recoit linear both;animation-timeline:--ag-ta;animation-range:cover ${n(D0 + PAS * NB)}% cover ${n(D0 + PAS * NB + 5)}%}@keyframes ag-recoit{from{transform:scale(0) rotate(-40deg)}70%{transform:scale(1.12) rotate(3deg)}to{transform:none}}
}}
@media (min-width:901px) and (max-width:1240px){.page .ag-vecu{--lv:42px;column-gap:36px}.ag-pile li{font-size:16px;padding:0 26px 2px 30px}.page .ag-tasl{max-width:9em}.ag-jq{display:block}.page .ag-jq .btn{width:100%}}
@media (max-width:900px){
.page .ag-vecu{--lv:34px;--tb:0px;margin-top:28px;padding:34px var(--marge) 40px;display:flex;flex-direction:column}.ag-vecu::after{display:none}
.page .ag-ve1 h3{font-size:clamp(24px,6.950vw,46px);margin-top:14px}.ag-ve1 h3+p,.page .ag-ve2{font-size:18px;line-height:1.45}.ag-ve1 h3+p{margin-top:10px}.page .ag-ve2{margin-top:0}.page .ag-vrai{height:33px;font-size:16px}
.ag-tas{align-self:stretch;margin:8px 0 0;padding:calc(var(--lv)*3.4) 0 32px}.ag-tas::after{content:"";position:absolute;left:calc(var(--marge)*-1);right:calc(var(--marge)*-1);bottom:20px;height:14px;background:var(--s-conseil)}.page .ag-tasl{font-size:17px;left:0;bottom:calc(var(--lv)*7 + 46px);max-width:9em}.ag-pile li{font-size:16px;padding:0 30px 2px 27px}.ag-pile li::before{left:10px}.ag-pile li::after{right:10px}
.ag-edi{--e:.98px;bottom:calc(var(--lv)*7 + 34px - 52*var(--e));left:58%}
.ag-jq{display:block;margin-top:20px;padding:16px 20px 18px}.page .ag-jq h3{font-size:min(25px,6.300vw)}.page .ag-jq .btn{width:100%;min-height:54px}.page .ag-jq .ag-jm{margin-top:10px}
}
`;
