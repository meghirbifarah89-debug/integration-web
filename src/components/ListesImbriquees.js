// Application : imbriquer deux listes
// Remarque : map(liste, index) est utilisée en cas d'absence d'id stable.
// Les "listes" n'ont pas d'identifiant : on utilise leur index (0, 1) comme clé.
import { utilisateurs } from "../data";

// Deux listes (ici avec les mêmes utilisateurs, comme sur la diapo)
const listes = [utilisateurs, utilisateurs];

function ListesImbriquees() {
  return (
    <div>
      {/* 1re boucle : les listes (clé = index) */}
      {listes.map((liste, index) => (
        <div key={index}>
          <h3>Liste num {index}</h3>
          <ul style={{ listStyleType: "circle" }}>
            {/* 2e boucle imbriquée : les utilisateurs de la liste (clé = id) */}
            {liste.map((u) => (
              <li key={u.id}>
                {u.id}
                <br />
                {u.nom}
                <br />
                {u.email}
                <br />
                {u.tel}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default ListesImbriquees;
