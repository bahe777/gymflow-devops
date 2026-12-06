
import { Navbar as BootstrapNavbar, Nav, Container } from "react-bootstrap";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <BootstrapNavbar expand="lg" className="main-navbar">
      <Container fluid>
        <BootstrapNavbar.Brand as={NavLink} to="/" className="brand">
          Gym<span>Flow</span>
        </BootstrapNavbar.Brand>

        <BootstrapNavbar.Toggle aria-controls="main-nav" />

        <BootstrapNavbar.Collapse id="main-nav">
          <Nav className="ms-auto align-items-lg-center gap-lg-3">
            <Nav.Link as={NavLink} to="/" end>Accueil</Nav.Link>
            <Nav.Link as={NavLink} to="/dashboard">Dashboard</Nav.Link>
            <Nav.Link as={NavLink} to="/catalogue">Membres</Nav.Link>
            <Nav.Link as={NavLink} to="/ajouter">Ajouter</Nav.Link>
            <Nav.Link as={NavLink} to="/statistiques">Statistiques</Nav.Link>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;
