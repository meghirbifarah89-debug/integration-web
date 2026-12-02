import ListeFruits from "./components/ListeFruits";
import ListeFilms from "./components/ListeFilms";
import ListeUtilisateurs from "./components/ListeUtilisateurs";
import ListesImbriquees from "./components/ListesImbriquees";
import "./App.css";

// Rappel : map() crée un nouveau tableau avec le résultat de la fonction
const array1 = [1, 4, 9, 16];
const map1 = array1.map((x) => x * 2);
console.log(map1); // résultat attendu : [2, 8, 18, 32]

function App() {
  return (
    <div className="App">
      <section>
        <h2>Activité 1 : liste de fruits</h2>
        <ListeFruits />
      </section>

      <section>
        <h2>Activité 2 : liste des films avec clé</h2>
        <ListeFilms />
      </section>

      <section>
        <h2>Activité 3 : liste des utilisateurs</h2>
        <ListeUtilisateurs />
      </section>

      <section>
        <h2>Application : deux listes imbriquées</h2>
        <ListesImbriquees />
      </section>
    </div>
  );
}

export default App;
