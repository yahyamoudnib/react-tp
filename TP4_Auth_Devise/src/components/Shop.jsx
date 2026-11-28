import ProductCard from "./ProductCard";

const produits = [
  { id: 1, nom: "Casque audio", prix: 450 },
  { id: 2, nom: "Clavier mécanique", prix: 700 },
  { id: 3, nom: "Souris sans fil", prix: 180 },
  { id: 4, nom: "Écran 24 pouces", prix: 1600 },
];

export default function Shop() {
  return (
    <div>
      <h1>Boutique</h1>
      <div className="liste">
        {produits.map((p) => (
          <ProductCard key={p.id} produit={p} />
        ))}
      </div>
    </div>
  );
}