import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Container, Form, Row, Col } from 'react-bootstrap';
import { djs } from '../data/djs';
import { sortDjs, SORT_OPTIONS } from '../utils/sortDjs';
import DjGrid from '../components/DjGrid';

export default function BrowseDjsPage() {
  const [sortBy, setSortBy] = useState(SORT_OPTIONS.nameAsc);
  const sortedDjs = useMemo(() => sortDjs(djs, sortBy), [sortBy]);

  return (
    <Container className="py-5">
      <h1 className="fw-bold mb-2">Browse DJs</h1>
      <p className="text-muted mb-4">
        {djs.length} DJ{djs.length !== 1 ? 's' : ''} available across all locations
        and genres.
      </p>

      <p className="mb-4">
        <Link to="/event" className="text-decoration-none">
          Plan an event to filter by your criteria →
        </Link>
      </p>

      <Row className="align-items-center mb-4">
        <Col xs={12} md="auto" className="mb-2 mb-md-0">
          <Form.Label htmlFor="dj-sort" className="me-2 mb-0 fw-semibold small">
            Sort by
          </Form.Label>
        </Col>
        <Col xs={12} md={4} lg={3}>
          <Form.Select
            id="dj-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value={SORT_OPTIONS.nameAsc}>Name (A–Z)</option>
            <option value={SORT_OPTIONS.nameDesc}>Name (Z–A)</option>
            <option value={SORT_OPTIONS.locationAsc}>Location (A–Z)</option>
            <option value={SORT_OPTIONS.priceAsc}>Price: Low to High</option>
            <option value={SORT_OPTIONS.priceDesc}>Price: High to Low</option>
          </Form.Select>
        </Col>
      </Row>

      <DjGrid djs={sortedDjs} />
    </Container>
  );
}
