
import { Form, Row, Col, InputGroup } from "react-bootstrap";

function FiltreCatalogue({
  recherche,
  setRecherche,
  statut,
  setStatut
}) {
  return (
    <Row className="g-3 mb-4">

      <Col md={8}>
        <InputGroup>
          <InputGroup.Text>🔍</InputGroup.Text>

          <Form.Control
            type="text"
            placeholder="Rechercher un membre..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </InputGroup>
      </Col>

      <Col md={4}>
        <Form.Select
          value={statut}
          onChange={(e) => setStatut(e.target.value)}
        >
          <option value="Tous">Tous les statuts</option>
          <option value="Actif">Actif</option>
          <option value="Expiré">Expiré</option>
          <option value="Suspendu">Suspendu</option>
        </Form.Select>
      </Col>

    </Row>
  );
}

export default FiltreCatalogue;
