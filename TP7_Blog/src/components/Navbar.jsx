import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <strong>MonBlog</strong>
      <NavLink to="/" end>Accueil</NavLink>
      <NavLink to="/articles">Articles</NavLink>
    </nav>
  );
}