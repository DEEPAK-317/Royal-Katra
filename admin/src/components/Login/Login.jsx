import React, { useState } from "react";
import "./Login.css";

const Login = ({ setIsLoggedIn }) => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === "royalkatra2024") {
      localStorage.setItem("rk_admin_logged", "true");
      setIsLoggedIn(true);
    } else {
      setError("गलत पासवर्ड! / Wrong Password!");
      setTimeout(() => setError(""), 3000);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <span className="login-icon">👑</span>
          <h1>Royal Katra</h1>
          <p className="login-subtitle">रॉयल कटरा — Admin Panel</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label>🔒 Admin Password / एडमिन पासवर्ड</label>
            <input
              type="password"
              className="admin-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password..."
              autoFocus
            />
          </div>

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="admin-btn admin-btn-primary login-btn">
            🔓 Login / लॉगिन
          </button>
        </form>

        <p className="login-hint">Default: royalkatra2024</p>
      </div>
    </div>
  );
};

export default Login;
