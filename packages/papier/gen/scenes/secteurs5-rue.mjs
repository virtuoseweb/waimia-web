import { objet } from './secteurs5-objets.mjs'; import { dedans } from './secteurs5-gens.mjs';
export const devanture = ({ slug = '', nom = '', k = 0, attrs = '', vers = '' }) => `<li class="mt-dv${slug ? '' : ' mt-vous'}"${slug ? ` data-carte ${attrs}` : ' aria-hidden="true"'} style="--k:${k}">${slug ? `<a class="mt-en" href="${vers}"><span>${nom}</span></a>` : '<span class="mt-en"></span>'}<span class="mt-toit" aria-hidden="true">${slug ? objet(slug) : ''}</span><span class="mt-vi" aria-hidden="true">${dedans(slug, k)}<span class="mt-ri"></span></span><span class="mt-sl" aria-hidden="true"><span class="mt-lu"></span></span></li>`;

export const selecteurs = (F) => { const J = F.C[0].choix.map((_, j) => j); return {
  J, un: (j, c) => `${F.si(0, j)} ${c}`, tous: (f) => J.map(f).join(','),
  lit: (cible = '', base = '.mt-dv') => J.map((j) => `${F.si(0, j)} ${base}:is([data-f0~="${j}"],.mt-vous)${cible}`).join(','),
  pli: (cible = '', base = '.mt-dv') => J.map((j) => `${F.si(0, j)} ${base}:not([data-f0~="${j}"],.mt-vous)${cible}`).join(',') }; };

