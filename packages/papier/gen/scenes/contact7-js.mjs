const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const propre = (js) => js.replace(/^\s*\/\*[\s\S]*?\*\/\n/gm, '');

const outils = `const D=document,W=window,$=(s,r)=>(r||D).querySelector(s),$$=(s,r)=>[...(r||D).querySelectorAll(s)],on=(e,t,f,o)=>e.addEventListener(t,f,o),at=(e,k,v)=>e.setAttribute(k,v),bo=e=>e.getBoundingClientRect(),foc=e=>e.focus({preventScroll:true}),X=(f,ms)=>setTimeout(f,ms),E=v=>'cubic-bezier('+v+')',tx=(e,t)=>{e.textContent=t},AP='aria-pressed',pd=e=>e.preventDefault(),cl=(e,s)=>e.target.closest(s),IN='aria-invalid',calme=matchMedia('(prefers-reduced-motion:reduce)');`;

const chat = `{const G=$$('.ct-chat'),b=$('.ct-b1'),pose=k=>G.forEach(g=>at(g,'data-p',k));let vise=false,haut=true,t;const voir=()=>{const h=!vise&&scrollY<30;if(h===haut)return;haut=h;clearTimeout(t);pose(2);t=X(()=>pose(haut?1:3),230)},v=x=>()=>{clearTimeout(b.t);b.t=X(()=>{vise=x;voir()},x?0:900)};
if(b&&!calme.matches){pose(1);on(b,'pointerenter',v(true));on(b,'focus',v(true));on(b,'pointerleave',v(false));on(b,'blur',v(false));on(W,'scroll',voir,{passive:true});voir()}}`;

// au clavier, ce qui est posé à plat sur la table du premier écran se redresse avant de recevoir la main ; le cadre de Cal.com ne le dit que par la perte du focus de la page
const table = `{const p=$('.ct-plateau'),leve=()=>{const y=bo(p).top+scrollY-56;if(innerWidth>900&&scrollY<y-4){scrollTo({top:y,behavior:'instant'});return true}};
on(p,'focusin',e=>{if(e.target.matches(':focus-visible')&&leve()){const R=requestAnimationFrame;R(()=>R(()=>e.target.scrollIntoView({block:'nearest',behavior:'instant'})))}});
on(W,'blur',()=>X(()=>{const a=D.activeElement;if(a&&a.tagName==='IFRAME'&&p.contains(a))leve()},60))}`;

