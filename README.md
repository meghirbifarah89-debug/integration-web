# formulaires : Chapitre 5, Les formulaires

## Lancer
```bash
npm install
npm start
```
Puis ouvrir http://localhost:3000

## Fichiers
| Fichier | Activité |
|---|---|
| `src/components/NomComplet.js` | Activité 1 (Input) : nom complet affiché sous le formulaire **et** dans une alerte |
| `src/components/Commentaire.js` | Activité 2 (Textarea) : commentaire affiché sous le bouton Envoyer |
| `src/components/Saveur.js` | Activité 3 (Select) : saveur préférée, *Noix de coco* par défaut |
| `src/components/Formulaire.js` | Application : un seul formulaire (nom, saveur, commentaire), données récupérées au clic sur Envoyer |
| `src/App.js` | Affiche les activités puis l'application |

## Principe : composant contrôlé
En HTML, `<input>`, `<textarea>` et `<select>` gèrent leur valeur eux-mêmes. En React, on crée une relation
bilatérale entre la valeur du champ et le **state** :
- `value={this.state.valeur}` : le champ affiche la valeur du state ;
- `onChange={this.handleChange}` : chaque frappe met à jour le state avec `setState` ;
- `onSubmit` + `event.preventDefault()` : on traite les données dans React au lieu de les envoyer au serveur.

Remarques :
- `<textarea>` utilise l'attribut `value` (comme `<input>`), pas un texte entre les balises.
- La valeur par défaut d'un `<select>` se met dans le state (`saveur: "coco"`), pas avec `selected`.
- Dans l'application, un seul `handleChange` gère tous les champs grâce à l'attribut `name` :
  `this.setState({ [name]: value })`.
