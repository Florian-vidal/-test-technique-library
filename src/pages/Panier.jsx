import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

// Composant Panier : reçoit "panier" (le contenu) et "setPanier" (la fonction de mise à jour) en props
export default function Panier({ panier, setPanier }) {
  const [offers, setOffers] = useState([]);

  // 1. Calculer le total brut du panier
  const total = panier.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // 2. Récupérer les offres depuis l’API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:3000/offers");
        console.log("Offres récupérées :", res.data);
        setOffers(res.data);
      } catch (error) {
        console.error(
          "Erreur lors de la récupération des offres :",
          error.message
        );
      }
    };

    fetchData();
  }, []);

  // 3. Créer une variable pour stocker le meilleur prix trouvé
  let bestPrice = total;

  // 4. Parcourir chaque offre
  offers.forEach((offer) => {
    let prixFinal = total; // valeur par défaut

    if (offer.type == "percentage") {
      const reduction = total * (offer.value / 100);
      prixFinal = total - reduction;
    } else if (offer.type == "minus") {
      const reduction = offer.value;
      prixFinal = total - reduction;
    } else if (offer.type == "slice") {
      // On compte combien de "tranches" de sliceValue sont présentes dans total
      const tranches = Math.floor(total / offer.sliceValue);
      const reduction = tranches * offer.value;
      prixFinal = total - reduction;
    }

    // Vérifier si ce prix est le plus bas
    if (prixFinal < bestPrice) {
      bestPrice = prixFinal;
    }
  });

  return (
    <div className="container">
      <h1>Mon Panier</h1>

      {/* Si le panier est vide => on affiche un message */}
      {panier.length === 0 ? (
        <p>Le panier est vide</p>
      ) : (
        <>
          {/* Sinon on parcourt le panier et on affiche chaque livre */}
          {panier.map((book) => {
            return (
              <div className="panier-item" key={book._id}>
                {book.title} = {book.price}€ (x{book.quantity})
              </div>
            );
          })}

          {/* Affichage du total du panier */}
          <p className="total">
            Total brut :{" "}
            {panier.reduce(
              // à chaque tour, on ajoute (prix * quantité) de l’article au total
              (total, book) => total + book.price * book.quantity,
              0 // valeur initiale = 0
            )}
            €
          </p>

          {/* Total après réduction */}
          {offers.length > 0 && (
            <div className="reduction">
              <p>Réduction de {total - bestPrice}€</p>
              <br />
              <h3>Total final : {bestPrice}€</h3>
            </div>
          )}
        </>
      )}

      {/* Bouton pour vider entièrement le panier */}
      <div className="actions">
        <button className="secondary"
          onClick={() => {
            setPanier([]); // On remet le panier à un tableau vide
          }}
        >
          Vider le panier
        </button>
      </div>

      {/* Lien retour vers la page Books */}
      <Link to="/books">
        <button>Retour à la boutique</button>
      </Link>
    </div>
  );
}
