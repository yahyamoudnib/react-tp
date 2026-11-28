import { useState } from "react";
import Stars from "./Stars";
import DureeBadge from "./DureeBadge";

export default function RecipeCard({ recette }) {
  const { titre, image, duree, ingredients } = recette;
  const [note, setNote] = useState(0);
  const [ouvert, setOuvert] = useState(false);

  return (
    <div className="card">
      <img src={image} alt={titre} />
      <h2>{titre}</h2>
      <p>
        ⏱ {duree} min <DureeBadge minutes={duree} />
      </p>

      <Stars valeur={note} onChange={setNote} />

      <button onClick={() => setOuvert(!ouvert)}>Ingrédients</button>

      {ouvert && (
        <ul>
          {ingredients.map((ing) => (
            <li key={ing}>{ing}</li>
          ))}
        </ul>
      )}
    </div>
  );
}