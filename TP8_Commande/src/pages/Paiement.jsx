import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Paiement() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [modePaiement, setModePaiement] = useState("carte");

  useEffect(() => {
    if (!state) navigate("/boutique", { replace: true });
  }, [state, navigate]);

  if (!state) return null;

  const { produit, adresse } = state;

  return (
    <div>
      <h2>Paiement</h2>
      <p>Livraison à : {adresse}</p>

      <select
        value={modePaiement}
        onChange={(e) => setModePaiement(e.target.value)}
      >
        <option value="carte">Carte bancaire</option>
        <option value="livraison">Paiement à la livraison</option>
        <option value="virement">Virement</option>
      </select>

      <div>
        <button onClick={() => navigate(-1)}>Retour</button>
        <button
          onClick={() =>
            // replace: true => "Précédent" ne ramène pas au paiement
            navigate("/commande/confirmation", {
              state: { produit, adresse, modePaiement },
              replace: true,
            })
          }
        >
          Payer
        </button>
      </div>
    </div>
  );
}