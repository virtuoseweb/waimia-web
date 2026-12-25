function course() {
  const R = document.querySelector('.page'), D = document.documentElement;
  if (!R || !window.ScrollTimeline || !('rangeStart' in Animation.prototype) || matchMedia('(prefers-reduced-motion:reduce)').matches || innerHeight > 1600) return;
  const tout = (s) => [...R.querySelectorAll(s)], vue = (e) => e.getClientRects().length > 0, role = (r) => tout('[data-r="' + r + '"]').find(vue);
  const lui = R.querySelector('.me-ac[data-q=l]'), elle = R.querySelector('.me-ac[data-q=e]'), RANG = 'OgmdE';
  if (!lui || !elle) return;
  const tl = new ScrollTimeline({ source: D });
  let jeu = [], M = null, seule = null, avant = scrollY, repos = 0, image = 0;
  const bas = () => Math.round(document.getElementById('transfert').getBoundingClientRect().bottom + scrollY);
  const pied = (e) => { const m = e.getScreenCTM(); return [m.e, m.f + scrollY]; };

  const lis = (t) => { const b = t.getBoundingClientRect(), x = (c) => { const p = t.querySelector('.me-p.' + c); return p ? p.getBoundingClientRect().left : null; }, n = t.dataset;
    return { L: b.height / 4, Y: b.top + scrollY, de: x('me-haut'), a: x('me-bas'), v: +n.c[0], w: +n.c[1], est: RANG.indexOf(n.tr[1]) > RANG.indexOf(n.tr[0]) }; };
  const chemin = (l) => { const P = [];
    for (const { L, Y, de, a, v, w, est } of l) {
      const ri = 1.25 * L, ro = 5.25 * L, q = [], y = (c) => Y + (est ? c - .5 : 4.5 - c) * L;
      const arc = (cx, cy, r, i, j) => { for (let k = 0; k <= 10; k++) { const g = (i + (j - i) * k / 10) * Math.PI; q.push([cx + r * Math.cos(g), cy + r * Math.sin(g)]); } };
      if (de === null) q.push([est ? -2.4 * L : innerWidth + 4.6 * L, y(v)]); else if (est) arc(de + ro, Y - ri, ri + (v - .5) * L, 1, .5); else arc(de - ri, Y - ri, ri + (4.5 - v) * L, 0, .5);
      if (a === null) q.push([est ? innerWidth + 4.6 * L : -2.4 * L, y(w)]); else if (est) arc(a - ri, Y + ro, ri + (4.5 - w) * L, -.5, 0); else arc(a + ro, Y + ro, ri + (w - .5) * L, -.5, -1);
      let d = 0; const c = q.map((p, i) => (d += i ? Math.hypot(p[0] - q[i - 1][0], p[1] - q[i - 1][1]) : 0));
      q.forEach((p, i) => P.push([p[0], p[1], Y - ri + (ri + ro) * c[i] / d]));
    }
    const F = []; let s = 0;
    P.forEach((p, i) => { const o = P[i - 1]; if (!o) return F.push([...p, 0]); const d = Math.hypot(p[0] - o[0], p[1] - o[1]), n = Math.max(1, Math.ceil(d / 28)); for (let k = 1; k <= n; k++) F.push([0, 1, 2].map((j) => o[j] + (p[j] - o[j]) * k / n).concat(s + d * k / n)); s += d; });
    return F; };
  const entre = (T, x, j) => { let a = 0, b = T.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (T[m][j] <= x) a = m; else b = m; } return [a, b, Math.min(1, Math.max(0, (x - T[a][j]) / ((T[b][j] - T[a][j]) || 1)))]; };
  const point = (F, s) => { const [a, b, k] = entre(F, s, 3); return F[a].map((x, j) => x + (F[b][j] - x) * k); };
  const proche = (F, [x, y]) => F.reduce((m, p) => { const d = Math.hypot(p[0] - x, p[1] - y); return d < m[0] ? [d, p[3]] : m; }, [1e9, 0])[1];

  const pose = (F, l, o) => { const { ang, L, haie } = o, a = ang * Math.PI / 180, vol = (ang < -150 ? .85 : 1.5) * L, av = [-Math.cos(a), -Math.sin(a)], T = [], O = [], K = [];
    for (const [q, s, vis] of l) { const p = point(F, s), u = point(F, Math.max(0, s - 9)), w = point(F, s + 9), n = Math.hypot(w[0] - u[0], w[1] - u[1]) || 1, dx = (w[0] - u[0]) / n, dy = (w[1] - u[1]) / n;
      let f = dx * av[0] + dy * av[1]; f = (f < 0 ? -1 : 1) * Math.max(.36, Math.abs(f));
      const h = haie === undefined ? 0 : Math.max(0, 1 - ((s - haie) / (1.9 * L)) ** 2), offset = Math.min(1, Math.max(0, q / o.N));
      T.push({ offset, opacity: vis ? 1 : 0, transform: `translate(${p[0].toFixed(1)}px,${(p[1] - (o.libre ? 0 : q)).toFixed(1)}px)` });
      O.push({ offset, transform: `translate(${(h * Math.sin(a) * vol).toFixed(1)}px,${(-h * Math.cos(a) * vol).toFixed(1)}px) rotate(${ang}deg) scale(${f.toFixed(3)},1)` });
      K.push({ offset, transform: `rotate(${(Math.atan2(dy, dx) * 180 / Math.PI - 90).toFixed(1)}deg) scale(${(1 + .2 * h).toFixed(3)})` }); }
    return [T, O, K]; };

  const prepare = () => {
    jeu.forEach((a) => a.cancel()); jeu = []; if (seule) lache(); M = null; R.classList.remove('me-joue'); tout('.me-vu').forEach((e) => e.classList.remove('me-vu'));
    const t = tout('.me-tr').filter(vue), dans = (id) => t.filter((x) => x.closest('section').id === id).map(lis), tel = innerWidth <= 900, H = innerHeight, yc = H * (tel ? .54 : .56), N = bas(), ang = tel ? -160 : -105;
    const part = role('part'), ligne = role('juge'), halte = role('fin'), haie = role('haie'), repere = role('elle'); if (!part || !halte || !ligne || !repere) return;
    const A = chemin([...dans('heros'), ...dans('relais'), ...dans('audit'), ...dans('pilote')]), B = chemin(dans('transfert')), L = lis(t[0]).L;
    const visible = (F, s) => { if (!tel) return 1; const p = point(F, s); return p[0] > -.45 * L && p[0] < innerWidth + 1.2 * L ? 1 : 0; };
    const s0 = proche(A, pied(part)), v0 = point(A, s0)[2], dep = Math.max(0, v0 - .74 * H), sj = proche(A, pied(ligne)) - 1.6 * L, vj = point(A, sj)[2], P = H * .2, sh = haie ? proche(A, pied(haie)) : undefined;
    const vers = (v, ap) => v + (yc - v0 + dep) * Math.max(0, 1 - (v - v0) / 700) + (v > vj || ap ? P * Math.max(0, 1 - (v - vj) / 900) : 0);
    const la = []; for (const p of A) { if (p[3] <= s0) continue; if (!la.length) la.push([0, s0, 1], [dep, s0, 1]); if (p[3] > sj && la.at(-1)[1] < sj) la.push([vers(vj) - yc, sj, 1], [vers(vj, 1) - yc, sj, 1]); la.push([vers(p[2]) - yc, p[3], visible(A, p[3])]); }
    const sl = proche(B, pied(halte)), se = sl + 166 / 80 * L, vl = point(B, sl)[2], ve = point(B, se)[2], E = 1.5 * L, qp = vl - yc + E, PP = Math.max(170, ve - vl), lb = [];
    for (const p of B) if (p[3] < sl) lb.push([p[2] - yc + E * Math.max(0, 1 - (sl - p[3]) / (3.4 * L)) ** 2, p[3], visible(B, p[3])]); lb.push([qp, sl, 1], [qp + PP, sl, 1]);
    const dec = qp + PP + yc - ve, le = [[ve - yc - 1.4 * H, se, 1], [qp + PP, se, 1]]; for (const p of B) if (p[3] > se) le.push([p[2] + dec * Math.max(0, 1 - (p[2] - ve) / 700) - yc, p[3], visible(B, p[3])]);
    const o = { ang, L, N }, opt = { timeline: tl, rangeStart: '0px', rangeEnd: N + 'px', fill: 'both' }, joue = (e, k) => jeu.push(e.animate(k, opt));
    const cache = (l, d, f) => { const [a, z] = [l[0], l.at(-1)]; return [...(d ? [[0, a[1], 0]] : []), [a[0], a[1], 0], ...l, [z[0], z[1], 0], ...(f ? [[N, z[1], 0]] : [])]; };
    const ka = pose(A, cache(la, 1), { ...o, haie: sh }), kb = pose(B, cache(lb, 0, 1), o); [lui, lui.firstChild, lui.lastChild].forEach((e, i) => joue(e, [...ka[i], ...kb[i]]));
    const ke = pose(B, cache(le, 1, 1), o); [elle, elle.firstChild, elle.lastChild].forEach((e, i) => joue(e, ke[i]));
    const feux = tout('.me-fl').filter(vue), base = pied(repere), b01 = (x) => Math.min(1, Math.max(0, x));
    const feu = (s) => { const p = point(B, s), x = p[0] - base[0], y = p[1] - base[1], k = tel ? (y < -2 * L ? 0 : b01(p[0] / (2.4 * L)) * b01((innerWidth + L - p[0]) / (2 * L))) : b01(1.2 + x / (5 * L)); return { translate: `${(tel ? x : Math.max(x, -.15 * L)).toFixed(1)}px ${(tel ? 0 : y).toFixed(1)}px`, scale: k.toFixed(3) }; };
    for (const f of feux) joue(f, [[0, se], ...le, [N, le.at(-1)[1]]].map(([q, s]) => ({ offset: b01(q / N), ...feu(s) })));
    M = { L, la, lb, le, B, sj, dep, qj: vers(vj) - yc, P, sh, qp, PP, qf: qp + PP + 6, V: (tel ? 6.5 : 4.7) * L, o, feux, feu, duo: part.closest('.me-g'), juge: ligne.closest('.me-g'), halte: halte.closest('.me-g') };
    lui.parentNode.style.height = N + 'px'; R.classList.add('me-joue'); suis();
  };
  const ou = (l, q) => { const [a, b, k] = entre(l, q, 0); return l[a][1] + (l[b][1] - l[a][1]) * k; };
  const met = (e, i) => { if (e.dataset.i !== '' + i) e.dataset.i = i; }, foule = (s) => Math.floor(s / (.52 * M.L)) % 8;

  const lache = () => { seule.l.forEach((a) => a.cancel()); elle.classList.remove('ac-l'); seule = null; };
  const partir = () => { const s0 = ou(M.le, scrollY), B = M.B, fin = B.at(-1)[3], V = M.V, l = []; if (fin - s0 < 60) return; elle.classList.add('ac-l'); const c = elle.offsetParent.getBoundingClientRect(), tps = (d) => (d + 90 * (1 - Math.exp(-d / 90))) / V * 1000;
    for (let s = s0; s < fin; s += 26) l.push([tps(s - s0), s, 1]); l.push([tps(fin - s0), fin, 0]); const duree = l.at(-1)[0], [T, O, K] = pose(B, l, { ...M.o, N: duree, libre: 1 }), haut = c.top + scrollY;
    T.forEach((k, i) => { const p = point(B, l[i][1]); k.transform = `translate(${(p[0] - c.left).toFixed(1)}px,${(p[1] - haut).toFixed(1)}px)`; });
    const opt = { duration: duree, fill: 'forwards' }, F = l.map(([q, s]) => ({ offset: q / duree, ...M.feu(s) }));
    seule = { t: l, l: [elle.animate(T, opt), elle.firstChild.animate(O, opt), elle.lastChild.animate(K, opt), ...M.feux.map((f) => f.animate(F, opt))] };
    const bat = () => { if (!seule) return; const a = seule.l[0]; met(elle, foule(ou(seule.t, a.currentTime || 0))); if (a.playState === 'running') requestAnimationFrame(bat); }; bat(); };

  const suis = () => { image = 0; if (!M) return; const q = scrollY, recul = q < avant - 1; if (q !== avant) { lui.classList.toggle('ac-r', recul); elle.classList.toggle('ac-r', recul && !seule); } avant = q;
    M.duo.classList.toggle('me-vu', q > M.dep + 5); lui.classList.toggle('ac-n', q <= M.dep + 5); M.juge.classList.toggle('me-vu', q > M.qj + M.P * .12); M.halte.classList.toggle('me-vu', q > M.qp + M.PP);
    const b = q > M.la.at(-1)[0], s = ou(b ? M.lb : M.la, q), stop = (!b && q >= M.qj && q <= M.qj + M.P) || (b && q >= M.qp);
    met(lui, stop ? (b ? 9 : 8) : !b && M.sh !== undefined && Math.abs(s - M.sh) < 1.3 * M.L ? 7 : foule(s));
    if (q >= M.qf && !seule) partir(); else if (seule && q < M.qf - 30) lache();
    if (!seule) met(elle, q <= M.qp + M.PP ? 9 : foule(ou(M.le, q)));
    clearTimeout(repos); repos = setTimeout(() => { if (!M) return; if (lui.dataset.i !== '9') met(lui, 8); if (!seule && elle.dataset.i !== '9') met(elle, 8); lui.classList.remove('ac-r'); elle.classList.remove('ac-r'); }, 170); };
  addEventListener('scroll', () => { image = image || requestAnimationFrame(suis); }, { passive: true });
  let attend = 0, h = 0, W = innerWidth, H0 = innerHeight; const tot = () => { clearTimeout(attend); attend = setTimeout(() => { h = bas(); W = innerWidth; H0 = innerHeight; prepare(); }, 140); };
  document.fonts.ready.then(() => { h = bas(); prepare(); new ResizeObserver(() => { if (bas() !== h) tot(); }).observe(R); });
  addEventListener('resize', () => { if (innerWidth !== W || Math.abs(innerHeight - H0) > 160) tot(); });
}
export const js = [`(${course.toString().replace(/^\s*\/\/.*\n/gm, '').replace(/\n\s+/g, '\n').replace(/, | => | = |; /g, (m) => m.trim())})();`];
