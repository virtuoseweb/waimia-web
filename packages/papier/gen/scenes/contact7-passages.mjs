export const cssPassages7 = `
.ct-tourne{position:relative;height:100%}.ct-revers{display:none}.ct-jumeau{position:absolute;inset:0;width:100%;height:100%}
@supports (animation-timeline:view()){@media (min-width:901px) and (max-height:1600px) and (prefers-reduced-motion:no-preference){
.ct-table .ct-tourne{transform-style:preserve-3d;animation:ct-tourne cubic-bezier(.4,.1,.4,1) both;animation-timeline:view();animation-range:entry 2% entry 74%}@keyframes ct-tourne{from{transform:perspective(1900px) translateY(-36px) rotate(-5deg) rotateY(180deg)}to{transform:none}}
.ct-table .ct-tourne>*{backface-visibility:hidden;outline:4px solid transparent}.ct-table .ct-revers{display:block;position:absolute;inset:0;transform:rotateY(180deg)}
.ct-table .ct-tourne{view-timeline:--to block}.ct-table .ct-tourne>*::after{content:"";position:absolute;inset:0;background:var(--b64);opacity:0;pointer-events:none;animation:ct-voile linear both;animation-timeline:--to;animation-range:entry 2% entry 74%}@keyframes ct-voile{0%{opacity:0}50%{opacity:.5}84%,100%{opacity:0}}
}}
`;
