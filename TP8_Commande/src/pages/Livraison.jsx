import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Livraison() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [adresse, setAdresse] = useState("");

  useEffect(() => {
    if (!state) navigate("/boutique", { replace: true });
  }, [state, navigate]);

  if (!state) return null;

  const { produit } = state;

  return (
    <div>
      <h2>Livraison</h2>
      <p>Produit : {produit.nom} — {produit.prix} DH</p>

      <input
        type="text"
        placeholder="Adresse de livraison"
        value={adresse}
        onChange={(e) => setAdresse(e.target.value)}
      />

      <div>
        <button onClick={() => navigate(-1)}>Retour</button>
        <button
          disabled={adresse.trim() === ""}
          onClick={() =>
            navigate("/commande/paiement", { state: { produit, adresse } })
          }
        >
          Continuer
        </button>
      </div>
    </div>
  );
}