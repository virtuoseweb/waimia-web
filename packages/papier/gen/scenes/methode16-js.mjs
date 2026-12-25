const jeu = () => {
  const d = document, H = innerHeight, tous = (s) => [...d.querySelectorAll(s)], un = (s) => d.querySelector(s);
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || H > 1600 || !('IntersectionObserver' in window)) return;
  un('.page').classList.add('me-joue');
  // l'écran du premier système se regarde lui-même : il s'allume dès qu'il est entier, la piste n'a pas besoin d'être arrivée
  const ecran = un('.me-ea'), piste = un('.me-zl');
  const oeil = new IntersectionObserver((l) => l.forEach((e) => { const lui = e.target === ecran, c = (lui ? piste : e.target).classList; if (e.intersectionRatio >= (lui ? .9 : .3) || e.boundingClientRect.top < 0) c.add('me-vu'); else if (!e.isIntersecting && e.boundingClientRect.top > innerHeight * .9) c.remove('me-vu'); }), { threshold: [0, .3, .9], rootMargin: '0px 0px -6% 0px' });
  tous('[data-jo]:not(.me-duo):not(.me-zl),.me-se,.me-ea').forEach((e) => oeil.observe(e));
  const duo = un('.me-duo'), rangs = tous('.me-rt tbody tr'), G = un('.me-sg'), sol = un('.me-ln'), N = +G.dataset.saut, grand = matchMedia('(min-width:901px)');
  let k = 0, but = 0, choisi = 0, vole = 0, parti = 0, prevu = 0;
  const saute = () => { vole = 0; G.classList.remove('me-vole'); if (k === but) return; const bond = k && but > k; k = bond ? k + 1 : but;
    if (bond) { void G.offsetWidth; G.classList.add('me-vole'); } G.dataset.k = k;
    if (bond) vole = setTimeout(saute, 320 + 280 * (+getComputedStyle(G).getPropertyValue('--s') || 1)); };
  const lire = () => { prevu = 0; const y = scrollY, H = innerHeight;
    if (y > 24 && !parti) { parti = performance.now(); duo.classList.add('me-part'); } else if (y < 5 && parti && performance.now() - parti > 1700) { parti = 0; duo.classList.remove('me-part'); }
    const m = H * .5; let ici = rangs.findIndex((r) => r.getBoundingClientRect().bottom > m); if (ici < 0) ici = rangs.length - 1; rangs.forEach((r, i) => r.classList.toggle('me-ici', i === ici));
    if (!grand.matches) { delete G.dataset.k; k = 0; } else { if (!choisi) but = Math.max(1, Math.min(N, 1 + Math.floor((H * .84 - sol.getBoundingClientRect().top) / (H * .13)))); if (!vole) saute(); } };
  const bientot = () => { if (!prevu) prevu = requestAnimationFrame(lire); };
  addEventListener('scroll', bientot, { passive: true }); addEventListener('resize', bientot);
  G.addEventListener('change', (e) => { choisi = 1; but = +e.target.value; if (grand.matches && !vole) saute(); });
  lire();
};
export const js = [`(${jeu.toString().replace(/^\s*\/\/.*\n/gm, '').replace(/\n\s+/g, '\n').replace(/, | => | = |; /g, (m) => m.trim())})();`];
