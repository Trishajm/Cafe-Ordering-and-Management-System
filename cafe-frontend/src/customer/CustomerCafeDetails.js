import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CustomerMenu from "./CustomerMenu";
import "./CustomerCafeDetails.css";

function CustomerCafeDetails() {

  const { cafeId } = useParams();

  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);

const [bookingName, setBookingName] = useState("");
const [bookingDate, setBookingDate] = useState("");
const [bookingTime, setBookingTime] = useState("");

  const selectTable = (table) => {

  setSelectedTable(table);
  setShowBookingForm(true);

};

  useEffect(() => {

    fetch(`http://localhost:8080/api/customer/cafes/${cafeId}/tables`)
      .then((res) => res.json())
      .then((data) => setTables(data))
      .catch((err) => console.error("Error loading tables:", err));

  }, [cafeId]);

  const confirmBooking = () => {

  if(!bookingName || !bookingDate || !bookingTime){
    alert("Please fill all fields");
    return;
  }

  const bookingData = {
    tableId: selectedTable.id,
    tableNumber: selectedTable.tableNumber,
    name: bookingName,
    date: bookingDate,
    time: bookingTime
  };

  localStorage.setItem("selectedTable", JSON.stringify(bookingData));

  alert("Table reserved successfully!");

  setShowBookingForm(false);
};

  return (

    <div className="cafe-details-page">

      {/* ---------- TABLE SECTION ---------- */}

      <div className="section-header">
        <h2>Available Tables</h2>
        <p>Choose a table and reserve your seat</p>
      </div>

      <div className="tables-grid">

        {tables.map((table) => (

          <div key={table.id} className="table-card">

            {table.images && table.images.length > 0 && (

              <img
                src={`http://localhost:8080${table.images[0]}`}
                alt="table"
                className="table-image"
              />

            )}

            <div className="table-info">

              <h3>{table.tableNumber}</h3>

              <p className="capacity">
                Capacity: {table.capacity}
              </p>

              <p className="category">
                Type: {table.category}
              </p>

              <button
  className="book-btn"
  onClick={() => {
    console.log("Table clicked:", table);
    selectTable(table);
  }}
>
  Book Table
</button>

            </div>

          </div>

        ))}

      </div>

        {showBookingForm && (

<div className="booking-modal">

<div className="booking-card">

<h2>Reserve Table {selectedTable.tableNumber}</h2>

<label>Your Name</label>
<input
type="text"
value={bookingName}
onChange={(e)=>setBookingName(e.target.value)}
placeholder="Enter your name"
/>

<label>Date</label>
<input
type="date"
value={bookingDate}
onChange={(e)=>setBookingDate(e.target.value)}
/>

<label>Time</label>
<input
type="time"
value={bookingTime}
onChange={(e)=>setBookingTime(e.target.value)}
/>

<div className="booking-buttons">

<button onClick={()=>setShowBookingForm(false)}>
Cancel
</button>

<button onClick={confirmBooking}>
Confirm Booking
</button>

</div>

</div>

</div>

)}

      {/* ---------- FOOD MENU SECTION ---------- */}

      <div className="menu-section">

        <div className="section-header">
          <h2>Food Menu</h2>
          <p>Explore delicious dishes available at this cafe</p>
        </div>

        <CustomerMenu cafeId={cafeId} />

      </div>

    </div>

  );
}

export default CustomerCafeDetails;