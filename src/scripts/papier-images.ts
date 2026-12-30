// Safari ne demande une image différée (loading="lazy") qu'une fois à l'écran : sur iPhone, les captures de projets restaient blanches pendant le
// défilement. On la demande deux écrans plus tôt, comme Chrome le fait déjà de lui-même. Après le chargement de la page, pour ne rien retarder.
const demande = () => {
  const images = document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]');
  if (!images.length || !('IntersectionObserver' in window)) return;
  const oeil = new IntersectionObserver(
    (vues) => {
      for (const { isIntersecting, target } of vues) {
        if (!isIntersecting) continue;
        (target as HTMLImageElement).loading = 'eager';
        oeil.unobserve(target);
      }
    },
    { rootMargin: '1600px 0px' },
  );
  images.forEach((image) => oeil.observe(image));
};
if (document.readyState === 'complete') demande();
else addEventListener('load', demande, { once: true });

export {};
