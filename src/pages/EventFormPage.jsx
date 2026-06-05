import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Form, Button, Row, Col, Alert } from 'react-bootstrap';
import { useEvent, defaultCriteria } from '../context/EventContext';
import { GENRES, EVENT_TYPES } from '../constants/genres';

function validate(criteria) {
  const errors = {};
  if (!criteria.date) errors.date = 'Event date is required.';
  if (!criteria.time) errors.time = 'Start time is required.';
  if (!criteria.location.trim()) errors.location = 'Location is required.';
  if (criteria.genres.length === 0) errors.genres = 'Select at least one genre.';
  return errors;
}

export default function EventFormPage() {
  const { eventCriteria, setEventCriteria } = useEvent();
  const navigate = useNavigate();
  const [form, setForm] = useState({ ...defaultCriteria, ...eventCriteria });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState(false);

  const currentErrors = validate(form);
  const isValid = Object.keys(currentErrors).length === 0;

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function toggleGenre(genre) {
    setForm((prev) => {
      const genres = prev.genres.includes(genre)
        ? prev.genres.filter((g) => g !== genre)
        : [...prev.genres, genre];
      return { ...prev, genres };
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setTouched(true);
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setEventCriteria(form);
    navigate('/event/results');
  }

  const displayErrors = touched ? currentErrors : errors;

  return (
    <Container className="py-5" style={{ maxWidth: 720 }}>
      <nav aria-label="breadcrumb" className="mb-4">
        <Link to="/" className="text-decoration-none text-muted small">
          ← Back to home
        </Link>
      </nav>

      <h1 className="fw-bold mb-2">Tell us about your event</h1>
      <p className="text-muted mb-4">
        Share your event details so we can find DJs that match your needs.
      </p>

      <Form onSubmit={handleSubmit} noValidate>
        <Row className="g-3 mb-4">
          <Col md={6}>
            <Form.Group controlId="eventDate">
              <Form.Label>Event date</Form.Label>
              <Form.Control
                type="date"
                value={form.date}
                onChange={(e) => updateField('date', e.target.value)}
                isInvalid={!!displayErrors.date}
              />
              <Form.Control.Feedback type="invalid">
                {displayErrors.date}
              </Form.Control.Feedback>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="startTime">
              <Form.Label>Start time</Form.Label>
              <Form.Control
                type="time"
                value={form.time}
                onChange={(e) => updateField('time', e.target.value)}
                isInvalid={!!displayErrors.time}
              />
              <Form.Control.Feedback type="invalid">
                {displayErrors.time}
              </Form.Control.Feedback>
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-4" controlId="location">
          <Form.Label>Location</Form.Label>
          <Form.Control
            type="text"
            placeholder="e.g. Montreal, Toronto, Vancouver"
            value={form.location}
            onChange={(e) => updateField('location', e.target.value)}
            isInvalid={!!displayErrors.location}
          />
          <Form.Control.Feedback type="invalid">
            {displayErrors.location}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label>Preferred genres</Form.Label>
          <Row>
            {GENRES.map((genre) => (
              <Col xs={6} md={4} key={genre} className="mb-2">
                <Form.Check
                  type="checkbox"
                  id={`genre-${genre}`}
                  label={genre}
                  checked={form.genres.includes(genre)}
                  onChange={() => toggleGenre(genre)}
                />
              </Col>
            ))}
          </Row>
          {displayErrors.genres && (
            <Alert variant="danger" className="py-2 mt-2 mb-0 small">
              {displayErrors.genres}
            </Alert>
          )}
        </Form.Group>

        <Form.Group className="mb-4" controlId="eventType">
          <Form.Label>Event type (optional)</Form.Label>
          <Form.Select
            value={form.eventType}
            onChange={(e) => updateField('eventType', e.target.value)}
          >
            <option value="">Select an event type</option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        <Button type="submit" className="btn-brand px-4" disabled={!isValid}>
          Find matching DJs
        </Button>
      </Form>
    </Container>
  );
}