const agenda = propre(`let agenda=()=>{};{const ca=$('.ct-cal'),ici=$('.ct-agenda',ca),fi=$('.ct-fiche'),tk=$('.ct-ticket'),dit=$('.ct-dit'),M='${MOIS.join(' ')}'.split(' '),J='dimanche lundi mardi mercredi jeudi vendredi samedi'.split(' '),etat=e=>{ca.dataset.etat=e};let parti=false;etat('attente');
/* rendez-vous pris : la fiche, la soucoupe et la main de Simon, plus bas, portent la vraie heure */
const pris=t=>{const d=new Date(t);if(W.wmTrack)wmTrack('rdv_booked');if(isNaN(d))return;const m=d.getMinutes(),h=d.getHours()+'\\u00a0h'+(m?'\\u00a0'+(m<10?'0':'')+m:''),j=J[d.getDay()]+' '+(d.getDate()===1?'1er':d.getDate())+' '+M[d.getMonth()],maj=j[0].toUpperCase()+j.slice(1);
dit.innerHTML='<b>'+maj+'</b><span class="vh">, '+h+'</span>';tx(tk,h);tx($('.em-h'),maj+', '+h);tx($('.ct-voix'),'Rendez-vous pris : '+j+' à '+h+'.');fi.classList.add('pleine');$('.ct-tasse').classList.add('allume');
if(!calme.matches){tk.animate([{transform:'translate(-90px,-26px) rotate(-9deg) scale(1.1)',opacity:0},{transform:'translate(0,-10px) rotate(4deg) scale(1.12)',opacity:1,offset:.7},{transform:'none'}],{duration:640,easing:E('.2,.6,.4,1')});dit.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 -2% 0 0)'}],{duration:520,delay:520,easing:'steps(14,end)',fill:'backwards'})}};
agenda=()=>{if(parti)return;parti=true;etat('charge');const c=n=>getComputedStyle(ca).getPropertyValue('--'+n).trim(),config={layout:'month_view',theme:'dark',useSlotsViewOnSmallScreen:'true'},S=W.wmLeadSource?wmLeadSource():{},t=X(()=>{if(ca.dataset.etat==='charge')etat('echec')},12000);
/* d'où vient la personne : la même liste que les formulaires (src/lib/lead-source.ts), jointe au rendez-vous */
for(const k of ['landing','entry','prev','utm_source','utm_medium','utm_campaign','utm_content'])if(S[k])config['metadata['+k+']']=S[k];if(S.path&&S.path.length>1)config['metadata[path]']=S.path.join('>').slice(0,480);
/* le chargeur que donne Cal.com : une file d'attente, vidée quand son script arrive */
const met=(a,x)=>{a.q.push(x)},Cal=W.Cal=W.Cal||function(){const x=arguments;if(!Cal.loaded){Cal.ns={};Cal.q=Cal.q||[];const s=D.createElement('script');s.src='https://app.cal.com/embed/embed.js';s.onerror=()=>etat('echec');D.head.append(s);Cal.loaded=true}if(x[0]==='init'){const api=function(){met(api,arguments)},n=x[1];api.q=api.q||[];Cal.ns[n]=Cal.ns[n]||api;met(Cal.ns[n],x);met(Cal,['initNamespace',n]);return}met(Cal,x)};
/* sans nom, Cal.com fabrique une adresse qui répond 404 : le nom « audit » n'est pas décoratif */
Cal('init','audit',{origin:'https://app.cal.com'});const A=Cal.ns.audit,suit=(action,callback)=>A('on',{action,callback});
A('inline',{elementOrSelector:ici,calLink:ici.dataset.agenda,config});
A('ui',{theme:'dark',hideEventTypeDetails:true,layout:'month_view',cssVarsPerTheme:{light:{},dark:{'cal-brand':c('lum'),'cal-brand-emphasis':c('sur-champ'),'cal-brand-text':c('nuit'),'cal-brand-accent':c('nuit'),'cal-text':c('sur-champ'),'cal-text-emphasis':c('sur-champ'),'cal-text-subtle':c('b90'),'cal-text-muted':c('b90'),'cal-bg':c('champ'),'cal-bg-muted':c('champ'),'cal-bg-subtle':c('c1'),'cal-bg-emphasis':c('c1'),'cal-border':c('b64'),'cal-border-emphasis':c('b90'),'cal-border-subtle':c('champ'),'cal-border-booker':c('champ'),'cal-border-booker-width':'0px'}}});
suit('linkReady',()=>{clearTimeout(t);const i=$('iframe',ici);if(i)i.title=ici.dataset.titre;etat('pret')});suit('linkFailed',()=>etat('echec'));suit('bookingSuccessfulV2',e=>pris(e.detail.data.startTime))};
/* il pèse plus que toute la page : il vient quand on descend, ou dès qu'on vise le bouton */
on(W,'scroll',()=>agenda(),{once:true,passive:true});const b=$('.ct-b1');for(const k of ['pointerenter','focus','click'])on(b,k,()=>agenda(),{once:true})}`);

