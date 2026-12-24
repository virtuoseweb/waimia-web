export const CHOIX = [[0, 1, 6], [2, 1, 6], [3, 4, 6], [5, 4, 0]];
const VERSANTS = { h: 'M4 4L253 12L216 216Z', v: 'M4 4L216 216L12 253Z' }, BORD = 'M4 4L253 12L216 216L12 253Z';
const LIGNES = 'M96 34L226 38M118 62L222 64M34 96L38 226M62 118L64 222';
const QUARTS = [['hg', '', ['c0', 'c2']], ['hd', 'translate(260 0) scale(-1 1)', ['c0', 'c1']], ['bg', 'translate(0 260) scale(1 -1)', ['c3', 'c2']], ['bd', 'translate(260 260) scale(-1 -1)', ['c3', 'c1']]];
export const pointe = ([k, t, [a, b]]) => `<svg class="co-p" viewBox="0 0 260 260" aria-hidden="true" focusable="false"><g transform="${t}"><path class="co-v ${a}" d="${VERSANTS.h}"/><path class="co-v ${b}" d="${VERSANTS.v}"/>${k === 'hd' ? '<path class="co-j" d="M4 4L74 6.500L6.500 74Z"/>' : ''}<path class="co-l" d="${LIGNES}"/></g></svg>`;
export const cocotte = () => QUARTS.map(([k, t, [a, b]]) => `<g transform="translate(${k[1] === 'd' ? 260 : 0} ${k[0] === 'b' ? 260 : 0})"><g class="cq cq-${k}"><g transform="${t}"><path class="${a}" d="${VERSANTS.h}"/><path class="${b}" d="${VERSANTS.v}"/>${k === 'hd' ? '<path class="p-j" d="M4 4L74 6.500L6.500 74Z"/>' : ''}<path class="co-l" d="${LIGNES}"/></g></g></g>`).join('');
export const roles = ({ T, lie }) => { const Q = T.gare;
const html = `<section class="rl sombre" aria-labelledby="commencer"><div class="rl-t"><h2 class="titre gros" id="commencer">${lie(Q.h2)}</h2><p class="corps" id="rl-i">${Q.intro}</p></div>
<fieldset class="co" aria-describedby="rl-i"><legend class="deux">Votre rôle</legend><svg class="co-fond" viewBox="0 0 520 520" aria-hidden="true" focusable="false"><path class="co-o" d="M4 4L516 4L516 516L4 516Z"/><path class="co-d" d="M12 12H508V508H12Z"/><path class="co-e" d="M260 12L260 260L12 260ZM260 508L260 260L508 260Z"/></svg>${QUARTS.map((q, i) => `<label class="co-q q-${q[0]}">${pointe(q)}<input type="radio" name="role" value="${i}"${i ? '' : ' checked'}><span>${lie(Q.roles[i])}</span></label>`).join('')}</fieldset>
<ul class="rl-l">${Q.lignes.map(([t, q, g, h], i) => `<li class="${CHOIX.map((c, k) => (c.includes(i) ? `r${k}` : '')).filter(Boolean).join(' ')}"><a href="${h}"><b>${t}</b><span>${q}</span><small>${g}</small></a></li>`).join('')}</ul></section>`;
const css = `
.rl{position:relative;z-index:4;display:grid;grid-template-columns:calc(560*var(--ux)) minmax(0,1fr);grid-template-rows:auto 1fr;column-gap:calc(92*var(--ux));row-gap:calc(38*var(--ux));padding:calc(92*var(--ux)) 0 calc(104*var(--ux)) var(--marge);background:var(--champ);color:var(--papier);overflow-x:clip}.rl .deux{position:absolute;clip-path:inset(50%)}
.rl-t{grid-column:2;display:grid;gap:calc(14*var(--ux));padding-right:var(--marge)}.rl-t .gros{font-size:clamp(38px,calc(60*var(--ux)),74px)}
/* la cocotte */
.rl .co{grid-column:1;grid-row:1/3;align-self:start;position:sticky;top:calc(56px + 46*var(--ux));width:100%;aspect-ratio:1;border:0;padding:0;margin:calc(-142*var(--ux)) 0 0;min-width:0;rotate:-7deg}
.co-fond{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.co-o{fill:var(--nuit);transform:translate(-20px,34px)}.co-d{fill:var(--nuit)}.co-e{fill:var(--ciel)}
.co-q{position:absolute;width:50%;height:50%;cursor:pointer;display:grid;place-items:center;transition:translate .5s cubic-bezier(.2,.9,.3,1.3)}.q-hg{left:0;top:0;--sx:-1;--sy:-1}.q-hd{right:0;top:0;--sx:1;--sy:-1}.q-bg{left:0;bottom:0;--sx:-1;--sy:1}.q-bd{right:0;bottom:0;--sx:1;--sy:1}
.co-p,.co-q::before{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.co-q::before{content:"";background:var(--papier);clip-path:polygon(1.5% 1.5%,97% 4.6%,83% 83%,4.6% 97%)}.q-hd::before{scale:-1 1}.q-bg::before{scale:1 -1}.q-bd::before{scale:-1 -1}.co-q:has(:checked)::before{background:var(--lum)}.co-v{transition:fill .25s}.co-j{fill:var(--m-apps)}
.co-q input{position:absolute;opacity:0;width:44px;height:44px}.co-q span{position:relative;max-width:6.2em;text-align:center;color:var(--encre);font:800 clamp(18px,calc(25*var(--ux)),31px)/1.08 var(--titre);letter-spacing:-.02em;text-wrap:balance;rotate:7deg;translate:calc(var(--sx)*8%) calc(var(--sy)*14%)}
.co-q:hover{translate:calc(var(--sx)*8px) calc(var(--sy)*8px)}.co-q:has(:checked){translate:calc(var(--sx)*20px) calc(var(--sy)*20px);z-index:1}.co-q:has(:checked) .co-v{fill:var(--lum)}.co-q:has(:checked) .co-v+.co-v{fill:var(--ambre)}.co-q:has(:checked) .co-l{stroke:var(--s-apps);opacity:.24}
.co-q:has(:focus-visible) span{outline:4px solid var(--champ);outline-offset:8px;border-radius:2px}
/* les sept bandes, tenues par le bord droit de l'écran ; celles du rôle sortent */
.rl .rl-l{grid-column:2;list-style:none;padding:0;display:grid;gap:7px;align-content:start;margin-right:-60px}.rl-l a{display:grid;grid-template-columns:calc(206*var(--ux)) minmax(0,1fr) max(94px,calc(94*var(--ux)));align-items:center;gap:0 calc(22*var(--ux));min-height:calc(62*var(--ux));box-sizing:border-box;padding:8px calc(var(--marge) + 60px) 8px calc(20*var(--ux));background:var(--c3);color:var(--papier);text-decoration:none;font-size:clamp(16px,calc(17*var(--ux)),20px);line-height:1.3;transition:translate .5s cubic-bezier(.2,.9,.3,1.2),background .25s,color .25s}
.rl-l span{text-wrap:pretty}.rl-l b{font:800 clamp(18px,calc(20*var(--ux)),24px)/1.16 var(--titre);letter-spacing:-.012em}.rl-l small{font-size:clamp(16px,calc(16*var(--ux)),19px);font-weight:600;white-space:nowrap}.rl-l a:hover b,.rl-l a:focus-visible b{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:4px}.rl-l a:hover{translate:-10px}
${[0, 1, 2, 3].map((k) => `.rl:has([value="${k}"]:checked) .r${k} a`).join(',')}{background:var(--lum);color:var(--encre);translate:calc(-46*var(--ux))}
@media (max-width:900px){
.rl{display:block;padding:38px 0 34px}.rl-t{padding:0 var(--marge);gap:8px}.rl-t .gros{font-size:clamp(31px,8.6vw,60px)}.rl-t .corps{font-size:17px;line-height:1.4}.rl .co{position:relative;top:auto;width:clamp(262px,67vw,420px);margin:22px auto 0;left:5px}.co-o{transform:translate(-14px,24px)}.co-q span{font-size:clamp(16px,4.200vw,26px);translate:calc(var(--sx)*3%) calc(var(--sy)*20%)}.co-q:has(:checked){translate:calc(var(--sx)*10px) calc(var(--sy)*10px)}
.rl .rl-l{margin:26px -40px 0 26px;gap:5px}.rl-l a{grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;padding:9px 56px 10px 14px;line-height:1.28}.rl-l span{grid-column:1/3;grid-row:2}.rl-l small{font-size:16px}
${[0, 1, 2, 3].map((k) => `.rl:has([value="${k}"]:checked) .r${k} a`).join(',')}{translate:-16px}
${[0, 1, 2, 3].map((k) => `.rl:has([value="${k}"]:checked) .rl-l li:not(.r${k})`).join(',')}{display:none}
}
@media (prefers-reduced-motion:no-preference){
/* on joue : elle s'ouvre dans un sens, puis dans l'autre. Quatre noms pour que chaque choix la relance */
${[0, 1, 2, 3].map((k) => `.co:has([value="${k}"]:checked) :is(.co-p,.co-q::before){animation:co-${k} .62s cubic-bezier(.4,0,.3,1)}@keyframes co-${k}{0%,100%{translate:none}28%{translate:calc(var(--sx)*7%) calc(var(--sy)*-3%)}52%{translate:calc(var(--sx)*-1%) calc(var(--sy)*-1%)}76%{translate:calc(var(--sx)*-3%) calc(var(--sy)*7%)}}`).join('')}
}
@media (prefers-reduced-motion:reduce){.co-q,.rl-l a{transition:none}}
`;
return { html, css, js: '' }; };
