# Passation Maison ZH et WAi Lab

## Contenus et visuels

Placer le fichier officiel dans `public/media/brand/` et adapter `brand.logo` dans `lib/catalog.ts`. Contrôler le cadrage du logo et sa signature dans le header et le footer. Placer un portrait autorisé dans `public/media/founder/` et renseigner `portrait` dans `lib/media-manifest.json` avec son URL locale. La page La Maison affiche alors le portrait. Modifier le récit et la frise dans `lib/content.ts`.

Le [guide médias](MEDIA_MANAGEMENT.md) documente la sélection et les transformations. Remplacer les WebP de `public/media/` et mettre à jour le texte alternatif, la légende, la source, l’autorisation et le statut. Utiliser uniquement des photos autorisées pour présenter de véritables réalisations.

## Gestion et suite

Consulter les demandes dans `/admin`, rechercher par texte ou statut et ouvrir une fiche pour consulter l’instantané, ajouter des notes ou modifier la progression. Retirer ou ajouter une date bloquée et exporter les demandes depuis l’interface. Les menus se modifient dans le catalogue versionné.

Avant toute publication ultérieure, collecter les sources et validations décrites dans le registre des contenus. Prévoir un environnement de recette privé, une authentification de production, la rétention et des sauvegardes, puis un déploiement avec HTTPS et volume persistant. Configurer le domaine, les canoniques et le sitemap seulement après validation. La V2 pourra intégrer les modules éditorial et catalogue en back-office, un calendrier opérationnel, un suivi de consentement et des intégrations explicitement approuvées.
