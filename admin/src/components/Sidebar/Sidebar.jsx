import React from "react";
import "./Sidebar.css";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const menuItems = [
    { path: "/list", icon: "📋", label: "Menu Items", label_hi: "मेन्यू आइटम" },
    { path: "/add", icon: "➕", label: "Add Item", label_hi: "आइटम जोड़ें" },
    { path: "/offers", icon: "🎉", label: "Offers", label_hi: "ऑफर्स" },
  ];

  return (
    <aside className="admin-sidebar">
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `sidebar-item ${isActive ? "sidebar-active" : ""}`}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <div className="sidebar-label">
              <span>{item.label}</span>
              <span className="sidebar-label-hi">{item.label_hi}</span>
            </div>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>Royal Katra Admin</p>
        <p className="sidebar-version">v1.0</p>
      </div>
    </aside>
  );
};

export default Sidebar;
