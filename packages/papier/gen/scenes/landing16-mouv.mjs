const temps = `
@media (prefers-reduced-motion:no-preference){
/* l'ouverture : le tiroir lâche d'un cran, les papiers jaillissent, elle rebondit, le listing se déplie pan par pan */
.lt-l,.lt-tb{animation:lt-lache .62s cubic-bezier(.4,0,.3,1) .12s backwards}
@keyframes lt-lache{0%{translate:0 -18px}46%{translate:0 5px}72%{translate:0 -2px}100%{translate:0 0}}
.tas-av>g{animation:lt-jaillit .6s cubic-bezier(.2,.8,.3,1) .14s backwards}.tas-av>g:nth-child(2n){animation-delay:.2s}.tas-av>g:nth-child(3n){animation-delay:.25s}
@keyframes lt-jaillit{0%{translate:0 26px}55%{translate:0 -9px}80%{translate:0 2px}100%{translate:0 0}}
.tas-elle{animation:lt-rebond .7s .16s backwards}
@keyframes lt-rebond{0%{translate:0 9px;animation-timing-function:steps(3,end)}30%{translate:0 -15px;animation-timing-function:steps(3,end)}62%{translate:0 3px;animation-timing-function:steps(2,end)}82%{translate:0 -4px;animation-timing-function:steps(2,end)}100%{translate:0 0}}
.lt-bande{animation:lt-deplie .75s steps(5,end) .2s backwards}
@keyframes lt-deplie{from{clip-path:inset(0 -14px 100% -14px)}to{clip-path:inset(0 -14px 0 -14px)}}
/* le choix : la feuille s'ouvre sur toute la largeur, se déchire en deux, et votre part se signe */
@media (min-width:1261px){.lt-fi:has(input:checked) .lt-res{transition:clip-path .42s cubic-bezier(.3,.9,.3,1)}}
@media (max-width:1260px){.lt-fi:has(input:checked) .lt-res{animation:lt-deroule .32s cubic-bezier(.3,.9,.3,1)}@keyframes lt-deroule{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}}
.lt-fi:has(input:checked) .lt-mo0{animation:lt-tire-a .36s cubic-bezier(.3,1.7,.5,1) .36s backwards}.lt-fi:has(input:checked) .lt-mo1{animation:lt-tire-b .36s cubic-bezier(.3,1.7,.5,1) .36s backwards}
@keyframes lt-tire-a{from{translate:5px 0}}@keyframes lt-tire-b{from{translate:-9px 0}}
@media (max-width:700px){@keyframes lt-tire-a{from{translate:0 0}}@keyframes lt-tire-b{from{translate:0 -10px}}}
.lt-pa-d path{stroke-dasharray:1 1.2}.lt-fi:has(input:checked) .lt-pa-d path{animation:lt-trace .5s linear .66s backwards}.lt-fi:has(input:checked) .lt-pa-d path+path{animation:lt-trace .2s linear 1.14s backwards}
@keyframes lt-trace{0%{stroke-dashoffset:1.05;opacity:0}2%{opacity:1}100%{stroke-dashoffset:0}}
/* la main : le tiroir s'éclaire et sa poignée cède ; un prix, lui, ne bouge jamais */
.lt-tab tr>*,.lt-carte,.lt-f{transition:background .2s}.lt-tab tr:hover>*,.lt-carte:hover{background:var(--bois-2)}.lt-fic :is(.lt-co-a,.lt-co-b),.qc-p{transition:translate .28s cubic-bezier(.3,1.8,.5,1)}:is(tr,.lt-carte):hover .lt-fic :is(.lt-co-a,.lt-co-b),.qc>li:hover .qc-p{translate:0 4px}
.lt-usee .lt-co{transition:rotate .5s cubic-bezier(.3,2.6,.5,1)}.lt-usee:hover .lt-co{rotate:-3deg}
/* les tiroirs plats : la feuille descend de sous la façade */
@supports (interpolate-size:allow-keywords){.lt-ql details{interpolate-size:allow-keywords}.lt-ql details::details-content{block-size:0;overflow:clip;overflow-clip-margin:12px;transition:block-size .34s cubic-bezier(.3,.9,.4,1),content-visibility .34s allow-discrete}.lt-ql details[open]::details-content{block-size:auto}}
/* l'envoi : la feuille se plie, glisse dans l'enveloppe, le rabat se ferme */
.lt-parti .lt-fo{animation:lt-plie .5s cubic-bezier(.4,0,.5,1)}
@keyframes lt-plie{0%{visibility:visible;clip-path:inset(0 0 0 -14px)}55%{visibility:visible;clip-path:inset(0 0 66% -14px)}100%{visibility:visible;clip-path:inset(0 6% 72% 6%);transform:translateY(24px) scale(.8)}}
.lt-parti .en-f{animation:lt-entre .5s cubic-bezier(.5,0,.4,1) .5s backwards}@keyframes lt-entre{from{translate:0 -92%}}
.lt-parti .en-r{transform-origin:0 0;animation:lt-rabat-f .26s ease-in 1s backwards}@keyframes lt-rabat-f{from{transform:scaleY(-1)}}
.lt-parti .lt-envoyee{animation:lt-dit .2s 1.3s backwards}@keyframes lt-dit{from{opacity:0}}
}
`;
const defile = `
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
/* la barre du haut : claire comme le bois au départ, pleine avant que le titre ne passe dessous */
.page>.entete:not(.sur-barre)::before{animation-timeline:scroll(root block);animation-range:12px 40px}
.lt-fen{animation:lt-loin linear both;animation-timeline:view();animation-range:exit 0% exit 100%}@keyframes lt-loin{to{translate:0 90px}}

/* ── la réponse. Le même papier passe de tiroir en tiroir : il sort du premier, on le surligne ; il ressort en logiciel et se remplit ; il ressort une dernière fois et attend une signature */
.lt-rp{timeline-scope:--sig;--sw:min(calc(var(--li) - 90px),224px)}
.lt-do{view-timeline:--do block}.lt-do3{view-timeline:--do block,--sig block}
.do-f{animation:lt-sort cubic-bezier(.3,.1,.4,1) both;animation-timeline:--do;animation-range:cover 2% cover 25%}
@keyframes lt-sort{from{translate:0 calc(-100% - 2px)}to{translate:0 0}}
.do-b .do-v::before{transform-origin:0 50%;animation:lt-large linear both;animation-timeline:--do;animation-range:cover calc(26% + var(--j)*5%) cover calc(30.500% + var(--j)*5%)}
.do-x{transform-origin:0 50%;animation:lt-large steps(7,end) both;animation-timeline:--do;animation-range:cover calc(26% + var(--j)*5%) cover calc(30.500% + var(--j)*5%)}
@keyframes lt-large{from{transform:scaleX(0)}to{transform:scaleX(1)}}
/* elle arrive en roulant sur son échelle, attrape le début de la ligne, et signe en repartant : l'échelle et le trait avancent du même pas */
.lt-ec{animation:lt-roule linear both;animation-timeline:--sig;animation-range:cover 5% cover 50%}
@keyframes lt-roule{0%{transform:translateX(280px);animation-timing-function:cubic-bezier(.3,.2,.4,1)}50%{transform:translateX(calc(var(--sw)*-.84))}58%{transform:translateX(calc(var(--sw)*-.84))}100%{transform:translateX(0)}}
.do-s2{animation:lt-signe linear both;animation-timeline:--do;animation-range:cover 31.100% cover 50%}
@keyframes lt-signe{0%{clip-path:inset(-14% 112% -14% -9%)}1%{clip-path:inset(-14% 92% -14% -9%)}98%{clip-path:inset(-14% 8% -14% -9%)}100%{clip-path:inset(-14% -9% -14% -9%)}}
.ec-br{transform-origin:48.300px 81.700px;animation:lt-ecrit linear both;animation-timeline:--sig;animation-range:cover 31.100% cover 50%}
@keyframes lt-ecrit{0%{transform:rotate(-24deg);animation-timing-function:steps(2,end)}13%{transform:rotate(15deg);animation-timing-function:steps(3,end)}26%{transform:rotate(-34deg);animation-timing-function:steps(2,end)}38%{transform:rotate(-3deg);animation-timing-function:steps(2,end)}48%{transform:rotate(-22deg);animation-timing-function:steps(2,end)}62%{transform:rotate(-6deg);animation-timing-function:steps(2,end)}74%{transform:rotate(-19deg);animation-timing-function:steps(2,end)}86%{transform:rotate(-7deg);animation-timing-function:steps(2,end)}100%{transform:rotate(0)}}
/* au téléphone, elle se redresse dans le tiroir, passe le bras par-dessus la façade et signe */
.lt-ed-corps>g:last-child{animation:lt-leve steps(5,end) both;animation-timeline:--sig;animation-range:cover 8% cover 27%}
@keyframes lt-leve{from{translate:0 104px}to{translate:0 0}}
.lt-ed-bras{animation:lt-passe steps(1,end) both;animation-timeline:--sig;animation-range:cover 25% cover 27%}@keyframes lt-passe{from{visibility:hidden}to{visibility:visible}}
.lt-ed-bras>g{transform-box:view-box;transform-origin:173.900px 84.900px;animation:lt-gribouille linear both;animation-timeline:--sig;animation-range:cover 31.100% cover 50%}
@keyframes lt-gribouille{0%,100%{rotate:0deg;animation-timing-function:steps(2,end)}16%{rotate:-7deg;animation-timing-function:steps(2,end)}32%{rotate:4deg;animation-timing-function:steps(2,end)}50%{rotate:-6deg;animation-timing-function:steps(2,end)}68%{rotate:3deg;animation-timing-function:steps(2,end)}84%{rotate:-4deg;animation-timing-function:steps(2,end)}}
/* le pli s'ouvre : la bande étroite devient la page qui répond */
.lt-rep-pli,.rp-pli{animation:lt-ouvre linear backwards;animation-timeline:view();animation-range:entry 0% cover 28%}
@keyframes lt-ouvre{from{clip-path:polygon(calc(100% - var(--lp,var(--li))) 0,100% 0,100% 100%,calc(100% - var(--lp,var(--li))) 100%)}}

/* ── la preuve. Le site monte de son tiroir, la feuille le suit */
.pv-m{view-timeline:--pv block}.pv-i,.pv-fe{animation:lt-debout cubic-bezier(.2,.7,.3,1) both;animation-timeline:--pv;animation-range:cover 2% cover 26%}.pv-fe{animation-range:cover 7% cover 30%}
@keyframes lt-debout{from{translate:0 104px}to{translate:0 0}}
/* l'agent coche, s'arrête, et attend : c'est le tampon qui donne l'accord */
.ac-v{animation:lt-coche steps(1,end) both;animation-timeline:--pv;animation-range:cover calc(32% + var(--j)*4%) cover calc(33% + var(--j)*4%)}.ac-der .ac-v{animation-range:cover 53% cover 54%}
@keyframes lt-coche{from{opacity:0}to{opacity:1}}
.ac-t .ob-ta{animation:lt-tampon linear both;animation-timeline:--pv;animation-range:cover 44% cover 57%}
@keyframes lt-tampon{0%{translate:34px -92px;animation-timing-function:cubic-bezier(.6,0,.9,.5)}44%{translate:-96px 34px}58%{translate:-96px 34px;animation-timing-function:cubic-bezier(.2,.6,.4,1)}100%{translate:0 0}}
.ac-t .ob-em{animation:lt-coche steps(1,end) both;animation-timeline:--pv;animation-range:cover 49.500% cover 50.500%}
/* l'agent écrit la page ligne à ligne, puis elle entre dans le site */
.re-l{transform-box:fill-box;transform-origin:0 50%;animation:lt-large steps(9,end) both;animation-timeline:--pv;animation-range:cover calc(28% + var(--j)*3%) cover calc(31% + var(--j)*3%)}
.re-c{animation:lt-coche steps(1,end) both;animation-timeline:--pv;animation-range:cover 45% cover 46%}
.re-g{animation:lt-entre-g cubic-bezier(.5,0,.3,1) both;animation-timeline:--pv;animation-range:cover 47% cover 57%}@keyframes lt-entre-g{from{translate:-44px 0}to{translate:0 0}}
/* derrière Simon, les papiers qui attendent leur premier client */
.pv-ph{view-timeline:--pi block}.pv-pa .lf{animation:lt-pousse cubic-bezier(.2,.7,.3,1.300) both;animation-timeline:--pi;animation-range:cover 12% cover 34%}.pv-pa .lf:nth-child(2){animation-range:cover 16% cover 38%}.pv-pa .lf:nth-child(3){animation-range:cover 20% cover 42%}
@keyframes lt-pousse{from{translate:0 190px}to{translate:0 0}}

/* ── les prix. Les piles montent feuille à feuille, la plus haute finit la dernière */
.lt-piles{view-timeline:--piles block}
.pi{animation:lt-monte steps(26,end) both;animation-timeline:--piles;animation-range:cover 8% cover 25%}.pi-1{animation-range:cover 8% cover 32%}.pi-2{animation-range:cover 8% cover 42%}
@keyframes lt-monte{from{clip-path:inset(100% -20px -4px)}to{clip-path:inset(-20px -20px -4px)}}
/* elle laisse filer sa ficelle, et « Gratuit » descend jusqu'à son tiroir ; les étiquettes qui portent un prix restent immobiles */
tr:has(.lt-tag-g){view-timeline:--fil block;--hf:calc(var(--ch) + 126px);--df:calc(var(--ch) + 58px)}
@media (max-width:900px){tr:has(.lt-tag-g){--hf:101px}}
.lt-tab .lt-tag-g{animation:lt-descend cubic-bezier(.4,0,.4,1) both,lt-balance linear both;animation-timeline:--fil;animation-range:cover 4% cover 30%,cover 30% cover 46%}
.lt-tab .lt-tag-g{z-index:5}.px-fil{z-index:6;animation:lt-file cubic-bezier(.4,0,.4,1) both;animation-timeline:--fil;animation-range:cover 4% cover 30%}
@keyframes lt-descend{from{translate:0 calc(var(--df)*-1)}to{translate:0 0}}@keyframes lt-file{from{height:calc(var(--hf) - var(--df));bottom:calc(50% + var(--df))}to{height:var(--hf);bottom:50%}}
@keyframes lt-balance{0%{rotate:0deg}26%{rotate:calc(var(--bal,1)*-5deg)}54%{rotate:calc(var(--bal,1)*3deg)}80%{rotate:calc(var(--bal,1)*-1.500deg)}100%{rotate:0deg}}

/* ── ce qui manquait. L'essai, un papier debout au bord du tiroir, vacille et tombe dedans ; l'outil en sort */
.qc-b{view-timeline:--qc block;--di:calc(var(--i)*2.500%)}
.qc-f{animation:lt-tombe linear both;animation-timeline:--qc;animation-range:cover calc(12% + var(--di)) cover calc(42% + var(--di))}
@keyframes lt-tombe{0%{translate:-14% -12%;rotate:9deg;animation-timing-function:cubic-bezier(.4,0,.6,1)}18%{translate:-20% -14%;rotate:-2deg;animation-timing-function:cubic-bezier(.6,0,.9,.5)}44%{translate:-8% 100%;rotate:26deg}56%{translate:-46% 90%;rotate:-6deg;animation-timing-function:cubic-bezier(.2,.8,.4,1)}100%{translate:-46% 0;rotate:-6deg}}
/* l’outil pousse pendant que le papier finit de tomber : le tiroir n’est jamais vide */
.qc-o{animation:lt-outil linear both;animation-timeline:--qc;animation-range:cover calc(21.500% + var(--di)) cover calc(42% + var(--di))}
@keyframes lt-outil{0%{translate:0 112%;animation-timing-function:cubic-bezier(.2,.7,.4,1)}70%{translate:0 -7%}100%{translate:0 0}}

/* ── les questions. Elle a fini de lire : en quelques pas, elle passe derrière le meuble, avant qu'on ne la retrouve à la fenêtre. Une seule fois la même femme par écran : ses pieds sont entrés depuis 360 px au plus, la tête de la fin n'arrive qu'à 397 */
.lt-li{animation:lt-derriere steps(1,end) both;animation-timeline:view();animation-range:entry calc(100% + 230px) entry calc(100% + 360px)}
@keyframes lt-derriere{0%{translate:0 0;clip-path:inset(-24px -2px -8px -24px)}18%{translate:18% -4px;clip-path:inset(-24px calc(18% - 2px) -8px -24px)}36%{translate:36% 0;clip-path:inset(-24px calc(36% - 2px) -8px -24px)}54%{translate:54% -4px;clip-path:inset(-24px calc(54% - 2px) -8px -24px)}72%{translate:72% 0;clip-path:inset(-24px calc(72% - 2px) -8px -24px)}90%{translate:90% -4px;clip-path:inset(-24px calc(90% - 2px) -8px -24px)}100%{translate:100% 0;clip-path:inset(-24px 100% -8px -24px)}}

/* ── la fin. Les tiroirs se ferment l'un après l'autre, le jour monte, la lampe s'éteint */
.lt-sa,.lt-sb{view-timeline:--fin block}
.sa-t{animation:lt-ferme linear both;animation-timeline:--fin;animation-range:entry calc(16% + var(--i)*9%) entry calc(30% + var(--i)*9%)}
@keyframes lt-ferme{0%{transform:translate(-6px,15px)}78%{transform:translate(0,-2px)}100%{transform:translate(0,0)}}
.sa-au1,.sa-au2,.sa-so{animation:lt-aube linear both;animation-timeline:--fin;animation-range:entry 34% entry 100%}.sa-so{--au:190px}.sa-au1{--au:118px}
@keyframes lt-aube{from{transform:translateY(var(--au,176px))}to{transform:translateY(0)}}
.sa-jet{animation:lt-eteint steps(1,end) both;animation-timeline:--fin;animation-range:entry 78% entry 79%}@keyframes lt-eteint{from{opacity:1}to{opacity:0}}
@keyframes lt-tampon-m{0%{translate:34px -92px;animation-timing-function:cubic-bezier(.4,0,.8,.6)}18%{translate:14px 10px;animation-timing-function:cubic-bezier(.3,0,.6,1)}44%{translate:-96px 34px}58%{translate:-96px 34px;animation-timing-function:cubic-bezier(.4,0,.7,1)}84%{translate:10px 22px}100%{translate:0 0}}
@media (max-width:900px){.ac-t .ob-ta{animation-name:lt-tampon-m}.lt-rp{--lp:var(--lm);--sw:0px}.lt-tag{--bal:.6}.qc-b{--di:0%}.pv-i,.pv-fe{--mo:80px}.sa-so{--au:110px}.sa-au1{--au:70px}.sa-au2{--au:104px}
.sa-t{animation-range:entry calc(24% + var(--i)*30%) entry calc(60% + var(--i)*30%)}}
}}
`;
export const cssMouv = temps + defile;
