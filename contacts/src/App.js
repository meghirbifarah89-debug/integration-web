// Version finale : composants en classes
import React from "react";
import ContactCard from "./components/ContactCard";
import contacts from "./data";
import "./App.css";

class App extends React.Component {
  render() {
    return (
      <div>
        <h1 className="titre">Mes contacts</h1>
        <div className="contacts">
          {/* map() crée une ContactCard par contact ; key est obligatoire dans une liste */}
          {contacts.map((contact) => (
            <ContactCard key={contact.id} contact={contact} />
          ))}
        </div>
      </div>
    );
  }
}

export default App;
