
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="navbar navbar-expand-lg shadow-lg sticky-top" style={{ background: 'linear-gradient(to right, #fce7f3, #f3e8ff, #fef3c7)', borderBottom: '4px solid #f9a8d4' }}>
      <div className="container-fluid px-3 px-md-4">
        <Link to="/" className="navbar-brand fw-bold d-flex align-items-center gap-2" style={{ fontFamily: 'Pacifico, cursive', fontSize: '1.5rem', background: 'linear-gradient(to right, #ec4899, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          🎉 Birthday App
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-2">
            <li className="nav-item">
              <Link to="/" className={`nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-3 fw-semibold ${isActive('/') ? 'active' : ''}`} style={{ color: isActive('/') ? '#ec4899' : '#7c3aed', backgroundColor: isActive('/') ? 'rgba(236, 72, 153, 0.1)' : 'transparent' }}>
                <span style={{ fontSize: '1.5rem' }}>🎉</span> Add
              </Link>
            </li>
<li className="nav-item">
              <Link to="/wish" className={`nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-3 fw-semibold ${isActive('/wish') ? 'active' : ''}`} style={{ color: isActive('/wish') ? '#ec4899' : '#7c3aed', backgroundColor: isActive('/wish') ? 'rgba(236, 72, 153, 0.1)' : 'transparent' }}>
                <span style={{ fontSize: '1.5rem' }}>🎂</span> Wish
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/list" className={`nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-3 fw-semibold ${isActive('/list') ? 'active' : ''}`} style={{ color: isActive('/list') ? '#ec4899' : '#7c3aed', backgroundColor: isActive('/list') ? 'rgba(236, 72, 153, 0.1)' : 'transparent' }}>
                <span style={{ fontSize: '1.5rem' }}>🎈</span> List
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/settings" className={`nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-3 fw-semibold ${isActive('/settings') ? 'active' : ''}`} style={{ color: isActive('/settings') ? '#ec4899' : '#7c3aed', backgroundColor: isActive('/settings') ? 'rgba(236, 72, 153, 0.1)' : 'transparent' }}>
                <span style={{ fontSize: '1.5rem' }}>⚙️</span> Settings
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/profile" className={`nav-link d-flex align-items-center gap-2 px-3 py-2 rounded-3 fw-semibold ${isActive('/profile') ? 'active' : ''}`} style={{ color: isActive('/profile') ? '#ec4899' : '#7c3aed', backgroundColor: isActive('/profile') ? 'rgba(236, 72, 153, 0.1)' : 'transparent' }}>
                <span style={{ fontSize: '1.5rem' }}>👤</span> Profile
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
