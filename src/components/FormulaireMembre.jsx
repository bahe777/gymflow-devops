
import { useState } from "react";
import { Form, Button, Row, Col, Card } from "react-bootstrap";

function FormulaireMembre({ onAjouter }) {

  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [abonnement, setAbonnement] = useState("Basic");
  const [dateDebut, setDateDebut] = useState("");

  const prixAbonnements = {
    Basic: 60,
    Premium: 150,
    VIP: 250
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nom.trim() || !email.trim() || !telephone.trim() || !dateDebut) {
      return;
    }

    const debut = new Date(`${dateDebut}T12:00:00`);
    const dateFin = new Date(debut);

    if (abonnement === "Basic") {
      dateFin.setMonth(dateFin.getMonth() + 1);
    } else if (abonnement === "Premium") {
      dateFin.setMonth(dateFin.getMonth() + 3);
    } else {
      dateFin.setMonth(dateFin.getMonth() + 12);
    }

    const nouveauMembre = {
      id: Date.now(),
      nom: nom.trim(),
      email: email.trim(),
      telephone: telephone.trim(),
      abonnement,
      prix: prixAbonnements[abonnement],
      statut: "Actif",
      dateDebut,
      dateFin: dateFin.toISOString().split("T")[0]
    };

    onAjouter(nouveauMembre);
  };

  return (
    <Card className="form-card">
      <Card.Body className="p-4">

        <Form onSubmit={handleSubmit}>

          <Form.Group className="mb-3">
            <Form.Label>Nom complet</Form.Label>
            <Form.Control
              type="text"
              placeholder="Ex : Ahmed Ben Ali"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              required
            />
          </Form.Group>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="exemple@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Téléphone</Form.Label>
                <Form.Control
                  type="tel"
                  placeholder="22123456"
                  value={telephone}
                  onChange={(e) => setTelephone(e.target.value)}
                  pattern="[0-9]{8}"
                  title="Le numéro doit contenir 8 chiffres"
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Type d'abonnement</Form.Label>
                <Form.Select
                  value={abonnement}
                  onChange={(e) => setAbonnement(e.target.value)}
                >
                  <option value="Basic">Basic - 60 DT / mois</option>
                  <option value="Premium">Premium - 150 DT / trimestre</option>
                  <option value="VIP">VIP - 250 DT / année</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Date de début</Form.Label>
                <Form.Control
                  type="date"
                  value={dateDebut}
                  onChange={(e) => setDateDebut(e.target.value)}
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <div className="form-price mb-4">
            Prix de l'abonnement :
            <strong> {prixAbonnements[abonnement]} DT</strong>
          </div>

          <Button type="submit" className="primary-button w-100">
            Ajouter le membre
          </Button>

        </Form>

      </Card.Body>
    </Card>
  );
}

export default FormulaireMembre;
