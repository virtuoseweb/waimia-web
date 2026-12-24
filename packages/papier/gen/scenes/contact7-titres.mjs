const PETITS = 'à|au|aux|avec|ce|dans|de|des|du|en|et|la|le|les|ne|nos|notre|ou|par|pour|que|qui|sa|sans|se|ses|si|son|sur|un|une|vos|votre', LIE = new RegExp(`(?<![\\wÀ-ÿ’-])(${PETITS}) (?=[\\wÀ-ÿ«])`, 'gi');
export const titrer = (t, ...groupes) => groupes.reduce((s, g) => s.replace(g, g.replace(/ /g, '&nbsp;')), t).replace(LIE, '$1&nbsp;');
