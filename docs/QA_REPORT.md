# Recette V1

Environnement Cloud local, Node.js 24 et Chromium système. La recette Playwright utilise deux profils, Desktop Chrome et Pixel 7 émulé.

```sh
npm run build
npm run typecheck
CHROMIUM_PATH=/usr/bin/chromium MAISON_CAPTURES=/chemin/prive npm test
```

La suite vérifie les prix de référence et les limites de capacité, le rendu des pages publiques et l’absence de dépassement horizontal, la navigation, la recherche en carte, le kit hypothétique, le carnet, la conciergerie, les douze étapes du configurateur et la demande express. Le test de gestion contrôle l’accès anonyme, le rejet des requêtes invalides et d’une origine tierce, la référence et l’instantané persistés, les changements de statut, l’export CSV et le rejet d’une date bloquée.

L’archive de recette contient les captures desktop et mobile de l’accueil, de La Maison avec la frise, des quatre parcours de prestations, de la carte avec comparateur, du simulateur, du configurateur, du récapitulatif, de la réservation, de la galerie, du carnet et de la gestion. Les captures de navigation ouverte et de conciergerie sont mobiles. La section de portrait est représentée avec son visuel d’ambiance temporaire.

Les résultats portent sur Chromium et les jeux de données fictifs de la suite. Ils ne constituent pas une certification d’accessibilité ni une validation des exigences de production.

Résultat final dans le Cloud. Build de production et typage réussis. Les 14 tests ont réussi, sept par profil. L’espace de gestion répond 404 avec la configuration par défaut. Les vues principales ont aussi été inspectées à partir des captures.

## Vidéo, demandes et stockage PostgreSQL

Le build de production et les 20 tests Playwright sont passés avec SQLite, puis avec PostgreSQL 17 en conteneur local. Les deux séries couvrent la lecture manuelle du reel en mode mouvement réduit, les CTA vers les formulaires distincts, l’enregistrement d’un dossier après révision, le transfert d’une inspiration et le passage d’une date de la conciergerie au formulaire de réservation. La lecture automatique sans son a aussi été vérifiée sur ordinateur et mobile émulé.

Le déploiement Netlify et la connexion à une base de production restent à vérifier depuis le compte Netlify du projet.
