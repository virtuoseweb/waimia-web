export const dechirure = ({ graine = 5, haut = false, bas = false, pas = 1.6, creux = 18 } = {}) => { let g = graine; const al = () => ((g = (g * 1664525 + 1013904223) >>> 0) / 4294967296); const pts = [];
  for (let x = 0; x < 100; x += pas * (.5 + al())) pts.push([x.toFixed(2), Math.round(al() * creux)]); pts.push([100, Math.round(al() * creux)]);
  return `polygon(${haut ? pts.map(([x, y]) => `${x}% ${y}px`).join(',') : '0 0,100% 0'},${bas ? pts.slice().reverse().map(([x, y]) => `${x}% calc(100% - ${creux - y}px)`).join(',') : '100% 100%,0 100%'})`; };
