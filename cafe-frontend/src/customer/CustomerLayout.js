import React,{ useState} from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  FaStore,
  FaShoppingCart,
  FaUser,
  FaSignOutAlt,
  FaClipboardList
} from "react-icons/fa";
import "./CustomerDashboard.css";

const CustomerLayout = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="customer-container">

      {/* Sidebar */}
      <div className="customer-sidebar">
        <h2 className="sidebar-logo">Cafe SaaS</h2>

        <NavLink to="/customer/cafes" className="menu-link">
          <FaStore /> Cafes
        </NavLink>

        <NavLink to="/customer/cart" className="menu-link">
          <FaShoppingCart /> Cart ({cart.length})
        </NavLink>

        <NavLink to="/customer/orders" className="menu-link">
  <FaClipboardList /> Orders
</NavLink>

        <NavLink to="/customer/profile" className="menu-link">
          <FaUser /> Profile
        </NavLink>

        <button className="menu-link logout" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </div>

      {/* Main Area */}
      <div className="customer-main">

        {/* Top Header */}
        <div className="top-navbar">
          <h3>Welcome to Cafe Booking Platform</h3>
          <p>Book tables, order food, enjoy your coffee ☕</p>
        </div>

        <div className="content-area">
          <Outlet context ={{cart, setCart }}/>
        </div>

      </div>
    </div>
  );
};

export default CustomerLayout;