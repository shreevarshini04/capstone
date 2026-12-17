import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createResource, getResource, updateResource } from '../api.js';
import { CATEGORIES } from '../categories.js';

const EMPTY = { title: '', category: '', description: '', contactNumber: '', websiteLink: '' };

function validate(form) {
  const errors = {};
  if (!form.title.trim()) errors.title = 'Title is required';
  if (!form.category) errors.category = 'Category is required';
  if (form.description.trim().length < 20) errors.description = 'Description must be at least 20 characters';
  if (form.contactNumber.trim() && !/^[0-9+\-\s()]{3,20}$/.test(form.contactNumber.trim())) {
    errors.contactNumber = 'Enter a valid contact number';
  }
  if (form.websiteLink.trim()) {
    try {
      const { protocol } = new URL(form.websiteLink.trim());
      if (!['http:', 'https:'].includes(protocol)) throw new Error();
    } catch {
      errors.websiteLink = 'Enter a valid URL starting with http:// or https://';
    }
  }
  return errors;
}

// Used for both Add and Edit
export default function ResourceForm({ onAuthFail }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(!id);

  useEffect(() => {
    if (!id) {
      setForm(EMPTY);
      setReady(true);
      return;
    }
    const controller = new AbortController();
    (async () => {
      try {
        const data = await getResource(id, controller.signal);
        setForm(Object.fromEntries(Object.keys(EMPTY).map((k) => [k, data[k] || ''])));
        setReady(true);
      } catch (err) {
        if (err.name !== 'AbortError') setMessage(err.message);
      }
    })();
    return () => controller.abort();
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    setMessage('');
    if (Object.keys(found).length) return;
    try {
      setBusy(true);
      if (id) await updateResource(id, form);
      else await createResource(form);
      navigate('/admin');
    } catch (err) {
      setBusy(false);
      if (err.status === 401 || err.status === 403) return onAuthFail();
      setErrors(err.errors || {});
      setMessage(err.message);
    }
  };

  if (!ready) return <p className={message ? 'error' : ''}>{message || 'Loading...'}</p>;

  const fieldError = (name) => errors[name] && <small className="error">{errors[name]}</small>;

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h1>{id ? 'Edit Resource' : 'Add Resource'}</h1>
      <label>Title
        <input name="title" value={form.title} onChange={handleChange} />
        {fieldError('title')}
      </label>
      <label>Category
        <select name="category" value={form.category} onChange={handleChange}>
          <option value="">Select a category</option>
          {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
        {fieldError('category')}
      </label>
      <label>Description
        <textarea name="description" rows="5" value={form.description} onChange={handleChange} />
        {fieldError('description')}
      </label>
      <label>Contact Number (expected for helplines and organizations)
        <input name="contactNumber" value={form.contactNumber} onChange={handleChange} />
        {fieldError('contactNumber')}
      </label>
      <label>Website Link (optional)
        <input name="websiteLink" type="url" value={form.websiteLink} onChange={handleChange} />
        {fieldError('websiteLink')}
      </label>
      {message && <p className="error">{message}</p>}
      <div className="row">
        <button className="button" disabled={busy}>{busy ? 'Saving...' : 'Save'}</button>
        <button type="button" className="link" onClick={() => navigate('/admin')}>Cancel</button>
      </div>
    </form>
  );
}
