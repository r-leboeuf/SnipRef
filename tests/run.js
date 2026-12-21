// Exécute snipref.js dans Chromium et compare ce qui est copié (ou proposé) aux attentes de cas.js.
// Usage : node tests/run.js [autre-snipref.js]     (requiert le paquet « playwright »)
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const code = fs.readFileSync(process.argv[2] || path.join(__dirname, '..', 'snipref.js'), 'utf8');
const URL_TEST = 'https://ex.test/page';     // adresse par défaut ; un cas peut fournir la sienne (url)
const echap = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

(async () => {
  const nav = await chromium.launch();
  const ctx = await nav.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
  const page = await ctx.newPage();
  let corps = '';
  await page.route('**/*', r => r.fulfill({ contentType: 'text/html; charset=utf-8', body: corps }));
  let echecs = 0;
  const cas = require('./cas.js');
  for (const c of cas) {
    const lignes = c.selLignes || (c.sel ? [c.sel] : null);
    corps = '<!doctype html><title>' + (c.titre || '') + '</title><body>' + (c.html || c.page || '') + (lignes ? '<div id="sel">' + lignes.map(l => `<p>${echap(l)}</p>`).join('') + '</div>' : '');
    await page.goto(c.url || URL_TEST);
    const obtenu = await page.evaluate(async ({ code, sel }) => {
      await navigator.clipboard.writeText('');
      if (sel) { const r = document.createRange(); r.selectNodeContents(document.getElementById('sel')); getSelection().removeAllRanges(); getSelection().addRange(r); }
      (0, eval)(code);
      await new Promise(f => setTimeout(f, 60));
      const tout = [...document.querySelectorAll('button')].find(b => /Tout copier/.test(b.textContent));
      if (tout) { tout.click(); await new Promise(f => setTimeout(f, 60)); return (await navigator.clipboard.readText()).split('\n'); }
      return (await navigator.clipboard.readText()) || null;
    }, { code, sel: !!lignes });
    const ok = JSON.stringify(obtenu) === JSON.stringify(c.attendu);
    if (!ok) echecs++;
    console.log((ok ? 'ok     ' : 'ÉCHEC  ') + c.nom + (ok ? '' : '\n   attendu : ' + JSON.stringify(c.attendu) + '\n   obtenu  : ' + JSON.stringify(obtenu)));
  }
  await nav.close();
  console.log(`\n${cas.length - echecs}/${cas.length} cas conformes`);
  process.exit(echecs ? 1 : 0);
})();
