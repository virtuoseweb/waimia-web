const H = 'var(--pe)', T = 'var(--pl)';
const arrets = (o, d0 = '0px', aa = 0) => { const q = (x, s) => (aa ? `calc(${d0} + ${x} ${s} .5px)` : `calc(${d0} + ${x})`), r = []; const bord = (x, a, b) => (aa ? r.push(`${a} ${q(x, '-')}`, `${b} ${q(x, '+')}`) : r.push(`${a} ${q(x)}`, `${b} ${q(x)}`));
  if (aa) r.push(`transparent ${q('0px', '-')}`, `${T} ${q('0px', '+')}`); else r.push(`${T} ${d0}`); bord(H, T, `var(--k${o[0]})`);
  for (let i = 1; i < 4; i++) { bord(`${i}*var(--L) - var(--pm)`, `var(--k${o[i - 1]})`, T); bord(`${i}*var(--L) - var(--pm) + ${H}`, T, `var(--k${o[i]})`); }
  bord(`var(--W) - ${H}`, `var(--k${o[3]})`, T); if (aa) r.push(`${T} ${q('var(--W)', '-')}`, `transparent ${q('var(--W)', '+')}`); else r.push(`${T} calc(${d0} + var(--W))`); return r.join(','); };
const D = [1, 2, 3, 4], G = [4, 3, 2, 1];
const COIN = { be: ['100% 0', D], bo: ['0 0', G], he: ['0 100%', G], ho: ['100% 100%', D] };
const X = { g: 'var(--xg)', m: 'var(--xm)', d: '(100% - var(--xd) - var(--W))' }, RANG = 'OgmdE';
const ombre = (at) => `radial-gradient(circle at ${at},transparent calc(var(--ri) - .5px),var(--po) calc(var(--ri) + .5px) calc(var(--ro) - .5px),transparent calc(var(--ro) + .5px))`;
const p = ([c, v, st = '']) => `<div class="me-p ${c}${v ? ` v${v}` : ''}"${st ? ` style="${st}"` : ''}></div>`, o = ([c, , st = '']) => `<div class="me-o ${c}"${st ? ` style="${st}"` : ''}></div>`;
const gauche = (r) => `left:calc(${X[r]})`;
export const droite = (r, v, cl = 'me-tel') => { const q = ['me-v', v, gauche(r)]; return `<div class="me-tout ${cl}" aria-hidden="true">${o(q)}${p(q)}</div>`; };
export const traverse = (de, a, v = 0, w = v, { cl = '' } = {}) => { const est = RANG.indexOf(a) > RANG.indexOf(de), s = est ? 'e' : 'o', pi = [], bord = (r) => r === 'O' || r === 'E';
  const x0 = est ? (bord(de) ? '0px' : `(${X[de]} + var(--ro))`) : bord(a) ? '0px' : `(${X[a]} + var(--ro))`, x1 = est ? (bord(a) ? '100%' : `(${X[a]} - var(--ri))`) : bord(de) ? '100%' : `(${X[de]} - var(--ri))`;
  const coin = (k, r) => [`me-c me-${k}${s}`, 0, `left:calc(${X[r]}${(k === 'b') === est ? '' : ' - var(--ri)'})`];
  if (!bord(de)) { const c = coin('b', de); c[1] = v; pi.push([`me-v me-haut`, v, gauche(de)], c); }
  pi.push([`me-t me-t${s}`, w, `left:calc(${x0} - 1px);width:calc(${x1} - ${x0} + 2px)`]);
  if (!bord(a)) { const c = coin('h', a); c[1] = w; pi.push(c, [`me-v me-bas`, w, gauche(a)]); }
  return `<div class="me-tr${cl ? ` ${cl}` : ''}" aria-hidden="true" data-visuel data-tr="${de}${a}" data-c="${v}${w}">${pi.map(o).join('')}${pi.map(p).join('')}${v && w !== v ? `<div class="me-p me-li" style="left:calc(${x0})"></div>` : ''}</div>`; };
export const cssPiste = `
.page{--L:round(clamp(50px,5.55vw,84px),1px);--W:calc(4*var(--L));--ri:round(calc(1.25*var(--L)),1px);--ro:calc(var(--W) + var(--ri));--pm:round(calc(var(--L)*.028),1px);--pe:calc(2*var(--pm));--xg:round(var(--marge),1px);--xd:var(--xg);--xm:calc(var(--xg) + var(--ri) + var(--ro));--pp:var(--b52);--pc:var(--b76);--pl:var(--papier);--k1:var(--pp);--k2:var(--pp);--k3:var(--pp);--k4:var(--pp)}
@media (max-width:900px){.page{--L:round(clamp(44px,11.800vw,62px),1px);--bv:round(calc(var(--marge)*.55),1px);--xg:calc(var(--bv) - var(--W));--xd:calc(var(--bv) - var(--W))}}
.v1{--k1:var(--pc)}.v2{--k2:var(--pc)}.v3{--k3:var(--pc)}.v4{--k4:var(--pc)}
.me-tout{position:absolute;inset:0;pointer-events:none}.me-tr{position:relative;height:var(--W);pointer-events:none}
.me-p,.me-o{position:absolute}.me-p{z-index:1}.me-o{z-index:0;translate:-8px 9px}.me-o:not(.me-c){background:var(--po)}.me-o.me-t{padding-right:12px;box-sizing:content-box}.me-tout .me-o{top:-9px}
.me-v{width:var(--W);top:0;bottom:0}.me-o.me-v{width:8px}.me-haut{top:auto;bottom:calc(100% + var(--ri) - 1px);height:4000px}.me-bas{top:calc(100% + var(--ri) - 1px);bottom:auto;height:4000px}
.me-p.me-v{background:linear-gradient(90deg,${arrets(G)})}.me-t{top:0;bottom:0}.me-p.me-te{background:linear-gradient(180deg,${arrets(D)})}.me-p.me-to{background:linear-gradient(180deg,${arrets(G)})}
.me-li{top:0;bottom:0;width:calc(2*var(--pe));translate:-50% 0;background:var(--pl)}
.me-c{width:var(--ro);height:var(--ro)}.me-be,.me-bo{bottom:0}.me-he,.me-ho{top:0}
${Object.entries(COIN).map(([k, [at, l]]) => `.me-p.me-${k}{background:radial-gradient(circle at ${at},${arrets(l, 'var(--ri)', 1)})}.me-o.me-${k}{background:${ombre(at)}}`).join('\n')}
`;
