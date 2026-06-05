import { Button, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="bg-brand-dark text-white py-5">
      <Container className="py-lg-4">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <p className="text-brand-green fw-semibold text-uppercase small mb-2">
              Local DJ booking made simple
            </p>
            <h1 className="display-5 fw-bold mb-3">
              Book the right DJ for your event
            </h1>
            <p className="lead text-white-50 mb-4">
              Discover talented DJs in your area, browse their genres and rates,
              and send booking requests — all in one place.
            </p>
            <Button as={Link} to="/event" className="btn-brand btn-lg px-4">
              Plan your event
            </Button>
          </div>
          <div className="col-lg-5 mt-4 mt-lg-0">
            <div
              className="rounded-4 p-4"
              style={{ backgroundColor: 'rgba(132, 226, 150, 0.12)' }}
            >
              <ul className="list-unstyled mb-0">
                <li className="d-flex align-items-start mb-3">
                  <span className="text-brand-green fw-bold me-2">✓</span>
                  <span>Browse DJs by date, location, and genre</span>
                </li>
                <li className="d-flex align-items-start mb-3">
                  <span className="text-brand-green fw-bold me-2">✓</span>
                  <span>Compare rates and event experience</span>
                </li>
                <li className="d-flex align-items-start">
                  <span className="text-brand-green fw-bold me-2">✓</span>
                  <span>Send booking requests directly to DJs</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
