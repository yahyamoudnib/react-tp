import { useNavigate } from "react-router-dom";

const produits = [
  { id: 1, nom: "Casque audio", prix: 450 },
  { id: 2, nom: "Clavier mécanique", prix: 700 },
  { id: 3, nom: "Souris sans fil", prix: 180 },
];

export default function Boutique() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Boutique</h1>
      <div className="liste">
        {produits.map((produit) => (
          <div className="card" key={produit.id}>
            <h3>{produit.nom}</h3>
            <p>{produit.prix} DH</p>
            <button
              onClick={() =>
                navigate("/commande/livraison", { state: { produit } })
              }
            >
              Commander
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}