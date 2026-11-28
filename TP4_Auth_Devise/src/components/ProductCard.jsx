import { useAuth } from "../context/AuthContext";
import { useCurrency } from "../context/CurrencyContext";

export default function ProductCard({ produit }) {
  const { user } = useAuth();
  const { formatPrix } = useCurrency();

  return (
    <div className="card">
      <h3>{produit.nom}</h3>
      <p>{formatPrix(produit.prix)}</p>

      {/* Bouton visible seulement si connecté */}
      {user && <button>Ajouter au panier</button>}
    </div>
  );
}