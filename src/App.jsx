
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";

import Accueil from "./pages/Accueil";
import Catalogue from "./pages/Catalogue";
import Ajouter from "./pages/Ajouter";
import Statistiques from "./pages/Statistiques";

import membresInitiaux from "./data/membres";

function App() {

  // Initialisation de la liste des membres
  const [membres, setMembres] = useState(() => {

    const donneesSauvegardees = localStorage.getItem("gym-membres");

    if (donneesSauvegardees) {
      try {
        return JSON.parse(donneesSauvegardees);
      } catch {
        return membresInitiaux;
      }
    }

    return membresInitiaux;
  });

  // Sauvegarde automatique avec useEffect
  useEffect(() => {
    localStorage.setItem("gym-membres", JSON.stringify(membres));
  }, [membres]);

  // Ajouter un membre
  const ajouterMembre = (nouveauMembre) => {
    setMembres((anciensMembres) => [
      ...anciensMembres,
      nouveauMembre
    ]);
  };

  // Supprimer un membre
  const supprimerMembre = (id) => {
    setMembres((anciensMembres) =>
      anciensMembres.filter((membre) => membre.id !== id)
    );
  };

  return (
    <BrowserRouter>

      <div className="app-layout">

        <Navbar />

        <main>
          <Routes>

            <Route
              path="/"
              element={<Accueil membres={membres} />}
            />

            <Route
              path="/catalogue"
              element={
                <Catalogue
                  membres={membres}
                  onSupprimer={supprimerMembre}
                />
              }
            />

            <Route
              path="/ajouter"
              element={
                <Ajouter onAjouter={ajouterMembre} />
              }
            />

            <Route
              path="/statistiques"
              element={<Statistiques membres={membres} />}
            />

            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />

          </Routes>
        </main>

        <footer className="app-footer">
          © 2026 GymFlow - Gym Management System
        </footer>

      </div>

    </BrowserRouter>
  );
}

export default App;
