/* Code du favori « loader ». Après toute modification de ce fichier ou de snipref.js : node outils/loader.js
   (compacte ce code, y insère une copie complète de snipref.js et met à jour bookmarklet-loader.html).
   Ordre : dernière version en ligne ; à défaut (site bloquant, panne), copie embarquée ; en dernier recours, pastille d'erreur. */
(function(){
var d=document,R='r-leboeuf/SnipRef',J='https://cdn.jsdelivr.net/gh/'+R+'@',W='https://raw.githubusercontent.com/'+R+'/';
function toast(m,x){
  var t=d.getElementById('rc-t'),p=function(s,c){var e=d.createElement('div');e.style.cssText=c;e.textContent=s;t.appendChild(e)};
  if(t)t.remove();
  t=d.createElement('div');t.id='rc-t';
  t.style.cssText='position:fixed;top:16px;right:16px;z-index:2147483647;padding:10px 16px;border-radius:8px;font:13px system-ui,sans-serif;color:white;box-shadow:0 4px 14px rgba(0,0,0,.25);max-width:440px;background:rgb(220,38,38)';
  p(m,'font-weight:600');p(x,'font-size:11px;line-height:1.4;opacity:.92;margin-top:3px');
  d.documentElement.appendChild(t);
  setTimeout(function(){t.remove()},8000);
}
function put(u,f){var s=d.createElement('script');s.src=u;s.onerror=f;(d.body||d.documentElement).appendChild(s)}
function lire(v){return fetch(W+v+'/snipref.js').then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){Function(t)()})}
function dernier(){try{put(J+'main/snipref.js',secours)}catch(e){secours()}}
function secours(){try{/*SNIPREF*/}catch(e){toast('SnipRef a rencontr\u00E9 une erreur','R\u00E9essayez ou s\u00E9lectionnez le texte de la r\u00E9f\u00E9rence. D\u00E9tail : '+e.message)}}
try{
  fetch('https://api.github.com/repos/'+R+'/commits/main').then(function(r){return r.json()}).then(function(j){
    if(!j.sha)return lire('main').catch(dernier);
    put(J+j.sha+'/snipref.js',function(){lire(j.sha).catch(dernier)});
  }).catch(dernier);
}catch(e){dernier()}
})()
