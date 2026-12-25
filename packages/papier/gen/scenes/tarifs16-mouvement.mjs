import { courses, nbCables, nbFils } from './tarifs16-metre.mjs'; import { vrille } from './tarifs16-objets.mjs';
const TOUR = 2400;
const n = (v) => +v.toFixed(2), p = (x) => `${n(x)}%`;
const vu = (nom, ...L) => { const M = new Map([[0, 0]]); for (const [a, b] of L) { M.set(a, 1); if (b < 100) M.set(b, 0); } if (!M.has(100)) M.set(100, L.some(([, b]) => b >= 100) ? 1 : 0); return `@keyframes ${nom}{${[...M].sort((x, y) => x[0] - y[0]).map(([t, o]) => `${p(t)}{opacity:${o};animation-timing-function:step-end}`).join('')}}`; };
const images = (nom, L) => `@keyframes ${nom}{${L.map((x, i) => `${p(i * 100 / L.length)}{${x};animation-timing-function:step-end}`).join('')}100%{${L.at(-1)}}}`;
const quand = (t, r, x = 'linear') => `${x} both;animation-timeline:${t};animation-range:${r}`;
const PAS = [0, 26, 90, 116, 180, 206, 270, 296, 360, 386, 450];
const BORD = [[7, 1.4], [15, .8], [24, 3.2], [33, 2.6], [42, 5], [52, 4.2], [61, 7], [70, 6.4], [79, 8.6], [88, 8], [97, 10.4]], BAS = [76, 68, 60, 52, 44, 36, 28, 20, 12, 4];
export const bord = (cote, t, ombre = 0) => { const k = (y) => (t === 0 ? 0 : t === 1 ? 1 : Math.max(0, (y - 46) / 54)), x = (v) => n(cote ? v : 100 - v), o = (y) => ombre * Math.max(0, 1 - y / 34); return `polygon(${x(100)}% 0,${x(o(0))}% 0,${BORD.map(([y, d]) => `${x(d * k(y) + o(y))}% ${y}%`).join(',')},${x(6 + 10 * k(100))}% 100%,${BAS.map((b, i) => `${x(100 - b)}% ${i % 2 ? 100 : 98}%`).join(',')},${x(100)}% 98.4%)`; };
const T = Array.from({ length: 11 }, (_, i) => i / 10), VR = T.map(vrille);
const demiTour = `${[0, 1, 2, 3].map((k) => `@keyframes tv-v${k + 1}{${T.map((t, i) => `${p(t * 100)}{d:path("${VR[i][k]}")}`).join('')}}`).join('')}@keyframes tv-verso{${T.map((t) => `${p(t * 100)}{scale:${Math.abs(Math.cos(Math.PI * t)).toFixed(4)} 1}`).join('')}}`;

