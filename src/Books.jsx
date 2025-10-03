import axios from "axios";
import { useEffect, useState } from "react";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState(""); // Initialisation d'un state pour la searchbar

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:3000/books");
        // console.log(res.data);
        setBooks(res.data);
      } catch (error) {
        console.error(error.message);
      }
    };

    fetchData();
  }, []);

  // Création du filtre pour la barre de recherche
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search)
  );

  return (
    <div>
      <h1>Voici la liste des livres</h1>

      {/* Barre de recherche */}
      <input
        type="text"
        placeholder="Rechercher des livres"
        value={search}
        onChange={(event) => {
          setSearch(event.target.value);
        }}

      />

      {/* Mapper sur la liste de livres filtrés par la searchbar */}
      {filteredBooks.map((book) => {
        return (
          <h2 key={book._id}>
            {book.title} - {book.price}€
          </h2>
        );
      })}

      {/* Si aucuns livres trouvés */}
      {filteredBooks.length === 0 && <p>Aucun livre trouvé</p>}
    </div>
  );
}
