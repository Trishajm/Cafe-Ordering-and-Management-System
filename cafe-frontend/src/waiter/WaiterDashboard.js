import React, { useState } from "react";

import WaiterTables from "./WaiterTables";
import WaiterOrders from "./WaiterOrders";
import WaiterBilling from "./WaiterBilling";

const WaiterDashboard = () => {

  const [activePage,setActivePage] = useState("dashboard");

  const renderContent = () => {

    switch(activePage){

      case "tables":
        return <WaiterTables/>

      case "orders":
        return <WaiterOrders/>

      case "billing":
        return <WaiterBilling/>

      default:
        return (

          <div>

            <h2>Welcome Waiter 👨‍🍳</h2>

            <div style={styles.cardContainer}>

              <div style={styles.card}>
                <h3>Active Tables</h3>
                <p>12</p>
              </div>

              <div style={styles.card}>
                <h3>Orders Placed</h3>
                <p>8</p>
              </div>

              <div style={styles.card}>
                <h3>Pending Bills</h3>
                <p>3</p>
              </div>

            </div>

          </div>

        )
    }

  }

  const handleLogout = () => {
    localStorage.clear()
    window.location.href="/login"
  }

  return(

    <div style={styles.container}>

      {/* Sidebar */}

      <div style={styles.sidebar}>

        <h2 style={styles.logo}>Waiter Panel</h2>

        <button
        style={styles.menu}
        onClick={()=>setActivePage("dashboard")}
        >
          Dashboard
        </button>

        <button
        style={styles.menu}
        onClick={()=>setActivePage("tables")}
        >
          Tables
        </button>

        <button
        style={styles.menu}
        onClick={()=>setActivePage("orders")}
        >
          Orders
        </button>

        <button
        style={styles.menu}
        onClick={()=>setActivePage("billing")}
        >
          Billing
        </button>

        <button
        style={styles.logout}
        onClick={handleLogout}
        >
          Logout
        </button>

      </div>


      {/* Content */}

      <div style={styles.content}>
        {renderContent()}
      </div>

    </div>

  )

}

const styles={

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

}

export default WaiterDashboard