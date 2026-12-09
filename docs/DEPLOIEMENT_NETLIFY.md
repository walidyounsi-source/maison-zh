# Mettre Maison ZH en ligne sur Netlify

L’application complète utilise Next.js et des fonctions serveur. Netlify sert les pages et exécute les formulaires. PostgreSQL conserve les demandes, les références, les dates bloquées et l’historique de gestion entre les déploiements.

## 1. Créer la base

Créer une base PostgreSQL chez [Neon](https://console.neon.tech/) ou utiliser la base intégrée à Netlify si ton offre l’affiche. Pour Neon, ouvrir le projet, cliquer sur **Connect**, activer la connexion poolée et copier l’URL depuis le tableau de bord. Garder la vérification TLS fournie par le service et vérifier les limites de l’offre avant de valider une option payante.

Avec l’intégration Netlify, l’application accepte la variable `NETLIFY_DATABASE_URL`. Avec une base externe, utiliser `DATABASE_URL`. L’application initialise ses tables au premier accès.

## 2. Importer le dépôt

1. Dans [Netlify](https://app.netlify.com/), choisir **Add new project** ou **Add new site**, puis **Import from Git**.
2. Choisir **GitHub** et autoriser Netlify à lire uniquement le dépôt `walidyounsi-source/maison-zh`.
3. Choisir **site-v1** comme branche de production. Laisser le répertoire de base vide. Le fichier `netlify.toml` fixe `npm run build`, le dossier de publication `.next` et Node.js 24.
4. Si les variables ne sont pas proposées à l’import, ouvrir ensuite **Project configuration → Environment variables**, ajouter celles ci-dessous et relancer **Deploys → Trigger deploy**.

| Variable | Valeur |
| --- | --- |
| `DATABASE_URL` | URL PostgreSQL injectée comme secret. Omettre si `NETLIFY_DATABASE_URL` est déjà configurée par Netlify. |
| `MAISON_REQUIRE_POSTGRES` | `1`. Une configuration incomplète renverra une erreur claire au lieu d’enregistrer sur un disque temporaire. |
| `MAISON_ADMIN_USER` | Identifiant choisi pour l’équipe Maison ZH. |
| `MAISON_ADMIN_PASSWORD` | Mot de passe fort, unique, d’au moins 20 caractères. |

Saisir les secrets dans Netlify avec un accès pour les fonctions de production. Les variables de gestion ne sont nécessaires qu’aux administrateurs. Les visiteurs peuvent parcourir le site et soumettre une demande sans compte.

## 3. Vérifier la mise en ligne

1. Dans **Deploys**, attendre la réussite du déploiement. L’adresse Netlify se termine par `.netlify.app`.
2. Ajouter `/api/health` à l’adresse. La réponse attendue est `{"status":"ok"}`. Un HTTP 503 indique que le serveur ne peut pas se connecter à la base ou créer les tables.
3. Depuis **Contact**, envoyer une demande clairement identifiée comme test avec des données fictives. Vérifier la référence affichée et le dossier dans `/admin`.
4. Vérifier que le dossier est toujours présent après un redéploiement et traiter ou archiver la demande test dans la gestion.

Le site enregistre les demandes et fournit leur référence. L’équipe les consulte dans la gestion. Les notifications par email et les paiements requièrent une intégration distincte. L’acompte et la confirmation de réservation restent soumis à la validation de la Maison. Avant l’ouverture commerciale, faire valider les mentions légales et les informations de confidentialité par Maison ZH.
