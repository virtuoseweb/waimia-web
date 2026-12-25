import { svg } from './technologies16-cabine.mjs'; import { quelqu, poing, doigt, tape } from './technologies16-gens.mjs';
const n = (x) => +x.toFixed(1), R = Math.PI / 180;
const f = (c, d, x = '') => `<path fill="var(--${c})"${x} d="${d}"/>`, t = (c, w, d, x = '') => `<path class="to-t" stroke="var(--${c})" stroke-width="${w}"${x} d="${d}"/>`;
const r = (x, y, w, h, a = 0) => (a ? `M${n(x + a)} ${y}h${n(w - 2 * a)}a${a} ${a} 0 0 1 ${a} ${a}v${n(h - 2 * a)}a${a} ${a} 0 0 1 ${-a} ${a}h${n(2 * a - w)}a${a} ${a} 0 0 1 ${-a} ${-a}v${n(2 * a - h)}a${a} ${a} 0 0 1 ${a} ${-a}Z` : `M${x} ${y}h${w}v${h}h${-w}Z`);
const c = (x, y, q) => `M${n(x - q)} ${y}a${q} ${q} 0 1 0 ${2 * q} 0a${q} ${q} 0 1 0 ${-2 * q} 0Z`;
const om = (d, dx = -11, dy = 11) => `<path fill="var(--fs)" transform="translate(${dx} ${dy})" d="${d}"/>`;
const chif = (x, y, k, co = 'nuit', e = 22) => `<text x="${x}" y="${y}" class="to-c" font-size="${e}" fill="var(--${co})">${k}</text>`;
const G = (tr, h, c0 = '') => `<g${c0 ? ` class="${c0}"` : ''} transform="${tr}">${h}</g>`;
const lettre = (x, y, w = 40, co = 'papier', li = 'nuit') => { const h = w * .68; return f(co, r(n(x - w / 2), n(y - h / 2), w, n(h), 3)) + t(li, 3.4, `M${n(x - w / 2 + 4)} ${n(y - h / 2 + 5)}L${x} ${n(y + 3)}L${n(x + w / 2 - 4)} ${n(y - h / 2 + 5)}`); };
const grilleT = (x, y, w, h, co = 'papier', li = 'nuit') => f(co, r(x, y, w, h, 3)) + t(li, 3, `M${x + 2} ${n(y + h * .34)}H${x + w - 2}M${x + 2} ${n(y + h * .67)}H${x + w - 2}M${n(x + w * .38)} ${y + 2}V${y + h - 2}`);
const tour = (x, y, q, co = 'nuit', w = 4.5) => t(co, w, `M${n(x + q * .86)} ${n(y - q * .5)}A${q} ${q} 0 1 0 ${n(x + q)} ${n(y + q * .22)}`) + f(co, `M${n(x + q * 1.36)} ${n(y - q * .95)}L${n(x + q * .98)} ${n(y - q * .02)}L${n(x + q * .3)} ${n(y - q * .78)}Z`);
const RAIE = { metier: 1 };
const main = (k, x, y, a, { e = 1.5, s = 1, geste = 'doigt', L = 330, id = k + x } = {}) => { const m = geste === 'doigt' ? 44 : geste === 'tape' ? 40 : 14, d = `M${-m - 5} -14C${-m - 90} -20 ${-m - 200} -25 ${-m - L} -30V30C${-m - 200} 26 ${-m - 90} 21 ${-m - 5} 14Z`; let z = ''; if (RAIE[k]) for (let q = -m - 22; q > -m - L; q -= 19) z += `M${q} -40q5 40 0 80h9q5 -40 0 -80Z`;
  return `<g class="tg tg-${k} to-m" transform="translate(${x} ${y}) rotate(${a}) scale(${e} ${n(e * s)})">${z ? `<clipPath id="to-${id}"><path d="${d}"/></clipPath>` : ''}<path class="tg-h" d="${d}"/>${z ? `<g clip-path="url(#to-${id})"><path class="tg-n" d="${z}"/></g>` : `<path class="tg-hb" d="M${-m - 5} -14h-14q-4 14 0 29l14 -1Z"/>`}${geste === 'doigt' ? doigt([-m, 4], 0) : geste === 'tape' ? tape() : poing([-m, 0], 0)}</g>`; };
