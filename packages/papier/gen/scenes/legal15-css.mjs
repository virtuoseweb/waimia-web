import { GRAIN } from '../../kit-v15/papeterie.mjs';
const anime = '(max-height:1600px) and (prefers-reduced-motion:no-preference)', OMBRE = 'color-mix(in srgb,var(--avant) 46%,transparent)';
const RUBAN = 'linear-gradient(90deg,#0000 4px,var(--b76) 4px 6.500px,#0000 6.500px calc(100% - 6.500px),var(--b76) calc(100% - 6.500px) calc(100% - 4px),#0000 0),repeating-linear-gradient(0deg,color-mix(in srgb,var(--papier) 7%,transparent) 0 1px,#0000 1px 4px),var(--b52)';
const trait = (s) => `background:linear-gradient(var(--btn),var(--btn)) 0 62%/${s} 84% no-repeat`;
const REPLI = [[400, 1.0335], [500, 1.058], [600, .99], [700, 1.0239], [800, 1.0328]].map(([g, r]) => `@font-face{font-family:lg-repli;font-weight:${g};src:${g < 600 ? "local('Arial'),local('ArialMT')" : "local('Arial Bold'),local('Arial-BoldMT')"};size-adjust:${(r * 100).toFixed(2)}%;ascent-override:${(97.7 / r).toFixed(1)}%;descent-override:${(25.8 / r).toFixed(1)}%;line-gap-override:0%}`).join('\n');
export const css = `
${REPLI}
@property --lgk{syntax:'<number>';inherits:true;initial-value:1}
@property --lgt{syntax:'<angle>';inherits:true;initial-value:90deg}
@property --lgz{syntax:'<number>';inherits:true;initial-value:0}
@property --lgu{syntax:'<number>';inherits:true;initial-value:1}
.lg{--titre:'Schibsted Grotesk',lg-repli,sans-serif;--texte:var(--titre);font-family:var(--texte);--lgg:url(${GRAIN.uri});--sc:clamp(112px,calc(100svh - 190px - var(--n)*48px),206px);--rg:clamp(26px,calc((100svh - 190px - var(--sc))/var(--n)),48px);position:relative;background:var(--champ);padding-top:132px;overflow:clip;--t:var(--encre);--t2:var(--encre-2);--ombre:var(--encre)}
.lg-f{--cq:364px;--cr:46px;--cn:118px;--pg:44px;--pd:clamp(28px,3.9vw,56px);--mg:max(clamp(18px,3.9vw,56px),calc((100vw - 1400px)/2));--w:calc(100vw - 2*var(--mg) - var(--pg) - var(--pd) - var(--cq) - var(--cr) - var(--cn) - 16px);--hz:calc(var(--sc) + 38px);position:relative;margin-inline:var(--mg);display:grid;grid-template-columns:var(--cq) var(--cr) var(--cn) minmax(0,1fr);padding:0 var(--pd) 0 var(--pg);color:var(--encre);background:var(--lgg) 0 0/${GRAIN.taille}px,var(--papier);box-shadow:9px 9px 0 var(--b90),18px 18px 0 var(--b76),-14px 24px 0 ${OMBRE}}
.lg code{font:inherit}.lg b{font-weight:800}

/* ── l'ouverture : le titre, la réponse, la version. Le sceau est sur la ligne du ruban */
.lg-o{grid-column:4;padding-top:30px;min-width:0}.lg .lg-o .fil{margin-bottom:6px;font-size:16px}
.lg .lg-o h1{font-size:clamp(38px,calc(var(--w)*.121),84px);line-height:.98;letter-spacing:-.034em}
.lg .lg-rp{margin-top:26px;font-size:clamp(20px,1.76vw,25.5px);line-height:1.5;font-weight:500;letter-spacing:-.006em;text-wrap:pretty}.lg-rp a{font-weight:700;text-decoration-thickness:2px;text-underline-offset:5px}
.lg-m{--s:0%;${trait('var(--s) ')};transition:background-size .34s cubic-bezier(.3,.7,.2,1)}.lg-m1{--s:100%;font-weight:700}.lg-vise .lg-m1{--s:0%}.lg-vise .lg-on{--s:100%}
.lg .lg-ve{margin-top:24px;font-weight:700;font-size:17px;text-wrap:balance}
.lg-ob{position:absolute;z-index:3;left:calc(var(--pg) + var(--cq) + var(--cr)/2);top:22px;width:calc(var(--sc)*1.2);translate:-50% 0;margin-top:calc(var(--sc)*-.09)}
.lg-scelle{display:block;width:100%;height:auto;overflow:visible}

/* ── la marge : dix questions, un ruban. Les chiffres sont imprimés sur le papier, puis en blanc sur le ruban qui les couvre */
.lg-nav{grid-area:1/1/span 60/3;align-self:start;position:sticky;z-index:2;top:80px;margin-top:var(--hz);--lgk:1;--yo:calc(var(--sc)*.5 + 20px);--y:calc(var(--yo) + (var(--lgk) - .5)*var(--rg) + 27px)}
.lg .lg-nav ol{list-style:none;margin:0;padding:0}.lg-nav li{height:var(--rg)}.lg-nav a{display:flex;align-items:center;height:100%;font-weight:600;font-size:17px;line-height:1.2;text-decoration:none}
.lg-e{flex:1;min-width:0;display:flex;align-items:baseline;gap:10px;padding-right:8px}.lg-e::after{content:"";flex:1;min-width:0;height:3px;background:radial-gradient(circle at 50% 50%,var(--b64) 1.300px,#0000 1.700px) 100% 0/9px 3px repeat-x}.lg-e>span{${trait('0%')};transition:background-size .3s cubic-bezier(.3,.7,.2,1)}.lg-nav a:is(:hover,:focus-visible) .lg-e>span{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px}.lg-nav a[aria-current] .lg-e{font-weight:800}.lg-nav a[data-lue] .lg-e>span{background-size:100% 84%}
.lg-k,.lg-rub b{flex:none;width:var(--cr);text-align:center;font-size:18px;font-weight:800;font-variant-numeric:tabular-nums}.lg-k{color:var(--b45)}
.lg-rub{position:absolute;z-index:1;pointer-events:none;right:0;top:calc(var(--yo)*-1);bottom:-58px;width:var(--cr);padding-top:var(--yo);display:flex;flex-direction:column;color:var(--papier);background:${RUBAN};clip-path:polygon(0 0,100% 0,100% var(--y),50% calc(var(--y) - 14px),0 var(--y))}
.lg-rub b{height:var(--rg);line-height:var(--rg)}.lg-rub0{z-index:0;translate:-8px 6px;background:color-mix(in srgb,var(--encre) 17%,transparent)}

/* le résumé porte le sceau au lieu d'un numéro */
.lg-kt{display:block;overflow:visible}.lg-k .lg-kt,.lg-rub .lg-kt{width:26px;height:26px;margin-inline:auto}.lg-rub b:has(.lg-kt){display:grid;place-items:center}.lg-n .lg-kt{width:clamp(60px,5.300vw,76px);height:auto;margin-top:-10px}

/* ── les deux autres textes : deux intercalaires de la même pile */
.lg-int{position:absolute;right:var(--pd);bottom:100%}.lg-int .lg-au{position:absolute;clip-path:inset(50%)}.lg .lg-int ul{list-style:none;margin:0;padding:0;display:flex;gap:8px}
.lg-int a{display:flex;align-items:center;min-height:44px;padding:0 26px;font-weight:700;font-size:16px;line-height:1.2;text-decoration:none;color:var(--encre);background:var(--b90);clip-path:polygon(12px 0,calc(100% - 12px) 0,100% 100%,0 100%);transition:padding .2s}.lg-int li+li a{background:var(--b76)}.lg-int a:is(:hover,:focus-visible){text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px;padding-bottom:7px;margin-top:-7px}

/* ── une clause : un numéro, un titre, la question, le texte. Une seule forme, une seule ligne */
.lg-cl{grid-column:3/5;display:grid;grid-template-columns:var(--cn) minmax(0,1fr);align-content:start;padding-top:clamp(72px,10.500vh,100px)}.lg .lg-f .lg-cl[id]{scroll-margin-top:26px}
.lg-tt{display:contents}.lg .lg-cl h2{grid-column:2;grid-row:1;font-size:clamp(32px,2.95vw,43px);line-height:1.04;letter-spacing:-.026em}.lg .lg-cl h2>span{color:var(--b45)}
.lg-n{grid-column:1;grid-row:1;justify-self:end;margin-right:30px;color:var(--b52);font-family:var(--titre);text-align:right;line-height:1;position:relative}.lg-n b{display:block;font-size:clamp(50px,4.9vw,70px);line-height:.72;letter-spacing:-.05em}.lg-n span{position:absolute;right:0;bottom:calc(100% + 9px);font-size:16px;font-weight:700}.lg-na b{font-size:clamp(38px,3.7vw,53px)}.lg-rv{display:none}
.lg .lg-q{grid-column:2;margin-top:10px;font-size:18px;line-height:1.4;font-weight:600;color:var(--encre-2)}.lg-q span,.lg-cl .lg-r,.lg-y{${trait('0%')};transition:background-size .5s cubic-bezier(.3,.7,.2,1) .25s}
:is([data-choisie],.lg-cl:target) :is(.lg-q span,.lg-r:not(.lg-v),.lg-y){background-size:100% 84%;color:var(--encre)}
.lg-tx{grid-column:2;min-width:0;container-type:inline-size;margin-top:26px;display:grid;gap:18px;font-size:19px;line-height:1.6}.lg-tx p{max-width:34em;text-wrap:pretty}.lg-tx a{font-weight:600;color:var(--lien);text-decoration-thickness:2px;text-underline-offset:4px}
.lg-r{font-size:1.16em;line-height:1;letter-spacing:-.012em}
.lg .lg-cl ul{list-style:none;margin:0;padding:0}.lg .lg-cl h3{font-family:var(--titre);font-weight:800;font-size:23px;line-height:1.2;letter-spacing:-.012em;margin-top:22px;position:relative}.lg .lg-cl h3.lg-h{margin-top:0}.lg .lg-cl *+h3.lg-h{margin-top:18px}/* un intertitre est plus près de son texte que du précédent */.lg-sn{position:absolute;right:calc(100% + 30px);color:var(--b52)}
.lg-pu{display:grid;gap:12px}.lg-pu li{position:relative;padding-left:26px;max-width:35em;text-wrap:pretty}.lg-pu li::before{content:"";position:absolute;left:0;top:.46em;width:12px;height:15px;background:var(--b52);clip-path:polygon(0 0,100% 0,100% 100%,50% 70%,0 100%)}

/* une fiche : le libellé, puis sa valeur */
.lg-fi{display:grid;grid-template-columns:fit-content(49%) minmax(0,1fr);gap:0 32px}.lg-fi li{grid-column:1/-1;display:grid;grid-template-columns:subgrid;row-gap:4px;padding:12px 0;border-top:2px solid var(--b90)}.lg-fi li:last-child{border-bottom:2px solid var(--b90)}.lg-fi .lg-l{color:var(--encre-2)}.lg-fi .lg-v{font-weight:700}
/* les noms : qui, puis pour quoi */
.lg-no{display:grid;grid-template-columns:fit-content(47%) minmax(0,1fr);gap:20px 32px}.lg-no li{grid-column:1/-1;display:grid;grid-template-columns:subgrid;align-items:baseline}.lg-no b{font-family:var(--titre);font-size:28px;line-height:1.1;letter-spacing:-.02em;justify-self:start}.lg-no li>span{line-height:1.5;text-wrap:pretty}
/* les durées : le même ruban, coupé à la même échelle */
.lg-du{display:grid;gap:26px}.lg-du li{display:grid;gap:10px}.lg-du .lg-l{font-weight:600}.lg .lg-du .lg-v{width:calc(var(--x)*100%);height:clamp(56px,11.2cqi,78px);display:flex;align-items:center;padding-left:clamp(12px,3.3cqi,26px);font-family:var(--titre);font-size:clamp(23px,7.3cqi,46px);letter-spacing:-.03em;white-space:nowrap;color:var(--papier);background:linear-gradient(#0000 5px,var(--b76) 5px 8px,#0000 8px calc(100% - 8px),var(--b76) calc(100% - 8px) calc(100% - 5px),#0000 0),repeating-linear-gradient(90deg,color-mix(in srgb,var(--papier) 7%,transparent) 0 1px,#0000 1px 4px),var(--b52);clip-path:polygon(0 0,100% 0,calc(100% - clamp(11px,3.1cqi,24px)) 50%,100% 100%,0 100%)}
/* les droits : la phrase continue, en grand, deux droits par rangée */
.lg-en{display:grid;grid-template-columns:repeat(2,max-content);gap:4px min(44px,8cqi);padding:14px 0 16px;font-family:var(--titre);font-size:min(34px,6.4cqi);line-height:1.16;letter-spacing:-.026em}
/* l'adresse */
.lg-do{display:grid;gap:18px}.lg-ec{display:flex;flex-wrap:wrap;align-items:end;gap:14px 28px;padding:24px 28px 26px;background:var(--pale)}.lg-ec p{flex:1 1 420px;max-width:none}.lg-ad{display:block;margin-top:6px;font-family:var(--titre);font-weight:800;font-size:clamp(25px,2.65vw,38px);line-height:1.15;letter-spacing:-.03em;white-space:nowrap}.lg-ad a{font-weight:800;color:var(--encre)}.lg-ad code{${trait('0%')};transition:background-size .3s cubic-bezier(.3,.7,.2,1)}:is([data-choisie],.lg-cl:target) .lg-ad code,.lg-ec[data-copie] .lg-ad code{background-size:100% 84%}
.lg .lg-co{font:inherit;font-weight:700;font-size:17px;line-height:1;cursor:pointer;min-width:112px;min-height:50px;padding:0 22px;border:0;border-radius:4px;background:var(--encre);color:var(--papier);transition:box-shadow .18s,translate .18s}@media (hover:hover){.lg .lg-co:hover{translate:3px -3px;box-shadow:-5px 5px 0 var(--b64)}}.lg .lg-co:active{translate:0 0;box-shadow:none}.lg-ec[data-copie] .lg-co{background:var(--btn);color:var(--btnt)}

/* ── le tableau : quatre colonnes, la durée en grand */
.lg-tb{width:100%;border-collapse:collapse;font-size:17px;line-height:1.38;table-layout:fixed}.lg-tb caption{text-align:left;font-weight:600;color:var(--encre-2);padding-bottom:14px}.lg-tb :is(th,td){text-align:left;vertical-align:top;padding:16px 18px 16px 0}.lg-tb thead th{font-weight:800;padding-block:0 10px;border-bottom:4px solid var(--encre)}.lg-tb tbody tr{border-bottom:2px solid var(--b90)}.lg-tb tbody th{font-weight:700}.lg-t4 th:first-child{width:29%}.lg-t4 th:nth-child(3){width:25.200%}.lg-t4 th:nth-child(4){width:21.500%}
.lg-t4 td:nth-child(3) .lg-r{display:block;width:max-content;font-family:var(--titre);font-size:29px;letter-spacing:-.03em;margin-bottom:5px}.lg-tb tbody .lg-r{font-size:1.1em}.lg-tb{--sur-l:color-mix(in srgb,var(--btn) 34%,var(--papier))}.lg-tb tr[data-choisie]>*{background:var(--sur-l)}.lg .lg-nt{color:var(--encre-2);max-width:36em}

/* ── le bas de la feuille : le paraphe, et le chat qui est passé dessus */
.lg-bas{grid-column:3/5;display:flex;align-items:center;padding:44px 0 22px var(--cn);margin-right:calc(-1*var(--pd))}.lg-sg{flex:none;width:250px;height:auto;overflow:visible}.lg-sg path{fill:none;stroke:var(--encre);stroke-width:4.200;stroke-linecap:round;stroke-linejoin:round}
.lg-pattes{flex:1;min-width:0;height:246px;margin-left:-46px;overflow:hidden;fill:var(--b76)}

/* ── sous la feuille, les deux autres */
.lg-f{z-index:1}.lg-fin{position:relative;z-index:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:24px 48px;align-items:start;margin-inline:max(clamp(18px,3.9vw,56px),calc((100vw - 1400px)/2));padding:74px 0 96px 44px;color:var(--sur-champ)}.lg .lg-fin h2{font-size:clamp(28px,2.6vw,38px);line-height:1.06;max-width:7em}.lg .lg-fin ul{grid-column:2;list-style:none;margin:-92px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 26px}
.lg-fin a{display:flex;align-items:end;height:254px;padding:0 28px 26px;font-family:var(--titre);font-weight:800;font-size:clamp(23px,2vw,29px);line-height:1.1;letter-spacing:-.022em;text-decoration:none;color:var(--encre);background:var(--lgg) 0 0/${GRAIN.taille}px,var(--b90);box-shadow:-10px 14px 0 ${OMBRE};rotate:.8deg;transform-origin:50% 0;transition:translate .28s cubic-bezier(.2,.9,.3,1.2)}.lg-fin li+li a{height:224px;rotate:-.9deg;background-color:var(--b76)}.lg-fin a:is(:hover,:focus-visible){translate:0 18px}.lg-fin a:is(:hover,:focus-visible) span{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:6px}

/* ── la cire et le tampon : trois aplats par relief */
.lg-c0{fill:color-mix(in srgb,var(--encre) 20%,transparent)}.lg-c1{fill:var(--champ)}.lg-c2{fill:var(--sol)}.lg-c3{fill:var(--b58)}.lg-c4{fill:var(--c1)}.lg-c5{fill:var(--b45)}.lg-g0{stroke:var(--sol)}.lg-g1{stroke:var(--b52)}
.lg-s0{color:var(--sol)}.lg-s1{color:var(--b58)}.lg-s2{color:var(--b90)}
.lg-b0{fill:color-mix(in srgb,var(--encre) 17%,transparent)}.lg-b1{fill:var(--b45)}.lg-b2{fill:var(--b64)}
.lg-g2{stroke:var(--b76)}.lg-t0{fill:var(--encre)}.lg-t1{fill:var(--nuit)}.lg-t2{fill:var(--c3)}.lg-t3{fill:var(--b76)}.lg-v1{fill:var(--b76)}.lg-v2{fill:var(--b90)}.lg-v3{fill:var(--b58)}.lg-p1{fill:var(--b64)}.lg-p2{fill:var(--b90)}.lg-p3{fill:var(--b45)}
/* trois nombres pour toute la chute : --lgt, l'angle (0 debout, 90 couché) ; --lgz, la hauteur ; --lgu, le chemin, du sceau à sa place. Une pièce vue de bout se ferme du cosinus, vue de côté elle s'ouvre du sinus ; l'ombre est celle d'une lampe en haut à droite, placée assez haut pour qu'elle ne touche jamais une ligne de texte (--ax --ay : ce que l'ombre d'un objet debout parcourt ; --zx --zy : ce qu'elle gagne quand il monte). Au repos : couché à gauche du sceau, l'empreinte tournée vers lui */
.lg-scelle{--ax:.5;--ay:.36;--zx:.55;--zy:.2;--si:sin(var(--lgt));--co:cos(var(--lgt));--tx:calc(120 - 137*var(--lgu));--ty:calc(118 + 14*var(--lgu) - 30*sin(var(--lgu)*180deg));--tr:calc(var(--lgu)*-9deg);--vx:calc(-1*var(--ax)*var(--co) - var(--si)*cos(var(--tr)));--vy:calc(var(--ay)*var(--co) - var(--si)*sin(var(--tr)))}
.lg-st{transform:translate(calc(var(--tx)*1px),calc(var(--ty)*1px)) rotate(var(--tr)) scale(calc(1 + var(--lgz)/420));--lo:var(--si)}
.lg-st0{opacity:calc(.2 - var(--lgz)/1700);transform:translate(calc((var(--tx) - 10 - var(--zx)*var(--lgz))*1px),calc((var(--ty) + 13 + var(--zy)*var(--lgz))*1px)) rotate(calc(atan2(var(--vy),var(--vx)) - 180deg));--lo:hypot(var(--vx),var(--vy))}
.lg-sm{transform:scaleX(var(--lo))}.lg-sk{transform:translateX(calc(var(--lo)*-193px));opacity:calc((1 - var(--si))*16)}.lg-so{transform:translateX(calc(var(--si)*-9px)) scaleX(var(--co))}.lg-sb{transform:translateX(calc(var(--si)*9px)) scaleX(var(--co))}.lg-sc{transform:translateX(calc(var(--si)*-44px)) scaleX(var(--co))}.lg-sd{transform:scaleX(var(--si))}.lg-sv{opacity:calc((var(--si) - .8)*5)}

/* une colonne de texte trop étroite pour deux : la valeur passe sous son libellé */
@container (max-width:524px){.lg-no,.lg-fi{grid-template-columns:minmax(0,1fr)}.lg-fi li,.lg-no li{row-gap:0}.lg-no{row-gap:16px}}
@media (min-width:901px) and (max-width:1180px){.lg-f{--cq:262px;--cr:40px;--cn:92px;--pg:28px}.lg-nav a{font-size:16px}.lg-n{margin-right:18px}.lg-sn{right:calc(100% + 18px)}.lg-e{padding-right:8px}}
@media (max-width:1180px){/* le tableau : sept fiches, chaque valeur garde l'étiquette de sa colonne */.lg-tb,.lg-tb :is(tbody,tr,th,td,caption){display:block;width:auto!important}.lg-tb thead{position:absolute;clip-path:inset(50%)}.lg-tb tbody tr{padding:16px 0 14px;border-top:4px solid var(--encre);border-bottom:0}.lg-tb tbody :is(th,td){padding:0}.lg-tb tbody th{font-size:19px;line-height:1.3;margin-bottom:8px}.lg-tb td{display:grid!important;grid-template-columns:145px minmax(0,1fr);gap:7px;padding:5px 0!important;line-height:1.4}.lg-tb td::before{content:attr(data-t);font-size:16px;font-weight:600;color:var(--encre-2)}.lg-t4 td:nth-child(3) .lg-r{font-size:25px;margin-bottom:2px}.lg-tb tr[data-choisie]{background:var(--sur-l);box-shadow:0 0 0 8px var(--sur-l)}.lg-tb tr[data-choisie]>*{background:none}}
@media (max-width:900px){.lg{padding-top:86px}.lg-f{display:block;margin:0;padding:0 20px;box-shadow:0 -6px 0 var(--b90),0 -12px 0 var(--b76)}
/* le premier écran : le sceau flotte à droite du titre, la réponse, puis dix touches */.lg-o{padding-top:2px}.lg .lg-o .fil{margin:0 0 -4px}.lg-o .fil a{min-height:44px}
.lg-ob{position:relative;float:right;left:auto;top:auto;translate:none;width:98px;height:82px;margin:-17px -19px -4px 4px}.lg-scelle :is(.lg-st,.lg-st0){display:none}
.lg .lg-o h1{font-size:clamp(31px,9.500vw,56px);line-height:1.02}.lg .lg-rp{text-wrap:wrap;margin-top:14px;font-size:16.500px;line-height:1.44;letter-spacing:0}.lg .lg-ve{margin-top:9px;font-size:16px;line-height:1.35}
.lg-nav{position:static;margin:14px -6px 0}.lg-rub,.lg-k,.lg-e::after{display:none}.lg .lg-nav ol{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.lg-nav li{height:auto}.lg-nav a{min-height:50px;padding:6px 10px;font-size:16px;line-height:1.18;background:var(--pale)}.lg-e{padding:0}/* les touches ne suivent pas la lecture : une touche qui passerait en gras prendrait une ligne et décalerait la page */.lg-nav a[aria-current] .lg-e{font-weight:600}
.lg-int{position:static;margin:14px -6px 0}.lg .lg-int .lg-au{position:static;clip-path:none;margin:0 10px 6px;font-weight:700;font-size:16px}.lg .lg-int ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.lg-int a{min-height:50px;height:100%;padding:6px 10px;line-height:1.18;clip-path:none;background:var(--b90)}
/* une clause : le numéro est un bout de ruban, à droite du titre ; il ramène aux questions */.lg-cl{display:block;padding-top:58px}.lg .lg-f .lg-cl[id]{scroll-margin-top:46px}.lg-tt{display:flow-root}.lg .lg-cl h2{font-size:clamp(24px,7.900vw,40px)}.lg .lg-q{margin-top:8px;font-size:17px}
.lg-n{float:right;margin:-14px 0 0 14px;min-width:46px;min-height:78px;padding:10px 6px 0;text-align:center;color:var(--papier);background:${RUBAN};clip-path:polygon(0 0,100% 0,100% 100%,50% calc(100% - 13px),0 100%)}.lg-n b{font-size:25px;line-height:1.1;letter-spacing:-.02em}.lg-n span{position:static;display:block;padding:0 6px}.lg-sq .lg-n{margin-top:-30px}.lg-sq .lg-tx{margin-top:14px}.lg-n .lg-kt{width:32px;margin:-2px auto 0}.lg-n::after{content:"";display:block;width:9px;height:9px;margin:5px auto 0;border:solid var(--b90);border-width:3px 0 0 3px;rotate:45deg;transition:translate .18s}.lg-n:active::after{translate:0 -4px}.lg-rv{display:block;position:absolute;inset:0;z-index:1}.lg .lg-rv:focus-visible{outline:3px solid var(--papier);outline-offset:-7px}
.lg-tx{margin-top:18px;gap:15px;font-size:17.500px;line-height:1.55}.lg .lg-cl h3{font-size:21px;margin-top:14px}.lg-sn{position:static;margin-right:.3em}.lg-pu{gap:10px}.lg-pu li{padding-left:22px}
.lg-no{row-gap:14px}.lg-no b{font-size:25px}
.lg-du{gap:16px}.lg-du li{gap:6px}
@container (max-width:460px){.lg-en{grid-template-columns:minmax(0,1fr);font-size:29px;padding:10px 0 12px}}
.lg-ec{padding:18px 16px 20px;margin-inline:-6px;gap:14px}.lg-ec p{flex-basis:100%}.lg-ad{font-size:clamp(22px,7vw,34px)}.lg .lg-co{flex:1 1 200px;max-width:348px}
.lg-bas{padding:26px 0 8px;margin-right:-20px}.lg-sg{width:150px}.lg-pattes{margin-left:-34px}
.lg-fin{display:block;margin:0;padding:52px 20px 64px}.lg .lg-fin h2{font-size:30px;max-width:none}.lg .lg-fin ul{margin:20px 0 0;gap:0 10px}.lg-fin a,.lg-fin li+li a{height:148px;padding:0 14px 16px;font-size:19px}}
/* une fenêtre plus haute que tout écran : rien n'y défile, le ruban est donc déjà déroulé, du sceau jusque sous le bord de la feuille */
@media (min-height:1601px) and (min-width:901px){.lg-nav{--y:100%}.lg-nav .lg-rub{bottom:0}.lg-f::before,.lg-f::after{content:"";position:absolute;top:calc(var(--hz) + 60px);bottom:-58px;left:calc(var(--pg) + var(--cq));width:var(--cr);background:${RUBAN};clip-path:polygon(0 0,100% 0,100% 100%,50% calc(100% - 14px),0 100%)}.lg-f::before{translate:-8px 6px;background:color-mix(in srgb,var(--encre) 17%,transparent)}}
@media (max-width:480px){.lg-o .fil li:last-child{position:absolute;clip-path:inset(50%)}}
@supports (animation-timeline:view()){@media ${anime}{.lg-nav{transition:--lgk .55s cubic-bezier(.35,.9,.3,1)}
.lg-scelle{animation:lg-tampon 1.1s .1s both}
@keyframes lg-tampon{0%{--lgt:0deg;--lgz:0;--lgu:0;animation-timing-function:cubic-bezier(.3,0,.3,1)}24%{--lgt:0deg;--lgz:64;--lgu:.03;animation-timing-function:cubic-bezier(.5,0,.6,1)}72%{--lgt:70deg;--lgz:52;--lgu:.95;animation-timing-function:cubic-bezier(.5,0,1,.8)}88%{--lgt:90deg;--lgz:0;--lgu:1;animation-timing-function:ease-out}94%{--lgz:5;animation-timing-function:ease-in}100%{--lgt:90deg;--lgz:0;--lgu:1}}
@media (max-width:900px){.lg-scelle{--ax:.25;--ay:.17;--zx:.12;--zy:.08;--tx:calc(120 + 420*var(--lgu));--ty:calc(118 - 60*var(--lgu));--tr:calc(var(--lgu)*10deg);animation:lg-tamponm .8s .1s both}.lg-scelle :is(.lg-st,.lg-st0){display:inline;animation:lg-parti .9s both}}
@keyframes lg-tamponm{0%{--lgt:0deg;--lgz:0;--lgu:0;animation-timing-function:cubic-bezier(.3,0,.4,1)}36%{--lgt:0deg;--lgz:90;--lgu:.04;animation-timing-function:cubic-bezier(.6,0,.9,.6)}100%{--lgt:14deg;--lgz:330;--lgu:1}}
@keyframes lg-parti{0%,99%{visibility:visible}100%{visibility:hidden}}}}
`;
