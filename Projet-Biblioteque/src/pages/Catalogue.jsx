import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext";
import BookCard from "../components/BookCard";

export default function Catalogue() {
  const { livres, dispatch } = useLibrary();
  const navigate = useNavigate();

  const [recherche, setRecherche] = useState("");
  const [genre, setGenre] = useState("Tous");
  const [dispoSeulement, setDispoSeulement] = useState(false);

  const rechercheRef = useRef(null);

  useEffect(() => {
    document.title = "BiblioApp — Catalogue";
    rechercheRef.current.focus(); 
  }, []);

  const genres = useMemo(
    () => [...new Set(livres.map((l) => l.genre))],
    [livres]
  );

  const filtres = useMemo(() => {
    const q = recherche.trim().toLowerCase();
    return livres.filter(
      (l) =>
        (l.titre.toLowerCase().includes(q) || l.auteur.toLowerCase().includes(q)) &&
        (genre === "Tous" || l.genre === genre) &&
        (!dispoSeulement || l.disponible)
    );
  }, [livres, recherche, genre, dispoSeulement]);

  const handlePreter = useCallback(
    (id) => navigate(`/livres/${id}/preter`),
    [navigate]
  );

  const handleSupprimer = useCallback(
    (id, titre) => {
      if (window.confirm(`Supprimer « ${titre} » ?`)) {
        dispatch({ type: "SUPPRIMER_LIVRE", id });
        navigate("/livres", { state: { message: `Livre « ${titre} » supprimé` } });
      }
    },
    [dispatch, navigate]
  );

  return (
    <div>
      <h1>Catalogue ({filtres.length})</h1>

      <div className="filtres">
        <input
          ref={rechercheRef}
          placeholder="Rechercher titre ou auteur…"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="Tous">Tous les genres</option>
          {genres.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <label>
          <input
            type="checkbox"
            checked={dispoSeulement}
            onChange={(e) => setDispoSeulement(e.target.checked)}
          />
          Disponibles uniquement
        </label>
      </div>

      <div className="liste">
        {filtres.map((l) => (
          <BookCard
            key={l.id}
            livre={l}
            onPreter={handlePreter}
            onSupprimer={handleSupprimer}
          />
        ))}
      </div>
      {filtres.length === 0 && <p>Aucun livre trouvé.</p>}
    </div>
  );
}