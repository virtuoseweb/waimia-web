export const jsLanding = `(function(){
var d=document,calme=matchMedia('(prefers-reduced-motion: reduce)').matches,$=function(s,o){return [].slice.call((o||d).querySelectorAll(s))};
var te=d.querySelector('.entete'),vb=new Set(),seul=function(){var n=false;vb.forEach(function(x){if(getComputedStyle(x).visibility==='visible')n=true});if(te)te.classList.toggle('lt-seul',n)};
/* le choix : la feuille s'ouvre là où l'on a cliqué. Au téléphone la précédente se referme au-dessus d'elle : la page se recale dans la même image, la feuille reste sous le doigt.
   Ensuite seulement, si la réponse ou le bouton finit sous l'écran, la page glisse juste de quoi les montrer */
var ff=d.querySelector('.lt-ff1');
if(ff){
  var R=$('input[type=radio]',ff),la=function(r){return r.parentNode},hauts=[],releve=function(){hauts=R.map(function(r){return la(r).getBoundingClientRect().top})},
  bas=function(){return ff.querySelector('.lt-va')||R.filter(function(r){return r.checked})[0].closest('.lt-fi').querySelector('.lt-res')},
  montre=function(r){var plie=getComputedStyle(ff).display==='flex',t=(plie?la(r):ff).getBoundingClientRect().top-(plie?66:58),m=bas().getBoundingClientRect().bottom+16-innerHeight,v=Math.min(m,t);if(v>4)scrollBy({top:v,behavior:calme?'auto':'smooth'})};
  ['pointerdown','keydown'].forEach(function(t){ff.addEventListener(t,releve,true)});
  ff.addEventListener('change',function(e){var i=R.indexOf(e.target);if(i<0)return;
    if(getComputedStyle(ff).display==='flex'&&hauts.length){var y=la(R[i]).getBoundingClientRect().top-hauts[i];if(Math.abs(y)>1)scrollBy({top:y,behavior:'instant'})}
    hauts=[];montre(R[i]);seul()});
  /* l'anneau se montre à qui se sert du clavier, pas à qui vient de toucher un papier */
  d.addEventListener('keydown',function(){ff.classList.remove('lt-doigt')},true);
  /* un papier du premier écran mène à sa feuille, ouverte : quand elles sont en pile, on descend assez pour voir sa réponse et le bouton */
  $('.lt-hl').forEach(function(l){l.addEventListener('click',function(e){e.preventDefault();var r=d.getElementById(l.htmlFor),o;r.checked=true;seul();ff.classList.add('lt-doigt');r.focus({preventScroll:true});
    o=d.querySelector('.lt-fe1').getBoundingClientRect().top-55;if(getComputedStyle(ff).display==='flex')o=Math.max(o,Math.min(bas().getBoundingClientRect().bottom+16-innerHeight,la(r).getBoundingClientRect().top-66));
    scrollTo({top:scrollY+o,behavior:calme?'auto':'smooth'})})});
}
/* un seul bouton à la fois : celui de la barre s'efface quand un autre, ou un champ de la demande, est sous les yeux, pour la moitié au moins ; il revient dès que le formulaire est passé.
   Au bureau, le bouton du choix garde sa place avant qu'une tâche soit prise : tant qu'il est invisible, il ne compte pas */
if(te&&window.IntersectionObserver){var oe=new IntersectionObserver(function(E){E.forEach(function(e){vb[e.intersectionRatio>=.5?'add':'delete'](e.target)});seul()},{rootMargin:'-56px 0px 0px 0px',threshold:.5});$('.page section .btn:not(.btn-2),.lt-fin-f input:not([type=hidden])').forEach(function(x){oe.observe(x)})}
/* le formulaire */
var f=d.getElementById('f-formulaire');if(!f)return;
var m=f.elements.email,b=f.querySelector('.btn'),mot=b.textContent,err=f.querySelector('.lt-err>span'),ech=f.querySelector('.lt-echec>span'),cadre=f.parentNode,ok=cadre.querySelector('.lt-envoyee>span');
f.noValidate=true;
var dit=function(e,v){if(e)e.hidden=!v},faux=function(v){dit(err,v);v?m.setAttribute('aria-invalid','true'):m.removeAttribute('aria-invalid')};
m.addEventListener('input',function(){if(m.validity.valid)faux(false)});
f.addEventListener('submit',function(e){e.preventDefault();if(b.getAttribute('aria-disabled'))return;dit(ech,false);
  if(!m.value.trim()||!m.validity.valid){faux(true);m.focus();return}
  faux(false);b.setAttribute('aria-disabled','true');b.textContent=b.dataset.encours||mot;
  setTimeout(function(){b.removeAttribute('aria-disabled');b.textContent=mot;
    if(!navigator.onLine){dit(ech,true);return}
    cadre.classList.add('lt-parti');dit(ok,true);var t=cadre.getBoundingClientRect().top-76;if(t<0)scrollBy({top:t,behavior:calme?'auto':'smooth'})},900)}); /* au téléphone, le bouton est tout en bas de la feuille : on remonte à l'enveloppe */
})();`;
