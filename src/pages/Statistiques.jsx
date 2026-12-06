
import { Container, Row, Col, Card, ProgressBar } from "react-bootstrap";
import StatCard from "../components/StatCard";

function Statistiques({ membres }) {

  const total = membres.length;

  const actifs = membres.filter(
    (m) => m.statut === "Actif"
  ).length;

  const expires = membres.filter(
    (m) => m.statut === "Expiré"
  ).length;

  const suspendus = membres.filter(
    (m) => m.statut === "Suspendu"
  ).length;

  const revenus = membres
    .filter((m) => m.statut === "Actif")
    .reduce((total, m) => total + m.prix, 0);

  const pourcentage = (nombre) =>
    total === 0 ? 0 : Math.round((nombre / total) * 100);

  const abonnements = ["Basic", "Premium", "VIP"];

  return (
    <Container fluid className="page-container">

      <div className="page-header">
        <div>
          <p className="page-subtitle">BUSINESS ANALYTICS</p>
          <h2>Statistiques</h2>
          <p className="text-muted">
            Analyse de l'activité de votre salle de sport.
          </p>
        </div>
      </div>

      <Row className="g-3 mb-4">

        <Col md={6} xl={3}>
          <StatCard
            titre="Total membres"
            valeur={total}
            description="Tous les membres"
            icone="👥"
            couleur="blue"
          />
        </Col>

        <Col md={6} xl={3}>
          <StatCard
            titre="Membres actifs"
            valeur={actifs}
            description={`${pourcentage(actifs)}% du total`}
            icone="✓"
            couleur="green"
          />
        </Col>

        <Col md={6} xl={3}>
          <StatCard
            titre="Revenus estimés"
            valeur={`${revenus} DT`}
            description="Tarifs des abonnements actifs"
            icone="💰"
            couleur="purple"
          />
        </Col>

        <Col md={6} xl={3}>
          <StatCard
            titre="Abonnements expirés"
            valeur={expires}
            description="À renouveler"
            icone="⌛"
            couleur="orange"
          />
        </Col>

      </Row>

      <Row className="g-4">

        <Col lg={6}>
          <Card className="content-card h-100">
            <Card.Body>

              <h5 className="mb-4">Répartition des membres</h5>

              <div className="mb-4">
                <div className="d-flex justify-content-between mb-2">
                  <span>Actifs</span>
                  <strong>{actifs} ({pourcentage(actifs)}%)</strong>
                </div>
                <ProgressBar
                  variant="success"
                  now={pourcentage(actifs)}
                />
              </div>

              <div className="mb-4">
                <div className="d-flex justify-content-between mb-2">
                  <span>Expirés</span>
                  <strong>{expires} ({pourcentage(expires)}%)</strong>
                </div>
                <ProgressBar
                  variant="danger"
                  now={pourcentage(expires)}
                />
              </div>

              <div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Suspendus</span>
                  <strong>{suspendus} ({pourcentage(suspendus)}%)</strong>
                </div>
                <ProgressBar
                  variant="warning"
                  now={pourcentage(suspendus)}
                />
              </div>

            </Card.Body>
          </Card>
        </Col>

        <Col lg={6}>
          <Card className="content-card h-100">
            <Card.Body>

              <h5 className="mb-4">Types d'abonnements</h5>

              {abonnements.map((type) => {

                const nombre = membres.filter(
                  (m) => m.abonnement === type
                ).length;

                return (
                  <div className="mb-4" key={type}>

                    <div className="d-flex justify-content-between mb-2">
                      <span>{type}</span>
                      <strong>{nombre} membre(s)</strong>
                    </div>

                    <ProgressBar
                      variant="info"
                      now={pourcentage(nombre)}
                    />

                  </div>
                );
              })}

              <hr />

              <div className="d-flex justify-content-between">
                <strong>Total des membres</strong>
                <strong>{total}</strong>
              </div>

            </Card.Body>
          </Card>
        </Col>

      </Row>

    </Container>
  );
}

export default Statistiques;