const planche = '<path fill="var(--nuit)" d="M-600 240H1120V262H-600Z"/><path fill="var(--b45)" d="M-600 240H1120V245H-600Z"/>';

const make = () => { const X = [106, 246, 386], pts = (a, b) => { let d = ''; for (let x = a; x <= b; x += 13) d += c(x, 90, 4.6); return d; }, fe = r(34, 24, 452, 146, 14);
  return om(fe) + f('papier', fe) + f('b90', `M34 146H486V156a14 14 0 0 1 -14 14H48a14 14 0 0 1 -14 -14Z`) + f('b52', c(62, 158, 0.1)) + f('b64', pts(157, 197)) + f('b64', pts(297, 336)) + `<g class="to-pli">${lettre(178, 90, 30, 'lum')}</g>`
    + ['m-agents', 'b45', 'm-conseil'].map((q, i) => f(q, c(X[i], 90, 44)) + `<circle cx="${X[i]}" cy="90" r="36" fill="none" stroke="var(--papier)" stroke-width="3" opacity=".55"/>`).join('')
    + lettre(106, 90, 42) + t('papier', 7, 'M226 76H266M233 90H259M240 104H252') + grilleT(366, 74, 40, 32, 'papier', 'm-conseil')
    + X.map((x) => f('nuit', c(x + 34, 58, 15)) + chif(x + 34, 65, 1, 'papier', 20)).join('') + f('nuit', c(72, 122, 15)) + t('papier', 3, 'M72 113V122L79 126')
    + f('fs', r(158, 146, 200, 88, 10), ' transform="translate(-9 8)"') + f('nuit', r(162, 142, 204, 96, 12)) + f('papier', 'M166 168H362V228a6 6 0 0 1 -6 6H172a6 6 0 0 1 -6 -6Z') + f('lum', 'M246 128L258 144H234Z', ' opacity="0"') + f('nuit', 'M246 130L260 146H232Z') + f('b76', r(178, 151, 74, 8, 4)) + f('b90', r(180, 178, 108, 20, 6)) + f('b64', 'M270 184h12l-6 8Z') + f('b64', r(188, 185, 50, 6, 3)) + f('b76', r(180, 210, 72, 8, 4)) + f('champ', r(300, 200, 50, 26, 13)) + `<g class="to-bas">${f('papier', c(337, 213, 9.5))}</g>`
    + main('metier', 341, 214, 192, { e: 1.62, s: -1 }); };

const n8n = () => { const N = [...Array(10)].map((_, i) => [i < 5 ? 128 + i * 74 : 424 - (i - 5) * 74, i < 5 ? 82 : 168]), bo = r(20, 16, 480, 220, 12); let pt = ''; for (let y = 44; y < 216; y += 22) for (let x = 104; x < 480; x += 22) pt += `M${x} ${y}h2.500v2.500h-2.500Z`;
  return om(bo) + f('nuit', bo) + f('c1', r(90, 32, 396, 188, 8)) + f('b45', pt) + t('b76', 5, `M128 82H424C470 82 470 168 424 168H128`)
    + N.map(([x, y], i) => `<g class="to-n" style="--i:${i}">${f(i === 9 ? 'tq-ve' : 'papier', i ? r(x - 24, y - 24, 48, 48, 9) : `M${x - 2} ${y - 24}h17a9 9 0 0 1 9 9v30a9 9 0 0 1 -9 9h-17a24 24 0 0 1 0 -48Z`)}${chif(x, y + 8.500, i + 1)}</g>`).join('')
    + t('b45', 5, 'M36 36H74M36 50H74') + f('tq-ve', c(42, 70, 6)) + f('tq-ve', c(60, 70, 6)) + f('b45', c(55, 112, 28)) + f('lum', c(55, 112, 23)) + tour(54, 113, 11)
    + main('info', 62, 124, -64, { e: 1.55 }); };

