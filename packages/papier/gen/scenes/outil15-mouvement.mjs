export const cssMouvement = `
@media (prefers-reduced-motion:no-preference){
/* a l'arrivee : la ligne du titre se compose lettre a lettre, la lampe se pose, la main descend un caractere */
.ol-l2>b{animation:ol-tombe .34s cubic-bezier(.5,0,.85,.55) calc(.2s + var(--i)*17ms) both}
.ov-lampe{transform-origin:50% -300%;animation:ov-lampe 3.200s ease-out .1s both}@keyframes ov-lampe{0%{rotate:2.600deg}28%{rotate:-1.600deg}52%{rotate:.9deg}74%{rotate:-.4deg}100%{rotate:0deg}}
.ov-bras .ob-bras{animation:ov-bras 3.600s cubic-bezier(.45,0,.3,1) 1s 3 both}@keyframes ov-bras{0%,100%{transform:rotate(0)}30%{transform:rotate(3.400deg)}38%{transform:rotate(4.200deg)}46%{transform:rotate(3.400deg)}}
.ov-qui .ob-tete{animation:ov-tete 3.600s cubic-bezier(.45,0,.3,1) 1s 3 both}@keyframes ov-tete{0%,100%{transform:rotate(0)}34%,46%{transform:rotate(2.200deg)}}
.of-vap path{animation:of-vap 3.400s ease-in-out infinite alternate}@keyframes of-vap{0%{translate:0 3px;scale:.94 1}100%{translate:0 -4px;scale:1.06 1}}
}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
/* le comptoir du soir : la page que l'on vient de remplir tombe de la section d'avant et se pose contre le cahier */
.oe-s{view-timeline:--oes block}
.oe-page{animation:oe-tombe linear both;animation-timeline:--oes;animation-range:entry 12% cover 43%}@keyframes oe-tombe{0%{translate:34px -92vh;rotate:-11deg;animation-timing-function:cubic-bezier(.45,0,.8,.6)}78%{translate:0 0;rotate:4deg;animation-timing-function:ease-out}90%{translate:0 0;rotate:.2deg}100%{translate:0 0;rotate:1.200deg}}
.oe-cahier{animation:oe-cahier linear both;animation-timeline:--oes;animation-range:entry 40% cover 47%}@keyframes oe-cahier{0%,62%{rotate:-1deg}84%{rotate:-6deg}100%{rotate:-4deg}}
/* au telephone, elle se redresse contre le cahier sans jamais sortir de l'ecran : on y arrive par le bouton, le nom doit etre entier */
@media (max-width:900px){.oe-page{animation:oe-dresse linear both;animation-timeline:view();animation-range:entry 0% cover 34%}}@keyframes oe-dresse{0%{translate:14px 84px;rotate:-10deg;animation-timing-function:cubic-bezier(.3,.5,.5,1)}70%{translate:0 0;rotate:2.600deg;animation-timing-function:ease-out}100%{translate:0 0;rotate:1.200deg}}
.of-s .oe-page{animation:none}
/* la forme : chaque bloc monte se serrer contre le precedent, puis les epreuves tombent sur les trois que l'on a lus, et leur chiffre se remet a l'endroit */
.oa-b{animation:oa-serre linear both;animation-timeline:view();animation-range:entry 0% entry 96%}@keyframes oa-serre{0%{translate:var(--dx,0) 96px;animation-timing-function:cubic-bezier(.3,.1,.6,.9)}88%{translate:0 -3px}100%{translate:0 0}}
.oa-2,.oa-5,.oa-9{--dx:34px}.oa-3,.oa-6{--dx:-24px}
.oa-tire{view-timeline:--oat block}.oa-tire .oa-f{transform-origin:0 0;animation:oa-epreuve linear both;animation-timeline:--oat;animation-range:entry 14% entry 96%}@keyframes oa-epreuve{0%{transform:translate(34px,-12px) rotate(8deg);animation-timing-function:cubic-bezier(.5,0,.85,.6)}72%{transform:translate(0,0) rotate(-1.200deg);animation-timing-function:ease-out}86%{transform:translate(0,0) rotate(.4deg)}100%{transform:none}}
.oa-tire::before{animation:oa-endroit linear both;animation-timeline:--oat;animation-range:entry 14% entry 100%}@keyframes oa-endroit{0%,58%{transform:scaleY(-1);color:var(--b90)}84%{transform:scaleY(.1);color:var(--b45)}100%{transform:scaleY(1);color:var(--encre)}}
.oa-coin{animation:oa-coin linear both;animation-timeline:view();animation-range:entry 0% cover 30%}@keyframes oa-coin{0%{translate:54px 0}80%{translate:-3px 0}100%{translate:0 0}}
/* l'article 3 : le chiffre de plomb se retourne, puis chaque filet tombe sur sa donnee et la raye */
.oi-p{view-timeline:--oip block}.oi-no{animation:oi-tourne linear both;animation-timeline:view();animation-range:entry 60% cover 40%}@keyframes oi-tourne{0%,22%{transform:scaleY(-1);color:var(--b76)}56%{transform:scaleY(.04);color:var(--b45)}88%{transform:scaleY(1.040);color:var(--encre)}100%{transform:scaleY(1);color:var(--encre)}}
.oi-p li{view-timeline:--oil block}.oi-f{animation:oi-filet linear both;animation-timeline:--oil;animation-range:entry 10% cover 19%}@keyframes oi-filet{0%{translate:var(--fx,64px) var(--fy,-86px);rotate:-86deg;scale:0 1}18%{scale:1 1}82%{translate:0 0;rotate:-20deg}100%{translate:0 0;rotate:-24deg}}
/* le premier part de plus bas : au-dessus de lui, il y a la regle a lire */.oi-p li:first-child .oi-f{--fy:-40px}
@media (max-width:900px){.oi-f{--fx:0px;--fy:-50px}.oi-p li:first-child .oi-f{--fy:-24px}}
.oi-r{animation:oi-raye linear both;animation-timeline:--oil;animation-range:cover 13% cover 25%}@keyframes oi-raye{0%{background-size:0 .3em}100%{background-size:100% .3em}}
/* trois feuilles que l'on vient de punaiser */
.oq-l li{view-timeline:--oqi block}.oq-f{transform-origin:50% -4px;animation:oq-pend linear both;animation-timeline:--oqi;animation-range:entry 8% cover 48%}@keyframes oq-pend{0%{rotate:var(--oqp,7deg)}40%{rotate:calc(var(--oqp,7deg)*-.5)}70%{rotate:calc(var(--oqp,7deg)*.2)}100%{rotate:0deg}}.oq-2{--oqp:-4deg}.oq-3{--oqp:9deg}
/* la loi : le rouleau encre la ligne exigee ; la loupe vient se poser sur la ligne controlee. Le mot et sa phrase sont en reserve, blancs sur le metal comme sur l'encre : entiers a chaque arret du defilement. Le rouleau appuie sur le mot, file sur la phrase, puis se range */
.ow-l li{view-timeline:--owi block}.ow-encre{background:linear-gradient(var(--nuit),var(--nuit)) 0 0/100% 100% no-repeat var(--b45)}.ow-encre,.ow-encre .ow-o{animation:ow-encre linear both;animation-timeline:--owi;animation-range:entry 10% cover 28%}@keyframes ow-encre{0%{background-size:0 100%}48%{background-size:27.400% 100%}78%{background-size:84% 100%}100%{background-size:100% 100%}}
.ow-encre .ow-o{animation-name:ow-roule}@keyframes ow-roule{0%{translate:max(-84vw,-1210px) 0}48%{translate:max(-58.800vw,-847px) 0}78%{translate:max(-6.700vw,-97px) 0}100%{translate:0 0}}.ow-encre>:is(h3,p){position:relative;z-index:1}
.ow-loupe .ow-o{animation:ow-glisse linear both;animation-timeline:--owi;animation-range:entry 40% cover 32%}@keyframes ow-glisse{0%{translate:32vw 0;animation-timing-function:cubic-bezier(.2,.6,.4,1)}100%{translate:0 0}}
/* la fin : la signature se trace, le bras qui signe la suit ; trois affiches se balancent sur leur fil */
.of-s{view-timeline:--ofs block}.of-sg{animation:of-signe linear both;animation-timeline:--ofs;animation-range:cover 26% cover 45%}@keyframes of-signe{0%{stroke-dashoffset:1.020}100%{stroke-dashoffset:0}}
.of-fil li{view-timeline:--ofi block}.of-fil a{animation:of-bal linear both;animation-timeline:--ofi;animation-range:entry 0% cover 50%}@keyframes of-bal{0%{rotate:var(--ofb,3deg)}38%{rotate:calc(var(--ofb,3deg)*-.6)}70%{rotate:calc(var(--ofb,3deg)*.3)}100%{rotate:0deg}}.of-fil li:nth-child(even){--ofb:-3.500deg}
}}
`;
