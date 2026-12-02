// Activité 3 : choisir sa saveur préférée (nouveau composant)
// La noix de coco est la saveur sélectionnée par défaut.
import React from "react";

class Saveur extends React.Component {
  constructor(props) {
    super(props);
    // En React, la valeur par défaut du <select> se met dans le state
    // (et non avec l'attribut selected sur <option>)
    this.state = { valeur: "coco", saveurChoisie: "" };
  }

  handleChange = (event) => {
    this.setState({ valeur: event.target.value });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    // On récupère le texte de l'option choisie (ex. "Noix de coco")
    const texte = event.target.saveur.selectedOptions[0].text;
    this.setState({ saveurChoisie: texte });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <label>
          Choisissez votre saveur préférée:
          <br />
          <br />
          <select name="saveur" value={this.state.valeur} onChange={this.handleChange}>
            <option value="pamplemousse">Pamplemousse</option>
            <option value="coco">Noix de coco</option>
            <option value="mangue">Mangue</option>
          </select>
        </label>
        <input type="submit" value="Choisir" />
        {this.state.saveurChoisie && (
          <p className="resultat">Votre saveur préférée est : {this.state.saveurChoisie}</p>
        )}
      </form>
    );
  }
}

export default Saveur;