export const soir = ({ T, F, E, n }) => { const S = T.soir, C = F.C[0].choix;
  return `<section class="mt-s sombre" id="soir" aria-labelledby="t-soir">${F.formulaire}<div class="mt-haut"><h2 class="titre" id="t-soir">${S.h2}</h2><div class="mt-choix" role="radiogroup" aria-labelledby="mt-q"><p class="mt-q" id="mt-q">${S.filtre.invitation}</p><div class="mt-cs">${C.map((c, j) => `<label class="mt-ch">${F.radio(0, j)}<span class="mt-it" aria-hidden="true"></span><span>${c.t}</span></label>`).join('')}</div></div></div>
<div class="mt-scene"><span class="mt-loin" aria-hidden="true"></span><ul class="mt-rue" data-visuel style="--n:${n + 1}">${E.map((e, k) => devanture({ slug: e.slug, nom: e.nom, k, attrs: F.attrs(e), vers: `#l-${e.slug}` })).join('')}${devanture({ k: n })}</ul></div>
<div class="mt-bas"><p class="mt-etat" role="status"><span class="mt-e0">${S.filtre.defaut}</span>${C.map((c, j) => `<span class="mt-e${j + 1}"><b>${F.compter(c.n)}</b> ${Object.values(S.filtre.etats)[j]}</span>`).join('')}</p><label class="mt-tv"><input class="fi-r" type="radio" name="se0" id="se0-t" value="" form="se-f" checked><span>${S.filtre.toutVoir}</span></label><p class="mt-suite">${S.suite}</p></div></section>`; };

export const cssRue = ({ F, n }) => { const X = selecteurs(F), C = F.C[0].choix; return `
.page .mt-s{position:relative;overflow:clip;background:var(--nuit);color:var(--sur-champ);padding:clamp(48px,6.600vh,72px) 0 0}
.mt-haut{position:relative;z-index:3;padding:0 var(--marge)}.page .mt-haut h2{font-size:clamp(38px,3.700vw,64px);line-height:1.02;letter-spacing:-.03em;max-width:19em}
.mt-choix{display:flex;align-items:center;flex-wrap:wrap;gap:12px 26px;margin-top:clamp(18px,2.600vh,28px)}.page .mt-q{font:800 21px/1.2 var(--titre)}.mt-cs{display:flex;flex-wrap:wrap;gap:10px}
.mt-ch,.mt-tv{position:relative;display:inline-flex;align-items:center;gap:11px;min-height:52px;padding:0 16px 0 12px;border-radius:4px;background:var(--c1);box-shadow:inset 0 0 0 2px var(--b58);font-weight:700;font-size:18px;line-height:1.15;cursor:pointer;transition:background .16s,color .16s,translate .16s,box-shadow .16s}
:is(.mt-ch,.mt-tv) input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;scroll-margin-bottom:min(62vh,580px)}
.mt-it{flex:none;position:relative;width:20px;height:30px;border-radius:3px;background:var(--sol);box-shadow:0 0 0 2px var(--b76)}.mt-it::before{content:"";position:absolute;left:3px;right:3px;top:3px;height:12px;border-radius:2px;background:var(--b76);transition:translate .12s}
.mt-ch:hover{background:var(--c3);translate:2px -2px;box-shadow:inset 0 0 0 2px var(--b76),-4px 4px 0 var(--avant)}.mt-ch:has(:checked){background:var(--btn);color:var(--btnt);box-shadow:-4px 4px 0 var(--avant)}.mt-ch:has(:checked) .mt-it{background:var(--encre);box-shadow:0 0 0 2px var(--encre)}.mt-ch:has(:checked) .mt-it::before{translate:0 12px;background:var(--lum)}
:is(.mt-ch,.mt-tv):has(:focus-visible){outline:3px solid var(--sur-champ);outline-offset:3px}.mt-tv{padding:0 6px;background:none;box-shadow:none;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px;text-decoration-color:var(--btn)}.mt-tv:has(:checked){visibility:hidden}
/* la rue */
.mt-scene{position:relative;container-type:inline-size;margin-top:clamp(18px,3vh,34px)}
.page .mt-rue{position:relative;list-style:none;padding:0;display:flex;flex-wrap:wrap;align-items:end}
.mt-dv{--mur:var(--c1);--ri:var(--champ);--ri2:var(--c1);--d:0px;position:relative;flex:none;width:12.5cqi;height:var(--hr);display:grid;grid-template-rows:calc(var(--hr)*.33 + var(--d)) 66px minmax(0,1fr) 16px 40px;overflow:clip}
.mt-dv:nth-child(3n+2){--mur:var(--ciel);--ri:var(--c3);--ri2:var(--champ);--d:-16px}.mt-dv:nth-child(3n){--mur:var(--champ);--ri:var(--c1);--ri2:var(--ciel);--d:12px}.mt-dv:nth-child(5n+4){--d:26px}
.mt-dv::before{content:"";grid-area:2/1/5/2;background:var(--mur);clip-path:polygon(0 0,100% 0,100% 100%,0 100%);transition:clip-path .5s .5s,background .3s;box-shadow:inset 7px 0 0 color-mix(in srgb,var(--avant) 34%,transparent),inset 0 -16px 0 var(--sol)}
.mt-sl{grid-area:5/1;overflow:clip;background:var(--sol);box-shadow:inset 0 5px 0 var(--c1)}.mt-lu{display:block;height:100%;margin-top:5px;background:var(--lum);clip-path:polygon(17px 0,calc(100% - 11px) 0,calc(100% - 34px) 100%,-20px 100%);translate:0 -130%;transition:translate .35s}
.mt-toit{grid-area:1/1;position:relative;overflow:clip;--o-h:var(--b58);--o-a:var(--b52);--o-b:var(--b45);--o-c:var(--champ);--o-d:var(--nuit);--o-e:var(--b64)}.mt-toit .mt-ob{position:absolute;left:50%;bottom:-6px;height:min(calc(var(--hr)*.3),148px);aspect-ratio:1;translate:-50% 0;transition:translate .5s cubic-bezier(.5,0,.2,1)}.mt-toit .mt-ob *{transition:fill .25s}
.mt-en{grid-area:2/1;position:relative;z-index:2;display:flex;align-items:center;justify-content:center;margin:0 9px 0 13px;padding:5px 7px;background:var(--champ);box-shadow:-4px 5px 0 color-mix(in srgb,var(--avant) 46%,transparent);color:var(--sur-champ);font:700 17px/1.14 var(--titre);text-align:center;text-decoration:none;text-wrap:balance;transition:background .25s,color .25s}.page a.mt-en:hover{background:var(--papier);color:var(--encre)}.mt-en:focus-visible{outline-offset:-4px}
.mt-dv:nth-child(3n) .mt-en{background:var(--c3)}.mt-vous .mt-en{background:var(--b45)}
.mt-vi{grid-area:3/1;position:relative;z-index:1;margin:12px 11px 0 17px;overflow:clip;background:var(--lum);box-shadow:0 0 0 5px var(--sol)}.mt-vi .mt-de{position:absolute;left:50%;top:0;height:100%;aspect-ratio:1;translate:-50% 0}
.mt-vi::after{content:"";position:absolute;inset:auto 0 0;height:8px;background:var(--lum)}
.mt-ri{position:absolute;inset:0 0 8px;background:repeating-linear-gradient(180deg,var(--ri) 0 11px,var(--ri2) 11px 14px);border-bottom:10px solid var(--b45);transition:translate .5s cubic-bezier(.45,0,.2,1)}
/* le trottoir et ce que l'on a allumé */
.mt-bas{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.62fr);gap:14px 56px;align-items:start;background:var(--sol);padding:14px var(--marge) clamp(40px,6vh,60px)}
.page .mt-etat{font:800 clamp(24px,2vw,32px)/1.16 var(--titre);letter-spacing:-.015em;min-height:2.320em;text-wrap:balance}.mt-etat>span{display:none}.mt-etat b{display:inline-block;margin-right:.24em;color:var(--lum)}
.page:has(#se0-t:checked) .mt-e0${C.map((_, j) => `,.page:has(#se0-${j}:checked) .mt-e${j + 1}`).join('')}{display:inline}.page .mt-suite{font-size:18px;line-height:1.5;color:var(--sur-champ-2)}
/* un choix : les rideaux montent l'un après l'autre, l'enseigne et l'objet du toit s'allument, la lumière tombe sur le trottoir */
${X.lit(' .mt-ri')}{translate:0 calc(-100% + 15px);transition-delay:calc(var(--k)*45ms)}
${X.lit(' .mt-en')}{background:var(--lum);color:var(--encre);transition-delay:calc(var(--k)*45ms)}
${X.lit(' .mt-toit')}{--o-h:var(--papier);--o-a:var(--b90);--o-b:var(--b76);--o-c:var(--champ);--o-d:var(--nuit);--o-e:var(--lum)}
${X.lit('')}{--mur:var(--c3)}${X.lit(' .mt-lu')}{translate:0 0;transition-delay:calc(var(--k)*45ms + .25s)}
${X.pli(' .mt-vi::after')},${X.lit(' .mt-vi::after')}{visibility:hidden}
${X.J.map((j) => `${F.si(0, j)} .mt-dv:is([data-f0~="${j}"],.mt-vous) .mt-t${j}`).join(',')}{visibility:visible}
@media (min-width:901px){.mt-rue{--hr:clamp(400px,51vh,500px)}}
@media (min-width:901px) and (max-width:1240px){.mt-dv{width:20cqi}.mt-rue{--hr:330px}}
@media (max-width:900px){.page .mt-s{padding-top:44px}.page .mt-haut h2{font-size:33px;line-height:1.05}.mt-choix{gap:12px;margin-top:20px}.page .mt-q{font-size:20px;width:100%}.mt-cs{gap:8px}.mt-ch{min-height:50px;padding:0 11px 0 9px;font-size:17px;letter-spacing:-.01em;gap:8px}.mt-it{width:16px;height:27px}.mt-it::before{height:10px}.mt-ch:has(:checked) .mt-it::before{translate:0 11px}
.mt-scene{margin:18px var(--marge) 0}.page .mt-rue{display:grid;grid-template-columns:1fr 1fr;gap:6px;align-items:stretch}.mt-dv{--d:0px!important;width:auto;height:58px;grid-template:minmax(0,1fr)/50px minmax(0,1fr);background:var(--mur)}.mt-dv::before,.mt-sl,.mt-de,.mt-vous{display:none}
.mt-vi{grid-area:1/1;margin:0;box-shadow:none}.mt-toit{grid-area:1/1;z-index:2}.mt-toit .mt-ob{height:44px;bottom:9px}.mt-en{grid-area:1/2;margin:0;padding:4px 3px 4px 9px;justify-content:start;text-align:left;box-shadow:none;font-size:16px;line-height:1.12;letter-spacing:-.012em;text-wrap:wrap}.mt-ri{inset:0 0 5px;border-bottom-width:5px}
${X.lit(' .mt-toit')}{--o-h:var(--b52);--o-a:var(--champ);--o-b:var(--nuit);--o-c:var(--b90);--o-d:var(--lum);--o-e:var(--papier)}
.mt-bas{grid-template-columns:minmax(0,1fr);padding-block:18px 10px;margin-top:0;background:none}.mt-tv{order:3;justify-self:start;margin-left:-6px}.page .mt-etat{font-size:23px;min-height:0}}
@media (max-width:374px){.mt-scene{margin-inline:14px}.mt-dv{grid-template-columns:42px minmax(0,1fr)}.mt-en{padding:4px 2px 4px 7px;letter-spacing:-.03em}.mt-toit .mt-ob{height:38px}}
`; };
export const cssLonger = ({ F, n }) => { const X = selecteurs(F), C = F.C[0].choix; return `
@media (min-width:1241px){.page .mt-rue{flex-wrap:nowrap;width:max-content;animation:mt-longe linear both;animation-timeline:view();animation-range:cover 12% cover 88%}
.mt-rue::after{content:"";flex:none;width:58px;height:calc(var(--hr)*.67);background:linear-gradient(var(--sol),var(--sol)) 0 100%/100% 56px no-repeat,var(--ciel);clip-path:polygon(0 0,100% 18px,100% 100%,0 100%)}@keyframes mt-longe{from{translate:0 0}to{translate:calc(100cqi - 100%) 0}}
.mt-dv{--w:clamp(166px,12.400cqi,300px);width:var(--w);transition:width .85s cubic-bezier(.6,0,.12,1) .32s}
.page:has(#se0-t:checked) .mt-rue:has(a:focus-visible) .mt-dv{--w:calc((100cqi - 288px)/${n});transition-delay:0s;transition-duration:.3s}.page:has(#se0-t:checked) .mt-rue .mt-dv:has(a:focus-visible){--w:230px}.page:has(#se0-t:checked) .mt-rue:has(a:focus-visible) .mt-dv:not(:has(a:focus-visible)) .mt-en span{visibility:hidden}
${C.map((c, j) => `${F.si(0, j)} .mt-rue{--pl:clamp(18px,1.900cqi,40px);--wl:calc((100cqi - 58px - ${n - c.n}*var(--pl))/${c.n + 1})}`).join('\n')}
${X.lit('')}{--w:var(--wl)}${X.pli('')}{--w:var(--pl)}${X.pli(' .mt-en')}{visibility:hidden}${X.pli(' .mt-toit .mt-ob')}{translate:-50% 112%}${X.pli(' .mt-vi')}{visibility:hidden;transition:visibility 0s .95s}
${X.pli('')}{--d:0px;--mur:var(--c1)}${X.pli('::before')}{clip-path:polygon(0 0,100% 13px,100% 100%,0 100%);box-shadow:inset 0 -16px 0 var(--sol)}${X.pli(':nth-child(even)')}{--mur:var(--c3)}${X.pli(':nth-child(even)::before')}{clip-path:polygon(0 13px,100% 0,100% 100%,0 100%)}
}`; };
