import { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext";
import GenreBadge from "../components/GenreBadge";
import { estEnRetard } from "../utils/dates";

export default function FicheLivre() {
  const { id } = useParams();
  const { livres, dispatch } = useLibrary();
  const navigate = useNavigate();
  const livre = livres.find((l) => l.id === Number(id));

  useEffect(() => {
    document.title = livre ? `BiblioApp — ${livre.titre}` : "Livre introuvable";
  }, [livre]);

  if (!livre) {
    return (
      <div>
        <h2>Livre introuvable</h2>
        <Link to="/livres">← Retour au catalogue</Link>
      </div>
    );
  }

  const rendre = () => {
    dispatch({ type: "RENDRE", id: livre.id });
    navigate(`/livres/${livre.id}`, {
      state: { message: `« ${livre.titre} » a été rendu` },
    });
  };

  const supprimer = () => {
    if (window.confirm(`Supprimer « ${livre.titre} » ?`)) {
      dispatch({ type: "SUPPRIMER_LIVRE", id: livre.id });
      navigate("/livres", { state: { message: `Livre « ${livre.titre} » supprimé` } });
    }
  };

  return (
    <div>
      <button onClick={() => navigate(-1)}>← Retour</button>
      <h1>{livre.titre}</h1>
      <p>{livre.auteur} — {livre.annee}</p>
      <GenreBadge genre={livre.genre} />
      <p className={livre.disponible ? "dispo" : "indispo"}>
        {livre.disponible ? "Disponible" : "Actuellement prêté"}
      </p>

      <div>
        {livre.disponible ? (
          <button onClick={() => navigate(`/livres/${livre.id}/preter`)}>Prêter</button>
        ) : (
          <button onClick={rendre}>Rendre</button>
        )}
        <button className="danger" onClick={supprimer}>Supprimer</button>
      </div>

      <h2>Historique des prêts</h2>
      {livre.prets.length === 0 && <p>Aucun prêt pour le moment.</p>}
      <ul>
        {livre.prets.map((p, i) => (
          <li key={i} className={estEnRetard(p) ? "retard" : ""}>
            {p.eleve} — sorti le {p.dateSortie}, retour prévu le {p.dateRetourPrevue}{" "}
            {p.rendu ? "✅ rendu" : estEnRetard(p) ? "⚠️ en retard" : "⏳ en cours"}
          </li>
        ))}
      </ul>
    </div>
  );
}