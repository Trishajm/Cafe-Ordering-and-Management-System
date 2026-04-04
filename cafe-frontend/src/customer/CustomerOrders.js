import React, { useEffect, useState } from "react";

const CustomerOrders = () => {

  const [orders,setOrders] = useState([]);

  useEffect(()=>{

    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");

    
    fetch(`http://localhost:8080/api/customer/orders/${userId}`,{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
    .then(res=>res.json())
    .then(data=>setOrders(data))

  },[])

  const getStatusColor = (status)=>{

    if(status==="PLACED") return "orange"
    if(status==="PREPARING") return "blue"
    if(status==="READY") return "green"

    return "black"
  }

  return(

    <div>

      <h2>Your Orders</h2>

      {orders.map(order=>(

        <div key={order.id} style={card}>

          <p><b>Order ID:</b> {order.id}</p>

          <p><b>Total:</b> ₹{order.totalAmount}</p>

          <p style={{color:getStatusColor(order.status)}}>

            <b>Status:</b> {order.status}

          </p>

        </div>

      ))}

    </div>

  )

}

const card={
  background:"#fff",
  padding:"15px",
  borderRadius:"10px",
  boxShadow:"0 2px 8px rgba(0,0,0,0.1)",
  marginTop:"10px",
  width:"300px"
}

export default CustomerOrders