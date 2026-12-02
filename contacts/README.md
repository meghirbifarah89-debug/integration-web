# contacts : Chapitre 3, exercice

Optimisation du code `exercice.txt` à l'aide de composants.

## Lancer
```bash
npm install
npm start
```
Puis ouvrir http://localhost:3000

## Comment optimiser le code ?
Le code de départ répète 4 fois le même bloc `<div className="contact-card">`. On crée :
1. un fichier de **données** `src/data.js` (tableau de contacts) ;
2. un **composant réutilisable** `ContactCard` qui reçoit un contact par `props` ;
3. une boucle `contacts.map(...)` dans `App` qui crée une carte par contact (avec `key`).

Pour ajouter un contact, il suffit d'ajouter un objet dans `data.js`.

## Fichiers
| Fichier | Rôle |
|---|---|
| `src/data.js` | Les 4 contacts |
| `src/components/fonctions/ContactCard.js` + `App.js` | Étape 1 : uniquement des fonctions |
| `src/components/ContactCard.js` | Étape 2 : `ContactCard` en classe |
| `src/App.js` | Étape 2 : `App` en classe (version utilisée) |
| `src/App.css` | Mise en forme : images de dimensions identiques (`height: 200px` + `object-fit: cover`) |

Remarque : placekitten.com ne fonctionne plus, les images viennent de loremflickr.com.

## Déposer sur GitHub
Créer un dépôt vide nommé `contacts` sur GitHub, puis dans ce dossier :
```bash
git init
git add .
git commit -m "Exercice chapitre 3 : contacts avec composants"
git branch -M main
git remote add origin https://github.com/TON_UTILISATEUR/contacts.git
git push -u origin main
```
