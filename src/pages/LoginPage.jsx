import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { Card, Form, Button, Alert, Container } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }
    setError('');
    login();
    navigate('/');
  }

  return (
    <Container className="py-5">
      <div className="d-flex justify-content-center">
        <Card className="shadow-sm border-0" style={{ maxWidth: 420, width: '100%' }}>
          <Card.Body className="p-4">
            <div className="text-center mb-4">
              <h1 className="h3 fw-bold">Welcome back</h1>
              <p className="text-muted mb-0">
                Sign in to discover and book DJs for your event.
              </p>
            </div>

            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="email">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="password">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter any password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
              </Form.Group>

              <Button type="submit" className="btn-brand w-100">
                Sign in
              </Button>
            </Form>

            <p className="text-muted text-center small mt-3 mb-0">
              Prototype mode — any credentials will work.
            </p>
          </Card.Body>
        </Card>
      </div>
    </Container>
  );
}
