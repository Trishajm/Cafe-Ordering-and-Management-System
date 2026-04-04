import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import "./StaffList.css";

const StaffList = () => {

  const { cafeId } = useParams();

  const [staff, setStaff] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [currentPage, setCurrentPage] = useState(1);
  const staffPerPage = 5;

  useEffect(() => {
    loadStaff();
  }, []);

  const loadStaff = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/api/staff/cafe/${cafeId}`
      );
      setStaff(res.data);
    } catch (error) {
      console.error("Error loading staff", error);
    }
  };

  // APPROVE STAFF
  const approveStaff = async (id) => {
    try {
      await axios.put(`http://localhost:8080/api/staff/approve/${id}`);
      loadStaff();
    } catch (error) {
      console.error(error);
    }
  };

  // REJECT STAFF
  const rejectStaff = async (id) => {
    try {
      await axios.put(`http://localhost:8080/api/staff/reject/${id}`);
      loadStaff();
    } catch (error) {
      console.error(error);
    }
  };

  // SEARCH + FILTER
  const filteredStaff = staff.filter((s) => {

    const matchesSearch =
      s.firstName?.toLowerCase().includes(search.toLowerCase()) ||
      s.email?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "ALL" || s.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // PAGINATION
  const indexOfLast = currentPage * staffPerPage;
  const indexOfFirst = indexOfLast - staffPerPage;
  const currentStaff = filteredStaff.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredStaff.length / staffPerPage);

  return (
    <div className="stafflist-container">

      <h2>Staff Management</h2>

      {/* SEARCH + FILTER */}
      <div className="staff-controls">

        <input
          type="text"
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="ALL">All</option>
          <option value="PENDING">Pending</option>
          <option value="APPROVED">Approved</option>
          <option value="REJECTED">Rejected</option>
        </select>

      </div>

      {/* STAFF TABLE */}

      <table className="staff-table">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {currentStaff.map((s) => (

            <tr key={s.id}>

              <td>{s.firstName} {s.lastName}</td>
              <td>{s.email}</td>
              <td>{s.role}</td>
              <td>{s.phone}</td>

              <td>
                <span className={`status ${s.status.toLowerCase()}`}>
                  {s.status}
                </span>
              </td>

              <td>

                {s.status === "PENDING" && (
                  <>
                    <button
                      className="approve-btn"
                      onClick={() => approveStaff(s.id)}
                    >
                      Approve
                    </button>

                    <button
                      className="reject-btn"
                      onClick={() => rejectStaff(s.id)}
                    >
                      Reject
                    </button>
                  </>
                )}

                {s.status === "APPROVED" && (
                  <span className="approved-text">Approved</span>
                )}

                {s.status === "REJECTED" && (
                  <span className="rejected-text">Rejected</span>
                )}

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      {/* PAGINATION */}

      <div className="pagination">

        {[...Array(totalPages)].map((_, index) => (

          <button
            key={index}
            className={currentPage === index + 1 ? "active" : ""}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </button>

        ))}

      </div>

    </div>
  );
};

export default StaffList;