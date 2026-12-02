// Activité 2 : zone de saisie de commentaire (nouveau composant)
// Le clic sur le bouton affiche le commentaire sous le bouton.
import React from "react";

class Commentaire extends React.Component {
  constructor(props) {
    super(props);
    this.state = { valeur: "", commentaireAffiche: "" };
  }

  handleChange = (event) => {
    this.setState({ valeur: event.target.value });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    this.setState({ commentaireAffiche: this.state.valeur });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <label>
          Commentaire
          <br />
          {/* En React, <textarea> utilise l'attribut value (comme <input>) */}
          <textarea rows="4" cols="35" value={this.state.valeur} onChange={this.handleChange} />
        </label>
        <br />
        <input type="submit" value="Envoyer" />
        <p className="resultat">{this.state.commentaireAffiche}</p>
      </form>
    );
  }
}

export default Commentaire;
