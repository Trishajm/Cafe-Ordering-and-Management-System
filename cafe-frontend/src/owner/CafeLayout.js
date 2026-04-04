import React from "react";
import { Outlet, useNavigate, NavLink } from "react-router-dom";
import {
  FaChartLine,
  FaCalendarCheck,
  FaFileAlt,
  FaChair,
  FaUtensils,
  FaUsers,
  FaArrowLeft,
} from "react-icons/fa";
import "./CafeLayout.css";
import { useParams } from "react-router-dom";

const CafeLayout = () => {
  const navigate = useNavigate();
  const { cafeId }=useParams();

  return (
    <div className="cafe-layout">

      {/* Sidebar */}
      <div className="cafe-sidebar">
        <div className="cafe-brand">☕ Cafe Admin</div>

        <NavLink to="dashboard" className="nav-item">
          <FaChartLine className="icon" />
          Dashboard
        </NavLink>

        <NavLink to="bookings" className="nav-item">
          <FaCalendarCheck className="icon" />
          Bookings
        </NavLink>

        <NavLink to="reports" className="nav-item">
          <FaFileAlt className="icon" />
          Reports
        </NavLink>

        <div className="divider" />

        <NavLink to="tables" className="nav-item">
          <FaChair className="icon" />
          Tables
        </NavLink>

        <NavLink to="menu" className="nav-item">
          <FaUtensils className="icon" />
          Menu
        </NavLink>

        <NavLink to={`/owner/cafe/${cafeId}/staff`} className="nav-item">
  <FaUsers className="icon" />
  Staff
</NavLink>

        <NavLink to={`/owner/cafe/${cafeId}/staff-list`} className="nav-item">
  <FaUsers className="icon" />
  Staff List
</NavLink>


        <button
          className="back-btn"
          onClick={() => navigate("/owner/dashboard")}
        >
          <FaArrowLeft className="icon" />
          Back to Owner
        </button>
      </div>

      {/* Content */}
      <div className="cafe-content">
        <Outlet />
      </div>

    </div>
  );
};

export default CafeLayout;