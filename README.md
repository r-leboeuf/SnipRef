# SnipRef

Bookmarklet qui copie une référence bibliographique (format APA) dans le presse-papiers, depuis n'importe quelle page web.

## Utilisation

Cliquez sur le favori **SnipRef** dans la barre des favoris, sur la page de l'article :

- **Texte sélectionné** → chaque référence trouvée dans la sélection est extraite et mise en forme (prénom nom, année, titre, revue, volume(numéro), pages, DOI/URL). Si plusieurs références sont détectées, un panneau en haut à droite permet de choisir laquelle copier.
- **Pas de sélection** → les métadonnées de la page sont utilisées (balises `citation_*`, Dublin Core, Open Graph, JSON-LD `NewsArticle`), avec repli sur le DOM : classes/id contenant `author`/`auteur`, `rel="author"`, liens `/auteur/`, `/signataires/`, `/membre/`, `h1` pour le titre, classes `date` ou motif `/AAAA/MM/JJ/` de l'URL pour l'année.
- Une **pastille** en haut à droite confirme : « Référence copiée » (avec la référence en seconde ligne) ou « Pas de référence trouvée ».
- Les auteurs sont normalisés : « Demarez, Jean-Daniel » → « Jean-Daniel Demarez ».

Testé notamment sur Le Monde, Le Figaro et les pages académiques avec métadonnées standard.

## Installation

### 1. Favori (recommandé)

Ouvrez `bookmarklet.html` dans le navigateur et **glissez le bouton** dans la barre des favoris. Le bouton contient le code complet en ligne : aucune dépendance réseau, fonctionne aussi en local.

Si votre navigateur (Safari notamment) tronque ou refuse les favoris longs, utilisez le **loader** (voir `bookmarklet-loader.html`) : un favori d'environ 200 caractères qui charge `snipref.js` depuis ce dépôt via jsDelivr à chaque clic. Le dépôt doit être **public** pour que jsDelivr puisse le servir.

### 2. Userscript (option)

`snipref.user.js` est la même fonctionnalité sous forme de userscript (Tampermonkey, etc.) : raccourci `Ctrl+Alt+C` et entrée de menu. Requiert un gestionnaire de userscripts.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `snipref.js` | Code exécutable, chargé par le loader (s'exécute immédiatement) |
| `bookmarklet.html` | Page d'installation avec bouton à glisser (code complet en ligne) |
| `bookmarklet-loader.html` | Page d'installation avec bouton loader compact |
| `snipref.user.js` | Version userscript |

## Format de référence généré

`Prénom Nom (Année). Titre. Revue, volume(numéro), pages. URL`

La mise en forme fait au mieux avec les éléments disponibles : une référence sans revue se limite à `Prénom Nom (Année). Titre. URL`.
