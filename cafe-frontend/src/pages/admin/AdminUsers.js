import React, { useEffect, useState } from "react";
import {
  getAllUsers,
  approveUser,
  rejectUser
} from "../../services/adminService";
import "./AdminUsers.css";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  const usersPerPage = 5;

  useEffect(() => {
    loadUsers();
  }, []);

  /* ================= LOAD USERS ================= */
  const loadUsers = async () => {
    try {
      const res = await getAllUsers();
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  /* ================= APPROVE ================= */
  const handleApprove = async (id) => {
    try {
      await approveUser(id);
      loadUsers(); // refresh after update
    } catch (err) {
      console.error(err);
    }
  };

  /* ================= REJECT ================= */
  const handleReject = async (id) => {
    try {
      await rejectUser(id);
      loadUsers();
    } catch (err) {
      console.error(err);
    }
  };

  /* ================= FILTER ================= */
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.email?.toLowerCase().includes(search.toLowerCase());

    const matchesRole =
      roleFilter === "ALL" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  /* ================= PAGINATION ================= */
  const indexOfLast = currentPage * usersPerPage;
  const indexOfFirst = indexOfLast - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  return (
    <div className="admin-users">
      <h2>All Users</h2>

      {/* ================= FILTER BAR ================= */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search by email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="ALL">All Roles</option>
          <option value="ADMIN">Admin</option>
          <option value="OWNER">Owner</option>
          <option value="CUSTOMER">Customer</option>
        </select>
      </div>

      {/* ================= TABLE ================= */}
      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
  {currentUsers.map((user) => {
    const status = user.status || "PENDING";

    return (
      <tr key={user.id}>
        <td>{user.id}</td>

        <td>
          {user.firstName
            ? `${user.firstName} ${user.lastName || ""}`
            : "N/A"}
        </td>

        <td>{user.email}</td>
        <td>{user.role}</td>

        <td>
          <span className={`status-badge ${status.toLowerCase()}`}>
            {status}
          </span>
        </td>

        <td>
          {/* 🚫 ADMIN SHOULD NEVER HAVE ACTION BUTTONS */}
          {user.role === "ADMIN" && (
            <span className="no-action">System Admin</span>
          )}

          {/* ✅ ONLY PENDING NON-ADMIN USERS CAN BE APPROVED/REJECTED */}
          {user.role !== "ADMIN" && status === "PENDING" && (
            <>
              <button
                className="approve-btn"
                onClick={() => handleApprove(user.id)}
              >
                Approve
              </button>

              <button
                className="reject-btn"
                onClick={() => handleReject(user.id)}
              >
                Reject
              </button>
            </>
          )}

          {/* ✅ AFTER APPROVAL OR REJECTION → NO BUTTONS */}
          {user.role !== "ADMIN" && status !== "PENDING" && (
            <span className="no-action">No Action</span>
          )}
        </td>
      </tr>
    );
  })}
</tbody>
        </table>
      </div>

      {/* ================= PAGINATION ================= */}
      <div className="pagination">
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={currentPage === i + 1 ? "active" : ""}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AdminUsers;