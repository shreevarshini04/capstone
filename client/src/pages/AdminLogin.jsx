import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { loginAdmin } from '../api.js';

export default function AdminLogin({ loggedIn, onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (loggedIn) return <Navigate to="/admin" replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Enter a valid email');
    if (!form.password) return setError('Password is required');
    try {
      setBusy(true);
      setError('');
      const data = await loginAdmin(form.email, form.password);
      onLogin(data.token);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h1>Admin Login</h1>
      <label>Email<input name="email" type="email" value={form.email} onChange={handleChange} /></label>
      <label>Password<input name="password" type="password" value={form.password} onChange={handleChange} /></label>
      {error && <p className="error">{error}</p>}
      <button className="button" disabled={busy}>{busy ? 'Logging in...' : 'Login'}</button>
    </form>
  );
}
