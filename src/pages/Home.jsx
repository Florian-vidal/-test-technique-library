import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home container">
      <h1>Bienvenue dans la Library</h1>

      {/* Lien vers la page Books ("/books") */}
      <Link to="/books">
        <button style={{ marginTop: "25px", marginBottom: "25px" }}>Voir la boutique</button>
      </Link>

      <p>
        © {new Date().getFullYear()} Florian Vidal | Webdev Toolkit |{" "}
        <a
          href="https://portfolio-florian-vidal.netlify.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Portfolio
        </a>
      </p>
    </div>
  );
}