const message = propre(`{const f=$('#f-message'),ac=$('.ct-accueil'),ma=$('#f-mail'),er=$('#f-mail-e'),et=$('.ct-etat2'),bt=$('.btn',f),face=$('.ct-face',f),mot=bt.textContent,cas=k=>{const z=$('[data-cas='+k+']',ac);if(!z)return;$$('[data-cas]',ac).forEach(x=>{x.hidden=x!==z});$$('[data-pour]',ac).forEach(b=>at(b,AP,b.dataset.pour===k))},
/* la phrase du serveur passe avant celle de la page ; notre adresse y devient un lien */
dire=(k,phrase)=>{et.innerHTML=k?$('[data-etat='+k+']',f).innerHTML:'';if(phrase){const l=$('a',et);tx(et,phrase);if(l&&phrase.includes(l.textContent)){const[a,z]=phrase.split(l.textContent);et.replaceChildren(a,l,z)}}et.classList.toggle('muet',k==='encours');tx(bt,k==='encours'?et.textContent:mot)},
juste=()=>{const ok=er.hidden=/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(ma.value.trim());if(ok)ma.removeAttribute(IN);else{at(ma,IN,'true');at(ma,'aria-describedby',er.id);ma.focus()}return ok};
f.noValidate=true;on(ma,'input',()=>{er.hidden=true;ma.removeAttribute(IN)});on(ac,'click',e=>{const b=cl(e,'[data-pour]');if(b)cas(b.dataset.pour)});
on(f,'submit',async e=>{pd(e);if(f.matches('.part'))return;dire('');if(!juste())return;if(!W.wmEnvoi){f.submit();return}
const t=performance.now(),envoi=wmEnvoi(f);f.classList.add('part');face.inert=true;dire('encours');const r=await envoi;await new Promise(x=>X(x,calme.matches?0:Math.max(0,780-performance.now()+t)));
if(!r.ok){f.classList.remove('part');face.inert=false;dire('echec',r.message);if(r.adresse){at(ma,IN,'true');ma.focus()}else foc(bt);return}
f.classList.add('close');et.tabIndex=-1;X(()=>{dire('envoyee',r.message);foc(et)},calme.matches?0:420)});
/* l'adresse dit ce que la personne a cliqué : ?offer=…&intent=…, ou #offer=…&intent=… dans les documents déjà envoyés */
const h=location.hash.slice(1),q=k=>{const v=(new URLSearchParams(/\\b(offer|intent)=/.test(h)?h:location.search).get(k)||'').toLowerCase();return(k==='offer'?/^[a-z0-9-]{1,60}$/:/^[a-z0-9-]{1,40}$/).test(v)?v:''},offre=q('offer'),but=q('intent'),C=f.elements,forme=offre.startsWith('formation')||but==='formation',ecrire=forme||'message devis question contact projet'.split(' ').includes(but);
C.offer.value=offre;C.intent.value=but;if(offre||but){C.subject.value=forme?'formation':/^audit|maturite-ia$/.test(offre)||but==='audit'?'audit':'projet';C.subject.disabled=false}
if(forme||but==='devis')cas(forme?'formation':'devis');
/* et l'y mène : le calendrier pour un rendez-vous, le formulaire pour le reste */
const va=(id,vite)=>{const s=D.getElementById(id);if(id==='rdv')agenda();if(!s.hasAttribute('tabindex'))s.tabIndex=-1;foc(s);s.scrollIntoView({block:'start',behavior:vite||calme.matches?'instant':'smooth'})};
if(offre||but)va(ecrire?'message':'rdv',true);
on(D,'click',e=>{const a=cl(e,'a[href*="/contact?"][href*="intent=audit"]');if(!a||a.hasAttribute('data-fl-envoi')||e.metaKey||e.ctrlKey||e.shiftKey)return;pd(e);const m=a.closest('[popover]');if(m&&m.matches(':popover-open'))m.hidePopover();va('rdv')})}`);

const suite = `{const T=$('.ct-tampon');let pris=calme.matches;$$('.ct-rond').forEach((r,i)=>on(r,'pointerenter',()=>{const em=$('.ct-emp',r),large=innerWidth>900,t=large?T:$('.ct-tp-m',r),q=bo(r),p=bo(t),g=E('.7,0,1,.6');if(pris||!p.width||getComputedStyle(em).visibility==='hidden')return;let a;if(large){if(/[1-9]/.test(getComputedStyle(t).translate))return;const x=q.left+q.width/2-p.left-p.width/2,y=q.top+q.height/2-p.top-p.height/2,Z=(k,scale,offset,easing='linear')=>({translate:x+'px '+(y-k)+'px',scale,offset,easing}),z={translate:'0 0',scale:1};a=[z,Z(34,1.17,.36,g),Z(0,1,.46),Z(0,1,.54,E('.3,0,.4,1')),Z(30,1.15,.64),z]}else{const l={transform:'translateX(-170px) scale(1.2)'};a=[l,{transform:'translate(0,-13px) scale(1.2)',offset:.36,easing:g},{transform:'none',offset:.46},{transform:'none',offset:.54},{transform:'translate(0,-12px) scale(1.2)',offset:.66},l]}
pris=true;t.animate(a,{duration:1500,easing:E('.4,0,.4,1')}).onfinish=()=>{pris=false};X(()=>{r.tour=!r.tour;em.style.rotate=(r.tour?[6,-8,9]:[-9,5,-4])[i]+'deg'},760)}))}`;

export const jsContact = `(()=>{${outils}${chat}${table}${agenda}${message}${suite}})();`;
