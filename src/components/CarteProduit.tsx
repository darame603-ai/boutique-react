 import type { Produit } from "../types.ts"
import { formatPrix  } from "../outils"
 type CarteProduitProps = {
  produit: Produit;
  onAjouter: (produit: Produit) => void;
};

 export function CarteProduit({ produit, onAjouter }: CarteProduitProps)  {
    const epuise = produit.stock === 0;
    return (
        <article className="carte">
            <h3>{produit.nom}</h3>
            <p className="prix">{formatPrix(produit.prix)}</p>
            <button type="button" disabled={epuise} onClick={() => onAjouter(produit)}>
                {epuise ? "Epuisé" : "Ajouter au panier"}
            </button>
        </article>
    )
 }