import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate(); // ✅ correct hook usage

  return (
    <nav className="navbar">
      <div className="navbar-logo">CafeEase</div>

      <ul className="navbar-links">
        <li>Home</li>
        <li>About</li>
        <li>Cafes</li>
        <li>Contact</li>
      </ul>

      <div className="navbar-actions">
        <button
          className="nav-login"
          onClick={() => navigate("/login")}
        >
          Login
        </button>

        <button
          className="nav-signup"
          onClick={() => navigate("/select-role")}
        >
          Sign Up
        </button>
      </div>
    </nav>
  );
}

export default Navbar;