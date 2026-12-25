import { textes } from '../../kit-v15/textes.mjs'; import { lignes } from './methode15.mjs';
import { N, svg, p, tr, rail, btn } from './manifeste15-bois.mjs'; import { peint, main } from './manifeste15-gens.mjs';
export const T = await textes('manifeste'); const H = T.heros;
export const AVATAR = '/_blob/783a37e1c787f91a04c42ed89d31bd62';
const deux = (t, a, b) => { const i = t.lastIndexOf(' '); return `<span class="m ${a}">${t.slice(0, i)}</span> <span class="m ${b}">${t.slice(i + 1)}</span>`; };
const casque = (x, y, e, c, r = 0) => `<g class="mh-cq" style="--i:${x > 1000 ? (x > 1100 ? 2 : 0) : 1}"><g transform="translate(${x} ${y}) scale(${e})"><path class="mh-pc" d="M-46 92C-46 60 -28 50 0 50S46 60 46 92Z"/><path class="d-k" d="M-17 2H17V24C17 36 9 43 0 43S-17 36 -17 24Z"/><path class="${c}" d="M-27 -3H27V6H-27ZM-21 -1C-21 -19 -12 -28 0 -28S21 -19 21 -1Z"/><path class="mh-ar" d="M-4 -31H4V-3H-4Z"/><path class="d-v" d="M${-10 + r} 13a3 3.400 0 1 0 6 0a3 3.400 0 1 0 -6 0M${4 + r} 13a3 3.400 0 1 0 6 0a3 3.400 0 1 0 -6 0Z"/></g></g>`;
const dedans = svg('0 296 1440 90', `${p('mh-o2', 'M560 296h9v90h-9ZM604 296h9v90h-9ZM560 318h53v7h-53ZM560 348h53v7h-53Z')}<g class="mg mh-va">${casque(884, 319, .74, 'mh-c3', 4)}${casque(1048, 321, .8, 'mh-c4', -4)}${casque(1206, 322, .84, 'mh-c3', -5)}</g>${p('mh-o2', 'M1330 296h12v90h-12Z')}`, 'mh-de', ' preserveAspectRatio="xMinYMin slice"');
const ciel = `${svg('0 0 1440 90', `${p('mh-c1', 'M0 90V66H70V52H128V70H214V58H262V44H270V58H330V90ZM620 90V72H700V60H760V74H842V90ZM1010 90V68H1066V54H1150V72H1262V90Z')}${p('mh-c2', 'M404 90V22H410V90ZM300 18H560V23H300ZM404 4H410V20H404ZM407 4L560 18V20L407 7ZM407 4L300 18V20L407 7ZM524 23H527V52H524ZM516 52H535V60H516Z')}`, '', ' preserveAspectRatio="xMidYMax slice"')}`;
export const heros = (m) => { const l = lignes(H.h1, 3);
  return `${m.entete}<section class="heros ma sombre mh" id="heros" style="${N}"><div class="mh-ciel" aria-hidden="true">${ciel}<span></span><span></span><span></span></div>
<div class="texte-haut mh-ht" id="contenu" tabindex="-1"><div class="pl c mh-fil">${m.fil}</div>
<div class="mh-t">${rail()}<div class="mh-lu" aria-hidden="true">${dedans}</div><h1 class="titre"><span class="l l1 pl">${l[0]}</span> <span class="l l2 pl b">${deux(l[1], 'm1', 'm2')}</span> <s class="l l3 pl">${deux(l[2], 'm3', 'm4').replace('</span> ', `${tr('tb', 'mh-tm')}</span> `).replace(/<\/span>$/, `${tr('ta', 'mh-tm')}</span>`)}${tr('t1', 'mh-tr')}</s></h1>${svg('0 0 176 90', main(), 'mh-ma')}${svg('1100 380 330 340', `<g class="mh-sa"><g class="mf-p0" transform="translate(1232 706) scale(1.1)">${peint([85, -272])}</g><g class="mf-p1" transform="translate(1232 706) scale(1.1)">${peint([85, -272], 1)}</g></g>`, 'mh-si')}</div>
<div class="mh-bas"><div class="mh-aff" data-visuel><div class="mh-ag"><div class="ctas">${m.ctas}</div><p class="mh-qui"><img src="${AVATAR}" alt="" width="58" height="58" sizes="58px" loading="eager"><span>${H.mention}</span></p></div><div class="mh-re"><p>${H.reponse}</p><p class="mh-su">${H.suite}</p></div></div><span class="mh-cs" aria-hidden="true"></span></div></div>
<div class="mh-pa" aria-hidden="true"></div><div class="mh-eq" aria-hidden="true">${svg('0 0 90 60', p('mh-e', 'M0 0H90V10H22L10 60H0Z'))}${svg('0 0 90 60', p('mh-e', 'M0 0H90V10H22L10 60H0Z'))}</div></section>`; };