const code = () => { const L = [[0, 74, 'm-agents', 36, 'b76'], [1, 46, 'tq-ve', 84, 'b76'], [2, 92, 'b76', 28, 'lum'], [2, 58, 'b76', 60, 'tq-ve'], [1, 30, 'm-agents', 50, 'b76'], [0, 22, 'm-agents', 0, '']], ec = r(108, 10, 304, 182, 12);
  return om(ec) + f('nuit', ec) + f('sol', r(118, 20, 284, 162, 6)) + f('c1', 'M118 26a6 6 0 0 1 6 -6H396a6 6 0 0 1 6 6V40H118Z') + f('b52', r(126, 26, 62, 14, 4)) + f('b76', c(384, 30, 4)) + f('b52', c(370, 30, 4))
    + L.map(([q, a, co, b, d], i) => { const y = 60 + i * 20, x = 156 + q * 22; return `<g class="to-l" style="--i:${i}">${f('b45', r(128, y - 3, 12, 6, 3))}${f(co, r(x, y - 5, a, 10, 5))}${b ? f(d, r(x + a + 10, y - 5, b, 10, 5)) : ''}</g>`; }).join('') + `<text x="341" y="172" class="to-c" font-size="58" fill="var(--b52)">{</text><text x="377" y="172" class="to-c" font-size="58" fill="var(--b52)">}</text>` + f('lum', r(188, 153, 9, 16, 1), ' class="to-cu"')
    + om('M84 196H436L474 240H46Z', -9, 4) + f('b52', 'M84 192H436L476 236H44Z') + f('nuit', 'M44 236H476V242H44Z') + f('champ', 'M104 199H416L432 218H88Z') + t('b52', 3, 'M96 208H424M138 199L126 218M172 199L164 218M206 199L201 218M240 199L238 218M274 199L275 218M308 199L313 218M342 199L350 218M376 199L387 218') + f('b45', 'M222 222H298L302 233H218Z')
    + main('info', 208, 203, -58, { e: 1.5, s: 1, geste: 'tape', id: 'cg' }) + main('info', 312, 203, 238, { e: 1.5, s: -1, geste: 'tape', id: 'cd' }); };

const claude = () => { const fe = r(26, 14, 250, 218, 14), bl = r(330, 22, 46, 206, 10), T = [[24, 'e'], [94, 'c'], [164, 't']];
  return om(fe) + f('papier', fe) + f('champ', 'M104 30H252a10 10 0 0 1 10 10V76H104a10 10 0 0 1 -10 -10V40a10 10 0 0 1 10 -10Z') + f('b90', r(110, 41, 126, 8, 4)) + f('b90', r(110, 57, 84, 8, 4)) + f('b90', 'M40 92H200a10 10 0 0 1 10 10V152a10 10 0 0 1 -10 10H50a10 10 0 0 1 -10 -10Z') + [104, 120, 136].map((y, i) => f('b64', r(56, y, [134, 112, 76][i], 8, 4))).join('')
    + f('champ', r(40, 176, 102, 42, 8)) + t('papier', 7, 'M78 197L88 207L106 187') + `<path fill="none" stroke="var(--b64)" stroke-width="3" d="${r(154, 177.500, 68, 39, 8)}"/>` + t('b64', 5, 'M181 190L195 204M195 190L181 204')
    + t('nuit', 8, 'M276 126H330') + om(bl) + f('nuit', bl) + T.map(([y, k], i) => `<g class="to-pr" style="--i:${i}">${t(['tq-ve2', 'b52', 'champ'][i], 7, `M392 ${y + 26}H430`)}${f('papier', `M366 ${y + 13}h16a10 10 0 0 1 10 10v6a10 10 0 0 1 -10 10h-16Z`)}${t('nuit', 3, `M374 ${y + 19}V${y + 33}`)}${om(r(424, y, 74, 54, 8), -8, 8)}${f('papier', r(424, y, 74, 54, 8))}${k === 'e' ? lettre(461, y + 28, 42, 'tq-ve2') : k === 'c' ? f('b52', `M424 ${y + 8}a8 8 0 0 1 8 -8h58a8 8 0 0 1 8 8v8H424Z`) + f('b76', [0, 1, 2, 3].map((q) => r(434 + q * 14, y + 23, 9, 8, 1)).join('') + [0, 1, 2].map((q) => r(434 + q * 14, y + 37, 9, 8, 1)).join('')) : grilleT(438, y + 11, 46, 33, 'b90', 'champ')}</g>`).join('')
    + main('equipe', 110, 206, 214, { e: 1.5, s: -1 }); };

