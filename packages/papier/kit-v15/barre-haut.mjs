// barre-haut.mjs : au téléphone, la barre qui dit où l'on est (guide, actualité, comparatif) est portée par l'en-tête. Collée en `sticky` dans la
// feuille, elle tremblait sur iPhone pendant le défilement, l'en-tête non : une copie posée dans l'en-tête ne peut pas bouger sans lui.
// La barre de la page garde sa place et ses repères de défilement ; la copie les lit. Sans script, la barre reste collée comme avant.
const script = () => {
  const b = document.querySelector('.gu-barre,.jn-barre,.cq-barre'), e = document.querySelector('.entete.sur-barre'), tel = matchMedia('(max-width:900px)');
  if (!b || !e) return;
  const c = b.cloneNode(true), tous = (x) => [x, ...x.querySelectorAll('*')], la = tous(b), ici = tous(c), S = (x) => getComputedStyle(x);
  let vifs = [], large = 0, prevu = false;
  ici.forEach((x) => { x.style.animation = 'none'; });
  Object.assign(c.style, { position: 'absolute', top: '100%', right: 'auto', margin: 0, boxSizing: 'border-box', zIndex: -2, display: 'none' });
  e.append(c);
  // les couleurs et les marges de la feuille, que l'en-tête ne connaît pas
  const habille = () => {
    const s = S(b), noms = new Set();
    for (const f of document.querySelectorAll('style')) for (const [r] of f.textContent.matchAll(/[^{}]*(?:-barre|gu-ou|gu-voir|cq-)[^{}]*\{[^}]*\}/g)) for (const [, n] of r.matchAll(/var\((--[\w-]+)/g)) noms.add(n);
    for (const n of noms) { const v = s.getPropertyValue(n); if (v) c.style.setProperty(n, v); }
    vifs = la.map((x, i) => [x, ici[i]]).filter(([x]) => S(x).animationName !== 'none');
  };
  const pose = () => {
    prevu = false;
    if (!tel.matches) { c.style.display = 'none'; b.style.position = b.style.opacity = ''; b.inert = false; large = 0; return; }
    if (large !== innerWidth) { large = innerWidth; b.style.position = 'relative'; b.style.top = 'auto'; habille(); }
    const r = b.getBoundingClientRect(), p = b.parentElement, bas = e.getBoundingClientRect().bottom, fin = p.getBoundingClientRect().bottom - parseFloat(S(p).paddingBottom), haut = r.top <= bas && fin > bas;
    b.style.opacity = haut ? 0 : ''; b.inert = haut; c.style.display = haut ? '' : 'none';
    if (!haut) return;
    c.style.left = r.left + 'px'; c.style.width = r.width + 'px';
    const pousse = Math.min(0, fin - bas - r.height); c.style.transform = pousse ? `translateY(${pousse}px)` : 'none';
    for (const [x, y] of vifs) { const s = S(x); for (const k of ['visibility', 'opacity', 'transform', 'translate', 'scale']) if (y.style[k] !== s[k]) y.style[k] = s[k]; }
  };
  const demande = () => { if (!prevu) { prevu = true; requestAnimationFrame(pose); } };
  addEventListener('scroll', demande, { passive: true }); addEventListener('resize', demande); pose();
};
export const jsBarreHaut = `(${script.toString().replace(/^\s*\/\/.*$/gm, '').replace(/\n\s*/g, '\n')})();`;
