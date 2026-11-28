import { useParams, Link } from "react-router-dom";
import { articles } from "../data/blog";

export default function Tag() {
  const { tag } = useParams();
  const resultats = articles.filter((a) => a.tags.includes(tag));

  return (
    <div>
      <h1>Tag : #{tag}</h1>
      {resultats.length === 0 && <p>Aucun article avec ce tag.</p>}
      <ul>
        {resultats.map((a) => (
          <li key={a.slug}>
            <Link to={`/articles/${a.slug}`}>{a.titre}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}