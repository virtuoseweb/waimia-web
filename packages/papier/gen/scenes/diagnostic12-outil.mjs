export const CLE = 'waimia:diagnostic-maturite-ia:v1';
export const MOTS = { effacer: 'Effacer mes réponses', question: 'Question', sur: 'sur 10' };
const nu = (h) => h.replace(/<[^>]+>/g, '');
export const bareme = (T) => T.niveaux.niveaux.map((n) => +nu(n.points).replace(/&nbsp;/g, ' ').match(/à (\d+)/)[1]);
// un point est faible jusqu'à cette note sur 6 : la phrase « Aucune note à 2 ou moins » la donne, et la route vérifie que le serveur dit la même
export const seuil = (T) => +/à (\d) ou moins/.exec(nu(T.resultat.etats.rienDeFaible).replace(/&nbsp;/g, ' '))[1];
export const calcul = (r, bornes, faible) => { const n = [0, 1, 2, 3, 4].map((k) => r[2 * k] + r[2 * k + 1]), t = n.reduce((a, b) => a + b, 0), v = bornes.findIndex((b) => t <= b) + 1, m = Math.min(...n); return { n, t, v, m, f: m > faible ? -1 : n.indexOf(m), eg: n.filter((x) => x === m).length > 1 }; };
export const nomNiveau = (t) => t.replace(/^(\D*\d)/, '$1 sur&nbsp;5');

export const questionnaire = (T, rep, serre = (t) => t) => { const Q = T.questionnaire, [prec, suiv, voir] = Q.commandes;
  const fiches = Q.dimensions.flatMap((d, k) => d.items.map((it, j) => { const q = 2 * k + j; return `<div class="dg-fiche${j ? ' dg-b' : ''}${q ? '' : ' la'}" data-q="${q}" style="--c:${j};--l:${k}"><h3 class="dg-dim">${d.t}</h3><fieldset><legend><span class="dg-no"><span class="vh">${MOTS.question} </span>${q + 1}<span class="vh"> ${MOTS.sur}</span></span><span class="dg-qt">${serre(it.q)}</span></legend><div class="dg-rs">${it.r.map((x, n) => `<label class="dg-r"><input type="radio" name="dg-q${q + 1}" value="${n}" autocomplete="off"${rep && rep[q] === n ? ' checked' : ''}><span class="dg-fe dg-fe${n}" aria-hidden="true"></span><span class="dg-rt">${x}</span></label>`).join('')}</div></fieldset><p class="dg-pq">${d.pourquoi}</p></div>`; })).join('');
  return `<div class="dg-outil" role="group" aria-labelledby="t-questionnaire"><p class="dg-retour" data-retour hidden><span>${Q.messages.retour}</span></p><p class="dg-prog" aria-live="polite" data-prog>${progres(T, rep ? rep.filter((x) => x !== null).length : 0)}</p><div class="dg-feuille">${fiches}</div><p class="dg-err" role="alert" data-err></p><div class="dg-cmd"><button class="dg-k dg-prec" type="button" data-va="-1">${prec}</button><button class="dg-k dg-plein" type="button" data-va="1">${suiv}</button><button class="dg-k dg-plein" type="button" data-voir>${voir}</button><p class="dg-gomme" data-gomme hidden><button type="button">${MOTS.effacer}</button></p></div></div>`; };
const progres = (T, n) => T.questionnaire.progression[n < 2 ? n : 2].replace(/^\d+/, n);

export const resultat = (T, r) => { const c = r ? calcul(r, bareme(T), seuil(T)) : null, L = T.resultat.libelles, E = T.resultat.etats, N = c && T.niveaux.niveaux[c.v - 1], A = !c || c.f < 0 ? null : T.conseils.lignes[c.f], n1 = !!c && c.v === 1;
  const b = (bal, n, t) => `<${bal} data-r="${n}"${t ? '' : ' hidden'}>${t || ''}</${bal}>`;
  const point = `<div class="dg-bloc dg-point" data-b="point">${b('h3', 'point', A && L[5].replace('[dimension]', A.t))}${b('p', 'conseil', A && (n1 && A.niveau1 ? A.niveau1 : A.p))}${b('p', 'egalite', A && c.eg && E.egalite)}${b('p', 'ordre', A && `<b>${n1 ? E.niveau1 : E.ordre}</b>`)}${b('p', 'rien', c && !A && `<b>${E.rienDeFaible}</b>`)}</div>`;
  const etape = `<div class="dg-bloc dg-etape" data-b="etape"><h3>${L[6]}</h3>${b('p', 'suite', N && N.suite)}</div>`;
  return { c, tete: `<h2 class="titre" id="t-mien" tabindex="-1">${L[0]}</h2><p class="dg-niv" data-r="niveau">${N ? nomNiveau(N.t) : ''}</p><p class="dg-score" data-r="score">${c ? L[2].replace('[total]', c.t) : ''}</p><h3>${L[3]}</h3>${b('p', 'lecture', N && N.lecture)}`,
    suite: `${n1 ? etape + point : point + etape}<p class="dg-modif"><button class="dg-k" type="button" data-modif>${T.resultat.commandes[0]}</button></p>` }; };
