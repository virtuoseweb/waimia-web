const RESSORT = 'linear(0,.35 9%,.82 20%,1.13 30%,1.2 37%,1.12 47%,.96 58%,.93 66%,.99 78%,1.02 87%,1)', CHUTE = 'cubic-bezier(.5,0,.85,.45)';
export const cssMouvement = `
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
.rail::before{animation:mf-rail linear both;animation-timeline:--mf-r;animation-range:cover 0% cover 100%}
:is(.mc-x,.mv-u,.me-t){transform-origin:0 50%}.mv-t thead tr::after{transform-origin:0 50%}
.mc-x{animation:mf-trait linear both;animation-timeline:view(block 0% 38%);animation-range:entry 0% entry calc(100% + 170px)}
.mc-l{animation:mf-penche linear both;animation-timeline:view(block 0% 38%);animation-range:entry calc(100% + 100px) entry calc(100% + 290px)}
.tc-m{animation:mf-suit linear both;animation-timeline:--mf-t;animation-range:entry 0% entry calc(100% + 70px)}
.mv-u{animation:mf-trait linear both;animation-timeline:view(block 0% 38%);animation-range:entry 0% entry calc(100% + 90px)}
.mv-t thead tr::after{animation:mf-trait linear both;animation-timeline:view(block 0% 38%);animation-range:entry 0% entry calc(100% + 170px)}
.mv-a{animation:mf-colle linear both;animation-timeline:view();animation-range:entry 0% entry calc(100% + 60px)}
/* le mur : la prise se branche, l'écran s'allume, Simon traverse, le mur décroche et tombe derrière la planche suivante */
.me-ma{animation:mf-prise linear both;animation-timeline:view();animation-range:entry 100% cover 34%}
.me-e.on::after{animation:mf-allume linear both;animation-timeline:--mf-mur;animation-range:entry 22% entry 30%}
.me-t{animation:mf-trait linear both;animation-timeline:--mf-mur;animation-range:entry 46% contain 26%}
.me-s{animation:mf-traverse linear both;animation-timeline:--mf-mur;animation-range:entry 46% contain 26%}
.me-w{transform-origin:2% 2%;animation:mf-mur linear both;animation-timeline:--mf-mur;animation-range:contain 32% exit 12%}
.me-s .mf-p1{display:inline;animation:mf-pas linear 9 both,mf-part linear both;animation-timeline:--mf-mur;animation-range:entry 46% contain 26%,contain 96% contain 97%}
.me-s .mf-p0{animation:mf-pas0 linear 9 both,mf-part linear both;animation-timeline:--mf-mur;animation-range:entry 46% contain 26%,contain 96% contain 97%}
.me-s .mf-p2{display:inline;animation:mf-part linear reverse both;animation-timeline:--mf-mur;animation-range:contain 96% contain 97%}
/* au téléphone il n'y a pas la place de rester : il sort par la droite et laisse la scène au circuit */
@media (max-width:700px){.me-t{animation-range:entry 38% entry 94%}.me-s{animation-name:mf-traverse,mf-sort;animation-range:entry 38% entry 94%,contain 26% exit 8%}.me-w{animation-range:entry 97% exit 0%}
.me-s .mf-p1{animation:mf-pas linear 9 both,mf-pas linear 6 forwards;animation-range:entry 38% entry 94%,contain 26% exit 8%}.me-s .mf-p0{animation:mf-pas0 linear 9 both,mf-pas0 linear 6 forwards;animation-range:entry 38% entry 94%,contain 26% exit 8%}.me-s .mf-p2{display:none}}
/* la brosse arrive du bord, dépasse, et attend */
.mq-br{animation:mf-invite linear both;animation-timeline:view();animation-range:cover 5% cover 25%}.mq-l:is(.tire,:has(:checked)) .mq-br{animation:none}
.mk-cone,.mk-am{animation:mf-lampe linear both;animation-timeline:view();animation-range:entry 0% entry 1px}
.mk-ht{view-timeline-name:--mf-la;view-timeline-axis:block}
}}
@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
/* l'ouverture : la fin du trait, la planche lâche, les gens derrière se penchent pour voir */
.mh-tr{animation:mf-fin 1s .2s cubic-bezier(.45,0,.35,1) both}.mh-si{animation:mf-vient 1s .2s cubic-bezier(.45,0,.35,1) both}.mh-sa{animation:mf-saut .5s 1.16s cubic-bezier(.4,0,.7,1) both}
.mh-si .mf-p1{display:inline;animation:mf-pas .25s .2s 4 both}.mh-si .mf-p0{animation:mf-pas0 .25s .2s 4 both}
.mh .l3{animation:mf-lache 1s 1.12s both}.mh-cq{animation:mf-curieux .5s calc(1.55s + var(--i)*.16s) cubic-bezier(.3,1.5,.5,1) backwards;transition:translate .3s calc(var(--i)*.07s) cubic-bezier(.3,1.3,.5,1)}
@media (max-width:700px){.mh .l3{animation:none}.mh .m3 .mh-tm{animation:mf-fin2 .9s .2s cubic-bezier(.45,0,.35,1) both}.mh-ma{animation:mf-vient2 .9s .2s cubic-bezier(.45,0,.35,1) both}.mh .m4{animation:mf-lache2 1s 1.02s both}}
/* le geste */
:is(.mq-x,.mq-y){transition:clip-path .34s cubic-bezier(.5,0,.3,1)}:is(.d+.d .mq-x,.d+.d .mq-y,.t+.t .mq-y){transition-delay:.12s}.tire :is(.mq-x,.mq-y){transition:none}
.mq-p{transition:rotate .3s}.mq-l:has(:checked) .mq-p{transition:rotate .9s .34s ${RESSORT}}
.mq-r .pl{transform-origin:0 0;transition:translate .42s cubic-bezier(.2,.8,.3,1),rotate .42s cubic-bezier(.2,.8,.3,1)}.mq-l:has(:checked) .mq-r{transition:visibility 0s 1.1s}.mq-l:has(:checked) .mq-r .pl{translate:0 calc(210*var(--v));rotate:5deg;transition:translate .62s .38s ${CHUTE},rotate .62s .38s ${CHUTE}}.mq-l:has(:checked) .mq-r .pl+.pl{rotate:-3deg;transition-delay:.3s}
.mq-b{clip-path:inset(0 0 0 0);transition:clip-path .3s .5s}.mq-b5{transition-duration:.42s}
.mz-b{transform-origin:0 0;transition:translate .42s cubic-bezier(.2,.8,.3,1),rotate .42s cubic-bezier(.2,.8,.3,1)}
}
@media (max-width:1100px) and (prefers-reduced-motion:no-preference){
.mq-br{transition:translate .62s linear,visibility 0s .62s}.mq-t{transition:translate .4s .4s}.mq-l:has(:checked)+.mq-l:not(:has(:checked)) .mq-br{transition:translate .5s .75s cubic-bezier(.2,.9,.3,1),visibility 0s .75s}.mq-l:has(:checked)+.mq-l:not(:has(:checked)) .mq-t{transition:translate .5s .75s cubic-bezier(.2,.9,.3,1)}.mq-u .mq-l.tire:not(:has(:checked)) .mq-br.mq-br{transition:none}
/* le trait avance à la vitesse de la brosse : sa durée vient du nombre de signes de sa ligne */
.mq-l:has(:checked):not(.tire) .mq-x{transition:clip-path calc(var(--n)*11ms) calc(var(--m)*11ms) linear}.mq-l:has(:checked):not(.tire) :is(.mq-y,.d+.d .mq-y,.t+.t .mq-y){transition:clip-path calc(var(--n)*20ms) linear}
.mq-l{transition:grid-template-rows .5s .3s cubic-bezier(.3,0,.2,1)}.mq-d{transition:padding .5s .3s cubic-bezier(.3,0,.2,1)}}
/* on touche la planche barrée : les trois casques se baissent. Le robot, lui, suit la souris des yeux */
.mq-h2{translate:var(--ox,0) var(--oy,0)}
@media (hover:hover){.mh-t:has(.l3:hover) .mh-cq{translate:0 27px}.mq-l:not(:has(:checked),.tire):hover{--reste:calc(100% - var(--marge) + var(--rl) - 34px)}@media (min-width:1101px){.mq-l:not(:has(:checked),.tire):hover .d+.d .mq-x{clip-path:inset(6% var(--reste) 6% 0 round 0 11px 11px 0)}}.mq-l:not(:has(:checked)):hover .mq-r .pl+.pl{translate:0 calc(7*var(--v));rotate:.4deg}.mq-l:not(:has(:checked)):hover .mq-r.seul .pl{rotate:.5deg}.mz-b:hover{translate:0 calc(6*var(--v));rotate:.6deg}}
@keyframes mf-rail{from{translate:0 calc(-100% + 20px)}to{translate:0 0}}
@keyframes mf-trait{from{scale:0 1}to{scale:1 1}}
@keyframes mf-penche{0%{rotate:0deg}42%{rotate:calc(var(--a)*1.36)}70%{rotate:calc(var(--a)*.82)}100%{rotate:var(--a)}}
@keyframes mf-suit{from{stroke-dashoffset:calc(1.02px + var(--d))}to{stroke-dashoffset:0px}}
@keyframes mf-colle{from{translate:0 -34px;rotate:5deg;scale:1.08}}
@keyframes mf-prise{from{translate:-46px 0}80%{translate:-46px 0}}
@keyframes mf-allume{from{opacity:1}40%{opacity:.2}60%{opacity:.8}to{opacity:0}}
@keyframes mf-traverse{from{translate:calc(-1*(100vw - var(--marge) - 14*var(--v))) 0}}
@keyframes mf-mur{0%{rotate:0deg;translate:0 0}16%{rotate:2.6deg}24%{rotate:1.6deg}32%{rotate:2.1deg;translate:0 0}100%{rotate:7deg;translate:0 112%}}
@keyframes mf-pas{0%,49%{visibility:visible}50%,100%{visibility:hidden}}
@keyframes mf-pas0{0%,49%{visibility:hidden}50%,100%{visibility:visible}}
@keyframes mf-part{from{opacity:1}to{opacity:0}}
@keyframes mf-sort{from{transform:translateX(0)}to{transform:translateX(340px)}}
@keyframes mf-invite{from{transform:translateX(-46px)}58%{transform:translateX(13px)}to{transform:translateX(0)}}
@keyframes mf-lampe{from{opacity:1}to{opacity:1}}
@keyframes mf-fin{from{clip-path:inset(-40% 31% -60% 0)}to{clip-path:inset(-40% 0 -60% 0)}}
@keyframes mf-vient{from{translate:calc(-423*var(--u)) 0}}
@keyframes mf-fin2{from{clip-path:inset(-40% 52% -60% 0)}to{clip-path:inset(-40% 0 -60% 0)}}
@keyframes mf-vient2{from{translate:calc(-114*var(--u)) 0}}
@keyframes mf-lache2{0%{rotate:.7deg}30%{rotate:4.2deg}52%{rotate:2.8deg}74%{rotate:3.7deg}100%{rotate:3.4deg}}
@keyframes mf-saut{from{translate:0 -32px}}
@keyframes mf-lache{0%{rotate:.7deg}30%{rotate:2.8deg}52%{rotate:1.7deg}74%{rotate:2.35deg}100%{rotate:var(--ti)}}
@keyframes mf-curieux{from{translate:0 34px}}
`;
export const script = [`(()=>{const d=document,u=d.querySelector('.mq-u'),z=d.querySelector('.mz');if(!u||!z)return;let l=null,t=[],x0=0,y0=0,g=0,w=1,tire=false,avale=false;
const fin=(ok)=>{if(!l)return;const r=l;l=null;if(tire)avale=true;r.classList.remove('tire');t.forEach(([x])=>x.style.removeProperty('--reste'));if(tire&&ok){const c=r.querySelector('input');c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}))}tire=false};
u.addEventListener('pointerdown',(e)=>{const p=e.target.closest('.mq-p');if(!p||e.button||p.querySelector('input').checked)return;l=p.parentNode;x0=e.clientX;y0=e.clientY;tire=false;t=[...l.querySelectorAll('.mq-x,.mq-y')].map((x)=>[x,x.getBoundingClientRect()]).filter(([,b])=>b.width);g=Math.min(...t.map(([,b])=>b.left));w=Math.max(...t.map(([,b])=>b.right))-g});
addEventListener('pointermove',(e)=>{if(!l)return;const a=e.clientX-x0;if(!tire){if(Math.abs(a)<6)return;if(e.pointerType!=='mouse'&&Math.abs(e.clientY-y0)>Math.abs(a)){l=null;return}tire=true;l.classList.add('tire')}const x=Math.max(20,e.clientX-g);l.style.setProperty('--bx',Math.round(e.clientX)+'px');t.forEach(([m,b])=>m.style.setProperty('--reste','calc(100% - '+Math.max(0,Math.round(g+x-b.left))+'px)'));if(a>40&&x>w*.94)fin(true);else l&&(l.part=x/w)});
addEventListener('pointerup',()=>{l&&fin(tire&&l.part>.45);setTimeout(()=>{avale=false},80)});addEventListener('pointercancel',()=>{fin(false);avale=false});
u.addEventListener('click',(e)=>{if(avale){e.preventDefault();e.stopPropagation();avale=false}},true);
const o=u.querySelector('.mq-ci'),b=(v)=>Math.max(-5,Math.min(5,v)).toFixed(1)+'px';if(o&&matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches)u.parentNode.addEventListener('pointermove',(e)=>{const r=o.getBoundingClientRect();o.style.setProperty('--ox',b((e.clientX-r.left-r.width/2)/50));o.style.setProperty('--oy',b((e.clientY-r.top-r.height/2)/36))},{passive:true});
if('IntersectionObserver' in window&&innerHeight<=1600&&matchMedia('(prefers-reduced-motion:no-preference)').matches){z.classList.add('ferme');new IntersectionObserver((e,o)=>{if(e.some((x)=>x.isIntersecting)){z.classList.remove('ferme');o.disconnect()}},{threshold:.55}).observe(z.querySelector('.mz-p'))}})();`];
