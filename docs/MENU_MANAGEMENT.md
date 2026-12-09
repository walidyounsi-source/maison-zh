# Gestion du catalogue

Sur la branche de travail, ouvrir `lib/catalog.ts` et ajuster les entrées, plats, desserts, accompagnements ou animations. Les cartes utilisent ce fichier et permettent recherche, navigation par catégorie, favoris, comparaison et impression.

1. Saisir les tarifs en centimes et vérifier les règles de compatibilité dans `estimate`.
2. Mettre à jour la version `version` et consigner la date, la source et le statut dans `CONTENT_VALIDATION.md` et le commit.
3. Mettre à jour les inclusions et les capacités dans le même module.
4. Si une nouvelle formule est ajoutée, adapter les choix validés par `lib/request.ts`, les liens et les tests.
5. Contrôler la carte en local, exécuter `npm run build` et `npm test`.

Les nouvelles demandes utilisent la nouvelle version. Les demandes existantes conservent leur instantané en base. Les menus et contenus se modifient dans les fichiers versionnés. L’interface de gestion traite les demandes et les dates.
