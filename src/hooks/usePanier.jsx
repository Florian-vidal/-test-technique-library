import { useState, useEffect } from "react";

// Custom hook qui gère le panier et le localStorage
export default function usePanier() {
  const [panier, setPanier] = useState([]);

  // Charger le panier depuis localStorage au démarrage
  useEffect(() => {
    const savedPanier = localStorage.getItem("panier");
    if (savedPanier) {
      setPanier(JSON.parse(savedPanier));
    }
  }, []);

  // Sauvegarder le panier à chaque changement
  useEffect(() => {
    localStorage.setItem("panier", JSON.stringify(panier));
  }, [panier]);

  // On retourne le state et la fonction pour le modifier
  return [panier, setPanier];
}