export const cssHeros = `
.mh{--hc:82px;--hf:38px;--u:min((100vw - 2*var(--m0))/1312,(100vw - 1.15*var(--marge))/1356,(100vh - 124px)/776);--ti:2.1deg;--omb:color-mix(in oklab,var(--bo) 62%,var(--avant));display:flex;flex-direction:column;min-height:min(100vh,1080px)}
.mh-ciel{position:relative;height:var(--hc);background:var(--h2);border-bottom:var(--fl) solid var(--fe)}.mh-ciel svg{position:absolute;inset:0;width:100%;height:100%}.mh-ciel span{position:absolute;bottom:0;left:4.600%;width:max(24px,58*var(--u));height:max(12px,20*var(--u));background:var(--bo2);box-shadow:inset 0 3px 0 var(--ar)}.mh-ciel span+span{left:49%}.mh-ciel span+span+span{left:94.800%}
.mh-c1{fill:var(--h1)}.mh-c2{fill:var(--fond)}
.mh-ht{position:relative;display:flex;flex-direction:column;flex:1}
.mh-fil{min-height:var(--hf);display:flex;align-items:center}.mh-fil nav{margin:0}
.mh-t{position:relative;z-index:1;isolation:isolate}.mh h1{line-height:1;letter-spacing:-.034em;text-wrap:nowrap;white-space:nowrap}
.mh .l{display:block;border-bottom-width:calc(6*var(--u))}.l1{font-size:calc(139*var(--u))}.l2{font-size:calc(142*var(--u))}.l3{font-size:calc(118.500*var(--u))}
.mh .pl::before{background:var(--m-agents);mix-blend-mode:multiply;z-index:1}
.mh .l3{rotate:var(--ti);transform-origin:var(--rl) 50%;box-shadow:inset 0 2px 0 var(--ar),0 calc(12*var(--u)) 0 var(--omb)}
.mh-tr{z-index:2;left:var(--rl);width:calc(var(--marge) - var(--rl) + 1326*var(--u));top:calc(28*var(--u));height:calc(121*var(--u))}
.mh-tm,.mh-ma,.mf-p1{display:none}
.mh-lu{position:absolute;z-index:-1;left:0;right:0;top:calc(286*var(--u));height:calc(84*var(--u));background:var(--lum);overflow:clip}.mh-de{position:absolute;left:var(--marge);top:0;width:calc(1440*var(--u));height:calc(90*var(--u))}.mh-o2{fill:color-mix(in oklab,var(--lum) 52%,var(--objet-2))}.mh-c3{fill:var(--papier)}.mh-c4{fill:var(--objet)}.mh-ar{fill:var(--b76)}.mh-c4+.mh-ar{fill:var(--mi)}.mh-pc{fill:var(--mi)}
.mh-t .rail{z-index:0;top:calc(400*var(--u));bottom:max(-100vh,-1600px)}
.mh-si{position:absolute;z-index:3;left:calc(var(--marge) + 1100*var(--u));top:calc(380*var(--u));width:calc(330*var(--u));height:calc(340*var(--u));overflow:visible}
.mh-bas{position:relative;flex:1;padding:calc(56*var(--u)) var(--marge) 0;min-height:calc(312*var(--u));display:flex;align-items:flex-end}
.mh-aff{position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,1.62fr) minmax(0,1fr);gap:0 36px;width:min(1088*var(--u) + 40px,100% - 224*var(--u));padding:22px 28px 20px;background:var(--papier);color:var(--encre);border-radius:3px 3px 0 0;box-shadow:-10px 0 0 var(--omb);--anneau:var(--encre);--ombre:var(--mi)}
.mh-ag{grid-area:1/2;display:grid;gap:16px;align-content:start}.mh-ag .ctas{margin:0;gap:10px}.mh-ag .btn{width:100%;min-height:52px}.mh-aff .btn-2{color:var(--encre)!important}.mh-qui{display:flex;gap:12px;align-items:center;font-size:16px;line-height:1.36;color:var(--encre-2)}.mh-qui img{flex:none;width:58px;height:58px;border-radius:50%;object-fit:cover;background:var(--m-agents)}
.mh-re{grid-area:1/1;display:grid;gap:10px;align-content:center;font-size:18px;line-height:1.46;color:var(--encre)}.mh-re p{text-wrap:pretty}.mh-re .mh-su{font-weight:700}
.mh-cs{position:absolute;z-index:0;left:calc(var(--marge) + 1166*var(--u));width:calc(142*var(--u));top:calc(288*var(--u));bottom:0;background:linear-gradient(var(--mi),var(--mi)) 0 34%/100% 4px no-repeat,linear-gradient(var(--mi),var(--mi)) 0 72%/100% 4px no-repeat,var(--objet);box-shadow:inset 0 3px 0 var(--ar),-10px 0 0 var(--omb)}
.mh-pa{position:relative;z-index:3;height:max(14px,18*var(--u));background:var(--ar);border-bottom:6px solid var(--mi)}
.mh-eq{position:relative;height:calc(34*var(--u) + 10px);background:linear-gradient(var(--omb),var(--omb)) 0 0/100% 46% no-repeat,var(--bo2)}.mh-eq svg{position:absolute;top:0;left:12%;height:84%;width:auto}.mh-eq svg+svg{left:78%}.mh-e{fill:var(--mi)}
@media (max-width:900px){.mh-aff{grid-template-columns:minmax(0,1.24fr) minmax(0,1fr);gap:0 28px}}@media (min-width:701px) and (max-aspect-ratio:1/1){.mh{min-height:0}}
@media (max-width:700px){
.mh{--hc:74px;--hf:34px;--u:calc((100vw - 2*var(--m0))/350);min-height:0}
.mh-ciel svg{width:900px;left:-300px}.mh .l{border:0}
.mh :is(.l2,.l3){background:none;padding:0;box-shadow:none;rotate:none}.mh :is(.l2,.l3)::before{content:none}
.mh :is(.l1,.m){position:relative;display:block;padding:calc(3*var(--u)) var(--marge) calc(7*var(--u));background:radial-gradient(circle,var(--cl) 0 2.4px,#0000 3px) 2.200% 50%/7px 7px no-repeat,radial-gradient(circle,var(--cl) 0 2.4px,#0000 3px) 97.800% 50%/7px 7px no-repeat,var(--pb,var(--bo));border-bottom:5px solid var(--fe);box-shadow:inset 0 2px 0 var(--ar)}
.mh .m::before{content:"";position:absolute;z-index:1;inset:0;background:var(--m-agents);mix-blend-mode:multiply;-webkit-mask:var(--bois2) -260px 0/1400px 100%;mask:var(--bois2) -260px 0/1400px 100%;pointer-events:none}
.mh .l1{font-size:calc(37*var(--u))}.mh .m1{font-size:calc(62*var(--u));--pb:var(--bo1)}.mh .m2{font-size:calc(60*var(--u))}.mh .m3{font-size:calc(62*var(--u));--pb:var(--bo2);rotate:.7deg;transform-origin:0 50%}.mh .m4{font-size:calc(45.600*var(--u));margin-top:calc(16*var(--u));rotate:3.4deg;transform-origin:0 50%;box-shadow:inset 0 2px 0 var(--ar),0 8px 0 var(--omb)}
.mh .m2{z-index:2}
.mh-tr{display:none}.mh-tm{display:block;z-index:2;left:var(--rl);top:calc(6*var(--u));height:calc(80*var(--u));width:calc(var(--marge) - var(--rl) + 362*var(--u))}.m3 .mh-tm{width:calc(var(--marge) - var(--rl) + 212*var(--u));top:calc(15*var(--u))}
.mh-ma{display:block;position:absolute;z-index:3;right:0;top:calc(197*var(--u));width:calc(172*var(--u) + 1px);height:auto;overflow:visible}
.mh-si,.mh-cs{display:none}
.mh-lu{top:calc(180*var(--u) + 15px);height:calc(118*var(--u) + 5px)}.mh-de{left:auto;right:calc(-126*var(--u));top:auto;bottom:calc(-6*var(--u));height:calc(46*var(--u));width:calc(736*var(--u))}
.mh-t .rail{top:calc(240*var(--u))}
.mh-bas{display:block;padding:calc(34*var(--u)) 0 0;min-height:0}
.mh-aff{display:block;width:auto;padding:0;background:none;color:var(--t);box-shadow:none;--anneau:var(--sur-champ);--ombre:var(--avant)}
.mh-ag{padding:0 var(--marge) 20px;gap:12px}.mh-ag .ctas{gap:4px}.mh-aff .btn-2{color:var(--t)!important}.mh-qui{color:var(--t)}.mh-qui img{width:52px;height:52px}
.mh-re{padding:18px var(--marge) 20px;background:var(--papier);line-height:1.44}
}
`;