const openai = () => { const ec = r(238, 16, 212, 158, 12), re = r(404, 74, 94, 128, 3), b = (x, y, w, co, h = 26) => f(co, r(x, y, w, h, 9));
  return `${om(ec)}${f('nuit', ec)}${f('papier', r(248, 26, 192, 138, 5))}${f('nuit', 'M322 174H366V228H398V240H290V228H322Z')}${f('b76', c(268, 50, 10))}${b(286, 38, 92, 'b90')}${f('tq-ve2', c(268, 84, 10))}${b(286, 72, 66, 'tq-ve')}<g class="to-bu">${b(294, 110, 98, 'champ', 40)}${f('papier', r(306, 120, 70, 7, 3.500))}${f('papier', r(306, 133, 46, 7, 3.500))}</g>
<g transform="rotate(5 450 138)">${om(re, -8, 8)}${f('lum', re)}${f('nuit', r(434, 64, 34, 16, 4))}${[104, 134, 164].map((y) => t('champ', 5, `M416 ${y}l6 7l11 -14`) + f('nuit', r(442, y - 5, 44, 7, 3.500))).join('')}</g>
${quelqu('equipe', { x: 104, y: 322, e: .5, s: 'oa' })}`; };

const mistral = () => { const co = r(232, 40, 268, 188, 4); let ra = '', et = ''; for (let x = 246; x < 392; x += 17) ra += `M${x} 54h8V214h-8Z`; for (let i = 0; i < 12; i++) { const a = i * 30 * R, x = 317 + 52 * Math.sin(a), y = 132 - 52 * Math.cos(a); let d = ''; for (let q = 0; q < 10; q++) { const u = q % 2 ? 4 : 10, w = q * 36 * R; d += `${q ? 'L' : 'M'}${n(x + u * Math.sin(w))} ${n(y - u * Math.cos(w))}`; } et += `${d}Z`; }
  return om(co) + f('champ', co) + f('c3', ra) + f('champ', c(317, 132, 70)) + f('lum', et) + f('nuit', r(232, 40, 268, 12)) + f('nuit', r(232, 218, 268, 12)) + f('nuit', r(400, 40, 8, 188)) + f('sol', r(408, 52, 78, 166)) + f('nuit', r(486, 34, 24, 200, 2)) + t('b52', 3, 'M498 48V220M492 120h12M492 140h12')
    + [0, 1, 2, 3].map((i) => `<g class="to-co" style="--i:${i}">${f(['b52', 'b64', 'b76', 'lum'][i], `M418 ${190 - i * 30}L447 ${176 - i * 30}L476 ${190 - i * 30}L447 ${204 - i * 30}Z`)}${f(['champ', 'b52', 'b64', 'm-apps'][i], `M418 ${190 - i * 30}L447 ${204 - i * 30}V${214 - i * 30}L418 ${200 - i * 30}Z`)}</g>`).join('')
    + [0, 1, 2].map((i) => om(r(26 + i * 10, 168 - i * 17, 92, 72 - (2 - i) * 0, 3), -5, 0) + f(i === 2 ? 'papier' : 'b90', r(26 + i * 10, 168 - i * 17, 92, 72, 3))).join('') + [150, 164, 178, 192].map((y, i) => f('b76', r(58, y, [66, 54, 62, 38][i], 6, 3))).join('')
    + t('nuit', 8, 'M138 196H156V120M208 112H236') + f('nuit', r(138, 98, 88, 28, 6)) + f('b45', r(144, 104, 24, 16, 3) + r(196, 104, 24, 16, 3)) + f('papier', c(208, 112, 5)) + `<g class="to-lev"><g transform="rotate(-56 156 112)">${f('lum', r(152, 106, 62, 12, 3))}${f('nuit', r(204, 101, 40, 22, 11))}</g>${f('papier', c(156, 112, 5))}${main('equipe', 196, 58, 32, { e: 1.42, geste: 'poing', id: 'mi' })}</g>`; };

