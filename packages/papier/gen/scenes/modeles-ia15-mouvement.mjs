import { POSES } from './modeles-ia15-motifs.mjs'; import { suite, n1 } from './modeles-ia15-outils.mjs';
const PAS = 9;
export const cssMouvement = `
@media (prefers-reduced-motion:no-preference){
/* en arrivant, une fois : l'enseigne tourne le coin, une autre consigne passe, puis la bonne ; les vitrines s'allument de gauche à droite */
@keyframes mx-coin-g{from{transform:translateX(0)}}@keyframes mx-coin-d{from{transform:translateX(-25%)}}
.mx-scene:not(.mx-scene-z) .mx-rb-g span{animation:mx-coin-g 2.7s .5s cubic-bezier(.45,0,.12,1) backwards}.mx-scene:not(.mx-scene-z) .mx-rb-d span{animation:mx-coin-d 2.7s .5s cubic-bezier(.45,0,.12,1) backwards}
@keyframes mx-neon{0%,20%{fill:var(--c1)}21%,30%{fill:var(--lum)}31%,52%{fill:var(--c1)}53%{fill:var(--lum)}}@keyframes mx-flaque{0%,52%{opacity:0}53%{opacity:1}}
${suite(4, (i) => `.mx-h .mx-bv-${i} .mx-f-vitre,.mx-h .mx-en:nth-child(${i + 1}) .mx-om .mx-f-lum{animation:mx-neon .62s ${n1(.25 + i * .32)}s linear backwards}`)}
.mx-h .mx-f-mxn{animation:mx-flaque .62s calc(.25s + var(--i)*.32s) linear backwards}
/* cinq cases, cinq plis : la feuille se replie à chaque case ; à la dernière, l'avion part */
@keyframes mx-plie{from{transform:scaleX(.72) rotate(-5deg)}60%{transform:scaleX(1.05) rotate(1deg)}}@keyframes mx-part{from{transform:translate(-190px,190px) rotate(-16deg)}70%{transform:translate(20px,-24px) rotate(5deg)}}@keyframes mx-trace{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(-20px -20px -20px -20px)}}
.mx-av{transform-box:view-box;transform-origin:50% 50%}
}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
/* 1. on descend du trottoir : les toits s'éloignent, le bonhomme se met en marche */
@keyframes mx-loin{to{transform:translateY(var(--mx-d))}}.mx-h .mx-pl0{--mx-d:70px}.mx-h .mx-pl1{--mx-d:38px}.mx-h :is(.mx-pl0,.mx-pl1){animation:mx-loin linear both;animation-timeline:scroll(root);animation-range:0 700px}
@keyframes mx-off{from{opacity:1}to{opacity:0}}@keyframes mx-on{from{opacity:0}to{opacity:1}}.mx-h .mx-feu-a{animation:mx-off steps(1) both;animation-timeline:scroll(root);animation-range:90px 91px}.mx-h .mx-feu-m{animation:mx-on steps(1) both;animation-timeline:scroll(root);animation-range:90px 91px}
/* 2. elle traverse, le ruban derrière elle ; au coin, il tombe */
.mx-couloir{view-timeline:--mx-tc block}@keyframes mx-marche{from{transform:translateX(calc(-100vw + 220px))}}
:is(.mx-marcheuse,.mx-deroule){animation:mx-marche linear both;animation-timeline:--mx-tc;animation-range:cover 12% cover 56%}
@keyframes mx-pas1{0%{visibility:visible}50%,100%{visibility:hidden}}@keyframes mx-pas2{0%{visibility:hidden}50%,100%{visibility:visible}}
.mx-p1{animation:mx-pas1 step-end ${PAS} both;animation-timeline:--mx-tc;animation-range:cover 12% cover 56%}.mx-p2{animation:mx-pas2 step-end ${PAS} both;animation-timeline:--mx-tc;animation-range:cover 12% cover 56%}
@keyframes mx-chute{from{clip-path:inset(0 -12px 100% -12px)}to{clip-path:inset(0 -12px -220px -12px)}}.mx-coin{animation:mx-chute linear both;animation-timeline:--mx-tc;animation-range:cover 55% cover 66%}
@keyframes mx-coule{from{clip-path:inset(0 0 100% -12px)}to{clip-path:inset(0 0 0 -12px)}}.mx-rep{view-timeline:--mx-tr block}.mx-retombe{animation:mx-coule linear both;animation-timeline:--mx-tr;animation-range:cover 31% cover 62%}
/* 3. le grand moment : l'immeuble arrive de biais, quatre lumières ; il présente la bonne vitrine, les trois autres s'éteignent. Le ruban descend jusqu'à la phrase choisie */
.mx-con{view-timeline:--mx-tq block}@keyframes mx-pose{from{translate:0 -470px}}.mx-op:has(:checked)::before{animation:mx-pose linear both;animation-timeline:--mx-tq;animation-range:cover 12% cover 36%}
@keyframes mx-tourne{from{--mx-biais:-52deg}}.mx-tb{animation:mx-tourne cubic-bezier(.3,0,.3,1) both;animation-timeline:--mx-tq;animation-range:cover 12% cover 42%}
@keyframes mx-nuit{from{--mx-noir:0}to{--mx-noir:1}}.mx-lieu{animation:mx-nuit linear both;animation-timeline:--mx-tq;animation-range:cover 39% cover 46%}
/* 4. une étiquette se colle : on l'appuie de gauche à droite */
@keyframes mx-colle{from{clip-path:inset(-8px 100% -14px 0)}to{clip-path:inset(-8px -8px -14px -12px)}}
.mx-tx-s{view-timeline:--mx-tt block}.mx-mur{view-timeline:--mx-ti block}.mx-toile{view-timeline:--mx-tv block}.mx-onde{view-timeline:--mx-to block}
.mx-vd{animation:mx-colle cubic-bezier(.3,0,.4,1) both}.mx-vd-texte{animation-timeline:--mx-tt;animation-range:cover 48% cover 55%}.mx-vd-image{animation-timeline:--mx-ti;animation-range:cover 37% cover 42%}.mx-vd-video{animation-timeline:--mx-tv;animation-range:cover 20% cover 27%}.mx-vd-voix{animation-timeline:--mx-to;animation-range:cover 47% cover 54%}
/* 5. la lettre passe le comptoir */
@keyframes mx-tend{from{transform:translate(52%,-34%) rotate(11deg) scale(.42)}55%{transform:translate(14%,-22%) rotate(6deg) scale(.86)}}.mx-lt{animation:mx-tend cubic-bezier(.3,0,.25,1) both;animation-timeline:--mx-tt;animation-range:cover 18% cover 47%}
/* 6. l'affiche se pose en trois lés, chacun se déroule ; l'homme monte d'un barreau pour le dernier */
@keyframes mx-le{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 0 0)}}@keyframes mx-tube{from{transform:translateY(-100%)}96%{transform:none;opacity:1}100%{transform:none;opacity:0}}
.mx-le{animation:mx-le linear both;animation-timeline:--mx-ti;animation-range:cover calc(7% + var(--i)*7%) cover calc(22% + var(--i)*7%)}.mx-le::after{content:"";position:absolute;inset:0;border-bottom:clamp(16px,2vw,30px) solid var(--b90);box-shadow:inset 0 -5px 0 var(--b76);animation:mx-tube linear both;animation-timeline:--mx-ti;animation-range:cover calc(7% + var(--i)*7%) cover calc(22% + var(--i)*7%)}
@keyframes mx-barreau{from{transform:translateY(56px)}}.mx-col .mx-g{animation:mx-barreau steps(1,end) both;animation-timeline:--mx-ti;animation-range:cover 20% cover 27%}
/* 7. publiez, signalez, évitez : la lampe s'allume, l'étiquette se balance, les planches se referment */
.mx-trio{view-timeline:--mx-t3 block}@keyframes mx-planche-a{from{transform:rotate(-64deg)}80%{transform:rotate(4deg)}}@keyframes mx-planche-b{from{transform:rotate(70deg)}80%{transform:rotate(-4deg)}}@keyframes mx-pend{0%{transform:rotate(26deg)}30%{transform:rotate(-14deg)}55%{transform:rotate(9deg)}80%{transform:rotate(-4deg)}}
.mx-pla{transform-box:view-box;transform-origin:184px 138px;animation:mx-planche-a ease-out both;animation-timeline:--mx-t3;animation-range:cover 24% cover 40%}.mx-plb{transform-box:view-box;transform-origin:184px 138px;animation:mx-planche-b ease-out both;animation-timeline:--mx-t3;animation-range:cover 30% cover 46%}.mx-eti{transform-box:view-box;transform-origin:314px 62px;animation:mx-pend ease-in-out both;animation-timeline:--mx-t3;animation-range:cover 18% cover 52%}.mx-lam{animation:mx-on steps(1) both;animation-timeline:--mx-t3;animation-range:cover 27% cover 28%}
/* 8. le film : six images, une à une ; dans la planche, l'image à l'écran se soulève */
.mx-cn{timeline-scope:--mx-tv}@keyframes mx-film{from{transform:translateX(0)}to{transform:translateX(${n1(-10000 * (POSES - 1) / POSES) / 100}%)}}.mx-film{animation:mx-film steps(${POSES},jump-none) both;animation-timeline:--mx-tv;animation-range:cover 27% cover 63%}
@keyframes mx-leve{0%,100%{transform:none}2%,98%{transform:translateY(-8px)}}.mx-pb svg{animation:mx-leve linear both;animation-timeline:--mx-tv}${suite(POSES, (f) => `.mx-pb svg:nth-child(${f + 1}){animation-range:cover ${n1(27 + f * 6)}% cover ${n1(33 + f * 6)}%}`)}
/* 9. la phrase se dit : chaque lettre monte quand la voix y passe */
@keyframes mx-dit{from{transform:scaleY(.3);color:var(--b52)}62%{transform:scaleY(calc(var(--h)*1.2))}}.mx-son{animation:mx-dit ease-out both;animation-timeline:--mx-to;animation-range:cover calc(15% + var(--i)*28%/var(--n)) cover calc(27% + var(--i)*28%/var(--n))}
/* 10. la réunion est enregistrée sans que personne l'ait demandé ; le téléphone sonne */
.mx-sc{view-timeline:--mx-ts block}@keyframes mx-eteint{from{fill:var(--nuit)}}.mx-led{animation:mx-eteint steps(1) both;animation-timeline:--mx-ts;animation-range:cover 40% cover 41%}.mx-voyant{animation:mx-on steps(1) both;animation-timeline:--mx-ts;animation-range:cover 43% cover 44%}
@keyframes mx-sonne{0%,100%{transform:none}25%{transform:rotate(-7deg) translateY(-4px)}75%{transform:rotate(7deg) translateY(-4px)}}.mx-combine{transform-box:fill-box;transform-origin:50% 100%;animation:mx-sonne steps(1) 5 both;animation-timeline:--mx-ts;animation-range:cover 30% cover 45%}
.mx-15,.mx-scene-z{view-timeline:--mx-tz block}@keyframes mx-quart{from{stroke-dasharray:0 100}to{stroke-dasharray:25 75}}.mx-15 .mx-quart{animation:mx-quart linear both;animation-timeline:--mx-tz;animation-range:cover 12% cover 46%}
/* 11. elle branche : la prise entre, la lampe s'allume, la copie s'écrit seule */
.mx-ar{view-timeline:--mx-tb block}@keyframes mx-avance{from{transform:translateX(-64px)}}.mx-prise{animation:mx-avance steps(4,jump-none) both;animation-timeline:--mx-tb;animation-range:cover 26% cover 46%}.mx-lum2{animation:mx-on steps(1) both;animation-timeline:--mx-tb;animation-range:cover 47% cover 48%}@keyframes mx-recopie{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}.mx-recop{animation:mx-recopie linear both;animation-timeline:--mx-tb;animation-range:cover 48% cover 62%}
/* 12. la fin : les vitrines s'éteignent une à une, un quart d'heure s'éclaire au cadran */
.mx-ete{animation:mx-on steps(1) both;animation-timeline:--mx-tz;animation-range:cover calc(26% + var(--i)*7%) cover calc(27% + var(--i)*7%)}.mx-scene-z .mx-quart{animation:mx-quart linear both;animation-timeline:--mx-tz;animation-range:cover 24% cover 50%}
/* au téléphone, le bandeau de vitrines ne tourne pas ; le bout coupé du ruban descend quand elle arrive au coin */
@keyframes mx-bout{from{clip-path:polygon(-20% 0,100% 0,100% 0,40% -16px,-20% 0)}}@media (max-width:900px){.mx-tb{animation:none}.mx-retombe{animation-name:mx-bout;animation-range:cover 28% cover 34%}}
}}`;
