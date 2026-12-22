# AGENTS.md — Notes de session pour l'agent (SnipRef)

## Produit
Bookmarklet de copie de références bibliographiques (Safari/Chrome). Utilisateur : chercheur en droit
international, non technique — il ne colle que du HTML ou des captures ; il n'a **pas** de terminal.
Le favori (bookmarklet-loader.html, Loader v5) charge toujours la dernière version de `main` :
**l'utilisateur n'a jamais rien à mettre à jour chez lui**, sauf si `loader.js` change ou pour actualiser la copie de secours. Répondre toujours **en français**.

## Dépôt & livraison
- Dépôt : `r-leboeuf/SnipRef`, clone dans `/workspace/github__r-leboeuf__SnipRef`.
- **Push direct sur `main`**, jamais de branche ni de PR.
- Stage par chemins explicites (`git add -- snipref.js bookmarklet.html snipref.user.js`), jamais `git add -A`.
- Ne jamais bypass les hooks. Vérifier `git status --short` avant commit.

## Source de vérité & synchronisation (3 artefacts)
1. Éditer `snipref.js` (une seule longue IIFE, ~51 500 caractères en v60 ; ne jamais le dumper entier dans la sortie).
2. `bookmarklet.html` : remplacer le `href="javascript:..."` par `javascript:` + `encodeURIComponent(code)`.
3. `snipref.user.js` : header `@version      NN` + wrapper `(function(){\n<code>\n})();`.
4. Bump `__SNIPREF_V=NN` dans le code (le toast affiche `· vNN`).
5. Vérifs obligatoires : `node --check snipref.js` ; `__SNIPREF_V=NN` présent dans snipref.js ET snipref.user.js ;
   `__SNIPREF_V%3DNN` dans bookmarklet.html ; `@version      NN` dans snipref.user.js.
6. Script de sync type (à régénérer si /tmp a été vidé) : lire snipref.js, écrire les 3 artefacts, avec garde
   `if(code.indexOf('__SNIPREF_V=NN')===-1)throw`. Le header userscript est découpé sur `// ==/UserScript==`.

## Tests (harnais)
- **Depuis v64 : `node tests/run.js`** (Chromium via Playwright ; cas dans `tests/cas.js`). À lancer avant toute livraison ;
  ajouter un cas pour chaque référence fausse signalée. Le harnais historique ci-dessous est remplacé.
