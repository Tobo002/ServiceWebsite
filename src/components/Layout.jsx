import { Container, Navbar, Nav, Button } from 'react-bootstrap';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar expand="md" className="site-header" variant="dark">
        <Container>
          <Navbar.Brand as={Link} to={isAuthenticated ? '/' : '/login'}>
            DJ Connect
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="main-nav" />
          <Navbar.Collapse id="main-nav">
            {isAuthenticated && (
              <Nav className="ms-auto align-items-md-center gap-md-2">
                <Nav.Link as={NavLink} to="/" end>
                  Home
                </Nav.Link>
                <Nav.Link as={NavLink} to="/event">
                  Plan Event
                </Nav.Link>
                <Nav.Link as={NavLink} to="/djs">
                  Browse DJs
                </Nav.Link>
                <Button
                  variant="outline-brand"
                  size="sm"
                  className="ms-md-2 mt-2 mt-md-0"
                  onClick={handleLogout}
                >
                  Log out
                </Button>
              </Nav>
            )}
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <main className="flex-grow-1">{children}</main>

      <footer className="site-footer py-4 mt-auto">
        <Container className="text-center small">
          <p className="mb-0">
            DJ Connect - A Thomas Boyle website - 2026
          </p>
        </Container>
      </footer>
    </div>
  );
}
