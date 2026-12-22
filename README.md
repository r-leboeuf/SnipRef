# SnipRef

Bookmarklet qui copie une référence bibliographique dans le presse-papiers, depuis n'importe quelle page web (ou presque).

## Utilisation

Cliquez sur le favori **SnipRef** dans la barre des favoris, sur la page de l'article :

- **Texte sélectionné** → chaque référence trouvée dans la sélection est extraite et mise en forme (prénom nom, titre, source, vol., n°, année, pages). Si plusieurs références sont détectées, un panneau en haut à droite permet de choisir laquelle copier.
- **Pas de sélection, page d'article** → si la page expose un auteur (métadonnées `citation_author`/`dc.creator`, JSON-LD ou DOM) et un titre, la référence de l'article principal est copiée directement, même si la page contient des listes ou des pieds de page d'articles annexes.
- **Document institutionnel** → arrêts, lois et résolutions sont cités d'après le site : CIJ, CEDH, EUR-Lex, Conseil constitutionnel, Conseil d'État, Cour de cassation, Légifrance, bibliothèque numérique de l'ONU, Tribunal international du droit de la mer, Cour pénale internationale.
- **Catalogue ou liste de résultats** → une référence par notice : Google Scholar, Sudoc, BnF, theses.fr, Pedone, sommaires de Springer et de Taylor & Francis. Sur Google Scholar, ouvrir d'abord la fenêtre « Citer » d'un résultat donne sa référence complète (prénoms, éditeur, pages).
- **Pas de sélection, page à résultats** → si la page contient plusieurs travaux, un panneau liste chaque œuvre détectée : un clic copie la référence choisie. Le panneau reste ouvert et le message de confirmation (en bas à droite) s'efface quand la souris le quitte, ou après 5 secondes sans survol ; le menu, lui, ne se ferme qu'à la croix ou avec `Échap`. Au défilement, il se replie en bouton persistant 📚 ; cliquer le rouvre, et sortir de la zone avec la souris le masque. La touche `Échap` ferme tout (panneau, bouton, message). Sources de détection, par ordre de priorité : microdonnées `schema.org/ScholarlyArticle` (Persée et autres portails), tableaux de références (bases bibliographiques), champs de formulaire, blocs balisés auteur, listes de résultats (type Amazon), hors zones de navigation, en-têtes et pieds de page.
- **Pas de sélection, page article** → les métadonnées de la page sont utilisées (balises `citation_*`, Dublin Core, Open Graph, JSON-LD `NewsArticle`), avec repli sur le DOM : classes/id contenant `author`/`auteur`, `rel="author"`, liens `/auteur/`, `/signataires/`, `/membre/`, `h1` pour le titre, classes `date` ou motif `/AAAA/MM/JJ/` de l'URL pour l'année.
- Une **pastille** en haut à droite confirme : « Référence copiée » (avec la référence en seconde ligne) ou « Pas de référence trouvée ».
- Les auteurs sont normalisés : « Demarez, Jean-Daniel » → « Jean-Daniel Demarez ».

Testé notamment sur Le Monde, Le Figaro et les pages académiques avec métadonnées standard.

## Installation

### 1. Favori (recommandé)

Ouvrez `bookmarklet.html` dans le navigateur et **glissez le bouton** dans la barre des favoris. Le bouton contient le code complet en ligne : aucune dépendance réseau, fonctionne aussi en local.

Si votre navigateur (Safari notamment) tronque ou refuse les favoris longs, utilisez le **loader** (voir `bookmarklet-loader.html`) : un favori qui charge la dernière version de `snipref.js` depuis ce dépôt à chaque clic et qui, si le site bloque ce chargement (HUDOC, par exemple), utilise la copie complète qu'il contient, datée de son installation (environ 80 000 caractères ; essayé dans Chrome, pas dans Safari). Le dépôt doit être **public** pour que jsDelivr puisse le servir.

### 2. Userscript (option)

`snipref.user.js` est la même fonctionnalité sous forme de userscript (Tampermonkey, etc.) : raccourci `Ctrl+Alt+C` et entrée de menu. Requiert un gestionnaire de userscripts.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `snipref.js` | Code exécutable, chargé par le loader (s'exécute immédiatement) |
| `bookmarklet.html` | Page d'installation avec bouton à glisser (code complet en ligne) |
| `bookmarklet-loader.html` | Page d'installation du loader (généré : ne pas modifier le bouton à la main) |
| `loader.js`, `outils/loader.js` | Code du loader et script qui le place, avec une copie de `snipref.js`, dans la page d'installation |
| `snipref.user.js` | Version userscript |

## Format de référence généré

Selon le type de page, en récupérant ce qui existe (une partie absente est simplement omise, sans jamais être une erreur) :

- Presse : `Romain Le Boeuf, "La paix", Le Monde, 26 avril 2019`
- Revue : `Romain Le Boeuf, "La paix", Revue québécoise, vol. 1, n° 2, pp. 12-15`
- Livre : `Romain Le Boeuf, Le traité de Paix, Pedone, 2018, 624 p.`
- Page web : `Auteur, "Titre", Site, date ou année`

La mise en forme fait au mieux avec les éléments disponibles. Si le titre de la page commence par le nom de l'auteur (cas fréquent, ex. Le Figaro), ce préfixe est retiré pour éviter le dédoublement. La source est déduite des métadonnées, sinon du nom du site (`og:site_name`, sinon nom de domaine). À défaut de tout, le favori produit toujours une référence minimale (titre et site au minimum) — l'absence de données n'est jamais signalée comme une erreur.
