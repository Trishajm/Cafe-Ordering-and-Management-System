import React from "react";

const OwnerSidebar = ({ setActivePage, activePage }) => {
  return (
    <div className="sidebar">
      <div className="sidebar-title">Cafe Owner</div>

      <button
        className={activePage === "PROFILE" ? "active" : ""}
        onClick={() => setActivePage("PROFILE")}
      >
        👤 Profile
      </button>

      <button
        className={activePage === "CAFES" ? "active" : ""}
        onClick={() => setActivePage("CAFES")}
      >
        ☕ My Cafes
      </button>

      

      <button className="logout-btn">
        🚪 Logout
      </button>
    </div>
  );
};

export default OwnerSidebar;