import { memo } from "react";
import { Link } from "react-router-dom";
import GenreBadge from "./GenreBadge";

function BookCard({ livre, onPreter, onSupprimer }) {
  console.log("render BookCard", livre.id);

  return (
    <div className="card">
      <h3><Link to={`/livres/${livre.id}`}>{livre.titre}</Link></h3>
      <p>{livre.auteur} ({livre.annee})</p>
      <GenreBadge genre={livre.genre} />
      <p className={livre.disponible ? "dispo" : "indispo"}>
        {livre.disponible ? "Disponible" : "Prêté"}
      </p>

      <button disabled={!livre.disponible} onClick={() => onPreter(livre.id)}>
        Prêter
      </button>
      <button className="danger" onClick={() => onSupprimer(livre.id, livre.titre)}>
        Supprimer
      </button>
    </div>
  );
}

export default memo(BookCard);