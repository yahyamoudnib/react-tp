import RecipeCard from "./components/RecipeCard";
import "./App.css";

const recettes = [
  {
    id: 1,
    titre: "Pâtes carbonara",
    image: "https://picsum.photos/seed/pates/300/200",
    duree: 25,
    ingredients: ["Pâtes", "Œufs", "Lardons", "Parmesan"],
  },
  {
    id: 2,
    titre: "Salade marocaine",
    image: "https://picsum.photos/seed/salade/300/200",
    duree: 10,
    ingredients: ["Tomates", "Concombre", "Oignon", "Huile d'olive"],
  },
  {
    id: 3,
    titre: "Tajine de poulet",
    image: "https://picsum.photos/seed/tajine/300/200",
    duree: 90,
    ingredients: ["Poulet", "Olives", "Citron confit", "Oignons"],
  },
  {
    id: 4,
    titre: "Crêpes",
    image: "https://picsum.photos/seed/crepes/300/200",
    duree: 15,
    ingredients: ["Farine", "Lait", "Œufs", "Sucre"],
  },
];

export default function App() {
  return (
    <div className="app">
      <h1>Mes recettes</h1>
      <div className="liste">
        {recettes.map((recette) => (
          <RecipeCard key={recette.id} recette={recette} />
        ))}
      </div>
    </div>
  );
}