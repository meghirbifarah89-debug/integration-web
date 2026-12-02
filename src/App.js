import Salutation from "./components/Salutation";
import CaseCocher from "./components/CaseCocher";
// Remarque : le fichier CSS doit être importé dans App.js
import "./App.css";

function App() {
  return (
    <div>
      {/* Activités 1 et 2 */}
      <Salutation />

      {/* Activité 3 : remarque, l'attribut className est obligatoire (pas "class") */}
      <div className="css-liste">
        <CaseCocher />
        <CaseCocher />
        <CaseCocher />
        <CaseCocher />
      </div>
    </div>
  );
}

export default App;
