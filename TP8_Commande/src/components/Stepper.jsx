import { useLocation } from "react-router-dom";

const etapes = [
  { numero: 1, label: "Livraison", chemin: "/commande/livraison" },
  { numero: 2, label: "Paiement", chemin: "/commande/paiement" },
  { numero: 3, label: "Confirmation", chemin: "/commande/confirmation" },
];

export default function Stepper() {
  const location = useLocation();

  return (
    <div className="stepper">
      {etapes.map((e) => (
        <div
          key={e.numero}
          className={location.pathname === e.chemin ? "etape active" : "etape"}
        >
          {e.numero} {e.label}
        </div>
      ))}
    </div>
  );
}