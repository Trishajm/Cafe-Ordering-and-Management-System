import React, { useState,useEffect  } from "react";
import {
  FaStore,
  FaShoppingCart,
  FaUser,
  FaSignOutAlt,
  FaBars,
  FaUtensils,
  FaCalendarCheck
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./CustomerDashboard.css";
import toast from "react-hot-toast";


const CustomerDashboard = () => {

  console.log("CustomerDashboard Loaded")
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activePage, setActivePage] = useState("cafes");
  const [selectedCafe, setSelectedCafe] = useState(null);
  const [cart, setCart] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
const [bookingDate, setBookingDate] = useState("");
const [bookingTime, setBookingTime] = useState("");

  const [cafes, setCafes] = useState([]);

  useEffect(() => {
  console.log("Fetching cafes...");

  const token = localStorage.getItem("token");

  fetch("http://localhost:8080/api/customer/cafes", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
    .then(res => res.json())
    .then(data => {
      console.log("CAFES DATA:", data);
      setCafes(data);
    })
    .catch(err => console.error(err));

}, []);

  // 🔥 Dummy Menu
  const menuItems = [
    { id: 1, name: "Cappuccino", price: 120 },
    { id: 2, name: "Latte", price: 140 },
    { id: 3, name: "Veg Sandwich", price: 90 },
    { id: 4, name: "Brownie", price: 80 }
  ];

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const addToCart = (item) => {
    setCart([...cart, item]);
    toast.success("Item added to cart successfully");
  };

  const selectTable = (table) => {
  setSelectedTable(table);
};

  const handleBooking = (date, time) => {
    if (!date || !time)
       alert("Select date & time");
      return;

    const bookingData={
      cafeId:selectedCafe.id,
      date:date,
      time:time
    };
    localStorage.setItem("selectedtable",
      JSON.stringify(bookingData));

    alert("Table Booked Successfully!");
  };

  return (
    <div className="customer-dashboard">

      {/* ===== SIDEBAR ===== */}
      <div className={`customer-sidebar ${sidebarOpen ? "open" : "closed"}`}>

        <button
          className="toggle-btn"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <FaBars />
        </button>

        {sidebarOpen && <div className="sidebar-title">Cafe SaaS</div>}

        <nav>
          <button
            className={`menu-btn ${activePage === "cafes" ? "active" : ""}`}
            onClick={() => setActivePage("cafes")}
          >
            <FaStore /> {sidebarOpen && "Cafes"}
          </button>

          <button
            className={`menu-btn ${activePage === "cart" ? "active" : ""}`}
            onClick={() => setActivePage("cart")}
          >
            <FaShoppingCart /> {sidebarOpen && "Cart"}
          </button>

          <button
            className={`menu-btn ${activePage === "profile" ? "active" : ""}`}
            onClick={() => setActivePage("profile")}
          >
            <FaUser /> {sidebarOpen && "Profile"}
          </button>

          <button className="menu-btn logout" onClick={handleLogout}>
            <FaSignOutAlt /> {sidebarOpen && "Logout"}
          </button>
        </nav>
      </div>

      {/* ===== MAIN ===== */}
      <div className="customer-main">

        {/* CAFES */}
        {activePage === "cafes" && !selectedCafe && (
          <>
            <h2 className="page-title">Available Cafes</h2>

            <div className="cafe-grid">
              {cafes.map((cafe) => (
                <div key={cafe.id} className="cafe-card">
                  <div className="cafe-info">
                    <h3>{cafe.name}</h3>
                    <p>{cafe.location || cafe.address }</p>

                    <button
                      className="primary-btn"
                      onClick={() => setSelectedCafe(cafe)}
                    >
                      View Cafe
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SELECTED CAFE VIEW */}
        {selectedCafe && (
          <>
            <h2>{selectedCafe.name}</h2>

            <div className="section-tabs">
              <button onClick={() => setActivePage("menu")}>
                <FaUtensils /> Menu
              </button>
              <button onClick={() => setActivePage("bookings")}>
                <FaCalendarCheck /> Book Table
              </button>
            </div>
          </>
        )}

        {/* MENU */}
        {activePage === "menu" && selectedCafe && (
          <>
            <h3>Menu</h3>
            <div className="cafe-grid">
              {menuItems.map((item) => (
                <div key={item.id} className="cafe-card">
                  <div className="cafe-info">
                    <h4>{item.name}</h4>
                    <p>₹ {item.price}</p>
                    <button
                      className="primary-btn"
                      onClick={() => addToCart(item)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* BOOKINGS */}
        {activePage === "bookings" && selectedCafe && (
          <div className="card-section">
            <h3>Book a Table</h3>
            <input type="date" id="date" />
            <input type="time" id="time" />
            <button
              className="primary-btn"
              onClick={() =>
                handleBooking(
                  document.getElementById("date").value,
                  document.getElementById("time").value
                )
              }
            >
              Book Now
            </button>

            <h4 style={{ marginTop: "20px" }}>My Bookings</h4>
            {bookings.map((b) => (
              <p key={b.id}>{b.date} at {b.time}</p>
            ))}
          </div>
        )}

        {/* CART */}
        {activePage === "cart" && (
          <div className="card-section">
            <h2>Your Cart</h2>

            {cart.length === 0 ? (
              <p>No items added yet.</p>
            ) : (
              cart.map((item, index) => (
                <p key={index}>
                  {item.name} - ₹{item.price}
                </p>
              ))
            )}
          </div>
        )}

        {/* PROFILE */}
        {activePage === "profile" && (
          <div className="card-section">
            <h2>Profile</h2>
            <p>Name: Demo Customer</p>
            <p>Email: demo@email.com</p>
            <p>Role: CUSTOMER</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default CustomerDashboard;