import { Link } from "react-router-dom";
import { articles } from "../data/blog";

export default function ListeArticles() {
  return (
    <div>
      <h1>Tous les articles</h1>
      {articles.map((a) => (
        <div className="carte" key={a.slug}>
          <h3><Link to={`/articles/${a.slug}`}>{a.titre}</Link></h3>
          <small>{a.date}</small>
        </div>
      ))}
    </div>
  );
}