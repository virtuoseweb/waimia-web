import { cachet } from '../papier.mjs';
export const carteVisite = ({ img, alt, nom = ['Simon', 'Beros'], role = 'Ingénieur<br>en systèmes&nbsp;IA', lieu = 'BORDEAUX' }) => `<figure class="cvi"><span class="cvi-dos" aria-hidden="true"></span><div class="cvi-c pap"><div class="cvi-t" aria-hidden="true"><p class="cvi-n">${nom.join('<br>')}</p><p>${role}</p><svg viewBox="0 0 170 170" focusable="false">${cachet('cvi-k', 85, 85, 80, { haut: lieu, bas: 'GIRONDE', ondes: 0, centre: '<text class="cvi-w" x="85" y="104" text-anchor="middle" font-size="56">W</text>' })}</svg></div><div class="cvi-p"><img src="${img}" alt="${alt}" width="500" height="500" loading="lazy"></div></div></figure>`;
export const cssCarte = `
.cvi{position:relative;width:min(100%,600px);margin:0;aspect-ratio:1/.9;--p:1;justify-self:center}.qui-fig:has(.cvi){padding-left:0}
.cvi-dos{position:absolute;left:9%;right:-3%;bottom:7%;height:60%;background:var(--champ);rotate:calc(6.5deg - (1 - var(--p))*7deg)}
.cvi-c{position:absolute;left:0;right:3%;bottom:4%;height:62%;background-color:var(--pale);box-shadow:-16px 18px 0 var(--ombre-n,rgb(11 25 79/.24));rotate:calc(-2.4deg - (1 - var(--p))*5deg)}
.cvi-t{position:absolute;inset:11% auto 9% 7%;width:36%;display:grid;align-content:space-between;color:var(--encre)}.cvi-t p{margin:0;font-size:var(--petit);line-height:1.35;color:var(--encre-2)}.cvi-t .cvi-n{font-family:var(--titre);font-weight:800;font-size:clamp(27px,2.9vw,42px);line-height:.98;letter-spacing:-.03em;color:var(--encre)}
.cvi-t svg{display:block;width:clamp(84px,8vw,112px);height:auto;margin-left:-6px;rotate:-12deg;overflow:visible;--ca-f:none}.cvi-t .ca-f{fill:none}.cvi-t .ca-t{stroke:var(--champ)}.cvi-t .ca-l,.cvi-w{fill:var(--champ);font-family:var(--titre);font-weight:800}
.cvi-p{position:absolute;right:0;bottom:0;width:66%;height:152%;overflow:hidden}.cvi-p img{position:absolute;left:-14%;bottom:-13%;width:132%;max-width:none;height:auto;transform:translateY(calc((1 - var(--p))*8%))}
@supports (animation-timeline:view()){@media (max-height:1600px) and (prefers-reduced-motion:no-preference){.cvi{animation:avance linear both;animation-timeline:view(block);animation-range:cover 10% cover 48%}}}
@media (max-width:900px){.cvi{width:min(100%,430px)}.cvi-t{inset:10% auto 6% 7%}.cvi-t .cvi-n{font-size:clamp(25px,7.6vw,34px)}.cvi-t svg{width:clamp(48px,15.4vw,74px)}}
`;
