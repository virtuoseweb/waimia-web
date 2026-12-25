import { theatre, tirage } from './theatre.mjs';
import { garde } from './compteurs.mjs';
const S = 'https://waimia.com', ROT = [-1.7, 1.3, -.9, 1.8, -1.2];
let n = 0; garde(() => n, (v) => { n = v; });
export const vignette = ({ slug, nom = 'bleu', heure = 'jour', href = '', titre = '', genre = '', raison = '', ratio = 1.5, dessin = '' }) => { const i = n++, [b, a] = href ? ['a', ` href="${href.startsWith('/') ? S + href : href}"`] : ['div', ' aria-hidden="true"'];
  return `<${b} class="vg${href ? '' : ' vg-nue'}"${a} style="--r:${ROT[i % 5]}deg"><span class="vg-o"><span class="vg-f" data-visuel>${dessin ? `<span class="vg-ob" style="${tirage(nom, heure)};--ratio:${ratio}">${dessin}</span>` : theatre({ slug, pfx: `vg${i}`, ratio, nom, heure, cadre: 'foyer', zoom: 1.1 })}</span></span>${titre ? `<span class="vg-t">${genre ? `<span>${genre}</span>` : ''}<b>${titre}</b>${raison ? `<span class="mo-vr">${raison}</span>` : ''}</span>` : ''}</${b}>`; };
export const cssVignette = `
.vg{--vgc:var(--papier);display:grid;gap:26px;width:100%;max-width:480px;text-decoration:none;color:var(--t);view-timeline:--vg block}.s-papier .vg{--vgc:var(--pale)}
.vg-o{position:relative;display:block;transform:rotate(var(--r));transform-origin:50% 6px;transition:rotate .34s cubic-bezier(.2,.9,.3,1.2)}.vg:is(:hover,:focus-visible) .vg-o{rotate:calc(var(--r)*-1)}
.vg-f{display:block;padding:12px;background:var(--grain,none) 0 0/176px,var(--vgc);box-shadow:-11px 13px 0 color-mix(in srgb,var(--nuit) 24%,var(--fs))}.vg-f .theatre{display:block}/* une page sans affiche : un objet sur la teinte de son thème, dans le même cadre */.vg-ob{display:grid;place-items:center;aspect-ratio:var(--ratio);background:var(--a-field)}.vg-ob .ob{width:62%}
.vg-o::before,.vg-o::after{content:"";position:absolute;z-index:1;border-radius:50%}.vg-o::before{left:calc(50% - 19px);top:3px;width:22px;height:22px;background:color-mix(in srgb,var(--nuit) 38%,transparent)}.vg-o::after{left:calc(50% - 12px);top:-7px;width:24px;height:24px;background:radial-gradient(circle at 66% 32%,var(--papier) 0 3px,#0000 3.500px),var(--lum);box-shadow:inset 0 0 0 2px var(--nuit)}
.vg[href] .vg-o::after{background:radial-gradient(circle at 66% 32%,var(--papier) 0 3px,#0000 3.500px),var(--btn)}
.vg-t{display:grid;gap:3px;justify-items:start}.vg-t>span{font-size:var(--petit);line-height:1.3;color:var(--t2)}.vg-t b{font-family:var(--titre);font-weight:800;font-size:22px;line-height:1.22;letter-spacing:-.012em;color:var(--t);text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px;text-decoration-color:color-mix(in srgb,var(--t) 38%,transparent);text-wrap:balance}.vg:is(:hover,:focus-visible) b{text-decoration-color:currentColor}
.vg .ap{--th-frise:--vg;--th-de:cover 6%;--th-a:cover 80%}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){.vg-o{animation:vg-balance linear both;animation-timeline:--vg;animation-range:entry 20% cover 46%}@keyframes vg-balance{0%{transform:rotate(calc(var(--r)*2.6))}40%{transform:rotate(calc(var(--r)*-1.2))}72%{transform:rotate(calc(var(--r)*1.7))}88%{transform:rotate(calc(var(--r)*.6))}100%{transform:rotate(var(--r))}}}}
@media (max-width:900px){.vg{max-width:none;padding-left:12px}.vg-f{padding:9px}.vg-t b{font-size:21px}}
`;
