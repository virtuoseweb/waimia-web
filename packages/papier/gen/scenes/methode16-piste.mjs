const T = 'var(--pl)', H = 'var(--pe)';
const arrets = (o, d0 = '0px', aa = 0) => { const q = (x, s) => (aa ? `calc(${d0} + ${x} ${s} .5px)` : `calc(${d0} + ${x})`), r = []; const bord = (x, a, b) => (aa ? r.push(`${a} ${q(x, '-')}`, `${b} ${q(x, '+')}`) : r.push(`${a} ${q(x)}`, `${b} ${q(x)}`));
  if (aa) r.push(`transparent ${q('0px', '-')}`, `${T} ${q('0px', '+')}`); else r.push(`${T} ${d0}`); bord(H, T, `var(--k${o[0]})`);
  for (let i = 1; i < 4; i++) { bord(`${i}*var(--L) - var(--pm)`, `var(--k${o[i - 1]})`, T); bord(`${i}*var(--L) - var(--pm) + ${H}`, T, `var(--k${o[i]})`); }
  bord(`var(--W) - ${H}`, `var(--k${o[3]})`, T); if (aa) r.push(`${T} ${q('var(--W)', '-')}`, `transparent ${q('var(--W)', '+')}`); else r.push(`${T} calc(${d0} + var(--W))`); return r.join(','); };
export const piste = (v = 0, { sort = 0, entre = 0, cl = '' } = {}) => `<div class="me-pi${v ? ` v${v}` : ''}${sort ? ' me-ps' : ''}${entre ? ' me-pn' : ''}${cl ? ` ${cl}` : ''}" aria-hidden="true" data-visuel><span class="me-dr"></span>${sort ? '<span class="me-so"></span>' : ''}${entre ? '<span class="me-en"></span>' : ''}</div>`;
export const cssPiste = `
.page{--L:round(clamp(50px,min(5.2vw,8.4vh),84px),1px);--W:calc(4*var(--L));--rs:round(calc(3.1*var(--L)),1px);--pm:round(calc(var(--L)*.03),1px);--pe:calc(2*var(--pm));--pp:var(--b52);--pc:var(--b76);--pl:var(--papier);--k1:var(--pp);--k2:var(--pp);--k3:var(--pp);--k4:var(--pp)}
@media (max-width:900px){.page{--L:round(clamp(44px,12.6vw,60px),1px)}}
.v1{--k1:var(--pc)}.v2{--k2:var(--pc)}.v3{--k3:var(--pc)}.v4{--k4:var(--pc)}
.me-pi{position:absolute;inset:0 0 auto;height:var(--W);pointer-events:none;filter:drop-shadow(-8px 9px 0 var(--po))}
.me-pi>span{position:absolute;display:block}.me-dr{inset:0;background:linear-gradient(180deg,${arrets([1, 2, 3, 4])})}
.me-pi:not(.me-ps)>.me-dr{right:-12px}.me-ps>.me-dr{right:calc(var(--rs) - 1px)}.me-so{right:0;top:0;width:var(--rs);height:calc(var(--W) + var(--rs));background:radial-gradient(circle at 0 100%,${arrets([4, 3, 2, 1], 'var(--rs)', 1)})}
.me-pn>.me-dr{left:calc(var(--rs) - 1px)}.me-en{left:0;bottom:0;width:var(--rs);height:calc(var(--W) + var(--rs));background:radial-gradient(circle at 100% 0,${arrets([1, 2, 3, 4], 'var(--rs)', 1)})}
`;
