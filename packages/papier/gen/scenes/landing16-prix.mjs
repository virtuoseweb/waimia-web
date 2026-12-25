import { riche } from '../../kit-v15/textes.mjs';
import { n, liasses, soude } from './landing16-meuble.mjs'; import { elle, POSES } from './landing16-elle.mjs';
const svg = (c, l, h, d, k = '') => `<svg class="${c}" viewBox="0 0 ${l} ${h}" width="${l}" height="${h}" aria-hidden="true" focusable="false"${k}>${d}</svg>`;

const COL = [.20, .19], pile = (x, base, w, H, ep, i) => { const k = Math.max(3, Math.round(H / ep)), o = w * .07; return `<g class="pi pi-${i}"><path class="pi-o" d="M${n(x - o)} ${n(base - H + o)}h${w}V${base}h-${w}z"/>${liasses(n(x), base, w, k, n(H / k), 'aabacaabda', i * 3 + 2)}</g>`; };
const piles = (h) => { const m = Math.max(...h);
  return svg('lt-piles lt-pi-b', 1312, 436, h.map((v, i) => pile(1312 * (COL[0] + COL[1] * (i + .5)) - 95, 436, 190, v * 470 / m, 13.4, i)).join('')) + svg('lt-piles lt-pi-m', 350, 240, h.map((v, i) => pile(350 * [.148, .459, .811][i] - 44, 240, 88, v * 230 / m, 9, i)).join('')); };
