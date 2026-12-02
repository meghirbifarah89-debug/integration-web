// Application : un seul composant formulaire qui récupère toutes les données
// saisies par l'utilisateur quand il clique sur "Envoyer".
import React from "react";

const SAVEURS = {
  pamplemousse: "Pamplemousse",
  coco: "Noix de coco",
  mangue: "Mangue",
};

class Formulaire extends React.Component {
  constructor(props) {
    super(props);
    // Un seul state pour tous les champs
    this.state = {
      nomComplet: "",
      saveur: "coco", // Noix de coco par défaut
      commentaire: "",
      envoye: null, // données récupérées après le clic sur Envoyer
    };
  }

  // Un seul gestionnaire pour tous les champs : on utilise l'attribut "name"
  // de l'élément pour savoir quelle propriété du state modifier.
  handleChange = (event) => {
    const { name, value } = event.target;
    this.setState({ [name]: value });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    const { nomComplet, saveur, commentaire } = this.state;
    const donnees = { nomComplet, saveur: SAVEURS[saveur], commentaire };
    this.setState({ envoye: donnees });
    alert(
      "Nom complet: " + donnees.nomComplet +
      "\nSaveur préférée: " + donnees.saveur +
      "\nCommentaire: " + donnees.commentaire
    );
  };

  render() {
    const { nomComplet, saveur, commentaire, envoye } = this.state;
    return (
      <div className="formulaire">
        <form onSubmit={this.handleSubmit}>
          <p>
            <label>
              Nom complet:{" "}
              <input type="text" name="nomComplet" value={nomComplet} onChange={this.handleChange} />
            </label>
          </p>
          <p>
            <label>
              Choisissez votre saveur préférée:{" "}
              <select name="saveur" value={saveur} onChange={this.handleChange}>
                {Object.entries(SAVEURS).map(([valeur, texte]) => (
                  <option key={valeur} value={valeur}>
                    {texte}
                  </option>
                ))}
              </select>
            </label>
          </p>
          <p>
            <label>
              Commentaire{" "}
              <textarea name="commentaire" value={commentaire} onChange={this.handleChange} />
            </label>
          </p>
          <input type="submit" value="Envoyer" />
        </form>

        {envoye && (
          <div className="resume">
            <strong>Données envoyées :</strong>
            <ul>
              <li>Nom complet : {envoye.nomComplet}</li>
              <li>Saveur préférée : {envoye.saveur}</li>
              <li>Commentaire : {envoye.commentaire}</li>
            </ul>
          </div>
        )}
      </div>
    );
  }
}

export default Formulaire;
