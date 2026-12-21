// Essai sur une page réelle : à évaluer dans la page (console ou extension), puis
//   await SNIPREF_ESSAI(['<sha ou branche>', …], '<sélecteur CSS du texte à sélectionner, facultatif>', rang)
// Rend ce que chaque version copierait, sans toucher au presse-papiers. Recharger la page ensuite.
window.SNIPREF_ESSAI = async function (versions, css, rang) {
  const res = { titre: document.title, adresse: location.href };
  const ecrire = navigator.clipboard && navigator.clipboard.writeText, exec = document.execCommand;
  let pris = [];
  if (navigator.clipboard) navigator.clipboard.writeText = x => { pris.push(x); return Promise.resolve(); };
  document.execCommand = () => true;
  for (const v of versions) {
    pris = [];
    try {
      const code = await (await fetch('https://raw.githubusercontent.com/r-leboeuf/SnipRef/' + v + '/snipref.js')).text();
      const s = getSelection(); s.removeAllRanges();
      if (css) {
        const el = document.querySelectorAll(css)[rang || 0], r = document.createRange();
        r.selectNodeContents(el); s.addRange(r); res.selection = String(s).slice(0, 400);
      }
      (0, eval)(code);
      await new Promise(f => setTimeout(f, 300));
      const choix = [...document.querySelectorAll('[title^="SnipRef v"] button')].map(b => b.textContent).filter(t => /^\d+\. /.test(t));
      const avis = document.getElementById('rc-t');
      res[v.slice(0, 7)] = pris[0] || (choix.length ? choix.slice(0, 6).concat('(' + choix.length + ')') : avis ? avis.innerText : null);
      if (window.__rcKill) window.__rcKill();
      if (avis) avis.remove();
    } catch (e) { res[v.slice(0, 7)] = 'ERREUR ' + e.message; }
  }
  if (ecrire) navigator.clipboard.writeText = ecrire;
  document.execCommand = exec;
  const [a, b] = versions.map(v => v.slice(0, 7));
  if (b && JSON.stringify(res[a]) === JSON.stringify(res[b])) res[b] = 'identique';
  return res;
};
