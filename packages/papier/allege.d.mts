// Types de allege.mjs. `postcss` vient de vite : le générateur n'a aucune dépendance à lui.
export function allege(postcss: unknown, page: { css: string; corps: string; script?: string; plus?: string }): string;