const heuresDe = (T) => T.lignes.map((l) => +(/[\d\s]+/.exec(l[0])?.[0] || '0').replace(/\s/g, ''));
export const cout = (o, titre, T, suite) => { const h = heuresDe(T), dessine = h.every(Boolean) && h.length === 3;
  return { haut: `<div class="px-co" id="${o}"><div class="px-co-t"><h3 id="t-${o}">${soude(riche(titre))}</h3>${T.note ? `<p>${riche(T.note).replace(/€ (?=l[’'])/g, '€&nbsp;')}</p>` : ''}${suite ? `<p class="px-co-s">${riche(suite)}</p>` : ''}</div>${dessine ? piles(h) : ''}</div>`,
    facade: `<div class="lt-f px-fc"><table class="px-ct" role="table" aria-labelledby="t-${o}"><tbody role="rowgroup">${T.tetes.map((t, r) => `<tr role="row"${r === T.tetes.length - 1 ? ' class="px-ct-f"' : ''}><th scope="row" role="rowheader">${riche(t)}</th>${T.lignes.map((l) => `<td role="cell">${riche(l[r])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` }; };

const FICELLE = '<svg class="lt-fic" viewBox="0 0 96 48" width="96" height="48" aria-hidden="true" focusable="false"><path class="lt-co-o" d="M2 8H62C62 20 50 27 32 27S2 20 2 8Z" transform="translate(-5 6)"/><path class="lt-ficelle" d="M32 24C36 44 60 46 92 26"/><path class="lt-co-a" d="M0 4H64V9C62 19 50 24 32 24S2 19 0 9Z"/><path class="lt-co-b" d="M0 4H64V9H0Z"/></svg><svg class="px-fm" viewBox="0 0 40 30" width="40" height="30" aria-hidden="true" focusable="false"><path class="lt-ficelle" d="M2 4C4 26 26 30 38 15"/></svg>';
const pecheuse = () => `<svg class="px-fil" viewBox="0 0 14 100" width="14" height="100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="lt-ficelle" d="M14 0C13 40 0 62 0 100"/></svg>${svg('lt-pe', 200, 164, elle({ x: 128, y: 112, s: -1, ...POSES.peche }))}`;
const montant = (t) => (/(\d[\d\s]*)\s€/.exec(t || '') || [])[1]?.replace(/\s/g, '');
const unite = (t) => riche(t).replace(/\s(de l['’]heure|par (?:mois|an),?)/, ' <span class="px-u">$1</span>');
const coupe = (t) => { const m = /^([^,]+,?)(?:\s(.+))?$/.exec(t); return m ? `<b>${unite(m[1])}</b>${m[2] ? ` <small>${riche(m[2])}</small>` : ''}` : riche(t); };
const etape = (t) => { const m = /^([^,]+,)\s(.+)$/.exec(t); return m ? `${riche(m[1])} <span class="px-w">${riche(m[2])}</span>` : riche(t).replace(/\s((?:et|de|du|des|en|à|la|le|les)\s\S+)$/, ' <span class="px-w2">$1</span>'); };
export const etapes = (s, titre, bois, facade = '') => { const annonce = montant(titre);
  return `<div class="lt-px-m lt-bo sombre${facade ? ' px-haut' : ''}" data-visuel style="${bois}">${facade}<div class="px-c"><table class="lt-tab" role="table"><colgroup>${s.tetes.map((_, i) => `<col${i ? (i === s.tetes.length - 1 ? ' class="lt-cp"' : '') : ' class="lt-cn"'}>`).join('')}</colgroup><thead role="rowgroup"><tr role="row">${s.tetes.map((t) => `<th scope="col" role="columnheader">${riche(t)}</th>`).join('')}</tr></thead><tbody role="rowgroup">${s.lignes.map((l, i) => { const p = l.at(-1), forte = annonce && montant(p) === annonce; return `<tr role="row"${forte ? ' class="lt-forte"' : ''} style="--i:${i}"><th scope="row" role="rowheader"><span class="px-e"><span>${etape(l[0])}</span></span></th>${l.slice(1, -1).map((c) => `<td role="cell" class="lt-td-d">${riche(c)}</td>`).join('')}<td role="cell" class="lt-td-p">${FICELLE}<span class="lt-tw">${i ? '' : pecheuse()}<span class="lt-tag${/\d/.test(p) ? '' : ' lt-tag-g'}">${coupe(p)}</span></span></td></tr>`; }).join('')}</tbody></table></div><div class="lt-pieds" aria-hidden="true"></div></div>`; };
export const cartes = (s, bois) => `<div class="lt-px-m lt-bo sombre" data-visuel style="${bois}"><div class="lt-cartes" style="--n:${s.cartes.length}">${s.cartes.map((c, i) => `<article class="lt-carte${c.forte ? ' lt-forte' : ''}" style="--i:${i}"><h3><span>${riche(c.nom)}</span></h3><p class="lt-td-p">${FICELLE}<span class="lt-tag"><b>${riche(c.prix)}</b>${c.unite ? ` <small>${riche(c.unite)}</small>` : ''}</span></p>${c.d ? `<p class="lt-ca-d">${riche(c.d)}</p>` : ''}${c.inclus?.length ? `<ul>${c.inclus.map((x) => `<li>${riche(x)}</li>`).join('')}</ul>` : ''}${c.bouton ? `<p class="lt-ca-l"><a class="lien" href="${c.bouton[1]}">${riche(c.bouton[0])}</a></p>` : ''}</article>`).join('')}</div><div class="lt-pieds" aria-hidden="true"></div></div>`;

export const cssPrix = `
/* ── ce que coûte la tâche */
.lt-s.lt-px{overflow:visible;overflow-x:clip}.lt-px .lt-tete{margin-bottom:clamp(26px,4.4svh,46px)}
.lt-px:not(:has(.px-co)) .lt-tete{padding-right:calc(27% + 10px)}
.px-co{position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,1fr);margin-bottom:-6px}.px-co>*{grid-area:1/1}
.px-co-t{align-self:start;width:calc(39% - 34px);padding-bottom:clamp(76px,8vw,112px)}
.lt-s .px-co h3{font-size:clamp(26px,2.4vw,35px);line-height:1.08;letter-spacing:-.022em;text-wrap:balance}
.lt-s .px-co p{margin-top:14px;font-size:17px;line-height:1.48;text-wrap:pretty}.lt-s .px-co .px-co-s{font-weight:700;color:var(--t)}
.lt-piles{align-self:end;display:block;width:100%;height:auto;overflow:visible;pointer-events:none}.lt-pi-m{display:none}
.pi-o{fill:var(--trait)}.pi .lf-tr{stroke:var(--b76)}
/* ── le meuble : son plateau, son tiroir du haut ouvert, puis un tiroir par étape */
.lt-px-m{--fc:0px;--ch:0px;position:relative;margin-top:clamp(28px,5svh,54px);background:var(--trou);box-shadow:-14px 16px 0 var(--trait)}
.px-c{padding:0 10px 10px}
.lt-px-m::before{content:"";position:absolute;left:-14px;right:-14px;top:-20px;height:20px;background:var(--h3);box-shadow:inset 0 -5px 0 var(--h1)}
.px-haut{--fc:clamp(124px,15svh,136px);--ch:calc(var(--fc) + 10px);margin-top:0}
.px-co~.px-haut::before{z-index:0}
.px-fc{z-index:2;height:var(--fc);margin:0 -12px;box-sizing:border-box;display:grid;align-items:center;background:var(--bois-2);box-shadow:inset 0 4px 0 var(--bord),-8px 10px 0 var(--trou)}.px-fc::before{inset:10px 12px;border-color:var(--objet-2)}
.px-ct{position:relative;width:calc(100% - 24px);margin:0 12px;border-collapse:collapse;table-layout:fixed;color:var(--t)}
.px-ct th{width:20%;padding:3px 0 3px 26px;text-align:left;font-weight:500;font-size:17px;line-height:1.2;color:var(--t)}.px-ct td{width:19%;padding:3px 0;text-align:center;font-weight:600;font-size:19px;line-height:1.2}.px-ct tr::after{content:"";display:table-cell}
.px-ct-f td{font-weight:800;letter-spacing:-.025em;font-size:clamp(25px,2.3vw,34px);line-height:1.12;white-space:nowrap}.px-ct-f td:nth-child(3){font-size:clamp(28px,2.8vw,41px)}.px-ct-f td:nth-child(4){font-size:clamp(32px,3.5vw,51px);color:var(--lum)}.px-ct .px-ct-f th{font-weight:700;font-size:18px}
/* la pêcheuse se place d'après le trou de l'étiquette (17,5 px, à mi-hauteur) : sa ficelle tombe juste à toutes les tailles, et s'allonge de la hauteur du tiroir ouvert */
.lt-tw{position:relative;display:inline-block;vertical-align:middle}.lt-pe{position:absolute;z-index:4;overflow:visible;width:200px;height:164px;left:-56.500px;bottom:calc(50% + var(--ch) + 42px);pointer-events:none}
.px-fil{position:absolute;z-index:5;left:17.500px;bottom:50%;width:14px;height:calc(var(--ch) + 126px);overflow:visible;pointer-events:none}.px-fil path{vector-effect:non-scaling-stroke;stroke:var(--b76)}.px-fm{display:none}
.lt-tab{width:100%;border-collapse:separate;border-spacing:0 9px;table-layout:fixed}.px-haut .lt-tab{border-spacing:0 9px;padding-top:1px}
.lt-tab .lt-cn{width:25%}.lt-tab .lt-cp{width:29%}
.lt-tab thead{position:absolute;clip-path:inset(50%)}
.lt-tab tbody tr>*{background:var(--bois);padding:12px 20px;vertical-align:middle;font-size:18px;line-height:1.4;text-align:left;box-shadow:inset 0 3px 0 var(--h3);height:92px;box-sizing:border-box}
.px-e,.lt-carte h3 span{display:grid;align-items:center;min-height:48px;padding:6px 14px;border:4px solid var(--m-apps);background:var(--cone);color:var(--encre);font-weight:700;font-size:18px;line-height:1.2;text-wrap:balance;box-shadow:-5px 6px 0 var(--trou)}
.lt-tab .lt-td-d{padding-left:26px;color:var(--t);text-wrap:balance}
.lt-tab tbody tr>.lt-td-p{padding-inline:8px 14px}.lt-td-p{white-space:nowrap}
.lt-fic{display:inline-block;vertical-align:middle;margin-right:-22px;overflow:visible;position:relative;z-index:2;translate:0 -2px}
.lt-tag{display:inline-block;vertical-align:middle;position:relative;padding:12px 20px 13px 44px;background:var(--b90);color:var(--encre);line-height:1.15;transform-origin:18px 50%;clip-path:polygon(20px 0,100% 0,100% 100%,20px 100%,0 calc(50% + 12px),0 calc(50% - 12px));white-space:normal}
.lt-tag::before{content:"";position:absolute;left:12px;top:50%;width:11px;height:11px;margin-top:-5.500px;border-radius:50%;background:var(--bois)}
.px-u{white-space:nowrap}.lt-s .lt-tag b{font-size:22px;letter-spacing:-.015em;color:var(--encre);white-space:nowrap}.lt-tag small{display:block;max-width:10.8em;font-size:16px;line-height:1.2}
.lt-forte .lt-tag{background:var(--papier);padding-block:15px 16px}.lt-s .lt-forte .lt-tag b{font-size:clamp(30px,2.7vw,39px);letter-spacing:-.025em}
.lt-tab tbody tr.lt-forte>*{background:var(--bois-2);height:112px}
.lt-tag-g{background:var(--lum)}tr:has(.lt-tag-g) .lt-fic .lt-ficelle{display:none}
.lt-pieds{position:absolute;left:34px;right:34px;top:100%;height:20px;border:solid var(--trou);border-width:0 46px}
.lt-px .lt-note{margin-top:48px}
.lt-ord{position:relative;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);margin-top:30px;background:var(--papier);box-shadow:-10px 12px 0 var(--trait)}
.lt-ord>div{padding:28px 34px 30px}.lt-ord-b{border-left:3px dashed var(--trait);display:grid;gap:16px;justify-items:start;align-content:center}
.lt-s .lt-ord-a p{font-size:21px;line-height:1.46;color:var(--t)}.lt-s .lt-ord-a p b{display:block;font-size:clamp(23px,2.1vw,30px);line-height:1.16;letter-spacing:-.018em;margin-bottom:8px}.lt-s .lt-ord-b p{font-size:18px;color:var(--t)}
.lt-pc .lt-px-m{padding:10px}.lt-cartes{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:9px}
.lt-cartes .lt-tag small{max-width:none}.lt-carte{display:flex;flex-direction:column;gap:14px;background:var(--bois);padding:22px 20px 26px;box-shadow:inset 0 3px 0 var(--h3)}.lt-carte.lt-forte{background:var(--bois-2)}
.lt-s .lt-carte p,.lt-carte li{color:var(--t);font-size:17px;line-height:1.45}.lt-carte ul{padding-left:1.1em}.lt-carte li+li{margin-top:6px}.lt-ca-l{margin-top:auto!important}.lt-s .lt-carte .lt-ca-l a{color:var(--lum)}
@media (max-width:1240px) and (min-width:901px){.lt-s .lt-tag b{font-size:19px}.lt-s .lt-forte .lt-tag b{font-size:28px}.lt-tab .lt-tag{padding-right:16px}.lt-tab .lt-cn{width:27%}.lt-tab .lt-cp{width:36%}.px-ct th{padding-left:18px}}
@media (max-width:900px){
.lt-px:not(:has(.px-co)) .lt-tete{padding-right:0}
.px-co{margin:0}.px-co>*{grid-area:auto}.px-co-t{width:auto;padding-bottom:22px}.lt-pi-b{display:none}.lt-pi-m{display:block;margin-bottom:-6px}
.px-haut{background:none;box-shadow:none;--ch:0px;--fc:0px}.px-haut::before{display:none}
.lt-px-m{margin-inline:-6px;margin-top:122px}.lt-px-m.px-haut{margin-top:0}.lt-px-m::before{left:-8px;right:-8px}
.px-fc{height:auto;margin:0 -8px;padding:14px 8px 16px;box-shadow:inset 0 4px 0 var(--bord),0 10px 0 var(--trou)}.px-fc::before{inset:9px 8px}
.px-ct{width:100%;margin:0}.px-ct,.px-ct tbody{display:block}.px-ct tr{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1fr) minmax(0,1.15fr);align-items:baseline}.px-ct tr::after{display:none}.px-ct th,.px-ct .px-ct-f th{grid-column:1/-1;width:auto;padding:0;text-align:center;font-size:16px}.px-ct td{width:auto;padding:1px 0 0;font-size:18px}.px-ct tr+tr{margin-top:9px}
.px-ct .px-ct-f td{font-size:20px}.px-ct .px-ct-f td:nth-child(3){font-size:clamp(18px,10vw - 16px,23px)}.px-ct .px-ct-f td:nth-child(4){font-size:clamp(20px,13.3vw - 25px,27px)}
/* le meuble des étapes, avec son plateau, où elle s'assoit */
.px-c{position:relative;padding:0 6px 6px;background:var(--trou)}.px-haut .px-c{margin-top:140px;box-shadow:-10px 12px 0 var(--trait)}.px-haut .px-c::before{content:"";position:absolute;left:-8px;right:-8px;top:-20px;height:20px;background:var(--h3);box-shadow:inset 0 -5px 0 var(--h1)}
.lt-pe{width:160px;height:131px;left:-41.700px;bottom:calc(50% + 33px)}.px-fil{height:101px;width:11px}
.lt-tab,.lt-tab tbody{display:block}.lt-tab colgroup{display:none}.lt-tab tbody{padding-top:7px}
.lt-tab tbody tr{display:grid;grid-template-columns:minmax(min-content,1fr) auto;gap:12px 20px;align-items:center;margin-bottom:7px;padding:15px 12px 15px 14px;background:var(--bois);box-shadow:inset 0 3px 0 var(--h3)}
.lt-tab tbody tr.lt-forte{background:var(--bois-2)}
.lt-tab tbody tr>*,.lt-tab tbody tr.lt-forte>*{height:auto;width:auto;padding:0;background:none;box-shadow:none}
.lt-tab tbody .lt-td-p{order:2}.lt-tab tbody tr .lt-td-d{order:3;grid-column:1/-1;padding-left:0;font-size:17px}
.px-e{min-height:42px;width:fit-content;padding:5px 9px;font-size:16px}tr:not(:has(.lt-tag-g)) .px-e{width:auto}.px-w{display:block}
.lt-tab .lt-fic{display:none}.lt-tab .px-fm{display:block;position:absolute;z-index:2;left:-22px;top:calc(50% - 15px);overflow:visible}.lt-tab .lt-td-p{position:relative}tr:has(.lt-tag-g) .px-fm{display:none}
.lt-tab .lt-tag{padding:10px 11px 11px 32px}.lt-s .lt-tab .lt-tag b{font-size:19px;white-space:normal}.lt-s .lt-tab .lt-forte .lt-tag b{font-size:clamp(19px,6vw,25px);white-space:nowrap}.lt-tag small{max-width:9.5em}
.lt-ord{grid-template-columns:minmax(0,1fr)}.lt-ord>div{padding:22px 20px 24px}.lt-ord-b{border-left:0;border-top:3px dashed var(--trait)}.lt-s .lt-ord-a p{font-size:18px}.lt-ord-b .btn{width:100%}
.lt-cartes{grid-template-columns:minmax(0,1fr)}
}
@media (min-width:384px){.px-w2{white-space:nowrap}}
/* sur une tablette, une plaque de laiton garde sa taille : le prix se noue juste à côté, puis la phrase vient entre les deux dès qu'elle y tient */
@media (min-width:520px) and (max-width:900px){.lt-tab tbody tr,.lt-tab tbody tr:not(:has(.lt-tag-g)){grid-template-columns:190px auto;justify-content:space-between}.lt-tab tbody tr:not(:has(.lt-tag-g)){justify-content:start}.lt-tab tr:has(.lt-tag-g) .px-e{width:auto}}
@media (min-width:768px) and (max-width:900px){.lt-tab tbody tr,.lt-tab tbody tr:not(:has(.lt-tag-g)){grid-template-columns:190px minmax(150px,1fr) auto;gap:0 20px}.lt-tab tbody tr .lt-td-d,.lt-tab tbody tr.lt-forte .lt-td-d{order:1;grid-column:auto}.lt-tab .lt-fic{display:inline-block}.lt-tab .px-fm{display:none}}
/* très petit téléphone, ou page très agrandie : le prix passe sous son étape, rien ne sort de l'écran */
@media (max-width:357px){.lt-tab tbody tr:not(:has(.lt-tag-g)){grid-template-columns:minmax(0,1fr);gap:10px}.lt-tab tbody tr:not(:has(.lt-tag-g)) .px-fm{display:none}.lt-tag small{max-width:none}.px-ct .px-ct-f td{font-size:18px}}
@media (min-width:901px) and (max-width:1010px){.lt-tab .lt-tag{padding:11px 12px 12px 38px}.lt-tag small{max-width:9.2em}.lt-tab tbody tr>.lt-td-p{padding-inline:2px 4px}}
/* une étiquette pend dans son tiroir, jamais sur le montant du meuble : la colonne des prix s'élargit là où l'écran se resserre */
@media (min-width:1241px) and (max-width:1400px){.lt-tab .lt-cp{width:31%}.lt-tab tbody tr>.lt-td-d{padding-right:8px}}
@media (min-width:901px) and (max-width:940px){.lt-s .lt-tag b{font-size:18px}}
/* la ficelle de « Gratuit » tombe à droite du dernier montant, jamais dessus : sur un écran moyen, la colonne des prix garde une largeur fixe et se cale à droite */
@media (min-width:1011px) and (max-width:1240px){.lt-tab .lt-cp{width:326px}}
@media (min-width:901px) and (max-width:1060px){.lt-tab tr:has(.lt-tag-g) .lt-tw{margin-left:10px}}
`;
