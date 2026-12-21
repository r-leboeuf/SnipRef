// Vérifie le code du bouton de bookmarklet-loader.html : version en ligne, site bloquant, quota GitHub, panne, pastille d'erreur.
// Usage : node tests/loader.js     (requiert le paquet « playwright » ; lancer d'abord node outils/loader.js)
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const HUDOC = `<title>x</title><div class="lineone">(1 DE 1) AFFAIRE LOIZIDOU c. TURQUIE</div><div class="linetwo"><span class="column01">15318/89</span><span class="column02">Arrêt (au principal)</span><span class="column03">Cour (Grande Chambre)</span><span class="column04">18/12/1996</span></div>`;
const REF = 'CEDH, Gr. ch., Loizidou c. Turquie, arrêt du 18 décembre 1996, n° 15318/89';
const js = body => ({ contentType: 'application/javascript', headers: { 'access-control-allow-origin': '*' }, body });
const EN_LIGNE = "navigator.clipboard.writeText('version en ligne')";
const cas = [
  { nom: 'dernière version en ligne', attendu: 'version en ligne', api: '{"sha":"abc"}', jsd: '@abc/' },
  { nom: 'quota GitHub : fichier brut de main', attendu: 'version en ligne', api: '{"message":"rate limit"}', raw: '/main/' },
  { nom: 'quota GitHub, brut indisponible : jsDelivr @main', attendu: 'version en ligne', api: '{"message":"rate limit"}', jsd: '@main/' },
  { nom: 'site bloquant : copie embarquée', attendu: REF, csp: "default-src 'self'; script-src 'self'; connect-src 'self'", api: '{"sha":"abc"}', jsd: '@abc/' },
  { nom: 'panne du réseau : copie embarquée', attendu: REF },
  { nom: 'copie embarquée en erreur : pastille', attendu: /^SnipRef a rencontré une erreur/, casse: true },
];
(async () => {
  const nav = await chromium.launch(), ctx = await nav.newContext({ permissions: ['clipboard-read', 'clipboard-write'] }), page = await ctx.newPage();
  await page.setContent(fs.readFileSync(path.join(__dirname, '..', 'bookmarklet-loader.html'), 'utf8'));
  const [href, texte] = await page.evaluate(() => [document.getElementById('bl').href, document.getElementById('url').textContent]);
  if (decodeURIComponent(href) !== decodeURIComponent(texte)) throw new Error('le bouton et l’adresse diffèrent');
  let c, echecs = 0, alerte = false;
  page.on('dialog', d => { alerte = true; d.dismiss(); });
  await page.route('**/*', r => {
    const u = r.request().url();
    if (u.includes('hudoc')) return r.fulfill({ contentType: 'text/html; charset=utf-8', headers: c.csp ? { 'content-security-policy': c.csp } : {}, body: HUDOC });
    if (u.includes('api.github') && c.api) return r.fulfill(js(c.api));
    if (u.includes('jsdelivr') && c.jsd && u.includes(c.jsd)) return r.fulfill(js(EN_LIGNE));
    if (u.includes('raw.') && c.raw && u.includes(c.raw)) return r.fulfill(js(EN_LIGNE));
    return r.abort();
  });
  for (c of cas) {
    alerte = false;
    await page.goto('https://hudoc.echr.coe.int/fre?' + cas.indexOf(c));
    await page.evaluate(() => navigator.clipboard.writeText(''));
    let code = decodeURIComponent(href.replace(/^javascript:/, ''));
    if (c.casse) code = code.replace('try{window.__SNIPREF_V=', () => 'throw new Error("essai");try{window.__SNIPREF_V=');
    await page.evaluate(code + ';0');
    await page.waitForTimeout(400);
    const lu = c.casse ? await page.evaluate(() => (document.getElementById('rc-t') || {}).innerText || null) : await page.evaluate(() => navigator.clipboard.readText());
    const ok = !alerte && (c.attendu.test ? c.attendu.test(lu) : lu === c.attendu);
    if (!ok) echecs++;
    console.log((ok ? 'ok     ' : 'ÉCHEC  ') + c.nom + (ok ? '' : ' : ' + JSON.stringify(lu)));
  }
  await nav.close();
  process.exit(echecs ? 1 : 0);
})().catch(e => { console.error(e.message); process.exit(1); });
