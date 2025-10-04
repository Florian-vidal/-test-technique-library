import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Composant Books : il reçoit panier et setPanier en props depuis App.jsx
export default function Books({ panier, setPanier }) {
  // State qui stockera la liste des livres récupérés depuis ton backend
  const [books, setBooks] = useState([]);

  // State qui gère la valeur de la barre de recherche
  const [search, setSearch] = useState("");

  useEffect(() => {
    // Fonction async pour aller chercher les livres dans ton backend
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:3000/books");
        setBooks(res.data); // On stocke la réponse dans le state "books"
      } catch (error) {
        console.error(error.message);
      }
    };

    fetchData();
  }, []);

  // Création du filtre pour la barre de recherche :
  // On garde uniquement les livres dont le titre contient le texte de "search"
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  // Fonction pour ajouter un livre au panier
  const ajouterAuPanier = (book) => {
    const copy = [...panier]; // On copie le panier actuel

    // Vérifie si le livre est déjà dans le panier (via son _id unique)
    const result = copy.find((element) => element._id === book._id);

    if (result) {
      // Si le livre existe déjà => on incrémente sa quantité
      result.quantity++;
    } else {
      // Sinon => on ajoute une copie du livre avec une clé "quantity"
      const bookCopy = { ...book, quantity: 1 };
      copy.push(bookCopy);
    }

    // Mise à jour du panier avec la nouvelle copie
    setPanier(copy);
  };

  return (
    <div className="books container">
      <div className="mini-header">
        <h1>Voici la liste des livres</h1>
        <Link to="/">Retour vers la Home</Link>
      </div>

      {/* Barre de recherche */}
      <input
        type="text"
        placeholder="Rechercher un livre"
        value={search}
        onChange={(event) => {
          setSearch(event.target.value); // met à jour le state à chaque frappe
        }}
      />

      {/* Lien vers la page Panier */}
      <Link to="/panier">
        <button style={{ marginBottom: "25px" }}>
          Voir mon panier ({panier.length})
        </button>
      </Link>

      {/* Boucle sur la liste filtrée des livres */}
      {filteredBooks.map((book) => {
        return (
          <div className="book-card" key={book._id}>
            <h2>
              {book.title} : {book.price}€
            </h2>

            {/* Bouton pour ajouter le livre au panier */}
            <button onClick={() => ajouterAuPanier(book)}>
              Acheter ce livre
            </button>
          </div>
        );
      })}

      {/* Si aucun livre trouvé => on affiche un message */}
      {filteredBooks.length === 0 && <p>Aucun livre trouvé</p>}
    </div>
  );
}
