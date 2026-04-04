import React, { useState } from "react";
import {
  FaStore,
  FaChartPie,
  FaSignOutAlt,
  FaBars,
  FaStoreAlt
} from "react-icons/fa";

import "./OwnerDashboard.css";
import OwnerRegisterCafe from "./OwnerRegisterCafe";
import MyCafes from "./OwnerMyCafes";

const OwnerDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activePage, setActivePage] = useState("overview");

  return (
    <div className="dashboard-container">

      {/* ===== SIDEBAR ===== */}
      <div className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <button
          className="toggle-btn"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <FaBars />
        </button>

        {sidebarOpen && (
          <div className="sidebar-profile">
            <h3>Cafe Owner</h3>
            <p>Owner Panel</p>
          </div>
        )}

        <nav>

          <button
            className={`menu-btn ${activePage === "overview" ? "active" : ""}`}
            onClick={() => setActivePage("overview")}
          >
            <FaChartPie /> {sidebarOpen && "Overview"}
          </button>

          <button
            className={`menu-btn ${activePage === "registerCafe" ? "active" : ""}`}
            onClick={() => setActivePage("registerCafe")}
          >
            <FaStoreAlt /> {sidebarOpen && "Register Cafe"}
          </button>

          <button
            className={`menu-btn ${activePage === "myCafes" ? "active" : ""}`}
            onClick={() => setActivePage("myCafes")}
          >
            <FaStore /> {sidebarOpen && "My Cafes"}
          </button>

          <button
  className="menu-btn logout"
  onClick={() => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("email");
    window.location.href = "/login";
  }}
>
  <FaSignOutAlt /> {sidebarOpen && "Logout"}
</button>

        </nav>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="main-content">

        {activePage === "overview" && (
          <>
            <h2 className="page-title">Dashboard Overview</h2>

            <div className="stats-grid">
              <div className="stat-card">
                <h4>Total Cafes</h4>
                <h2>3</h2>
              </div>

              <div className="stat-card">
                <h4>Total Tables</h4>
                <h2>24</h2>
              </div>

              <div className="stat-card">
                <h4>Total Revenue</h4>
                <h2>₹ 45,000</h2>
              </div>

              <div className="stat-card">
                <h4>Active Bookings</h4>
                <h2>12</h2>
              </div>
            </div>
          </>
        )}

        {activePage === "registerCafe" && <OwnerRegisterCafe />}
        {activePage === "myCafes" && <MyCafes />}

      </div>
    </div>
  );
};

export default OwnerDashboard;