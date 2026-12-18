# L’École Facile

La leçon de l’enfant devient un jeu : cours clairs lus à voix haute, quiz, jeux éducatifs, suivi parent. Du CP à la 3e.

- Site vitrine : https://ydou60.github.io/ecole-facile/
- Appli : https://ydou60.github.io/ecole-facile/app/

## Organisation

| Chemin | Rôle |
|---|---|
| `index.html` | Site vitrine (présentation, jeux, tarifs, FAQ) |
| `mentions-legales.html`, `cgv.html`, `confidentialite.html` | Pages légales (champs « À COMPLÉTER » : SIRET, adresse, médiateur) |
| `app/index.html` | L’appli |
| `app/js/donnees.js` | Configuration de l’appli + cours de démonstration (écrit pour l’appli, aucun document tiers) |
| `app/js/base.js` | Sauvegarde, profils, outils, voix, dessins, récompenses, accueil |
| `app/js/jeux.js` | Jeux : Turbo Mind (Mission Run), Gaming Universe, Squishy Lab ; lecture des fiches par Google |
| `app/js/pages.js` | Cours, quiz, types de questions, ajout de leçons, profils enfants, premier lancement, démarrage |
| `app/css/app.css` | Styles |
| `app/js/compte.js` | Compte parent, sauvegarde en ligne, abonnement (actif quand l'adresse du serveur est renseignée) |
| `app/gu/` | Images des 6 jeux |
| `serveur/` | Le serveur Cloudflare (comptes, sauvegarde, IA, voix, plafonds, Stripe). Mise en ligne : `serveur/MISE-EN-LIGNE.md` |

Le même code sert aussi la **version famille** (`/mission-matiere/`), qui charge ses propres cours (`mission-matiere/js/donnees.js`, `famille.js`) avant le code commun.

## Feuille de route

1. ✅ Produit : code commun, profils enfants (3 max), premier lancement, cours de démo, site vitrine, pages légales.
2. ⏳ Design unique (fusion des anciennes couches de style).
3. ✅ Serveur Cloudflare écrit et testé : comptes parents, sauvegarde en ligne, clé Google côté serveur, plafonds. Reste : le mettre en ligne (MISE-EN-LIGNE.md).
4. ✅ Paiement Stripe écrit et testé : essai 7 jours, 9,99 €/mois ou 79 €/an, résiliation. Reste : créer le compte Stripe.
5. ⏳ Lancement : domaine, 10 familles test, vidéos TikTok. Puis 4 autres jeux, magasins d’applis.
