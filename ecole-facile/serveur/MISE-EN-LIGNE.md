# L'École Facile : mettre le serveur en ligne (à faire avec Claude Code, sur ton PC)

Copie ce fichier dans Claude Code et dis : « Lis MISE-EN-LIGNE.md et fais-le avec moi, étape par étape. Ne touche à rien d'autre dans le dépôt. »

> Règles pour Claude Code : ne jamais écrire une clé secrète dans un fichier du dépôt ; les secrets passent uniquement par `npx wrangler secret put`. Ne pas toucher aux dossiers `mission-matiere`, `coach-warrior`, `prof`, ni au site SpeakUp à la racine.

## 1. Cloudflare (10 minutes)
Dans le dossier `ecole-facile/serveur` :
1. `npm install`
2. `npx wrangler login` (une page s'ouvre : connecte-toi au compte Cloudflare, celui de Coach Warrior convient).
3. `npx wrangler d1 create ecole-facile` → copie le `database_id` affiché dans `wrangler.toml` (ligne `database_id`).
4. `npm run base:creer` (crée les tables).
5. `npx wrangler r2 bucket create ecole-facile-voix` (Cloudflare peut demander d'activer R2 : c'est gratuit jusqu'à 10 Go).
6. `npx wrangler deploy` → note l'adresse affichée, du type `https://ecole-facile.TON-COMPTE.workers.dev`.
7. Vérifie : ouvre `https://ecole-facile.TON-COMPTE.workers.dev/api/sante` → doit afficher `{"ok":true}`.

## 2. Google (5 minutes)
Sur console.cloud.google.com, dans le projet de ta clé :
1. Active **Generative Language API** et **Cloud Text-to-Speech API**.
2. Active la facturation et crée une **alerte de budget** (par exemple 20 € par mois).
3. Crée une **nouvelle clé** réservée au serveur (Identifiants → Créer une clé API → restreindre aux 2 API ci-dessus).
4. `npx wrangler secret put GOOGLE_KEY` puis colle la clé (elle ne s'affiche pas, c'est normal).

## 3. Stripe (20 minutes, commencer en mode Test)
1. Crée ton compte sur stripe.com (SIRET, IBAN, pièce d'identité).
2. Produits → Ajouter : « L'École Facile » avec **2 prix récurrents en EUR** : 9,99 € par mois et 79 € par an.
   Copie les 2 identifiants `price_…` dans `wrangler.toml` (`PRIX_MENSUEL`, `PRIX_ANNUEL`).
3. Développeurs → Clés API → copie la **clé secrète** → `npx wrangler secret put STRIPE_SECRET`.
4. Développeurs → Webhooks → Ajouter un endpoint : `https://ecole-facile.TON-COMPTE.workers.dev/api/stripe`
   avec les événements `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`.
   Copie le « secret de signature » `whsec_…` → `npx wrangler secret put STRIPE_WEBHOOK`.
5. Paramètres → Portail client : active « Annuler l'abonnement » et « Mettre à jour le moyen de paiement ».
6. `npx wrangler deploy` (pour prendre les prix en compte).

## 4. Brancher l'appli
Dans `ecole-facile/app/js/donnees.js`, remplace `|| ''` à la fin de la ligne `api:` par l'adresse du serveur :
`|| 'https://ecole-facile.TON-COMPTE.workers.dev/api' }`
Puis publie (commit + push). L'appli demande alors un compte parent, sauvegarde en ligne et propose l'abonnement.

## 5. Tester avant d'ouvrir
1. Crée un compte, un enfant, ajoute une leçon en photo, écoute la voix.
2. Paye avec la carte de test Stripe `4242 4242 4242 4242` (date future, n'importe quel code) → « Mon abonnement » doit afficher « actif ».
3. Résilie depuis l'espace parents → doit afficher « Résilié : accès jusqu'au … ».
4. Quand tout marche : refais l'étape 3 en mode **Live** (nouvelles clés, nouveaux prix, nouveau webhook).

## Ce que fait le serveur
- Comptes parents (e-mail + mot de passe chiffré), sessions de 60 jours, anti-rafale.
- Sauvegarde en ligne de la famille (profils, progression, leçons) : on retrouve tout sur un autre appareil.
- Lecture des leçons par l'IA et voix, avec la clé Google gardée sur le serveur.
- Voix fabriquée une seule fois puis gardée pour tous les abonnés (stockage R2).
- Plafonds par famille et par mois : 30 leçons, 400 appels IA, 120 000 caractères en voix studio (au-delà, voix standard).
- Essai gratuit de 7 jours, puis abonnement Stripe (les jours d'essai restants sont offerts au moment du paiement).
- Suppression complète du compte (RGPD) depuis l'espace parents.

Tests automatiques : `npm run dev` dans un terminal, `node tests/mock.mjs` dans un autre (faux Google et faux Stripe), puis `npm test` → 29 vérifications.
