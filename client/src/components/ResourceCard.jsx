import { Link } from 'react-router-dom';
import { categoryLabel } from '../categories.js';

export default function ResourceCard({ resource }) {
  const { _id, title, category, description, contactNumber } = resource;

  return (
    <article className="card">
      <span className="badge">{categoryLabel(category)}</span>
      <h3>{title}</h3>
      <p>{description.length > 110 ? `${description.slice(0, 110)}...` : description}</p>
      {contactNumber && <p><a href={`tel:${contactNumber}`}>Call {contactNumber}</a></p>}
      <Link to={`/resources/${_id}`}>View details</Link>
    </article>
  );
}
