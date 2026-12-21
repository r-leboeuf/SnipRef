// Met à jour le bouton et l'adresse de bookmarklet-loader.html à partir de loader.js et de snipref.js.
// Usage : node outils/loader.js     (requiert le paquet « terser » : npm i --no-save terser@5)
const fs = require('fs'), path = require('path'), { minify } = require('terser');
const f = n => path.join(__dirname, '..', n), lire = n => fs.readFileSync(f(n), 'utf8');

(async () => {
  const source = lire('loader.js');
  if (!source.includes('/*SNIPREF*/')) throw new Error('repère /*SNIPREF*/ absent de loader.js');
  const { code } = await minify(source.replace('/*SNIPREF*/', () => lire('snipref.js')), { format: { ascii_only: true } });
  const mauvais = code.match(/[^\x20-\x7e]/);     // une adresse javascript: perd les sauts de ligne et les tabulations
  if (mauvais) throw new Error('caractère interdit en position ' + mauvais.index);
  const adresse = 'javascript:' + code.replace(/%/g, '%25').replace(/#/g, '%23');
  const html = adresse.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  let page = lire('bookmarklet-loader.html'), n = 0;
  page = page.replace(/(id="bl"[^>]*? href=")[^"]*/, (_, a) => (n++, a + html))
    .replace(/(<code id="url">)[\s\S]*?(<\/code>)/, (_, a, b) => (n++, a + html + b));
  if (n !== 2) throw new Error('bouton ou adresse introuvable dans bookmarklet-loader.html');
  fs.writeFileSync(f('bookmarklet-loader.html'), page);
  console.log(adresse.length + ' caractères');
})().catch(e => { console.error(e.message); process.exit(1); });
