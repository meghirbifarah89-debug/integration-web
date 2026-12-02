// Étape 2 de l'exercice : la fonction ContactCard transformée en classe
// (classe ES6 qui étend React.Component, méthode render(), props -> this.props)
import React from "react";

class ContactCard extends React.Component {
  render() {
    const { img, nom, tel, email } = this.props.contact;
    return (
      <div className="contact-card">
        <img src={img} alt={nom} />
        <h3>{nom}</h3>
        <p>Phone: {tel}</p>
        <p>Email: {email}</p>
      </div>
    );
  }
}

export default ContactCard;
