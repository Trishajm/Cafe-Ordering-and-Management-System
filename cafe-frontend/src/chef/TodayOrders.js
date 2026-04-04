import React from "react";

const TodayOrders = () => {

const orders = [
{ id:1, item:"Burger", table:2 },
{ id:2, item:"Pizza", table:5 },
{ id:3, item:"Coffee", table:3 }
];

return(

<div>

<h2>Today's Orders</h2>

<ul>

{orders.map(o=>(
<li key={o.id}>
Table {o.table} - {o.item}
</li>
))}

</ul>

</div>

)
}

export default TodayOrders;