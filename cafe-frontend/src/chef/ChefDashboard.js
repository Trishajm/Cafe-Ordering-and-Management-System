import React, { useState, useEffect } from "react";
import Orders from "./Orders";
import TodayOrders from "./TodayOrders";
import MenuItems from "./MenuItems";

const ChefDashboard = () => {

  const [activePage, setActivePage] = useState("dashboard");
  const [orders, setOrders] = useState([]);

  // Fetch orders from backend
  useEffect(() => {

  const cafeId = localStorage.getItem("cafeId");
  const token = localStorage.getItem("token");

  fetch(`http://localhost:8080/api/chef/orders/${cafeId}`, {
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    }
  })
  .then(res => res.json())
  .then(data => setOrders(data))
  .catch(err => console.error("Error loading orders:", err));

}, []);

  // Count orders by status
  const pendingOrders = orders.filter(o => o.status === "PLACED").length;
  const preparingOrders = orders.filter(o => o.status === "PREPARING").length;
  const readyOrders = orders.filter(o => o.status === "READY").length;

  const renderContent = () => {

    switch(activePage){

      case "orders":
        return <Orders />;

      case "todayOrders":
        return <TodayOrders />;

      case "menu":
        return <MenuItems />;

      default:
        return (

          <div>

            <h2>Welcome Chef 👨‍🍳</h2>

            <div style={styles.cardContainer}>

              <div style={styles.card}>
                <h3>Pending Orders</h3>
                <p>{pendingOrders}</p>
              </div>

              <div style={styles.card}>
                <h3>Preparing</h3>
                <p>{preparingOrders}</p>
              </div>

              <div style={styles.card}>
                <h3>Ready</h3>
                <p>{readyOrders}</p>
              </div>

            </div>

          </div>

        );
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href="/login";
  };

  return (

    <div style={styles.container}>

      {/* Sidebar */}
      <div style={styles.sidebar}>

        <h2 style={styles.logo}>Chef Panel</h2>

        <button onClick={()=>setActivePage("dashboard")} style={styles.menu}>
          Dashboard
        </button>

        <button onClick={()=>setActivePage("orders")} style={styles.menu}>
          Orders
        </button>

        <button onClick={()=>setActivePage("todayOrders")} style={styles.menu}>
          Today's Orders
        </button>

        <button onClick={()=>setActivePage("menu")} style={styles.menu}>
          Menu Items
        </button>

        <button onClick={handleLogout} style={styles.logout}>
          Logout
        </button>

      </div>


      {/* Main Content */}
      <div style={styles.content}>
        {renderContent()}
      </div>

    </div>

  );
};

const styles = {

  container:{
    display:"flex",
    height:"100vh",
    background:"#f3f4f6"
  },

  sidebar:{
    width:"240px",
    background:"#1f2937",
    color:"#fff",
    padding:"20px",
    display:"flex",
    flexDirection:"column"
  },

  logo:{
    marginBottom:"30px"
  },

  menu:{
    background:"transparent",
    border:"none",
    color:"#fff",
    padding:"12px",
    textAlign:"left",
    cursor:"pointer",
    fontSize:"15px"
  },

  logout:{
    marginTop:"auto",
    padding:"10px",
    background:"#ef4444",
    border:"none",
    color:"#fff",
    cursor:"pointer"
  },

  content:{
    flex:1,
    padding:"30px",
    overflow:"auto"
  },

  cardContainer:{
    display:"flex",
    gap:"20px",
    marginTop:"30px"
  },

  card:{
    background:"#fff",
    padding:"20px",
    width:"200px",
    borderRadius:"10px",
    boxShadow:"0 2px 10px rgba(0,0,0,0.1)",
    textAlign:"center"
  }

};

export default ChefDashboard;