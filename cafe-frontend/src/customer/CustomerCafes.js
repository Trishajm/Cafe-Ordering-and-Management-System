
import { useNavigate  } from "react-router-dom";
import React, { useState,useEffect  } from "react";
import "./CustomerCafe.css";

const CustomerCafes = () => {

 const navigate = useNavigate();

 const [cafes, setCafes] = useState([]);

 useEffect(() => {

   const token = localStorage.getItem("token");

   fetch("http://localhost:8080/api/customer/cafes", {
     headers: {
       Authorization: `Bearer ${token}`
     }
   })
     .then(res => res.json())
     .then(data => {
       console.log("Cafes:", data);
       setCafes(data);
     })
     .catch(err => console.error(err));

 }, []);
  

  return (
    <div className="cafe-container">
      <h2 className="cafe-title">Available Cafes</h2>

      <div className="cafe-grid">
        {cafes.map((cafe) => (
  <div key={cafe.id} className="cafe-card">

    <h3>{cafe.cafeName}</h3>

    <p>📍 {cafe.street}, {cafe.city}</p>

    <p>🕒 {cafe.openingTime} - {cafe.closingTime}</p>

    <p>📞 {cafe.contactNumber}</p>

    <button
      className="view-btn"
      onClick={() => navigate(`/customer/cafes/${cafe.id}`)}
    >
      View Cafe
    </button>

  </div>
))}
      </div>
    </div>
  );
};

export default CustomerCafes;