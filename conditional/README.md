# conditional : Chapitre 3, activités 1 à 3

## Lancer
```bash
npm install
npm start
```
Puis ouvrir http://localhost:3000

## Activités
- **Activité 1** (`src/components/Salutation.js`) : message selon l'heure système (`new Date().getHours()`).
  - avant 12 h : *Bonjour*
  - de 12 h à 18 h : *Bonne après midi*
  - à partir de 18 h : *Bonne nuit*
- **Activité 2** (même fichier) : style inline, police de 100 px, couleur selon le moment
  (matin `#04567F`, après-midi `#0914A3`, soir `#D90000`).
- **Activité 3** (`src/components/CaseCocher.js` + `src/App.css`) : composant fonctionnel `CaseCocher`,
  stylé avec les classes `css-liste` et `css-objet` du fichier source-css.txt.

## Création du projet (2e méthode du cours)
```bash
npm install -g create-react-app
create-react-app conditional
cd conditional
npm start
```

**npx ou npm ?** `npm` (Node Package Manager) installe les paquets. `npx` (Node Package eXecute) exécute un paquet
sans l'installer globalement : `npx create-react-app` utilise toujours la dernière version, sans problème de version ni de paquet inutile installé.