const pg = () => { const fen = (x, y, w, h, a, co, dedans) => G(`rotate(${a} ${x + w / 2} ${y + h / 2})`, om(r(x, y, w, h, 7), -7, 8) + f('papier', r(x, y, w, h, 7)) + f(co, `M${x} ${y + 7}a7 7 0 0 1 7 -7h${w - 14}a7 7 0 0 1 7 7v9h${-w}Z`) + dedans), ta = r(360, 22, 144, 206, 6), M = ['b52', 'm-conseil', 'tq-li2'];
  return t('b52', 7, 'M128 50C170 40 216 34 250 60') + t('m-conseil', 7, 'M150 128C190 118 214 96 240 72') + t('tq-li2', 7, 'M120 204C186 200 176 60 262 58')
    + fen(20, 16, 108, 70, -7, 'b52', f('b76', 'M34 76V56h12V76ZM54 76V46h12V76ZM74 76V60h12V76ZM94 76V40h12V76Z')) + fen(44, 98, 108, 64, 5, 'm-conseil', f('tq-ve2', r(56, 124, 80, 7, 3) + r(56, 137, 58, 7, 3) + r(56, 150, 70, 5, 2.500))) + fen(14, 172, 108, 62, -4, 'tq-li2', f('m-agents', c(44, 210, 15)) + f('s-agents', 'M44 210V195A15 15 0 0 1 57 217Z') + f('b76', r(70, 202, 40, 7, 3) + r(70, 216, 28, 7, 3)))
    + `<path fill="var(--fs)" transform="translate(-12 6)" d="M196 66V214A62 18 0 0 0 320 214V66Z"/>` + f('champ', 'M196 62V214A62 18 0 0 0 320 214V62Z') + f('c1', 'M196 62V214A62 18 0 0 0 226 229V77Z') + t('b76', 4, 'M196 112A62 18 0 0 0 320 112M196 162A62 18 0 0 0 320 162') + '<ellipse fill="var(--b76)" cx="258" cy="62" rx="62" ry="18"/><ellipse fill="var(--b90)" cx="258" cy="62" rx="44" ry="11"/>'
    + t('nuit', 8, 'M320 138H350') + f('nuit', 'M344 124L362 138L344 152Z') + om(ta) + f('papier', ta) + f('nuit', 'M360 28a6 6 0 0 1 6 -6H498a6 6 0 0 1 6 6V46H360Z') + f('b76', r(372, 31, 26, 7, 3) + r(414, 31, 26, 7, 3) + r(456, 31, 34, 7, 3)) + `<path class="to-lu" fill="var(--lum)" d="M360 118H504V144H360Z"/>`
    + [0, 1, 2, 3, 4, 5, 6].map((i) => { const y = 58 + i * 24.500; return M.map((co, q) => f(co, r(372 + q * 42, n(y), [26, 24, 34][q] - (i * (q + 2)) % 3 * 5, 9, 4.500))).join(''); }).join('') + t('b90', 2, [70, 94.500, 119, 143.500, 168, 192.500].map((y) => `M360 ${y + 4.500}H504`).join('')) + `<g class="to-lu">${main('equipe', 452, 136, 206, { e: 1.45, s: -1 })}</g>`; };

const brique = (x, y, w, h, co, bo, k = 3) => { let d = ''; for (let i = 0; i < k; i++) d += r(n(x + 9 + i * ((w - 34) / (k - 1))), y - 8, 16, 9, 2.5); return f(bo, d) + f(co, r(x, y, w, h, 4)) + f(bo, r(x, y + h - 7, w, 7, 0)); };
const react = () => { const ta = r(54, 10, 334, 222, 18);
  return om(ta) + f('nuit', ta) + f('papier', r(68, 24, 306, 194, 6)) + f('champ', 'M68 30a6 6 0 0 1 6 -6H368a6 6 0 0 1 6 6V52H68Z') + f('b76', r(82, 34, 84, 8, 4)) + f('b76', c(352, 38, 7)) + f('b90', 'M68 52H124V218H74a6 6 0 0 1 -6 -6Z') + [72, 100, 128].map((y, i) => f(i ? 'b76' : 'champ', r(80, y, 32, 14, 4))).join('')
    + brique(136, 78, 106, 50, 'tq-ve', 'tq-ve2') + f('m-conseil', r(148, 90, 62, 8, 4) + r(148, 106, 40, 8, 4)) + brique(136, 152, 106, 54, 'm-agents', 'tq-li2') + f('s-agents', 'M150 194V178h12v16ZM170 194V168h12v26ZM190 194V174h12v20ZM210 194V162h12v32Z') + brique(254, 152, 106, 54, 'b52', 'champ') + t('papier', 7, 'M290 178L302 190L324 166')
    + `<path fill="none" stroke="var(--b52)" stroke-width="3" stroke-dasharray="8 7" d="${r(254, 70, 106, 58, 4)}"/>`
    + `<g class="to-br to-br7"><g transform="rotate(9 400 78)">${om(r(338, 52, 106, 50, 4), -9, 12)}${brique(338, 52, 106, 50, 'papier', 'b76')}${f('champ', c(362, 74, 11))}${f('b52', r(382, 64, 46, 8, 4) + r(382, 79, 30, 8, 4))}</g>${main('equipe', 436, 96, 190, { e: 1.45, s: -1, geste: 'poing', id: 're' })}</g>`; };