export const mouvement = () => `
@property --tv-a{syntax:'<angle>';inherits:true;initial-value:0deg}
@keyframes tv-trait{from{background-size:0 100%}}@keyframes tv-roue{to{rotate:360deg}}@keyframes tv-bobe{to{translate:-${TOUR}px 0}}
.tv-q1::before,.tv-rb::before{background:linear-gradient(var(--lum),var(--lum)) 100% 0/100% 100% no-repeat!important}
@media (prefers-reduced-motion:no-preference){
/* à l'arrivée : elle surligne le premier prix, puis chaque touche s'enfonce une fois */
.tv-q1::before{animation:tv-trait .6s .4s cubic-bezier(.3,0,.3,1) backwards}
.tv-c1 .tv-po0{animation:tv-l0 1.2s}.tv-c1 .tv-po1{animation:tv-l1 1.2s}.tv-c1 .tv-po2{animation:tv-l2 1.2s}.tv-c1 .tv-po3{animation:tv-l3 1.2s}${vu('tv-l0', [0, 12])}${vu('tv-l1', [12, 32])}${vu('tv-l2', [32, 88])}${vu('tv-l3', [88, 100])}
.tv-c1 .tv-k label{animation:tv-tape .34s calc(1s + (7 - var(--i))*.075s)}@keyframes tv-tape{45%{translate:0 8px;box-shadow:0 1px 0 var(--b76)}}
/* le visiteur appuie : un tour de roue, le ticket remonte de la fente, elle surligne son prix */
.tv-joue .tv-c1 .tv-rou{animation:tv-roue .55s steps(8,end)!important}.tv-joue .tv-c1 .tv-bob{animation:tv-bobe .55s steps(8,end)!important}
.tv-joue .tv-ro{z-index:1}.tv-joue .tv-rs,.tv-joue .tv-ra>*{animation:tv-monte .55s steps(10,end)}@keyframes tv-monte{from{translate:0 var(--so)}}
.tv-joue .tv-rb::before{animation:tv-trait .34s .5s cubic-bezier(.3,0,.3,1) backwards!important}
${[0, 1, 2, 3].map((i) => `.tv-joue .tv-c1 .tv-po${i}{animation:tv-j${i} 1s!important}`).join('')}${vu('tv-j0', [0, 34])}${vu('tv-j1', [34, 48])}${vu('tv-j2', [48, 88])}${vu('tv-j3', [88, 100])}
}
/* ce que le papier parcourt pour sortir : la hauteur de la réponse, bouton compris */
.page{--so:314px}@media (min-width:901px) and (max-width:1180px){.page{--so:403px}}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
/* ── sortir : le papier passe la lame parce que Simon tourne ; elle relève son surligneur, et l'abaisse quand le prix arrive à sa hauteur */
.tv-h{timeline-scope:--tv-rep}.tv-rs{view-timeline:--tv-rep block}.page{--r1:cover calc(var(--vis) - 10px) cover calc(var(--vis) - 10px + var(--so))}
.tv-c1 .tv-rou{animation:tv-roue steps(8,end) 2 both;animation-timeline:--tv-rep;animation-range:var(--r1)}.tv-c1 .tv-bob{animation:tv-bobe steps(8,end) 2 both;animation-timeline:--tv-rep;animation-range:var(--r1)}
${[0, 1, 2, 3].map((i) => `.tv-c1 .tv-po${i}{animation:tv-r${i} linear both,tv-l${i} 1.2s;animation-timeline:--tv-rep,auto;animation-range:var(--r1),normal}`).join('')}${vu('tv-r0', [12, 68])}${vu('tv-r1', [4, 12], [68, 76])}${vu('tv-r2', [76, 98])}${vu('tv-r3', [0, 4], [98, 100])}
.tv-rb::before{animation:tv-trait ${quand('--tv-rep', 'cover calc(var(--vis) - 10px + var(--so)*.76) cover calc(var(--vis) - 10px + var(--so)*.98)')}}
/* ── se brancher : la fiche sort de la fenêtre et tire son câble jusqu'à la prise */
.tv-me li{view-timeline:--tv-etg block}.tv-br .tv-cab,.tv-etm .tv-cab{stroke-dasharray:1;animation:tv-file ${quand('--tv-etg', 'cover 18% cover 40%')}}${Array.from({ length: nbCables }, (_, i) => `.tv-br${i} .tv-fic{animation:tv-fi${i} ${quand('--tv-etg', i === 2 ? 'cover 26% cover 47%' : 'cover 18% cover 40%')}}`).join('')}.tv-br2 .tv-cab{animation-range:cover 26% cover 47%}
@keyframes tv-file{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}${courses()}
/* la montre : la grande aiguille parcourt le temps que l'on vous demande */
.tv-mon{view-timeline:--tv-mon block}.tv-aig2{transform-origin:90px 165px;animation:tv-aig ${quand('--tv-mon', 'cover 20% cover 52%')}}@keyframes tv-aig{from{rotate:-60deg}}
/* ── se dérouler : la facture. Le papier est dans le flux, la caisse attend au bas de la fenêtre ; la roue tourne tant qu'il sort, le rouleau maigrit */
.tv-fw{timeline-scope:--tv-fac,--tv-tot,--tv-moi;--sf:150px;--rf:entry-crossing var(--sf) entry-crossing calc(100% + var(--sf));--rt:cover 330px cover 590px}.tv-fr{view-timeline:--tv-fac block}.tv-fl tfoot tr{view-timeline:--tv-tot block}.tv-moi{view-timeline:--tv-moi block}
.tv-c2 .tv-rou{animation:tv-roue steps(8,end) 4 both;animation-timeline:--tv-fac;animation-range:var(--rf)}.tv-c2 .tv-bob{animation:tv-bobe steps(8,end) 4 both;animation-timeline:--tv-fac;animation-range:var(--rf)}
/* le rouleau garde sa boîte : seule son échelle change */.tv-cyl b{height:92%;animation:tv-maigrit ${quand('--tv-fac', 'var(--rf)')}}@keyframes tv-maigrit{from{background-position:0 0,0 0}to{scale:1 .5;background-position:0 0,0 -960px}}
${[0, 1, 2, 3].map((i) => `.tv-c2 .tv-po${i}{animation:tv-f${i} ${quand('--tv-tot', 'var(--rt)')}}`).join('')}${vu('tv-f0', [0, 22])}${vu('tv-f1', [22, 46])}${vu('tv-f2', [46, 90])}${vu('tv-f3', [90, 100])}
.tv-fl tfoot th::before{animation:tv-ftrait ${quand('--tv-tot', 'var(--rt)')}}@keyframes tv-ftrait{0%,46%{background-size:0 100%}90%,100%{background-size:100% 100%}}
/* la ligne se vérifie, puis un trait de stylo ramène les 999 € du cadrage */
.tv-vu path{stroke-dasharray:24;animation:tv-coche ${quand('view(block)', 'cover 25% cover 34%')}}@keyframes tv-coche{from{stroke-dashoffset:24}}
.tv-lien{animation:tv-stylo ${quand('--tv-moi', 'cover 236px cover 350px')}}@keyframes tv-stylo{from{clip-path:inset(-8px -30px 100% -30px)}to{clip-path:inset(-8px -30px -12px -30px)}}
/* ── se couper : les lames s'ouvrent, coupent, et ce que Balzeo ne paie plus tombe */
.tv-ba{view-timeline:--tv-bac block}.tv-ba2{animation:tv-tombe ${quand('--tv-bac', 'cover 24% cover 50%')}}.tv-ba :is(.tv-ci1,.tv-ci2){animation:tv-lames ${quand('--tv-bac', 'cover 24% cover 50%')}}
@keyframes tv-tombe{0%,48%{translate:-8px 0;rotate:0deg}to{translate:0 0;rotate:2.6deg}}@keyframes tv-lames{0%{rotate:var(--a)}26%{rotate:calc(var(--a)*1.9)}48%,58%{rotate:calc(var(--a)*.34)}to{rotate:var(--a)}}
/* chaque mission descend le long de la pique, qui ne bouge pas ; le ticket pivote autour de son trou */
.page{--pq:42px;--pr:.5625}.tv-ca3::before{transform-origin:50% 100%}.tv-ca3{view-timeline:--tv-tic block;transform-origin:calc(50% - (var(--i) - 1)*22px) 20px}.tv-ca3,.tv-ca3::before{animation:tv-pique ${quand('--tv-tic', 'entry 25% cover 34%', 'cubic-bezier(.5,0,.8,.6)')}}.tv-ca3::before{animation-name:tv-tige}@keyframes tv-pique{from{transform:translateY(calc(-1*var(--pq))) rotate(-1.3deg)}}@keyframes tv-tige{from{transform:rotate(1.3deg) scaleY(var(--pr))}}
/* la carte glisse sur le ticket, puis la ligne du papier s'allume */
.tv-cl{view-timeline:--tv-car block}.tv-cl :is(thead,tbody tr:not(.tv-nous)){animation:tv-glisse ${quand('--tv-car', 'cover 6% cover 36%', 'cubic-bezier(.2,.7,.3,1)')}}@keyframes tv-glisse{from{transform:translateX(calc((100vw - 100%)/2 - 14px))}}
.tv-cl .tv-nous>*::before{background:linear-gradient(var(--lum),var(--lum)) 0 0/100% 100% no-repeat;animation:tv-trait ${quand('--tv-car', 'cover 40% cover 45%')}}.tv-cl .tv-nous>:nth-child(2)::before{animation-range:cover 45% cover 48%}.tv-cl .tv-nous>:nth-child(3)::before{animation-range:cover 48% cover 53%}
/* ── se détacher : les ciseaux longent les pointillés ; derrière eux, les coupons lâchent un à un */
.tv-cou3{view-timeline:--tv-cou block}.tv-cic{animation:tv-coupe ${quand('--tv-cou', 'cover 14% cover 46%')}}.tv-cic :is(.tv-ci1,.tv-ci2){animation:tv-ciseaux linear 7 both;animation-timeline:--tv-cou;animation-range:cover 14% cover 46%}@keyframes tv-coupe{to{translate:var(--tv-l) 0}}@keyframes tv-ciseaux{50%{rotate:calc(var(--a)*.34)}}
.tv-cou1{animation:tv-lache ${quand('--tv-cou', 'cover calc(20% + var(--i)*9%) cover calc(29% + var(--i)*9%)', 'cubic-bezier(.4,0,.9,.6)')}}@keyframes tv-lache{from{transform:translate(calc((1 - var(--i))*var(--ec)),calc(-1*var(--ec)));box-shadow:0 0 0 var(--tv-om)}}
/* ── se retourner : on tourne le bas du ticket, ses autres prix sont au dos */
.tv-au{timeline-scope:--tv-tor}.tv-au .tv-tw{view-timeline:--tv-tor block;--rv:cover 6% cover 44%}${[1, 2, 3, 4].map((k) => `.tv-au .tv-v${k}{animation:tv-v${k} ${quand('--tv-tor', 'cover 6% cover 44%')}}`).join('')}
.tv-rd{transform-origin:50% 0;animation:tv-verso linear both,tv-blanc step-end both;animation-timeline:--tv-tor;animation-range:cover 6% cover 44%}.tv-rd>*{animation:tv-ecrit ${quand('--tv-tor', 'cover 6% cover 44%', 'step-end')}}@keyframes tv-blanc{0%{background-color:var(--papier)}50%,100%{background-color:var(--b90)}}@keyframes tv-ecrit{0%{opacity:0}50%,100%{opacity:1}}${demiTour}
/* ── se tamponner : le tampon vient sur le papier, appuie, repart ; l'encre est là quand il se relève */
.tv-bon{view-timeline:--tv-bon block}.tv-tmp{animation:tv-tampon ${quand('--tv-bon', 'cover 16% cover 50%')}}@keyframes tv-tampon{0%{translate:0 0}18%{translate:calc(var(--tb)*-.5) calc(var(--tb)*-.04);rotate:-5deg}36%{translate:calc(var(--tb)*-1.065) calc(var(--tb)*-.05);rotate:0deg}44%,56%{translate:calc(var(--tb)*-1.065) 0}72%{translate:calc(var(--tb)*-.6) calc(var(--tb)*-.04);rotate:5deg}100%{translate:0 0}}
.tv-acg{animation:tv-encre ${quand('--tv-bon', 'cover 16% cover 50%')}}@keyframes tv-encre{0%,49.9%{opacity:0}50%,100%{opacity:1}}
/* le chat passe, on ne voit que ses pas */
.tv-pat{animation:tv-pattes ${quand('view(block)', 'cover 10% cover 52%', 'steps(17,end)')}}@keyframes tv-pattes{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
/* ── partir : la lampe s'allume, Simon salue, elle s'en va avec son ticket */
.tv-nui{view-timeline:--tv-nut block}.tv-c3{view-timeline:--tv-soi block}.tv-nui::before,.tv-la0 [data-lampe]{animation:tv-allume ${quand('--tv-nut', 'cover 0% cover 22%', 'step-end')}}@keyframes tv-allume{from{opacity:0}to{opacity:1}}
.tv-nui{--rs:cover 56% cover 92%}.tv-part{animation:tv-part ${quand('--tv-soi', 'var(--rs)')}}.tv-pas{display:inline}${[0, 1, 2, 3].map((k) => `.tv-pas${k}{animation:tv-pas${k} ${quand('--tv-soi', 'var(--rs)')}}`).join('')}
${images('tv-part', PAS.map((x) => `translate:${x}px 0`))}${[0, 1, 2, 3].map((k) => images(`tv-pas${k}`, PAS.map((_, i) => `opacity:${i % 4 === k ? 1 : 0}`))).join('')}
.tv-sa1{display:inline}${[0, 1].map((k) => `.tv-sa${k}{animation:tv-sa${k} ${quand('--tv-soi', 'var(--rs)')}}`).join('')}${[0, 1].map((k) => images(`tv-sa${k}`, Array.from({ length: 9 }, (_, i) => `opacity:${i % 2 === k ? 1 : 0}`))).join('')}
}
@media (min-width:901px) and (max-height:1600px) and (prefers-reduced-motion:no-preference){
/* ── se déchirer : la fente court de bas en haut pendant qu'ils tirent */
.tv-dc{view-timeline:--tv-dec block}.tv-mo1::before,.tv-mo1::after{animation:tv-dech1 ${quand('--tv-dec', 'cover 24% cover 48%')}}.tv-mo2::after{animation:tv-dech2 ${quand('--tv-dec', 'cover 24% cover 48%')}}.tv-mo2::before{animation:tv-dech3 ${quand('--tv-dec', 'cover 24% cover 48%')},tv-decolle ${quand('--tv-dec', 'cover 24% cover 48%')}}
@keyframes tv-dech1{0%{clip-path:${bord(0, 0)}}50%{clip-path:${bord(0, .5)}}100%{clip-path:${bord(0, 1)}}}@keyframes tv-dech2{0%{clip-path:${bord(1, 0)}}50%{clip-path:${bord(1, .5)}}100%{clip-path:${bord(1, 1)}}}@keyframes tv-dech3{0%{clip-path:${bord(1, 0, 4.7)}}50%{clip-path:${bord(1, .5, 4.7)}}100%{clip-path:${bord(1, 1, 4.7)}}}@keyframes tv-decolle{from{translate:0 18px}}
.tv-ta0{display:inline;animation:tv-ti0 ${quand('--tv-dec', 'cover 24% cover 48%')}}.tv-ta1{animation:tv-ti1 ${quand('--tv-dec', 'cover 24% cover 48%')}}${vu('tv-ti0', [0, 50])}${vu('tv-ti1', [50, 100])}
/* ── se déplier : quatre plis serrés, qui s'ouvrent en descendant */
.tv-pl{view-timeline:--tv-acc block;animation:tv-plie ${quand('--tv-acc', 'entry 20% cover 46%', 'cubic-bezier(.3,.2,.4,1)')}}@keyframes tv-plie{from{--tv-a:76deg}to{--tv-a:0deg}}.tv-pl tbody tr{transform-origin:50% 0;transform:translateY(calc(var(--i)*-112px*(1 - cos(var(--tv-a))))) scaleY(cos(var(--tv-a)))}
/* le fil court de l'un à l'autre, puis elle décroche */
.tv-rel{view-timeline:--tv-rel block}.tv-cor{stroke-dasharray:1;animation:tv-file ${quand('--tv-rel', 'cover 22% cover 44%')}}.tv-ap0{display:inline;animation:tv-ap0 ${quand('--tv-rel', 'cover 22% cover 44%')}}.tv-ap1{animation:tv-ap1 ${quand('--tv-rel', 'cover 22% cover 44%')}}${vu('tv-ap0', [0, 96])}${vu('tv-ap1', [96, 100])}
}
@media (max-width:900px) and (max-height:1600px) and (prefers-reduced-motion:no-preference){
.page{--so:298px;--pq:22px;--pr:.645}.tv-ca3{transform-origin:50% 12px}.tv-fw{--sf:160px;--rt:cover 230px cover 480px}.tv-nui{--rs:cover 38% cover 62%}
.tv-c1 .tv-k label{animation:tv-tape linear;animation-timeline:view(block);animation-range:cover 12% cover 24%}
${Array.from({ length: nbFils() }, (_, i) => `.tv-fm${i}{animation:tv-ft${i} ${quand('--tv-etg', 'cover 18% cover 40%')}}`).join('')}
/* la moitié du bas se décroche */
.tv-mo2{animation:tv-choit ${quand('view(block)', 'cover 8% cover 34%')}}@keyframes tv-choit{from{translate:0 -26px}}
/* la bande entière s'étire : tous ses plis s'ouvrent du même angle */
.tv-pl{view-timeline:--tv-acc block}.tv-pl tbody{transform-origin:50% 0;animation:tv-ouvre ${quand('--tv-acc', 'entry 12% cover 42%', 'cubic-bezier(.25,.5,.4,1)')}}@keyframes tv-ouvre{from{transform:scaleY(.24)}}
.tv-cl :is(thead,tbody tr:not(.tv-nous)){animation-range:cover 2% cover 27%}/* au téléphone elle vient de la gauche : vers la droite, le tableau compterait plus large que l'écran */@keyframes tv-glisse{from{transform:translateX(-78vw)}}.tv-cl .tv-nous::before{background:linear-gradient(var(--lum),var(--lum)) 0 0/100% 100% no-repeat;animation:tv-trait ${quand('--tv-car', 'cover 32% cover 44%')}}
.tv-cou1{animation-timeline:view(block);animation-range:cover 10% cover 26%}@keyframes tv-lache{from{transform:translateY(calc(-1*var(--ec)));box-shadow:0 0 0 var(--tv-om)}}
/* le chat fait des pas de 37,06 px ; le papier en porte autant que sa largeur en contient */
@media (max-width:640px){.tv-pat{animation-name:tv-pattesm;animation-range:cover 10% cover 84%}}@keyframes tv-pattesm{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 calc(100% - 630px) 0 0)}}
.tv-la2,.tv-gm [data-lampe]{animation:tv-allume ${quand('--tv-soi', 'cover 0% cover 18%', 'step-end')}}
}}
`;
export const script = `(()=>{const P=document.querySelector('.page'),q=s=>P.querySelector(s),R=P.querySelectorAll('[name="tv-projet"]'),M=matchMedia('(prefers-reduced-motion:reduce)');if(!R.length)return;let t;const y=s=>q(s).getBoundingClientRect().top+scrollY,va=()=>{const c=Math.min(y('.tv-rq')-innerHeight,y('.tv-rs')-64),d=!M.matches;if(Math.abs(c-scrollY)>24)scrollTo({top:c,behavior:d?'smooth':'auto'});if(!d)return;P.classList.remove('tv-joue');void P.offsetWidth;P.classList.add('tv-joue');clearTimeout(t);t=setTimeout(()=>P.classList.remove('tv-joue'),1050)};for(const r of R)r.addEventListener('change',va)})();`;
