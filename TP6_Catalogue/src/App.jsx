import { useState, useMemo, useCallback } from "react";
import { produits, categories } from "./data/produits";
import ProductRow from "./components/ProductRow";
import "./App.css";

export default function App() {
  const [categorie, setCategorie] = useState("Toutes");
  const [prixMax, setPrixMax] = useState(5000);
  const [enStock, setEnStock] = useState(false);
  const [compact, setCompact] = useState(false); 
  const [favoris, setFavoris] = useState({}); 

  const filtres = useMemo(() => {
    console.time("filtrage");
    const resultat = produits.filter(
      (p) =>
        (categorie === "Toutes" || p.categorie === categorie) &&
        p.prix <= prixMax &&
        (!enStock || p.stock > 0)
    );
    console.timeEnd("filtrage");
    return resultat;
  }, [categorie, prixMax, enStock]);

  const stats = useMemo(() => {
    if (filtres.length === 0) return { moyenne: 0, max: null, valeurStock: 0 };
    const total = filtres.reduce((s, p) => s + p.prix, 0);
    const max = filtres.reduce((m, p) => (p.prix > m.prix ? p : m));
    const valeurStock = filtres.reduce((s, p) => s + p.prix * p.stock, 0);
    return { moyenne: total / filtres.length, max, valeurStock };
  }, [filtres]);

  const onToggleFavori = useCallback((id) => {
    setFavoris((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  return (
    <div className={compact ? "app compact" : "app"}>
      <h1>Catalogue ({filtres.length} produits)</h1>

      <div className="filtres">
        <select value={categorie} onChange={(e) => setCategorie(e.target.value)}>
          <option value="Toutes">Toutes</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <label>
          Prix max : {prixMax} DH
          <input
            type="range"
            min="10"
            max="5000"
            value={prixMax}
            onChange={(e) => setPrixMax(Number(e.target.value))}
          />
        </label>

        <label>
          <input
            type="checkbox"
            checked={enStock}
            onChange={(e) => setEnStock(e.target.checked)}
          />
          En stock uniquement
        </label>

        <button onClick={() => setCompact(!compact)}>
          Mode compact : {compact ? "ON" : "OFF"}
        </button>
      </div>

      <div className="stats">
        <span>Prix moyen : {stats.moyenne.toFixed(2)} DH</span>
        <span>Plus cher : {stats.max ? `${stats.max.nom} (${stats.max.prix} DH)` : "—"}</span>
        <span>Valeur du stock : {stats.valeurStock.toLocaleString("fr-FR")} DH</span>
      </div>

      <table>
        <thead>
          <tr>
            <th>Nom</th><th>Catégorie</th><th>Prix</th><th>Stock</th><th>Favori</th>
          </tr>
        </thead>
        <tbody>
          {filtres.map((p) => (
            <ProductRow
              key={p.id}
              produit={p}
              estFavori={!!favoris[p.id]}
              onToggleFavori={onToggleFavori}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}