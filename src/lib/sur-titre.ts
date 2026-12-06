// S97 (décision D32 de Simon, 3 décembre 2026) : les sur-titres ne portent plus de « § ».
//
// Le signe est écrit en tête d'environ 3 000 champs de contenu (`kicker_*`, `eyebrow_*`…).
// On le retire AU RENDU, ici, plutôt que dans les fichiers de contenu : aucune date de
// modification de page ne bouge et la routine SEO, qui écrit ces fichiers, n'est pas gênée.
// Seul un « § » INITIAL (et l'espace qui le suit) est retiré : un « § » au milieu d'un
// texte reste intact.

const PARAGRAPHE_INITIAL = /^(\s*)§\s*/;

/** Retire le « § » initial d'un sur-titre. */
export function sansParagraphe(texte: string): string {
  return texte.replace(PARAGRAPHE_INITIAL, '$1');
}

function estObjetSimple(v: unknown): v is Record<string, unknown> {
  if (v === null || typeof v !== 'object') return false;
  const proto = Object.getPrototypeOf(v);
  return proto === Object.prototype || proto === null;
}

/**
 * Applique `sansParagraphe` à toutes les chaînes d'une donnée de section (objets simples et
 * tableaux, en profondeur). Ne copie que ce qui change ; laisse intacts les objets non simples
 * (images importées, dates).
 */
export function retirerParagraphes<T>(valeur: T): T {
  if (typeof valeur === 'string') return sansParagraphe(valeur) as T;
  if (Array.isArray(valeur)) {
    let change = false;
    const out = valeur.map((v) => {
      const r = retirerParagraphes(v);
      if (r !== v) change = true;
      return r;
    });
    return (change ? out : valeur) as T;
  }
  if (estObjetSimple(valeur)) {
    let change = false;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(valeur)) {
      const r = retirerParagraphes(v);
      if (r !== v) change = true;
      out[k] = r;
    }
    return (change ? out : valeur) as T;
  }
  return valeur;
}
