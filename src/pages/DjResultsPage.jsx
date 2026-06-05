import { Link, Navigate } from 'react-router-dom';
import { Container, Alert, Badge } from 'react-bootstrap';
import { useEvent } from '../context/EventContext';
import { djs } from '../data/djs';
import { filterDjs } from '../utils/filterDjs';
import DjGrid from '../components/DjGrid';

function formatDate(dateStr) {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-');
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function DjResultsPage() {
  const { eventCriteria } = useEvent();
  const { date, time, location, genres, eventType } = eventCriteria;

  if (!date || !time || !location.trim() || genres.length === 0) {
    return <Navigate to="/event" replace />;
  }

  const matchedDjs = filterDjs(djs, eventCriteria);

  return (
    <Container className="py-5">
      <nav aria-label="breadcrumb" className="mb-4">
        <Link to="/event" className="text-decoration-none text-muted small">
          ← Edit event criteria
        </Link>
      </nav>

      <h1 className="fw-bold mb-2">DJs matching your event</h1>
      <p className="text-muted mb-4">
        {matchedDjs.length} DJ{matchedDjs.length !== 1 ? 's' : ''} found for your
        criteria.
      </p>

      <Alert variant="light" className="border mb-4">
        <div className="d-flex flex-wrap gap-3 small">
          <span>
            <strong>Date:</strong> {formatDate(date)}
          </span>
          <span>
            <strong>Time:</strong> {time}
          </span>
          <span>
            <strong>Location:</strong> {location}
          </span>
          {eventType && (
            <span>
              <strong>Event:</strong> {eventType}
            </span>
          )}
        </div>
        <div className="mt-2 d-flex flex-wrap gap-1">
          {genres.map((genre) => (
            <Badge key={genre} className="badge-brand">
              {genre}
            </Badge>
          ))}
        </div>
      </Alert>

      {matchedDjs.length === 0 ? (
        <Alert variant="warning">
          <Alert.Heading className="h5">No DJs found</Alert.Heading>
          <p className="mb-3">
            We couldn&apos;t find DJs matching your location and genre preferences.
            Try broadening your search or choosing different genres.
          </p>
          <Link to="/event" className="alert-link">
            Edit your event criteria
          </Link>
        </Alert>
      ) : (
        <DjGrid djs={matchedDjs} />
      )}
    </Container>
  );
}
