// Activité 1 : afficher le nom complet d'un utilisateur
//  1. affichage dans la page web (sous le formulaire)
//  2. affichage dans une alerte
import React from "react";

class NomComplet extends React.Component {
  constructor(props) {
    super(props);
    // Le state React devient la "source unique de vérité" du champ (composant contrôlé)
    this.state = { valeur: "", nomAffiche: "" };
  }

  // Appelée à chaque frappe : relation bilatérale entre le champ et le state
  handleChange = (event) => {
    this.setState({ valeur: event.target.value });
  };

  handleSubmit = (event) => {
    event.preventDefault(); // empêche le rechargement de la page (envoi au serveur)
    this.setState({ nomAffiche: this.state.valeur }); // 1. affichage dans la page
    alert("Nom_complet: " + this.state.valeur); // 2. affichage dans une alerte
  };

  render() {
    return (
      <div>
        <form onSubmit={this.handleSubmit}>
          <label>
            Nom complet:
            <input
              type="text"
              placeholder="Veuillez saisir votre nom complet"
              value={this.state.valeur}
              onChange={this.handleChange}
            />
          </label>
          <input type="submit" value="Afficher" />
        </form>
        <p className="resultat">{this.state.nomAffiche}</p>
      </div>
    );
  }
}

export default NomComplet;
