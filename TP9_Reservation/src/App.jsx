import FormulaireClassique from "./components/FormulaireClassique";
import FormulaireReservation from "./components/FormulaireReservation";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <h1>Réservation d'hôtel</h1>
      <FormulaireReservation />

      <hr />
      {/* Étape 1 du TP: version classique pour comparer le volume de code */}
      <details>
        <summary>Version classique (useState)</summary>
        <FormulaireClassique />
      </details>
    </div>
  );
}