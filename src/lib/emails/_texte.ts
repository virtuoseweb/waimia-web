/**
 * Version texte d'un e-mail, tirée de son HTML au moment de l'envoi (../resend.ts) : une seule règle pour tous les
 * messages, et jamais deux textes à tenir en accord. Fonction pure, faite pour NOS gabarits (./_layout.ts et les
 * alertes en tableau), pas pour un HTML quelconque.
 */
const ENTITES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: "\u00a0", zwnj: "" };
const decoder = (t: string): string =>
  t.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (tout, e: string) =>
    e[0] === "#" ? String.fromCodePoint(e[1] === "x" ? parseInt(e.slice(2), 16) : Number(e.slice(1))) : (ENTITES[e] ?? tout),
  );

/** Marque la frontière de deux cellules voisines, le temps du calcul. */
const CELLULE = "\u0001";
const VIDE = /^[\s\u00a0\u034f]*$/;

export function enTexte(html: string): string {
  const nu = html
    .replace(/<head>[\s\S]*?<\/head>/i, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    // l'aperçu de la boîte de réception, caché dans le corps
    .replace(/<div style="display:none[\s\S]*?<\/div>/i, "")
    // un saut de ligne du gabarit n'est qu'un espace ; les espaces se regroupent plus bas. Pas de `\s*\n\s*` : sur une longue
    // suite d'espaces, son temps est quadratique, et une seule requête figerait la fonction
    .replace(/\n/g, " ")
    // un lien garde son adresse entre chevrons : le point qui le suit n'en fait pas partie
    .replace(/<a\s[^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, url: string, dedans: string) => {
      const mots = dedans.replace(/<[^>]+>/g, "").trim();
      const adresse = decoder(url);
      const connue = /^(mailto|tel):/i.test(adresse) || adresse.replace(/^https?:\/\//, "").replace(/\/$/, "") === decoder(mots);
      return connue ? mots : `${mots} &lt;${url}&gt;`;
    })
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/td>\s*<td\b/gi, `</td>${CELLULE}<td`)
    .replace(/<\/(?:p|h1|h2|tr|table|div)>/gi, "\n")
    .replace(/<(p|table)\b/gi, "\n<$1")
    .replace(/<[^>]+>/g, "");
  return decoder(nu)
    .split("\n")
    .map((ligne) =>
      ligne
        .split(CELLULE)
        .map((c) => c.replace(/[ \t\r]+/g, " ").trim())
        .filter((c) => !VIDE.test(c))
        .join(" : "),
    )
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
