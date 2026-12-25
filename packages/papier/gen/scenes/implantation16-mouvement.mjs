const L = 'linear both', V = (nom, tl, r) => `animation:${nom} ${L};animation-timeline:${tl};animation-range:${r}`;
import { mvtVoie } from './implantation16-voie.mjs';
export const cssMouvement = `
@keyframes ip-roule{from{translate:var(--d) 0}}@keyframes ip-file{to{transform:translateX(var(--f))}}@keyframes ip-grandit{to{scale:1.13}}@keyframes ip-entre{from{translate:var(--d) 0}}
/* le voyage d'ouverture ne dépend pas du défilement : trois wagons de décor, le même frein, quatre secondes. On part de Bordeaux, on s'arrête devant la ville */
@media (max-height:1600px) and (prefers-reduced-motion:no-preference){.ip-h .iw-w{animation:ip-voyage 4.2s .6s cubic-bezier(.4,0,.3,1) both}@keyframes ip-voyage{from{translate:var(--d) 0}}.ip-h .iw-wl{--d:calc(-1*var(--va-l))}.ip-h .iw-wm{--d:calc(-1*var(--va-m))}.ip-h .iw-wp{--d:calc(-1*var(--va-p))}.ip-h .iw-la .iw-w{animation:none}}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){
/* le billet : le train part de Bordeaux quand le trajet entre à l'écran, il est à quai quand on l'a sous les yeux ; chaque gare s'allume à son passage */
.ip-vo-t{animation:ip-rail linear both;animation-timeline:--bil;animation-range:cover var(--r0,38%) cover var(--r1,60%)}@keyframes ip-rail{from{translate:0 0}}
.ip-ga{animation:ip-gare linear both;animation-timeline:--bil;animation-range:cover calc(38% + (var(--k)*.260 + var(--c,0))*22%) cover calc(39.500% + (var(--k)*.260 + var(--c,0))*22%)}.ip-vo-d .ip-ga{--c:.520}@keyframes ip-gare{from{background:var(--papier)}}
/* entre deux parties, le train avance avec le défilement */
${mvtVoie}
/* les projets, les petites fenêtres : le paysage passe, l'image arrive et s'arrête */
.ip-wag .iw{view-timeline:--vit block}.ip-wag img{--d:-103%;${V('ip-entre', '--vit', 'entry calc(8% + var(--i,0)*9%) cover calc(26% + var(--i,0)*4%)')}}.ip-wg-p{--d:-34%;${V('ip-entre', '--vit', 'entry 0% cover 32%')}}
.ip-frag{view-timeline:--frag block}.ip-fr-v{--d:-26%;${V('ip-entre', '--frag', 'entry 0% cover 42%')}}
/* le tableau des départs : chaque volet bascule quand sa ligne entre */
.ip-pl{animation:ip-volet ${L};animation-timeline:view(block);animation-range:entry 60% entry 260%}@keyframes ip-volet{from{transform:perspective(520px) rotateX(-88deg)}}
/* la fin : la ville et son quai arrivent, la nuit */
.ip-f-mur{view-timeline:--fin block}.ip-f .iw-fond{--d:-34cqh;${V('ip-entre', '--fin', 'entry 0% entry 96%')}}.ip-f .iw-arr{--d:-170cqh;${V('ip-entre', '--fin', 'entry 10% entry 96%')}}
/* sans clause, rien n'est tenu : la lampe s'allume et l'on voit qui se serre la main */
@media (min-width:901px){.ip-q-c .ip-q-scene{view-timeline:--lampe block}.ip-q-c .ig-cl{animation:ip-lampe linear both;animation-timeline:--lampe;animation-range:entry 62% cover 50%}@keyframes ip-lampe{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}}
/* Simon descend du train et marche jusqu'à la cliente ; le pas ne dépend pas du défilement, il ne s'arrête jamais au milieu */
.ip-att .iq-lui{visibility:hidden}.ip-va .iq-lui{visibility:visible;animation:iq-vient 1.8s linear both}@keyframes iq-vient{from{transform:translateX(172px)}}
.ip-va .iq-stop{animation:iq-stop 1.8s steps(1) both}@keyframes iq-stop{from{visibility:hidden}to{visibility:visible}}.ip-va .iq-pas{display:inline}.ip-va .iq-pas1{animation:iq-p1 .45s steps(1) 4 both}.ip-va .iq-pas2{animation:iq-p2 .45s steps(1) 4 both}@keyframes iq-p1{0%{visibility:visible}50%,100%{visibility:hidden}}@keyframes iq-p2{0%,100%{visibility:hidden}50%{visibility:visible}}
@media (max-width:900px){.ip-vo-t{--r0:44%;--r1:62%}.ip-wag li{--i:0!important}.ip-q-vue{view-timeline:--gare block}.ip-q-gare{--d:-105%;${V('ip-entre', '--gare', 'entry 0% entry 88%')}}}
@media (min-width:901px){.ip-h h1{padding-bottom:94px}.ip-b{margin-top:-104px;padding-bottom:104px;pointer-events:none;background:linear-gradient(#0000 104px,var(--fond) 0)}.ip-b *{pointer-events:auto}.ip-bi{animation:ip-pose ${L};animation-timeline:scroll(root block);animation-range:0 17vh}@keyframes ip-pose{from{transform:translateY(0)}to{transform:translateY(104px)}}
.ip-bi-d{animation:ip-ouvre ${L};animation-timeline:scroll(root block);animation-range:3vh 29vh}@keyframes ip-ouvre{from{transform:rotateY(-180deg)}to{transform:rotateY(0deg)}}}
/* la scène tenue */
@media (min-width:901px) and (min-height:600px){.ip-q-piste{height:calc(100svh + 92vh);view-timeline:--quai block}.ip-q-piste .ip-q-scene{position:sticky;top:0;height:100svh}
.ip-q-gare{--d:-88cqw;${V('ip-entre', '--quai', 'entry 12% entry 90%')}}.ip-q .iw-nf{--d:-9cqw;${V('ip-entre', '--quai', 'entry 0% entry 96%')}}
.ip-q-cadre{display:block;position:absolute;z-index:5;inset:9cqh 9cqw 7cqh;border-radius:104px;pointer-events:none;box-shadow:0 0 0 9px var(--avant),0 0 0 14px var(--b52),0 0 0 100cqw var(--nuit);${V('ip-dehors', '--quai', 'entry 46% contain 5%')}}@keyframes ip-dehors{to{transform:scale(1.72)}}
.ip-pan{will-change:translate;${V('ip-tombe', '--quai', 'contain 1% contain 21%')}}.ip-pan-b{animation-range:contain 12% contain 32%}@keyframes ip-tombe{from{translate:0 -92cqh}}
.ip-pan-g mark{${V('ip-eclaire', '--quai', 'contain calc(38% + var(--i)*13%) contain calc(49% + var(--i)*13%)')}}@keyframes ip-eclaire{from{background-size:0 1.05em}}}
}}
`;
export const script = `(()=>{const q=document.querySelector('.ip-q-scene'),c=q&&q.querySelector('.ig-mar');if(!c||!CSS.supports('animation-timeline:view()')||!matchMedia('(max-height:1600px) and (prefers-reduced-motion:no-preference)').matches)return;q.classList.add('ip-att');new IntersectionObserver((l,o)=>{if(l.some(e=>e.intersectionRatio>.96)){q.classList.add('ip-va');o.disconnect()}},{threshold:[.5,.97,1]}).observe(c)})();`;
