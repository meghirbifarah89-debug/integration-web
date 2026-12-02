// Activité 1 : afficher la liste de fruits à partir du tableau Fruits
import { Fruits } from "../data";

function ListeFruits() {
  // map() crée un nouveau tableau : un <li> pour chaque fruit
  // Le fruit est unique dans le tableau, on peut donc l'utiliser comme clé.
  // Inspecter ? Sans l'attribut key, la console affiche l'avertissement :
  //   "Warning: Each child in a list should have a unique "key" prop."
  const listeFruits = Fruits.map((fruit) => <li key={fruit}>{fruit}</li>);

  return <ul>{listeFruits}</ul>;
}

export default ListeFruits;
