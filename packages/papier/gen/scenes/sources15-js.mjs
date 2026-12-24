function fils() {
  const R = document.querySelector('.page'); if (!R || !window.IntersectionObserver) return;
  const calme = matchMedia('(prefers-reduced-motion:reduce)').matches || innerHeight > 1600;
  const un = (s, d = R) => d.querySelector(s), tout = (s, d = R) => [...d.querySelectorAll(s)], n = (x) => Math.round(x * 10) / 10, vu = (e) => e.getClientRects().length > 0;
  const voit = (e, f, o) => e && new IntersectionObserver((l) => l.forEach((x) => f(x.isIntersecting, x)), o).observe(e);

  const corde = (G, suit) => {
    const [x1, y1, x2, y2, f0] = G.dataset.fil.split(' ').map(Number), T = ['.tf-f1', '.tf-f2', '.tf-prise', '.tf-f3'].map((s) => un(s, G)), prise = T[2];
    const e = +T[1].getAttribute('stroke-width'), LG = Math.hypot(x2 - x1, y2 - y1), N = Math.round(LG / (e * .86)), M = Math.min(78, LG / 2), Q = 36, a = [0, 0, 0, 0], v = [0, 0, 0, 0];
    let s = f0, vs = 0, but = f0, tenu = null, onde = null, arrive = null, jeu = 0, avant = 0, dx = 0, dy = 0, libre = 0;
    const h = (t) => {
      if (tenu) return tenu[1] * (t < tenu[0] ? t / tenu[0] : (1 - t) / (1 - tenu[0]));
      let y = 4 * s * t * (1 - t); for (let k = 0; k < 4; k++) y += a[k] * Math.sin((k + 1) * Math.PI * t);
      return onde === null ? y : y + e * 1.9 * Math.exp(-(((t - onde) / .04) ** 2)); };
    const dessine = () => {
      const q = [], X = x1 + dx, Y = y1 + dy; for (let i = 0; i <= Q; i++) q.push([X + (x2 - X) * i / Q, Y + (y2 - Y) * i / Q + h(i / Q)]);
      const d = 'M' + q.map((p) => n(p[0]) + ' ' + n(p[1])).join('L'); let b = '';
      for (let i = 0; i < N; i++) { const w = (i + .3) / N * Q, j = w | 0, A = q[j], B = q[j + 1], x = A[0] + (B[0] - A[0]) * (w - j), y = A[1] + (B[1] - A[1]) * (w - j), l = Math.hypot(B[0] - A[0], B[1] - A[1]), c = (B[0] - A[0]) / l, z = (B[1] - A[1]) / l, m = e * .36, o = e * .4;
        b += 'M' + n(x - c * m - z * o) + ' ' + n(y - z * m + c * o) + 'L' + n(x + c * m + z * o) + ' ' + n(y + z * m - c * o); }
      T.forEach((p, i) => p.setAttribute('d', i < 3 ? d : b)); if (suit) suit(h, tenu); };
    const pas = (t) => {
      const D = Math.min(.034, (t - avant) / 1000) || .016; avant = t;
      for (let i = 0; i < 5; i++) { const q = D / 5; vs += (380 * (but - s) - 17 * vs) * q; s += vs * q; for (let k = 0; k < 4; k++) { const w = 46 * (k + 1); v[k] -= (w * w * a[k] + 7.5 * (k + 1) * v[k]) * q; a[k] += v[k] * q; } }
      if (onde !== null && (onde += D / .62) > 1.06) { onde = null; const f = arrive; arrive = null; if (f) f(); }
      dessine();
      if (tenu || onde !== null || Math.abs(but - s) + Math.abs(vs) * .03 + a.reduce((r, x, k) => r + Math.abs(x) + Math.abs(v[k]) * .02, 0) > .12) jeu = requestAnimationFrame(pas); else { a.fill(0); v.fill(0); s = but; vs = 0; jeu = 0; dessine(); } };
    const va = () => { if (calme) { a.fill(0); s = but; dessine(); } else if (!jeu) { avant = performance.now(); jeu = requestAnimationFrame(pas); } };
    const ou = (ev) => { const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(prise.getScreenCTM().inverse()), t = Math.min(.95, Math.max(.05, (p.x - x1) / (x2 - x1))), y = p.y - y1 - (y2 - y1) * t; return [t, M * Math.tanh(y / M)]; };
    const C = { G, tend: (f, vite) => { but = f; if (vite) { s = f; vs = 0; dessine(); } else va(); }, pince: (t, f) => { for (let k = 0; k < 4; k++) v[k] += f * M / 78 * Math.sin((k + 1) * Math.PI * t) / (k + 1); va(); }, envoie: (f) => { if (calme) return f && f(); if (onde === null) { onde = -.06; arrive = f; va(); } }, ancre: (x, y) => { dx = x; dy = y; va(); }, tire: null };
    prise.addEventListener('pointerdown', (ev) => { if (calme) return; tenu = ou(ev); prise.setPointerCapture(ev.pointerId); va(); });
    prise.addEventListener('pointermove', (ev) => { if (tenu) { tenu = ou(ev); if (C.tire) C.tire(Math.abs(tenu[1]) / M); } });
    prise.addEventListener('pointerenter', (ev) => { const t = performance.now(); if (ev.pointerType !== 'mouse' || ev.buttons || calme || t < libre) return; libre = t + 1300; C.pince(ou(ev)[0], ev.movementY < 0 ? -520 : 520); });
    const lache = () => { if (!tenu) return; const [t, y] = tenu, bref = Math.abs(y) < M * .2; tenu = null; s = but; vs = 0; for (let k = 0; k < 4; k++) { const K = k + 1; a[k] = 2 * y * Math.sin(K * Math.PI * t) / (K * K * Math.PI * Math.PI * t * (1 - t)); v[k] = 0; } va(); if (bref) C.pince(t, y < 0 ? -900 : 900); if (C.lache) C.lache(bref); };
    for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) prise.addEventListener(k, lache);
    return C; };

  // ── le premier écran : elle tire, ça tient. L'étiquette et le rapport suivent la corde
  const tire = un('.tf-tirer');
  tout('.tf-h .tf-corde').forEach((G) => { if (!vu(G)) return;
    const S = G.ownerSVGElement, boite = S.parentNode, E = S.classList.contains('tf-sb') ? 1 : .536, pose = (i) => { if (i === 2) delete S.dataset.pose; else S.dataset.pose = i; C.ancre([40, 22, 0][i] * E, [16, -4, 0][i] * E); };
    const C = corde(G, (h) => boite.style.setProperty('--k', n(h(.44))));
    const coup = (f = 900) => { if (calme) return; pose(1); setTimeout(() => { pose(2); C.pince(.4, f); }, 190); };
    C.tire = (y) => pose(y > .59 ? 0 : y > .2 ? 1 : 2); C.lache = (bref) => (bref ? coup() : pose(2));
    if (scrollY < 80) { setTimeout(() => coup(700), 650); setTimeout(() => coup(1300), 1250); }
    let libre = 0; for (const k of ['pointerenter', 'focus']) tire.addEventListener(k, () => { const t = performance.now(); if (t < libre) return; libre = t + 2600; coup(900); }); });

  // ── les six étiquettes : elles se balancent quand on les frôle. Au doigt, celle du milieu de l'écran tire toute seule
  const doigt = matchMedia('(hover:none)').matches || innerWidth < 641;
  tout('.tf-eti').forEach((E, i) => { const T = un('.tf-tag', E); let b = null, u = 0;
    const balance = (k, d = 0) => { if (!calme && !(b && b.playState === 'running')) b = T.animate([0, 1, -.72, .48, -.28, .12, 0].map((r) => ({ rotate: r * k + 'deg', easing: 'ease-in-out' })), { duration: 1800, delay: d }); };
    E.addEventListener('pointerenter', (ev) => { if (ev.pointerType === 'mouse') balance(1.9); });
    voit(E, (o) => { if (o && !u) { u = 1; balance(i % 2 ? -3 : 3, (i % 4) * 90); } }, { threshold: .3 });
    if (doigt && !calme) voit(E, (o) => E.classList.toggle('tf-on', o), { rootMargin: '-46% 0px -40% 0px' }); });

  // ── l'estimation : elle tire comme tout à l'heure, le fil vient d'un coup, elle est assise
  const L = un('.tf-lache');
  if (L && !calme && L.getBoundingClientRect().top > innerHeight * .8) { const G = tout('.tf-l0 .tf-corde', L).find((g) => un('.tf-prise', g).ownerSVGElement.getClientRects().length); L.dataset.pose = 0; let u = 0; const C = G && corde(G);
    voit(un('.tf-sc', L), (o) => { if (!o || u) return; u = 1; setTimeout(() => C && C.pince(.3, 900), 260); setTimeout(() => C && C.pince(.3, 1500), 700); setTimeout(() => { L.dataset.pose = 1; }, 1080); setTimeout(() => { delete L.dataset.pose; un('.tf-nu2', L).classList.add('tf-pend2'); }, 1290); }, { threshold: .72 }); }

  // ── les pots de yaourt : une corde molle ne porte pas la voix. On la tend, le message court, la page change, sa date aussi
  const X = un('.tf-x'), ad = un('.tf-x2 a');
  tout('.tf-ligne', X).forEach((G) => { if (!vu(G)) return; const S = G.ownerSVGElement, C = corde(G), f0 = +G.dataset.fil.split(' ')[4]; let fini = 1;
    const corrige = () => { S.classList.remove('tf-corr'); if (calme) return; void S.getBoundingClientRect(); S.classList.add('tf-corr'); S.dataset.main = 0; setTimeout(() => { S.dataset.main = 1; }, 420); setTimeout(() => { delete S.dataset.main; fini = 1; }, 900); };
    const parle = () => { if (!fini || calme) return; fini = 0; C.tend(f0); C.pince(.2, 420); setTimeout(() => C.envoie(corrige), 420); };
    if (!calme && X.getBoundingClientRect().top > innerHeight) { C.tend(+S.dataset.mou, 1); let u = 0; voit(S.parentNode.offsetHeight > innerHeight * .8 ? un('.tf-x2') : S, (o) => { if (o && !u) { u = 1; setTimeout(parle, 700); } }, { threshold: .9, rootMargin: '0px 0px -12% 0px' }); }
    C.lache = parle; for (const k of ['pointerenter', 'focus', 'pointerdown']) ad.addEventListener(k, parle); });
}
export const script = [`(${fils})();`];
