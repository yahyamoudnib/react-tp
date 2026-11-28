const CATEGORIES = ["Informatique", "Maison", "Mode", "Sport", "Jeux"];

export const produits = Array.from({ length: 5000 }, (_, i) => ({
  id: i + 1,
  nom: `Produit ${i + 1}`,
  categorie: CATEGORIES[i % CATEGORIES.length],
  prix: 10 + Math.floor(Math.random() * 4991), 
  stock: Math.floor(Math.random() * 20), 
}));

export const categories = CATEGORIES;