# Architecture

- `app/` contient les routes, les métadonnées et les actions serveur de gestion.
- `components/` contient les composants éditoriaux et les parcours interactifs.
- `lib/catalog.ts` porte les prix, capacités, menus, inclusions et règles d’estimation.
- `lib/content.ts` porte le récit, les prestations et le manifeste média.
- `lib/request.ts` valide les données au serveur avec Zod.
- `lib/db.ts` initialise SQLite ou PostgreSQL et les tables de demandes, changements, dates et limitation de débit.

Les demandes sont créées avec une référence aléatoire et un instantané de calcul. Le formulaire ne déclenche aucune notification. Le carnet et le brouillon non nominatif sont conservés par le navigateur. Les dates bloquées sont contrôlées lors de la soumission.

Le back-office utilise HTTP Basic, un secret en variable d’environnement et une vérification serveur sur les lectures et actions. Le CSV est protégé et neutralise les valeurs interprétables comme formules. Pour un usage exposé, prévoir HTTPS, identité nominative, limitation de débit en frontal, journal d’accès, règles de rétention et sauvegardes. Les modèles légaux et les traitements de données doivent être validés avant publication.

Sur Netlify, les fonctions utilisent PostgreSQL. SQLite reste disponible pour le développement local. Le serveur refuse explicitement le stockage éphémère si PostgreSQL est requis et absent. Voir [Déploiement Netlify](DEPLOIEMENT_NETLIFY.md).
