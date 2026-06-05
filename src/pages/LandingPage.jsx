import { Button, Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';

const services = [
  {
    icon: '🎧',
    title: 'Discover DJs',
    description:
      'Explore a curated bank of local DJs. See their genres, typical event types, and hourly rates at a glance.',
  },
  {
    icon: '🎯',
    title: 'Filter by your event',
    description:
      'Tell us your date, location, and preferred genres — we surface DJs who match your criteria.',
  },
  {
    icon: '📩',
    title: 'Request a booking',
    description:
      'Found the perfect match? Send a presence request directly to the DJ and get your event on track.',
  },
];

export default function LandingPage() {
  return (
    <>
      <Hero />

      <section className="py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold">How it works</h2>
            <p className="text-muted col-lg-8 mx-auto">
              DJ Connect helps event organizers find the right talent while giving
              local DJs a platform to promote their services.
            </p>
          </div>

          <Row className="g-4">
            {services.map((service) => (
              <Col key={service.title} md={4}>
                <ServiceCard {...service} />
              </Col>
            ))}
          </Row>

          <div className="text-center mt-5">
            <Button as={Link} to="/event" className="btn-brand btn-lg px-5">
              Get started
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
