import { useParams, Link } from "react-router-dom";
import { articles, auteurs } from "../data/blog";

export default function Auteur() {
  const { id } = useParams();
  // useParams retourne une chaîne => on convertit en nombre pour comparer
  const auteur = auteurs.find((a) => a.id === Number(id));

  if (!auteur) {
    return (
      <div>
        <h2>Auteur introuvable</h2>
        <Link to="/articles">← Retour aux articles</Link>
      </div>
    );
  }

  const sesArticles = articles.filter((a) => a.auteurId === auteur.id);

  return (
    <div>
      <h1>{auteur.nom}</h1>
      <p>{auteur.bio}</p>
      <h2>Articles</h2>
      <ul>
        {sesArticles.map((a) => (
          <li key={a.slug}>
            <Link to={`/articles/${a.slug}`}>{a.titre}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}