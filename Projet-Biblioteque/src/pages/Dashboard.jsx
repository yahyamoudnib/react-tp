import { useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext";
import StatCard from "../components/StatCard";
import { estEnRetard } from "../utils/dates";

export default function Dashboard() {
  const { livres } = useLibrary();

  useEffect(() => {
    document.title = "BiblioApp — Tableau de bord";
  }, []);

  const stats = useMemo(() => {
    const pretes = livres.filter((l) => !l.disponible).length;

    const retards = livres.flatMap((l) =>
      l.prets
        .filter(estEnRetard)
        .map((p) => ({ id: l.id, titre: l.titre, ...p }))
    );

    // Genre le plus emprunté
    const compteur = {};
    livres.forEach((l) => {
      compteur[l.genre] = (compteur[l.genre] || 0) + l.prets.length;
    });
    const [genreTop, nb] =
      Object.entries(compteur).sort((a, b) => b[1] - a[1])[0] || [];

    return {
      total: livres.length,
      pretes,
      retards,
      genreTop: nb > 0 ? genreTop : "—",
    };
  }, [livres]);

  return (
    <div>
      <h1>Tableau de bord</h1>
      <div className="stats">
        <StatCard titre="Total des livres" valeur={stats.total} />
        <StatCard titre="Livres prêtés" valeur={stats.pretes} />
        <StatCard titre="Prêts en retard" valeur={stats.retards.length} alerte={stats.retards.length > 0} />
        <StatCard titre="Genre le plus emprunté" valeur={stats.genreTop} />
      </div>

      {stats.retards.length > 0 && (
        <>
          <h2>Prêts en retard</h2>
          <ul>
            {stats.retards.map((r, i) => (
              <li key={i} className="retard">
                <Link to={`/livres/${r.id}`}>{r.titre}</Link> — {r.eleve} (retour prévu le {r.dateRetourPrevue})
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}