const source = () => `{let D=document,I=getComputedStyle,A=(s,e=D)=>[...e.querySelectorAll(s)],S=(e,t,h)=>e.addEventListener(t,h),T=(e,a,b)=>e.toggleAttribute('data-'+a,!!b),R=e=>e.getBoundingClientRect(),E=d=>({duration:d,easing:'ease-out'}),Z=matchMedia('(prefers-reduced-motion)').matches,
W=(t='')=>' '+t.toLowerCase().replace(/œ/g,'oe').normalize('NFD').replace(/\\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim()+' ',
Q=(e,t='')=>(N(e)[0]||e.appendChild(new Text)).data=t,
Y=(t,m)=>t.includes(' '+m)||/...[sx]$/.test(m)&&t.includes(' '+m.slice(0,-1)+' '),
N=e=>e.data?[e]:[...e.childNodes].flatMap(N),M=(l,s)=>l.filter(n=>!n.parentNode.closest(s)),U=l=>W(l.map(n=>n.data).join(' '));
for(let b of A('[data-l15]')){
let [p,...w]=b.dataset.l15.split('|'),f=self[p+'-f'],z=b==f?b:b.parentNode,[B]=A('.lq-b,.fi-barre',z),[c]=A('.lq-q',z),[o]=A('.lq-ou',z),[V]=A('.lq-vt',z),v=g=>L.filter(g).length,nb=n=>(n||w[2])+'\xa0'+w[+(n>1)],q,$,F,G,
L=A(':is(.li-l,[data-f0]):is(li,tr,details,:has(a)):not(:has([data-f0]))',z).map((e,n)=>{let a=M(N(e),'time,.li-v');return{e,n,a,s:[e],t:U(M(a,'.lq-br')),q:U(a)+W(e.dataset.q)}}),
X=[...f.elements].filter(i=>i.value&&i!=c).map(i=>{let e=i.closest('label')||i,t=N(e).find(n=>n.data.trim())?.parentNode||e,k=i.name.slice(p.length).replace(/^\\d/,'-f$&');return{i,e,t,k,g:I(e,'::after').content<'n',a:i.ariaLabel,h:e.offsetWidth,j:t.offsetHeight,s:i.value.split(' ').map(v=>'[data'+k+'~="'+v+'"]')+''}}),K=[...new Set(X.map(x=>x.k))];
T(b,'l15');A('[data-k]',z).map(s=>L[s.dataset.k]?.s.push(s));
for(let {e} of L)for(;e!=z;e=e.parentNode)T(e,'lg',1);
let H=A('[data-lg]:has([data-lg])',z),
C=()=>{q=W(c?.value).trim().split(' ').filter(m=>m[1]&&!/^(d[eu]s?|l[ae]s?|une?|e[nt]|aux?|pour|avec|sur)$/.test(m));X.map(x=>x.o=x.i.checked);for(;q.some(m=>m[5])&&!L.some(l=>q.every(m=>Y(l.q,m)));)q=q.map(m=>m[5]?m.slice(0,-1):m);
L.map(l=>{l.m=q.every(m=>Y(l.q,m));l.g=K.map((k,o)=>!(o=X.filter(x=>x.o&&x.k==k))[0]||o.some(x=>l.e.matches(x.s)));l.r=l.m&&l.g.every(y=>y)})},
P=()=>{let n=v(l=>l.r),h=[],t=q[0]||X.some(x=>x.o);
L.map(l=>{l.e.hidden=!l.r;T(l.e,'br',q.some(m=>!Y(l.t,m)));l.s.map(s=>T(s,'off',!l.r))});
H.map(e=>{let n=v(l=>l.r&&e.contains(l.e));e.hidden=!n;A(':scope>.lq-su .lq-nb',e).map(s=>Q(s,nb(n)));e.a??=e.open;e.open=t||e.a;t||(e.a=null)});
X.map(x=>{let n=v(l=>l.m&&l.e.matches(x.s)&&l.g.every((y,j)=>y||K[j]==x.k));x.e.dataset.nb=x.t.dataset.nb=n;x.i.ariaLabel=x.a+', '+nb(n)});
Q(A('.lq-n',B)[0],nb(n));T(z,'vide',!n);T(z,'cherche',q[0]);T(z,'trie',t);A('.lq-mot',z).map(e=>Q(e,c?.value.trim()));
if(q[0])for(let l of L)if(l.r)for(let t of l.a)for(let {0:w,index:i} of t.data.matchAll(/[\\p{L}\\d]+/gu))if(q.some(k=>Y(W(w),k))){let r=new Range;r.setStart(t,i);r.setEnd(t,i+w.length);h.push(r)}CSS.highlights?.set('l15',new Highlight(...h))},
J=s=>{C();s||=Z;clearTimeout(G);let h=innerHeight,g=L.filter(l=>{let r=R(l.e);return(l.y=r.bottom>0&&r.top<h&&r.top+h)&&!l.r&&!s}),v=()=>{P();let d=R(B.previousElementSibling).bottom-parseInt(I(B).top);d<-2?scrollBy({top:d,behavior:'instant'}):d=0;if(!s)for(let l of L)if(l.r){let r=R(l.e);if(r.top>h)break;l.e.animate(!d&&l.y?{translate:['0 '+(l.y-h-r.top)+'px','0']}:{opacity:[0,1]},E(140))}F($.r?$:L.find(l=>l.r));z.dispatchEvent(new Event('l15'))};
g.map(l=>l.e.animate({opacity:[1,0,0],translate:['0','-32px']},180));G=setTimeout(v,g[0]&&90)};
S(D,'change',({target:t})=>t.form==f&&t!=c&&J());S(f,'reset',()=>setTimeout(J));S(f,'submit',e=>{e.preventDefault();A('a',L.find(l=>l.r)?.e||c)[0]?.focus()});c&&S(c,'input',()=>J(1));
S(D,'click',e=>{let t=e.target,a=t.closest('[data-mot],[data-coche]'),l=t.closest('label'),i=a?self[a.dataset.coche]:l?.control,x=X.find(x=>x.i==i),r=i?.type=='radio',v=()=>J((x?.o&&r?self[i.name+'-t']:i).checked=r||!x.o);
a?x?(f.reset(),i.checked=1):i?i.open=1:c&&z.contains(a)&&(f.reset(),c.value=a.dataset.mot):i?.form==f&&i!=c&&(t==i?x?.o&&r&&setTimeout(v):(e.preventDefault(),v(),b==f&&!z.contains(l)&&z.scrollIntoView({behavior:Z?'auto':'smooth'})))});
C();P();
K.map(k=>{let l=X.filter(x=>x.k==k);l.some(({e,g,h})=>g||h&&h<240&&e.offsetWidth<h+9)&&(l.map(x=>x.e.dataset.coin='b'),l.some(({e,g,t,j})=>!g&&(e==t||t.offsetHeight>j+9))&&l.map(({e})=>e.dataset.coin=I(e).overflow))});
let [x,y]=V?.children||[],_,O,a,k,
u=b=>{$.s.map(e=>T(e,'ici',b));b&&o&&Q(o,A('.lq-h',$.e.closest('.lq-g'))[0]?.textContent)},
m=e=>F(L.find(l=>l.r&&(l.e.contains(e)||e.closest('.lq-su')?.parentNode.contains(l.e))));
F=async l=>{if(l?.r)_=l;if(O)return;for(O=1;_!=$;){let s=_.n<$.n?-100:100,g=(e,a,b)=>e.animate({translate:['0 '+a+'%','0 '+b+'%']},E(340)).finished;u();$=_;u(1);if(V?.offsetWidth){let d=$.e.dataset,[i]=A('.lq-i[data-s="'+d.s+'"]'),[t,j]=y.children;y.dataset.n=d.n;Q(t,d.c);t.style='--l:'+d.l;j.hidden=!i;if(i)j.src=i.src;T(y,'vu',1);Z||(g(y,s,0),await g(x,0,-s));T(x,'vu');[x,y]=[y,x]}}O=0};
_=$=L.find(l=>l.e.dataset.s)||L[0];u(1);
S(z,'pointermove',e=>(e.movementX|e.movementY)&&m(e.target,a=scrollY));S(z,'focusin',e=>m(e.target));
let i=new IntersectionObserver(v=>{v.map(x=>x.isIntersecting?k=x.target:0);k&&a!=scrollY&&m(k)},{rootMargin:'-42% 0% -57%'});A('.li-l,[data-f0],.lq-su',z).map(e=>i.observe(e))}}`;
export const moteur15 = () => source().replace(/\n/g, '');
