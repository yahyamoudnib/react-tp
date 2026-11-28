import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Confirmation() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [compteur, setCompteur] = useState(5);

  useEffect(() => {
    if (!state) navigate("/boutique", { replace: true });
  }, [state, navigate]);

  useEffect(() => {
    if (!state) return;

    if (compteur === 0) {
      navigate("/boutique", { replace: true });
      return;
    }

    const id = setTimeout(() => setCompteur((c) => c - 1), 1000);
    return () => clearTimeout(id); // nettoyage
  }, [compteur, state, navigate]);

  if (!state) return null;

  const { produit, adresse, modePaiement } = state;

  return (
    <div>
      <h2>Commande confirmée ✅</h2>
      <ul>
        <li>Produit : {produit.nom}</li>
        <li>Prix : {produit.prix} DH</li>
        <li>Adresse : {adresse}</li>
        <li>Paiement : {modePaiement}</li>
      </ul>
      <p>Retour à la boutique dans {compteur} s…</p>
    </div>
  );
}