const cases = (x, y, p, q, a, co, vide, plein, k2 = '') => { let d = '', h = ''; for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { const k = r(n(x + i * p), n(y + j * q), n(p - 5), n(q - 5), 2); if (j === 1 && i === 2) h = k; else d += k; } return f(vide, d) + `<path class="to-ca ${k2}" fill="var(--${plein})" d="${h}"/>` + (a ? `<path fill="none" stroke="var(--${co})" stroke-width="3.500" d="${h}"/>` : ''); };
const astro = () => { const fe = r(22, 14, 262, 218, 10), pl = r(360, 44, 142, 158, 8);
  return om(fe) + f('papier', fe) + f('nuit', 'M22 24a10 10 0 0 1 10 -10H274a10 10 0 0 1 10 10V42H22Z') + f('m-sites', c(40, 28, 5)) + f('b76', c(56, 28, 5)) + f('b45', r(76, 20, 190, 16, 8)) + f('m-sites', r(22, 42, 262, 78)) + f('fs', 'M22 120V104L74 70L112 98L150 60L214 120Z') + f('lum', c(238, 68, 15)) + f('nuit', r(38, 134, 104, 13, 6) + r(38, 154, 74, 13, 6)) + f('b76', r(38, 180, 96, 7, 3.500) + r(38, 194, 80, 7, 3.500)) + cases(162, 134, 28.500, 28, 1, 'nuit', 'b90', 'lum', 'to-ca2')
    + t('nuit', 9, 'M284 176C324 176 306 116 334 116H360') + f('nuit', r(312, 128, 26, 34, 6), ' transform="rotate(-62 325 145)"') + f('b52', r(316, 141, 18, 8, 2), ' transform="rotate(-62 325 145)"')
    + om(pl) + f('champ', pl) + f('nuit', 'M360 52a8 8 0 0 1 8 -8H494a8 8 0 0 1 8 8V68H360Z') + f('b76', r(374, 52, 56, 8, 4)) + cases(374, 82, 30, 36, 1, 'papier', 'b45', 'lum') + f('nuit', 'M372 202H392V240H372ZM470 202H490V240H470Z') + main('equipe', 446, 138, 214, { e: 1.45, s: -1 }); };

const wp = () => { const fe = r(86, 10, 262, 224, 8), ba = r(22, 30, 48, 172, 10);
  return om(ba) + f('nuit', ba) + chif(46, 63, 'T', 'papier', 28) + f('b76', r(32, 80, 28, 22, 3)) + f('nuit', 'M35 98L43 87L49 94L53 90L58 98Z') + t('b76', 4.5, 'M31 122H37L42 140H56L60 127H39') + f('b76', c(44, 149, 3.5) + c(55, 149, 3.5)) + t('lum', 6, 'M46 170V190M36 180H56')
    + om(fe) + f('papier', fe) + f('m-sites', 'M86 18a8 8 0 0 1 8 -8H340a8 8 0 0 1 8 8V34H86Z') + f('nuit', r(98, 18, 48, 8, 4)) + t('nuit', 4, 'M306 16H311L316 28H329L333 19H313') + f('nuit', r(102, 48, 164, 15, 7)) + f('b76', r(102, 74, 122, 7, 3.5)) + `<path fill="none" stroke="var(--b52)" stroke-width="3" stroke-dasharray="8 7" d="${r(102, 92, 146, 80, 5)}"/>`
    + f('b90', r(262, 92, 72, 80, 5)) + f('m-sites', r(272, 102, 52, 34, 3)) + f('nuit', r(272, 146, 36, 8, 4)) + f('b76', r(272, 159, 24, 6, 3)) + f('b76', r(102, 186, 230, 7, 3.5) + r(102, 202, 176, 7, 3.5)) + f('champ', r(290, 211, 0.1, 0.1))
    + `<g class="to-br to-br9"><g transform="rotate(-7 360 150)">${om(r(292, 108, 146, 84, 5), -11, 13)}${f('papier', r(286, 102, 158, 96, 6))}${f('b76', r(292, 108, 146, 84, 4))}${f('lum', c(408, 132, 13))}${f('champ', 'M292 192V168L334 134L372 168L394 150L438 184V188a4 4 0 0 1 -4 4Z')}${f('b52', c(292, 108, 6) + c(438, 108, 6) + c(292, 192, 6) + c(438, 192, 6))}</g>${main('equipe', 424, 178, 208, { e: 1.5, s: -1, geste: 'poing', id: 'wp' })}</g>`; };

