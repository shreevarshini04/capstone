const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const getToken = () => localStorage.getItem('token');
export const setToken = (token) =>
  token ? localStorage.setItem('token', token) : localStorage.removeItem('token');

async function request(path, { method = 'GET', body, auth = false, signal } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (auth) headers.Authorization = `Bearer ${getToken()}`;

  const res = await fetch(`${API_URL}/api${path}`, {
    method,
    headers,
    signal,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const error = new Error(data.message || 'Request failed');
    error.status = res.status;
    error.errors = data.errors;
    throw error;
  }
  return data;
}

export const loginAdmin = (email, password) =>
  request('/auth/login', { method: 'POST', body: { email, password } });

export const getResources = ({ search = '', category = '' } = {}, signal) =>
  request(`/resources?${new URLSearchParams({ search, category })}`, { signal });

export const getResource = (id, signal) => request(`/resources/${id}`, { signal });

export const createResource = (body) =>
  request('/resources', { method: 'POST', body, auth: true });

export const updateResource = (id, body) =>
  request(`/resources/${id}`, { method: 'PUT', body, auth: true });

export const deleteResource = (id) =>
  request(`/resources/${id}`, { method: 'DELETE', auth: true });
