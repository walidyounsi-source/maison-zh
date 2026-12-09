# Sélection et optimisation des médias

## Sources et choix éditoriaux

Inventaire réalisé sur `origin/main` au commit `e364d71`. Le chemin réel dans Git est `maison-zh/references:/`, avec des deux-points dans les noms des sous-dossiers. Les originaux ont été lus depuis une copie temporaire de l’arbre Git.

| Section | Sélection |
| --- | --- |
| Accueil | Dressage sur assiettes noires pour l’ouverture, pièces cocktail et buffet fleuri pour les deux parcours, portrait de Zahra pour la présentation. |
| La Maison | Portrait original et brunch en regard de la chronologie. La photo du brunch illustre le format, sans attribution à une édition précise. |
| Entreprises | Équipe et buffet aux visages déjà floutés dans la capture source, sans attribution à un client ou à un type de contrat. |
| Événements privés | Buffet fleuri et détails de présentation. |
| Mariages | Cadre de pâtisseries doré, présenté comme inspiration de mise en scène. |
| Chef à domicile | Geste de préparation avec le tablier Maison ZH, sans attribution à une prestation précise. |
| Gastronomie marocaine | Illustration existante, signalée comme telle. Aucun visuel fourni ne permet d’identifier de façon fiable un plat marocain présenté sur cette page. |
| La Carte | Détail de table sucrée, sans modifier les menus HTML ni présenter les anciennes cartes comme tarifs actuels. |
| Réalisations | Neuf visuels et un reel de Noël avec sa propre affiche et lecture au choix. |

Douze captures ont été examinées. Aucune n’est identique octet pour octet. Deux angles supplémentaires du buffet fleuri ont été écartés pour éviter les répétitions. La capture des confiseries claires a été écartée au profit de la table sucrée, qui situe mieux les pièces dans leur ensemble. Les anciennes cartes restent des références.

Le reel vertical ouvre le site, muet et en boucle. Sur ordinateur, il occupe le côté droit du premier écran. Sur mobile, il remplit l’arrière-plan. Le poster apparaît avant la lecture et reste affiché lorsque l’autoplay est bloqué ou lorsque la réduction des animations ou des données est demandée. Un contrôle permet de lire ou mettre en pause. Le reel reste aussi accessible dans les réalisations.

## Fichiers web

`lib/media-manifest.json` associe chaque nouveau média à son fichier source, ses dimensions, ses retouches et son statut d’autorisation. Les captures Instagram sont référencées en tant que telles. La validation des droits de republication des photos et du reel reste à obtenir avant publication.

- `public/media/hero/` pour le dressage d’accueil.
- `public/media/receptions/` et `public/media/gastronomie/` pour les photos WebP.
- `public/media/founder/` et `public/media/brand/` pour le portrait et le logo.
- `public/media/video/` pour le MP4 H.264 sans piste audio et son affiche WebP.

Les captures ont été recadrées de 4 px à chaque bord, redimensionnées au besoin sans agrandissement, puis converties avec Sharp. Le portrait original a reçu une légère hausse de luminosité et une baisse de saturation. Les transformations ne modifient pas les personnes ou les plats. Le composant `Picture` transmet les tailles d’affichage à Next Image pour servir des variantes adaptées au viewport. Les images historiques restent disponibles pour les carnets déjà enregistrés.

La vidéo conserve le ratio 9:16, sa définition de 720 × 1280 et sa cadence de 30 images par seconde. Elle utilise `preload="none"`, des commandes natives et une affiche prévue pour le chargement initial. La lecture se lance sur action de l’utilisateur. Les sources restent dans Git et les dérivés web se trouvent dans `public/media/`.

## Ajouter ou remplacer un média

1. Vérifier la source et les droits. Pour une capture, choisir un cadrage qui exclut l’interface et préserve le sujet.
2. Enregistrer un dérivé sans métadonnées inutiles, sans agrandir la source, dans le dossier de sa catégorie.
3. Déclarer le chemin, le point focal, le texte alternatif, la légende et les dimensions dans le manifeste. Conserver l’identifiant si le média représente toujours la même image, pour les anciens favoris.
4. Si nécessaire, changer l’identifiant utilisé dans la page ou les prestations de `lib/content.ts`. Contrôler le cadrage sur téléphone et ordinateur.
