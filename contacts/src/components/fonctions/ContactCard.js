// Étape 1 de l'exercice : version avec UNIQUEMENT des fonctions
// Un seul composant réutilisable remplace les 4 blocs <div className="contact-card"> copiés-collés.

function ContactCard(props) {
  return (
    <div className="contact-card">
      <img src={props.contact.img} alt={props.contact.nom} />
      <h3>{props.contact.nom}</h3>
      <p>Phone: {props.contact.tel}</p>
      <p>Email: {props.contact.email}</p>
    </div>
  );
}

export default ContactCard;
