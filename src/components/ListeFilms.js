// Activité 2 : rendre une liste avec clé (chaque film a son propre identifiant)
import { films } from "../data";

function ListeFilms() {
  return (
    <ul>
      {/* On itère sur le tableau avec map() et on retourne un <li> par film.
          La clé (key) donne à chaque élément une identité stable. */}
      {films.map((film) => (
        <li key={film.id}>{film.titre}</li>
      ))}
    </ul>
  );
}

export default ListeFilms;
