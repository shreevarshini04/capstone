import { Link } from 'react-router-dom';
import { CATEGORIES } from '../categories.js';

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Know your rights. Find support.</h1>
        <p>
          Reliable information on women's rights, government schemes, helplines and support
          organizations. No login needed.
        </p>
        <Link to="/resources" className="button">Browse all resources</Link>
      </section>
      <section className="grid">
        {CATEGORIES.map((c) => (
          <Link key={c.value} to={`/resources?category=${c.value}`} className="card">
            <h3>{c.label}</h3>
            <p>{c.about}</p>
          </Link>
        ))}
      </section>
    </>
  );
}