- Harnais historique : `/tmp/test_all.js` (sandbox /tmp, **perdu à la fin d'une session — à reconstruire**).
- Principe : charge `/tmp/ref.js` (copie de snipref.js) dans `vm.runInNewContext` avec un faux DOM
  (`mkEl`/`qsa` : attrs en 4e arg de mkEl, `text` stocké, `getAttribute('class')`, regex `[attr="val"]`
  supportée, `copyAll` récursif ciblant BUTTON). Scénarios : A RBDI, B/C Érudit, D EJIL, LeMonde, SansAuteur,
  F JSTOR, G sélection unique enrichie, H multiligne + URL seule, I/K Figaro, M COinS Summon (~48 checks).
- La copie simulée remplit `state.copied` via navigator.clipboard ; le panneau tronque l'affichage à ~130
  caractères → toujours vérifier les refs complètes via `copyAll(st)`.
- `run()` doit préserver `state.selText` si déjà défini (`if(state.selText===undefined)state.selText='';`).
- Après chaque changement : reconstruire ou adapter le harnais, `node test_all.js` → **ALL GREEN** avant push.

## Règles produit cumulées (NE PAS régresser)
- **Rien sans auteur** partout ; la sélection manuelle de l'utilisateur est épargnée (priorité au texte sélectionné).
- Date complète si disponible ; vol/n° via `issueCtx()` ; `fixCaps` sur les titres tout-caps.
- **v60 — Guillemets français** : tout titre emballé dans `«\u00A0…\u00A0»` (insécables) ; si le titre contient
  déjà `«»` (ex. Figaro), emballage **second rang = guillemets courbes** `\u201C…\u201D` ; guillemets internes
  `"…"` convertis en courbes, jamais supprimés.
- `isName` refuse les rubriques tout-caps (DÉCRYPTAGE, ENQUÊTE… — blacklist v57) ; `mauMeta` garde pageRef
  quand citation_author/ld+json existe ; `pageRef` garde `domAuthors>=4` → refus (v51).
- `coinsRefs()` (v59) : spans COinS `.Z3988`, attribut title, `rft.au` multiples via `nameList`,
  src = `rft.jtitle` sinon `place, pub`, jamais le hostname.
- `citeTail` (v58) : queue de citation « titre, Ville, Éditeur, année » → source ; refus des pages de recherche
  (« Résultats pour… ») ; `nameList` gère « Nom, P., Nom, P. ».
- `linesRef` (v55, corrigé v59) : sélection multiligne → 1 ref ; reçoit les **lignes brutes**
  `s.split(/\r?\n+/).map(E)` ; exécutée en premier dans la branche sélection unique.
- `enrichSel` (v54) : complète la sélection unique avec citation_volume/issue/journal_title/date puis
  issueCtx/journalSrc, **sans écraser** les valeurs présentes.
- `parse` rejette : URL seule, listes d'auteurs sans titre, HTML.
- Cascade (fin d'IIFE, ancre `var mau=`) : microdataRefs → citeBlock → coinsRefs → jstorRefs → heinToc →
  halRefs → tocRefs → tableRefs → bibRefs → plainTocRefs → {mau/groupRefs} → fieldRefs → worksFromAuthors →
  listRefs → catalogRef → pageRef.

## Changelog
- v51 : bibRefs sans inChrome + garde pageRef domAuthors>=4. v52 : plainTocRefs (Plain TOC « Auteur, I., Titre, p. X »).
- v53 : jstorRefs (JSTOR Pharos `.toc-item`). v54 : enrichSel (sélection unique enrichie). v55 : linesRef + rejets parse.
- v56 : durcissement UI domAuthors (liens suivre/partager, tout-caps isolés). v57 : isName rubriques + mauMeta.
- v58 : citeTail + nameList + refus pages de recherche. v59 : coinsRefs + linesRef sur lignes brutes.
- v60 (commit `8492fc7`) : chevrons français + insécables préservés + second rang courbes.

- v64 : `parse` réécrit (`auths`, `tailData`, `parseTail` : année en fin de référence) ; si une sélection datée n'est pas
  analysable (arrêt, résolution, phrase), le texte est copié tel quel ; `enrichSel` ignore le contexte de page quand la
  référence relève d'une autre revue ; source et année propres à chaque résultat de liste ; `catalogRef` et `stripAu` réparés.
- `decision` convertit les intitulés de Légifrance (CE, CAA, TA, T. confl., Cass., CA, Cons. const.), page de décision, liste de résultats ou sélection.
- v65 : `docRefs` (en tête de cascade) cite les documents institutionnels selon le site : CIJ, CEDH (HUDOC), EUR-Lex, Conseil
  constitutionnel, Conseil d'État, Cour de cassation, Légifrance, bibliothèque de l'ONU. L'article dont la page expose titre et
  auteur prime sur les listes. `splitRefs` sépare les références d'une même note. `mc` ignore la casse (`DC.title`).
  `tests/site.js` essaie une version sur une page réelle. HUDOC bloque les scripts externes.
  `bookmarklet.html` et `snipref.user.js` non synchronisés en v64 et v65.
- Lien du bouton entièrement encodé : WordPress (`wptexturize`) coupait la balise au premier `>` et abîmait la page.
- v66 : `tableauDDI` lit les tableaux wpDataTables de documentsdedroitinternational.fr (colonne « Citation », même masquée).
- v67 : `catalogues` (appelé par `docRefs`) lit Google Scholar, Sudoc et BnF (notices et listes), Pedone, theses.fr et les
  sommaires de Springer et de Taylor & Francis ; `docRefs` couvre aussi le TIDM et la CPI. CPI : la date affichée est celle de
  l'enregistrement, pas toujours celle de la décision. La vraie date n'est que dans le PDF : piste écartée par Romain,
  le script doit rester rapide (ne charger aucune autre page ni fichier). Listes : la vedette de Mélanges ou d'actes est
  donnée « (dir.) » d'après le titre (`coll`). Scholar : la fenêtre « Citer », si elle est ouverte, est lue (`citer`). Page introuvable (titre 404) : aucune référence proposée.
- Loader v5 : ordre jsDelivr@sha → brut → jsDelivr@main → copie embarquée de `snipref.js` (sites à CSP stricte) → pastille d'erreur ; plus d'`alert`.
  Après toute modification de `snipref.js` ou `loader.js` : `node outils/loader.js` puis `node tests/loader.js`.

## Pièges & fausses pistes (leçons v51→v60)
1. **`\s` matche U+00A0** : `E()` avec `/\s+/g` écrasait les insécables des chevrons v60.
   Correctif : `E=function(s){return (s||'').replace(/[^\S\u00A0]+/g,' ').trim()}`. Toute regex de nettoyage
   qui doit préserver l'insécable doit utiliser `[^\S\u00A0]`.
2. **`String.replace` avec chaîne de remplacement** : `$'` est interprété → toujours utiliser un function replacer.
3. Apostrophe `'` dans du code single-quoted → `\u2019` ou `\u0027`. Heredoc bash **toujours quoté** `<<'EOF'`.
4. Scripts node avec quotes imbriquées → écrire un fichier `.js` temporaire plutôt que `node -e`.
5. Sortie bash plafonnée ~40k chars → ne jamais `cat` snipref.js entier ; extraire par ancres (`grep -o`, `dd`).
6. Noms de variables dans la cascade : `lr`, `c1`, `lns`… déjà pris → choisir des noms neufs dans les patches.
7. Figaro (fausse piste v56) : les kickers de rubrique tout-caps passaient `isName` → coupable = détecteurs de
   groupe, pas pageRef ; fix dans isName + blacklist, PAS en désactivant groupRefs.
8. Summon (univ-amu.summon.serialssolutions) : ne jamais mettre le hostname en « revue » ; les vraies métadonnées
   sont dans les COinS `.Z3988` (title) et le lien linkResolver (`rft.jtitle`).
9. Comparaison d'attentes vs sortie « identiques à l'œil » : comparer les charCodes (`charCodeAt`), l'espace
   ordinaire (32) vs insécable (160) est invisible dans les logs.
10. Connu non corrigé (accepté) : « LAMARCHE, L. et BOIVIN, M. » → « LAMARCHE, BOIVIN » (initiales seules
    rejetées par isName dans splitNames) — attente du harnais calée dessus.
11. Le harnais peut nécessiter un recalibrage d'attentes après un changement de format : patcher les attentes
    (pas le code) si le nouveau format est celui demandé par l'utilisateur, puis vérifier sur les cas réels.
12. `/tmp` est volatile : sauvegarder les backups de version (`ref_vNN_backup.js`) n'a de valeur que pendant la
    session ; la vraie histoire est dans `git log`.

## Style de commit
Message court en français, ex. : « v60 : guillemets français « … » avec insécables, second rang courbes “ … ” ».
