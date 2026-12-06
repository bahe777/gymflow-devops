
import { Card } from "react-bootstrap";

function StatCard({ titre, valeur, description, icone, couleur }) {
  return (
    <Card className="stat-card h-100">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <p className="stat-title">{titre}</p>
            <h2 className="stat-value">{valeur}</h2>
          </div>

          <div className={`stat-icon ${couleur}`}>
            {icone}
          </div>
        </div>

        <p className="stat-description mb-0">
          {description}
        </p>
      </Card.Body>
    </Card>
  );
}

export default StatCard;
