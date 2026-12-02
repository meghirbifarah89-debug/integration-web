# Chapitre 2 : Les fondamentaux de React JS (corrigé des activités)

React est inclus par CDN (React 17 + Babel), comme dans le cours : il n'y a rien à installer.

## Lancer

- Ouvrir `index.html` dans le navigateur (connexion Internet nécessaire pour le CDN),
- ou, mieux, avec l'extension **Live Server** de VS Code : clic droit sur `index.html` > *Open with Live Server*.

## Fichiers

| Fichier | Activité |
|---|---|
| `activite1.html` | Afficher un message de bienvenue (`ReactDOM.render`) |
| `activite2.html` | Message d'accueil avec JSX et `accueilEtudiant(apprenant)` |
| `activite3_composant.html` | Réécrire l'activité 2 avec un composant (classe et fonction) |
| `activite3_fonction_en_classe.html` | Transformer la fonction `Bienvenue` en classe |
| `activite4_state.html` | Message de bienvenue sans état (Stateless) et avec état (Stateful) |
| `activite5_event_fonction.html` | Événement `onClick` dans un composant fonction (console) |
| `activite6_event_classe.html` | Événement `onClick` dans un composant classe (console) |
| `activite7_state_event.html` | Inscription : `setState` au clic |
| `activite8_cloches.html` | Les deux cloches au passage de la souris (`onMouseOver`) |
| `images/` | Cloche grise et cloche qui sonne |

## Réponses aux questions du cours

**Ce message est le rendu de quel élément ? (activité 1)**
De l'élément React `const element = <strong>Bienvenue à tous</strong>;`, rendu dans la `div` racine `#root`.

**Quelle est la différence entre une fonction et un composant ? (diapo 9)**
Une fonction JavaScript classique (comme `accueilEtudiant`) s'appelle avec `nom()` et peut renvoyer n'importe quelle valeur.
Un composant (comme `Bienvenue`) commence par une **majuscule**, reçoit un seul paramètre `props`, **renvoie un élément React (JSX)** et s'utilise comme une balise : `<Bienvenue prenom="Foulen" />`.

**Que remarquez-vous ? (fonction transformée en classe)**
Le résultat affiché est identique. La classe doit avoir une méthode `render()` et utilise `this.props` au lieu de `props`.

**Activité 4 : sans et avec état**
- Sans état : `T'es le bienvenue Foulen Ben Foulen!` (la prop est affichée telle quelle).
- Avec état : `Bonjour Foulen!` (le constructeur extrait le prénom et le stocke dans `this.state`).

**Activités 5 et 6 : état de la console**
Sans `onClick`, rien n'apparaît. Avec `onClick={clickHandler}` (ou `onClick={this.clickHandler}` dans une classe), chaque clic affiche `Bouton cliqué`.
Attention : `onClick={clickHandler()}` est faux, car la fonction serait appelée au chargement au lieu du clic.

**Pourquoi une fonction fléchée pour `Changement` ? (activité 7)**
Une fonction fléchée garde le `this` du composant. Avec une méthode normale, `this` vaut `undefined` au moment du clic et `this.setState` provoque une erreur (sauf si on écrit `this.Changement = this.Changement.bind(this)` dans le constructeur).

## Corrections apportées au code des diapos

- Activité 2 : il manquait l'espace entre le nom et le prénom (`' '`).
- Diapo 8 : `document.getElementById('1')` remplacé par `document.getElementById('root')`.
- Activité 6 : dans une classe, une méthode s'écrit **sans** le mot-clé `function` (`clickHandler() { ... }`).
- Activités 7 et 8 : `fontStyle: "bold"` n'a pas d'effet en CSS, remplacé par `fontWeight: "bold"`.
