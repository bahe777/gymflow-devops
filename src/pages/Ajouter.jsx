
import { Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import FormulaireMembre from "../components/FormulaireMembre";

function Ajouter({ onAjouter }) {

  const navigate = useNavigate();

  const handleAjouter = (nouveauMembre) => {
    onAjouter(nouveauMembre);

    navigate("/catalogue");
  };

  return (
    <Container className="page-container">

      <div className="page-header">
        <div>
          <p className="page-subtitle">NEW REGISTRATION</p>
          <h2>Ajouter un membre</h2>
          <p className="text-muted">
            Enregistrez un nouveau membre dans votre salle de sport.
          </p>
        </div>
      </div>

      <div className="form-wrapper">

        <FormulaireMembre onAjouter={handleAjouter} />

      </div>

    </Container>
  );
}

export default Ajouter;
