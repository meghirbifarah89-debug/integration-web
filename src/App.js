import { Routes, Route } from "react-router-dom";
import MonMenu from "./components/MonMenu";
import Accueil from "./pages/Accueil";
import Apropos from "./pages/Apropos";
import Contact from "./pages/Contact";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Routes>
        {/* Route parente : le menu est toujours affiché */}
        <Route path="/" element={<MonMenu />}>
          {/* Routes enfants : affichées à la place de <Outlet /> */}
          <Route index element={<Accueil />} />
          <Route path="apropos" element={<Apropos />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
