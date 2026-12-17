import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import ResourceList from './pages/ResourceList.jsx';
import ResourceDetails from './pages/ResourceDetails.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ResourceForm from './pages/ResourceForm.jsx';
import NotFound from './pages/NotFound.jsx';
import { getToken, setToken } from './api.js';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(Boolean(getToken()));

  const login = (token) => {
    setToken(token);
    setLoggedIn(true);
  };
  const logout = () => {
    setToken(null);
    setLoggedIn(false);
  };

  const protect = (page) => <ProtectedRoute loggedIn={loggedIn}>{page}</ProtectedRoute>;

  return (
    <>
      <Navbar loggedIn={loggedIn} onLogout={logout} />
      <p className="emergency">
        In immediate danger? Call <a href="tel:112">112</a>. Women Helpline: <a href="tel:181">181</a>
      </p>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resources" element={<ResourceList />} />
          <Route path="/resources/:id" element={<ResourceDetails />} />
          <Route path="/admin/login" element={<AdminLogin loggedIn={loggedIn} onLogin={login} />} />
          <Route path="/admin" element={protect(<Dashboard onAuthFail={logout} />)} />
          <Route path="/admin/add" element={protect(<ResourceForm onAuthFail={logout} />)} />
          <Route path="/admin/edit/:id" element={protect(<ResourceForm onAuthFail={logout} />)} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
