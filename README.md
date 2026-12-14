# SnipRef

Bookmarklet qui copie une référence bibliographique (format APA) dans le presse-papiers, depuis n'importe quelle page web.

## Utilisation

Cliquez sur le favori **SnipRef** dans la barre des favoris, sur la page de l'article :

- **Texte sélectionné** → chaque référence trouvée dans la sélection est extraite et mise en forme (prénom nom, titre, source, vol., n°, année, pages). Si plusieurs références sont détectées, un panneau en haut à droite permet de choisir laquelle copier.
- **Pas de sélection, page à résultats** → si la page contient un tableau de références (base bibliographique, catalogue) ou une liste de plusieurs travaux (résultats de recherche type Amazon), un panneau liste chaque travail détecté : un clic copie la référence choisie.
- **Pas de sélection, page article** → les métadonnées de la page sont utilisées (balises `citation_*`, Dublin Core, Open Graph, JSON-LD `NewsArticle`), avec repli sur le DOM : classes/id contenant `author`/`auteur`, `rel="author"`, liens `/auteur/`, `/signataires/`, `/membre/`, `h1` pour le titre, classes `date` ou motif `/AAAA/MM/JJ/` de l'URL pour l'année.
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

`Auteur (Prénom Nom), « Titre », Source (revue, journal ou site), vol., n°, année, p. pages`

Exemples :

- `Anne de Guigné, «Et si c'était la dette qui faisait grimper David Lisnard ?», Le Figaro, 2026.`
- `Jean-Daniel Demarez, «Une étude sur tout», Revue des choses, vol. 12, n° 3, 2020, p. 45–67. https://doi.org/10.1234/abcd`

La mise en forme fait au mieux avec les éléments disponibles : les parties absentes sont omises. Si le titre de la page commence par le nom de l'auteur (cas fréquent, ex. Le Figaro), ce préfixe est retiré pour éviter le dédoublement. La source est déduite des métadonnées, sinon du nom du site (`og:site_name`, sinon nom de domaine).
