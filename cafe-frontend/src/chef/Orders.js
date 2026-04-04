import React, { useEffect, useState } from "react";

const Orders = () => {

  const [orders,setOrders] = useState([]);
  const [activeTab,setActiveTab] = useState("PLACED");

  useEffect(() => {

    const cafeId = localStorage.getItem("cafeId");
    const token = localStorage.getItem("token");

    fetch(`http://localhost:8080/api/chef/orders/${cafeId}`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    })
    .then(res => {
      if(!res.ok){
        throw new Error("Request failed");
      }
      return res.json();
    })
    .then(data => setOrders(data))
    .catch(err => console.error("Error loading orders:", err));

  }, []);

  const updateStatus = (orderId,status)=>{

  const token = localStorage.getItem("token")

  fetch(`http://localhost:8080/api/chef/orders/${orderId}/status?status=${status}`,{
    method:"PUT",
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then(()=>{

    setOrders(prev =>
      prev.map(o =>
        o.id === orderId ? {...o,status:status} : o
      )
    )

  })

}

  const filteredOrders = orders.filter(o=>o.status===activeTab)

  return (

    <div>

      <h2>Kitchen Orders</h2>

      {/* Tabs */}

      <div style={tabContainer}>

        <button
        style={activeTab==="PLACED"?activeTabBtn:tabBtn}
        onClick={()=>setActiveTab("PLACED")}
        >
          New Orders
        </button>

        <button
        style={activeTab==="PREPARING"?activeTabBtn:tabBtn}
        onClick={()=>setActiveTab("PREPARING")}
        >
          Preparing
        </button>

        <button
        style={activeTab==="READY"?activeTabBtn:tabBtn}
        onClick={()=>setActiveTab("READY")}
        >
          Ready
        </button>

      </div>


      {/* Orders List */}

      <div style={ordersContainer}>

        {filteredOrders.map(order=>(

          <div style={card} key={order.id}>

            <p>Table: {order.table? order.table.tableNumber : "Takeaway"}</p>
            <p>Total: ₹{order.totalAmount}</p>

{order.items && order.items.map(item => (
  <p key={item.id}>
    {item.menuItem.name} x {item.quantity}
  </p>
))}

            {activeTab==="PLACED" && (
              <button
              style={prepareBtn}
              onClick={()=>updateStatus(order.id,"PREPARING")}
              >
                Start Preparing
              </button>
            )}

            {activeTab==="PREPARING" && (
              <button
              style={readyBtn}
              onClick={()=>updateStatus(order.id,"READY")}
              >
                Mark Ready
              </button>
            )}

          </div>

        ))}

      </div>

    </div>

  )

}

const tabContainer={
  display:"flex",
  gap:"20px",
  marginTop:"20px"
}

const tabBtn={
  padding:"10px 20px",
  border:"none",
  background:"#e5e7eb",
  cursor:"pointer",
  borderRadius:"6px"
}

const activeTabBtn={
  padding:"10px 20px",
  border:"none",
  background:"#f97316",
  color:"#fff",
  cursor:"pointer",
  borderRadius:"6px"
}

const ordersContainer={
  display:"flex",
  gap:"20px",
  marginTop:"30px",
  flexWrap:"wrap"
}

const card={
  background:"#fff",
  padding:"15px",
  borderRadius:"10px",
  boxShadow:"0 2px 8px rgba(0,0,0,0.1)",
  width:"180px"
}

const prepareBtn={
  background:"#f97316",
  color:"#fff",
  border:"none",
  padding:"8px",
  borderRadius:"6px",
  cursor:"pointer"
}

const readyBtn={
  background:"#22c55e",
  color:"#fff",
  border:"none",
  padding:"8px",
  borderRadius:"6px",
  cursor:"pointer"
}

export default Orders