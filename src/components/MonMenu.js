import { Link, Outlet } from "react-router-dom";

const MonMenu = () => {
  return (
    <>
      <nav>
        <ul>
          <li>
            <Link to="/">Accueil</Link>
          </li>
          <li>
            <Link to="/apropos">Apropos</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </nav>

      {/* Ici s'affiche la page (route enfant) sélectionnée */}
      <Outlet />
    </>
  );
};

export default MonMenu;
