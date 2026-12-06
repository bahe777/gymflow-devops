
import { Card, Badge, Button } from "react-bootstrap";

function MembreCard({ membre, onSupprimer }) {

  const couleurStatut = {
    Actif: "success",
    Expiré: "danger",
    Suspendu: "warning"
  };

  return (
    <Card className="member-card h-100">
      <Card.Body>

        <div className="d-flex justify-content-between align-items-start">
          <div className="member-avatar">
            {membre.nom.charAt(0).toUpperCase()}
          </div>

          <Badge bg={couleurStatut[membre.statut]}>
            {membre.statut}
          </Badge>
        </div>

        <h5 className="mt-3 mb-1">{membre.nom}</h5>

        <p className="text-muted small mb-2">
          {membre.email}
        </p>

        <hr />

        <div className="member-info">
          <p>
            <strong>Téléphone :</strong> {membre.telephone}
          </p>

          <p>
            <strong>Abonnement :</strong> {membre.abonnement}
          </p>

          <p>
            <strong>Prix :</strong> {membre.prix} DT
          </p>

          <p>
            <strong>Expiration :</strong> {membre.dateFin}
          </p>
        </div>

        <Button
          variant="outline-danger"
          size="sm"
          className="w-100 mt-2"
          onClick={() => onSupprimer(membre.id)}
        >
          Supprimer
        </Button>

      </Card.Body>
    </Card>
  );
}

export default MembreCard;
