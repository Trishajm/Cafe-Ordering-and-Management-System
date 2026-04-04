import React, { useEffect, useState } from "react";
import { getDashboardStats, getAllUsers } from "../../services/adminService";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
} from "recharts";
import "./AdminDashboard.css";

const COLORS = ["#6366f1", "#10b981", "#f59e0b"];

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const statsRes = await getDashboardStats();
      const usersRes = await getAllUsers();

      setStats(statsRes.data);
      setUsers(usersRes.data.slice(0, 5)); // recent 5 users
    } catch (err) {
      console.error(err);
    }
  };

  if (!stats) return <p>Loading...</p>;

  const roleData = [
    { name: "Customers", value: stats.roleDistribution?.CUSTOMER ?? 0 },
    { name: "Owners", value: stats.roleDistribution?.OWNER ?? 0 },
    { name: "Admins", value: stats.roleDistribution?.ADMIN ?? 0 },
  ];

  const statusTrend = [
    { name: "Pending", value: stats.pendingUsers },
    { name: "Approved", value: stats.approvedUsers },
    { name: "Rejected", value: stats.rejectedUsers },
  ];

  return (
    <div className="admin-dashboard">

      <h2 className="page-title">Dashboard Overview</h2>

      {/* ==== STATS CARDS ==== */}
      <div className="stats-grid">
        <StatCard title="Total Users" value={stats.totalUsers} />
        <StatCard title="Pending" value={stats.pendingUsers} />
        <StatCard title="Approved" value={stats.approvedUsers} />
        <StatCard title="Rejected" value={stats.rejectedUsers} />
      </div>

      {/* ==== CHARTS SECTION ==== */}
      <div className="charts-grid">

        {/* Role Distribution Pie */}
        <div className="chart-card">
          <h4>Role Distribution</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={roleData}
                dataKey="value"
                outerRadius={90}
                label
              >
                {roleData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Status Bar Chart */}
        <div className="chart-card">
          <h4>User Status Overview</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={statusTrend}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#6366f1" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* ==== RECENT USERS ==== */}
      <div className="recent-users">
        <h4>Recent Users</h4>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
  {users.map((user) => {
    const status = user.status || "PENDING";

    return (
      <tr key={user.id}>
        <td>{user.name || "N/A"}</td>
        <td>{user.email}</td>
        <td>{user.role}</td>
        <td>
          <span className={`status-badge ${status.toLowerCase()}`}>
            {status}
          </span>
        </td>
      </tr>
    );
  })}
</tbody>
        </table>
      </div>

    </div>
  );
};

const StatCard = ({ title, value }) => (
  <div className="stat-card">
    <p>{title}</p>
    <h2>{value}</h2>
  </div>
);

export default AdminDashboard;