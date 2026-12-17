import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getResources, deleteResource } from '../api.js';
import { categoryLabel } from '../categories.js';

export default function Dashboard({ onAuthFail }) {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        setResources(await getResources());
      } catch {
        setError('Could not load resources');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      setError('');
      await deleteResource(id);
      setResources((list) => list.filter((r) => r._id !== id));
    } catch (err) {
      if (err.status === 401 || err.status === 403) onAuthFail();
      else setError(err.message);
    }
  };

  return (
    <>
      <div className="row">
        <h1>Dashboard</h1>
        <Link to="/admin/add" className="button">Add Resource</Link>
      </div>
      {error && <p className="error">{error}</p>}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Title</th><th>Category</th><th>Contact</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {resources.map((r) => (
                <tr key={r._id}>
                  <td>{r.title}</td>
                  <td>{categoryLabel(r.category)}</td>
                  <td>{r.contactNumber || '-'}</td>
                  <td className="actions">
                    <Link to={`/admin/edit/${r._id}`}>Edit</Link>
                    <button className="link danger" onClick={() => handleDelete(r._id, r.title)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
