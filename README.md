# listes-cles : Chapitre 4, Listes et clés

## Lancer
```bash
npm install
npm start
```
Puis ouvrir http://localhost:3000

## Fichiers
| Fichier | Activité |
|---|---|
| `src/data.js` | Les données : `Fruits`, `films`, `utilisateurs` |
| `src/components/ListeFruits.js` | Activité 1 : liste de fruits avec `map()` |
| `src/components/ListeFilms.js` | Activité 2 : liste des films avec clé (`key={film.id}`) |
| `src/components/ListeUtilisateurs.js` | Activité 3 : liste d'objets (nom, email, téléphone) |
| `src/components/ListesImbriquees.js` | Application : deux listes imbriquées, `map((liste, index) => ...)` |
| `src/App.js` | Affiche les 4 parties + le rappel `map()` dans la console |

## Réponses
**Rappel map() :** `[1, 4, 9, 16].map(x => x * 2)` donne `[2, 8, 18, 32]` (visible dans la console, F12).

**Activité 1, inspecter ?** Si on oublie l'attribut `key`, la console affiche :
`Warning: Each child in a list should have a unique "key" prop.`
React a besoin d'une clé pour savoir quel élément a changé, a été ajouté ou supprimé.

**Constatations (activité 2) :**
- on itère sur le tableau de films avec `map()` ;
- on retourne un `<li>` pour chaque élément du tableau ;
- chaque `<li>` reçoit une clé unique (`key={film.id}`) qui lui donne une identité stable.

**Activité 3 :** même principe d'affichage de liste avec clé, mais chaque élément est un objet.

**Application :** deux `map()` imbriqués. Les listes n'ont pas d'identifiant stable, on utilise donc
l'`index` comme clé (`map((liste, index) => ...)`). Les utilisateurs, eux, gardent leur `id` comme clé.