const TOUS = [make, n8n, code, claude, openai, mistral, pg, react, astro, wp];
export const outil = (i) => svg('0 0 520 260', `${planche}<g>${TOUS[i]()}</g>`, 'to', ' preserveAspectRatio="xMidYMax meet"');
export const cssOutils = `
.to{display:block;width:100%;height:100%;overflow:visible}.to-t{fill:none;stroke-linecap:round;stroke-linejoin:round}.to-c{font-family:var(--titre);font-weight:800;text-anchor:middle}
.to .tg-equipe{--pe:var(--papier);--ha:var(--b52);--hb:var(--papier)}
/* ── chaque outil fait son geste une fois, quand sa rangée passe au milieu de l'écran. Sans mouvement, il est montré en train de le faire */
@media (prefers-reduced-motion:no-preference) and (max-height:1600px){@supports (animation-timeline:view()){
:where(.to-pli,.to-bas,.to-l,.to-pr,.to-bu,.to-lev,.to-lu,.to-br,.to-ca,.to-co){animation:linear both;animation-timeline:--tqr;animation-timing-function:cubic-bezier(.4,0,.2,1)}
.to-pli{animation-name:to-pli;animation-range:cover 50vh cover 72vh}@keyframes to-pli{from{translate:-46px 0;opacity:0}20%{opacity:1}to{translate:0 0}}
.to-bas{animation-name:to-bas;animation-range:cover 58vh cover 66vh}@keyframes to-bas{from{translate:-24px 0}}
.to-n>*{animation:to-n steps(1,end) both;animation-timeline:--tqr;animation-range:cover 30vh cover calc(47vh + var(--i)*2.4vh)}.to-n>text{animation-name:to-nc}@keyframes to-n{from{fill:var(--b45)}}@keyframes to-nc{from{fill:var(--papier)}}
@media (min-width:901px){.to-n>*{animation-range:cover 30vh cover calc(37vh + var(--i)*1.7vh)}}
.to-l{transform-box:fill-box;transform-origin:0 50%;animation-name:to-l;animation-range:cover calc(42vh + var(--i)*4vh) cover calc(46vh + var(--i)*4vh)}@keyframes to-l{from{scale:0 1}}
.to-pr{animation-name:to-pr;animation-range:cover calc(48vh + var(--i)*7vh) cover calc(55vh + var(--i)*7vh)}@keyframes to-pr{from{translate:42px 0}}
.to-bu{transform-origin:392px 150px;animation-name:to-bu;animation-range:cover 46vh cover 56vh}@keyframes to-bu{from{scale:0}}
.to-lev{transform-origin:156px 112px;animation-name:to-lev;animation-range:cover 46vh cover 64vh}@keyframes to-lev{from{rotate:54deg}}
.to-lu{animation-name:to-lu;animation-range:cover 44vh cover 66vh}@keyframes to-lu{from{translate:0 -73.500px}}
.to-br{animation-range:cover 44vh cover 66vh}.to-br7{transform-origin:400px 78px;animation-name:to-b7}@keyframes to-b7{from{translate:30px -18px}to{translate:-84px 18px;rotate:-9deg}}.to-br9{transform-origin:365px 150px;animation-name:to-b9}@keyframes to-b9{from{translate:26px 16px}to{translate:-190px -18px;rotate:7deg;scale:.92}}
.to-ca{animation-name:to-ca;animation-range:cover 52vh cover 56vh}.to-ca2{animation-range:cover 56vh cover 62vh}@keyframes to-ca{from{fill:var(--b76)}}
.to-co{animation-name:to-co;animation-range:cover calc(44vh + var(--i)*4vh) cover calc(50vh + var(--i)*4vh)}@keyframes to-co{from{translate:0 -26px;opacity:0}}
}}
`;