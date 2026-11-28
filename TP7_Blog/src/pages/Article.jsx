import { useParams, Link } from "react-router-dom";
import { articles, auteurs } from "../data/blog";

export default function Article() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div>
        <h2>Article introuvable</h2>
        <p>Aucun article ne correspond à « {slug} ».</p>
        <Link to="/articles">← Retour aux articles</Link>
      </div>
    );
  }

  const auteur = auteurs.find((a) => a.id === article.auteurId);

  return (
    <article>
      <h1>{article.titre}</h1>
      <p>
        Par <Link to={`/auteurs/${auteur.id}`}>{auteur.nom}</Link> — {article.date}
      </p>
      <p>{article.contenu}</p>
      <div>
        {article.tags.map((t) => (
          <Link key={t} to={`/tags/${t}`} className="tag">#{t}</Link>
        ))}
      </div>
    </article>
  );
}