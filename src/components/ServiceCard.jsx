import { Card } from 'react-bootstrap';

export default function ServiceCard({ icon, title, description }) {
  return (
    <Card className="h-100 border-0 shadow-sm">
      <Card.Body className="p-4">
        <div
          className="rounded-3 d-inline-flex align-items-center justify-content-center mb-3"
          style={{
            width: 48,
            height: 48,
            backgroundColor: 'var(--brand-green-light)',
            fontSize: '1.5rem',
          }}
        >
          {icon}
        </div>
        <Card.Title className="fw-bold">{title}</Card.Title>
        <Card.Text className="text-muted">{description}</Card.Text>
      </Card.Body>
    </Card>
  );
}
