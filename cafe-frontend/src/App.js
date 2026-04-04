import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import RoleSelection from "./pages/RoleSelection";
import ChangePassword from "./pages/ChangePassword";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminLayout from "./pages/admin/AdminLayout";

import OwnerDashboard from "./owner/OwnerDashboard";
import CustomerDashboard from "./customer/CustomerDashboard";
import ChefDashboard from "./chef/ChefDashboard";
import WaiterDashboard from "./waiter/WaiterDashboard"

import CafeDashboard from "./owner/CafeDashboard";
import Tables from "./owner/Tables";
import FoodMenu from "./owner/FoodMenu";
import CafeLayout from "./owner/CafeLayout";
import StaffRegistration from "./owner/StaffRegistration";
import StaffManagement from "./owner/StaffManagement";
import StaffList from "./owner/StaffList";

import CustomerLayout from "./customer/CustomerLayout";
import CustomerCafes from "./customer/CustomerCafes";
import CustomerCafeDetails from "./customer/CustomerCafeDetails";
import CustomerMenu from "./customer/CustomerMenu";
import CustomerCart from "./customer/CustomerCart";
import CustomerCheckout from "./customer/CustomerCheckout";

import CustomerProfile from "./customer/CustomerProfile";
import CustomerOrders from "./customer/CustomerOrders";

/* ================= PROTECTED ROUTE ================= */
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <BrowserRouter>
    <Toaster position ="top-right/"></Toaster>
      <Routes>

        {/* ================= PUBLIC ROUTES ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/select-role" element={<RoleSelection />} />
        <Route path="/change-password" element={<ChangePassword />} />

        {/* ================= ADMIN ROUTES (WITH SIDEBAR) ================= */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
        </Route>

        {/* ================= OWNER ROUTES ================= */}
        <Route
          path="/owner/dashboard"
          element={
            <ProtectedRoute>
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />

        {/* ================= CUSTOMER ROUTES ================= */}
        <Route
          path="/customer-dashboard"
          element={
            <ProtectedRoute>
              <CustomerDashboard />
            </ProtectedRoute>
          }
        />

        {/* ================= CAFE NESTED ROUTES ================= */}
        <Route
          path="/owner/cafe/:cafeId"
          element={
            <ProtectedRoute>
              <CafeLayout />
            </ProtectedRoute>
          }
        >
          <Route
 path="/owner/cafe/:cafeId/staff"
 element={<StaffManagement/>}
/>

<Route
 path="/owner/cafe/:cafeId/staff/register/:role"
 element={<StaffRegistration/>}
/>
          <Route path="/owner/cafe/:cafeId/staff" element={<StaffRegistration />} />
          <Route path="dashboard" element={<CafeDashboard />} />
          <Route path="tables" element={<Tables />} />
          <Route path="menu" element={<FoodMenu />} />
        </Route>
        <Route
 path="/owner/cafe/:cafeId/staff-list"
 element={<StaffList />}
/>
<Route path="/customer" element={<CustomerDashboard />} />
        <Route path="/customer" element={<CustomerLayout />}>
  <Route index element={<CustomerCafes />} />
  <Route path="cafes" element={<CustomerCafes />} />
  <Route path="cafes/:cafeId" element={<CustomerCafeDetails />} />
  <Route path="cafes/:cafeId/menu" element={<CustomerMenu />} />
  <Route path="cart" element={<CustomerCart />} />
  <Route path="checkout" element={<CustomerCheckout />} />
  <Route path="profile" element={<CustomerProfile />} />
  <Route path="/customer/orders" element={<CustomerOrders/>}/>
</Route>
<Route path="/customer/orders" element={<CustomerOrders/>}/>
    

    <Route path="/chef/dashboard" element={<ChefDashboard />} />
<Route path="/waiter/dashboard" element={<WaiterDashboard />} />



      </Routes>
    </BrowserRouter>
  );
}

export default App;