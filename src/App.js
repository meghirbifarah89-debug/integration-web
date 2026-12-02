import NomComplet from "./components/NomComplet";
import Commentaire from "./components/Commentaire";
import Saveur from "./components/Saveur";
import Formulaire from "./components/Formulaire";
import "./App.css";

function App() {
  return (
    <div className="App">
      <section>
        <h2>Activités 1, 2 et 3</h2>
        {/* Activité 1 */}
        <NomComplet />
        {/* Activité 2 : nouveau composant ajouté à la 1re activité */}
        <Commentaire />
        {/* Activité 3 : nouveau composant ajouté à la 2e activité */}
        <Saveur />
      </section>

      <section>
        <h2>Application : un seul composant formulaire</h2>
        <Formulaire />
      </section>
    </div>
  );
}

export default App;