export const notes = (T, r) => { const c = r ? calcul(r, bareme(T), seuil(T)) : null, x = T.resultat.exemple.notes, bas = c ? c.f : basExemple(T);
  return `<dl class="dg-notes">${x.map(([t, v], k) => `<div data-ligne style="--l:${k}"${k === bas ? ' class="dg-bas"' : ''}><dt>${t}</dt><dd data-note data-ex="${v}">${c ? `${c.n[k]} sur&nbsp;6` : v}</dd></div>`).join('')}</dl>`; };

export const basExemple = (T) => { const v = T.resultat.exemple.notes.map((x) => parseInt(x[1], 10)); return v.indexOf(Math.min(...v)); };
export const configOutil = (T, cle) => { const Q = T.questionnaire, E = T.resultat.etats, un = (t, a, b) => { if (!t.includes(a)) throw new Error(`gabarit introuvable : ${a} dans ${t}`); return t.replace(a, b); };
  return { cle, seuil: seuil(T), manque: T.rapport.incomplet, bornes: bareme(T), dims: Q.dimensions.map((d) => d.t), prog: Q.progression.slice(0, 3).map((t, k) => un(t, String([0, 1, 7][k]), '#')), sans: Q.messages.sansReponse, une: un(Q.messages.manqueUne, '7', '#'), plus: un(un(Q.messages.manquePlusieurs, '3', '#'), '2, 5, 7', '@'), score: un(T.resultat.libelles[2], '[total]', '#'), point: un(T.resultat.libelles[5], '[dimension]', '#'), note: '# sur&nbsp;6', bas: basExemple(T), eg: E.egalite, ordre: E.ordre, n1: E.niveau1, rien: E.rienDeFaible }; };
