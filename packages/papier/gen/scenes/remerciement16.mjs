// remerciement16.mjs : les pages de remerciement du site (demande reçue, inscription, document envoyé). L'ouverture est la commune ;
// les étapes, qui n'ont pas de titre, se lisent de gauche à droite sur toute la largeur, et la fin parle d'un appel : son bouton le réserve
import { DIT } from '../../kit-v15/moteur.mjs';
const AUDIT = /\[([^\]]+)\]\((\/contact\?offer=audit[^)]*)\)/;
export const prepare = (M) => {
  if (M.sections.some((s) => s.bloc === 'cloture')) return;
  const [, mot, ou] = M.sections.flatMap((s) => s.liste || []).map((x) => AUDIT.exec(x.d || '')).find(Boolean) || ['', DIT.bouton, 'AUDIT'];
  M.sections.push({ id: 'audit', bloc: 'cloture', titre: DIT.simon.replace(/\.$/, ''), texte: DIT.bref, boutons: [[mot, ou]] });
};
// le titre dit déjà « Appel direct avec Simon » : la mention sous le bouton le répéterait
export const finir = (S) => { S.audit = S.audit.replace(/<p class="clo-mot">[\s\S]*?<\/p>/, ''); };
export const cssSite = `@media (min-width:1001px){.t-rang:not(:has(>.tete)){grid-template-columns:minmax(0,1fr)}.t-rang:not(:has(>.tete)) .etapes{--ge:clamp(36px,4.4vw,72px);grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:0 var(--ge)}.t-rang:not(:has(>.tete)) .etapes>li{padding:76px 0 0}.t-rang:not(:has(>.tete)) .etapes>li::before{top:0}
.t-rang:not(:has(>.tete)) .etapes>li:not(:last-child)::after{left:66px;right:calc(14px - var(--ge));top:24px;bottom:auto;width:auto;height:4px;animation-name:rm-relie}@keyframes rm-relie{from{background-size:0% 100%}to{background-size:100% 100%}}}`;
