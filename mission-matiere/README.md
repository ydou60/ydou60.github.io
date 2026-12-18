# Mission Matière

Appli de révision pour le collège (6e) : cours en 3 phases, quiz, jeux éducatifs, voix, récompenses.
En ligne : https://ydou60.github.io/mission-matiere/

## Organisation des fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | La page (vide), qui charge les fichiers ci-dessous dans l'ordre |
| `css/app.css` | Tous les styles |
| `js/donnees.js` | Les cours intégrés (cours ajoutés par papa, leçons détaillées) |
| `js/base.js` | Sauvegarde, outils, voix, dessins, récompenses, accueil, notes |
| `js/jeux.js` | Les jeux : Mission Run / Turbo Mind, Gaming Universe, Squishy Lab, lecture des fiches par Google |
| `js/pages.js` | Cours, quiz, types de questions, ajout de cours, démarrage |
| `gu/` | Les images des 6 portails de jeux |
| `audio/` | Phrases enregistrées à l'avance (voix de secours, hors ligne) |

L'ordre de chargement compte : `donnees` → `base` → `jeux` → `pages` (c'est `pages.js` qui démarre l'appli).

## La voix

Ordre d'essai, du plus naturel au secours :
1. **Voix studio Google (Chirp 3 HD)** : la clé Google doit avoir l'API « Cloud Text-to-Speech » activée (1 million de caractères gratuits par mois).
2. **Voix Gemini** : mêmes voix, mais limite gratuite par jour très basse.
3. **Phrases enregistrées** (`audio/`), puis la voix du téléphone.

Chaque phrase n'est demandée qu'une fois, puis gardée sur le téléphone.

## Données

Tout est enregistré sur l'appareil (`localStorage` clé `mission-matiere-v1`, clips de voix dans IndexedDB `mm-voix`).
La clé Google est saisie dans l'espace parents et reste sur le téléphone.
