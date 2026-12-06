
import { useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

import MembreCard from "../components/MembreCard";
import FiltreCatalogue from "../components/FiltreCatalogue";

function Catalogue({ membres, onSupprimer }) {

  const [recherche, setRecherche] = useState("");
  const [statut, setStatut] = useState("Tous");

  const membresFiltres = membres.filter((membre) => {

    const correspondRecherche =
      membre.nom.toLowerCase().includes(recherche.toLowerCase()) ||
      membre.email.toLowerCase().includes(recherche.toLowerCase());

    const correspondStatut =
      statut === "Tous" || membre.statut === statut;

    return correspondRecherche && correspondStatut;
  });

  return (
    <Container fluid className="page-container">

      <div className="page-header">
        <div>
          <p className="page-subtitle">MEMBERS MANAGEMENT</p>
          <h2>Catalogue des membres</h2>
          <p className="text-muted">
            Gérez les inscriptions et les abonnements.
          </p>
        </div>

        <Button as={Link} to="/ajouter" className="primary-button">
          + Nouveau membre
        </Button>
      </div>

      <div className="filter-card">

        <FiltreCatalogue
          recherche={recherche}
          setRecherche={setRecherche}
          statut={statut}
          setStatut={setStatut}
        />

        <p className="text-muted small mb-0">
          {membresFiltres.length} membre(s) trouvé(s)
        </p>

      </div>

      <Row className="g-4">

        {membresFiltres.length > 0 ? (

          membresFiltres.map((membre) => (
            <Col key={membre.id} sm={6} xl={4}>
              <MembreCard
                membre={membre}
                onSupprimer={onSupprimer}
              />
            </Col>
          ))

        ) : (

          <Col xs={12}>
            <div className="empty-state">
              <h5>Aucun membre trouvé</h5>
              <p className="text-muted">
                Essayez de modifier vos critères de recherche.
              </p>
              <Button
                variant="outline-primary"
                onClick={() => {
                  setRecherche("");
                  setStatut("Tous");
                }}
              >
                Réinitialiser les filtres
              </Button>
            </div>
          </Col>

        )}

      </Row>

    </Container>
  );
}

export default Catalogue;
