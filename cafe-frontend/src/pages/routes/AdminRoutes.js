import { Routes, Route } from "react-router-dom";
import AdminDashboard from "../pages/admin/AdminDashboard";
import PendingUsers from "../pages/admin/PendingUsers";

const AdminRoutes = () => (
  <Routes>
    <Route path="/dashboard" element={<AdminDashboard />} />
    <Route path="/pending-users" element={<PendingUsers />} />
  </Routes>
);

export default AdminRoutes;