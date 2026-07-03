import React from "react";
import "./Navbar.css";

const Navbar = ({ setIsLoggedIn }) => {
  const handleLogout = () => {
    localStorage.removeItem("rk_admin_logged");
    setIsLoggedIn(false);
  };

  return (
    <nav className="admin-navbar">
      <div className="admin-navbar-brand">
        <span className="admin-logo-icon">👑</span>
        <div>
          <span className="admin-logo-text">Royal Katra</span>
          <span className="admin-logo-sub">Admin Panel</span>
        </div>
      </div>
      <div className="admin-navbar-actions">
        <a
          href="http://localhost:5173"
          target="_blank"
          rel="noopener noreferrer"
          className="admin-btn admin-btn-secondary"
          style={{ fontSize: '12px', padding: '6px 14px' }}
        >
          🌐 View Website
        </a>
        <button onClick={handleLogout} className="admin-logout-btn">
          🚪 Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
