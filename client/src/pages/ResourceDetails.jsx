import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getResource } from '../api.js';
import { categoryLabel } from '../categories.js';

export default function ResourceDetails() {
  const { id } = useParams();
  const [resource, setResource] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        setError('');
        setResource(await getResource(id, controller.signal));
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      }
    })();
    return () => controller.abort();
  }, [id]);

  if (error) return <p className="error">{error}. <Link to="/resources">Back to resources</Link></p>;
  if (!resource) return <p>Loading...</p>;

  return (
    <article className="card details">
      <span className="badge">{categoryLabel(resource.category)}</span>
      <h1>{resource.title}</h1>
      <p>{resource.description}</p>
      {resource.contactNumber && (
        <p><strong>Contact:</strong> <a href={`tel:${resource.contactNumber}`}>{resource.contactNumber}</a></p>
      )}
      {resource.websiteLink && (
        <p>
          <strong>Website:</strong>{' '}
          <a href={resource.websiteLink} target="_blank" rel="noreferrer">{resource.websiteLink}</a>
        </p>
      )}
      <p className="muted">Added on {new Date(resource.dateAdded).toLocaleDateString('en-IN')}</p>
      <Link to="/resources">Back to resources</Link>
    </article>
  );
}
