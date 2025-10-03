import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <h1> Voici la HOME</h1>

      {/* Lien vers la page Books ("/books") */}
      {/* Quand l’utilisateur clique, il sera redirigé vers la boutique */}
      <Link to="/books">
        <button>VOIR LA BOUTIQUE</button>
      </Link>
    </div>
  );
}
