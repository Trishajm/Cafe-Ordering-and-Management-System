import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
} from "recharts";
import "./CafeDashboard.css";

const CafeDashboard = () => {
  const { cafeId } = useParams();
  const [cafe, setCafe] = useState(null);

  useEffect(() => {
    fetchCafe();
  }, [cafeId]);

  const fetchCafe = async () => {
    const token = localStorage.getItem("token");
    const response = await fetch(
      `http://localhost:8080/api/owner/cafes/${cafeId}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    const data = await response.json();
    setCafe(data);
  };

  if (!cafe) return <div className="loading">Loading...</div>;

  const revenueData = [
    { day: "Mon", revenue: 8000 },
    { day: "Tue", revenue: 12000 },
    { day: "Wed", revenue: 9000 },
    { day: "Thu", revenue: 15000 },
    { day: "Fri", revenue: 20000 },
    { day: "Sat", revenue: 25000 },
    { day: "Sun", revenue: 18000 },
  ];

  const bookingsData = [
    { day: "Mon", bookings: 10 },
    { day: "Tue", bookings: 18 },
    { day: "Wed", bookings: 12 },
    { day: "Thu", bookings: 22 },
    { day: "Fri", bookings: 30 },
    { day: "Sat", bookings: 35 },
    { day: "Sun", bookings: 28 },
  ];

  return (
    <div className="dashboard-container">

      {/* Header */}
      <div className="dashboard-header">
        <h2>{cafe.cafeName} Dashboard</h2>
        <p>{cafe.city}, {cafe.state}</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <h4>Today's Revenue</h4>
          <p>₹ 12,500</p>
        </div>

        <div className="stat-card">
          <h4>Total Bookings</h4>
          <p>156</p>
        </div>

        <div className="stat-card">
          <h4>Available Tables</h4>
          <p>8</p>
        </div>

        <div className="stat-card">
          <h4>Total Staff</h4>
          <p>5</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-grid">

        <div className="chart-card">
          <h4>Weekly Revenue</h4>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={revenueData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h4>Weekly Bookings</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={bookingsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="bookings" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Recent Bookings Table */}
      <div className="table-card">
        <h4>Recent Bookings</h4>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Date</th>
              <th>Guests</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Rahul</td>
              <td>02 Mar</td>
              <td>4</td>
              <td className="status confirmed">Confirmed</td>
            </tr>
            <tr>
              <td>Priya</td>
              <td>02 Mar</td>
              <td>2</td>
              <td className="status pending">Pending</td>
            </tr>
            <tr>
              <td>Aman</td>
              <td>01 Mar</td>
              <td>6</td>
              <td className="status confirmed">Confirmed</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default CafeDashboard;