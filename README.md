# Portfolio de Kays Houssoy — BTS SIO option SISR

## Ouvrir le projet
1. Décompressez le dossier.
2. Ouvrez Visual Studio Code.
3. Cliquez sur **Fichier > Ouvrir le dossier** et sélectionnez `portfolio_kays_houssoy`.
4. Ouvrez `index.html` dans un navigateur. Vous pouvez aussi utiliser l'extension **Live Server** dans VS Code.

## Rôle des fichiers
- `index.html` : contenu du portfolio et structure des 8 onglets.
- `style.css` : couleurs, mise en page, typographie et adaptation aux téléphones.
- `script.js` : navigation entre les onglets et ouverture du menu mobile.
- `cv-kays-houssoy.pdf` : le CV PDF fourni, déjà intégré à la racine du dossier.
- `images/` : photos ou illustrations éventuelles.
- `captures/` : captures d'écran servant de preuves pour les fiches E5.

## Fonctionnement du menu
Chaque bouton de navigation possède un attribut `data-onglet` dont la valeur correspond à l'identifiant (`id`) d'une section dans `index.html`. Par exemple, le bouton `data-onglet="accueil"` affiche la section `id="accueil"`. Le fichier `script.js` écoute les clics, masque les autres sections et affiche celle qui correspond.

## Ajouter un article de veille
Dans la section `id="veille"` de `index.html`, dupliquez une carte `<article class="veille-card">`. Remplacez son titre, sa source, sa date, son lien, son résumé et l'intérêt pour un technicien SIO. Classez les trois articles du plus récent au plus ancien. Utilisez des articles réellement lus et datés de moins d'un mois, conformément au guide de travail.

## Ajouter une capture
Enregistrez l'image dans `captures/`, puis insérez dans la fiche concernée une balise image, par exemple :
`<img src="captures/ma-capture.png" alt="Capture de mon travail">`

## Mettre à jour le CV
Ajoutez votre CV PDF dans le dossier principal et nommez-le exactement `cv-kays-houssoy.pdf`. Le bouton de la rubrique CV pointera alors vers ce fichier.

## Publication
Le site n'est pas encore publié. Une fois le contenu vérifié, vous pourrez le mettre en ligne avec GitHub Pages ou un hébergeur choisi avec votre enseignant. N'indiquez une URL publique dans le portfolio qu'après publication et vérification.

## À compléter avant le rendu
- Compléter le parcours scolaire antérieur.
- Vérifier les informations du stage Franprix (janvier 2023, Drancy) et de l'expérience à la mairie du Blanc-Mesnil (juillet 2026).
- Ajouter le tableau officiel des 6 compétences du Bloc 1.
- Compléter la deuxième fiche E5 à partir d'un TP réellement effectué.
- Décrire une réalisation E6 réelle ou en cours.
- Configurer Google Alerts, ajouter une capture et rédiger trois articles récents réellement lus.
- Ajouter les captures de preuves.
- Ajouter les liens LinkedIn/GitHub si disponibles.
- Tester les 8 onglets, les liens et l'affichage mobile.
