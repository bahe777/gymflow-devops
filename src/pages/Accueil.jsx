
import { Container, Row, Col, Card, Badge, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import StatCard from "../components/StatCard";

function Accueil({ membres }) {

  const total = membres.length;

  const actifs = membres.filter(
    (m) => m.statut === "Actif"
  ).length;

  const expires = membres.filter(
    (m) => m.statut === "Expiré"
  ).length;

  const revenus = membres
    .filter((m) => m.statut === "Actif")
    .reduce((total, m) => total + m.prix, 0);

  const derniersMembres = [...membres].slice(-4).reverse();

  return (
    <Container fluid className="page-container">

      <div className="page-header">
        <div>
          <p className="page-subtitle">OVERVIEW</p>
          <h2>Dashboard</h2>
          <p className="text-muted">
            Bienvenue dans votre espace de gestion GymFlow.
          </p>
        </div>

        <Button as={Link} to="/ajouter" className="primary-button">
          + Ajouter un membre
        </Button>
      </div>

      <Row className="g-3 mb-4">

        <Col sm={6} xl={3}>
          <StatCard
            titre="Total des membres"
            valeur={total}
            description="Membres enregistrés"
            icone="👥"
            couleur="blue"
          />
        </Col>

        <Col sm={6} xl={3}>
          <StatCard
            titre="Membres actifs"
            valeur={actifs}
            description="Abonnements actifs"
            icone="✓"
            couleur="green"
          />
        </Col>

        <Col sm={6} xl={3}>
          <StatCard
            titre="Revenus estimés"
            valeur={`${revenus} DT`}
            description="Somme des tarifs actifs"
            icone="💰"
            couleur="purple"
          />
        </Col>

        <Col sm={6} xl={3}>
          <StatCard
            titre="Abonnements expirés"
            valeur={expires}
            description="À renouveler"
            icone="⌛"
            couleur="orange"
          />
        </Col>

      </Row>

      <Card className="content-card">

        <Card.Body>

          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h5 className="mb-1">Derniers membres</h5>
              <p className="text-muted small mb-0">
                Les dernières inscriptions enregistrées
              </p>
            </div>

            <Button
              as={Link}
              to="/catalogue"
              variant="outline-primary"
              size="sm"
            >
              Voir tout
            </Button>
          </div>

          {derniersMembres.length === 0 ? (
            <p className="text-muted">Aucun membre enregistré.</p>
          ) : (
            derniersMembres.map((membre) => (
              <div
                key={membre.id}
                className="recent-member"
              >
                <div className="member-avatar">
                  {membre.nom.charAt(0)}
                </div>

                <div className="flex-grow-1">
                  <strong>{membre.nom}</strong>
                  <p className="text-muted small mb-0">
                    {membre.email}
                  </p>
                </div>

                <Badge
                  bg={
                    membre.statut === "Actif"
                      ? "success"
                      : membre.statut === "Expiré"
                      ? "danger"
                      : "warning"
                  }
                >
                  {membre.statut}
                </Badge>
              </div>
            ))
          )}

        </Card.Body>

      </Card>

    </Container>
  );
}

export default Accueil;
