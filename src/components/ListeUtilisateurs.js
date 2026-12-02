// Activité 3 : afficher une liste d'objets (même principe : map + key)
import { utilisateurs } from "../data";

function ListeUtilisateurs() {
  return (
    <ul>
      {utilisateurs.map((u) => (
        <li key={u.id}>
          <p>{u.nom}</p>
          <p>{u.email}</p>
          <p>{u.tel}</p>
        </li>
      ))}
    </ul>
  );
}

export default ListeUtilisateurs;