export const jsOutil = (cfg) => `(function(){
var d=document,P=d.querySelector('.dg'),C=${JSON.stringify(cfg).replace(/\u2011/g, '-')};if(!P)return;
function $(s,c){return(c||P).querySelector(s)}function $$(s,c){return[].slice.call((c||P).querySelectorAll(s))}
var F=$('.dg-outil'),A=$('[data-imm=mien]'),fi=$$('.dg-fiche',F),r=fi.map(function(f){var c=$('input:checked',f);return c?+c.value:null}),i=0,vu=P.classList.contains('a-resultat'),doigt=0,mi=0,finir=0,fa=C.bas,doux=!matchMedia('(prefers-reduced-motion:reduce)').matches;
// les réponses restent dans le navigateur, sous le nom que le site leur donnait déjà : q1 à q10, et « vu » si le résultat s'est affiché
function garde(){if(!C.cle)return;try{if(r.some(function(x){return x!==null})){var o={};r.forEach(function(x,j){if(x!==null)o['q'+(j+1)]=x});if(vu)o.vu=1;localStorage.setItem(C.cle,JSON.stringify(o))}else localStorage.removeItem(C.cle)}catch(e){}}
function relit(){if(C.cle)try{var o=JSON.parse(localStorage.getItem(C.cle))||{},l=r.map(function(_,j){var x=o['q'+(j+1)];return x===0||x===1||x===2||x===3?x:null});if(l.some(function(x){return x!==null}))return{r:l,vu:!!o.vu}}catch(e){}return null}
function calc(){var n=C.dims.map(function(_,k){return r[2*k]+r[2*k+1]}),t=0,v=1;n.forEach(function(x){t+=x});C.bornes.forEach(function(b,k){if(t>b)v=k+2});var m=Math.min.apply(0,n);return{n:n,t:t,v:v,f:m>C.seuil?-1:n.indexOf(m),eg:n.filter(function(x){return x===m}).length>1}}
function plein(){return r.every(function(x){return x!==null})}
function dire(t){$('[data-err]',F).textContent=t||''}
function peint(){var k=r.filter(function(x){return x!==null}).length;$('[data-prog]',F).textContent=C.prog[k<2?k:2].replace('#',k);$('[data-gomme]',F).hidden=!k;
var b=plein()?calc().f:-1;P.style.setProperty('--b',b<0?4:b);$$('[data-imm]').forEach(function(m){if(m===A||vu||m.dataset.imm==='nuit')lampes(m,r,b)});boutons()}
// au matin, l'étage le plus faible est réparé : ses deux pièces sont à plein
function lampes(m,o,b){var j=m.dataset.imm==='matin';if(j)b=fa;$$('[data-p]',m).forEach(function(g){var q=+g.dataset.p,x=j&&q>>1===b?3:o[q];if(x===null||x===undefined)g.removeAttribute('data-n');else g.setAttribute('data-n',x);g.toggleAttribute('data-bas',q>>1===b)})}
function faible(k){fa=k<0?4:k;P.style.setProperty('--f',fa)}
function boutons(){var p=plein(),b=$$('.dg-cmd>.dg-k',F);b[0].disabled=!i;b[1].hidden=i===9;b[1].classList.toggle('dg-plein',!p);b[2].hidden=!(p||i===9);P.classList.toggle('dg-fini',p&&i===9)}
function aller(k,foc){i=k;clearTimeout(mi);P.style.setProperty('--ic',k%2);P.style.setProperty('--il',k>>1);P.classList.toggle('dg-pas');fi.forEach(function(f,j){f.classList.toggle('la',j===k)});A.removeAttribute('data-ap');$$('[data-p]',A).forEach(function(g,j){g.classList.toggle('ici',j===k)});boutons();
if(foc){var c=$('input:checked',fi[k])||$('input',fi[k]);c.focus({preventScroll:true});var h=parseFloat(getComputedStyle(F).scrollMarginTop)||70,t=F.getBoundingClientRect().top;if(t<h-6||t>innerHeight*.55)scrollTo({top:scrollY+t-h,behavior:doux?'smooth':'instant'})}}
function suite(){if(r[i]===null){dire(C.sans);var c=$('input',fi[i]);c.focus({preventScroll:true});return}dire();var k=i+1;if(finir){k=r.indexOf(null);if(k<0){finir=0;return voir()}}if(k<10)aller(k,1);else voir()}
function voir(){var m=[];r.forEach(function(x,j){if(x===null)m.push(j+1)});if(m.length){finir=1;aller(m[0]-1,1);dire(m.length>1?C.plus.replace('#',m.length).replace('@',m.join(', ')):C.une.replace('#',m[0]));return}
finir=0;dire();vu=1;rend();garde();var h=$('#t-mien');h.focus({preventScroll:true});$('#resultat').scrollIntoView({block:'start',behavior:doux?'smooth':'instant'})}
function met(n,t){var e=$('.dg-mien [data-r='+n+']');if(e){e.innerHTML=t||'';e.hidden=!t}}
function rend(){var c=calc(),n=$$('[data-niv]')[c.v-1],a=c.f<0?null:$$('[data-dim]')[c.f];
P.classList.add('a-resultat');P.classList.toggle('dg-n1',c.v===1);faible(c.f);P.style.setProperty('--tot',c.t);$('#resultat').setAttribute('aria-labelledby','t-mien');
met('niveau',$('[data-t]',n).innerHTML.replace(/^(\\D*\\d)/,'$1 sur&nbsp;5'));$('[data-cn]').innerHTML=$('.dg-mien [data-r=niveau]').innerHTML;met('score',C.score.replace('#',c.t));met('lecture',$('[data-lecture]',n).innerHTML);met('suite',$('[data-suite-niv]',n).innerHTML);
var x=a&&((c.v===1&&$('[data-conseil1]',a))||$('[data-conseil]',a));met('point',a?C.point.replace('#',C.dims[c.f]):'');met('conseil',a?x.innerHTML:'');met('egalite',a&&c.eg?C.eg:'');met('ordre',a?'<b>'+(c.v===1?C.n1:C.ordre)+'</b>':'');met('rien',a?'':'<b>'+C.rien+'</b>');
var p=$('.dg-mien [data-b=point]'),e=$('.dg-mien [data-b=etape]');p.parentNode.insertBefore(c.v===1?e:p,c.v===1?p:e);
$$('[data-note]').forEach(function(z,k){z.innerHTML=C.note.replace('#',c.n[k])});$$('[data-ligne]').forEach(function(z,k){z.classList.toggle('dg-bas',k===c.f)});
$$('[data-niv]').forEach(function(z,k){z.open=k===c.v-1;z.classList.toggle('dg-vous',k===c.v-1)});$$('[data-dim]').forEach(function(z,k){z.open=k===Math.max(c.f,0);z.classList.toggle('dg-vous',k===c.f)});
peint()}
function efface(){r=r.map(function(){return null});$$('input[type=radio]',F).forEach(function(x){x.checked=false});vu=0;finir=0;P.classList.remove('a-resultat','dg-n1');faible(C.bas);$('#resultat').setAttribute('aria-labelledby','t-resultat');$('[data-retour]',F).hidden=true;garde();dire();$$('[data-imm][data-ex]').forEach(function(m){lampes(m,m.dataset.ex.split(''),C.bas)});$('[data-cn]').innerHTML=$('.dg-rc .dg-niv').innerHTML;$$('[data-niv],[data-dim]').forEach(function(z){z.classList.remove('dg-vous');z.open=!z.previousElementSibling});$$('[data-note]').forEach(function(z){z.textContent=z.dataset.ex});$$('[data-ligne]').forEach(function(z,k){z.classList.toggle('dg-bas',k===C.bas)});peint();aller(0,1)}
function choisit(q,v){r[q]=v;dire();if(vu&&plein())rend();else peint();garde()}
F.addEventListener('pointerdown',function(e){doigt=e.target.closest('.dg-r')?Date.now():0});
F.addEventListener('change',function(e){var f=e.target.closest('.dg-fiche');if(f)choisit(+f.dataset.q,+e.target.value)});
F.addEventListener('click',function(e){var b=e.target.closest('button');if(b){if(b.dataset.va){doigt=0;+b.dataset.va>0?suite():(dire(),i&&aller(i-1,1))}else if(b.hasAttribute('data-voir'))voir();else if(b.closest('[data-gomme]'))efface();return}
if(e.target.type==='radio'&&Date.now()-doigt<900){doigt=0;clearTimeout(mi);mi=i<9||finir?setTimeout(suite,doux?560:180):setTimeout(function(){$('[data-voir]',F).scrollIntoView({block:'nearest',behavior:doux?'smooth':'instant'})},260)}});
F.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.type==='radio'){e.preventDefault();suite()}});
F.addEventListener('pointerover',function(e){if(e.pointerType!=='mouse')return;var l=e.target.closest('.dg-r'),x;if(l)A.dataset.ap=$('input',l).value;else A.removeAttribute('data-ap')});F.addEventListener('pointerleave',function(){A.removeAttribute('data-ap')});
// toucher une pièce rouvre sa question, sur le plan comme dans l'immeuble du résultat
function rouvre(k){dire();aller(k,0);F.scrollIntoView({block:'start',behavior:doux?'smooth':'instant'});($('input:checked',fi[k])||$('input',fi[k])).focus({preventScroll:true})}
P.addEventListener('click',function(e){var g=e.target.closest('[data-p]'),m=g&&g.closest('[data-imm]');m=m&&m.dataset.imm;if(e.target.closest('[data-modif]'))rouvre(0);else if(m==='resultat')rouvre(+g.dataset.p);else if(m==='mien'){dire();aller(+g.dataset.p,1)}});
// le résultat à l'écran : la visiteuse redescend à l'étage le plus faible. On remonte, elle remonte.
if(window.IntersectionObserver)new IntersectionObserver(function(e){e=e[e.length-1];P.classList.toggle('dg-pose',e.isIntersecting||e.boundingClientRect.top<0)},{rootMargin:'0px 0px -72% 0px'}).observe($('#resultat'));
// le rapport : le nom de l'entreprise s'écrit sur sa couverture ; à l'envoi, le formulaire emporte les réponses brutes, que le serveur recompte
var n=$('#f-rapport-entreprise');if(n)n.addEventListener('input',function(){$('[data-entreprise]').textContent=n.value});
d.addEventListener('cv:collect',function(e){var o=e.detail,c,q={},nom;if(o.slug!=='diagnostic-maturite-ia')return;if(!plein()){o.error=C.manque;return}c=calc();r.forEach(function(x,j){q['q'+(j+1)]=x});nom=$('[data-t]',$$('[data-niv]')[c.v-1]).textContent.split(', ').pop().trim();
o.result={tool:o.slug,answers:q};o.headline='Niveau '+c.v+' ('+nom+') · '+c.t+'/30';o.summary.push({label:'Niveau',value:c.v+' sur 5 · '+nom},{label:'Score total',value:c.t+' sur 30'});C.dims.forEach(function(x,k){o.summary.push({label:x,value:c.n[k]+' sur 6'})})});
if(innerWidth<1001)$$('[data-dim]').forEach(function(z){z.removeAttribute('name')});
var o=relit();P.classList.add('dg-js');if(o){r=o.r.slice();fi.forEach(function(f,j){$$('input',f).forEach(function(x){x.checked=r[j]===+x.value})});vu=!!o.vu&&plein();$('[data-retour]',F).hidden=false}
var k=r.indexOf(null);aller(k<0?0:k,0);if(vu)rend();else peint();
})();`.replace(/^\/\/.*\n/gm, '');
