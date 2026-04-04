import React, { useState } from "react";
import { FaTrash, FaEdit } from "react-icons/fa";
import "./Tables.css";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Tables = () => {

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [tables, setTables] = useState([]);

  const { cafeId } = useParams();

useEffect(() => {
  fetch(`http://localhost:8080/api/owner/cafes/${cafeId}/tables`)
    .then(res => {
  if (!res.ok) throw new Error("Failed to fetch tables");
  return res.json();
})
    .then(data => setTables(data))
    .catch(err => console.error(err));
}, [cafeId]);

  const [newTable, setNewTable] = useState({
    tableNumber: "",
    capacity: "",
    category: "REGULAR",
    place: "",
    status:"AVAILABLE",
    notes: "",
    images: []
  });

  const [imageIndexes, setImageIndexes] = useState({});

  /* ================= IMAGE SLIDER ================= */

  const nextImage = (id, total) => {
    setImageIndexes(prev => ({
      ...prev,
      [id]: ((prev[id] || 0) + 1) % total
    }));
  };

  const prevImage = (id, total) => {
    setImageIndexes(prev => ({
      ...prev,
      [id]: ((prev[id] || 0) - 1 + total) % total
    }));
  };

  /* ================= ADD OR UPDATE ================= */

  const saveTable = async () => {

  const formData = new FormData();

  // separate old images and new files
  const existingImages = newTable.images.filter(img => typeof img === "string");
  const newImages = newTable.images.filter(img => typeof img !== "string");

  const tableData = {
    ...newTable,
    images: existingImages
  };

  formData.append(
    "table",
    new Blob([JSON.stringify(tableData)], { type: "application/json" })
  );

  newImages.forEach(file => {
    formData.append("images", file);
  });

  const url = editingId
    ? `http://localhost:8080/api/owner/tables/${editingId}`
    : `http://localhost:8080/api/owner/cafes/${cafeId}/tables`;

  const method = editingId ? "PUT" : "POST";

  await fetch(url, {
    method: method,
    body: formData
  });

  window.location.reload()  
  alert("Table saved successfully!");
  setShowModal(false);
};


  const resetForm = () => {
    setNewTable({
      tableNumber: "",
      capacity: "",
      category: "REGULAR",
      place: "",
      notes: "",
      images: []
    });
    setEditingId(null);
    setShowModal(false);
  };

  /* ================= DELETE ================= */

  const deleteTable = async (id) => {
  if (!window.confirm("Delete this table?")) return;

  await fetch(`http://localhost:8080/api/owner/tables/${id}`, {
    method: "DELETE"
  });

  setTables(prev => prev.filter(t => t.id !== id));
};

  /* ================= EDIT ================= */

  const handleEdit = (table) => {
  setNewTable({
    ...table,
    images: table.images || []
  });

  setEditingId(table.id);
  setShowModal(true);
};

  /* ================= IMAGE UPLOAD ================= */

  const handleImageUpload = (e) => {
  const files = Array.from(e.target.files);

  setNewTable(prev => ({
    ...prev,
    images: [...prev.images, ...files]
  }));
  e.targetvalue=null;
};


  /* ================= COUNTS ================= */

  const countByStatus = status =>
    tables.filter(t => t.status === status).length;

  return (
    <div className="tables-page">

      <div className="tables-header">
        <h2>Table Management</h2>
        <button
          className="primary-btn"
          onClick={() => setShowModal(true)}
        >
          + Add Table
        </button>
      </div>

      {/* SUMMARY */}
      <div className="summary-cards">
        <div className="summary-card">
          <h3>{tables.length}</h3>
          <p>Total Tables</p>
        </div>

        <div className="summary-card green">
          <h3>{countByStatus("AVAILABLE")}</h3>
          <p>Available</p>
        </div>
      </div>

      {/* TABLE GRID */}
      <div className="table-grid">
        {tables.map(table => (
          <div key={table.id} className="table-card">

            {/* IMAGE SLIDER */}
            <div className="image-slider">
              <img
  src={`http://localhost:8080${table.images?.[imageIndexes[table.id] || 0]}`}
  alt="Table"
  className="table-img"
/>

              {table.images && table.images.length > 1 &&  (
                <>
                  <button
  className="arrow left"
  onClick={() =>
    prevImage(table.id, table.images.length)
  }
>
  <FaChevronLeft />
</button>

<button
  className="arrow right"
  onClick={() =>
    nextImage(table.id, table.images.length)
  }
>
  <FaChevronRight />
</button>
                </>
              )}
            </div>

            {/* ACTION ICONS */}
            <div className="table-actions">
              <button
                className="icon-btn edit"
                onClick={() => handleEdit(table)}
              >
                <FaEdit />
              </button>

              {table.status === "AVAILABLE" && (
                <button
                  className="icon-btn delete"
                  onClick={() => deleteTable(table.id)}
                >
                  <FaTrash />
                </button>
              )}
            </div>

            <h3>{table.tableNumber}</h3>
            <p><b>Capacity:</b> {table.capacity}</p>
            <p><b>Type:</b> {table.category}</p>
            <p><b>Place:</b> {table.place}</p>
            <span className={`status ${table.status.toLowerCase()}`}>
  {table.status}
</span>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal">
          <div className="modal-card">
            <h3>{editingId ? "Edit Table" : "Add Table"}</h3>

            <input
              placeholder="Table Number"
              value={newTable.tableNumber}
              onChange={e =>
                setNewTable({ ...newTable, tableNumber: e.target.value })
              }
            />

            <input
  type="number"
  placeholder="Capacity"
  value={newTable.capacity}
  onChange={e =>
    setNewTable({ ...newTable, capacity: e.target.value })
  }
/>
        <select
  value={newTable.category}
  onChange={e =>
    setNewTable({ ...newTable, category: e.target.value })
  }
>
  <option value="REGULAR">Regular</option>
  <option value="PREMIUM">Premium</option>
  <option value="CELEBRATION">Celebration</option>
</select>

            <input
              placeholder="Place"
              value={newTable.place}
              onChange={e =>
                setNewTable({ ...newTable, place: e.target.value })
              }
            />
            <select
  value={newTable.status}
  onChange={e =>
    setNewTable({ ...newTable, status: e.target.value })
  }
>
  <option value="AVAILABLE">Available</option>
  <option value="BOOKED">Booked</option>
</select>

            <textarea
              placeholder="Notes"
              value={newTable.notes}
              onChange={e =>
                setNewTable({ ...newTable, notes: e.target.value })
              }
            />

            <input
  type="file"
  multiple
  onChange={handleImageUpload}
/>

<div className="preview-images">
  {newTable.images.map((img, index) => (
    <div key={index} className="preview-box">

      <img
        src={
          typeof img === "string"
            ? `http://localhost:8080${img}`
            : URL.createObjectURL(img)
        }
        alt="preview"
        className="preview-img"
      />

      <button
        className="remove-img"
        onClick={() => {
          const updated = [...newTable.images];
          updated.splice(index, 1);
          setNewTable({ ...newTable, images: updated });
        }}
      >
        ✕
      </button>

    </div>
  ))}
</div>

            <div className="modal-actions">
              <button
                className="secondary-btn"
                onClick={resetForm}
              >
                Cancel
              </button>

              <button
                className="primary-btn"
                onClick={saveTable}
              >
                {editingId ? "Update" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Tables;