// Étape 1 de l'exercice : App avec UNIQUEMENT des fonctions
// (pour l'utiliser, remplacer l'import dans src/index.js par "./components/fonctions/App")
import ContactCard from "./ContactCard";
import contacts from "../../data";
import "../../App.css";

function App() {
  return (
    <div className="contacts">
      {contacts.map((contact) => (
        <ContactCard key={contact.id} contact={contact} />
      ))}
    </div>
  );
}

export default App;
