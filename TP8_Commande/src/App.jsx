import { Routes, Route, Navigate } from "react-router-dom";
import CommandeLayout from "./components/CommandeLayout";
import Boutique from "./pages/Boutique";
import Livraison from "./pages/Livraison";
import Paiement from "./pages/Paiement";
import Confirmation from "./pages/Confirmation";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Navigate to="/boutique" replace />} />
        <Route path="/boutique" element={<Boutique />} />

        {/* Les 3 étapes partagent le Stepper via le layout */}
        <Route path="/commande" element={<CommandeLayout />}>
          <Route path="livraison" element={<Livraison />} />
          <Route path="paiement" element={<Paiement />} />
          <Route path="confirmation" element={<Confirmation />} />
        </Route>

        <Route path="*" element={<Navigate to="/boutique" replace />} />
      </Routes>
    </div>
  );
}