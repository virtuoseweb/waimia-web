import { TEINTES } from '../../kit-v15/teintes.mjs'; import { toits } from '../../kit-v15/calques.mjs';
export const SOL = 560, H = 624;
const lilas = TEINTES.agents.jour.fond, vert = TEINTES.conseil.jour.fond;
const r = (x, y, l, h, c, plus = '') => `<rect x="${x}" y="${y}" width="${l}" height="${h}"${c ? ` class="${c}"` : ''}${plus}/>`;
const p = (d, c, plus = '') => `<path d="${d}"${c ? ` class="${c}"` : ''}${plus}/>`;
const fen = (x, y, l = 28, h = 34, c = 'fb') => `${r(x, y, l, h, c)}${p(`M${x + l / 2 - 1.5} ${y}h3v${h}h-3ZM${x} ${y + h * .36}h${l}v3h-${l}Z`, 'mu')}`;
const porte = (x, l = 38, h = 66) => `${p(`M${x} 0V${-h + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V0Z`, 'fb')}${p(`M${x} 0V${-h + l / 2}a${l / 2} ${l / 2} 0 0 1 ${l} 0V0Z`, 'vantail', ` style="transform-origin:${x}px 0"`)}`;
const gens = (x, y, e = 1, on = '') => p(`M${x} ${y}c0 ${-15 * e} ${5 * e} ${-20 * e} ${12 * e} ${-20 * e}s${12 * e} ${5 * e} ${12 * e} ${20 * e}ZM${x + 6.500 * e} ${y - 27 * e}a${5.500 * e} ${5.500 * e} 0 1 1 ${11 * e} 0a${5.500 * e} ${5.500 * e} 0 1 1 ${-11 * e} 0Z`, `gens${on}`);
const suite = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

export const MAISONS = [
  ['agents', 34, 208, [112, -176], [112, -246], `
${p('M0 -176L104 -282L208 -176Z', 'rab haut')}<g class="lettre">${r(22, -176, 164, 150, 'pap')}${p('M40 -156h74v7h-74ZM40 -138h112v7h-112ZM40 -120h96v7h-96Z', 'li')}</g>
${r(0, -176, 208, 176, 'mur')}${p('M0 0L92 -88h24L208 0H200L112 -80H96L8 0Z', 'pli')}${p('M0 -176L104 -78L208 -176Z', 'rab bas')}
${r(166, -132, 30, 36, 'pap t-stamp')}${r(170, -128, 22, 28, 'fa')}${r(112, -76, 80, 50, 'fb')}${gens(140, -26, 1.150)}${p('M112 -76h80v50h-80ZM117 -71v40h70v-40Z', 'mu', ' fill-rule="evenodd"')}${porte(30, 40, 68)}`],
  ['auto', 258, 150, [75, -386], [75, -386], `
${p('M4 -372h142l-6 -5h-130ZM8 -379h134l-5 -5h-124Z', 'mur')}${r(8, -386, 134, 4, 'pli')}${r(0, -372, 150, 372, 'mur')}<svg x="0" y="-372" width="150" height="372" viewBox="0 0 150 372"><g class="defile">${suite(6, (i) => r(18, 40 + i * 80, 114, 40, 'pli'))}${suite(24, (i) => `<circle cx="9" cy="${10 + i * 20}" r="4.200" class="trou"/><circle cx="141" cy="${10 + i * 20}" r="4.200" class="trou"/>`)}${suite(5, (i) => `${r(30, 48 + i * 80, 24, 24, i % 2 ? 'fa' : 'fb')}${r(63, 48 + i * 80, 24, 24, i === 2 ? 'fa' : 'fb')}${r(96, 48 + i * 80, 24, 24, 'fb')}${p(`M30 ${14 + i * 80}h44v6h-44ZM80 ${14 + i * 80}h40v6h-40ZM30 ${26 + i * 80}h26v6h-26Z`, 'li')}`)}</g></svg>
${p('M17 -372h2v372h-2ZM131 -372h2v372h-2Z', 'pli')}${r(48, -80, 54, 80, 'mur')}${porte(54, 42, 70)}`],
  ['claude', 424, 162, [62, -270], [62, -270], `
${p('M0 0V-270H128L162 -236V0Z', 'mur')}${p('M128 -270L162 -236H128Z', 'coin')}${p('M20 -246h84v7h-84ZM20 -228h110v7h-110ZM20 -210h96v7h-96Z', 'li')}
${fen(22, -184, 32, 40)}${gens(26, -144, 1)}${fen(68, -184, 32, 40, 'fa')}${fen(114, -184, 32, 40)}${p('M22 -112C32 -130 40 -128 44 -114s8 10 16 -2 15 -10 18 2 10 10 18 -2 14 -8 20 2 14 6 26 -4', 'plume', ' pathLength="1"')}${p('M20 -84h60v7h-60ZM20 -66h44v7h-44Z', 'li')}${porte(98, 40, 70)}`],
  ['apps', 602, 94, [47, -306], [47, -372], `
<g class="monte">${r(7, -306, 80, 200, 'mur m2')}${suite(16, (i) => r(i % 5 ? 71 : 61, -300 + i * 12, i % 5 ? 16 : 26, i % 5 ? 2 : 3.500, 'gr'))}${fen(20, -284, 26, 32, 'fa')}${gens(21, -252, .950, ' on')}</g>${r(0, -238, 94, 238, 'mur')}${r(0, -238, 94, 8, 'met')}${suite(19, (i) => r(i % 5 ? 76 : 64, -224 + i * 12, i % 5 ? 18 : 30, i % 5 ? 2 : 3.500, 'gr'))}${fen(16, -212, 28, 34)}${fen(16, -160, 28, 34)}${fen(16, -108, 28, 34, 'fa')}${porte(14, 38, 60)}`],
  ['sites', 712, 214, [107, -262], [107, -262], `
${r(56, -222, 6, 26, 'met')}${r(152, -222, 6, 26, 'met')}${r(44, -262, 126, 46, 'pap')}${r(44, -262, 126, 12, 'gr')}${suite(3, (i) => `<circle cx="${52 + i * 9}" cy="-256" r="2.600" class="mur"/>`)}${r(52, -243, 34, 20, 'fb')}${p('M94 -242h64v6h-64ZM94 -231h44v6h-44Z', 'li')}
${r(0, -200, 214, 200, 'mur')}${r(-5, -204, 224, 10, 'pli')}${fen(20, -184, 30, 34, 'fa')}${fen(92, -184, 30, 34)}${fen(164, -184, 30, 34)}
${r(16, -92, 124, 72, 'fb')}${p('M28 -78h38v28h-38ZM28 -44h18v6h-18Z', 'gens')}${gens(88, -20, 1.700)}${porte(158, 42, 92)}
<g class="store">${suite(8, (i) => p(`M${i * 26.750} 0h26.750v30a13.375 13.375 0 0 1 -26.750 0Z`, i % 2 ? 'pap' : 'raie'))}</g>${r(-3, -134, 220, 7, 'met')}`],
  ['conseil', 944, 150, [58, -300], [58, -300], `
${r(0, -300, 150, 300, 'mur')}${suite(13, (i) => r(24, -272 + i * 20, 126, 1.500, 'pli'))}${r(22, -300, 2.500, 300, 'pli')}${suite(12, (i) => p(`M-6 ${-286 + i * 24}h17a3.500 3.500 0 0 1 0 7h-17a3.500 3.500 0 0 1 0 -7Z`, 'met'))}
${fen(40, -268, 36, 42)}${gens(46, -226, 1.050)}${fen(94, -268, 36, 42, 'fa')}${fen(40, -204, 36, 42, 'fa')}${fen(94, -204, 36, 42)}${gens(98, -162, 1.050)}${fen(40, -140, 36, 42)}${fen(94, -140, 36, 42)}${porte(42, 42, 74)}<g class="tourne">${p('M150 0V-46L104 0Z', 'pap')}${p('M150 -46H104V0Z', 'dos')}</g>`],
  ['ress', 1110, 176, [88, -236], [88, -270], `
<g class="ong" style="--k:0">${p('M8 -230V-266L14 -272H52L58 -266V-230Z', 'o1')}</g><g class="ong" style="--k:1">${p('M63 -230V-264L69 -270H107L113 -264V-230Z', 'o2')}</g><g class="ong" style="--k:2">${p('M118 -230V-266L124 -272H162L168 -266V-230Z', 'o3')}</g>
${r(0, -236, 176, 236, 'mur')}${suite(9, (i) => { const x = 12 + (i % 3) * 53, y = -222 + Math.floor(i / 3) * 48; return `${r(x, y, 46, 40, 'pli')}${r(x + 11, y + 8, 24, 12, i === 1 || i === 6 ? 'fa' : 'fb')}${r(x + 17, y + 27, 12, 4, 'met')}`; })}${porte(66, 44, 72)}${p('M14 -58h36v6h-36ZM14 -44h28v6h-28ZM126 -58h36v6h-36Z', 'li')}`],
  ['mod', 1306, 104, [54, -330], [54, -330], `
<clipPath id="ev5"><path d="M-140 -430H260V0H-140Z"/></clipPath><g clip-path="url(#ev5)"><g class="lame l3">${r(0, -330, 104, 330, 'o4')}${r(12, -318, 80, 74, 'mur')}</g><g class="lame l2">${r(0, -330, 104, 330, 'o2')}${r(12, -318, 80, 74, 'mur')}</g><g class="lame l1">${r(0, -330, 104, 330, 'o1')}${r(12, -318, 80, 74, 'mur')}</g></g>
${r(0, -330, 104, 330, 'mur')}${r(12, -318, 80, 74, 'fb')}${r(12, -236, 80, 74, 'ech')}${p('M12 -148h58v7h-58ZM12 -130h40v7h-40Z', 'li')}${fen(14, -108, 30, 34, 'fa')}${gens(17, -74, 1, ' on')}${porte(54, 38, 64)}<circle cx="88" cy="-142" r="6" class="met"/>`],
];
const maison = (couche) => ([m, x, l, , , d]) => couche && couche !== m ? `<g class="mz mz-${m} couche" transform="translate(${x} ${SOL})">${p(`M0 6H${l}L${l - 104} 62H-104Z`, 'mur')}${p(`M${l * .26} 6h${l * .2}l-46 25h${-l * .2}Z`, 'creu')}</g>` : `<g class="mz mz-${m}" transform="translate(${x} ${SOL})">${p(`M0 0H${l}L${l - 74} 52H-74Z`, 'ombre')}${p(`M${l * .3} 0H${l * .72}L${l * .72 - 40} 30H${l * .3 - 52}Z`, 'flaque')}${d}</g>`;
export const rue = ({ allume = 1, chat = '', jour = false, seule = '', garde = null, basse = false, vue = `0 0 1440 ${H}`, cale = 'xMidYMax meet' } = {}) => { const [, x, , , [a, b]] = MAISONS[allume - 1];
  return `<svg class="rue5${jour ? ' jour5' : ''}" data-ou="${allume}" viewBox="${vue}" preserveAspectRatio="${cale}" aria-hidden="true" focusable="false"><path class="loin5" d="${toits({ de: -900, a: 2400, sol: SOL - (basse ? 20 : 70), h: basse ? [24, 74] : [70, 210], graine: 61, pas: [54, 120] })}"/><path class="mi5" d="${toits({ de: -900, a: 2400, sol: SOL - 20, h: basse ? [2, 30] : [30, 120], graine: 17, pas: [60, 130] })}"/>
${jour ? '' : `<circle class="lune" cx="1246" cy="176" r="40"/>${[[96, 168], [236, 128], [386, 104], [540, 196], [704, 118], [872, 172], [1010, 132], [1126, 108], [1392, 128], [1420, 210], [36, 262], [596, 262], [940, 236]].map(([a, b], i) => `<circle class="et" cx="${a}" cy="${b}" r="${i % 3 ? 2 : 3}"/>`).join('')}`}
<path class="sol5" d="M-900 ${SOL}H2400V${H + 400}H-900Z"/><path class="bord5" d="M-900 ${SOL}H2400v5H-900Z"/>${MAISONS.filter(([m]) => !garde || garde.includes(m)).map(maison(seule)).join('')}${chat ? `<g class="chat5" style="transform:translate(${x + a}px,${SOL + b}px)">${chat}</g>` : ''}</svg>`; };

const N = MAISONS.map(([m]) => m);
export const cssRue = `
@property --j{syntax:'<number>';inherits:true;initial-value:0}
.rue5{display:block;width:100%;height:100%;overflow:visible}.loin5{fill:var(--loin)}.mi5{fill:var(--mi)}.lune{fill:var(--lum)}.et{fill:var(--etoile);opacity:.7}.sol5{fill:var(--sol)}.bord5{fill:var(--b45)}
.mz{--j:0;--dep:0;--clair:color-mix(in oklab,var(--pa) calc(var(--j)*100%),var(--nu));--mur:var(--clair);--creux:color-mix(in oklab,var(--mur) calc(72% + var(--j)*6%),var(--nuit))}
.mz-agents{--pa:${lilas};--nu:var(--s-agents)}.mz-auto{--pa:var(--b90);--nu:var(--s-auto)}.mz-claude{--pa:var(--papier);--nu:var(--b45)}.mz-apps{--pa:var(--m-apps);--nu:var(--s-apps)}.mz-sites{--pa:var(--m-sites);--nu:var(--s-sites)}.mz-conseil{--pa:${vert};--nu:var(--s-conseil)}.mz-ress{--pa:var(--pale);--nu:color-mix(in oklab,var(--trait) 38%,var(--nuit))}.mz-mod{--pa:var(--papier);--nu:color-mix(in oklab,var(--b76) 40%,var(--champ))}
.mz .mur{fill:var(--mur)}.mz .m2{fill:color-mix(in oklab,var(--mur) 72%,var(--papier))}.mz .pli,.mz .li{fill:var(--creux)}.mz .li{fill:color-mix(in oklab,var(--mur) 58%,var(--b45))}.mz .pap{fill:color-mix(in oklab,var(--papier) calc(46% + var(--j)*54%),var(--nu))}.mz .met,.mz .gr{fill:color-mix(in oklab,var(--nuit) 84%,var(--mur))}.mz .trou{fill:var(--mi)}.mz .mu{fill:var(--mur)}
.mz-apps{--lum:var(--cone)}.fa{fill:var(--lum)}.mz .fb{fill:color-mix(in oklab,var(--lum) calc(var(--j)*100%),var(--nuit))}.mz .gens{fill:var(--nuit);opacity:var(--j)}.mz .on{opacity:1}.mz .vantail{fill:color-mix(in oklab,var(--mur) 44%,var(--nuit));transform:scaleX(calc(1 - .74*var(--dep)))}
.mz .ombre{fill:var(--avant);opacity:.5}.mz .flaque{fill:var(--lum);opacity:calc(var(--j)*.86)}
.mz .rab{fill:color-mix(in oklab,var(--mur) 80%,var(--papier));transform-origin:0 -176px}.mz .haut{fill:color-mix(in oklab,var(--mur) 72%,var(--nu))}.rab.bas{transform:scaleY(max(0,1 - 2*var(--dep)))}.rab.haut{transform:scaleY(max(0,2*var(--dep) - 1))}.lettre{transform:translateY(calc(var(--dep)*-70px))}
.defile{transform:translateY(calc(var(--dep)*-80px))}.mz .coin{fill:var(--b76);transform-origin:128px -236px;transform:scale(calc(1 + .5*var(--dep)))}
.mz .plume{fill:none;stroke:color-mix(in oklab,var(--b52) 82%,var(--mur));stroke-width:5;stroke-linecap:round;stroke-dasharray:1 1.2;stroke-dashoffset:calc(1.1 - 1.1*var(--dep))}
.monte{transform:translateY(calc(var(--dep)*-66px))}.store{transform:translateY(-130px) scaleY(calc(.34 + .66*var(--dep)))}.mz .raie{fill:color-mix(in oklab,var(--s-sites) calc(60% + var(--j)*40%),var(--nuit))}
.tourne{transform-origin:150px 0;transform:scale(calc(.5 + .5*var(--dep)))}.mz .dos{fill:color-mix(in oklab,var(--m-conseil) 70%,var(--mur))}
.ong{transform:translateY(calc(34px - clamp(0,var(--dep)*1.6 - var(--k)*.3,1)*34px))}.o1{fill:color-mix(in oklab,${lilas} calc(44% + var(--j)*56%),var(--nuit))}.o2{fill:color-mix(in oklab,var(--m-apps) calc(44% + var(--j)*56%),var(--nuit))}.o3{fill:color-mix(in oklab,var(--b76) calc(44% + var(--j)*56%),var(--nuit))}.o4{fill:color-mix(in oklab,${vert} calc(44% + var(--j)*56%),var(--nuit))}.mz .ech{fill:color-mix(in oklab,var(--b76) calc(50% + var(--j)*50%),var(--nuit))}
.lame{transform-origin:52px -20px;transform:rotate(calc((.6deg + 6.400deg*var(--dep))*var(--l)))}.l1{--l:1.100}.l2{--l:-1.100}.l3{--l:-2.200}
.rue5 .mz{transition:--j .3s ease-out}
${N.map((m, i) => `[data-ou="${i + 1}"] .mz-${m}`).join(',')}{--j:1;--dep:1}
body:not([data-vif]):has(.menu li:is(:hover,:focus-within)) .mz{--j:0;--dep:0}${N.map((m) => `body:not([data-vif]):has(.menu .m-${m}:is(:hover,:focus-within)) .mz-${m}`).join(',')}{--j:1;--dep:1}
@media (prefers-reduced-motion:no-preference){.rue5 .mz{transition:--j .3s ease-out,--dep .42s cubic-bezier(.3,1.4,.5,1)}}
.chat5 .deb{display:none}.chat5[data-saut] .assis{display:none}.chat5[data-saut] .deb{display:inline}
.jour5 .loin5{fill:color-mix(in oklab,var(--b76) 52%,var(--b90))}.jour5 .mi5{fill:var(--b76)}.jour5 .sol5{fill:var(--b64)}.jour5 .bord5{fill:var(--pale)}.jour5 .mz{--j:1!important}.jour5 .mz :is(.fa,.fb){fill:var(--fen-j)}.jour5 .mz-apps{--lum:var(--m-apps)}.jour5 .ombre{fill:var(--b52);opacity:1}.jour5 .flaque{display:none}.jour5 .gens{opacity:.9}.jour5 .mz-auto{--pa:var(--papier)}.jour5 .mz-ress{--pa:var(--pale)}
.couche .mur{fill:color-mix(in oklab,var(--pa) 86%,var(--b64))}.couche .creu{fill:color-mix(in oklab,var(--pa) 62%,var(--b52))}.rue5:not(.jour5) .couche .mur{fill:color-mix(in oklab,var(--nu) 70%,var(--sol))}.rue5:not(.jour5) .couche .creu{fill:var(--avant)}
`;
export const jsRue = ({ entree = false, defile = 0 } = {}) => `(()=>{const s=document.querySelector('.rue5');if(!s)return;const c=s.querySelector('.chat5'),mots=[...document.querySelectorAll('.menu li')],noms=${JSON.stringify(N)},maisons=noms.map((n)=>s.querySelector('.mz-'+n));
const M=${JSON.stringify(MAISONS.map(([, x, , a, b]) => [[x + a[0], SOL + a[1]], [x + b[0], SOL + b[1]]]))},R=matchMedia('(prefers-reduced-motion:reduce)');let ou=+s.dataset.ou-1,an=null,suite=[];document.body.dataset.vif='';
const la=()=>{const m=new DOMMatrix(getComputedStyle(c).transform);return[m.e,m.f]},pose=(x,y)=>'translate('+x+'px,'+y+'px)';
const court=(k,q,pas,b,grand=1)=>{const e=M.map((m)=>m[0]).filter((m)=>(m[0]-q[0])*pas>30&&(b[0]-m[0])*pas>30);if(pas<0)e.reverse();e.push(b);const f=[{transform:pose(...q),offset:0}],n=e.length,tout=n-1+grand;e.forEach((z,i)=>{const h=Math.min(q[1],z[1])-(n>1?26:44),t0=i/tout,l=i<n-1?1:grand;[.25,.5,.75,1].forEach((u)=>{const y=(1-u)**2*q[1]+2*u*(1-u)*(2*h-(q[1]+z[1])/2)+u*u*z[1];f.push({transform:pose(q[0]+(z[0]-q[0])*u,y),offset:t0+u*l/tout})});q=z});f[f.length-1].offset=1;const d=150+tout*120;c.dataset.saut='';c.style.setProperty('--sens',pas);an=c.animate(f,{duration:d,easing:'linear'});an.onfinish=()=>{an=null;delete c.dataset.saut};return[n,d,d/tout]};
const va=(k)=>{suite.forEach(clearTimeout);suite=[];if(k===ou&&+s.dataset.ou===k+1)return;s.dataset.ou=k+1;ou=k;if(!c)return;const q=la(),b=M[k][1];if(an){an.cancel();an=null}delete c.dataset.saut;c.style.transform=pose(...b);if(!R.matches)court(k,q,Math.sign(b[0]-q[0])||1,b)};
const vu=(k)=>mots.forEach((m,i)=>m.classList.toggle('vu',i===k));
document.addEventListener('pointerover',(e)=>{const l=e.target.closest&&e.target.closest('.menu li,.mz'),z=l&&l.matches('.mz');vu(z?maisons.indexOf(l):-1);if(l){const k=z?maisons.indexOf(l):mots.indexOf(l);if(maisons[k]&&!maisons[k].matches('.couche'))va(k)}});document.documentElement.addEventListener('pointerleave',()=>vu(-1));
document.addEventListener('focusin',(e)=>{const l=e.target.closest('.menu li');if(l&&e.target.matches(':focus-visible'))va(mots.indexOf(l))});${defile ? `const suit=()=>{s.dataset.ou=scrollY>44||R.matches?${defile}:0};suit();addEventListener('scroll',suit,{passive:true});` : ''}${entree ? `
if(c&&!R.matches){const q=[1500,M[7][0][1]-20],b=M[0][1];s.dataset.ou=0;c.style.visibility='hidden';suite.push(setTimeout(()=>{c.style.visibility='';const[n,d,un]=court(0,q,-1,b,3.4);for(let i=0;i<n;i++)suite.push(setTimeout(()=>{s.dataset.ou=8-i},(i<n-1?i+1:n-.2)*un))},700));const visible=()=>{c.style.visibility=''};document.addEventListener('pointerover',visible,{once:true});document.addEventListener('focusin',visible,{once:true})}` : ''}})();`;
