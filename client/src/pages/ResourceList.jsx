import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ResourceCard from '../components/ResourceCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import CategoryFilter from '../components/CategoryFilter.jsx';
import { getResources } from '../api.js';

export default function ResourceList() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || '';
  const [search, setSearch] = useState('');
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    // Wait until the user stops typing before calling the API
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError('');
        setResources(await getResources({ search, category }, controller.signal));
        setLoading(false);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError('Could not load resources. Please try again.');
        setLoading(false);
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, category]);

  return (
    <>
      <h1>Resources</h1>
      <div className="filters">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter value={category} onChange={(v) => setParams(v ? { category: v } : {})} />
      </div>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && resources.length === 0 && <p>No resources found.</p>}
      {!loading && !error && (
        <div className="grid">
          {resources.map((r) => <ResourceCard key={r._id} resource={r} />)}
        </div>
      )}
    </>
  );
}
