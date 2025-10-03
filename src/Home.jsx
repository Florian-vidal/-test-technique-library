import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <h1> Voici la HOME</h1>
      <Link to="/books">LIVRES</Link>
    </div>
  );
}
