import { Link } from "react-router-dom";
import { articles } from "../data/blog";

export default function Accueil() {
  // 3 derniers articles (triés par date décroissante)
  const derniers = [...articles]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <div>
      <h1>Bienvenue sur MonBlog</h1>
      <h2>Derniers articles</h2>
      {derniers.map((a) => (
        <div className="carte" key={a.slug}>
          <h3><Link to={`/articles/${a.slug}`}>{a.titre}</Link></h3>
          <small>{a.date}</small>
        </div>
      ))}
    </div>
  );
}