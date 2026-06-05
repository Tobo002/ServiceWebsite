import { Row, Col } from 'react-bootstrap';
import DjCard from './DjCard';

export default function DjGrid({ djs }) {
  return (
    <Row className="g-4">
      {djs.map((dj) => (
        <Col key={dj.id} md={6} lg={4}>
          <DjCard dj={dj} />
        </Col>
      ))}
    </Row>
  );
}
