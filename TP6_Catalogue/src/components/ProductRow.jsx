import { memo } from "react";

function ProductRow({ produit, estFavori, onToggleFavori }) {
  console.log("render ProductRow", produit.id);

  return (
    <tr>
      <td>{produit.nom}</td>
      <td>{produit.categorie}</td>
      <td>{produit.prix} DH</td>
      <td>{produit.stock}</td>
      <td>
        <button onClick={() => onToggleFavori(produit.id)}>
          {estFavori ? "★" : "☆"}
        </button>
      </td>
    </tr>
  );
}

export default memo(ProductRow);