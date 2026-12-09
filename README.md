# Maison ZH · Site V1

Site événementiel Next.js/React en français. Développement local uniquement.

## Démarrage

Node.js 24 et npm sont nécessaires.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Ouvrir http://127.0.0.1:3000. Les demandes sont stockées dans `.data/maison.sqlite`. Pour utiliser un emplacement privé différent, définir `MAISON_DB_PATH` dans `.env.local` en suivant `.env.example`.

```sh
npm run typecheck
npm run build
CHROMIUM_PATH=/usr/bin/chromium npm test
```

Pour les tests sans Chromium système, installer Chromium depuis le runner Playwright puis omettre `CHROMIUM_PATH`. Les tests montent leur propre serveur et créent une base temporaire indépendante.

L’espace de gestion est désactivé par défaut. Pour le tester en local, définir `MAISON_ADMIN_USER` et un `MAISON_ADMIN_PASSWORD` unique d’au moins vingt caractères dans `.env.local`, redémarrer puis ouvrir `/admin`. L’application ne déclenche aucun email, SMS, message WhatsApp ni paiement.

## Déploiement

[Déployer sur Netlify avec PostgreSQL](docs/DEPLOIEMENT_NETLIFY.md). SQLite reste disponible pour le développement local.

## Guides

- [Architecture](docs/ARCHITECTURE.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Validation des contenus](docs/CONTENT_VALIDATION.md)
- [Gestion des menus](docs/MENU_MANAGEMENT.md)
- [Règles commerciales](docs/BUSINESS_RULES.md)
- [Conciergerie](docs/CHATBOT.md)
- [Recette](docs/QA_REPORT.md)
- [Passation](docs/HANDOVER.md)
