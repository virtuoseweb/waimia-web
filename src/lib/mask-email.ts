/**
 * Seule fonction de masque du site : aucun journal ne porte une adresse en clair.
 * « camille@exemple.fr » devient « cam****@exemple.fr ». Vaut pour une adresse seule comme pour un
 * texte qui en contient une (objet d'e-mail, réponse d'erreur d'un service).
 */
export function maskEmail(text: string): string {
  return text.replace(/[^\s@<>"'(),;:]+(?=@)/g, (local) => {
    const shown = Math.min(3, local.length - 1);
    return local.slice(0, shown) + "*".repeat(local.length - shown);
  });
}
