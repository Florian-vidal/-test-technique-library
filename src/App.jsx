// Import du custom hook pour gérer le panier + asyncstorage
import usePanier from "./hooks/usePanier";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import des pages de mon application
import Home from "./pages/Home";
import Books from "./pages/Books";
import Panier from "./pages/Panier";

import "./App.css";


function App() {
  // State global du panier : accessible dans toutes les pages via props
  const [panier, setPanier] = usePanier();

  return (
    // Router englobe toute ton app pour activer la navigation entre pages
    <Router>
      <Routes>
        {/* Page d'accueil */}
        <Route path="/" element={<Home />} />

        {/* Page Books (liste des livres) => on passe le panier et la fonction setPanier en props */}
        <Route
          path="/books"
          element={<Books panier={panier} setPanier={setPanier} />}
        />

        {/* Page Panier => reçoit aussi panier et setPanier en props */}
        <Route
          path="/panier"
          element={<Panier panier={panier} setPanier={setPanier} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
