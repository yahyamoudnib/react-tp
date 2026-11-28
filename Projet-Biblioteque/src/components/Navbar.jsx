import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { theme, basculer } = useTheme();

  return (
    <nav className="navbar">
      <strong>📚 BiblioApp</strong>
      <NavLink to="/" end>Tableau de bord</NavLink>
      <NavLink to="/livres" end>Catalogue</NavLink>
      <NavLink to="/livres/nouveau">Ajouter</NavLink>
      <button className="theme-btn" onClick={basculer}>
        {theme === "clair" ? "🌙 Sombre" : "☀️ Clair"}
      </button>
    </nav>
  );
}