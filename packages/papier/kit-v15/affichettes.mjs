import { theatre, cssTheatre, tirage } from './theatre.mjs'; import { titreAffiche } from './scenes/abribus.mjs';
import { garde } from './compteurs.mjs';
const L = 400;
let n = 0; garde(() => n, (v) => { n = v; });
export function affichette({ slug, nom = 'bleu', court = '', ratio = .75, heure = 'jour', pfx }) {
  const H = Math.round(L / ratio), t = court && ratio <= .9 ? titreAffiche(court, 344, H * .33, 68) : null, id = pfx || `cf${++n}`;
  const mot = t ? `<svg class="af-titre" viewBox="0 0 ${L} ${H}" aria-hidden="true" focusable="false">${t.li.map((x, i) => `<text x="24" y="${(24 + t.c * (.76 + i * .98)).toFixed(1)}" font-size="${t.c.toFixed(1)}">${x}</text>`).join('')}</svg>` : '';
  return `<span class="affichette af-${heure}" aria-hidden="true">${slug ? theatre({ slug, pfx: id, ratio, nom, heure, zoom: 1.1, cadre: 'foyer' }) : `<span class="theatre" style="${tirage(nom, heure)};--ratio:${ratio};--fd:var(--a-field)"><span class="af-sol"></span></span>`}${mot}</span>`;
}
export const carteAffiche = ({ href, slug, nom, court, titre, raison = '', minutes, genre = '', ratio = .75, heure, classe = '', niveau = 3 }) => `<a class="carte-affiche${court && ratio <= .9 ? ' ca-titree' : ''}${classe ? ' ' + classe : ''}" href="${href}">${affichette({ slug, nom, court, ratio, heure })}<span class="ca-corps"><${niveau > 0 ? 'h' + niveau : 'strong'} class="ca-titre">${titre}</${niveau > 0 ? 'h' + niveau : 'strong'}>${raison ? `<span class="ca-raison">${raison}</span>` : ''}${minutes || genre ? `<span class="ca-pied">${genre ? `<span>${genre}</span>` : ''}${minutes ? `<span class="ca-min">${minutes}&nbsp;min</span>` : ''}</span>` : ''}</span></a>`;
export const cssAffichettes = `${cssTheatre}
.affichette{position:relative;display:block;overflow:hidden;overflow:clip;background:var(--clair,var(--papier))}
.affichette .theatre{display:block}.affichette .ap{animation:none!important;transform:translateX(var(--a)) scale(1);transition:transform .7s cubic-bezier(.2,.7,.2,1)}
:is(a:hover,a:focus-visible)>.affichette .ap{transform:translateX(var(--z)) scale(var(--k))}
.af-titre{position:absolute;inset:0;width:100%;height:100%}.af-titre text{fill:var(--nuit);font-family:var(--titre);font-weight:var(--gr);letter-spacing:-.022em}.af-nuit .af-titre text{fill:var(--papier)}
.af-sol{position:absolute;inset:62% 0 0;background:var(--a-ground)}
.carte-affiche{display:grid;grid-template-rows:auto 1fr;color:inherit;text-decoration:none;min-width:0}
.ca-corps{display:grid;align-content:start;gap:8px;padding-top:16px}.ca-titre{display:block;font:700 clamp(18px,1.4vw,20px)/1.24 var(--titre);letter-spacing:-.012em;text-wrap:balance}
.ca-titree .ca-titre{font-size:17px;line-height:1.34;font-weight:600;letter-spacing:0;text-wrap:pretty}.ca-raison{display:block;font-size:16px;line-height:1.5}.ca-pied{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:15px;font-weight:600}
.carte-affiche:hover .ca-titre{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}
@media (prefers-reduced-motion:reduce){.affichette .ap{transition:none}}
`;
