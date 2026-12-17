import { Link, NavLink, useNavigate } from 'react-router-dom';

export default function Navbar({ loggedIn, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">Women Support Portal</Link>
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/resources">Resources</NavLink>
        {loggedIn ? (
          <>
            <NavLink to="/admin">Dashboard</NavLink>
            <button className="link" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <NavLink to="/admin/login">Admin Login</NavLink>
        )}
      </nav>
    </header>
  );
}
