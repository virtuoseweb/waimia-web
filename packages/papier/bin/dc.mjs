export function dc({ titre, liens = [], tetes = '', css, corps, props = {}, w = 1440, h = 900, classe = 'class Component extends DCLogic { renderVals(){ return {}; } }' }) {
  const dp = JSON.stringify({ ...props, $preview: { width: w, height: h } }).replace(/'/g, '&#39;');
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titre}</title>
<script src="./support.js"></script>
${tetes}</head>
<body>
<x-dc>
<helmet>
${liens.map((l) => `<link rel="stylesheet" href="${l}">`).join('\n')}
<style>
${css}
</style>
</helmet>
${corps}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='${dp}'>
${classe}
</script>
</body>
</html>
`;
}
