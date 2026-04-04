import { useEffect, useState } from "react";

function WaiterOrders(){

const [orders,setOrders] = useState([]);

useEffect(()=>{
 fetch("http://localhost:8080/api/waiter/ready-orders",{
  headers:{
    "Authorization":"Bearer " +
    localStorage.getItem("token")
  }
 })
.then(res => {
    if(!res.ok){
        throw new Error("Server error");
    }
    return res.json();
})
.then(data => setOrders(data || []))
.catch(err => {
    console.log("Error:", err);
    setOrders([]);
});
},[])


// ⭐ SERVE FUNCTION
const serveOrder = (orderId) => {

fetch(`http://localhost:8080/api/waiter/serve/${orderId}`,{
method:"PUT",
headers:{
"Authorization":"Bearer "+localStorage.getItem("token")
}
})
.then(res => res.json())
.then(()=>{

// remove served order from screen
setOrders(orders.filter(order => order.id !== orderId))

alert("Order Served Successfully")

})
.catch(err => console.log(err))

}


return(

<div>

<h2>Ready Orders</h2>

<div style={{display:"flex",gap:"20px",flexWrap:"wrap"}}>

{orders.map(order=>(

<div key={order.id}
style={{
background:"#fff",
padding:"15px",
borderRadius:"10px",
boxShadow:"0 2px 8px rgba(0,0,0,0.1)",
width:"220px"
}}>

<p><b>Table:</b> {order.table?.tableNumber || "Takeaway"}</p>

<p><b>Customer:</b> {order.customer?.name}</p>

<p><b>Total:</b> ₹{order.totalAmount}</p>

{order.items.map(item=>(

<div key={item.id}>

<p>{item.menuItem.name} x {item.quantity}</p>

{item.menuItem.description && (
<p style={{fontSize:"12px",color:"gray"}}>
{item.menuItem.description}
</p>
)}

</div>

))}

{/* ⭐ SERVE BUTTON */}

<button
onClick={()=>serveOrder(order.id)}
style={{
marginTop:"10px",
background:"#28a745",
color:"white",
border:"none",
padding:"8px 12px",
borderRadius:"6px",
cursor:"pointer"
}}
>
Serve
</button>

</div>

))}

</div>

</div>

)

}

export default WaiterOrders;