import { Outlet, NavLink } from "react-router-dom";
import "./AdminLayout.css";

const AdminLayout = () => {

  // ✅ ADD THIS HERE (inside component, before return)
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/login";
  };

  return (
    <div className="admin-layout">

      <aside className="admin-sidebar">
        <h2 className="logo">Admin Panel</h2>

        <nav>
          <NavLink to="/admin/dashboard">Dashboard</NavLink>
          <NavLink to="/admin/users">Users</NavLink>
        </nav>

        {/* ✅ Button uses handleLogout */}
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <div className="admin-content">
        <header className="admin-topbar">
          <h3>Welcome, Admin</h3>
        </header>

        <Outlet />
      </div>

    </div>
  );
};

export default AdminLayout;