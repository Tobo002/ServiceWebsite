import { useState } from 'react';
import { Card, Badge, Button, Alert } from 'react-bootstrap';

export default function DjCard({ dj }) {
  const [showAlert, setShowAlert] = useState(false);

  function handleRequest() {
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 4000);
  }

  return (
    <Card className="h-100 border-0 shadow-sm">
      <Card.Body className="p-4 d-flex flex-column">
        <div className="d-flex align-items-center mb-3">
          <img
            src={dj.imageUrl}
            alt={dj.name}
            className="rounded-circle me-3"
            width={64}
            height={64}
          />
          <div>
            <Card.Title className="mb-1 fw-bold">{dj.name}</Card.Title>
            <Card.Subtitle className="text-muted small">{dj.location}</Card.Subtitle>
          </div>
        </div>

        <p className="text-muted small flex-grow-1">{dj.bio}</p>

        <div className="mb-2">
          <span className="small fw-semibold d-block mb-1">Genres</span>
          <div className="d-flex flex-wrap gap-1">
            {dj.genres.map((genre) => (
              <Badge key={genre} className="badge-brand">
                {genre}
              </Badge>
            ))}
          </div>
        </div>

        <div className="mb-3">
          <span className="small fw-semibold d-block mb-1">Event types</span>
          <span className="text-muted small">{dj.eventTypes.join(' · ')}</span>
        </div>

        <div className="d-flex align-items-center justify-content-between mt-auto">
          <span className="fw-bold">
            ${dj.hourlyRate}
            <span className="text-muted fw-normal small"> / hr</span>
          </span>
          <Button className="btn-brand btn-sm" onClick={handleRequest}>
            Request booking
          </Button>
        </div>

        {showAlert && (
          <Alert variant="info" className="mt-3 mb-0 py-2 small">
            Prototype — booking is not connected yet.
          </Alert>
        )}
      </Card.Body>
    </Card>
  );
}
