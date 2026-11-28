import { useState, useEffect } from "react";

export default function CountryList() {
  const [pays, setPays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [region, setRegion] = useState("africa");

  const [diaporama, setDiaporama] = useState(false);
  const [indexCourant, setIndexCourant] = useState(0);

  useEffect(() => {
    const controller = new AbortController(); 

    async function charger() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://restcountries.com/v3.1/region/${region}?fields=name,capital,population,flags`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("Région introuvable ou erreur serveur");
        const data = await res.json();
        setPays(data);
        setIndexCourant(0);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    charger();
    return () => controller.abort(); 
  }, [region]);

  useEffect(() => {
    document.title = `${pays.length} pays — ${region}`;
  }, [pays, region]);

  useEffect(() => {
    if (!diaporama || pays.length === 0) return;
    const id = setInterval(() => {
      setIndexCourant((i) => (i + 1) % pays.length);
    }, 3000);
    return () => clearInterval(id);
  }, [diaporama, pays]);

  const liste = diaporama ? pays.slice(indexCourant, indexCourant + 1) : pays;

  return (
    <div>
      <select value={region} onChange={(e) => setRegion(e.target.value)}>
        <option value="africa">Afrique</option>
        <option value="europe">Europe</option>
        <option value="asia">Asie</option>
        <option value="americas">Amériques</option>
        <option value="oceania">Océanie</option>
      </select>

      <button onClick={() => setDiaporama(!diaporama)}>
        {diaporama ? "Arrêter le diaporama" : "Mode diaporama"}
      </button>

      {loading && <p>Chargement…</p>}
      {error && <p className="erreur">Erreur : {error}</p>}

      {!loading && !error && (
        <div className="liste">
          {liste.map((p) => (
            <div className="card" key={p.name.common}>
              <img src={p.flags.png} alt={p.flags.alt || p.name.common} />
              <h3>{p.name.common}</h3>
              <p>Capitale : {p.capital?.[0] ?? "—"}</p>
              <p>Population : {p.population.toLocaleString("fr-FR")}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}